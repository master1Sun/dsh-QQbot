/**
 * 统一 SQLite 存储：~/.dsh/qqbot/qqbot.db。
 *
 * 所有原先散落在 ~/.dsh/qqbot/ 的 JSON / JSONL / Markdown / 日志等文本
 * 都收拢进这一个库（文本表 + 二进制表），由 db-fs.ts 提供与 fs/promises
 * 等价的虚拟文件系统接口，业务模块无需重写各自的读写逻辑。
 * 归档媒体（图片/视频/文件）不进库，直接存到 ~/.dsh/qqbot/archive/ 下的磁盘目录。
 *
 * 旧数据兼容：仅迁移 bots.json（机器人库与机器人配置）。
 * 其余配置、归档、记忆、统计等一律从空库开始，不读取旧文件。
 */
import { DatabaseSync } from "node:sqlite";
import { chmodSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { dbPath, pluginDataDir } from "./paths.js";

/** 按库路径缓存连接（同一进程内切换 DSH_HOME 时互不串库）。 */
const instances = new Map<string, DatabaseSync>();

/** 初始化数据库（幂等，同一路径复用同一个连接）。 */
export function getDb(): DatabaseSync {
  const file = dbPath();
  const cached = instances.get(file);
  if (cached) return cached;
  mkdirSync(pluginDataDir(), { recursive: true, mode: 0o700 });
  try { chmodSync(pluginDataDir(), 0o700); } catch { /* Windows 无 POSIX 权限 */ }
  const db = new DatabaseSync(file);
  try { chmodSync(file, 0o600); } catch { /* Windows 或无权限时忽略 */ }
  // 不使用 WAL：避免 qqbot.db-wal / qqbot.db-shm 旁文件，目录内只保留 qqbot.db。
  db.exec(`
    PRAGMA busy_timeout = 5000;
    CREATE TABLE IF NOT EXISTS kv_text (
      path TEXT PRIMARY KEY,
      content TEXT NOT NULL,
      updated_at INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS kv_blob (
      path TEXT PRIMARY KEY,
      content BLOB NOT NULL,
      updated_at INTEGER NOT NULL
    );
    -- 机器人加入过的群 / 私聊用户目录：独立于消息归档，供记忆管理、按群配置、
    -- 群管理、定时消息等界面取会话列表；由入站消息持续登记，不与归档插件绑定。
    CREATE TABLE IF NOT EXISTS chat_registry (
      app_id TEXT NOT NULL,
      scope TEXT NOT NULL,
      openid TEXT NOT NULL,
      name TEXT NOT NULL DEFAULT '',
      last_sender TEXT NOT NULL DEFAULT '',
      first_seen INTEGER NOT NULL,
      last_seen INTEGER NOT NULL,
      count INTEGER NOT NULL DEFAULT 0,
      PRIMARY KEY (app_id, scope, openid)
    );
    CREATE INDEX IF NOT EXISTS idx_chat_registry_app ON chat_registry (app_id, last_seen DESC);
  `);
  instances.set(file, db);
  migrateLegacyBots(db, file);
  return db;
}

/** 仅迁移旧 bots.json；已存在记录或旧文件缺失时直接跳过。 */
function migrateLegacyBots(db: DatabaseSync, file: string): void {
  const existing = db.prepare("SELECT 1 FROM kv_text WHERE path = ?").get("bots.json");
  if (existing) return;
  try {
    const raw = readFileSync(join(file, "..", "bots.json"), "utf8");
    db.prepare("INSERT INTO kv_text (path, content, updated_at) VALUES (?, ?, ?)")
      .run("bots.json", raw, Date.now());
  } catch {
    // 无旧 bots.json：全新空库。
  }
}

/** 供测试或进程退出前关闭连接；不传路径时关闭全部。 */
export function closeDb(file?: string): void {
  const targets = file ? [file] : [...instances.keys()];
  for (const key of targets) {
    const db = instances.get(key);
    if (!db) continue;
    instances.delete(key);
    try { db.close(); } catch { /* 已关闭 */ }
  }
}
