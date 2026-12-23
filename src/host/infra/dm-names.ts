/**
 * 私聊发送者名称记忆：openid → 本人昵称，按机器人持久化到 qqbot.db。
 *
 * 与用户资料缓存（user-profiles）分开：群聊里同一个人的群昵称可能不同，
 * 而私聊展示需要「本人昵称」且长期稳定。收 C2C 消息时学习一次，
 * 启动时再从归档 c2c 记录回填历史名称，确保重启后仍能显示名字而不是一串 openid。
 *
 *   逻辑路径：dm-names/<appId>.json   { openid: "昵称" }
 */
import { join } from "node:path";
import { readStoreJson, writeStoreJson, pluginDataDir } from "./store-file.js";
import { listArchiveChats } from "./archive.js";

const SAVE_DELAY_MS = 800;
const MAX_ENTRIES = 2000;

function filePath(appId: string): string {
  return join(pluginDataDir(), "dm-names", `${appId.replace(/[^A-Za-z0-9_-]/g, "_")}.json`);
}

/** 读盘归一化：只保留合法 openid 与非空名称，剔除脏数据。 */
export function normalizeDmNames(raw: unknown): Record<string, string> {
  const out: Record<string, string> = {};
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return out;
  for (const [openid, value] of Object.entries(raw as Record<string, unknown>)) {
    if (!openid || typeof value !== "string") continue;
    const name = value.trim();
    if (name) out[openid] = name;
  }
  return out;
}

/**
 * 将归档 / 外部来源的名称并入当前表；只补空白项，不覆盖已学到的名称。
 * 返回是否有新增，供调用方决定是否落盘。
 */
export function mergeDmNames(
  current: Map<string, string>,
  incoming: Record<string, string>,
): boolean {
  let changed = false;
  for (const [openid, name] of Object.entries(incoming)) {
    if (!openid || !name || current.has(openid)) continue;
    current.set(openid, name);
    changed = true;
  }
  return changed;
}

export class DmNameStore {
  readonly #logger: Pick<Console, "warn" | "error">;
  readonly #appId: string;
  readonly #names = new Map<string, string>();
  #timer: ReturnType<typeof setTimeout> | undefined;

  constructor(logger: Pick<Console, "warn" | "error">, appId: string) {
    this.#logger = logger;
    this.#appId = appId;
  }

  /** 读回持久化名称；文件缺失 / 损坏返回空表。 */
  async load(): Promise<void> {
    const raw = await readStoreJson<unknown>(filePath(this.#appId));
    mergeDmNames(this.#names, normalizeDmNames(raw));
  }

  get(openid: string): string {
    return this.#names.get(openid) ?? "";
  }

  snapshot(): Record<string, string> {
    return Object.fromEntries(this.#names);
  }

  /** 记住一次私聊发送者的昵称；空值忽略，变化时防抖落盘。 */
  learn(openid: string, name: string): void {
    const id = typeof openid === "string" ? openid.trim() : "";
    const clean = typeof name === "string" ? name.trim() : "";
    if (!id || !clean || this.#names.get(id) === clean) return;
    this.#names.set(id, clean);
    this.#scheduleSave();
  }

  /** 从归档 c2c 会话的 senderName 回填历史私聊名称（一次性，异步不阻塞建连）。 */
  async backfill(): Promise<void> {
    try {
      const { chats } = await listArchiveChats({ bot: this.#appId, limit: 5000 });
      const incoming: Record<string, string> = {};
      for (const c of chats) {
        if (c.scope === "c2c" && c.name && c.openid) incoming[c.openid] = c.name;
      }
      if (mergeDmNames(this.#names, incoming)) this.#scheduleSave();
    } catch (error) {
      this.#logger.warn(`[dsh-qqbot] 私聊名称回填失败（机器人 ${this.#appId}）:`, error);
    }
  }

  #scheduleSave(): void {
    if (this.#timer) clearTimeout(this.#timer);
    this.#timer = setTimeout(() => {
      this.#timer = undefined;
      void this.save();
    }, SAVE_DELAY_MS);
  }

  /** 停止未触发的防抖写盘（机器人删除/停用时调用，避免写回已删机器人文件）。 */
  stop(): void {
    if (this.#timer) {
      clearTimeout(this.#timer);
      this.#timer = undefined;
    }
  }

  async save(): Promise<void> {
    try {
      if (this.#names.size > MAX_ENTRIES) {
        let toRemove = this.#names.size - MAX_ENTRIES;
        for (const key of this.#names.keys()) {
          if (toRemove-- <= 0) break;
          this.#names.delete(key);
        }
      }
      await writeStoreJson(filePath(this.#appId), this.snapshot());
    } catch (error) {
      this.#logger.warn(`[dsh-qqbot] 私聊名称落盘失败（机器人 ${this.#appId}）:`, error);
    }
  }
}
