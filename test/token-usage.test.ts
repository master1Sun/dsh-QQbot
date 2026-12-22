import { test } from "node:test";
import assert from "node:assert/strict";
import {
  tokenDailyFromUsage,
  addTokenDaily,
  recordTokenUsage,
  tokenTotal,
  normalizeTokenDaily,
  mergeTokenDaily,
  trimTokenDaily,
  recordTokenChat,
  scopeOfChatKey,
  normalizeTokenChats,
  mergeTokenChats,
  trimTokenChats,
  inPeriod,
  sumTokenDays,
  summarizeTokenChats,
  sumChatSummaries,
  legacyChatFromDaily,
  ZERO_TOKEN_DAILY,
} from "../src/host/infra/token-usage.js";

// ── tokenDailyFromUsage：从宿主 TokenUsage 提取，脏值归零 ──────────────────────

test("tokenDailyFromUsage：正规字段逐项提取，steps=1", () => {
  const got = tokenDailyFromUsage({
    inputTokens: 1200, outputTokens: 340,
    cacheReadTokens: 800, cacheWriteTokens: 64, reasoningTokens: 90,
  });
  assert.deepEqual(got, { input: 1200, output: 340, cacheRead: 800, cacheWrite: 64, reasoning: 90, steps: 1 });
});

test("tokenDailyFromUsage：缺失 / 负 / 小数 / 非数字一律归零", () => {
  const got = tokenDailyFromUsage({ inputTokens: -5, outputTokens: 12.9, cacheReadTokens: "800", reasoningTokens: null });
  assert.equal(got.input, 0);
  assert.equal(got.output, 12);
  assert.equal(got.cacheRead, 0);
  assert.equal(got.reasoning, 0);
  assert.equal(got.steps, 1);
});

test("tokenDailyFromUsage：usage 非对象时仍是全零 + steps=1", () => {
  assert.deepEqual(tokenDailyFromUsage(null), { ...ZERO_TOKEN_DAILY, steps: 1 });
});

// ── addTokenDaily：按 step 累加，不按天去重 ────────────────────────────────────

test("addTokenDaily：同一天多次 step 累加，steps 递增", () => {
  const daily: Record<string, any> = {};
  addTokenDaily(daily, "2026-12-22", tokenDailyFromUsage({ inputTokens: 100, outputTokens: 50 }));
  addTokenDaily(daily, "2026-12-22", tokenDailyFromUsage({ inputTokens: 200, outputTokens: 70 }));
  assert.equal(daily["2026-12-22"]!.input, 300);
  assert.equal(daily["2026-12-22"]!.output, 120);
  assert.equal(daily["2026-12-22"]!.steps, 2);
});

test("tokenTotal：只算 input + output，缓存 / 推理不重复计入", () => {
  const e = tokenDailyFromUsage({ inputTokens: 100, outputTokens: 50, cacheReadTokens: 90, reasoningTokens: 30 });
  assert.equal(tokenTotal(e), 150);
});

// ── recordTokenUsage：空 usage 不记，按上海日桶分桶 ─────────────────────────────

test("recordTokenUsage：usage 为空对象时不记录（模型未上报）", () => {
  const daily: Record<string, any> = {};
  recordTokenUsage(daily, undefined, new Date("2026-12-22T10:00:00Z"));
  recordTokenUsage(daily, null, new Date("2026-12-22T10:00:00Z"));
  assert.equal(Object.keys(daily).length, 0);
});

test("recordTokenUsage：按上海时区跨天分桶（UTC 16:00 → 次日）", () => {
  const daily: Record<string, any> = {};
  // UTC 2026-12-21T16:30 → 上海 2026-12-22 00:30
  recordTokenUsage(daily, { inputTokens: 10, outputTokens: 5 }, new Date("2026-12-21T16:30:00Z"));
  assert.ok(daily["2026-12-22"], "应落入上海次日");
  assert.equal(daily["2026-12-22"]!.input, 10);
  assert.equal(daily["2026-12-21"], undefined);
});

// ── normalize + merge：读盘归一化与重启取 max 合并 ─────────────────────────────

test("normalizeTokenDaily：跳过非法日期键，脏字段归零", () => {
  const got = normalizeTokenDaily({
    "2026-12-22": { input: 100, output: -3, steps: 2 },
    "bad-key": { input: 999 },
  });
  assert.equal(Object.keys(got).length, 1);
  assert.equal(got["2026-12-22"]!.input, 100);
  assert.equal(got["2026-12-22"]!.output, 0);
  assert.equal(got["2026-12-22"]!.steps, 2);
});

test("normalizeTokenDaily：非对象输入返回空表", () => {
  assert.deepEqual(normalizeTokenDaily([]), {});
  assert.deepEqual(normalizeTokenDaily(null), {});
});

