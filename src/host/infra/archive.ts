/**
 * 消息本地归档（审计轨迹）：把收发的消息按「会话 + 月份」落盘到
 *   ~/.dsh/qqbot/archive/<会话目录>/YYYY-MM.jsonl
 * 每行一条 JSON 记录：
 *   { ts, kind, event?, chat, bot?, group?, sender?, senderName?, content, sessionId?, note?, messageId?, recalled? }
 * messageId 是平台消息 id，撤回事件据此把原记录标记为 recalled（保留原文，只加标记）。
 *
 * 会话目录名由 chat 键派生，保证同一会话稳定归到一处且 Windows 文件名安全：
 *   group:<openid> -> group_<openid>/
 *   c2c:<openid>   -> c2c_<openid>/
 *   其它值         -> misc_<chat 的 sha1 前 12 位>/（记录内的 chat 字段仍是原始值）
 * 机器人归属保留在记录内的 bot 字段（多机器人共享同一会话文件，读取/删除时按 bot 过滤）。
 *
 * 兼容：旧版按天文件 archive-YYYY-MM-DD.jsonl（以及更早的按月文件
 * archive-YYYY-MM.jsonl）在首次访问时自动迁移到新结构，原文件移入
 * archive/_legacy/ 留作备份，不删除、不丢数据。
 *
 * 写入失败只告警，不影响收发主流程。
 */
