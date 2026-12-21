import { test } from "node:test";
import assert from "node:assert/strict";
import {
  COMMAND_TIMEOUT_MIN_MS,
  COMMAND_TIMEOUT_MAX_LIMIT_MS,
  normalizeTimeoutMs,
  normalizeEnv,
  contentDigest,
  gateSkipReason,
  nextDailyRun,
  runWithConcurrency,
  type ScheduleEntry,
} from "../src/host/schedule/schedule.js";
import { SHANGHAI_OFFSET_MS } from "../src/shared/time.js";
import { archiveCutoffMonth } from "../src/host/infra/archive.js";

// 用最小 entry 构造被测对象；只填 gateSkipReason 会读到的字段。
const entry = (patch: Partial<ScheduleEntry> = {}): ScheduleEntry => ({
  id: "t1",
  createdAt: "2026-01-01T00:00:00.000Z",
  scope: "group",
  openid: "g1",
  type: "daily",
  time: "09:00",
  content: "hello",
  ...patch,
});

// ── normalizeTimeoutMs ──────────────────────────────────────────────────────

test("normalizeTimeoutMs：空值用内置默认（undefined）", () => {
  assert.equal(normalizeTimeoutMs(undefined), undefined);
  assert.equal(normalizeTimeoutMs(null), undefined);
  assert.equal(normalizeTimeoutMs(""), undefined);
});

test("normalizeTimeoutMs：非法数字回退 undefined", () => {
  assert.equal(normalizeTimeoutMs("abc"), undefined);
  assert.equal(normalizeTimeoutMs(0), undefined);
  assert.equal(normalizeTimeoutMs(-5), undefined);
  assert.equal(normalizeTimeoutMs(NaN), undefined);
  assert.equal(normalizeTimeoutMs(Infinity), undefined);
});

test("normalizeTimeoutMs：夹到 [1s, 10min] 且四舍五入", () => {
  assert.equal(normalizeTimeoutMs(500), COMMAND_TIMEOUT_MIN_MS);
  assert.equal(normalizeTimeoutMs(999999), COMMAND_TIMEOUT_MAX_LIMIT_MS);
  assert.equal(normalizeTimeoutMs(5400.6), 5401);
  assert.equal(normalizeTimeoutMs(12345), 12345);
});

// ── normalizeEnv ────────────────────────────────────────────────────────────

test("normalizeEnv：非对象/数组回退 undefined", () => {
  assert.equal(normalizeEnv(undefined), undefined);
  assert.equal(normalizeEnv(null), undefined);
  assert.equal(normalizeEnv("x"), undefined);
  assert.equal(normalizeEnv([1, 2]), undefined);
});

test("normalizeEnv：只保留合法键名 + 字符串化值，丢弃空项", () => {
  assert.deepEqual(
    normalizeEnv({ API_KEY: "abc", "bad-key": "x", "1BAD": "y", NUM: 42, NIL: null, UNDEF: undefined }),
    { API_KEY: "abc", NUM: "42" },
  );
});

test("normalizeEnv：全部非法时回退 undefined", () => {
  assert.equal(normalizeEnv({ "bad-key": "x", NIL: null }), undefined);
  assert.equal(normalizeEnv({}), undefined);
});

// ── contentDigest ───────────────────────────────────────────────────────────

test("contentDigest：稳定、归一化空白、区分不同内容", () => {
  const a = contentDigest("hello   world");
  assert.equal(a, contentDigest("hello world"));
  assert.equal(a, contentDigest("  hello world  "));
  assert.notEqual(a, contentDigest("hello WORLD"));
  assert.match(a, /^[0-9a-f]{16}$/);
});

// ── gateSkipReason ──────────────────────────────────────────────────────────

test("gateSkipReason：always 总是放行", () => {
  assert.equal(gateSkipReason(entry({ gate: "always" }), "任意"), null);
  assert.equal(gateSkipReason(entry(), ""), null);
});

test("gateSkipReason：nonempty 拦下空输出与占位符", () => {
  assert.match(gateSkipReason(entry({ gate: "nonempty" }), "")!, /没有实质输出/);
  assert.match(gateSkipReason(entry({ gate: "nonempty" }), "（无输出）")!, /没有实质输出/);
  assert.equal(gateSkipReason(entry({ gate: "nonempty" }), "有内容"), null);
});

test("gateSkipReason：changed 首次放行并写指纹，重复内容被拦下", () => {
  const e = entry({ gate: "changed" });
  assert.equal(e.lastDigest, undefined);
  assert.equal(gateSkipReason(e, "数据 A"), null);
  assert.ok(e.lastDigest, "首次应写入指纹");
  const first = e.lastDigest;
  assert.match(gateSkipReason(e, "数据 A")!, /与上次一致/);
  assert.equal(e.lastDigest, first, "重复不改写指纹");
  assert.equal(gateSkipReason(e, "数据 B"), null);
  assert.notEqual(e.lastDigest, first, "新内容更新指纹");
});

// ── nextDailyRun ────────────────────────────────────────────────────────────

// 上海本地 2026-06-15 08:00 = UTC 2026-06-15 00:00
const shanghai = (ymd: string, hhmm: string) => new Date(`${ymd}T${hhmm}:00+08:00`);

