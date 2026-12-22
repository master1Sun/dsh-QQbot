/**
 * Token 用量的纯计算逻辑：从宿主事件取值、按 step 累加、跨天分桶、归一化。
 *
 * 全部是纯函数（不碰 IO / 不依赖 bot 状态），便于单测。
 * 数据源：宿主 session/event 的 `assistant/message` 事件，其 data.usage 是
 * 宿主 dsh-llm 的 TokenUsage：
 *   { inputTokens, outputTokens, totalTokens?, cacheReadTokens?, cacheWriteTokens?, reasoningTokens? }
 * 注意 usage 按 step 上报——一个 turn 可能多次 assistant/message，逐次累加即可，
 * 不做按天去重（同一天多次调用本来就该累加）。
 */
import type { TokenAggregate, TokenChatDaily, TokenDaily } from "../../shared/types.js";
import { shanghaiDay } from "../../shared/time.js";

/** 用量字段清单，供遍历与求和（不含 steps）。 */
const USAGE_FIELDS = ["input", "output", "cacheRead", "cacheWrite", "reasoning"] as const;

export const ZERO_TOKEN_DAILY: Readonly<TokenDaily> = Object.freeze({
  input: 0, output: 0, cacheRead: 0, cacheWrite: 0, reasoning: 0, steps: 0,
});

/** 非负数归一：脏数据 / 负 / 非整数一律记 0，避免污染累计。 */
function nonNegativeInt(value: unknown): number {
  return typeof value === "number" && Number.isFinite(value) && value > 0
    ? Math.floor(value)
    : 0;
}

/**
 * 从宿主 TokenUsage 对象提取一条用量记录（单次 step）。
 * 任一个字段非法都按 0 处理，但 steps 恒为 1（这次 step 确实发生了）。
 */
export function tokenDailyFromUsage(usage: unknown): TokenDaily {
  const raw = usage && typeof usage === "object" ? usage as Record<string, unknown> : {};
  return {
    input: nonNegativeInt(raw.inputTokens),
    output: nonNegativeInt(raw.outputTokens),
    cacheRead: nonNegativeInt(raw.cacheReadTokens),
    cacheWrite: nonNegativeInt(raw.cacheWriteTokens),
    reasoning: nonNegativeInt(raw.reasoningTokens),
    steps: 1,
  };
}

/** 把一条 step 用量累加进按天表（原地修改，与 dailyReceived 的累加风格一致）。 */
export function addTokenDaily(
  daily: Record<string, TokenDaily>,
  day: string,
  entry: TokenDaily,
): void {
  const cur = daily[day] ?? { ...ZERO_TOKEN_DAILY };
  for (const field of USAGE_FIELDS) cur[field] += entry[field];
  cur.steps += entry.steps;
  daily[day] = cur;
}

/**
 * 记录一次用量到指定时刻对应的上海日桶（供采集侧调用）。
 * 返回是否实际记录（usage 为空对象时仍记一次 steps，用于「有用量事件」判定）。
 */
export function recordTokenUsage(
  daily: Record<string, TokenDaily>,
  usage: unknown,
  at: Date = new Date(),
): void {
  if (!usage || typeof usage !== "object") return;
  addTokenDaily(daily, shanghaiDay(at), tokenDailyFromUsage(usage));
}

/** 总用量 = input + output（缓存 / 推理为细分，不重复计入）。 */
export function tokenTotal(entry: TokenDaily): number {
  return entry.input + entry.output;
}

/** 读盘归一化：把脏 JSON 整形成合法 TokenDaily 表，单条坏数据不影响其余。 */
export function normalizeTokenDaily(raw: unknown): Record<string, TokenDaily> {
  const out: Record<string, TokenDaily> = {};
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return out;
  for (const [day, value] of Object.entries(raw as Record<string, unknown>)) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) continue;
    const v = value && typeof value === "object" ? value as Record<string, unknown> : {};
    out[day] = {
      input: nonNegativeInt(v.input),
      output: nonNegativeInt(v.output),
      cacheRead: nonNegativeInt(v.cacheRead),
      cacheWrite: nonNegativeInt(v.cacheWrite),
      reasoning: nonNegativeInt(v.reasoning),
      steps: nonNegativeInt(v.steps),
    };
  }
  return out;
}

/** 合并读回值：同日逐字段取 max（计数单调递增，max 合并对竞态安全，与 counters/daily 一致）。 */
export function mergeTokenDaily(
  current: Record<string, TokenDaily>,
  saved: Record<string, TokenDaily>,
): void {
  for (const [day, savedEntry] of Object.entries(saved)) {
    const cur = current[day] ?? { ...ZERO_TOKEN_DAILY };
    for (const field of USAGE_FIELDS) cur[field] = Math.max(cur[field], savedEntry[field]);
    cur.steps = Math.max(cur.steps, savedEntry.steps);
    current[day] = cur;
  }
}

/** 裁剪到最近 keepDays 天（键为 YYYY-MM-DD，字典序即时间序），返回新对象。 */
export function trimTokenDaily(daily: Record<string, TokenDaily>, keepDays: number): Record<string, TokenDaily> {
  const keys = Object.keys(daily).sort().slice(-Math.max(1, keepDays));
  const out: Record<string, TokenDaily> = {};
  for (const key of keys) out[key] = daily[key]!;
  return out;
}

// ── 会话维度明细（按 chatKey / scope 拆分） ──────────────────────────────

/** 从 chatKey 推导 scope：`group:` → group，`c2c:` → c2c，其余 → system。 */
export function scopeOfChatKey(chatKey: string): TokenChatDaily["scope"] {
  if (chatKey.startsWith("group:")) return "group";
  if (chatKey.startsWith("c2c:")) return "c2c";
  return "system";
}

