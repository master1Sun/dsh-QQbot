/**
 * 插件自更新：从 GitHub 仓库 master1Sun/dsh-QQbot（master 分支）拉取最新发布产物，
 * 覆盖当前安装目录（由 import.meta.url 反解出的 lib/..）。
 *
 * 检查：raw package.json 的 version 字段 vs 本地安装 package.json 的 version；
 * 更新：下载 package.json / cordis.patch.yml / lib/index.js / lib/client.js 与 locale 元数据，
 *       先把旧文件备份到 <安装目录>/.update-backup/<旧版本>-<时间戳>/，再逐个覆盖。
 * 更新完成后新代码需重启 DSH 宿主才生效（运行中的模块不会热替换）。
 */
import { copyFile, mkdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";

const REPO_RAW = "https://raw.githubusercontent.com/master1Sun/dsh-QQbot/master";
const REPO_URL = "https://github.com/master1Sun/dsh-QQbot";
const REPO_API = "https://api.github.com/repos/master1Sun/dsh-QQbot";
const TARBALL_BASE = "https://codeload.github.com/master1Sun/dsh-QQbot/tar.gz";
const FETCH_TIMEOUT_MS = 15_000;
/** 单 URL 失败重试次数（不含首次）。 */
const FETCH_RETRIES = 2;
/** 仓库文件镜像源：raw 失败时依次尝试 jsDelivr。 */
const REPO_MIRRORS = [
  REPO_RAW,
  "https://cdn.jsdelivr.net/gh/master1Sun/dsh-QQbot@master",
];

/** 需要覆盖的文件（相对安装目录；与 package.json files + 构建产物收敛一致）。 */
const FEATURES = ["group", "guild", "stats", "schedule", "memory", "archive", "manifest", "whale"] as const;
const UPDATE_FILES = [
  "package.json", "cordis.patch.yml", "lib/index.js", "lib/slot.js", "lib/client.js",
  "locale/en.json", "locale/zh.json",
  ...FEATURES.flatMap(feature => [`locale/${feature}/en.json`, `locale/${feature}/zh.json`]),
];

/** 当前安装目录（lib/index.js 的上级）。 */
const installDir = path.dirname(path.dirname(fileURLToPath(import.meta.url)));

/** 简化 semver 比较：逐段数字比较；返回 true 表示 a > b。 */
export function isNewerVersion(a: string, b: string): boolean {
  const pa = String(a || "").trim().replace(/^v/, "").split(/[.-]/).map((s) => Number(s) || 0);
  const pb = String(b || "").trim().replace(/^v/, "").split(/[.-]/).map((s) => Number(s) || 0);
  for (let i = 0; i < Math.max(pa.length, pb.length); i += 1) {
    const da = pa[i] ?? 0;
    const db = pb[i] ?? 0;
    if (da !== db) return da > db;
  }
  return false;
}

/** 本地安装的版本号（读安装目录 package.json，失败回退空串）。 */
export async function currentVersion(): Promise<string> {
  try {
    const raw = await readFile(path.join(installDir, "package.json"), "utf8");
    return String(JSON.parse(raw).version ?? "");
  } catch {
    return "";
  }
}

/** 单 URL 拉取（带超时与重试）。 */
async function fetchBufferOnce(url: string): Promise<Buffer> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= FETCH_RETRIES; attempt += 1) {
    try {
      const res = await fetch(url, {
        headers: { "user-agent": "dsh-qqbot-updater", "cache-control": "no-cache" },
        signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}（${url}）`);
      return Buffer.from(await res.arrayBuffer());
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError instanceof Error ? lastError : new Error(String(lastError));
}

/** 单 URL 拉取文本（带超时与重试）。 */
async function fetchTextOnce(url: string): Promise<string> {
  return (await fetchBufferOnce(url)).toString("utf8");
}

/** 拉取仓库文件：依次尝试各镜像源，任一成功即返回。 */
async function fetchRepoFile(rel: string): Promise<string> {
  const errors: string[] = [];
  for (const base of REPO_MIRRORS) {
    try {
      return await fetchTextOnce(`${base}/${rel}`);
    } catch (error) {
      errors.push(error instanceof Error ? error.message : String(error));
    }
  }
  throw new Error(`所有源均不可达（raw.githubusercontent.com / cdn.jsdelivr.net）：${errors.join(" | ")}`);
}

export interface UpdateCheckResult {
  current: string;
  latest: string;
  hasUpdate: boolean;
  repoUrl: string;
}

/** 检查 GitHub 上的最新版本。 */
export async function checkUpdate(): Promise<UpdateCheckResult> {
  const current = await currentVersion();
  let latest = "";
  let parseError = "";
  try {
    const raw = await fetchRepoFile("package.json");
    latest = String(JSON.parse(raw).version ?? "");
  } catch (error) {
    parseError = error instanceof Error ? error.message : String(error);
  }
  if (!latest) {
    throw new Error(`无法获取远端版本信息：${parseError || "远端 package.json 无 version 字段"}`);
  }
  return { current, latest, hasUpdate: isNewerVersion(latest, current), repoUrl: REPO_URL };
}

/** 获取 master 分支最新 commit SHA。 */
async function fetchLatestCommitSha(): Promise<string> {
  const raw = await fetchTextOnce(`${REPO_API}/commits/master`);
  const sha = String(JSON.parse(raw).sha ?? "");
  if (!/^[0-9a-f]{40}$/.test(sha)) throw new Error("无法解析最新 commit SHA");
  return sha;
}

/** 获取指定 commit 源码 tarball 的 sha512 integrity（与 pnpm 校验口径一致）。 */
async function fetchTarballIntegrity(sha: string): Promise<string> {
  const buf = await fetchBufferOnce(`${TARBALL_BASE}/${sha}`);
  return `sha512-${createHash("sha512").update(buf).digest("base64")}`;
}

/** 先写临时文件再 rename，失败回退直接覆盖。 */
async function writeAtomic(dest: string, content: string): Promise<void> {
  await mkdir(path.dirname(dest), { recursive: true });
  const tmp = `${dest}.updating`;
  await writeFile(tmp, content, "utf8");
  try {
    await rename(tmp, dest);
  } catch {
    await writeFile(dest, content, "utf8");
    await rm(tmp, { force: true }).catch(() => {});
  }
}

/** 刷新 profile 的 pnpm 锁文件，使后续 pnpm 操作不再把插件还原为旧版本。 */
async function syncProfileLock(updatedTo: string): Promise<void> {
  const profileRoot = path.dirname(path.dirname(path.dirname(installDir)));
  const lockPath = path.join(profileRoot, "pnpm-lock.yaml");
  let lock: string;
  try {
    lock = await readFile(lockPath, "utf8");
  } catch {
    return;
  }
  const shaMatch = lock.match(/codeload\.github\.com\/master1Sun\/dsh-QQbot\/tar\.gz\/([0-9a-f]{40})/);
  const integrityMatch = lock.match(/integrity: (sha512-[A-Za-z0-9+/=]+), tarball: https:\/\/codeload\.github\.com\/master1Sun\/dsh-QQbot/);
  if (!shaMatch || !integrityMatch) return;
  const oldSha = shaMatch[1];
  const oldIntegrity = integrityMatch[1];

  const newSha = await fetchLatestCommitSha();
  const newIntegrity = await fetchTarballIntegrity(newSha);

  lock = lock.split(oldSha).join(newSha).split(oldIntegrity).join(newIntegrity);
  lock = lock.replace(
    /(tarball: https:\/\/codeload\.github\.com\/master1Sun\/dsh-QQbot\/tar\.gz\/[0-9a-f]{40}\}\r?\n\s*version: )[^\r\n]+/,
    `$1${updatedTo}`,
  );
  await writeAtomic(lockPath, lock);

  const modulesPath = path.join(profileRoot, "node_modules", ".modules.yaml");
  try {
    const modules = await readFile(modulesPath, "utf8");
    if (modules.includes(oldSha)) await writeAtomic(modulesPath, modules.split(oldSha).join(newSha));
  } catch { /* 缺失时跳过 */ }
}

export interface UpdateApplyResult {
  updatedFrom: string;
  updatedTo: string;
  backupDir: string;
  restartRequired: true;
  lockSynced: boolean;
  lockError?: string;
}

/** 下载并覆盖安装目录文件（先备份旧文件）。假定调用前已确认有新版本。 */
export async function applyUpdate(): Promise<UpdateApplyResult> {
  const updatedFrom = await currentVersion();

  // 1) 预下载全部文件到内存，任何一个失败都不动本地文件。
  const contents = new Map<string, string>();
  for (const rel of UPDATE_FILES) {
    contents.set(rel, await fetchRepoFile(rel));
  }
  const pkg = JSON.parse(contents.get("package.json")!);
  const updatedTo = String(pkg.version ?? "");
  if (!updatedTo) throw new Error("远端 package.json 缺少 version 字段，已取消更新");
  if (!isNewerVersion(updatedTo, updatedFrom)) {
    throw new Error(`远端版本 ${updatedTo} 不高于当前版本 ${updatedFrom || "(未知)"}，已取消更新`);
  }

  // 2) 备份现存的旧文件到 .update-backup/<旧版本>-<时间戳>/。
  const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
  const backupDir = path.join(installDir, ".update-backup", `${updatedFrom || "unknown"}-${stamp}`);
  for (const rel of UPDATE_FILES) {
    try {
      const src = path.join(installDir, rel);
      const dest = path.join(backupDir, rel);
      await mkdir(path.dirname(dest), { recursive: true });
      await copyFile(src, dest);
    } catch {
      /* 本地缺该文件时跳过备份 */
    }
  }

  // 3) 逐个写入。
  for (const rel of UPDATE_FILES) {
    await writeAtomic(path.join(installDir, rel), contents.get(rel)!);
  }
  // 3.5) 重建 dsh-qqbot/plugins/ 下 7 个独立功能插件包（由共享 slot.js + 各自 locale 组装）。
  const pkgName = String(pkg.name ?? "@sunjuntao/dsh-qqbot");
  for (const feature of FEATURES) {
    const dest = path.join(installDir, "plugins", feature);
    const en = JSON.parse(contents.get(`locale/${feature}/en.json`)!);
    await writeAtomic(path.join(dest, "package.json"), JSON.stringify({
      name: `${pkgName}-${feature}`,
      version: updatedTo,
      description: en.meta?.title ?? `${pkgName}-${feature}`,
      type: "module",
      main: "./lib/index.js",
      exports: {
        ".": "./lib/index.js",
        "./package.json": "./package.json",
        "./locale/*": "./locale/*",
      },
      files: ["lib", "locale"],
      license: pkg.license,
      peerDependencies: { "@deepseek-ai/cordis": "*", [pkgName]: updatedTo },
    }, null, 2) + "\n");
    await writeAtomic(path.join(dest, "lib", "index.js"), [
      `import { applyFeatureSlot, inject } from ${JSON.stringify(pkgName)};`,
      ``,
      `export const name = ${JSON.stringify(`qqbot-${feature}`)};`,
      `export { inject };`,
      `export const apply = (ctx) => applyFeatureSlot(ctx, ${JSON.stringify(feature)});`,
      ``,
    ].join("\n"));
    await writeAtomic(path.join(dest, "locale", "zh.json"), contents.get(`locale/${feature}/zh.json`)!);
    await writeAtomic(path.join(dest, "locale", "en.json"), contents.get(`locale/${feature}/en.json`)!);
  }

  // 4) 同步 profile 的 pnpm 锁文件，避免下次 pnpm 操作还原旧版本。
  let lockSynced = true;
  let lockError: string | undefined;
  try {
    await syncProfileLock(updatedTo);
  } catch (error) {
    lockSynced = false;
    lockError = error instanceof Error ? error.message : String(error);
  }

  return { updatedFrom, updatedTo, backupDir, restartRequired: true, lockSynced, lockError };
}
