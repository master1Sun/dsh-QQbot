import { test } from "node:test";
import assert from "node:assert/strict";
import { commonPrefixLength, planStreamTarget } from "../src/host/messaging/stream.js";

test("commonPrefixLength：最长公共前缀", () => {
  assert.equal(commonPrefixLength("abcdef", "abcxyz"), 3);
  assert.equal(commonPrefixLength("hello", "hello world"), 5);
  assert.equal(commonPrefixLength("", "anything"), 0);
  assert.equal(commonPrefixLength("中文测试", "中文不同"), 2);
  assert.equal(commonPrefixLength("a", "b"), 0);
});

test("planStreamTarget：单条装得下 + 前缀一致 → 补全正文", () => {
  const r = planStreamTarget("你好世界", "你好", 100);
  assert.equal(r.target, "你好世界");
  assert.equal(r.diverged, false);
});

test("planStreamTarget：未下发过 → 直接给正文", () => {
  const r = planStreamTarget("你好世界", "", 100);
  assert.equal(r.target, "你好世界");
  assert.equal(r.diverged, false);
});

test("planStreamTarget：正文与已下发前缀不一致 → 沿用已下发，标记 diverged", () => {
  const r = planStreamTarget("完全不同的正文", "旧内容", 100);
  assert.equal(r.target, "旧内容");
  assert.equal(r.diverged, true);
});

test("planStreamTarget：正文超 cap，已下发未达 cap → 取安全切点补齐", () => {
  const content = "一二三四五六七八九十";
  const r = planStreamTarget(content, "一二三", 5, "一二三四五");
  assert.equal(r.target, "一二三四五");
  assert.equal(r.diverged, false);
});

test("planStreamTarget：已下发已达 cap → 不再补长，剩余走分片", () => {
  const r = planStreamTarget("一二三四五六七八九十", "一二三四五", 5, "一二三四五");
  assert.equal(r.target, "一二三四五");
  assert.equal(r.diverged, false);
});

test("planStreamTarget：超 cap 且无切点 → 用 trimEnd 的前缀", () => {
  const r = planStreamTarget("abcdefghij", "ab", 5);
  assert.equal(r.target, "abcde");
  assert.equal(r.diverged, false);
});
