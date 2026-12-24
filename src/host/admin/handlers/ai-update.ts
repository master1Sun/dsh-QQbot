/** AI 操作助手日志 / 用量与插件自更新端点。 */
import type { AdminDeps } from "../deps.js";
import type { AiOpsStats } from "../../ai-ops/service.js";
import { applyUpdate, checkUpdate } from "../updater.js";

export function createAiUpdateHandlers(d: AdminDeps): Record<string, (payload: any) => any> {
  const { logger } = d;

  const scopeAllowed = (scope: "group" | "guild"): boolean => {
    const features = d.ctx.core?.features;
    return features ? features.has(scope) : true;
  };

  const aiStats = async (payload: { scope?: unknown } = {}) => {
    const aiOps = d.aiOps;
    const scope = payload.scope === "guild" ? "guild" : payload.scope === "group" ? "group" : undefined;
    if (scope && !scopeAllowed(scope)) {
      return { ok: false, error: scope === "guild" ? "频道管理插件未启用" : "群聊能力插件未启用" };
    }
    let stats: AiOpsStats = { local: 0, cache: 0, llm: 0, failed: 0, savedTokens: 0 };
    if (aiOps) {
      if (scope) stats = aiOps.stats(scope);
      else {
        for (const s of ["group", "guild"] as const) {
          if (!scopeAllowed(s)) continue;
          const part = aiOps.stats(s);
          stats = {
            local: stats.local + part.local,
            cache: stats.cache + part.cache,
            llm: stats.llm + part.llm,
            failed: stats.failed + part.failed,
            savedTokens: stats.savedTokens + part.savedTokens,
          };
        }
      }
    }
    return { ok: true, data: { stats } };
  };

  const aiLogs = async (payload: {
    appId?: unknown; scope?: unknown; groupOpenid?: unknown; guildId?: unknown; limit?: unknown;
  }) => {
    const aiOps = d.aiOps;
    if (!aiOps) return { ok: false, error: "AI 操作助手未启用，请在插件管理中开启「QQ 机器人 · 群聊能力」或「QQ 机器人 · 频道管理」" };
    await aiOps.ready();
    const scope = payload.scope === "guild" ? "guild" : "group";
    if (!scopeAllowed(scope)) {
      return { ok: false, error: scope === "guild" ? "频道管理插件未启用" : "群聊能力插件未启用" };
    }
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
