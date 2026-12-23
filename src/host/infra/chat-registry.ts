/**
 * 机器人会话目录（独立于消息归档）：
 *
 * 记录每个机器人加入过的群（scope=group）和私聊过的用户（scope=c2c）。
 * 记忆管理、按群配置、群管理、定时消息等界面都从这里取会话列表，
 * 不再依赖消息归档插件是否加载；归档插件关闭时这些页面依然可用。
 *
 * 数据落在 ~/.dsh/qqbot/qqbot.db 的 chat_registry 表（见 db.ts），
 * 入站消息通过 touchChat 持续登记；首次使用时从现有归档 / 记忆 / 配置 /
 * 私聊名称中做一次幂等回填，避免关闭归档后历史会话消失。
 */
import { getDb } from "./db.js";
import { dbPath } from "./paths.js";

export type ChatScope = "group" | "c2c";

/** 与客户端 ChatOption / ArchivedChat 子集保持一致的会话项。 */
export interface RegisteredChat {
  scope: ChatScope;
  openid: string;
  /** 私聊昵称 / 用户备注；群聊通常为空，由群资料接口补齐。 */
  name: string;
  /** 最近一次发言者昵称（辅助辨认群）。 */
  lastSenderName: string;
  /** 最近活跃时间（ISO 字符串）。 */
  lastTs: string;
  /** 登记到的消息条数（回填时按历史归档条数计）。 */
  count: number;
}

interface RegistryRow {
  scope: string;
  openid: string;
  name: string;
  last_sender: string;
  last_seen: number;
  count: number;
}

const CHAT_KEY_RE = /^(group|c2c):([A-Za-z0-9_-]+)$/;
const MEMORY_KEY_RE = /<!--\s*chatKey:\s*([A-Za-z0-9_:-]+)\s*-->/;

/** 已回填过的 db 路径，避免同一进程反复扫库。 */
const seededPaths = new Set<string>();
/** 当前回填批次中发现的记忆会话键（最后统一归属到所有机器人）。 */
const seedMemoryScope = new Set<string>();

/** 入站消息登记（幂等，热路径，同步写 SQLite）。 */
export function touchChat(
  appId: string,
  scope: ChatScope,
  openid: string,
  opts: { name?: string; lastSender?: string; ts?: number } = {},
): void {
  if (!appId || !openid || (scope !== "group" && scope !== "c2c")) return;
  seedFromDb();
  const now = opts.ts && Number.isFinite(opts.ts) ? opts.ts : Date.now();
  const name = (opts.name ?? "").trim();
  const lastSender = (opts.lastSender ?? "").trim();
  getDb().prepare(`
    INSERT INTO chat_registry (app_id, scope, openid, name, last_sender, first_seen, last_seen, count)
    VALUES (?, ?, ?, ?, ?, ?, ?, 1)
    ON CONFLICT(app_id, scope, openid) DO UPDATE SET
      name = CASE WHEN excluded.name <> '' THEN excluded.name ELSE chat_registry.name END,
      last_sender = CASE WHEN excluded.last_sender <> '' THEN excluded.last_sender ELSE chat_registry.last_sender END,
      first_seen = MIN(chat_registry.first_seen, excluded.first_seen),
      last_seen = MAX(chat_registry.last_seen, excluded.last_seen),
      count = chat_registry.count + 1
  `).run(appId, scope, openid, name, lastSender, now, now);
}

/** 列出某机器人已登记的会话（按最近活跃倒序）；首次调用自动回填历史。 */
export function listRegisteredChats(appId: string, limit = 500): RegisteredChat[] {
  seedFromDb();
  const rows = getDb().prepare(`
    SELECT scope, openid, name, last_sender, last_seen, count
    FROM chat_registry WHERE app_id = ? ORDER BY last_seen DESC LIMIT ?
  `).all(appId, limit) as unknown as RegistryRow[];
  return rows.map((r) => ({
    scope: r.scope === "c2c" ? "c2c" : "group",
    openid: r.openid,
    name: r.name || "",
    lastSenderName: r.last_sender || "",
    lastTs: new Date(r.last_seen).toISOString(),
    count: r.count,
  }));
}

/** 合并一条会话到目录（回填用，取较大的时间/条数，不覆盖更新的实时数据）。 */
function seedRow(
  appId: string,
  scope: ChatScope,
  openid: string,
  opts: { name?: string; lastSender?: string; ts: number; count: number },
): void {
  if (!appId || !openid) return;
  getDb().prepare(`
    INSERT INTO chat_registry (app_id, scope, openid, name, last_sender, first_seen, last_seen, count)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(app_id, scope, openid) DO UPDATE SET
      name = CASE WHEN excluded.name <> '' THEN excluded.name ELSE chat_registry.name END,
      last_sender = CASE WHEN excluded.last_sender <> '' THEN excluded.last_sender ELSE chat_registry.last_sender END,
      first_seen = MIN(chat_registry.first_seen, excluded.first_seen),
      last_seen = MAX(chat_registry.last_seen, excluded.last_seen),
      count = MAX(chat_registry.count, excluded.count)
  `).run(
    appId, scope, openid,
    (opts.name ?? "").trim(), (opts.lastSender ?? "").trim(),
    opts.ts, opts.ts, opts.count,
  );
}

