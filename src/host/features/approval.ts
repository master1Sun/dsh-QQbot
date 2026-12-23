/**
 * 功能块：QQ 审批与提问桥接。
 *
 * 接管宿主两套审核瀑布（user-questions/request 与 approval/request），
 * 使 QQ 后台会话里的提问与工具审批不再挂死；禁用本块后两套瀑布交回 Web 界面。
 */
import { decisionToOutcome, describeApprovalRequest, type ApprovalOutcome } from "../messaging/approval.js";
import { skipAnswer, type UserQuestionItem } from "../messaging/user-question.js";
import { botRoleInGroup } from "../qq/group-role.js";
import { effectiveReplyLimit } from "../../shared/passive-reply.js";
import { configForGroup } from "../../shared/config.js";
import { registerQqbotTools } from "../chat/tools.js";
import type { QqbotCore } from "../core.js";

export function installApprovalBridges(core: QqbotCore): () => void {
  const { ctx, bots, logger, chatForSession, sessionIdForAgent } = core;

  const onUserQuestionRequest = async (
    request: { questions?: unknown; agent?: { sessionId?: unknown; id?: unknown } } | undefined,
    next: () => Promise<unknown>,
  ): Promise<unknown> => {
    const questions = (Array.isArray(request?.questions) ? request.questions : []) as UserQuestionItem[];
    if (questions.length === 0) return next();
    const agent = request?.agent;
    const idFromAgent = typeof agent?.sessionId === "string" ? agent.sessionId
      : typeof agent?.id === "string" ? agent.id : "";
    let found = idFromAgent ? chatForSession(idFromAgent) : null;
    if (!found) {
      const byIdentity = sessionIdForAgent(agent);
      if (byIdentity) found = chatForSession(byIdentity);
    }
    if (!found || !found.target) {
      const agentId = typeof agent?.id === "string" ? agent.id : "-";
      const agentKeys = agent && typeof agent === "object" ? Object.keys(agent).slice(0, 14).join(",") : "-";
      const reqKeys = request && typeof request === "object" ? Object.keys(request).slice(0, 10).join(",") : "-";
      const owners = bots.list().map((b) => {
        const known = [...b.state.recordBySession.keys()];
        const inRecord = known.includes(idFromAgent) ? "rec✓" : "rec✗";
        const inChat = [...b.state.chatSession.values()].includes(idFromAgent) ? "chat✓" : "chat✗";
        const sample = known.length > 0 ? known[known.length - 1]!.slice(0, 8) : "-";
        return `${b.appId.slice(-4)}:${inRecord}/${inChat}/已知${known.length}(如 ${sample})`;
      }).join(" | ");
      logger.info(
        "[dsh-qqbot] 收到交互提问但认不出是 QQ 会话，交回界面"
        + `（agent.sessionId=${idFromAgent || "-"} agent.id=${agentId}`
        + ` agent键=[${agentKeys}] 请求键=[${reqKeys}]`
        + ` 机器人数=${bots.list().length} ${owners || "-"}）`,
      );
      return next();
    }
    const { bot, record, target } = found;
    try {
      const config = record ? configForGroup(bot.config, target.openid) : bot.config;
      const role = record && target.scope === "group"
        ? await botRoleInGroup(bot.client, bot.appId, target.openid, logger)
        : null;
      const limit = record
        ? effectiveReplyLimit(config.maxRepliesPerMessage, record.target.scope, role)
        : 0;
      const allocateSendOpts = (): Record<string, unknown> => {
        if (!record || record.nextSeq > limit) return {};
        const msgSeq = record.nextSeq++;
        return { msgId: record.msgId, msgSeq };
      };
      logger.info(
        `[dsh-qqbot] 交互提问转到 QQ chat=${record?.chatKey ?? `${target.scope}:${target.openid}`} 问题数=${questions.length}`,
      );
      return await bot.questions.ask(target, { questions, allocateSendOpts });
    } catch (error) {
      logger.error("[dsh-qqbot] 交互提问转 QQ 失败，改为按跳过返回:", error);
      return skipAnswer(questions);
    }
  };

  const onApprovalRequest = async (
    request: {
      agent?: { sessionId?: unknown; id?: unknown };
      toolName?: unknown;
      reason?: unknown;
      displayReason?: unknown;
      callId?: unknown;
    } | undefined,
    next: () => Promise<ApprovalOutcome>,
  ): Promise<ApprovalOutcome> => {
    const agent = request?.agent;
    const idFromAgent = typeof agent?.sessionId === "string" ? agent.sessionId
      : typeof agent?.id === "string" ? agent.id : "";
    let found = idFromAgent ? chatForSession(idFromAgent) : null;
    if (!found) {
      const byIdentity = sessionIdForAgent(agent);
      if (byIdentity) found = chatForSession(byIdentity);
    }
    if (!found || !found.target) {
      const agentId = typeof agent?.id === "string" ? agent.id : "-";
      const toolName = typeof request?.toolName === "string" ? request.toolName : "-";
      logger.info(
        "[dsh-qqbot] 收到工具审批但认不出是 QQ 会话，交回网页确认框"
        + `（工具=${toolName} agent.sessionId=${idFromAgent || "-"} agent.id=${agentId}）`,
      );
      return next();
    }
    const { bot, record, target } = found;
    const config = configForGroup(bot.config, target.openid);
    const admins = Array.isArray(config.permissionAdmins) ? config.permissionAdmins : [];
    // 群聊桥接仅在显式配置 permissionAdmins 时开启，且只有名单内成员可批准；
    // 默认空名单 fail closed → 交回网页确认框，杜绝「任意群成员替别人批准命令」。
    if (target.scope === "group" && admins.length === 0) {
      logger.info(`[dsh-qqbot] 群聊未配置 permissionAdmins，工具审批交回网页确认框 chat=${target.openid}`);
      return next();
    }
    const requester = target.scope === "c2c" ? (record?.sender || target.openid) : "";
    const toolName = typeof request?.toolName === "string" && request.toolName.trim()
      ? request.toolName.trim().slice(0, 120) : "敏感操作";
    const why = describeApprovalRequest(request?.reason, request?.displayReason);
    try {
      logger.info(
        `[dsh-qqbot] 工具审批转到 QQ chat=${target.scope}:${target.openid} 工具=${toolName}`,
      );
      const decision = await bot.approvals.request(target, {
        title: `工具审批：${toolName}`,
        description: why || "机器人请求执行一项敏感操作，请确认是否允许。",
        requester,
        allowedOpenids: target.scope === "group" ? admins : [],
        locale: config.replyLocale === "en" ? "en" : "zh",
      });
      return decisionToOutcome(decision);
    } catch (error) {
      logger.error("[dsh-qqbot] 工具审批转 QQ 失败，按拒绝返回（fail closed）:", error);
      return "rejected";
    }
  };

  // 必须 prepend：宿主 Web 回答者以普通 listener 注册在同一 waterfall 上，
  // 普通注册排在它后面会被它抢先认领——提问/审批就渲染到网页，QQ 侧等到超时。
  const bus = ctx as unknown as {
    on?: (name: string, fn: unknown, options?: unknown) => unknown;
    off?: (name: string, fn: unknown) => unknown;
  };
  const offQuestion = bus.on?.("user-questions/request", onUserQuestionRequest, { prepend: true });
  const offApproval = bus.on?.("approval/request", onApprovalRequest, { prepend: true });
  const disposeTools = registerQqbotTools(ctx, { bots, store: core.schedules, logger }, "group");

  return () => {
    if (typeof offQuestion === "function") (offQuestion as () => void)();
    else bus.off?.("user-questions/request", onUserQuestionRequest);
    if (typeof offApproval === "function") (offApproval as () => void)();
    else bus.off?.("approval/request", onApprovalRequest);
    disposeTools();
  };
}
