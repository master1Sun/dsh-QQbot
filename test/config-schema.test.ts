import { test } from "node:test";
import assert from "node:assert/strict";
import {
  CONFIG_FIELD_KEYS, GROUP_OVERRIDE_FIELDS, SIMPLE_CONFIG_KEYS,
  parseAndValidate,
} from "../src/shared/config-schema.js";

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
