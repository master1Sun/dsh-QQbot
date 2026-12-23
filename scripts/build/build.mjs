// esbuild 构建 dsh-qqbot 与 7 个独立本地功能插件包 + 小鲸鱼余额挂件（npm run build）。
// 产物：
//   lib/index.js   — Node ESM host 入口（基础连接）；@deepseek-ai/* 由 DSH host 解析，不打包。
//   lib/slot.js    — 功能插件的 cordis 服务槽入口，独立功能包共享这一份实现。
//   lib/client.js  — 浏览器入口，DSH 客户端模块格式（window.__ModuleLoader__.load）。
//   plugins/<feature>/ — 每个功能的独立插件包（package.json + lib/index.js + locale）。
//   plugins/whale/     — 内置小鲸鱼余额挂件（来自 vendor/whale，独立 cordis 插件、默认关闭）。
// CLI 与类型声明由独立脚本产出（build:cli / build:types），不进入默认构建。
import { build as esbuildBuild } from "esbuild";
import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join, resolve } from "node:path";

const root = dirname(dirname(dirname(fileURLToPath(import.meta.url))));
const libDir = join(root, "lib");
const pluginsDir = join(root, "plugins");
const pkg = JSON.parse(await readFile(join(root, "package.json"), "utf8"));
const PLUGIN_ID = pkg.name;

const FEATURES = ["group", "guild", "stats", "schedule", "memory", "archive", "manifest"];

for (const dir of [libDir, pluginsDir]) {
  try {
    await rm(dir, { recursive: true, force: true });
  } catch { /* 清理失败不影响构建——esbuild 会覆盖产物 */ }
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

// 功能插件客户端 bundle 复用核心共享运行时，避免重复打包状态模块。
const sharedClientModules = new Set([
  join(root, "src/client/i18n/index.ts"),
  join(root, "src/client/ui.tsx"),
  join(root, "src/client/toast.tsx"),
  join(root, "src/client/group-info.ts"),
  join(root, "src/client/right-panel/api.ts"),
]);
const coreRuntimeAlias = {
  name: "qqbot-core-runtime-alias",
  setup(build) {
    build.onResolve({ filter: /^\./ }, (args) => {
      const raw = resolve(args.resolveDir, args.path);
      const candidates = [raw, raw.replace(/\.js$/, ".ts"), raw.replace(/\.js$/, ".tsx"), `${raw}.ts`, `${raw}.tsx`];
      if (candidates.some((item) => sharedClientModules.has(item))) {
        return { path: PLUGIN_ID, external: true };
      }
      return null;
    });
  },
};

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

// --- 4) 7 个本地独立功能插件包 ------------------------------------------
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
    exports: {
      ".": "./lib/index.js",
      "./client": "./lib/client.js",
      "./package.json": "./package.json",
      "./locale/*": "./locale/*",
    },
    dsh: {
      client: {
        platform: "web",
        inject: Array.isArray(pkg.dsh?.client?.inject) ? pkg.dsh.client.inject : [],
        external: [PLUGIN_ID],
      },
    },
    files: ["lib", "locale"],
    license: pkg.license,
    peerDependencies: {
      "@deepseek-ai/cordis": "*",
      [PLUGIN_ID]: pkg.version,
    },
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
  await esbuildBuild({
    entryPoints: [join(root, `src/client/plugins/${feature}.tsx`)],
    outfile: join(dir, "lib", "client.js"),
    bundle: true,
    format: "cjs",
    platform: "browser",
    target: "es2022",
    charset: "utf8",
    jsx: "automatic",
    external: ["react", "react/jsx-runtime", "react-dom", "react-dom/client", "@deepseek-ai/*", PLUGIN_ID],
    plugins: [coreRuntimeAlias],
    define: { __PLUGIN_VERSION__: JSON.stringify(pkg.version) },
    banner: {
      js: [
        `window.__ModuleLoader__.load({`,
        `\tid: ${JSON.stringify(`${PLUGIN_ID}-${feature}`)},`,
        `\tfactory: (require) => {`,
        `\t\tvar module = { exports: {} };`,
        `\t\tvar exports = module.exports;`,
      ].join("\n"),
    },
    footer: { js: clientFooter },
    sourcemap: false,
    logLevel: "warning",
  });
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

console.log(`build 完成：lib/ 下 index.js + slot.js + client.js，plugins/ 下 ${FEATURES.length} 个独立功能插件包 + 1 个小鲸鱼余额挂件`);
