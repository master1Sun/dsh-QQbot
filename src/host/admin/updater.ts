/**
 * 插件自更新：从 GitHub Release 拉取完整构建产物 tgz，备份后整体替换运行文件。
 *
 * 更新前先完整下载并校验包内文件齐全，再写入暂存目录并逐个交换目标目录/文件；
 * 任一步骤失败会按逆序回滚，避免更新到一半的残缺状态。
 */
import { cp, mkdir, readFile, rename, rm, stat, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { gunzipSync } from "node:zlib";
import path from "node:path";
import { fileURLToPath } from "node:url";

const REPO_URL = "https://github.com/master1Sun/dsh-QQbot";
const REPO_API = "https://api.github.com/repos/master1Sun/dsh-QQbot";
const TARBALL_BASE = "https://codeload.github.com/master1Sun/dsh-QQbot/tar.gz";
const FETCH_TIMEOUT_MS = 15_000;
const DOWNLOAD_TIMEOUT_MS = 60_000;
const FETCH_RETRIES = 2;

/** 更新包内需要整体替换的顶层目录。 */
const UPDATE_DIRS = ["lib", "locale", "plugins"] as const;
/** 更新包内需要替换的根级文件。 */
const UPDATE_ROOT_FILES = ["package.json", "cordis.patch.yml", "icon.svg", "用户手册.md"] as const;
/** 内置功能子包名（校验包内产物齐全用）。 */
const FEATURE_SUBPACKAGES = ["group", "guild", "stats", "schedule", "memory", "archive", "manifest"] as const;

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
async function fetchBufferOnce(url: string, timeoutMs = FETCH_TIMEOUT_MS): Promise<Buffer> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= FETCH_RETRIES; attempt += 1) {
    try {
      const res = await fetch(url, {
        headers: { "user-agent": "dsh-qqbot-updater", "cache-control": "no-cache" },
        signal: AbortSignal.timeout(timeoutMs),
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

function safeRelPath(raw: string): string | null {
  const norm = raw.replace(/\\/g, "/").replace(/^\.\//, "").replace(/^package\//, "").replace(/\/+$/, "");
  if (!norm || norm.startsWith("/") || /^[A-Za-z]:/.test(norm)) return null;
  const parts = norm.split("/");
  if (parts.some((part) => !part || part === "." || part === "..")) return null;
  return norm;
}

function parsePaxPath(body: Buffer): string | undefined {
  const text = body.toString("utf8");
  const match = /(?:^|\n)\d+ path=([^\n]+)/.exec(text);
  return match?.[1]?.trim();
}

/** 解析 tgz（gzip + tar）中的普通文件，返回去掉 package/ 前缀后的相对路径表。 */
export function extractTarballFiles(tgz: Buffer): Map<string, Buffer> {
  let buf: Buffer;
  try {
    buf = gunzipSync(tgz);
  } catch {
    throw new Error("更新包不是有效的 gzip 归档");
  }
  const out = new Map<string, Buffer>();
  let offset = 0;
  let pendingLongName: string | undefined;
  let pendingPaxPath: string | undefined;
  while (offset + 512 <= buf.length) {
    const header = buf.subarray(offset, offset + 512);
    if (header.every((byte) => byte === 0)) break;
    const typeflag = header[156];
    const sizeOctal = header.subarray(124, 136).toString("utf8").replace(/\0.*$/, "").trim();
    const size = parseInt(sizeOctal || "0", 8) || 0;
    const dataStart = offset + 512;
    const nextOffset = dataStart + Math.ceil(size / 512) * 512;
    const body = buf.subarray(dataStart, dataStart + size);
    if (typeflag === 76) {
      pendingLongName = body.toString("utf8").replace(/\0+$/, "").trim();
    } else if (typeflag === 120) {
      pendingPaxPath = parsePaxPath(body) ?? pendingPaxPath;
    } else if (typeflag === 48 || typeflag === 0) {
      const nameField = header.subarray(0, 100).toString("utf8").replace(/\0.*$/, "");
      const prefixField = header.subarray(345, 500).toString("utf8").replace(/\0.*$/, "");
      const rawName = pendingPaxPath ?? pendingLongName ?? (prefixField ? `${prefixField}/${nameField}` : nameField);
      pendingLongName = undefined;
      pendingPaxPath = undefined;
      const rel = safeRelPath(rawName);
      if (rel) out.set(rel, Buffer.from(body));
    }
    offset = nextOffset;
  }
  return out;
}

/** 校验 Release 包内运行必需文件齐全且版本与 tag 一致。 */
export function validateReleaseArchive(files: Map<string, Buffer>, expectedVersion: string): void {
  const pkgBuf = files.get("package.json");
  if (!pkgBuf) throw new Error("Release 包缺少 package.json，已取消更新");
  const pkg = JSON.parse(pkgBuf.toString("utf8"));
  if (pkg.name !== "@sunjuntao/dsh-qqbot") throw new Error(`Release 包包名异常（${pkg.name}），已取消更新`);
  if (String(pkg.version) !== expectedVersion) {
    throw new Error(`Release 包版本 ${pkg.version} 与 Release 标签版本 ${expectedVersion} 不一致，已取消更新`);
  }
  const mustHave = [
    "cordis.patch.yml",
    "icon.svg",
    "lib/index.js",
    "lib/slot.js",
    "lib/client.js",
    "plugins/whale/lib/index.js",
    "plugins/whale/package.json",
    "plugins/whale/icon.png",
    ...FEATURE_SUBPACKAGES.flatMap((f) => [
      `plugins/${f}/package.json`,
      `plugins/${f}/lib/index.js`,
      `plugins/${f}/icon.svg`,
      `plugins/${f}/locale/zh.json`,
      `plugins/${f}/locale/en.json`,
    ]),
  ];
  const missing = mustHave.filter((rel) => !files.has(rel));
  if (missing.length) throw new Error(`Release 包缺少 ${missing.length} 个必需文件（如 ${missing.slice(0, 3).join(", ")}），已取消更新`);
}

interface ReleaseAssetInfo {
  version: string;
  tag: string;
  assetUrl: string;
  assetName: string;
}

/** 从 GitHub 最新 Release 元数据定位对应版本的 tgz 资产。 */
async function fetchLatestReleaseAsset(): Promise<ReleaseAssetInfo> {
  const raw = await fetchTextOnce(`${REPO_API}/releases/latest`);
  const data = JSON.parse(raw) as {
    tag_name?: string;
    draft?: boolean;
    assets?: Array<{ name?: string; browser_download_url?: string }>;
  };
  if (data.draft) throw new Error("最新 GitHub Release 仍是草稿状态，暂不可自动更新");
  const tag = String(data.tag_name ?? "");
  const version = tag.replace(/^v/, "");
  if (!version) throw new Error(`无法解析最新 Release 标签（${tag}）`);
  const expectedName = `sunjuntao-dsh-qqbot-${version}.tgz`;
  const assets = Array.isArray(data.assets) ? data.assets : [];
  const asset = assets.find((a) => a.name === expectedName)
    ?? assets.find((a) => String(a.name ?? "").endsWith(".tgz"));
  if (!asset?.browser_download_url) {
    throw new Error(`GitHub Release（${tag}）尚未上传构建产物 tgz 资产，已取消更新（不会覆盖本地文件）`);
  }
  return { version, tag, assetUrl: asset.browser_download_url, assetName: String(asset.name) };
}

export interface UpdateCheckResult {
  current: string;
  latest: string;
  hasUpdate: boolean;
  repoUrl: string;
}

/** 检查 GitHub 最新 Release 版本（与实际自更新下载源保持一致）。 */
export async function checkUpdate(): Promise<UpdateCheckResult> {
  const current = await currentVersion();
  const release = await fetchLatestReleaseAsset();
  return {
    current,
    latest: release.version,
    hasUpdate: isNewerVersion(release.version, current),
    repoUrl: REPO_URL,
  };
}

/** 获取指定 Release 标签对应的 commit SHA。 */
async function fetchTagCommitSha(tag: string): Promise<string> {
  const raw = await fetchTextOnce(`${REPO_API}/commits/${encodeURIComponent(tag)}`);
  const sha = String(JSON.parse(raw).sha ?? "");
  if (!/^[0-9a-f]{40}$/.test(sha)) throw new Error(`无法解析标签 ${tag} 的 commit SHA`);
  return sha;
}

/** 获取指定 commit 源码 tarball 的 sha512 integrity（与 pnpm 校验口径一致）。 */
async function fetchTarballIntegrity(sha: string): Promise<string> {
  const buf = await fetchBufferOnce(`${TARBALL_BASE}/${sha}`, DOWNLOAD_TIMEOUT_MS);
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
async function syncProfileLock(updatedTo: string, tag: string): Promise<void> {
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

  const newSha = await fetchTagCommitSha(tag);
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

async function pathExists(p: string): Promise<boolean> {
  try {
    await stat(p);
    return true;
  } catch {
    return false;
  }
}

async function movePath(src: string, dest: string): Promise<void> {
  await mkdir(path.dirname(dest), { recursive: true });
  try {
    await rename(src, dest);
  } catch {
    await cp(src, dest, { recursive: true, force: true });
    await rm(src, { recursive: true, force: true });
  }
}

/** 用暂存目录替换安装目录，失败时按逆序恢复备份。 */
export async function swapStagedUnits(
  installDir: string,
  backupDir: string,
  stageDir: string,
  units: readonly string[],
): Promise<void> {
  const applied: string[] = [];
  const movedBackup: string[] = [];
  try {
    for (const unit of units) {
      const target = path.join(installDir, unit);
      const backupPath = path.join(backupDir, unit);
      const staged = path.join(stageDir, unit);
      if (await pathExists(target)) {
        await movePath(target, backupPath);
        movedBackup.push(unit);
      }
      await movePath(staged, target);
      applied.push(unit);
    }
  } catch (swapError) {
    for (const unit of [...applied].reverse()) {
      await rm(path.join(installDir, unit), { recursive: true, force: true }).catch(() => {});
    }
    for (const unit of [...movedBackup].reverse()) {
      await movePath(path.join(backupDir, unit), path.join(installDir, unit)).catch(() => {});
    }
    throw swapError;
  }
}

/** 下载 GitHub Release 完整构建 tgz，备份并整体替换运行目录，失败回滚。 */
export async function applyUpdate(): Promise<UpdateApplyResult> {
  const updatedFrom = await currentVersion();
  const release = await fetchLatestReleaseAsset();
  if (!isNewerVersion(release.version, updatedFrom)) {
    throw new Error(`Release 版本 ${release.version} 不高于当前版本 ${updatedFrom || "(未知)"}，已取消更新`);
  }

  const tgz = await fetchBufferOnce(release.assetUrl, DOWNLOAD_TIMEOUT_MS);
  const archive = extractTarballFiles(tgz);
  validateReleaseArchive(archive, release.version);
  const updatedTo = release.version;

  const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
  const backupDir = path.join(installDir, ".update-backup", `${updatedFrom || "unknown"}-${stamp}`);
  const stageDir = path.join(installDir, ".update-backup", `.staging-${stamp}-${process.pid}`);
  await mkdir(stageDir, { recursive: true });

  const units = [
    ...UPDATE_ROOT_FILES.filter((f) => archive.has(f)),
    ...UPDATE_DIRS.filter((dir) => [...archive.keys()].some((rel) => rel.startsWith(`${dir}/`))),
  ];

  try {
    for (const [rel, content] of archive) {
      if (!units.some((u) => rel === u || rel.startsWith(`${u}/`))) continue;
      const dest = path.join(stageDir, ...rel.split("/"));
      await mkdir(path.dirname(dest), { recursive: true });
      await writeFile(dest, content);
    }

    await swapStagedUnits(installDir, backupDir, stageDir, units);
  } finally {
    await rm(stageDir, { recursive: true, force: true }).catch(() => {});
  }

  let lockSynced = true;
  let lockError: string | undefined;
  try {
    await syncProfileLock(updatedTo, release.tag);
  } catch (error) {
    lockSynced = false;
    lockError = error instanceof Error ? error.message : String(error);
  }

  return { updatedFrom, updatedTo, backupDir, restartRequired: true, lockSynced, lockError };
}
