import { test } from "node:test";
import assert from "node:assert/strict";
import {
  evaluateGroupMessage, evaluateGroupMessageWithJudge, createValueFilterState, buildGroupFullPrompt,
  type ValueFilterConfig,
} from "../src/host/infra/value-filter.js";
import type { QqMessagePayload } from "../src/shared/types.js";

const cfg = (over: Partial<ValueFilterConfig> = {}): ValueFilterConfig => ({
  enabled: true, threshold: 5, groupCooldownMs: 0, senderCooldownMs: 0, ...over,
});
const msg = (content: string, sender = "u1", group = "g1"): QqMessagePayload => ({
  content, group_openid: group, author: { id: sender }, timestamp: "2026-06-01T09:00:00+08:00",
});

test("阈值 0：完全不设限，任何消息都回复且不计状态", () => {
  const st = createValueFilterState();
  const v = evaluateGroupMessage(msg("😂"), cfg({ threshold: 0 }), st);
  assert.equal(v.reply, true);
  assert.equal(v.score, 10);
  assert.equal(st.lastGroupReplyAt.size, 0, "阈值 0 不应写冷却状态");
});

test("评分：明确求助 + 点名机器人 → 高分通过", () => {
  const st = createValueFilterState();
  const v = evaluateGroupMessage(msg("机器人帮我写一段 Python 代码，我报错了不知道怎么处理"), cfg(), st);
  assert.equal(v.reply, true);
  assert.ok(v.score >= 8, `应高分，实际 ${v.score}`);
  assert.ok(v.reasons.some((r) => r.includes("明确求助")));
  assert.ok(v.reasons.some((r) => r.includes("点名机器人")));
});

test("评分：纯表情噪声被拦在阈值以下", () => {
  const st = createValueFilterState();
  const v = evaluateGroupMessage(msg("😂😂😂"), cfg(), st);
  assert.equal(v.reply, false);
  assert.equal(v.blockedBy, "below-threshold");
  assert.ok(v.reasons.some((r) => r.includes("纯表情")));
});

test("评分：疑问句有基础分，长内容充实", () => {
  const st = createValueFilterState();
  // 以疑问词开头（QUESTION_RE 锚定句首「怎么」），不含「帮我/请问」等求助词 → 走疑问句分支；足够长触发内容充实。
  const long = "怎么才能把这个部署到服务器上的问题解决呢，我按照文档一步步来还是不行，是不是版本不兼容导致的呢";
  const v = evaluateGroupMessage(msg(long), cfg(), st);
  assert.equal(v.reply, true);
  assert.ok(v.reasons.some((r) => r.includes("疑问句")), `实际 reasons: ${v.reasons.join(" / ")}`);
  assert.ok(v.reasons.some((r) => r.includes("内容充实")));
});

test("重复消息：60 秒内同内容直接拦截（长句）", () => {
  const st = createValueFilterState();
  const t0 = 1_000_000;
  const text = "这个问题我想确认一下具体应该怎么操作才行呢，麻烦大家帮我看看";
  const first = evaluateGroupMessage(msg(text), cfg(), st, t0);
  assert.equal(first.reply, true);
  const second = evaluateGroupMessage(msg(text), cfg(), st, t0 + 5000);
  assert.equal(second.reply, false);
  assert.equal(second.blockedBy, "duplicate");
});

test("刷屏：同人 60 秒内连发 6 条硬拦", () => {
  const st = createValueFilterState();
  const t0 = 2_000_000;
  let verdict;
  for (let i = 0; i < 6; i++) {
    verdict = evaluateGroupMessage(msg(`不同的问题内容 ${i} 请问怎么解决呢谢谢你`, "flooder"), cfg(), st, t0 + i * 1000);
  }
  assert.equal(verdict!.reply, false);
  assert.equal(verdict!.blockedBy, "flood");
});

test("冷却：群级拦截（只看群冷却，含不同发送者）", () => {
  const st = createValueFilterState();
  const t0 = 3_000_000;
  const c = cfg({ threshold: 5, groupCooldownMs: 60_000, senderCooldownMs: 0 });
  const first = evaluateGroupMessage(msg("机器人帮我总结一下这段代码的问题在哪里", "uA", "gA"), c, st, t0);
  assert.equal(first.reply, true);
  // 同一群、不同发送者 → 群冷却拦
  const g = evaluateGroupMessage(msg("机器人帮我解释一下这个函数的作用是什么", "uB", "gA"), c, st, t0 + 1000);
  assert.equal(g.reply, false);
  assert.equal(g.blockedBy, "cooldown-group");
  // 冷却过后放行
  const ok = evaluateGroupMessage(msg("机器人帮我写个正则表达式匹配手机号", "uC", "gA"), c, st, t0 + 61_000);
  assert.equal(ok.reply, true);
});

