import { test } from "node:test";
import assert from "node:assert/strict";
import {
  parseGuildVerdict, minutesForGuildLevel, guildModSystemPrompt, GUILD_CATEGORY_LABELS,
} from "../src/host/guild-moderation/engine.js";
import type { GuildModConfig } from "../src/host/guild-moderation/store.js";

const config = (over: Partial<GuildModConfig> = {}): GuildModConfig => ({
  enabled: true,
  categories: ["abuse", "ad_spam"],
  rules: ["禁止刷广告"],
  durations: { light: 5, medium: 60, severe: 1440 },
  actions: { deleteMessage: true, mute: true } as any,
  whitelist: [],
  channelIds: [],
  ...over,
});

test("parseGuildVerdict：合法 JSON", () => {
  const v = parseGuildVerdict('{"level":"medium","category":"abuse","reason":"这句话骂人了"}');
  assert.equal(v.level, "medium");
  assert.equal(v.category, "abuse");
});

test("parseGuildVerdict：代码围栏", () => {
  const v = parseGuildVerdict('```json\n{"level":"light","category":"flood","reason":"刷屏了"}\n```');
  assert.equal(v.level, "light");
  assert.equal(v.category, "flood");
});

test("parseGuildVerdict：解析失败/非法等级一律 none", () => {
  for (const bad of ["", "乱码", '{"level":"extreme","reason":"x"}', "{}"]) {
    assert.equal(parseGuildVerdict(bad).level, "none");
  }
});

test("parseGuildVerdict：非法 category 回落 none", () => {
  const v = parseGuildVerdict('{"level":"light","category":"unknown_cat","reason":"x"}');
  assert.equal(v.category, "none");
});

test("parseGuildVerdict：自洽铁律——否定违规却判违规时放行", () => {
  const v = parseGuildVerdict('{"level":"medium","category":"abuse","reason":"并没有针对具体的人，只是提到这个词"}');
  assert.equal(v.level, "none");
  assert.ok(v.reason.includes("自相矛盾"));
});

test("parseGuildVerdict：reason 无内部术语时原样保留", () => {
  const v = parseGuildVerdict('{"level":"light","category":"flood","reason":"连着刷了好几条一样的内容"}');
  assert.equal(v.reason, "连着刷了好几条一样的内容");
});

test("minutesForGuildLevel：三级时长映射", () => {
  const c = config();
  assert.equal(minutesForGuildLevel(c, "light"), 5);
  assert.equal(minutesForGuildLevel(c, "medium"), 60);
  assert.equal(minutesForGuildLevel(c, "severe"), 1440);
  assert.equal(minutesForGuildLevel(c, "none"), 0);
});

test("guildModSystemPrompt：含自定义规则、分类与输出格式", () => {
  const p = guildModSystemPrompt(config());
  assert.ok(p.includes("禁止刷广告"));
  assert.ok(p.includes("输出格式"));
  assert.ok(GUILD_CATEGORY_LABELS.abuse);
});
