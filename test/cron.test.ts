import { test } from "node:test";
import assert from "node:assert/strict";
import { parseCron, isValidCron, nextCronRun, tzOffsetMs, wallToEpoch } from "../src/shared/cron.js";

// Asia/Shanghai 无夏令时，固定 +08:00；用上海时区避免 DST 对断言的干扰。
const TZ = "Asia/Shanghai";
const at = (s: string) => new Date(s);

test("parseCron：合法表达式", () => {
  const every = parseCron("* * * * *");
  assert.ok(every);
  assert.deepEqual(every!.minute, Array.from({ length: 60 }, (_, i) => i));
  assert.deepEqual(every!.hour, Array.from({ length: 24 }, (_, i) => i));
  assert.equal(every!.domStar, true);
  assert.equal(every!.dowStar, true);

  const workday = parseCron("0 9 * * 1-5");
  assert.ok(workday);
  assert.deepEqual(workday!.minute, [0]);
  assert.deepEqual(workday!.hour, [9]);
  assert.deepEqual(workday!.dow, [1, 2, 3, 4, 5]);
  assert.equal(workday!.domStar, true);
  assert.equal(workday!.dowStar, false);

  const step = parseCron("*/15 * * * *");
  assert.ok(step);
  assert.deepEqual(step!.minute, [0, 15, 30, 45]);

  const names = parseCron("0 0 1 JAN MON");
  assert.ok(names);
  assert.deepEqual(names!.month, [1]);
  assert.deepEqual(names!.dow, [1]);

  // cron 约定 7 = 周日 = 0
  const sun7 = parseCron("0 0 * * 7");
  assert.ok(sun7);
  assert.deepEqual(sun7!.dow, [0]);
});

test("parseCron：非法表达式返回 null", () => {
  for (const bad of [
    "", "* * * *", "* * * * * *", // 段数不对
    "60 * * * *", "0 24 * * *", "0 0 0 * *", "0 0 32 * *", "0 0 * 13 *",
    "*/0 * * * *", "5-1 * * * *", "abc * * * *", "0 0 * * 8",
    "*/1e2 * * * *", "*/+2 * * * *", "1-5/2.5 * * * *",
  ]) {
    assert.equal(parseCron(bad), null, `应非法：${bad}`);
    assert.equal(isValidCron(bad), false, `isValidCron 应 false：${bad}`);
  }
  assert.equal(isValidCron("30 4 * * *"), true);
});

test("nextCronRun：每天固定时刻，返回下一次（严格大于 now）", () => {
  // 2026-06-01 08:00 +08 = 00:00Z；下一次 09:00 +08 = 01:00Z
  const next = nextCronRun("0 9 * * *", TZ, at("2026-06-01T00:00:00.000Z"));
  assert.ok(next);
  assert.equal(next!.toISOString(), "2026-06-01T01:00:00.000Z");

  // 恰好在触发点：应跳到明天，而不是返回当前
  const onPoint = nextCronRun("0 9 * * *", TZ, at("2026-06-01T01:00:00.000Z"));
  assert.ok(onPoint);
  assert.equal(onPoint!.toISOString(), "2026-06-02T01:00:00.000Z");
});

test("nextCronRun：分钟步长", () => {
  // 每 15 分钟：01:07Z (=09:07+08) 之后下一次 09:15 = 01:15Z
  const next = nextCronRun("*/15 * * * *", TZ, at("2026-06-01T01:07:00.000Z"));
  assert.ok(next);
  assert.equal(next!.toISOString(), "2026-06-01T01:15:00.000Z");
});

test("nextCronRun：工作日跳过周末", () => {
  // 2026-06-05 是周五；09:00+08 之后，下一次工作日的 09:00 是周一 06-08
  const next = nextCronRun("0 9 * * 1-5", TZ, at("2026-06-05T02:00:00.000Z"));
  assert.ok(next);
  assert.equal(next!.toISOString(), "2026-06-08T01:00:00.000Z");
});

test("nextCronRun：dom/dow 的 OR 语义", () => {
  // 每月 1 号 或 每周一 的 09:00。2026-06-02 是周二，最近的是 06-08 周一
  const next = nextCronRun("0 9 1 * 1", TZ, at("2026-06-02T01:00:00.000Z"));
  assert.ok(next);
  assert.equal(next!.toISOString(), "2026-06-08T01:00:00.000Z");
});

test("nextCronRun：不可能的日期组合返回 null", () => {
  // 2 月 30 日不存在，最多前瞻 5 年，应返回 null
  const next = nextCronRun("0 0 30 2 *", TZ, at("2026-01-01T00:00:00.000Z"));
  assert.equal(next, null);
});

