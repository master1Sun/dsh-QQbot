import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { FEATURE_NAMES, FEATURE_LABELS, FEATURE_RPC_PREFIXES } from "../src/host/core.js";

test("功能块注册表：名称、中文标签与 RPC 前缀一一对应", () => {
  assert.equal(FEATURE_NAMES[0], "core");
  assert.ok(FEATURE_NAMES.includes("manifest"));
  for (const name of FEATURE_NAMES) {
    assert.ok(FEATURE_LABELS[name], `缺少 ${name} 的中文标签`);
  }
  for (const name of FEATURE_NAMES.filter((n) => n !== "core")) {
    assert.ok(Array.isArray(FEATURE_RPC_PREFIXES[name]), `缺少 ${name} 的 RPC 前缀表`);
  }
  assert.deepEqual(FEATURE_RPC_PREFIXES.manifest, []);
});

test("cordis.patch.yml：每个功能是独立插件包，配置清单默认关闭", () => {
  const patch = readFileSync(new URL("../cordis.patch.yml", import.meta.url), "utf8");
  const rootPkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  for (const name of FEATURE_NAMES.filter((n) => n !== "core")) {
    assert.ok(patch.includes(`- id: qqbot-${name}`), `缺少 qqbot-${name} 条目`);
    assert.ok(patch.includes(`name: '@sunjuntao/dsh-qqbot-${name}'`), `缺少插件条目 ${name}`);
    assert.equal(rootPkg.dependencies[`@sunjuntao/dsh-qqbot-${name}`], `file:./plugins/${name}`);
    assert.equal(rootPkg.exports[`./plugins/${name}`], `./plugins/${name}/lib/index.js`);
    assert.equal(rootPkg.exports[`./plugins/${name}/locale/*`], `./plugins/${name}/locale/*`);
  }
  assert.match(patch, /id: qqbot-manifest[\s\S]*?disabled: true/);
});

test("构建产物：7 个独立本地插件包各自带 package.json / lib / locale", () => {
  const root = new URL("../", import.meta.url);
  for (const name of FEATURE_NAMES.filter((n) => n !== "core")) {
    const dir = new URL(`plugins/${name}/`, root);
    const pkg = JSON.parse(readFileSync(new URL("package.json", dir), "utf8"));
    assert.equal(pkg.name, `@sunjuntao/dsh-qqbot-${name}`);
    assert.equal(pkg.main, "./lib/index.js");
    assert.ok(existsSync(new URL("lib/index.js", dir)), `${name} 缺少入口`);
    assert.ok(existsSync(new URL("locale/zh.json", dir)), `${name} 缺少中文元数据`);
    assert.ok(existsSync(new URL("locale/en.json", dir)), `${name} 缺少英文元数据`);
    const entry = readFileSync(new URL("lib/index.js", dir), "utf8");
    assert.ok(entry.includes(`applyFeatureSlot(ctx, "${name}")`), `${name} 未接入 cordis 服务槽`);
    assert.equal(pkg.exports["./client"], "./lib/client.js");
    assert.equal(pkg.dsh?.client?.platform, "web");
    assert.deepEqual(pkg.dsh?.client?.external, ["@sunjuntao/dsh-qqbot"]);
    const client = readFileSync(new URL("lib/client.js", dir), "utf8");
    assert.ok(client.includes(`id: "@sunjuntao/dsh-qqbot-${name}"`), `${name} 客户端入口 id 不正确`);
    assert.ok(client.includes(`registerFeatureUi`), `${name} 客户端入口未注册功能 UI`);
  }
});

test("小鲸鱼余额挂件：独立内置插件包，默认关闭且不依赖基础连接", () => {
  const patch = readFileSync(new URL("../cordis.patch.yml", import.meta.url), "utf8");
  const rootPkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.match(patch, /id: qqbot-whale[\s\S]*?disabled: true/);
  assert.match(patch, /id: qqbot-whale[\s\S]*?name: '@sunjuntao\/dsh-qqbot-whale'/);
  assert.equal(rootPkg.dependencies["@sunjuntao/dsh-qqbot-whale"], "file:./plugins/whale");
  assert.equal(rootPkg.exports["./plugins/whale/locale/*"], "./plugins/whale/locale/*");
  assert.ok(!FEATURE_NAMES.includes("whale"), "小鲸鱼挂件独立于 QQ 基础连接插槽");
  const dir = new URL("plugins/whale/", new URL("../", import.meta.url));
  const pkg = JSON.parse(readFileSync(new URL("package.json", dir), "utf8"));
  assert.equal(pkg.name, "@sunjuntao/dsh-qqbot-whale");
  for (const f of [
    "lib/index.js", "lib/accounting.mjs", "assets/whale-widget.js",
    "assets/DSniang1.png", "locale/zh.json", "locale/en.json", "icon.png",
  ]) {
    assert.ok(existsSync(new URL(f, dir)), `小鲸鱼挂件缺少 ${f}`);
  }
  const zh = JSON.parse(readFileSync(new URL("locale/zh.json", dir), "utf8"));
  assert.match(zh.meta.title, /小鲸鱼/);
  assert.match(zh.meta.description, /原作者：月匠（MeteorNOX）/);
  assert.equal(pkg.author, "月匠 (MeteorNOX)");
  const entry = readFileSync(new URL("lib/index.js", dir), "utf8");
  assert.ok(entry.includes("/dsh-whale/widget.js"), "小鲸鱼挂件未注册前端脚本");
});