test("nextDailyRun：非法时间返回 null", () => {
  assert.equal(nextDailyRun("25:00", new Date()), null);
  assert.equal(nextDailyRun("09:60", new Date()), null);
  assert.equal(nextDailyRun("not-time", new Date()), null);
});

test("nextDailyRun：未到点是今天，过了点是明天（上海时间）", () => {
  const before = shanghai("2026-06-15", "08:00");
  const next1 = nextDailyRun("09:00", before);
  assert.ok(next1);
  assert.equal(next1!.toLocaleString("sv-SE", { timeZone: "Asia/Shanghai" }).slice(0, 16), "2026-06-15 09:00");

  const after = shanghai("2026-06-15", "10:00");
  const next2 = nextDailyRun("09:00", after);
  assert.ok(next2);
  assert.equal(next2!.toLocaleString("sv-SE", { timeZone: "Asia/Shanghai" }).slice(0, 16), "2026-06-16 09:00");
});

test("nextDailyRun：weekdays 跳过非指定星期（周一=1）", () => {
  // 2026-06-15 是周一。设为周五(5)，应顺延到 2026-06-19。
  const mon = shanghai("2026-06-15", "08:00");
  const next = nextDailyRun("09:00", mon, [5]);
  assert.ok(next);
  assert.equal(next!.toLocaleString("sv-SE", { timeZone: "Asia/Shanghai" }).slice(0, 10), "2026-06-19");
});

test("nextDailyRun：跨月正确", () => {
  // 6 月 30 日 10:00 之后，09:00 应顺延到 7 月 1 日
  const endOfMonth = shanghai("2026-06-30", "10:00");
  const next = nextDailyRun("09:00", endOfMonth);
  assert.ok(next);
  assert.equal(next!.toLocaleString("sv-SE", { timeZone: "Asia/Shanghai" }).slice(0, 10), "2026-07-01");
});

// ── archiveCutoffMonth（归档保留期）─────────────────────────────────────────

test("archiveCutoffMonth：0/负数/非法 → 不清理", () => {
  const now = shanghai("2026-06-15", "12:00");
  assert.equal(archiveCutoffMonth(now, 0, SHANGHAI_OFFSET_MS), null);
  assert.equal(archiveCutoffMonth(now, -3, SHANGHAI_OFFSET_MS), null);
  assert.equal(archiveCutoffMonth(now, NaN, SHANGHAI_OFFSET_MS), null);
});

test("archiveCutoffMonth：保留 N 个月的下界（含当月）", () => {
  const now = shanghai("2026-06-15", "12:00");
  assert.equal(archiveCutoffMonth(now, 1, SHANGHAI_OFFSET_MS), "2026-06");
  assert.equal(archiveCutoffMonth(now, 3, SHANGHAI_OFFSET_MS), "2026-04");
  assert.equal(archiveCutoffMonth(now, 12, SHANGHAI_OFFSET_MS), "2025-07");
});

test("archiveCutoffMonth：跨年回退正确", () => {
  const now = shanghai("2026-01-10", "12:00");
  assert.equal(archiveCutoffMonth(now, 1, SHANGHAI_OFFSET_MS), "2026-01");
  assert.equal(archiveCutoffMonth(now, 2, SHANGHAI_OFFSET_MS), "2025-12");
  assert.equal(archiveCutoffMonth(now, 13, SHANGHAI_OFFSET_MS), "2025-01");
});

test("archiveCutoffMonth：非整数月数向下取整", () => {
  const now = shanghai("2026-06-15", "12:00");
  assert.equal(archiveCutoffMonth(now, 2.9, SHANGHAI_OFFSET_MS), "2026-05");
});

// ── runWithConcurrency（调度并发池）─────────────────────────────────────────

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

test("runWithConcurrency：并发上限生效且每个元素恰好处理一次", async () => {
  const items = Array.from({ length: 10 }, (_, i) => i);
  let active = 0;
  let peak = 0;
  const seen: number[] = [];
  await runWithConcurrency(items, 3, async (item) => {
    active++;
    peak = Math.max(peak, active);
    await sleep(5);
    seen.push(item);
    active--;
  });
  assert.equal(peak, 3, "并发峰值应等于上限 3");
  assert.deepEqual(seen.slice().sort((a, b) => a - b), items, "每个元素处理一次");
});

test("runWithConcurrency：单任务抛错不影响其它任务，全部仍被处理", async () => {
  const items = [1, 2, 3, 4, 5];
  const seen: number[] = [];
  // worker 内部抛错时 runWithConcurrency 会 reject（调用方 #processEntry 已自行捕获）；
  // 这里验证 Promise.all 语义：错误向上传播，但其它 worker 已经各自跑完。
  let failed = false;
  try {
    await runWithConcurrency(items, 2, async (item) => {
      await sleep(2);
      seen.push(item);
      if (item === 3) throw new Error("boom");
    });
  } catch {
    failed = true;
  }
  assert.equal(failed, true, "错误应向上传播");
  assert.equal(seen.length, 5, "所有元素仍被派发处理");
  assert.ok(seen.includes(5), "抛错元素之后的元素也被处理");
});

test("runWithConcurrency：limit 大于元素数时不越界，空数组不报错", async () => {
  const seen: number[] = [];
  await runWithConcurrency([1, 2], 10, async (i) => { seen.push(i); });
  assert.deepEqual(seen, [1, 2]);
  await runWithConcurrency([], 3, async () => { throw new Error("不应被调用"); });
});