test("mergeTokenDaily：同日逐字段取 max，不同日补入", () => {
  const current: Record<string, any> = { "2026-12-22": { input: 100, output: 50, cacheRead: 0, cacheWrite: 0, reasoning: 0, steps: 2 } };
  mergeTokenDaily(current, {
    "2026-12-22": { input: 90, output: 80, cacheRead: 0, cacheWrite: 0, reasoning: 0, steps: 1 },
    "2026-12-21": { input: 30, output: 20, cacheRead: 0, cacheWrite: 0, reasoning: 0, steps: 1 },
  });
  assert.equal(current["2026-12-22"]!.input, 100); // max(100, 90)
  assert.equal(current["2026-12-22"]!.output, 80); // max(50, 80)
  assert.equal(current["2026-12-22"]!.steps, 2);
  assert.equal(current["2026-12-21"]!.input, 30);
});

// ── trimTokenDaily：只保留最近 N 天 ────────────────────────────────────────────

test("trimTokenDaily：按日期字典序保留最近 2 天", () => {
  const daily: Record<string, any> = {
    "2026-12-20": { input: 1 }, "2026-12-21": { input: 2 }, "2026-12-22": { input: 3 },
  };
  const trimmed = trimTokenDaily(daily, 2);
  assert.deepEqual(Object.keys(trimmed), ["2026-12-21", "2026-12-22"]);
  assert.equal(trimmed["2026-12-22"]!.input, 3);
});

// ── 会话维度：scope 推导 / 记录 / 归一化 / 合并 / 裁剪 ─────────────────────────

test("scopeOfChatKey：group/c2c/system 三类", () => {
  assert.equal(scopeOfChatKey("group:abc"), "group");
  assert.equal(scopeOfChatKey("c2c:xyz"), "c2c");
  assert.equal(scopeOfChatKey("system:schedule"), "system");
  assert.equal(scopeOfChatKey("other:1"), "system");
});

test("recordTokenChat：按 chatKey 分桶，scope 自动推导，多次累加", () => {
  const chats: Record<string, any> = {};
  const at = new Date("2026-12-22T10:00:00Z");
  recordTokenChat(chats, "group:g1", { inputTokens: 100, outputTokens: 50 }, at);
  recordTokenChat(chats, "group:g1", { inputTokens: 20, outputTokens: 10 }, at);
  recordTokenChat(chats, "c2c:u1", { inputTokens: 5, outputTokens: 3 }, at);
  assert.equal(chats["group:g1"].scope, "group");
  assert.equal(chats["group:g1"].days["2026-12-22"]!.input, 120);
  assert.equal(chats["group:g1"].days["2026-12-22"]!.steps, 2);
  assert.equal(chats["c2c:u1"].scope, "c2c");
  assert.equal(chats["c2c:u1"].days["2026-12-22"]!.input, 5);
});

test("recordTokenChat：空 chatKey / 无 usage 不记录", () => {
  const chats: Record<string, any> = {};
  recordTokenChat(chats, "", { inputTokens: 10 });
  recordTokenChat(chats, "group:g1", null);
  assert.equal(Object.keys(chats).length, 0);
});

test("normalizeTokenChats：脏数据跳过，scope 按 chatKey 重算", () => {
  const got = normalizeTokenChats({
    "group:g1": { scope: "c2c", days: { "2026-12-22": { input: 100, output: -3 } } },
    "bad-key": { days: "oops" },
  });
  assert.equal(got["group:g1"]!.scope, "group"); // 以 chatKey 为准
  assert.equal(got["group:g1"]!.days["2026-12-22"]!.input, 100);
  assert.equal(got["group:g1"]!.days["2026-12-22"]!.output, 0);
  assert.equal(Object.keys(got).length, 1);
});

test("mergeTokenChats：同 chatKey 同天逐字段取 max", () => {
  const current: Record<string, any> = {
    "group:g1": { chatKey: "group:g1", scope: "group", days: { "2026-12-22": { input: 100, output: 50, cacheRead: 0, cacheWrite: 0, reasoning: 0, steps: 2 } } },
  };
  mergeTokenChats(current, {
    "group:g1": { chatKey: "group:g1", scope: "group", days: { "2026-12-22": { input: 90, output: 80, cacheRead: 0, cacheWrite: 0, reasoning: 0, steps: 1 } } },
    "c2c:u1": { chatKey: "c2c:u1", scope: "c2c", days: { "2026-12-21": { input: 30, output: 20, cacheRead: 0, cacheWrite: 0, reasoning: 0, steps: 1 } } },
  });
  assert.equal(current["group:g1"].days["2026-12-22"].input, 100);
  assert.equal(current["group:g1"].days["2026-12-22"].output, 80);
  assert.equal(current["c2c:u1"].days["2026-12-21"].input, 30);
});

