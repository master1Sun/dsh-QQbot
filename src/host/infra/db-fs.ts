/**
 * 基于 qqbot.db 的虚拟文件系统：对 src/host 下所有落在 ~/.dsh/qqbot/ 内的
 * 读写提供与 node:fs/promises 兼容的接口；目录外的路径仍走真实文件系统。
 *
 * 这样 archive / memory / stats / ref-index 等模块只换 import 即可
 * 完整迁入 SQLite，不再往插件数据目录写任何散文件（归档媒体直接落磁盘，不走本模块）。
 */
import type { Dirent, Stats } from "node:fs";
import * as realFs from "node:fs/promises";
import { isAbsolute, relative, resolve, sep } from "node:path";
import { getDb } from "./db.js";
import { pluginDataDir } from "./paths.js";

/** 归一化为数据库键（相对 ~/.dsh/qqbot 的 POSIX 路径）；目录外返回 null。 */
function keyOf(p: string): string | null {
  const base = resolve(pluginDataDir());
  const target = resolve(p);
  const rel = relative(base, target);
  if (rel === ".." || rel.startsWith(`..${sep}`) || isAbsolute(rel)) return null;
  return rel.split(sep).join("/");
}

function enoent(p: string): Error {
  return Object.assign(new Error(`ENOENT: no such file or directory, open '${p}'`), { code: "ENOENT" });
}

function rowText(path: string): string | null {
  const row = getDb().prepare("SELECT content FROM kv_text WHERE path = ?").get(path) as { content: string } | undefined;
  return row ? String(row.content) : null;
}

function rowBlob(path: string): Buffer | null {
  const row = getDb().prepare("SELECT content FROM kv_blob WHERE path = ?").get(path) as { content: Uint8Array } | undefined;
  return row ? Buffer.from(row.content) : null;
}

function putText(path: string, content: string): void {
  getDb().prepare(`
    INSERT INTO kv_text (path, content, updated_at) VALUES (?, ?, ?)
    ON CONFLICT(path) DO UPDATE SET content = excluded.content, updated_at = excluded.updated_at
  `).run(path, content, Date.now());
}

function putBlob(path: string, content: Buffer): void {
  getDb().prepare(`
    INSERT INTO kv_blob (path, content, updated_at) VALUES (?, ?, ?)
    ON CONFLICT(path) DO UPDATE SET content = excluded.content, updated_at = excluded.updated_at
  `).run(path, content, Date.now());
}

function del(path: string): void {
  const db = getDb();
  db.prepare("DELETE FROM kv_text WHERE path = ?").run(path);
  db.prepare("DELETE FROM kv_blob WHERE path = ?").run(path);
}

/** 转义 LIKE 通配符。 */
function escapeLike(s: string): string {
  return s.replace(/[\\%_]/g, (c) => `\\${c}`);
}

function delPrefix(prefix: string): void {
  const db = getDb();
  if (!prefix) {
    db.prepare("DELETE FROM kv_text").run();
    db.prepare("DELETE FROM kv_blob").run();
    return;
  }
  const pattern = `${escapeLike(prefix)}/%`;
  db.prepare("DELETE FROM kv_text WHERE path = ? OR path LIKE ? ESCAPE '\\'").run(prefix, pattern);
  db.prepare("DELETE FROM kv_blob WHERE path = ? OR path LIKE ? ESCAPE '\\'").run(prefix, pattern);
}

function allPaths(): string[] {
  const db = getDb();
  const rows = [
    ...(db.prepare("SELECT path FROM kv_text").all() as Array<{ path: string }>),
    ...(db.prepare("SELECT path FROM kv_blob").all() as Array<{ path: string }>),
  ];
  return [...new Set(rows.map((r) => String(r.path)))];
}

function dirent(name: string, isDir: boolean): Dirent {
  return {
    name,
    isFile: () => !isDir,
    isDirectory: () => isDir,
    isBlockDevice: () => false,
    isCharacterDevice: () => false,
    isSymbolicLink: () => false,
    isFIFO: () => false,
    isSocket: () => false,
    parentPath: "",
    path: "",
  } as unknown as Dirent;
}

function statLike(size: number, updatedAt: number): Stats {
  const mtime = new Date(updatedAt);
  return {
    size,
    mtime,
    mtimeMs: updatedAt,
    atime: mtime,
    atimeMs: updatedAt,
    birthtime: mtime,
    birthtimeMs: updatedAt,
    ctime: mtime,
    ctimeMs: updatedAt,
    isFile: () => true,
    isDirectory: () => false,
    isSymbolicLink: () => false,
    isBlockDevice: () => false,
    isCharacterDevice: () => false,
    isFIFO: () => false,
    isSocket: () => false,
  } as unknown as Stats;
}

export async function readFile(path: string, encoding: "utf8" | "utf-8"): Promise<string>;
export async function readFile(path: string): Promise<Buffer>;
export async function readFile(path: string, encoding?: string): Promise<string | Buffer> {
  const key = keyOf(path);
  if (key === null) return encoding ? realFs.readFile(path, encoding as BufferEncoding) : realFs.readFile(path);
  const text = rowText(key);
  if (text !== null) return encoding ? text : Buffer.from(text, "utf8");
  const blob = rowBlob(key);
  if (blob !== null) return encoding ? blob.toString("utf8") : blob;
  throw enoent(path);
}