/** 把一条 step 用量记入会话维度的按天表（原地修改）。 */
export function recordTokenChat(
  chats: Record<string, TokenChatDaily>,
  chatKey: string,
  usage: unknown,
  at: Date = new Date(),
): void {
  if (!usage || typeof usage !== "object" || !chatKey) return;
  const entry = chats[chatKey] ?? { chatKey, scope: scopeOfChatKey(chatKey), days: {} };
  addTokenDaily(entry.days, shanghaiDay(at), tokenDailyFromUsage(usage));
  chats[chatKey] = entry;
}

/** 读盘归一化会话明细：脏数据逐条跳过，天数表走 normalizeTokenDaily。 */
export function normalizeTokenChats(raw: unknown): Record<string, TokenChatDaily> {
  const out: Record<string, TokenChatDaily> = {};
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return out;
  for (const [chatKey, value] of Object.entries(raw as Record<string, unknown>)) {
    if (!chatKey || !value || typeof value !== "object") continue;
    const v = value as Record<string, unknown>;
    const days = normalizeTokenDaily(v.days);
    // 没有有效天数据的条目直接丢弃，避免 UI 出现全零空会话行。
    if (!Object.keys(days).length) continue;
    out[chatKey] = {
      chatKey,
      scope: scopeOfChatKey(chatKey),
      days,
    };
  }
  return out;
}

/** 合并读回的会话明细：同 chatKey 同天逐字段取 max（计数单调递增）。 */
export function mergeTokenChats(
  current: Record<string, TokenChatDaily>,
  saved: Record<string, TokenChatDaily>,
): void {
  for (const [chatKey, savedEntry] of Object.entries(saved)) {
    const cur = current[chatKey] ?? { chatKey, scope: savedEntry.scope, days: {} };
    mergeTokenDaily(cur.days, savedEntry.days);
    current[chatKey] = cur;
  }
}

/** 裁剪会话明细：每个会话保留最近 keepDays 天，整表也只留最近 keepDays 天内有数据的会话。 */
export function trimTokenChats(
  chats: Record<string, TokenChatDaily>,
  keepDays: number,
): Record<string, TokenChatDaily> {
  const cutoff = shanghaiDay(new Date(Date.now() - Math.max(0, keepDays - 1) * 86400000));
  const out: Record<string, TokenChatDaily> = {};
  for (const [chatKey, entry] of Object.entries(chats)) {
    const days = trimTokenDaily(entry.days, keepDays);
    const recent = Object.keys(days).filter((d) => d >= cutoff);
    if (!recent.length) continue;
    out[chatKey] = { chatKey, scope: entry.scope, days };
  }
  return out;
}

// ── 时段汇总（当日 / 当月 / 累计） ───────────────────────────────────────

/** 时段：day=当日，month=当月，all=累计。 */
export type TokenPeriod = "day" | "month" | "all";

/** 判断某天是否落在给定时段内（按上海日期键），now 可注入便于测试。 */
export function inPeriod(day: string, period: TokenPeriod, now: Date): boolean {
  if (period === "all") return true;
  const today = shanghaiDay(now);
  if (period === "day") return day === today;
  return day.slice(0, 7) === today.slice(0, 7);
}

/** 把若干天的明细汇总成带 total 的聚合值。 */
export function sumTokenDays(days: Iterable<TokenDaily>): TokenAggregate {
  const out: TokenAggregate = { input: 0, output: 0, cacheRead: 0, cacheWrite: 0, reasoning: 0, steps: 0, total: 0 };
  for (const entry of days) {
    out.input += entry.input;
    out.output += entry.output;
    out.cacheRead += entry.cacheRead;
    out.cacheWrite += entry.cacheWrite;
    out.reasoning += entry.reasoning;
    out.steps += entry.steps;
  }
  out.total = out.input + out.output;
  return out;
}

/** 一个会话在三个时段的汇总。 */
export interface TokenChatSummary {
  chatKey: string;
  scope: TokenChatDaily["scope"];
  day: TokenAggregate;
  month: TokenAggregate;
  all: TokenAggregate;
}

/** 按会话维度汇总三个时段的用量，按累计 total 降序返回。 */
export function summarizeTokenChats(
  chats: Record<string, TokenChatDaily>,
  now: Date = new Date(),
): TokenChatSummary[] {
  const out: TokenChatSummary[] = [];
  for (const entry of Object.values(chats)) {
    const pick = (period: TokenPeriod) =>
      sumTokenDays(Object.entries(entry.days).filter(([d]) => inPeriod(d, period, now)).map(([, v]) => v));
    out.push({ chatKey: entry.chatKey, scope: entry.scope, day: pick("day"), month: pick("month"), all: pick("all") });
  }
  return out.sort((a, b) => b.all.total - a.all.total);
}

/** 汇总某个 scope 在三个时段的用量，并对会话列表求和。 */
export function sumChatSummaries(summaries: TokenChatSummary[]): Record<TokenPeriod, TokenAggregate> {
  const pick = (period: TokenPeriod) => sumTokenDays(summaries.map((s) => ({
    input: s[period].input, output: s[period].output, cacheRead: s[period].cacheRead,
    cacheWrite: s[period].cacheWrite, reasoning: s[period].reasoning, steps: s[period].steps,
  })));
  return { day: pick("day"), month: pick("month"), all: pick("all") };
}

/** 把全局按天表转换成会话明细（历史数据兜底：整表归到 system:legacy）。 */
export function legacyChatFromDaily(daily: Record<string, TokenDaily>): Record<string, TokenChatDaily> {
  const keys = Object.keys(daily);
  if (!keys.length) return {};
  return { "system:legacy": { chatKey: "system:legacy", scope: "system", days: { ...daily } } };
}
