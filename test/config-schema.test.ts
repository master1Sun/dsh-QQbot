import { test } from "node:test";
import assert from "node:assert/strict";
import { parseAndValidate, GROUP_OVERRIDE_FIELDS } from "../src/shared/config-schema.js";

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
