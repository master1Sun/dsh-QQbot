/**
 * 消息归档功能块：除了 archive.* 读删与媒体 RPC 由 core 门控外，
 * 本块负责归档保留期清理（启动后延迟执行 + 每天 04:00 定期执行，长期运行也生效）。
 */
import type { QqbotCore } from "../core.js";
import { pruneArchive } from "../infra/archive.js";

export function installArchive(core: QqbotCore): () => void {
  let lastPruneDay = "";
  const runPrune = () => {
    // 多机器人共享归档目录，取最宽松（最大）的保留月数，避免误删别的机器人想留的数据。
    const retention = Math.max(0, ...core.bots.list().map((b) => Number(b.config.archiveRetentionMonths) || 0));
    if (retention <= 0) return;
    void pruneArchive(retention).then((result) => {
      if (result.filesDeleted.length || result.removed > 0) {
        core.logger.info(
          `[dsh-qqbot] 归档保留期清理：删除 ${result.removed} 条记录 / ${result.filesDeleted.length} 个月份文件（保留 ${retention} 个月）`,
        );
      }
    }).catch((error) => {
      core.logger.warn("[dsh-qqbot] 归档保留期清理失败:", error);
    });
  };
  const timer = setTimeout(runPrune, 2_000);
  timer.unref?.();
  // 每小时检查一次日期：到本地日期 04:00 后且今天未清理过则执行（每天至多一次）。
  const interval = setInterval(() => {
    const now = new Date();
    const dayKey = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
    if (now.getHours() < 4 || lastPruneDay === dayKey) return;
    lastPruneDay = dayKey;
    runPrune();
  }, 60 * 60 * 1000);
  interval.unref?.();
  return () => {
    clearTimeout(timer);
    clearInterval(interval);
  };
}