export async function writeFile(path: string, data: string | Uint8Array, encoding?: BufferEncoding): Promise<void> {
  const key = keyOf(path);
  if (key === null) return realFs.writeFile(path, data, encoding as BufferEncoding);
  if (typeof data === "string") putText(key, data);
  else putBlob(key, Buffer.from(data));
}

export async function appendFile(path: string, data: string | Uint8Array, encoding?: BufferEncoding): Promise<void> {
  const key = keyOf(path);
  if (key === null) return realFs.appendFile(path, data, encoding as BufferEncoding);
  const chunk = typeof data === "string" ? data : Buffer.from(data).toString("utf8");
  // 单条 SQL 原子追加，避免并发 append 丢行。
  getDb().prepare(`
    INSERT INTO kv_text (path, content, updated_at) VALUES (?, ?, ?)
    ON CONFLICT(path) DO UPDATE SET content = content || excluded.content, updated_at = excluded.updated_at
  `).run(key, chunk, Date.now());
}

export async function mkdir(_path: string, _options?: unknown): Promise<void> {
  // 数据库内目录是虚拟的，无需建目录；目录外调用由具体模块直接引 node:fs/promises。
}

export async function readdir(path: string, options?: { withFileTypes?: boolean }): Promise<any[]> {
  const key = keyOf(path);
  if (key === null) return realFs.readdir(path, options as any);
  const prefix = key ? `${key}/` : "";
  const children = new Map<string, boolean>();
  for (const p of allPaths()) {
    if (prefix && !p.startsWith(prefix)) continue;
    const rest = p.slice(prefix.length);
    if (!rest) continue;
    const idx = rest.indexOf("/");
    if (idx === -1) children.set(rest, false);
    else {
      const name = rest.slice(0, idx);
      if (!children.has(name) || children.get(name) === false) children.set(name, true);
    }
  }
  if (children.size === 0 && key) throw enoent(path);
  const names = [...children.keys()].sort();
  return options?.withFileTypes ? names.map((name) => dirent(name, children.get(name)!)) : names;
}

export async function stat(path: string): Promise<Stats> {
  const key = keyOf(path);
  if (key === null) return realFs.stat(path);
  const text = rowText(key);
  if (text !== null) return statLike(Buffer.byteLength(text, "utf8"), rowUpdatedAt(key));
  const blob = rowBlob(key);
  if (blob !== null) return statLike(blob.length, rowUpdatedAt(key));
  const prefix = `${key}/`;
  const count = allPaths().filter((p) => p.startsWith(prefix)).length;
  if (count) return statLike(0, Date.now());
  throw enoent(path);
}

function rowUpdatedAt(path: string): number {
  const row = getDb().prepare("SELECT updated_at FROM kv_text WHERE path = ?").get(path) as { updated_at: number } | undefined
    ?? getDb().prepare("SELECT updated_at FROM kv_blob WHERE path = ?").get(path) as { updated_at: number } | undefined;
  return Number(row?.updated_at ?? Date.now());
}

export async function rename(from: string, to: string): Promise<void> {
  const a = keyOf(from);
  const b = keyOf(to);
  if (a === null || b === null) return realFs.rename(from, to);
  if (a === b) return;
  const db = getDb();
  for (const table of ["kv_text", "kv_blob"] as const) {
    const exact = db.prepare(`SELECT content, updated_at FROM ${table} WHERE path = ?`).get(a) as
      | { content: string | Uint8Array; updated_at: number }
      | undefined;
    if (exact) {
      db.prepare(`DELETE FROM ${table} WHERE path = ?`).run(a);
      db.prepare(`INSERT OR REPLACE INTO ${table} (path, content, updated_at) VALUES (?, ?, ?)`)
        .run(b, exact.content, exact.updated_at);
      continue;
    }
    // 目录重命名：整体迁移前缀
    const rows = db.prepare(`SELECT path, content, updated_at FROM ${table} WHERE path LIKE ? ESCAPE '\\'`).all(`${escapeLike(a)}/%`) as Array<{
      path: string; content: string | Uint8Array; updated_at: number;
    }>;
    for (const row of rows) {
      const moved = `${b}/${row.path.slice(a.length + 1)}`;
      db.prepare(`DELETE FROM ${table} WHERE path = ?`).run(row.path);
      db.prepare(`INSERT OR REPLACE INTO ${table} (path, content, updated_at) VALUES (?, ?, ?)`)
        .run(moved, row.content, row.updated_at);
    }
  }
}

export async function rm(path: string, options?: { force?: boolean; recursive?: boolean }): Promise<void> {
  const key = keyOf(path);
  if (key === null) return realFs.rm(path, options);
  if (options?.recursive) delPrefix(key || "");
  else del(key);
}

export async function unlink(path: string): Promise<void> {
  const key = keyOf(path);
  if (key === null) return realFs.unlink(path);
  del(key);
}
