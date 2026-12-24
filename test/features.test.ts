import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { FEATURE_NAMES, FEATURE_LABELS, FEATURE_RPC_PREFIXES } from "../src/host/core.js";

const FEATURES = FEATURE_NAMES.filter((n) => n !== "core");

test("功能块注册表：名称、中文标签与 RPC 前缀一一对应", () => {
  assert.equal(FEATURE_NAMES[0], "core");
  assert.ok(FEATURE_NAMES.includes("manifest"));
  for (const name of FEATURE_NAMES) {
    assert.ok(FEATURE_LABELS[name], `缺少 ${name} 的中文标签`);
  }
  for (const name of FEATURES) {
    assert.ok(Array.isArray(FEATURE_RPC_PREFIXES[name]), `缺少 ${name} 的 RPC 前缀表`);
  }
  assert.deepEqual(FEATURE_RPC_PREFIXES.manifest, []);
  assert.deepEqual(FEATURE_RPC_PREFIXES.guild, ["guild."]);
  assert.ok(!FEATURE_RPC_PREFIXES.guild.includes("ai."));
});

test("cordis.patch.yml：功能条目走主包 exports 子路径，无 file: 子包依赖，配置清单默认关闭", () => {
  const patch = readFileSync(new URL("../cordis.patch.yml", import.meta.url), "utf8");
  const rootPkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  for (const name of FEATURES) {
    assert.ok(patch.includes(`- id: qqbot-${name}`), `缺少 qqbot-${name} 条目`);
    assert.ok(patch.includes(`name: '@sunjuntao/dsh-qqbot/plugins/${name}'`), `缺少主包子路径条目 ${name}`);
    assert.equal(rootPkg.dependencies[`@sunjuntao/dsh-qqbot-${name}`], undefined);
    assert.equal(rootPkg.exports[`./plugins/${name}`], `./plugins/${name}/lib/index.js`);
    assert.equal(rootPkg.exports[`./plugins/${name}/locale/*`], `./plugins/${name}/locale/*`);
  }
  assert.ok(!Object.values(rootPkg.dependencies ?? {}).some((v) => String(v).startsWith("file:./plugins/")));
  assert.ok(!patch.includes("feature: core"), "主包条目不应再携带 legacy feature 分派配置");
  assert.match(patch, /id: qqbot-manifest[\s\S]*?disabled: true/);
});

test("CLI 打包：bin 指向 dsh-qqbot 命令，入口与构建脚本齐全", () => {
  const root = new URL("../", import.meta.url);
  const rootPkg = JSON.parse(readFileSync(new URL("package.json", root), "utf8"));
  assert.equal(rootPkg.bin?.["dsh-qqbot"], "./bin/dsh-qqbot.mjs");
  assert.ok(rootPkg.files.includes("bin"));
  assert.ok(existsSync(new URL("bin/dsh-qqbot.mjs", root)));
  assert.ok(existsSync(new URL("lib/cli.js", root)), "lib/cli.js 未构建");
  assert.match(rootPkg.scripts.build, /build-cli\.mjs/);
});

test("构建产物：7 个功能子包只含 host 入口与 locale，UI 统一在主客户端入口注册", () => {
  const root = new URL("../", import.meta.url);
  const rootPkg = JSON.parse(readFileSync(new URL("package.json", root), "utf8"));
  assert.equal(rootPkg.exports["./client"], "./lib/client.js");
  for (const name of FEATURES) {
    const dir = new URL(`plugins/${name}/`, root);
    const pkg = JSON.parse(readFileSync(new URL("package.json", dir), "utf8"));
    assert.equal(pkg.name, `@sunjuntao/dsh-qqbot-${name}`);
    assert.equal(pkg.main, "./lib/index.js");
    assert.equal(pkg.dsh, undefined, `${name} 不应再声明独立 dsh.client 入口`);
    assert.equal(pkg.exports["./client"], undefined, `${name} 不应再导出独立 client`);
    assert.ok(existsSync(new URL("lib/index.js", dir)), `${name} 缺少入口`);
    assert.ok(!existsSync(new URL("lib/client.js", dir)), `${name} 不应残留独立 lib/client.js`);
    assert.ok(existsSync(new URL("locale/zh.json", dir)), `${name} 缺少中文元数据`);
    assert.ok(existsSync(new URL("locale/en.json", dir)), `${name} 缺少英文元数据`);
    const entry = readFileSync(new URL("lib/index.js", dir), "utf8");
    assert.ok(entry.includes(`applyFeatureSlot(ctx, "${name}")`), `${name} 未接入 cordis 服务槽`);
  }
  const clientEntry = readFileSync(new URL("src/client/index.tsx", root), "utf8");
  for (const name of ["group", "guild", "stats", "schedule", "memory", "archive", "manifest"]) {
    assert.ok(clientEntry.includes(`${name}FeatureUi()`), `主客户端未统一注册 ${name} UI`);
  }
});

test("guild 前端不注册独立页面，仅保留后端频道 API 能力", () => {
  const guildSrc = readFileSync(new URL("../src/client/plugins/guild.tsx", import.meta.url), "utf8");
  assert.ok(!guildSrc.includes("GUILD_UI_VISIBLE"), "guild.tsx 不应保留硬编码开关变量");
  assert.ok(!/nav:\s*\[/.test(guildSrc), "guild.tsx 不应注册频道管理导航页");
  assert.ok(!guildSrc.includes("GuildManager"), "guild.tsx 不应引用频道管理页面组件");
});

test("插件管理图标：主包导出 ./icon 与各功能子包 ./plugins/<f>/icon", () => {
  const rootPkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(rootPkg.icon, "./icon.svg");
  assert.equal(rootPkg.exports["./icon"], "./icon.svg");
  assert.ok(existsSync(new URL("../icon.svg", import.meta.url)));
  for (const f of ["group", "guild", "stats", "schedule", "memory", "archive", "manifest"]) {
    assert.equal(rootPkg.exports[`./plugins/${f}/icon`], `./plugins/${f}/icon.svg`);
    assert.ok(existsSync(new URL(`../plugins/${f}/icon.svg`, import.meta.url)), `缺少 ${f} 图标产物`);
  }
});

test("插件管理图标：主包导出 ./icon 与各功能子包 ./plugins/<f>/icon", () => {
  const rootPkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(rootPkg.icon, "./icon.svg");
  assert.equal(rootPkg.exports["./icon"], "./icon.svg");
  assert.ok(existsSync(new URL("../icon.svg", import.meta.url)));
  for (const f of ["group", "guild", "stats", "schedule", "memory", "archive", "manifest"]) {
    assert.equal(rootPkg.exports[`./plugins/${f}/icon`], `./plugins/${f}/icon.svg`);
    assert.ok(existsSync(new URL(`../plugins/${f}/icon.svg`, import.meta.url)), `缺少 ${f} 图标产物`);
  }
});

test("小鲸鱼余额挂件：通过主包子路径加载，默认关闭且不依赖基础连接", () => {
  const patch = readFileSync(new URL("../cordis.patch.yml", import.meta.url), "utf8");
  const rootPkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.match(patch, /id: qqbot-whale[\s\S]*?disabled: true/);
  assert.match(patch, /id: qqbot-whale[\s\S]*?name: '@sunjuntao\/dsh-qqbot\/plugins\/whale'/);
  assert.equal(rootPkg.dependencies["@sunjuntao/dsh-qqbot-whale"], undefined);
  assert.equal(rootPkg.exports["./plugins/whale/locale/*"], "./plugins/whale/locale/*");
  assert.equal(rootPkg.exports["./plugins/whale/icon"], "./plugins/whale/icon.png");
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
