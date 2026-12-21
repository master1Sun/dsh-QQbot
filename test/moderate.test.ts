import { test } from "node:test";
import assert from "node:assert/strict";
import {
  parseVerdict, attributionGuard, minutesForLevel, moderationSystemPrompt,
  type ModerationVerdict,
} from "../src/host/moderation/moderate.js";
import type { ModerationConfig } from "../src/host/moderation/store.js";

const config = (over: Partial<ModerationConfig> = {}): ModerationConfig => ({
  enabled: true,
  categories: ["abuse", "flood"],
  rules: ["禁止刷屏"],
  durations: { min: 1, max: 1440 },
  whitelist: [],
  strictness: "lenient",
  escalateEnabled: false,
  escalateMode: "linear",
  escalateFactor: 1,
  escalateSteps: [],
  escalateCap: 43200,
  strikeWindowDays: 30,
  ...over,
});

test("parseVerdict：合法 JSON", () => {
  const v = parseVerdict('{"level":"medium","category":"abuse","reason":"这句话带了脏字","certain":true}');
  assert.equal(v.level, "medium");
  assert.equal(v.category, "abuse");
  assert.equal(v.reason, "这句话带了脏字");
});

test("parseVerdict：markdown 代码围栏 + 前后解释文字", () => {
  const v = parseVerdict('好的，判定如下：\n```json\n{"level":"light","category":"flood","reason":"连着刷了好几条","certain":true}\n```\n以上。');
  assert.equal(v.level, "light");
  assert.equal(v.category, "flood");
});

test("parseVerdict：解析失败一律 none（绝不误禁言）", () => {
  for (const bad of ["", "不是 JSON", "{}", '{"level":"critical","reason":"x"}', '{"level":"none"耳鼻'] as string[]) {
    const v = parseVerdict(bad);
    assert.equal(v.level, "none", `应 none：${bad}`);
  }
});

test("parseVerdict：certain=false 放行", () => {
  const v = parseVerdict('{"level":"severe","category":"abuse","reason":"他好像在骂人","certain":false}');
  assert.equal(v.level, "none");
  assert.ok(v.reason.includes("证据不确定"));
});

test("parseVerdict：理由自相矛盾放行（未针对具体对象）", () => {
  const v = parseVerdict('{"level":"medium","category":"abuse","reason":"没有针对具体的人，只是讨论这个词","certain":true}');
  assert.equal(v.level, "none");
  assert.ok(v.reason.includes("自相矛盾"));
});

test("parseVerdict：severity 收敛到 0-100", () => {
  const v = parseVerdict('{"level":"medium","category":"abuse","reason":"确实骂人了","certain":true,"severity":150}');
  assert.equal(v.severity, 100);
  const v2 = parseVerdict('{"level":"light","reason":"轻微","certain":true,"severity":-5}');
  assert.equal(v2.severity, 0);
});

test("parseVerdict：minutes 收敛到配置区间", () => {
  const v = parseVerdict('{"level":"medium","reason":"确实骂人了","certain":true,"minutes":9999}', config());
  assert.equal(v.suggestedMinutes, 1440);
});

test("parseVerdict：rule 白名单——复述审核原则被丢弃", () => {
  const v = parseVerdict('{"level":"light","reason":"刷屏了","certain":true,"rule":"单个语气词不算人身攻击；最多 light"}', config());
  assert.equal(v.rule, "");
});

test("parseVerdict：reason 里的审核原则复述被中和", () => {
  const v = parseVerdict('{"level":"light","reason":"拿不准，宁可放过","certain":true}', config());
  assert.equal(v.reason, "这条消息不符合群公约");
});

test("minutesForLevel：severity 缓入曲线插值", () => {
  const c = config({ durations: { min: 10, max: 110 } });
  const v: ModerationVerdict = { level: "medium", category: "abuse", reason: "", severity: 50 };
  const m = minutesForLevel(c, "medium", v, "llm");
  assert.equal(m, 35); // 10 + 100 × 0.5² = 35
});

test("minutesForLevel：老模型 suggestedMinutes 收敛到区间", () => {
  const c = config({ durations: { min: 10, max: 110 } });
  const v: ModerationVerdict = { level: "severe", category: "abuse", reason: "", suggestedMinutes: 500 };
  assert.equal(minutesForLevel(c, "severe", v, "llm"), 110);
});

test("minutesForLevel：等级兜底强度（轻 0.15 / 中 0.5 / 重 0.9）", () => {
  const c = config({ durations: { min: 0, max: 100 } });
  assert.equal(minutesForLevel(c, "light"), 2);  // 100×0.15²=2.25→2
  assert.equal(minutesForLevel(c, "medium"), 25);
  assert.equal(minutesForLevel(c, "severe"), 81); // 100×0.9²=81
  assert.equal(minutesForLevel(c, "none"), 0);
});

test("attributionGuard：none 判定原样返回", () => {
  const v: ModerationVerdict = { level: "none", category: "none", reason: "没问题" };
  assert.equal(attributionGuard(v, "任意内容"), v);
});

test("attributionGuard：纯接话/无实义内容放行", () => {
  const v: ModerationVerdict = { level: "medium", category: "abuse", reason:"骂人", certain: true } as any;
  const g = attributionGuard(v, "<@12345> 说话");
  assert.equal(g.level, "none");
  assert.ok(g.reason.includes("没有可判定"));
});

test("attributionGuard：依据来自聊天背景（张冠李戴）放行", () => {
  const v: ModerationVerdict = { level: "medium", category: "abuse", reason: "这句话带了脏字", certain: true } as any;
  const g = attributionGuard(v, "我同意楼上", {
    recent: [{ sender: "张三", content: "你就是个傻逼" }],
  });
  assert.equal(g.level, "none");
  assert.ok(g.reason.includes("别人"));
});

test("attributionGuard：真实违规（依据落在当前消息）保留", () => {
  const v: ModerationVerdict = { level: "medium", category: "abuse", reason: "这句话带了脏字", certain: true } as any;
  const g = attributionGuard(v, "你就是个傻逼，滚", {
    recent: [{ sender: "张三", content: "今天天气不错" }],
  });
  assert.equal(g.level, "medium");
});

test("moderationSystemPrompt：包含自定义规则与分类", () => {
  const p = moderationSystemPrompt(config());
  assert.ok(p.includes("禁止刷屏"));
  assert.ok(p.includes("输出格式"));
  assert.ok(p.includes("reason"));
});
