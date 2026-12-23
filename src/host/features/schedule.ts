/** 功能块：定时消息（启动 30s 调度循环、恢复脚本生成队列、注册 qqbot_schedule_* 工具）。 */
import { registerQqbotTools } from "../chat/tools.js";
import type { QqbotCore } from "../core.js";

export function installSchedule(core: QqbotCore): () => void {
  core.scheduler.start();
  // 启动时把遗留的「脚本生成中」任务重新入队（上次进程中断的补偿）。
  core.scriptGen.flushPending();
  const disposeTools = registerQqbotTools(core.ctx, {
    bots: core.bots,
    store: core.schedules,
    scriptGen: core.scriptGen,
    logger: core.logger,
  }, "schedule");
  return () => {
    disposeTools();
    core.scheduler.stop();
  };
}
