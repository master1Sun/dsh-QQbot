/** 功能块：AI 操作助手（群聊 / 频道管理对话框与 qqbot_manage / qqbot_api_* 工具）。 */
import { AiOpsService } from "../ai-ops/service.js";
import { registerQqbotTools } from "../chat/tools.js";
import type { QqbotCore } from "../core.js";

export function installAiOps(core: QqbotCore): () => void {
  const aiOps = new AiOpsService({
    getLlm: core.getHostLlm,
    resolveModel: core.resolveModelSel,
    getBots: () => core.bots,
    getServices: () => core.services,
    logger: core.logger,
  });
  core.services.aiOps = aiOps;
  const disposeTools = registerQqbotTools(core.ctx, {
    bots: core.bots,
    store: core.schedules,
    aiOps,
    logger: core.logger,
  }, "guild");
  return () => {
    disposeTools();
    delete core.services.aiOps;
  };
}
