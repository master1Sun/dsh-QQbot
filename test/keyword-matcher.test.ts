import { test } from "node:test";
import assert from "node:assert/strict";
import { KeywordMatcher, normalizeWordText, wordVariants } from "../src/host/guild-keyword-mod/matcher.js";

test("normalizeWordText：全角转半角、小写、去空白标点图元", () => {
  assert.equal(normalizeWordText("傻 逼"), "傻逼");
  assert.equal(normalizeWordText("ＳＢ"), "sb");
  assert.equal(normalizeWordText("傻*逼！"), "傻逼");
  assert.equal(normalizeWordText("Add💥Group"), "addgroup");
});

test("wordVariants：单字词只返回自身（避免误伤）", () => {
  assert.deepEqual(wordVariants("麻"), ["麻"]);
  assert.deepEqual(wordVariants("马"), ["马"]);
});

test("wordVariants：多字词生成谐音变体", () => {
  const v = wordVariants("尼玛");
  assert.ok(v.includes("尼玛"));
  assert.ok(v.includes("你妈"), `应含『你妈』，实际：${v.join(",")}`);
  assert.ok(v.includes("泥马") || v.includes("你马"));
});

test("KeywordMatcher：单词命中", () => {
  const m = new KeywordMatcher(["广告"]);
  assert.deepEqual(m.match("这是一条广告消息"), ["广告"]);
  assert.deepEqual(m.match("正常聊天内容"), []);
});

test("KeywordMatcher：一次扫描命中多个词", () => {
  const m = new KeywordMatcher(["广告", "赌博", "诈骗"]);
  assert.deepEqual(m.match("赌博诈骗广告都来"), ["赌博", "诈骗", "广告"]);
});

test("KeywordMatcher：变体归一化命中（插空格/全角/谐音）", () => {
  const m = new KeywordMatcher(["傻逼", "尼玛"]);
  assert.deepEqual(m.match("你就是个傻 逼"), ["傻逼"]);
  assert.deepEqual(m.match("尼玛的"), ["尼玛"]);
  assert.deepEqual(m.match("你妈的"), ["尼玛"], "谐音变体应命中并归回原词");
});

test("KeywordMatcher：单字词不会误伤正常词", () => {
  const m = new KeywordMatcher(["麻"]);
  // 「麻烦」含「麻」字但归一化后确实包含单字词，应命中（这是子串匹配的既有语义），
  // 关键是谐音「马」不会被当成「麻」——即不会因谐音表而扩大单字词的命中面。
  assert.deepEqual(m.match("马上就到"), [], "单字『麻』不应因谐音把『马』也算命中");
});

test("KeywordMatcher：输出去重且遵守 limit", () => {
  const m = new KeywordMatcher(["广告", "广"]);
  const hit = m.match("广告广告广告", 5);
  // Aho-Corasick 扫到「广」先输出短词、再到「告」输出长词；顺序依命中时刻，同词只报一次。
  assert.equal(hit.length, 2);
  assert.ok(hit.includes("广告"));
  assert.ok(hit.includes("广"));
  const limited = m.match("广告赌博诈骗", 2);
  assert.equal(limited.length, 2);
});

test("KeywordMatcher：空词表/空内容", () => {
  assert.deepEqual(new KeywordMatcher([]).match("任意内容"), []);
  assert.deepEqual(new KeywordMatcher(["广告"]).match(""), []);
});

test("性能基准：千词表 + 长文本应在合理时间内完成", () => {
  const words = Array.from({ length: 1000 }, (_, i) => `违规词${i}`);
  const m = new KeywordMatcher(words);
  const text = "这是一段很长的正常聊天内容，".repeat(200) + "违规词500 出现在最后";
  const start = Date.now();
  const hit = m.match(text, 5);
  const elapsed = Date.now() - start;
  assert.ok(hit.includes("违规词500"));
  assert.ok(elapsed < 500, `单次扫描应很快，实际 ${elapsed}ms`);
});
