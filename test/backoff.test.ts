import { test } from "node:test";
import assert from "node:assert/strict";
import { withJitter, JITTER_RATIO } from "../src/host/qq/backoff.js";

test("withJitter：随机源 0.5 → 无抖动（中值）", () => {
  assert.equal(withJitter(10000, () => 0.5), 10000);
});

test("withJitter：随机源 0 → 下限 (1 - jitter)", () => {
  const out = withJitter(10000, () => 0);
  assert.equal(out, Math.round(10000 * (1 - JITTER_RATIO)));
});

test("withJitter：随机源 1 → 上限 (1 + jitter)", () => {
  const out = withJitter(10000, () => 1);
  assert.equal(out, Math.round(10000 * (1 + JITTER_RATIO)));
});

test("withJitter：结果始终落在 ±20% 区间内", () => {
  for (const r of [0, 0.1, 0.25, 0.5, 0.75, 0.9, 1]) {
    const out = withJitter(5000, () => r);
    assert.ok(out >= 5000 * (1 - JITTER_RATIO) - 1 && out <= 5000 * (1 + JITTER_RATIO) + 1,
      `r=${r} 结果 ${out} 越界`);
  }
});

test("withJitter：非法/零延迟安全处理", () => {
  assert.equal(withJitter(0, () => 0.5), 0);
  assert.equal(withJitter(-100, () => 0.5), 0);
  assert.equal(withJitter(NaN, () => 0.5), 0);
});

test("withJitter：非法随机源回落中值", () => {
  assert.equal(withJitter(10000, () => NaN), 10000);
});
