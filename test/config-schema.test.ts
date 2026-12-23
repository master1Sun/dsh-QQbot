import { test } from "node:test";
import assert from "node:assert/strict";
import {
  CONFIG_FIELD_KEYS, GROUP_OVERRIDE_FIELDS, SIMPLE_CONFIG_KEYS,
  parseAndValidate,
} from "../src/shared/config-schema.js";
import { bypassGroupReplyGate, configForGroup, resolveConfig, resolveMessageChatMode } from "../src/shared/config.js";

const config = (groupOverrides: unknown): string =>
  JSON.stringify({ groupOverrides });

test("关键词规则已迁出 groupOverrides（独立 auto-replies.json）", () => {
  assert.ok(!GROUP_OVERRIDE_FIELDS.includes("autoReplies"));
  const result = parseAndValidate(config({ "g1": { autoReplies: [] } }));
  assert.deepEqual(result.issues.map((i) => [i.code, i.path]), [["unknown", "groupOverrides.g1.autoReplies"]]);
});

test("groupOverrides 里的未知字段仍然报错", () => {
  const result = parseAndValidate(config({ "g1": { noSuchField: 1 } }));
  assert.deepEqual(result.issues.map((i) => [i.code, i.path]), [["unknown", "groupOverrides.g1.noSuchField"]]);
});

test("小白页字段白名单只含基础项，其余字段留给 JSON 配置模块", () => {
  assert.ok(SIMPLE_CONFIG_KEYS.size > 0 && SIMPLE_CONFIG_KEYS.size < CONFIG_FIELD_KEYS.length / 2);
  for (const key of SIMPLE_CONFIG_KEYS) {
    assert.ok(CONFIG_FIELD_KEYS.includes(key), `${key} 必须是已声明字段`);
  }
  // 进阶项不在小白页，但配置清单 JSON 模块仍可完整编辑与校验。
  for (const key of ["ssrfGuard", "valueThreshold", "groupCooldownMs", "asrEndpoint", "ttsApiKey", "archiveMediaMaxImageMB"]) {
    assert.ok(!SIMPLE_CONFIG_KEYS.has(key), `${key} 不应出现在小白页`);
    const sample: Record<string, unknown> = {
      ssrfGuard: true, valueThreshold: 5, groupCooldownMs: 60000,
      asrEndpoint: "https://example.com", ttsApiKey: "sk-test", archiveMediaMaxImageMB: 8,
    };
    const result = parseAndValidate(JSON.stringify({ [key]: sample[key] }));
    assert.deepEqual(result.issues, [], `${key} 应可在 JSON 模块配置`);
  }
});

test("小白页字段与 JSON 模块均保留完整校验", () => {
  const result = parseAndValidate(JSON.stringify({
    groupFullReply: false,
    quoteReply: "at",
    bannedWords: ["广告"],
  }));
  assert.deepEqual(result.issues, []);
  const bad = parseAndValidate(JSON.stringify({ groupFullReply: "no" }));
  assert.deepEqual(bad.issues.map((i) => [i.code, i.path]), [["type", "groupFullReply"]]);
});

test("群消息回复模式：默认非@直连、@走Agent，按群直连覆盖优先", () => {
  const plain = resolveConfig({});
  assert.equal(resolveMessageChatMode(configForGroup(plain, "g1"), "group", "g1", false), "direct");
  assert.equal(resolveMessageChatMode(configForGroup(plain, "g1"), "group", "g1", true), "agent");
  assert.equal(resolveMessageChatMode(plain, "c2c", "", false), "agent");

  const forcedDirect = resolveConfig({ stored: { groupOverrides: { g1: { chatMode: "direct" } } } });
  const merged = configForGroup(forcedDirect, "g1");
  assert.equal(resolveMessageChatMode(merged, "group", "g1", false), "direct");
  assert.equal(resolveMessageChatMode(merged, "group", "g1", true), "direct");
});

test("群全量消息回复开关决定非@是否绕过价值过滤", () => {
  const base = { groupPluginOn: true, groupFullReply: true, isAt: false };
  assert.equal(bypassGroupReplyGate(base), true);
  assert.equal(bypassGroupReplyGate({ ...base, groupFullReply: false }), false);
  assert.equal(bypassGroupReplyGate({ ...base, groupPluginOn: false, groupFullReply: false }), true);
  assert.equal(bypassGroupReplyGate({ ...base, isAt: true }), false);
});

test("groupFullReply 默认开启且可解析", () => {
  assert.equal(resolveConfig({}).groupFullReply, true);
  assert.equal(resolveConfig({ stored: { groupFullReply: false } }).groupFullReply, false);
});