test("trimTokenChats：每会话按天裁剪，过期会话整条丢弃", () => {
  const chats: Record<string, any> = {
    "group:old": { chatKey: "group:old", scope: "group", days: { "2026-01-01": { input: 9 } } },
    "group:new": { chatKey: "group:new", scope: "group", days: {
      "2026-12-20": { input: 1 }, "2026-12-21": { input: 2 }, "2026-12-22": { input: 3 },
    } },
  };
  const trimmed = trimTokenChats(chats, 2);
  assert.equal(trimmed["group:old"], undefined);
  assert.deepEqual(Object.keys(trimmed["group:new"]!.days), ["2026-12-21", "2026-12-22"]);
});

// ── 时段汇总：当日 / 当月 / 累计 ───────────────────────────────────────────────

test("inPeriod：day 精确匹配，month 按 YYYY-MM 前缀，all 全含", () => {
  const now = new Date("2026-12-22T10:00:00Z"); // 上海 12-22 18:00
  assert.equal(inPeriod("2026-12-22", "day", now), true);
  assert.equal(inPeriod("2026-12-21", "day", now), false);
  assert.equal(inPeriod("2026-12-01", "month", now), true);
  assert.equal(inPeriod("2026-11-30", "month", now), false);
  assert.equal(inPeriod("2020-01-01", "all", now), true);
});

test("sumTokenDays：各类型求和，total = input + output", () => {
  const sum = sumTokenDays([
    { input: 100, output: 50, cacheRead: 30, cacheWrite: 0, reasoning: 10, steps: 1 },
    { input: 20, output: 15, cacheRead: 5, cacheWrite: 2, reasoning: 3, steps: 2 },
  ]);
  assert.equal(sum.input, 120);
  assert.equal(sum.output, 65);
  assert.equal(sum.cacheRead, 35);
  assert.equal(sum.cacheWrite, 2);
  assert.equal(sum.reasoning, 13);
  assert.equal(sum.steps, 3);
  assert.equal(sum.total, 185);
});

test("summarizeTokenChats：三时段正确拆分并按累计降序", () => {
  const chats: Record<string, any> = {
    "group:g1": { chatKey: "group:g1", scope: "group", days: {
      "2026-12-22": { input: 100, output: 50, cacheRead: 0, cacheWrite: 0, reasoning: 0, steps: 1 },
      "2026-11-10": { input: 500, output: 200, cacheRead: 0, cacheWrite: 0, reasoning: 0, steps: 1 },
    } },
    "c2c:u1": { chatKey: "c2c:u1", scope: "c2c", days: {
      "2026-12-22": { input: 10, output: 5, cacheRead: 0, cacheWrite: 0, reasoning: 0, steps: 1 },
    } },
  };
  const now = new Date("2026-12-22T10:00:00Z");
  const rows = summarizeTokenChats(chats, now);
  assert.equal(rows.length, 2);
  assert.equal(rows[0]!.chatKey, "group:g1"); // 累计 850 > 15
  assert.equal(rows[0]!.day.total, 150);
  assert.equal(rows[0]!.all.total, 850);
  assert.equal(rows[1]!.day.total, 15);
});

test("sumChatSummaries：把会话列表汇总成三时段总量", () => {
  const chats: Record<string, any> = {
    "group:g1": { chatKey: "group:g1", scope: "group", days: { "2026-12-22": { input: 100, output: 50, cacheRead: 0, cacheWrite: 0, reasoning: 0, steps: 1 } } },
    "c2c:u1": { chatKey: "c2c:u1", scope: "c2c", days: { "2026-12-22": { input: 10, output: 5, cacheRead: 0, cacheWrite: 0, reasoning: 0, steps: 1 } } },
  };
  const rows = summarizeTokenChats(chats, new Date("2026-12-22T10:00:00Z"));
  const periods = sumChatSummaries(rows);
  assert.equal(periods.day.total, 165);
  assert.equal(periods.day.input, 110);
  assert.equal(periods.day.steps, 2);
});

test("legacyChatFromDaily：整表归到 system:legacy，空表返回空", () => {
  const got = legacyChatFromDaily({ "2026-12-22": { input: 100, output: 50, cacheRead: 0, cacheWrite: 0, reasoning: 0, steps: 1 } });
  assert.equal(got["system:legacy"]!.scope, "system");
  assert.equal(got["system:legacy"]!.days["2026-12-22"]!.input, 100);
  assert.deepEqual(legacyChatFromDaily({}), {});
});
