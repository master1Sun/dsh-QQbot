/**
 * AI 操作助手日志 / 用量 + 插件自更新。
 *
 * 这两个域都很薄（各 2 个端点），且独立于机器人运行时：日志来自 ai-ops 服务，
 * 更新走 GitHub master 分支，跟消息链路无关。
 */
import type { AdminDeps } from "../deps.js";
import type { AiOpsStats } from "../../ai-ops/service.js";
import { applyUpdate, checkUpdate } from "../updater.js";

export function createAiUpdateHandlers(d: AdminDeps): Record<string, (payload: any) => any> {
  const { logger } = d;

  const aiStats = async (payload: { scope?: unknown } = {}): Promise<{ ok: true; data: { stats: AiOpsStats } }> => {
    const aiOps = d.aiOps;
    const scope = payload.scope === "guild" ? "guild" : payload.scope === "group" ? "group" : undefined;
    return { ok: true, data: { stats: aiOps ? aiOps.stats(scope) : { local: 0, cache: 0, llm: 0, failed: 0, savedTokens: 0 } } };
  };

  const aiLogs = async (payload: {
    appId?: unknown; scope?: unknown; groupOpenid?: unknown; guildId?: unknown; limit?: unknown;
  }) => {
    const aiOps = d.aiOps;
    if (!aiOps) return { ok: false, error: "AI 操作助手服务不可用（请重启 dsh web）" };
    await aiOps.ready();
    const scope = payload.scope === "guild" ? "guild" : "group";
    const logs = aiOps.logs({
      appId: typeof payload.appId === "string" ? payload.appId : "",
      scope,
      groupOpenid: typeof payload.groupOpenid === "string" ? payload.groupOpenid : "",
      guildId: typeof payload.guildId === "string" ? payload.guildId : "",
      limit: typeof payload.limit === "number" ? payload.limit : 50,
    });
    return { ok: true, data: { logs, scope } };
  };

  const updateCheck = async () => {
    const data = await checkUpdate();
    return { ok: true, data };
  };

  const updateApply = async () => {
    const check = await checkUpdate();
    if (!check.hasUpdate) {
      return { ok: false, error: `暂无新版本（当前 v${check.current || "?"}，远端 v${check.latest}）` };
    }
    const data = await applyUpdate();
    logger.info(`[dsh-qqbot] 已自更新 ${data.updatedFrom} → ${data.updatedTo}，备份于 ${data.backupDir}`);
    return { ok: true, data };
  };

  return {
    "ai.stats": (p: any) => aiStats(p),
    "ai.logs": (p: any) => aiLogs(p),
    "update.check": () => updateCheck(),
    "update.apply": () => updateApply(),
  };
}
