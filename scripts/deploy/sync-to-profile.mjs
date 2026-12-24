// 把构建产物同步到本地 web / desktop profile 的 node_modules，供 dsh 两端直接加载（开发用）。
// 目标：<DSH_HOME>/profiles/{web,desktop}/node_modules/@sunjuntao/dsh-qqbot
// desktop 由 Electron 应用管理，profile 目录不存在时自动跳过，仅同步已存在的端。
// 附带同步 silk-wasm（@tencent-connect/qqbot-nodejs 的可选运行时依赖，
// 语音消息 SILK→WAV 转码必需；SDK 运行时动态 import，需落在 profile 的 node_modules）。
import { cp, mkdir, access, readFile, readdir, rm, rmdir, unlink } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = dirname(dirname(dirname(fileURLToPath(import.meta.url))));
const pkg = JSON.parse(await readFile(join(root, "package.json"), "utf8"));
const dshHome = process.env.DSH_HOME || join(process.env.HOME || process.env.USERPROFILE, ".dsh");
const silkSource = join(root, "node_modules", "silk-wasm");
let hasSilk = true;
try { await access(silkSource); } catch { hasSilk = false; }

async function cleanDir(target) {
  try {
    await rm(target, { recursive: true, force: true });
    return;
  } catch { /* 目录整体删除失败时回退逐文件清理 */ }
  for (const entry of await readdir(target, { withFileTypes: true }).catch(() => [])) {
    const full = join(target, entry.name);
    if (entry.isDirectory()) await cleanDir(full);
    else await unlink(full).catch(() => {});
  }
  await rmdir(target).catch(() => {});
}

for (const profile of ["web", "desktop"]) {
  const profileRoot = join(dshHome, "profiles", profile);
  try { await access(profileRoot); } catch {
    console.log(`sync-to-profile: ${profile} profile 不存在，跳过`);
    continue;
  }
  const profileNodeModules = join(profileRoot, "node_modules");
  const dest = join(profileNodeModules, "@sunjuntao", "dsh-qqbot");

  await mkdir(dest, { recursive: true });
  // 清理旧同步残留的 types/ 声明目录：安装包只保留运行必需文件。
  await rm(join(dest, "types"), { recursive: true, force: true });
  for (const item of ["lib", "locale", "bin", "icon.svg", "cordis.patch.yml", "package.json", "用户手册.md"]) {
    await cp(join(root, item), join(dest, item), { recursive: true, force: true });
  }
  // 功能子包统一在主包 plugins/ 下，由主包 exports 子路径加载；
  // 同时清理旧版 sync 拷到 profile 根 node_modules 的裸包子包目录，避免旧代码残留。
  let cleanedLegacy = 0;
  try {
    await cleanDir(join(dest, "plugins"));
    await cp(join(root, "plugins"), join(dest, "plugins"), { recursive: true, force: true });
    const legacyNames = ["group", "guild", "stats", "schedule", "memory", "archive", "manifest", "whale"];
    for (const name of legacyNames) {
      const bareDir = join(profileNodeModules, "@sunjuntao", `dsh-qqbot-${name}`);
      try {
        await access(bareDir);
        await cleanDir(bareDir);
        cleanedLegacy++;
      } catch { /* 不存在或占用中 */ }
    }
  } catch { /* 未 build 时跳过 */ }
  // silk-wasm：本机装了才同步（可选依赖，缺失时语音走 voice_wav_url / 平台转写兜底）。
  if (hasSilk) {
    await cp(silkSource, join(profileNodeModules, "silk-wasm"), { recursive: true, force: true });
  }
  console.log(`sync-to-profile: -> ${dest}（含 plugins/ 子包，清理旧裸包目录 ${cleanedLegacy} 个${hasSilk ? "，含 silk-wasm" : "，无 silk-wasm"}）`);
}
