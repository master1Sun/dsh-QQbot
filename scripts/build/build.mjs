// esbuild 构建 dsh-qqbot 与 7 个内置功能子包 + 小鲸鱼余额挂件（npm run build）。
// 产物：
//   lib/index.js   — Node ESM host 入口（基础连接）；@deepseek-ai/* 由 DSH host 解析，不打包。
//   lib/slot.js    — 功能子包的 cordis 服务槽入口，复用主入口实例。
//   lib/client.js  — 浏览器入口（含全部功能 UI 注册，按后端 features 开关动态显隐）。
//   plugins/<feature>/ — 内置功能子包（package.json + lib/index.js + locale），由主包 exports 子路径加载。
//   plugins/whale/     — 内置小鲸鱼余额挂件（来自 vendor/whale，独立 cordis 插件、默认关闭）。
// 类型声明由 build:types 独立产出，不进入默认构建。
import { build as esbuildBuild } from "esbuild";
import { cp, mkdir, readFile, readdir, rm, rmdir, unlink, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = dirname(dirname(dirname(fileURLToPath(import.meta.url))));
const libDir = join(root, "lib");
const pluginsDir = join(root, "plugins");
const pkg = JSON.parse(await readFile(join(root, "package.json"), "utf8"));
const PLUGIN_ID = pkg.name;

const FEATURES = ["group", "guild", "stats", "schedule", "memory", "archive", "manifest"];

async function cleanDir(target) {
  try {
    await rm(target, { recursive: true, force: true });
    return;
  } catch { /* 目录整体删除被拦截时回退逐文件清理 */ }
  for (const entry of await readdir(target, { withFileTypes: true }).catch(() => [])) {
    const full = join(target, entry.name);
    if (entry.isDirectory()) await cleanDir(full);
    else await unlink(full).catch(() => {});
  }
  await rmdir(target).catch(() => {});
}

for (const dir of [libDir, pluginsDir]) {
  await cleanDir(dir);
  await mkdir(dir, { recursive: true });
}

// host externals：@deepseek-ai/* 由 host 模块图提供。
const hostExternal = ["@deepseek-ai/*", "node:*"];

// --- 1) host 入口：lib/index.js（Node ESM）-------------------------------
await esbuildBuild({
  entryPoints: [join(root, "src/host/index.ts")],
  outfile: join(libDir, "index.js"),
  bundle: true,
  format: "esm",
  platform: "node",
  target: "node22",
  charset: "utf8",
  external: [...hostExternal, "@tencent-connect/qqbot-connector", "@tencent-connect/qqbot-nodejs", "@tencent-connect/qqbot-nodejs/*", "qrcode"],
  sourcemap: false,
  logLevel: "info",
});

// --- 2) 功能插件插槽入口：lib/slot.js 直接复用主入口的同一模块实例，
// 保证 core 与各功能包共享 waitForCore 的就绪信号与核心实例。
await writeFile(join(libDir, "slot.js"), `export { applyFeatureSlot, inject } from "./index.js";\n`, "utf8");

// --- 3) 客户端入口：lib/client.js（DSH __ModuleLoader__ 格式，React 桥）---
const clientBanner = [
  `window.__ModuleLoader__.load({`,
  `\tid: ${JSON.stringify(PLUGIN_ID)},`,
  `\tfactory: (require) => {`,
  `\t\tvar module = { exports: {} };`,
  `\t\tvar exports = module.exports;`,
].join("\n");
const clientFooter = [
  `\t\tvar __core = module.exports;`,
  `\t\tmodule.exports = { name, apply, inject, ...(__core.runtime || {}) };`,
  `\t\treturn module.exports;`,
  `\t}`,
  `});`,
  "",
].join("\n");


await esbuildBuild({
  entryPoints: [join(root, "src/client/index.tsx")],
  outfile: join(libDir, "client.js"),
  bundle: true,
  format: "cjs",
  platform: "browser",
  target: "es2022",
  charset: "utf8",
  jsx: "automatic",
  external: ["react", "react/jsx-runtime", "react-dom", "@deepseek-ai/*"],
  define: { __PLUGIN_VERSION__: JSON.stringify(pkg.version) },
  banner: { js: clientBanner },
  footer: { js: clientFooter },
  sourcemap: false,
  logLevel: "info",
});

// --- 4) 7 个内置功能子包（仅 host 入口与 locale，UI 统一打进主 lib/client.js）---
for (const feature of FEATURES) {
  const dir = join(pluginsDir, feature);
  const en = JSON.parse(await readFile(join(root, "locale", feature, "en.json"), "utf8")).meta?.title ?? `${PLUGIN_ID}-${feature}`;
  await mkdir(join(dir, "lib"), { recursive: true });
  await mkdir(join(dir, "locale"), { recursive: true });
  await writeFile(join(dir, "package.json"), JSON.stringify({
    name: `${PLUGIN_ID}-${feature}`,
    version: pkg.version,
    description: en,
    type: "module",
    main: "./lib/index.js",
    icon: "./icon.svg",
    exports: {
      ".": "./lib/index.js",
      "./package.json": "./package.json",
      "./locale/*": "./locale/*",
      "./icon": "./icon.svg",
    },
    files: ["lib", "locale", "icon.svg"],
    license: pkg.license,
  }, null, 2) + "\n", "utf8");
  await writeFile(join(dir, "lib", "index.js"), [
    `import { applyFeatureSlot, featureInject } from ${JSON.stringify(PLUGIN_ID)};`,
    ``,
    `export const name = ${JSON.stringify(`qqbot-${feature}`)};`,
    `export const inject = featureInject;`,
    `export const apply = (ctx) => applyFeatureSlot(ctx, ${JSON.stringify(feature)});`,
    ``,
  ].join("\n"), "utf8");
  await cp(join(root, "locale", feature, "zh.json"), join(dir, "locale", "zh.json"), { force: true });
  await cp(join(root, "locale", feature, "en.json"), join(dir, "locale", "en.json"), { force: true });
  await cp(join(root, "assets", "icons", `${feature}.svg`), join(dir, "icon.svg"), { force: true });
}

// --- 5) 内置小鲸鱼余额挂件：完整独立 cordis 插件，不依赖 QQ 基础连接 --------
// 源码固化在 vendor/whale/（lib + assets），构建时复制进 plugins/whale/
// 并补上中文元数据；cordis.patch.yml 里以 disabled: true 默认关闭。
{
  const whaleDir = join(pluginsDir, "whale");
  const whaleEn = JSON.parse(await readFile(join(root, "locale", "whale", "en.json"), "utf8"));
  await mkdir(join(whaleDir, "locale"), { recursive: true });
  await cp(join(root, "vendor", "whale", "lib"), join(whaleDir, "lib"), { recursive: true, force: true });
  await cp(join(root, "vendor", "whale", "assets"), join(whaleDir, "assets"), { recursive: true, force: true });
  await cp(join(root, "vendor", "whale", "icon.png"), join(whaleDir, "icon.png"), { force: true });
  await cp(join(root, "vendor", "whale", "LICENSE"), join(whaleDir, "LICENSE"), { force: true });
  await cp(join(root, "vendor", "whale", "PROVENANCE.md"), join(whaleDir, "PROVENANCE.md"), { force: true });
  await cp(join(root, "locale", "whale", "zh.json"), join(whaleDir, "locale", "zh.json"), { force: true });
  await cp(join(root, "locale", "whale", "en.json"), join(whaleDir, "locale", "en.json"), { force: true });
  await writeFile(join(whaleDir, "package.json"), JSON.stringify({
    name: `${PLUGIN_ID}-whale`,
    version: pkg.version,
    description: whaleEn.meta?.title ?? "Whale Balance Widget",
    author: "月匠 (MeteorNOX)",
    homepage: "https://github.com/MeteorNOX/DeepSeek-Balance-Whale-Widget",
    type: "module",
    main: "./lib/index.js",
    icon: "./icon.png",
    exports: {
      ".": "./lib/index.js",
      "./package.json": "./package.json",
      "./locale/*": "./locale/*",
    },
    files: ["lib", "assets", "locale", "icon.png", "LICENSE", "PROVENANCE.md"],
    license: pkg.license,
  }, null, 2) + "\n", "utf8");
}

console.log(`build 完成：lib/ 下 index.js + slot.js + client.js，plugins/ 下 ${FEATURES.length} 个内置功能子包 + 1 个小鲸鱼余额挂件`);
