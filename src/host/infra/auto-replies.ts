/**
 * 关键词自动回复规则存储（独立 JSON，按群 openid 映射）：
 *   ~/.dsh/qqbot/auto-replies.json
 *     { "<群openid>": [{ keyword, reply, match }] }
 */
import { readFile, stat } from "node:fs/promises";
import { join } from "node:path";
import { resolveAutoReplies, type AutoReplyRule } from "../../shared/config.js";
import { pluginDataDir, writeJson } from "./store-file.js";

/** 群 openid → 关键词规则列表。 */
export type AutoReplyMap = Record<string, AutoReplyRule[]>;

export const autoRepliesPath = () => join(pluginDataDir(), "auto-replies.json");

let cache: { mtimeMs: number; map: AutoReplyMap } | null = null;

/** 读取全部群的关键词规则（按文件 mtime 缓存）。 */
export async function loadAutoReplies(): Promise<AutoReplyMap> {
  const file = autoRepliesPath();
  try {
    const info = await stat(file);
    if (cache && cache.mtimeMs === info.mtimeMs) return { ...cache.map };
    const raw = JSON.parse(await readFile(file, "utf8")) as unknown;
    const map: AutoReplyMap = {};
    if (raw && typeof raw === "object" && !Array.isArray(raw)) {
      for (const [openid, rules] of Object.entries(raw as Record<string, unknown>)) {
        const id = openid.trim();
        const clean = resolveAutoReplies(rules);
        if (id && clean.length > 0) map[id] = clean;
      }
    }
    cache = { mtimeMs: info.mtimeMs, map };
    return { ...map };
  } catch {
    return {};
  }
}

/** 取某群的关键词规则（无则空数组）。 */
export async function rulesForGroup(groupOpenid: string): Promise<AutoReplyRule[]> {
  const id = groupOpenid.trim();
  if (!id) return [];
  const map = await loadAutoReplies();
  return map[id] ?? [];
}

/** 写入某群的关键词规则（空数组即删除该群键），返回保存后的完整映射与规则。 */
export async function saveGroupAutoReplies(
  groupOpenid: string,
  rules: unknown,
): Promise<{ map: AutoReplyMap; rules: AutoReplyRule[] }> {
  const id = groupOpenid.trim();
  const map = await loadAutoReplies();
  const clean = resolveAutoReplies(rules);
  if (clean.length > 0) map[id] = clean;
  else delete map[id];
  await writeJson(autoRepliesPath(), map, { privateFile: true });
  cache = null;
  return { map, rules: clean };
}
