import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { detectProfile, desiredFeatures, parsePatchDisabled } from "../src/host/infra/plugin-hot-reload.js";

test("插件热切换：bundle 默认开关 + profile 覆盖解析", () => {
  const bundle = [
    "- insert:",
    "    - id: qqbot",
    "      config: { feature: core }",
    "    - id: qqbot-group",
    "    - id: qqbot-guild",
    "      disabled: true",
    "    - id: qqbot-manifest",
    "      disabled: true",
    "    - id: qqbot-whale",
    "      disabled: true",
  ].join("\n");
  const profile = [
    "- id: qqbot-guild",
    "  disabled: false",
    "- id: qqbot-archive",
    "  disabled: true",
  ].join("\n");

  assert.deepEqual([...parsePatchDisabled(bundle)], [["qqbot-guild", true], ["qqbot-manifest", true], ["qqbot-whale", true]]);
  assert.deepEqual([...desiredFeatures(bundle, "")], ["core", "group", "stats", "schedule", "memory", "archive"]);
  assert.deepEqual([...desiredFeatures(bundle, profile)], ["core", "group", "guild", "stats", "schedule", "memory"]);
  assert.equal(detectProfile(["node", "bin.js", "--profile", "desktop"]), "desktop");
  assert.equal(detectProfile(["node", "bin.js", "--profile=web"]), "web");
});

test("插件热切换：默认 cordis.patch.yml 开关符合预期", async () => {
  const root = new URL("../", import.meta.url);
  const bundle = await readFile(new URL("cordis.patch.yml", root), "utf8");
  const wanted = desiredFeatures(bundle, "");
  assert.ok(wanted.has("core"));
  assert.ok(wanted.has("group"));
  assert.ok(!wanted.has("guild"), "频道管理默认关闭");
  assert.ok(!wanted.has("manifest"), "配置清单默认关闭");
});