test("冷却：发送者级拦截（key 是 群:发送者，按群隔离）", () => {
  const st = createValueFilterState();
  const t0 = 4_000_000;
  const c = cfg({ threshold: 5, groupCooldownMs: 0, senderCooldownMs: 60_000 });
  const first = evaluateGroupMessage(msg("机器人帮我总结一下这段代码的问题在哪里", "uA", "gA"), c, st, t0);
  assert.equal(first.reply, true);
  // 同群同发送者 → 发送者冷却拦
  const same = evaluateGroupMessage(msg("机器人帮我解释一下这个函数的作用是什么", "uA", "gA"), c, st, t0 + 1000);
  assert.equal(same.reply, false);
  assert.equal(same.blockedBy, "cooldown-sender");
  // 不同群同发送者 → 不同 key，放行
  const other = evaluateGroupMessage(msg("机器人帮我推荐一个好用的工具谢谢", "uA", "gB"), c, st, t0 + 1000);
  assert.equal(other.reply, true);
});

test("buildGroupFullPrompt：触发消息已在缓冲末条时不重复追加", () => {
  const trigger = msg("机器人帮我看看这个报错", "alice");
  const context = [
    { senderId: "bob", senderName: "Bob", content: "大家好", timestamp: "2026-06-01T08:59:00+08:00" },
    { senderId: "alice", senderName: "alice", content: "机器人帮我看看这个报错", timestamp: "2026-06-01T09:00:00+08:00" },
  ];
  const prompt = buildGroupFullPrompt(trigger, context);
  const occurrences = prompt.split("机器人帮我看看这个报错").length - 1;
  assert.equal(occurrences, 1, `触发消息应只出现一次，实际 ${occurrences}`);
  // 触发消息行不加 "- " 前缀
  assert.ok(prompt.split("\n").some((l) => l.includes("机器人帮我看看这个报错") && !l.startsWith("- ")));
});

test("buildGroupFullPrompt：触发消息不在缓冲时追加", () => {
  const trigger = msg("新问题", "alice");
  const context = [
    { senderId: "bob", senderName: "Bob", content: "历史消息", timestamp: "2026-06-01T08:59:00+08:00" },
  ];
  const prompt = buildGroupFullPrompt(trigger, context);
  assert.ok(prompt.includes("历史消息"));
  assert.ok(prompt.trimEnd().endsWith("alice: 新问题"));
});

test("AI 判断：采用模型返回的分数与理由", async () => {
  const st = createValueFilterState();
  let calls = 0;
  const judge = async () => { calls += 1; return { score: 8, reason: "明确提问" }; };
  const v = await evaluateGroupMessageWithJudge(msg("今天中午吃什么呢"), cfg(), st, judge);
  assert.equal(calls, 1);
  assert.equal(v.reply, true);
  assert.equal(v.score, 8);
  assert.ok(v.reasons[0]!.includes("AI 判断 8 分"));
});

test("AI 判断：低分按阈值拦截", async () => {
  const st = createValueFilterState();
  const v = await evaluateGroupMessageWithJudge(msg("小羊同学像傻子"), cfg(), st, async () => ({ score: 2, reason: "群友闲聊" }));
  assert.equal(v.reply, false);
  assert.equal(v.score, 2);
  assert.equal(v.blockedBy, "below-threshold");
});

test("AI 判断：失败时回退本地规则评分", async () => {
  const st = createValueFilterState();
  const v = await evaluateGroupMessageWithJudge(
    msg("机器人帮我写一段 Python 代码，我报错了不知道怎么处理"),
    cfg(), st, async () => null,
  );
  assert.equal(v.reply, true);
  assert.ok(v.score >= 8);
  assert.ok(v.reasons.some((r) => r.includes("回退本地评分")));
});

test("AI 判断：重复刷屏硬拦截时不调用模型", async () => {
  const st = createValueFilterState();
  const t0 = 5_000_000;
  let calls = 0;
  const judge = async () => { calls += 1; return { score: 8, reason: "ok" }; };
  const text = "这个问题我想确认一下具体应该怎么操作才行呢，麻烦大家帮我看看";
  await evaluateGroupMessageWithJudge(msg(text), cfg(), st, judge, t0);
  const second = await evaluateGroupMessageWithJudge(msg(text), cfg(), st, judge, t0 + 3000);
  assert.equal(calls, 1);
  assert.equal(second.blockedBy, "duplicate");
});

test("AI 判断：阈值 0 直接放行且不调用模型", async () => {
  const st = createValueFilterState();
  let calls = 0;
  const v = await evaluateGroupMessageWithJudge(msg("😂"), cfg({ threshold: 0 }), st, async () => {
    calls += 1; return { score: 1, reason: "" };
  });
  assert.equal(calls, 0);
  assert.equal(v.reply, true);
});
