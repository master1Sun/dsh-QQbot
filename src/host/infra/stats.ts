/**
 * 运行统计持久化：每个机器人一份 JSON（~/.dsh/qqbot/stats/<appId>.json）。
 *
 * 计数在内存（BotState.counters）实时累加，由 BotRuntimeManager 定期（10s，值变化才写）
 * 落盘；启动时读回并与内存计数取 max 合并（计数单调递增，max 合并对竞态安全），
 * 重启不清零。复位 = 内存清零 + 立即落盘（reset）。
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { pluginDataDir } from "./store-file.js";
import { toShanghaiISO } from "../../shared/time.js";
import type { BotCounters, TokenChatDaily, TokenDaily } from "../../shared/types.js";
import { normalizeTokenChats, normalizeTokenDaily, trimTokenChats, trimTokenDaily } from "./token-usage.js";

export const ZERO_COUNTERS: BotCounters = { received: 0, sessions: 0, replies: 0, proactive: 0, errors: 0 };

function statsPath(appId: string): string {
  return join(pluginDataDir(), "stats", `${appId.replace(/[^A-Za-z0-9_-]/g, "_")}.json`);
}

function dailyStatsPath(appId: string): string {
  return join(pluginDataDir(), "stats", `${appId.replace(/[^A-Za-z0-9_-]/g, "_")}.daily.json`);
}

function hourlyStatsPath(appId: string): string {
  return join(pluginDataDir(), "stats", `${appId.replace(/[^A-Za-z0-9_-]/g, "_")}.hourly.json`);
}

function tokenDailyStatsPath(appId: string): string {
  return join(pluginDataDir(), "stats", `${appId.replace(/[^A-Za-z0-9_-]/g, "_")}.tokens.json`);
}

function tokenChatsStatsPath(appId: string): string {
  return join(pluginDataDir(), "stats", `${appId.replace(/[^A-Za-z0-9_-]/g, "_")}.token-chats.json`);
}

/** 按天计数最多保留的天数，避免长期运行文件无限膨胀。 */
const DAILY_KEEP_DAYS = 60;

/** token 按天计数保留天数（与消息按天统计一致）。 */
const TOKEN_KEEP_DAYS = 60;

/** 按小时计数最多保留的小时数（够画 24 小时曲线 + 一天的对比余量）。 */
const HOURLY_KEEP_HOURS = 72;

export class StatsStore {
  readonly #logger: Pick<Console, "warn" | "error">;

  constructor(logger: Pick<Console, "warn" | "error">) {
    this.#logger = logger;
  }

  /** 读某机器人的持久计数；文件缺失/损坏返回全零。 */
  async load(appId: string): Promise<BotCounters> {
    const counters: BotCounters = { ...ZERO_COUNTERS };
    try {
      const raw = JSON.parse(await readFile(statsPath(appId), "utf8")) as Partial<BotCounters> | null;
      for (const key of Object.keys(ZERO_COUNTERS) as (keyof BotCounters)[]) {
        const v = Number(raw?.[key]);
        if (Number.isSafeInteger(v) && v > 0) counters[key] = v;
      }
    } catch {
      /* 文件缺失或损坏 → 从零开始 */
    }
    return counters;
  }

  /** 落盘某机器人的计数（附带更新时间）。 */
  async save(appId: string, counters: BotCounters): Promise<void> {
    try {
      await mkdir(join(pluginDataDir(), "stats"), { recursive: true });
      await writeFile(
        statsPath(appId),
        JSON.stringify({ ...counters, updatedAt: toShanghaiISO() }, null, 2),
        "utf8",
      );
    } catch (error) {
      this.#logger.warn(`[dsh-qqbot] 运行统计落盘失败（机器人 ${appId}）:`, error);
    }
  }

  /** 读某机器人的按天收到消息数；文件缺失/损坏返回空表。 */
  async loadDaily(appId: string): Promise<Record<string, number>> {
    try {
      const raw = JSON.parse(await readFile(dailyStatsPath(appId), "utf8")) as Record<string, unknown> | null;
      const out: Record<string, number> = {};
      if (raw && typeof raw === "object") {
        for (const [day, v] of Object.entries(raw)) {
          const n = Number(v);
          if (/^\d{4}-\d{2}-\d{2}$/.test(day) && Number.isSafeInteger(n) && n > 0) out[day] = n;
        }
      }
      return out;
    } catch {
      return {};
    }
  }

