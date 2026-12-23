/** 功能块：群聊 AI 审核 + 入群 AI 自动审批 + 群消息价值判断。 */
import { ModerationService } from "../moderation/service.js";
import { JoinApprovalService } from "../join-approval/service.js";
import { createGroupValueJudge } from "../infra/value-judge.js";
import type { QqbotCore } from "../core.js";

export function installModeration(core: QqbotCore): () => void {
  const deps = { getLlm: core.getHostLlm, resolveModel: core.resolveModelSel };
  const moderation = new ModerationService(deps, core.logger);
  const joinApproval = new JoinApprovalService(deps, core.logger);
  core.services.moderation = moderation;
  core.services.joinApproval = joinApproval;
  core.services.valueJudge = createGroupValueJudge({ ...deps, logger: core.logger });
  // 启用配置后由后台每 5 分钟自动扫描一轮，无需在界面手动点「AI 自动审批」。
  const stopJoinAuto = joinApproval.startAuto(core.bots);
  return () => {
    stopJoinAuto();
    delete core.services.moderation;
    delete core.services.joinApproval;
    delete core.services.valueJudge;
  };
}
