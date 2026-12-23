/**
 * 机器人在各群视角的自身 openid 学习与持久化（统一存于 qqbot.db）。
 *
 * 平台不提供「机器人自身 openid」的查询接口（openid 按群维度哈希）；学习来源：
 *  1) GROUP_AT_MESSAGE_CREATE（@ 事件）的 content 首个 <@id> 即本机器人在该群的 openid；
 *  2) QQ 网关对部分群 @ 只推 GROUP_MESSAGE_CREATE（带 <@selfId> 前缀），
 *     从qqbot.db 内 `chats/group_*.json`（用户消息 @ 后紧跟本机器人回复）与
 *     `archive/group_*` 的历史 AT 事件回填，重启后无需重新等待 AT 事件。
 *
 * 逻辑键：self-openids/<appId>.json → { 群openid: 本bot在该群的openid }
 * 供群全量事件（GROUP_MESSAGE_CREATE）精确判定「@ 的是不是本机器人」。
 */
import { mkdir, readFile, writeFile } from "../infra/db-fs.js";
import { getDb } from "../infra/db.js";
import { join } from "node:path";
import { pluginDataDir } from "../infra/store-file.js";

/** 群会话历史的用户消息带 `[HH:MM] 昵称: <@id> ...` 前缀，取首个 <@id> 即可。 */
const MENTION_ANY = /<@!?([A-Za-z0-9_-]{8,})>/;

function filePath(appId: string): string {
  return join(pluginDataDir(), "self-openids", `${appId.replace(/[^A-Za-z0-9_-]/g, "_")}.json`);
}

/** 从库内历史会话/归档回填各群自身 openid（幂等，只补 map 里没有的群）。 */
function seedFromDb(map: Map<string, string>): void {
  const votes = new Map<string, Map<string, number>>();
  const vote = (group: string, id: string) => {
    if (!group || !id) return;
    const m = votes.get(group) ?? new Map<string, number>();
    m.set(id, (m.get(id) ?? 0) + 1);
    votes.set(group, m);
  };
  let db: ReturnType<typeof getDb>;
  try { db = getDb(); } catch { return; }
  // 1) chats/group_<gid>.json：用户消息以 <@id> 开头且下一条是 assistant → 该 id 即本机器人。
  for (const row of db.prepare("SELECT path, content FROM kv_text WHERE path LIKE 'chats/group_%.json'").all() as Array<{ path: string; content: string }>) {
    const group = /^chats\/group_([^/]+)\.json$/.exec(row.path)?.[1];
    if (!group || map.has(group)) continue;
    try {
      const entries = JSON.parse(row.content) as Array<{ role?: string; content?: string }>;
      for (let i = 0; i < entries.length - 1; i++) {
        if (entries[i]?.role !== "user" || entries[i + 1]?.role !== "assistant") continue;
        const id = MENTION_ANY.exec(String(entries[i]?.content ?? ""))?.[1];
        if (id) vote(group, id);
      }
    } catch { /* 损坏键跳过 */ }
  }
  // 2) archive/group_*/2026-*.jsonl：GROUP_AT_MESSAGE_CREATE 的首个 <@id> 即本机器人。
  for (const row of db.prepare("SELECT path, content FROM kv_text WHERE path LIKE 'archive/group_%/%.jsonl'").all() as Array<{ path: string; content: string }>) {
    const group = /^archive\/group_([^/]+)\//.exec(row.path)?.[1];
    if (!group || map.has(group)) continue;
    for (const line of row.content.split("\n")) {
      if (!line.includes("GROUP_AT_MESSAGE_CREATE")) continue;
      try {
        const j = JSON.parse(line) as { event?: string; content?: string };
        if (j.event !== "GROUP_AT_MESSAGE_CREATE") continue;
        const id = MENTION_ANY.exec(String(j.content ?? ""))?.[1];
        if (id) vote(group, id);
      } catch { /* 跳过坏行 */ }
    }
  }
  for (const [group, counts] of votes) {
    if (map.has(group)) continue;
    let best = "";
    let bestCount = 0;
    for (const [id, n] of counts) if (n > bestCount) { best = id; bestCount = n; }
    if (best) map.set(group, best);
  }
}

export class SelfOpenidStore {
  readonly #logger: Pick<Console, "warn" | "error">;

  constructor(logger: Pick<Console, "warn" | "error">) {
    this.#logger = logger;
  }

  /** 读某机器人已学习的 { 群openid → 自身openid }；缺失/损坏时从库内历史回填。 */
  async load(appId: string): Promise<Map<string, string>> {
    const map = new Map<string, string>();
    try {
      const raw = JSON.parse(await readFile(filePath(appId), "utf8")) as Record<string, unknown>;
      for (const [group, id] of Object.entries(raw)) {
        if (group && typeof id === "string" && id) map.set(group, id);
      }
    } catch {
      /* 文件缺失或损坏 → 尝试从库内历史回填 */
    }
    seedFromDb(map);
    if (map.size) await this.save(appId, map);
    return map;
  }

  /** 落盘某机器人的学习结果（实际写入 qqbot.db）。 */
  async save(appId: string, map: Map<string, string>): Promise<void> {
    try {
      await mkdir(join(pluginDataDir(), "self-openids"), { recursive: true });
      await writeFile(filePath(appId), JSON.stringify(Object.fromEntries(map), null, 2), "utf8");
    } catch (error) {
      this.#logger.warn(`[dsh-qqbot] 自身 openid 记录落盘失败（机器人 ${appId}）:`, error);
    }
  }
}