  /** 落盘某机器人的按天收到消息数（只保留最近 DAILY_KEEP_DAYS 天）。 */
  async saveDaily(appId: string, daily: Record<string, number>): Promise<void> {
    try {
      await mkdir(join(pluginDataDir(), "stats"), { recursive: true });
      const trimmed: Record<string, number> = {};
      for (const day of Object.keys(daily).sort().slice(-DAILY_KEEP_DAYS)) {
        trimmed[day] = daily[day];
      }
      await writeFile(dailyStatsPath(appId), JSON.stringify(trimmed, null, 2), "utf8");
    } catch (error) {
      this.#logger.warn(`[dsh-qqbot] 按天统计落盘失败（机器人 ${appId}）:`, error);
    }
  }

  /** 读某机器人的按小时收到消息数；文件缺失/损坏返回空表。 */
  async loadHourly(appId: string): Promise<Record<string, number>> {
    try {
      const raw = JSON.parse(await readFile(hourlyStatsPath(appId), "utf8")) as Record<string, unknown> | null;
      const out: Record<string, number> = {};
      if (raw && typeof raw === "object") {
        for (const [hour, v] of Object.entries(raw)) {
          const n = Number(v);
          if (/^\d{4}-\d{2}-\d{2}T\d{2}$/.test(hour) && Number.isSafeInteger(n) && n > 0) out[hour] = n;
        }
      }
      return out;
    } catch {
      return {};
    }
  }

  /** 落盘某机器人的按小时收到消息数（只保留最近 HOURLY_KEEP_HOURS 小时；键的字典序即时间序）。 */
  async saveHourly(appId: string, hourly: Record<string, number>): Promise<void> {
    try {
      await mkdir(join(pluginDataDir(), "stats"), { recursive: true });
      const trimmed: Record<string, number> = {};
      for (const hour of Object.keys(hourly).sort().slice(-HOURLY_KEEP_HOURS)) {
        trimmed[hour] = hourly[hour];
      }
      await writeFile(hourlyStatsPath(appId), JSON.stringify(trimmed, null, 2), "utf8");
    } catch (error) {
      this.#logger.warn(`[dsh-qqbot] 按小时统计落盘失败（机器人 ${appId}）:`, error);
    }
  }

  /** 读某机器人的按天 token 用量；文件缺失/损坏返回空表。 */
  async loadTokenDaily(appId: string): Promise<Record<string, TokenDaily>> {
    try {
      const raw = JSON.parse(await readFile(tokenDailyStatsPath(appId), "utf8")) as unknown;
      return normalizeTokenDaily(raw);
    } catch {
      return {};
    }
  }

  /** 落盘某机器人的按天 token 用量（只保留最近 TOKEN_KEEP_DAYS 天）。 */
  async saveTokenDaily(appId: string, daily: Record<string, TokenDaily>): Promise<void> {
    try {
      await mkdir(join(pluginDataDir(), "stats"), { recursive: true });
      const trimmed = trimTokenDaily(daily, TOKEN_KEEP_DAYS);
      await writeFile(tokenDailyStatsPath(appId), JSON.stringify(trimmed, null, 2), "utf8");
    } catch (error) {
      this.#logger.warn(`[dsh-qqbot] token 用量统计落盘失败（机器人 ${appId}）:`, error);
    }
  }

  /** 读某机器人的会话维度 token 明细；文件缺失/损坏返回空表。 */
  async loadTokenChats(appId: string): Promise<Record<string, TokenChatDaily>> {
    try {
      const raw = JSON.parse(await readFile(tokenChatsStatsPath(appId), "utf8")) as unknown;
      return normalizeTokenChats(raw);
    } catch {
      return {};
    }
  }

  /** 落盘会话维度 token 明细（每个会话只保留最近 TOKEN_KEEP_DAYS 天）。 */
  async saveTokenChats(appId: string, chats: Record<string, TokenChatDaily>): Promise<void> {
    try {
      await mkdir(join(pluginDataDir(), "stats"), { recursive: true });
      const trimmed = trimTokenChats(chats, TOKEN_KEEP_DAYS);
      await writeFile(tokenChatsStatsPath(appId), JSON.stringify(trimmed, null, 2), "utf8");
    } catch (error) {
      this.#logger.warn(`[dsh-qqbot] 会话 token 明细落盘失败（机器人 ${appId}）:`, error);
    }
  }
}
