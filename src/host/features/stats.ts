/** 功能块：Token 用量与运营统计（会话 step 用量采集 + stats.* RPC）。 */
import { sessionIdOf } from "../messaging/state.js";
import { resolveChatTarget } from "../messaging/state.js";
import { recordTokenChat, recordTokenUsage } from "../infra/token-usage.js";
import type { QqbotCore } from "../core.js";

export function installStats(core: QqbotCore): () => void {
  const { ctx, bots, logger } = core;
  // 宿主每个 step 提交一条 assistant/message 事件，data.usage 是 dsh-llm 的 TokenUsage。
  // 一个 turn 可能多条 step，逐条累加；按 sessionId 反查归属机器人后记入其 state。
  const bus = ctx as unknown as {
    on(event: "session/event", listener: (session: unknown, event: { type: string; data?: unknown }) => void): unknown;
    off(event: "session/event", listener: (session: unknown, event: { type: string; data?: unknown }) => void): unknown;
  };
  const onSessionEvent = (session: unknown, event: { type: string; data?: unknown }) => {
    if (event?.type !== "assistant/message") return;
    try {
      const usage = (event.data as { usage?: unknown } | undefined)?.usage;
      if (!usage || typeof usage !== "object") return; // 模型未上报用量 → 不记，UI 据此显示「未上报」
      const sid = sessionIdOf(session);
      if (!sid) return;
      const bot = bots.findBySession(sid);
      if (!bot) return; // 直连模式 / 未绑定会话无归属，跳过
      recordTokenUsage(bot.state.tokenDaily, usage);
      const target = resolveChatTarget(bot.state, sid);
      const chatKey = target ? `${target.scope}:${target.openid}` : "system:unknown";
      recordTokenChat(bot.state.tokenChats, chatKey, usage);
    } catch (error) {
      logger.warn("[dsh-qqbot] token 用量采集失败（不影响会话）:", error instanceof Error ? error.message : error);
    }
  };
  const off = bus.on("session/event", onSessionEvent);
  return () => {
    if (typeof off === "function") (off as () => void)();
    else bus.off("session/event", onSessionEvent);
  };
}
