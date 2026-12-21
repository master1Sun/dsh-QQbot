// 零依赖测试运行器：用 esbuild 把 test/**/*.test.ts 打包成自包含 ESM，
// 再用 Node 22 内置 node:test 执行。外部 @deepseek-ai/* 依赖被 stub，
// 因为被测的都是纯函数，不触碰宿主 LLM 运行时。
//
// 用法：node scripts/test/run.mjs [可选：测试文件名过滤词]
import { build } from "esbuild";
import { readdir, mkdir, rm } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const root = dirname(dirname(dirname(fileURLToPath(import.meta.url))));
const testDir = join(root, "test");
const outDir = join(root, ".test-build");
const filter = process.argv[2];

try { await rm(outDir, { recursive: true, force: true }); } catch { /* ignore */ }
await mkdir(outDir, { recursive: true });

// 被测纯函数模块链里，唯一会 import 的运行时符号是 dsh-llm 的这几个。
// type-only import（MessageId/ContentBlock）会被 esbuild 擦除，无需 stub。
const stubPlugin = {
  name: "stub-dsh-runtime",
  setup(b) {
    b.onResolve({ filter: /^@deepseek-ai\// }, () => ({ path: "dsh-runtime", namespace: "stub" }));
    b.onLoad({ filter: /.*/, namespace: "stub" }, () => ({
      contents: [
        "export const createUserMessage = (...a) => ({ role: 'user', content: a });",
        "export const boundContextSummary = () => '';",
        "export const errorChain = (e) => String(e);",
      ].join("\n"),
      loader: "js",
    }));
  },
};

const all = (await readdir(testDir)).filter((f) => f.endsWith(".test.ts"));
const files = filter ? all.filter((f) => f.includes(filter)) : all;
if (!files.length) {
  console.error(`[test] 没有匹配的测试文件${filter ? `（过滤：${filter}）` : ""}`);
  process.exit(1);
}

for (const f of files) {
  await build({
    entryPoints: [join(testDir, f)],
    outfile: join(outDir, f.replace(/\.ts$/, ".mjs")),
    bundle: true,
    format: "esm",
    platform: "node",
    target: "node22",
    charset: "utf8",
    external: ["node:*"],
    plugins: [stubPlugin],
    logLevel: "warning",
  });
}

const outFiles = files.map((f) => join(outDir, f.replace(/\.ts$/, ".mjs")));
console.log(`[test] 打包 ${files.length} 个测试文件，开始执行…`);
const proc = spawnSync(process.execPath, ["--test", ...outFiles], { stdio: "inherit" });
process.exit(proc.status ?? 1);
