import { test } from "node:test";
import assert from "node:assert/strict";
import { parseAndValidate, GROUP_OVERRIDE_FIELDS } from "../src/shared/config-schema.js";

const config = (groupOverrides: unknown): string =>
  JSON.stringify({ groupOverrides });

test("groupOverrides 允许 autoReplies（与 shared/config.ts 白名单一致）", () => {
  assert.ok(GROUP_OVERRIDE_FIELDS.includes("autoReplies"));
  const result = parseAndValidate(config({
    "AB055D858BC0A7945C4CD95C0DF135770": {
      autoReplies: [
        { keyword: "sb", reply: "张鹏是sb", match: "contains" },
        { keyword: "傻子", reply: "刘涛涛是傻子", match: "contains" },
      ],
    },
  }));
  assert.deepEqual(result.issues, []);
});

test("groupOverrides.autoReplies 类型错误仍报 type", () => {
  const result = parseAndValidate(config({ "g1": { autoReplies: "sb" } }));
  assert.deepEqual(result.issues.map((i) => [i.code, i.path]), [["type", "groupOverrides.g1.autoReplies"]]);
});

test("groupOverrides 里的未知字段仍然报错", () => {
  const result = parseAndValidate(config({ "g1": { noSuchField: 1 } }));
  assert.deepEqual(result.issues.map((i) => [i.code, i.path]), [["unknown", "groupOverrides.g1.noSuchField"]]);
});
