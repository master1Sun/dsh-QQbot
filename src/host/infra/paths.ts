/**
 * 插件数据目录与 SQLite 数据库路径。
 *
 * 从 ~/.dsh/qqbot/ 下的所有配置 / 状态 / 归档 / 媒体统一收拢到 qqbot.db，
 * 目录本身只保留这一个文件。
 */
import { homedir } from "node:os";
import { join } from "node:path";

/** DSH 家目录下的插件数据目录。 */
export function pluginDataDir(): string {
  const home = process.env.HOME || process.env.USERPROFILE || homedir();
  const dshHome = process.env.DSH_HOME || join(home, ".dsh");
  return join(dshHome, "qqbot");
}

/** 唯一数据库文件。 */
export function dbPath(): string {
  return join(pluginDataDir(), "qqbot.db");
}