import { appendFile, mkdir, readdir, readFile, rename, rm, stat, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { join } from "node:path";
import { pluginDataDir } from "./store-file.js";
import { toShanghaiISO } from "../../shared/time.js";
import { removeArchivedMedia, collectArchivedMedia, type ArchivedMedia, type ArchiveMediaKind, type ArchiveMediaMode } from "./archive-media.js";

export type ArchiveKind = "inbound" | "reply" | "proactive" | "session";

export interface ArchiveRecord {
  kind: ArchiveKind;
  /** 聊天键 `scope:openid` 或会话键。 */
  chat: string;
  /** 来源机器人 AppID（多机器人并存时区分归属）。 */
  bot?: string;
  /** QQ 事件类型（inbound 时）。 */
  event?: string;
  group?: string;
  sender?: string;
  senderName?: string;
  content: string;
  sessionId?: string;
  /** 附加说明（过滤判定、错误等）。 */
  note?: string;
  /** 平台消息 id（入站时写入），撤回事件据此关联回原消息打标记。 */
  messageId?: string;
  /** 该消息已被撤回：原文仍保留，仅打标记供 UI 显示提示。 */
  recalled?: boolean;
  /** 随消息落地的图片（本地副本；平台原始 URL 有时效，故落地保存）。 */
  media?: ArchivedMedia[];
  /** 未保存的附件及原因（诊断用：平台无地址 / 语音 / 超限 / 下载失败等）。 */
  mediaSkipped?: Array<{ name: string; reason: string }>;
  /**
   * 记录时间（ISO）。缺省取写入时刻；异步补写媒体时可传入事件发生时刻，
   * 避免图片下载耗时把记录顺序挪到后面。
   */
  ts?: string;
}

const LEGACY_DIRNAME = "_legacy";
/** 新结构月份文件名：2026-09.jsonl */
const MONTH_FILE_RE = /^(\d{4}-\d{2})\.jsonl$/;
/** 旧结构：archive-2026-09-09.jsonl / archive-2026-09.jsonl */
const OLD_DAY_FILE_RE = /^archive-\d{4}-\d{2}-\d{2}\.jsonl$/;
const OLD_MONTH_FILE_RE = /^archive-\d{4}-\d{2}\.jsonl$/;

interface MonthFile {
  /** 会话目录名（相对 archive 根目录）。 */
  chatDir: string;
  /** 月份 `YYYY-MM`。 */
  month: string;
  /** 绝对路径。 */
  path: string;
  /** 相对路径 `<chatDir>/<month>.jsonl`，供日志与删除结果使用。 */
  rel: string;
}

function archiveRoot(): string {
  return join(pluginDataDir(), "archive");
}

/** chat 键 -> 安全且稳定的目录名。 */
export function chatDirName(chat: string): string {
  const safe = typeof chat === "string" ? chat : "";
  const m = /^(group|c2c):([A-Za-z0-9_-]+)$/.exec(safe);
  if (m) return `${m[1]}_${m[2]}`;
  const hash = createHash("sha1").update(safe || "unknown").digest("hex").slice(0, 12);
  return `misc_${hash}`;
}

/** ts -> `YYYY-MM`；ts 非法时用兜底月份。 */
function monthOf(ts: string, fallback = ""): string {
  return typeof ts === "string" && /^\d{4}-\d{2}-\d{2}/.test(ts) ? ts.slice(0, 7) : fallback;
}

function monthFile(chatDir: string, month: string): MonthFile {
  const rel = `${chatDir}/${month}.jsonl`;
  return { chatDir, month, path: join(archiveRoot(), chatDir, `${month}.jsonl`), rel };
}

function safeParseRecord(line: string): ArchivedEntry | null {
  try {
    const parsed = JSON.parse(line);
    return parsed && typeof parsed === "object" ? (parsed as ArchivedEntry) : null;
  } catch {
    return null;
  }
}

/** 读取文件的有效行（trim 后去空行）；文件不存在/不可读返回空数组。 */
async function readLines(path: string): Promise<string[]> {
  try {
    const raw = await readFile(path, "utf8");
    return raw.split("\n").map((l) => l.trim()).filter(Boolean);
  } catch {
    return [];
  }
}

/** 记录里引用的媒体（按类别 + 文件名）。 */
function mediaFilesOf(record: unknown): Array<{ kind: ArchiveMediaKind; file: string }> {
  const list = (record as ArchivedEntry | null)?.media;
  if (!Array.isArray(list)) return [];
  const out: Array<{ kind: ArchiveMediaKind; file: string }> = [];
  for (const m of list) {
    if (!m || typeof m !== "object") continue;
    const kind = (m as ArchivedMedia).kind;
    const file = String((m as ArchivedMedia).file ?? "");
    if (!file) continue;
    out.push({ kind: kind === "video" || kind === "file" ? kind : "image", file });
  }
  return out;
}

/**
 * 清理不再被任何归档记录引用的媒体文件。
 *
 * 媒体按 URL 哈希命名，同一份媒体可能被多条记录引用；因此删记录时不能直接
 * 删文件——要先全库扫一遍，剩下的孤儿文件才删。
 */
async function cleanupOrphanMedia(candidates: Set<string>): Promise<void> {
  if (candidates.size === 0) return;
  const stillUsed = new Set<string>();
  for (const file of await listMonthFiles()) {
    for (const line of await readLines(file.path)) {
      for (const m of mediaFilesOf(safeParseRecord(line))) stillUsed.add(`${m.kind}:${m.file}`);
    }
  }
  for (const key of candidates) {
    if (stillUsed.has(key)) continue;
    const sep = key.indexOf(":");
    const kind = key.slice(0, sep) as ArchiveMediaKind;
    const name = key.slice(sep + 1);
    await removeArchivedMedia(kind === "video" || kind === "file" ? kind : "image", name);
  }
}

// ── 旧结构迁移 ──────────────────────────────────────────────────────────────

let migration: Promise<void> | null = null;

type Logger = Pick<Console, "warn" | "error">;

/** 全进程只跑一次；任何入口（写入/读取/删除）都会先确保迁移完成。 */
function ensureMigration(logger?: Logger): Promise<void> {
  migration ??= migrateLegacyArchives(logger ?? console);
  return migration;
}

async function migrateLegacyArchives(logger: Logger): Promise<void> {
  const root = archiveRoot();
  let legacy: string[] = [];
  try {
    legacy = (await readdir(root)).filter((f) => OLD_DAY_FILE_RE.test(f) || OLD_MONTH_FILE_RE.test(f));
  } catch {
    return; // 目录不存在：全新安装，无需迁移
  }
  if (legacy.length === 0) return;

  // 先把全部旧记录按目标文件聚合到内存，避免中途失败留下半套新文件。
  const byTarget = new Map<string, string[]>();
  for (const file of legacy) {
    let raw = "";
    try {
      raw = await readFile(join(root, file), "utf8");
    } catch {
      continue;
    }
    // archive-YYYY-MM[-DD].jsonl -> YYYY-MM（8..15 正好是 7 个字符）。
    // 注意别写成 slice(8, 14)：那会得到 "2026-0"，生成不匹配 MONTH_FILE_RE 的文件名，
    // 导致「缺 ts 的损坏行」迁移后从列表/读取里彻底消失（旧文件又被移进 _legacy）。
    const fallbackMonth = file.slice(8, 15);
    for (const line of raw.split("\n")) {
      const trimmed = line.trim();
      if (!trimmed) continue;
      let chat = "unknown";
      let ts = "";
      try {
        const rec = JSON.parse(trimmed);
        if (typeof rec.chat === "string") chat = rec.chat;
        if (typeof rec.ts === "string") ts = rec.ts;
      } catch {
        // 损坏行也照原样迁移，不丢数据
      }
      // 月份必须是合法的 YYYY-MM，否则目标文件不会被 listMonthFiles 识别（数据静默不可见）。
      // ts 与文件名都推不出月份时（极端的损坏行），退到 1970-01 这个显眼的「未知时间」桶。
      const month = monthOf(ts, fallbackMonth);
      const safeMonth = /^\d{4}-\d{2}$/.test(month) ? month : "1970-01";
      const target = monthFile(chatDirName(chat), safeMonth);
      const bucket = byTarget.get(target.rel) ?? [];
      bucket.push(trimmed);
      byTarget.set(target.rel, bucket);
    }
  }
  if (byTarget.size === 0) return;

  try {
    const writtenDirs = new Set<string>();
    for (const [rel, lines] of byTarget) {
      const chatDir = rel.slice(0, rel.indexOf("/"));
      if (!writtenDirs.has(chatDir)) {
        await mkdir(join(root, chatDir), { recursive: true });
        writtenDirs.add(chatDir);
      }
      const path = join(root, chatDir, rel.slice(rel.indexOf("/") + 1));
      // 按整行去重：既对比文件里已有的内容（迁移中断重跑安全），也去掉本批内的重复行。
      const seen = new Set(await readLines(path));
      const fresh: string[] = [];
      for (const l of lines) {
        if (seen.has(l)) continue;
        seen.add(l);
        fresh.push(l);
      }
      if (fresh.length) await appendFile(path, `${fresh.join("\n")}\n`, "utf8");
    }
    // 全部写成功后才把旧文件移入备份目录（保留可回滚，不在读取范围内）。
    const backupDir = join(root, LEGACY_DIRNAME);
    await mkdir(backupDir, { recursive: true });
    for (const file of legacy) {
      const dest = join(backupDir, file);
      try {
        await rm(dest, { force: true });
        await rename(join(root, file), dest);
      } catch {
        // 单个文件移动失败：保留在根目录，下次迁移会靠整行去重安全重试
      }
    }
    logger.warn(`[dsh-qqbot] 归档迁移：${legacy.length} 个旧文件已按「会话/月份」拆为 ${byTarget.size} 个文件，旧文件备份至 archive/${LEGACY_DIRNAME}/`);
  } catch (error) {
    logger.warn("[dsh-qqbot] 归档迁移失败（保留旧文件，下次重试）:", error);
    migration = null;
  }
}

/** 列举所有 `<会话目录>/YYYY-MM.jsonl`（月份倒序，便于「最近记录」优先读新文件）。 */
async function listMonthFiles(): Promise<MonthFile[]> {
  const root = archiveRoot();
  const out: MonthFile[] = [];
  let dirs: string[] = [];
  try {
    dirs = (await readdir(root, { withFileTypes: true }))
      .filter((d) => d.isDirectory() && d.name !== LEGACY_DIRNAME)
      .map((d) => d.name);
  } catch {
    return out;
  }
  for (const chatDir of dirs) {
    let files: string[] = [];
    try {
      files = await readdir(join(root, chatDir));
    } catch {
      continue;
    }
    for (const f of files) {
      const m = MONTH_FILE_RE.exec(f);
      if (m) out.push(monthFile(chatDir, m[1]));
    }
  }
  out.sort((a, b) => b.month.localeCompare(a.month) || a.chatDir.localeCompare(b.chatDir));
  return out;
}

// ── 写入 ────────────────────────────────────────────────────────────────────

export class Archiver {
  #enabled: () => boolean;
  #logger: Logger;
  /** 来源机器人 AppID：多机器人各持一个归档器，记录里自动带上归属。 */
  #bot: string;
  #warned = false;

  constructor(enabled: () => boolean, logger: Logger, bot = "") {
    this.#enabled = enabled;
    this.#logger = logger;
    this.#bot = bot;
  }

  async append(record: ArchiveRecord): Promise<void> {
    if (!this.#enabled()) return;
    const ts = record.ts ?? toShanghaiISO(new Date());
    const line = `${JSON.stringify({ ts, ...(this.#bot ? { bot: this.#bot } : {}), ...record })}\n`;
    try {
      await ensureMigration(this.#logger);
      const target = monthFile(chatDirName(record.chat), ts.slice(0, 7));
      await mkdir(join(archiveRoot(), target.chatDir), { recursive: true });
      await appendFile(target.path, line, "utf8");
      this.#warned = false;
    } catch (error) {
      if (!this.#warned) {
        this.#warned = true;
        this.#logger.error("[dsh-qqbot] 消息归档写入失败（仅提示一次）:", error);
      }
    }
  }

  /**
   * 给已归档的原消息打「已撤回」标记：按 messageId 在该会话的各月份文件里定位，
   * 命中则重写该行加上 recalled:true（原文与其它字段原样保留）。
   * 返回是否命中至少一条。多机器人共享会话文件时按本机器人归属过滤。
   *
   * 撤回事件可能早于原消息的异步归档落盘（媒体下载慢），故不做重试；调用方在
   * 未命中时自行补一条带撤回提示的记录，避免归档里丢掉这次撤回轨迹。
   */
  async markRecalled(opts: { chat: string; messageId: string }): Promise<boolean> {
    if (!this.#enabled()) return false;
    const chat = typeof opts.chat === "string" ? opts.chat : "";
    const messageId = typeof opts.messageId === "string" ? opts.messageId : "";
    if (!chat || !messageId) return false;
    await ensureMigration(this.#logger);
    const dir = chatDirName(chat);
    const files = (await listMonthFiles()).filter((f) => f.chatDir === dir);
    for (const file of files) {
      const lines = await readLines(file.path);
      let changed = false;
      const rewritten = lines.map((line) => {
        const rec = safeParseRecord(line);
        if (!rec) return line;
        if (rec.messageId !== messageId || rec.chat !== chat) return line;
        if (this.#bot && rec.bot && rec.bot !== this.#bot) return line;
        if (rec.recalled) { changed = true; return line; }
        changed = true;
        return JSON.stringify({ ...rec, recalled: true });
      });
      if (changed) {
        try {
          await writeFile(file.path, `${rewritten.join("\n")}\n`, "utf8");
        } catch (error) {
          this.#logger.error("[dsh-qqbot] 归档撤回标记写入失败:", error);
          return false;
        }
        // 继续扫描其它月份文件：同一消息可能被入站流程重复归档（@ 孪生事件等）。
        return true;
      }
    }
    return false;
  }

  /**
   * 写入一条带媒体的记录：先把媒体落地到本地，再连同 media 一起落盘。
   *
   * 媒体落地需要走网络（平台的附件地址有实效），可能耗时数秒；因此调用方
   * 应以 fire-and-forget 方式调用（`void archiver.appendWithMedia(...)`），
   * 不阻塞消息处理。记录时间用传入的 ts 固定，保证下载慢也不会把记录挪到
   * 后面（否则归档里这条消息会排到后续消息之后）。
   *
   * mode 为 "off" 时直接落文本记录，不下载任何附件。
   */
  async appendWithMedia(
    record: ArchiveRecord,
    attachments: Array<{ content_type?: string; url?: string; filename?: string }> | undefined,
    mode: ArchiveMediaMode = "off",
    limits?: Partial<{ archiveMediaMaxImageMB?: number; archiveMediaMaxVideoMB?: number; archiveMediaMaxFileMB?: number }>,
  ): Promise<void> {
    if (!this.#enabled()) return;
    const ts = record.ts ?? toShanghaiISO(new Date());
    const { saved: media, skipped } = await collectArchivedMedia(attachments, mode, this.#logger, limits);
    await this.append({
      ...record,
      ts,
      ...(media.length > 0 ? { media } : {}),
      ...(skipped.length > 0 ? { mediaSkipped: skipped } : {}),
    });
  }
}

export interface ArchivedEntry extends ArchiveRecord {
  ts: string;
  bot?: string;
}

export interface ArchiveReadResult {
  /** 最近记录（时间倒序：最新在前）。 */
  records: ArchivedEntry[];
  /** 归档里还有更早的记录未包含在本次结果中。 */
  moreAvailable: boolean;
  /** 读取涉及的文件数（历史字段名，供 UI 提示覆盖范围）。 */
  daysRead: number;
}

/** 会话下的月份归档项（左栏「会话 → 月份」二级分组用，倒序：最新月份在前）。 */
export interface ArchivedMonth {
  /** 月份键 `YYYY-MM`。 */
  month: string;
  /** 该月记录条数。 */
  count: number;
  /** 该月最近一条记录的时间（ISO 字符串）。 */
  lastTs: string;
  /** 该月最近一条记录的正文（供月节点预览）。 */
  lastContent: string;
}

/** 归档中的会话聚合项（供设置页「接收方 openid」下拉候选，以及归档弹窗左栏列表）。 */
export interface ArchivedChat {
  scope: "group" | "c2c";
  openid: string;
  /** 最近一次已知的展示名：单聊=用户昵称；群聊平台不下发群名，恒为空。 */
  name: string;
  /** 群聊场景：该群最近一次发言者的昵称（帮助辨认是哪个群）。 */
  lastSenderName: string;
  /** 该会话最近一次出现的时间（ISO 字符串）。 */
  lastTs: string;
  /** 该会话最近一条记录的正文（供左栏预览）。 */
  lastContent: string;
  /** 扫描范围内该会话出现的记录条数。 */
  count: number;
  /** 该会话按月份分组的归档（倒序：最新月份在前），每会话最多保留 60 个月。 */
  months: ArchivedMonth[];
}

/**
 * 聚合归档中出现过的群/单聊会话（设置页 openid 下拉候选 + 归档弹窗左栏）：
 * 遍历各会话的月份文件，按 chat 键聚合，月份直接取文件名；session 事件跳过。
 */
export async function listArchiveChats(opts: { bot?: string; limit?: number } = {}): Promise<{
  chats: ArchivedChat[];
  moreAvailable: boolean;
}> {
  await ensureMigration();
  const bot = typeof opts.bot === "string" ? opts.bot : "";
  // limit 表示「最多返回多少个会话」（不是扫描条数）：必须扫完全部记录，否则
  // 归档一多（>2000 条）就会静默少算条数、丢掉较早的月份和会话。
  const limit = Math.min(5000, Math.max(1, Number(opts.limit) || 300));
  const files = await listMonthFiles();
  const map = new Map<string, ArchivedChat>();
  const monthsByChat = new Map<string, Map<string, ArchivedMonth>>();
  for (const file of files) {
    for (const line of await readLines(file.path)) {
      const rec = safeParseRecord(line);
      if (!rec || rec.kind === "session") continue;
      if (bot && rec.bot && rec.bot !== bot) continue;
      const chat = typeof rec.chat === "string" ? rec.chat : "";
      let scope: "group" | "c2c" | null = null;
      let openid = "";
      if (chat.startsWith("group:")) {
        scope = "group";
        openid = chat.slice("group:".length);
      } else if (chat.startsWith("c2c:")) {
        scope = "c2c";
        openid = chat.slice("c2c:".length);
      }
      if (!scope || !openid) continue;
      const key = `${scope}:${openid}`;
      const ts = typeof rec.ts === "string" ? rec.ts : "";
      const senderName = typeof rec.senderName === "string" ? rec.senderName : "";
      const content = typeof rec.content === "string" ? rec.content : "";
      const prev = map.get(key);
      if (!prev) {
        map.set(key, {
          scope,
          openid,
          name: scope === "c2c" ? senderName : "",
          lastSenderName: senderName,
          lastTs: ts,
          lastContent: content,
          count: 1,
          months: [],
        });
      } else {
        prev.count += 1;
        // ts 为 ISO 字符串，字典序即时间序；只让更新的记录覆盖名称/预览。
        if (ts && ts >= prev.lastTs) {
          prev.lastTs = ts;
          if (scope === "c2c" && senderName) prev.name = senderName;
          if (senderName) prev.lastSenderName = senderName;
          if (content) prev.lastContent = content;
        }
      }
      const month = monthOf(ts, file.month);
      if (month) {
        let mm = monthsByChat.get(key);
        if (!mm) {
          mm = new Map();
          monthsByChat.set(key, mm);
        }
        const m = mm.get(month);
        if (!m) mm.set(month, { month, count: 1, lastTs: ts, lastContent: content });
        else {
          m.count += 1;
          if (ts && ts >= m.lastTs) {
            m.lastTs = ts;
            if (content) m.lastContent = content;
          }
        }
      }
    }
  }
  const chats = [...map.values()]
    .sort((a, b) => (a.lastTs < b.lastTs ? 1 : a.lastTs > b.lastTs ? -1 : 0))
    .slice(0, limit)
    .map((c) => {
      const mm = monthsByChat.get(`${c.scope}:${c.openid}`);
      const months = mm
        ? [...mm.values()].sort((a, b) => (a.month < b.month ? 1 : a.month > b.month ? -1 : 0)).slice(0, 60)
        : [];
      return { ...c, months };
    });
  return { chats, moreAvailable: map.size > chats.length };
}

/** 归档磁盘占用按用途分类：消息记录（会话目录 + _legacy）与三类媒体。 */
export interface ArchiveStorageKinds {
  messages: number;
  images: number;
  videos: number;
  files: number;
}

/** 递归统计归档目录占用的磁盘字节数与文件数（含月份文件 + 媒体 + _legacy）。 */
async function archiveStorage(dir = archiveRoot()): Promise<{ bytes: number; files: number }> {
  let bytes = 0;
  let files = 0;
  let entries: import("node:fs").Dirent[] = [];
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return { bytes: 0, files: 0 };
  }
  for (const entry of entries) {
    const path = join(dir, entry.name);
    try {
      if (entry.isDirectory()) {
        const sub = await archiveStorage(path);
        bytes += sub.bytes;
        files += sub.files;
      } else if (entry.isFile()) {
        bytes += (await stat(path)).size;
        files += 1;
      }
    } catch {
      // 单个文件不可读（被占用/权限）：跳过，不影响整体统计
    }
  }
  return { bytes, files };
}

/**
 * 按用途统计归档磁盘占用：顶层 images / videos / files 目录各归其类，
 * 其余（group_* / c2c_* / _legacy / 散落旧文件）合并为消息记录。
 * 只递归一层顶层，媒体目录内部直接交给 archiveStorage 汇总，避免重复计数。
 */
export async function archiveStorageKinds(root = archiveRoot()): Promise<ArchiveStorageKinds> {
  const kinds: ArchiveStorageKinds = { messages: 0, images: 0, videos: 0, files: 0 };
  let entries: import("node:fs").Dirent[] = [];
  try {
    entries = await readdir(root, { withFileTypes: true });
  } catch {
    return kinds;
  }
  for (const entry of entries) {
    const name = entry.name;
    const kind: keyof ArchiveStorageKinds = name === "images" ? "images" : name === "videos" ? "videos" : name === "files" ? "files" : "messages";
    try {
      if (entry.isDirectory()) {
        kinds[kind] += (await archiveStorage(join(root, name))).bytes;
      } else if (entry.isFile()) {
        kinds[kind] += (await stat(join(root, name))).size;
      }
    } catch {
      // 单个目录/文件不可读：跳过
    }
  }
  return kinds;
}

export interface ArchiveStats {
  total: number;
  chats: number;
  groups: number;
  dmChats: number;
  kinds: { inbound: number; reply: number; proactive: number };
  scopes: { group: number; c2c: number };
  months: Array<{ month: string; count: number }>;
  /** 活跃会话排行（按累计归档消息条数），含三类消息拆分与最近活跃时间。 */
  topChats: Array<{
    chat: string;
    scope: "group" | "c2c";
    name: string;
    count: number;
    kinds: { inbound: number; reply: number; proactive: number };
    lastAt: string;
  }>;
  /** 归档目录占用磁盘字节数（含媒体与 _legacy）。 */
  bytes: number;
  /** 归档目录文件数。 */
  files: number;
  /** 按用途拆分的磁盘占用字节数（消息记录 / 图片 / 视频 / 文件）。 */
  storageKinds: ArchiveStorageKinds;
  /** 今日（上海日期）入站 / 回复 / 主动 条数。 */
  today: { inbound: number; reply: number; proactive: number };
}

/** 运营总览用：一次扫描聚合归档的消息分类、会话来源、月份与活跃会话。 */
export async function archiveStats(bot = ""): Promise<ArchiveStats> {
  await ensureMigration();
  const kinds = { inbound: 0, reply: 0, proactive: 0 };
  const scopes = { group: 0, c2c: 0 };
  const today = { inbound: 0, reply: 0, proactive: 0 };
  const todayKey = toShanghaiISO().slice(0, 10);
  const chats = new Map<string, {
    scope: "group" | "c2c";
    name: string;
    count: number;
    kinds: { inbound: number; reply: number; proactive: number };
    lastAt: string;
  }>();
  const months = new Map<string, number>();
  let total = 0;
  for (const file of await listMonthFiles()) {
    for (const line of await readLines(file.path)) {
      const rec = safeParseRecord(line);
      if (!rec || rec.kind === "session") continue;
      if (bot && rec.bot && rec.bot !== bot) continue;
      if (rec.kind !== "inbound" && rec.kind !== "reply" && rec.kind !== "proactive") continue;
      const chat = typeof rec.chat === "string" ? rec.chat : "";
      let scope: "group" | "c2c" | null = null;
      let openid = "";
      if (chat.startsWith("group:")) {
        scope = "group";
        openid = chat.slice("group:".length);
      } else if (chat.startsWith("c2c:")) {
        scope = "c2c";
        openid = chat.slice("c2c:".length);
      }
      if (!scope || !openid) continue;
      total += 1;
      kinds[rec.kind] += 1;
      scopes[scope] += 1;
      const ts = typeof rec.ts === "string" ? rec.ts : "";
      if (ts.slice(0, 10) === todayKey) today[rec.kind] += 1;
      const key = `${scope}:${openid}`;
      const prev = chats.get(key);
      if (prev) {
        prev.count += 1;
        prev.kinds[rec.kind] += 1;
        if (ts > prev.lastAt) prev.lastAt = ts;
        if (scope === "c2c" && !prev.name && rec.senderName) prev.name = rec.senderName;
      } else {
        chats.set(key, {
          scope,
          name: scope === "c2c" && rec.senderName ? rec.senderName : "",
          count: 1,
          kinds: { inbound: rec.kind === "inbound" ? 1 : 0, reply: rec.kind === "reply" ? 1 : 0, proactive: rec.kind === "proactive" ? 1 : 0 },
          lastAt: ts,
        });
      }
      const month = monthOf(ts, file.month);
      if (month) months.set(month, (months.get(month) ?? 0) + 1);
    }
  }
  const list = [...chats.entries()].map(([chat, v]) => ({ chat, ...v }));
  const [storage, storageKinds] = await Promise.all([archiveStorage(), archiveStorageKinds()]);
  return {
    total,
    bytes: storage.bytes,
    files: storage.files,
    storageKinds,
    chats: list.length,
    groups: list.filter((c) => c.scope === "group").length,
    dmChats: list.filter((c) => c.scope === "c2c").length,
    kinds,
    scopes,
    today,
    months: [...months.entries()].map(([month, count]) => ({ month, count }))
      .sort((a, b) => (a.month < b.month ? 1 : a.month > b.month ? -1 : 0)).slice(0, 6),
    topChats: list.slice().sort((a, b) => b.count - a.count).slice(0, 5),
  };
}

/**
 * 读取指定会话（group:<openid> / c2c:<openid>）的归档记录，支持按月份过滤、倒序/升序、分页。
 * 新结构下按月份可直接定位单个文件，无需全库扫描。
 *  - order 默认 "desc"：最新记录在前（右栏时间倒序展示）；
 *  - month 形如 "2026-11" 时只读该会话对应月份文件；
 *  - limit + offset 实现「限制 300 条 / 加载更多 / 显示全部」；total 返回命中总数。
 * bot 非空时只返回该机器人的记录。
 */
export async function readArchiveChat(opts: { bot?: string; chat?: string; month?: string; limit?: number; offset?: number; order?: "desc" | "asc" } = {}): Promise<ArchiveReadResult & { total: number }> {
  await ensureMigration();
  const bot = typeof opts.bot === "string" ? opts.bot : "";
  const chat = typeof opts.chat === "string" ? opts.chat : "";
  if (!chat) return { records: [], moreAvailable: false, daysRead: 0, total: 0 };
  const month = typeof opts.month === "string" && /^\d{4}-\d{2}$/.test(opts.month) ? opts.month : "";
  const order = opts.order === "asc" ? "asc" : "desc";
  const limit = Math.min(2000, Math.max(10, Number(opts.limit) || 300));
  const offset = Math.max(0, Number(opts.offset) || 0);
  const dir = chatDirName(chat);
  const files: MonthFile[] = month
    ? [monthFile(dir, month)]
    : (await listMonthFiles()).filter((f) => f.chatDir === dir);
  const matched: ArchivedEntry[] = [];
  let daysRead = 0;
  for (const file of files) {
    const lines = await readLines(file.path);
    if (lines.length === 0) continue;
    daysRead += 1;
    for (const line of lines) {
      const rec = safeParseRecord(line);
      if (!rec) continue;
      if (bot && rec.bot && rec.bot !== bot) continue;
      if (typeof rec.chat !== "string" || rec.chat !== chat) continue;
      matched.push(rec);
    }
  }
  matched.sort((a, b) => (a.ts < b.ts ? (order === "asc" ? -1 : 1) : a.ts > b.ts ? (order === "asc" ? 1 : -1) : 0));
  const total = matched.length;
  const picked = matched.slice(offset, offset + limit);
  return { records: picked, total, moreAvailable: offset + picked.length < total, daysRead };
}

/**
 * 删除某会话的归档记录：指定 month 时只删该会话该月文件（UI 的「删除当前月份」）；
 * 未指定 month 时删除该会话所有月份。按 bot 过滤，其它机器人的记录保留。
 */
export async function removeArchiveChat(opts: { bot?: string; chat?: string; month?: string } = {}): Promise<{ removed: number; filesDeleted: string[] }> {
  await ensureMigration();
  const bot = typeof opts.bot === "string" ? opts.bot : "";
  const chat = typeof opts.chat === "string" ? opts.chat : "";
  const month = typeof opts.month === "string" && /^\d{4}-\d{2}$/.test(opts.month) ? opts.month : "";
  if (!chat) throw new Error("chat 不能为空");
  const dir = chatDirName(chat);
  const files: MonthFile[] = month
    ? [monthFile(dir, month)]
    : (await listMonthFiles()).filter((f) => f.chatDir === dir);
  let removed = 0;
  const filesDeleted: string[] = [];
  const mediaCandidates = new Set<string>();
  for (const file of files) {
    const lines = await readLines(file.path);
    if (lines.length === 0) continue;
    const kept: string[] = [];
    for (const line of lines) {
      const rec = safeParseRecord(line);
      const recChat = rec && typeof rec.chat === "string" ? rec.chat : "";
      const recBot = rec && typeof rec.bot === "string" ? rec.bot : "";
      const matchChat = recChat === chat;
      const matchBot = !bot || !recBot || recBot === bot;
      if (matchChat && matchBot) {
        removed += 1;
        for (const m of mediaFilesOf(rec)) mediaCandidates.add(`${m.kind}:${m.file}`);
      } else {
        kept.push(line);
      }
    }
    if (kept.length === 0) {
      await rm(file.path, { force: true });
      filesDeleted.push(file.rel);
    } else {
      await writeFile(file.path, `${kept.join("\n")}\n`, "utf8");
    }
  }
  // 会话目录已空则顺手移除，避免留下一堆空目录。
  try {
    const dirPath = join(archiveRoot(), dir);
    if ((await readdir(dirPath)).length === 0) await rm(dirPath, { recursive: true, force: true });
  } catch {
    // 目录不存在或不可读：忽略
  }
  // 清理不再被引用的图片文件（同一张图被其它记录引用时保留）。
  await cleanupOrphanMedia(mediaCandidates);
  return { removed, filesDeleted };
}

// ── 保留期清理（retention）──────────────────────────────────────────────────

/**
 * 纯函数：给定当前时刻与保留月数，返回保留窗口的下界月份 `YYYY-MM`（含）。
 * 早于该月份的归档一律清理；返回 null 表示不清理。
 *
 * 规则（保守，绝不误删当月）：
 *  - retentionMonths <= 0 → null（默认，历史永久保留）；
 *  - retentionMonths = 1 → 下界即当前月，删除此前所有月份；
 *  - retentionMonths = N → 保留当前月及此前 N-1 个月，删除更早的。
 *
 * 月份按北京时间自然月计算；`YYYY-MM` 字典序即时间序，与当月天数无关。
 */
export function archiveCutoffMonth(now: Date, retentionMonths: number, shanghaiOffsetMs = 8 * 3600 * 1e3): string | null {
  if (!Number.isFinite(retentionMonths) || retentionMonths <= 0) return null;
  const keep = Math.max(1, Math.floor(retentionMonths));
  const local = new Date(now.getTime() + shanghaiOffsetMs);
  const total = local.getUTCFullYear() * 12 + local.getUTCMonth();
  const cutoff = total - (keep - 1);
  return `${Math.floor(cutoff / 12)}-${String((((cutoff % 12) + 12) % 12) + 1).padStart(2, "0")}`;
}

export interface PruneArchiveResult {
  /** 删除的记录条数。 */
  removed: number;
  /** 删除的月份文件（相对路径）。 */
  filesDeleted: string[];
}

/**
 * 按保留月数清理过期归档：删除整月文件 + 清孤儿媒体 + 移除空目录。
 * 默认 retentionMonths<=0 时不做事，行为与旧版完全一致。
 * 以北京时间自然月计算，只删严格早于保留窗口的月份，当月与窗口内月份一律保留。
 */
export async function pruneArchive(retentionMonths: number, now = new Date(), shanghaiOffsetMs = 8 * 3600 * 1e3): Promise<PruneArchiveResult> {
  const cutoffKey = archiveCutoffMonth(now, retentionMonths, shanghaiOffsetMs);
  if (!cutoffKey) return { removed: 0, filesDeleted: [] };
  await ensureMigration();
  const expired = (await listMonthFiles()).filter((f) => f.month < cutoffKey);
  if (expired.length === 0) return { removed: 0, filesDeleted: [] };

  let removed = 0;
  const filesDeleted: string[] = [];
  const mediaCandidates = new Set<string>();
  const emptiedDirs = new Set<string>();
  for (const file of expired) {
    for (const line of await readLines(file.path)) {
      const rec = safeParseRecord(line);
      removed += 1;
      for (const m of mediaFilesOf(rec)) mediaCandidates.add(`${m.kind}:${m.file}`);
    }
    await rm(file.path, { force: true });
    filesDeleted.push(file.rel);
    emptiedDirs.add(file.chatDir);
  }
  // 会话目录若已无月份文件则移除。
  for (const dir of emptiedDirs) {
    try {
      const dirPath = join(archiveRoot(), dir);
      if ((await readdir(dirPath)).length === 0) await rm(dirPath, { recursive: true, force: true });
    } catch {
      // 目录不存在或不可读：忽略
    }
  }
  await cleanupOrphanMedia(mediaCandidates);
  return { removed, filesDeleted };
}