/**
 * 从库里已有数据一次性回填会话目录（幂等）：
 * 归档 JSONL / 记忆 Markdown / 私聊名称 / bots.json 白名单与按群覆盖。
 * 只做一次，之后运行不再读归档。
 */
export function seedChatRegistry(): void {
  seedFromDb();
}

function seedFromDb(): void {
  const db = getDb();
  const dbFile = dbPath();
  if (seededPaths.has(dbFile)) return;
  seededPaths.add(dbFile);
  seedMemoryScope.clear();

  let rows: Array<{ path: string; content: string; updated_at: number }>;
  try {
    rows = db.prepare("SELECT path, content, updated_at FROM kv_text").all() as typeof rows;
  } catch {
    return;
  }

  const appIds = new Set<string>();
  const archiveAgg = new Map<string, {
    appId: string; scope: ChatScope; openid: string;
    name: string; lastSender: string; ts: number; count: number;
  }>();

  for (const row of rows) {
    const path = row.path;
    // 归档：按 (bot, scope, openid) 聚合历史会话；bot 缺省时归到当前主机器人。
    if (path.startsWith("archive/") && path.endsWith(".jsonl")) {
      for (const line of row.content.split("\n")) {
        if (!line.trim()) continue;
        let rec: any;
        try { rec = JSON.parse(line); } catch { continue; }
        const m = CHAT_KEY_RE.exec(String(rec?.chat ?? ""));
        if (!m) continue;
        const appId = String(rec?.bot ?? "");
        const key = `${appId}\u0000${m[1]}\u0000${m[2]}`;
        const ts = Date.parse(String(rec?.ts ?? "")) || row.updated_at || Date.now();
        const prev = archiveAgg.get(key);
        if (prev) {
          prev.count += 1;
          if (ts >= prev.ts) {
            prev.ts = ts;
            if (rec?.senderName) prev.lastSender = String(rec.senderName);
            if (m[1] === "c2c" && rec?.senderName) prev.name = String(rec.senderName);
          }
        } else {
          archiveAgg.set(key, {
            appId,
            scope: m[1] as ChatScope,
            openid: m[2],
            name: m[1] === "c2c" ? String(rec?.senderName ?? "") : "",
            lastSender: String(rec?.senderName ?? ""),
            ts,
            count: 1,
          });
        }
      }
      continue;
    }
    // 记忆：首行注释保留原始 chatKey。
    if (path.startsWith("memory/") && path.endsWith(".md")) {
      const m = MEMORY_KEY_RE.exec(row.content.slice(0, 200));
      if (!m) continue;
      const key = m[1];
      const idx = key.indexOf(":");
      if (idx <= 0) continue;
      const scope = key.slice(0, idx);
      const openid = key.slice(idx + 1);
      if (!CHAT_KEY_RE.test(key)) continue;
      // 记忆文件不按机器人分目录，归属留给 bots.json 解析出的机器人列表。
      seedMemoryScope.add(`${scope}:${openid}`);
      continue;
    }
    // 私聊昵称记录：dm-names/<appId>.json
    if (path.startsWith("dm-names/") && path.endsWith(".json")) {
      const appId = path.slice("dm-names/".length, -".json".length);
      if (!appId) continue;
      appIds.add(appId);
      let names: Record<string, unknown> = {};
      try { names = JSON.parse(row.content); } catch { continue; }
      for (const [openid, name] of Object.entries(names)) {
        if (typeof name === "string" && name.trim()) {
          seedRow(appId, "c2c", openid, { name, ts: row.updated_at, count: 0 });
        }
      }
      continue;
    }
    // 机器人配置：白名单与按群覆盖中的群号。
    if (path === "bots.json") {
      let parsed: any;
      try { parsed = JSON.parse(row.content); } catch { continue; }
      const bots = Array.isArray(parsed?.bots) ? parsed.bots : [];
      for (const bot of bots) {
        const appId = String(bot?.appId ?? "");
        if (!appId) continue;
        appIds.add(appId);
        const cfg = bot?.config ?? {};
        const groups = [
          ...(Array.isArray(cfg.allowGroups) ? cfg.allowGroups : []),
          ...(cfg.groupOverrides && typeof cfg.groupOverrides === "object" ? Object.keys(cfg.groupOverrides) : []),
        ];
        for (const g of groups) {
          const id = String(g ?? "").trim();
          if (!id || id === "*" || !CHAT_KEY_RE.test(`group:${id}`)) continue;
          seedRow(appId, "group", id, { ts: row.updated_at, count: 0 });
        }
      }
    }
  }

  // 主机器人兜底：归档缺 bot 字段时归到第一个配置的机器人。
  const fallbackAppId = [...appIds][0] ?? "";
  for (const item of archiveAgg.values()) {
    const appId = item.appId || fallbackAppId;
    if (!appId) continue;
    appIds.add(appId);
    seedRow(appId, item.scope, item.openid, {
      name: item.name, lastSender: item.lastSender, ts: item.ts, count: item.count,
    });
  }
  // 记忆里的会话归属到所有已知机器人（记忆按 chatKey 全局隔离）。
  for (const key of seedMemoryScope) {
    const idx = key.indexOf(":");
    const scope = key.slice(0, idx) as ChatScope;
    const openid = key.slice(idx + 1);
    for (const appId of appIds) {
      seedRow(appId, scope, openid, { ts: Date.now(), count: 0 });
    }
  }
}
