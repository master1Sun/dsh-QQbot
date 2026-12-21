import { test } from "node:test";
import assert from "node:assert/strict";
import { sanitizeMemoryText, rankMemoryEntries, replaceMemoryEntry, normalizeChatName, CHAT_NAME_MAX_CHARS, type MemoryEntry } from "../src/host/infra/memory.js";

test("sanitizeMemoryText：剥离 markdown 标记与装饰", () => {
  assert.equal(sanitizeMemoryText("**用户叫涛涛**"), "用户叫涛涛");
  assert.equal(sanitizeMemoryText("【重要】群里在准备团建"), "重要群里在准备团建");
  assert.equal(sanitizeMemoryText("- 用户喜欢简洁回复"), "用户喜欢简洁回复");
  assert.equal(sanitizeMemoryText("1. 今天是周一"), "今天是周一");
});

test("sanitizeMemoryText：剥离 emoji 与符号图元", () => {
  // 😊 是 Extended_Pictographic，会被剥离；★ 是普通符号（非图元），保留原样。
  assert.equal(sanitizeMemoryText("喜欢简洁回复 😊"), "喜欢简洁回复");
  assert.equal(sanitizeMemoryText("★重点★"), "★重点★");
});

test("sanitizeMemoryText：折叠连续空白", () => {
  assert.equal(sanitizeMemoryText("用户   叫   涛涛"), "用户 叫 涛涛");
  assert.equal(sanitizeMemoryText("  前后都有空格  "), "前后都有空格");
});

test("sanitizeMemoryText：按显示宽度截断（中文按 2 计）", () => {
  const out = sanitizeMemoryText("用户叫涛涛喜欢简洁回复", 10);
  // 每字宽 2，10 → 5 个字
  assert.equal(out, "用户叫涛涛");
});

test("sanitizeMemoryText：空内容返回空串", () => {
  assert.equal(sanitizeMemoryText(""), "");
  assert.equal(sanitizeMemoryText("😊😊"), "");
});

const entries = (texts: string[]): MemoryEntry[] => texts.map((text) => ({ text }));

test("rankMemoryEntries：相关旧记忆被召回，即使它在很后面", () => {
  const all = entries([
    "用户喜欢简洁回复",
    "群里在准备团建",
    "用户住在北京",
    "团建地点定在西山森林公园，时间是十月中旬",
    "用户养了一只猫",
  ]);
  const ranked = rankMemoryEntries(all, "团建什么时候在哪里", 3);
  assert.ok(ranked.length > 0);
  assert.ok(ranked.some((e) => e.text.includes("西山")), "含团建时间地点的记忆应被召回");
});

test("rankMemoryEntries：相关性排序——最相关的排最前", () => {
  const all = entries([
    "用户叫涛涛",
    "用户喜欢喝咖啡",
    "用户的咖啡机是意式半自动，每天早晨都会做一杯拿铁",
    "群里有人养猫",
  ]);
  const ranked = rankMemoryEntries(all, "咖啡机是什么牌子", 4);
  assert.ok(ranked[0]!.text.includes("咖啡机"), `最相关应排第一，实际：${ranked[0]!.text}`);
});

test("rankMemoryEntries：全不相关时退回最近 top-k", () => {
  const all = entries(["甲", "乙", "丙", "丁"]);
  const ranked = rankMemoryEntries(all, "完全无关的查询xyz", 2);
  assert.deepEqual(ranked, [entries(["丙"])[0], entries(["丁"])[0]]);
});

test("rankMemoryEntries：无 query / 空记忆", () => {
  const all = entries(["一", "二", "三"]);
  assert.deepEqual(rankMemoryEntries(all, "", 2), [entries(["二"])[0], entries(["三"])[0]]);
  assert.deepEqual(rankMemoryEntries([], "任意"), []);
});

test("rankMemoryEntries：中文 bigram 命中优先于单字", () => {
  const all = entries([
    "用户提到过团这个字",
    "团建计划已经定下来了",
  ]);
  const ranked = rankMemoryEntries(all, "团建", 2);
  assert.ok(ranked[0]!.text.includes("团建计划"), "bigram『团建』命中的应排前");
});

test("replaceMemoryEntry：按索引替换且净化文本", () => {
  const all = entries(["甲", "乙", "丙"]);
  const next = replaceMemoryEntry(all, 1, "**用户叫涛涛** 😊");
  assert.deepEqual(next, entries(["甲", "用户叫涛涛", "丙"]));
  assert.deepEqual(all, entries(["甲", "乙", "丙"]), "不改动原数组");
});

test("replaceMemoryEntry：索引非法或内容为空返回 null", () => {
  const all = entries(["甲", "乙"]);
  assert.equal(replaceMemoryEntry(all, -1, "新"), null);
  assert.equal(replaceMemoryEntry(all, 2, "新"), null);
  assert.equal(replaceMemoryEntry(all, 1.5, "新"), null);
  assert.equal(replaceMemoryEntry(all, 0, "😊"), null);
});

test("normalizeChatName：去空白、压缩内部空格", () => {
  assert.equal(normalizeChatName("  张  三  "), "张 三");
  assert.equal(normalizeChatName("涛涛"), "涛涛");
});

test("normalizeChatName：非字符串与空内容返回空串（用于清除备注）", () => {
  assert.equal(normalizeChatName(undefined), "");
  assert.equal(normalizeChatName(null), "");
  assert.equal(normalizeChatName(123), "");
  assert.equal(normalizeChatName("   "), "");
});

test("normalizeChatName：按显示宽度截断（中文按 2 计）", () => {
  const name = normalizeChatName("中".repeat(CHAT_NAME_MAX_CHARS + 10));
  assert.equal([...name].length, CHAT_NAME_MAX_CHARS / 2);
  const ascii = normalizeChatName("a".repeat(CHAT_NAME_MAX_CHARS + 10));
  assert.equal(ascii.length, CHAT_NAME_MAX_CHARS);
});
