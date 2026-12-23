/**
 * 消息归档功能块：除了 archive.* 读删与媒体 RPC 由 core 门控外，
 * 本块负责启动时的保留期清理（归档关闭时不落盘、也不清理）。
 */
import type { QqbotCore } from "../core.js";
import { pruneArchive } from "../infra/archive.js";

export function installArchive(core: QqbotCore): () => void {
  // 延迟等 bots.sync() 填充各机器人配置；多机器人共享归档目录，
  // 取最宽松（最大）的保留月数，避免误删别的机器人想留的数据。
  const timer = setTimeout(() => {
    const retention = Math.max(0, ...core.bots.list().map((b) => Number(b.config.archiveRetentionMonths) || 0));
    if (retention <= 0) return;
    void pruneArchive(retention).then((result) => {
      if (result.filesDeleted.length) {
        core.logger.info(
          `[dsh-qqbot] 归档保留期清理：删除 ${result.removed} 条记录 / ${result.filesDeleted.length} 个月份文件（保留 ${retention} 个月）`,
        );
      }
    }).catch((error) => {
      core.logger.warn("[dsh-qqbot] 归档保留期清理失败:", error);
    });
  }, 2_000);
  timer.unref?.();
  return () => clearTimeout(timer);
}