test("nextCronRun：非法表达式返回 null", () => {
  assert.equal(nextCronRun("not a cron", TZ, at("2026-01-01T00:00:00.000Z")), null);
});

test("tzOffsetMs / wallToEpoch：上海固定偏移 +8h", () => {
  const epoch = at("2026-06-01T04:00:00.000Z").getTime();
  assert.equal(tzOffsetMs(epoch, TZ), 8 * 3600_000);
  // 墙钟 12:00 +08 = 04:00Z
  assert.equal(wallToEpoch(2026, 6, 1, 12, 0, TZ), epoch);
});

test("tzOffsetMs：非法时区回退上海，不崩溃", () => {
  const epoch = at("2026-06-01T04:00:00.000Z").getTime();
  assert.equal(tzOffsetMs(epoch, "Invalid/Zone"), 8 * 3600_000);
});

// ── 差分测试：字段跳跃算法 vs 逐分钟参考实现 ──────────────────────────────
// 参考实现刻意保持与旧版一致的朴素逻辑，用来证明新算法不改变任何可观测结果。
import { parseCron as parseRef, tzOffsetMs as offRef, wallToEpoch as wallRef } from "../src/shared/cron.js";

function referenceNext(expr: string, tz: string, now: Date, limitMin = 3 * 366 * 24 * 60): Date | null {
  const c = parseRef(expr);
  if (!c) return null;
  const start = new Date(now.getTime() + offRef(now.getTime(), tz) + 60_000);
  for (let i = 0; i < limitMin; i++) {
    const y = start.getUTCFullYear(), mo = start.getUTCMonth() + 1, d = start.getUTCDate();
    const h = start.getUTCHours(), mi = start.getUTCMinutes();
    const epoch = wallRef(y, mo, d, h, mi, tz);
    if (epoch > now.getTime()) {
      const wd = new Date(Date.UTC(y, mo - 1, d)).getUTCDay();
      const domOk = c.dom.includes(d), dowOk = c.dow.includes(wd);
      const dayOk = c.domStar && c.dowStar ? true
        : c.domStar ? dowOk : c.dowStar ? domOk : domOk || dowOk;
      if (dayOk && c.month.includes(mo) && c.hour.includes(h) && c.minute.includes(mi)) return new Date(epoch);
    }
    start.setTime(start.getTime() + 60_000);
  }
  return null;
}

test("差分测试：字段跳跃与逐分钟枚举结果一致", () => {
  const cases = [
    ["* * * * *", "2026-06-01T00:00:00.000Z"],
    ["0 9 * * *", "2026-06-01T01:05:00.000Z"],
    ["*/15 * * * *", "2026-06-01T01:07:00.000Z"],
    ["30 4 1 * *", "2026-06-01T00:00:00.000Z"],
    ["0 9 * * 1-5", "2026-06-05T02:00:00.000Z"],
    ["0 0 1 1 *", "2026-06-01T00:00:00.000Z"],
    ["5,20,35,50 * * * *", "2026-06-01T01:11:00.000Z"],
    ["0 0 * * 0", "2026-06-01T00:00:00.000Z"], // 周日
    ["0 12 15 * *", "2026-06-01T00:00:00.000Z"],
    ["45 8 1,15 * *", "2026-06-01T01:00:00.000Z"],
  ];
  for (const [expr, nowStr] of cases) {
    const now = at(nowStr);
    const fast = nextCronRun(expr, TZ, now);
    const slow = referenceNext(expr, TZ, now);
    assert.equal(fast?.toISOString() ?? null, slow?.toISOString() ?? null,
      `表达式 ${expr} @ ${nowStr} 结果不一致`);
  }
});

test("差分测试：跨月/跨年边界", () => {
  const cases = [
    ["0 0 1 * *", "2026-06-30T16:00:00.000Z"], // 月末 → 下月 1 号
    ["0 0 1 1 *", "2026-12-31T16:00:00.000Z"], // 年末 → 明年元旦
    ["0 0 29 2 *", "2027-01-01T00:00:00.000Z"], // 闰年 2/29 → 2028
  ];
  for (const [expr, nowStr] of cases) {
    const now = at(nowStr);
    const fast = nextCronRun(expr, TZ, now);
    const slow = referenceNext(expr, TZ, now, 3 * 366 * 24 * 60);
    assert.equal(fast?.toISOString() ?? null, slow?.toISOString() ?? null,
      `边界 ${expr} @ ${nowStr} 结果不一致`);
  }
});
