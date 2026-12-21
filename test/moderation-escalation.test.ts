import { test } from "node:test";
import assert from "node:assert/strict";
import {
  escalateDuration, normalizeEscalateSteps, DEFAULT_ESCALATION, MUTE_MAX_MINUTES,
  type EscalationSettings,
} from "../src/shared/moderation-escalation.js";

const settings = (over: Partial<EscalationSettings> = {}): EscalationSettings => ({
  ...DEFAULT_ESCALATION, ...over,
});

test("normalizeEscalateSteps：过滤非法值、截断上限、限制 20 项", () => {
  const out = normalizeEscalateSteps([1, 5, 0, -3, 9.6, "12", 999999]);
  assert.equal(out[0], 1);
  assert.equal(out[1], 5);
  assert.equal(out[2], 10); // 9.6 → round 10
  assert.equal(out[3], 12); // "12" → 12
  assert.equal(out[4], MUTE_MAX_MINUTES); // 超大 → clamp
  assert.equal(out.length, 5);
  assert.deepEqual(normalizeEscalateSteps("nope" as any), []);
  assert.equal(normalizeEscalateSteps(Array.from({ length: 30 }, (_, i) => i + 1)).length, 20);
});

test("关闭叠加：始终按基础时长，不受封顶影响", () => {
  const s = settings({ escalateEnabled: false });
  assert.equal(escalateDuration(10, s, 5), 10);
  assert.equal(escalateDuration(10, s, 1), 10);
  assert.equal(escalateDuration(0, s, 3), 0);
});

test("基础时长为 0：任何模式都不禁言", () => {
  assert.equal(escalateDuration(0, settings({ escalateMode: "geometric" }), 3), 0);
});

test("linear 线性递增：base × (1 + 系数 × (n-1))", () => {
  const s = settings({ escalateMode: "linear", escalateFactor: 1 });
  assert.equal(escalateDuration(10, s, 1), 10);
  assert.equal(escalateDuration(10, s, 2), 20);
  assert.equal(escalateDuration(10, s, 5), 50);
  const s2 = settings({ escalateMode: "linear", escalateFactor: 0.5 });
  assert.equal(escalateDuration(10, s2, 3), 20); // 10 × (1 + 0.5×2)
});

test("geometric 倍数递增：base × 系数^(n-1)", () => {
  const s = settings({ escalateMode: "geometric", escalateFactor: 2 });
  assert.equal(escalateDuration(10, s, 1), 10);
  assert.equal(escalateDuration(10, s, 2), 20);
  assert.equal(escalateDuration(10, s, 4), 80);
});

test("custom 阶梯：按第 N 项取值，超出取最后一项", () => {
  const s = settings({ escalateMode: "custom", escalateSteps: [5, 15, 60] });
  assert.equal(escalateDuration(10, s, 1), 5);
  assert.equal(escalateDuration(10, s, 2), 15);
  assert.equal(escalateDuration(10, s, 3), 60);
  assert.equal(escalateDuration(10, s, 9), 60); // 超出取最后
});

test("custom 阶梯为空：回退 linear（系数按 1）", () => {
  const s = settings({ escalateMode: "custom", escalateSteps: [] });
  assert.equal(escalateDuration(10, s, 3), 30);
});

test("封顶 cap 生效，且 offense < 1 按第 1 次算", () => {
  const s = settings({ escalateMode: "linear", escalateFactor: 10, escalateCap: 100 });
  assert.equal(escalateDuration(10, s, 50), 100); // 封顶
  assert.equal(escalateDuration(10, s, 0), 10);   // offense 0 → 1
  assert.equal(escalateDuration(10, s, -5), 10);
});

test("系数非法时收敛到合法范围", () => {
  // clamp 把 0 收敛到下限 0.1：10 × 0.1² = 0.1，最终再兜底到最小 1 分钟。
  const s = settings({ escalateMode: "geometric", escalateFactor: 0 });
  assert.equal(escalateDuration(10, s, 3), 1);
  // NaN 走 fallback=1：10 × 1² = 10
  const s2 = settings({ escalateMode: "geometric", escalateFactor: NaN });
  assert.equal(escalateDuration(10, s2, 3), 10);
});
