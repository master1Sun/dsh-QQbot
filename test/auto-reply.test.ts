import { test } from "node:test";
import assert from "node:assert/strict";
import { normalizeAutoReplyText, matchAutoReply } from "../src/host/messaging/auto-reply.js";
import { resolveAutoReplies } from "../src/shared/config.js";
import type { AutoReplyRule } from "../src/shared/config.js";

const rule = (keyword: string, reply: string, match: "contains" | "exact" = "contains"): AutoReplyRule => ({ keyword, reply, match });

test("normalizeAutoReplyText：忽略大小写、全半角、空白与标点", () => {
  assert.equal(normalizeAutoReplyText("价 格！"), "价格");
  assert.equal(normalizeAutoReplyText("ＰＲＩＣＥ"), "price");
  assert.equal(normalizeAutoReplyText("怎么-买?"), "怎么买");
});

test("matchAutoReply：contains 按子串命中", () => {
  const rules = [rule("价格", "价目表在置顶")];
  assert.equal(matchAutoReply(rules, "请问价格多少")?.reply, "价目表在置顶");
  assert.equal(matchAutoReply(rules, "今天天气不错"), null);
});

test("matchAutoReply：exact 要求整段相等", () => {
  const rules = [rule("帮助", "这是帮助", "exact")];
  assert.equal(matchAutoReply(rules, "帮助")?.reply, "这是帮助");
  assert.equal(matchAutoReply(rules, "我需要帮助"), null);
});

test("matchAutoReply：先配先赢，按规则顺序取第一条命中", () => {
  const rules = [rule("价格", "通用价目表"), rule("VIP价格", "VIP价目表")];
  assert.equal(matchAutoReply(rules, "VIP价格")?.reply, "通用价目表");
  // 把更具体的放前面就能优先。
  const ordered = [rules[1]!, rules[0]!];
  assert.equal(matchAutoReply(ordered, "VIP价格")?.reply, "VIP价目表");
});

test("matchAutoReply：忽略大小写与空格标点后命中", () => {
  const rules = [rule("PRICE", "See pinned pricelist")];
  assert.equal(matchAutoReply(rules, "what is the pri ce?")?.reply, "See pinned pricelist");
});

test("matchAutoReply：空规则 / 空内容 / 空关键词一律不命中", () => {
  assert.equal(matchAutoReply([], "价格"), null);
  assert.equal(matchAutoReply(undefined, "价格"), null);
  assert.equal(matchAutoReply([rule("价格", "x")], ""), null);
  assert.equal(matchAutoReply([rule("   ", "x")], "价格"), null);
});

test("resolveAutoReplies：过滤空项、规范化 match、trim 文本", () => {
  const parsed = resolveAutoReplies([
    { keyword: "  价格 ", reply: "  价目表 ", match: "exact" },
    { keyword: "空回复", reply: "" },
    { keyword: "", reply: "空关键词" },
    { keyword: "默认", reply: "默认匹配", match: "乱写" },
    null,
  ]);
  assert.deepEqual(parsed, [
    { keyword: "价格", reply: "价目表", match: "exact" },
    { keyword: "默认", reply: "默认匹配", match: "contains" },
  ]);
});

test("resolveAutoReplies：非数组返回空数组", () => {
  assert.deepEqual(resolveAutoReplies(null), []);
  assert.deepEqual(resolveAutoReplies({}), []);
});
