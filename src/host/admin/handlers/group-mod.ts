/**
 * 群聊侧的两个审核能力：AI 群规审核（moderation.*）与入群自动审批（join.auto.*）。
 *
 * 频道侧（guild.mod / guild.keyword / guild.reply）仍留在 admin.ts：频道界面按用户决定暂不放出，
 * 那部分代码保持原地不动。
 */
import type { AdminDeps } from "../deps.js";
import { normalizeConfig } from "../../moderation/store.js";

export function createGroupModHandlers(d: AdminDeps): Record<string, (payload: any) => any> {
const { moderation, joinApproval, primaryAppId } = d;
  // ── AI 群规审核（配置读写 / 日志 / 手动测试） ────────────────────────────────
  const moderationRequire = () => {
    if (!moderation) return null;
    return moderation;
  };

  const moderationGet = async (payload: { appId?: unknown; groupOpenid?: unknown }) => {
    const svc = moderationRequire();
    if (!svc) return { ok: false, error: "AI 审核服务不可用" };
    const appId = typeof payload.appId === "string" ? payload.appId.trim() : primaryAppId();
    const groupId = typeof payload.groupOpenid === "string" ? payload.groupOpenid.trim() : "";
    if (!groupId) return { ok: false, error: "groupOpenid 必填" };
    const config = await svc.store.getConfig(appId, groupId);
    return { ok: true, data: { appId, groupOpenid: groupId, config } };
  };

  const moderationSave = async (payload: { appId?: unknown; groupOpenid?: unknown; config?: unknown }) => {
    const svc = moderationRequire();
    if (!svc) return { ok: false, error: "AI 审核服务不可用" };
    const appId = typeof payload.appId === "string" ? payload.appId.trim() : primaryAppId();
    const groupId = typeof payload.groupOpenid === "string" ? payload.groupOpenid.trim() : "";
    if (!groupId) return { ok: false, error: "groupOpenid 必填" };
    const config = await svc.store.setConfig(appId, groupId, payload.config);
    svc.invalidateAdmin(appId, groupId);
    return { ok: true, data: { appId, groupOpenid: groupId, config } };
  };

  const moderationLogs = async (payload: { appId?: unknown; groupOpenid?: unknown; limit?: unknown }) => {
    const svc = moderationRequire();
    if (!svc) return { ok: false, error: "AI 审核服务不可用" };
    const appId = typeof payload.appId === "string" && payload.appId.trim() ? payload.appId.trim() : undefined;
    const groupId = typeof payload.groupOpenid === "string" && payload.groupOpenid.trim() ? payload.groupOpenid.trim() : undefined;
    const logs = await svc.store.listLogs({ appId, groupId, limit: typeof payload.limit === "number" ? payload.limit : 100 });
    return { ok: true, data: { logs } };
  };

  /** 规则自测：传 config 时用界面草稿（未保存也能测），否则用已保存配置。只判定不处罚。 */
  const moderationTest = async (payload: {
    appId?: unknown; groupOpenid?: unknown; content?: unknown; config?: unknown;
  }) => {
    const svc = moderationRequire();
    if (!svc) return { ok: false, error: "AI 审核服务不可用" };
    const appId = typeof payload.appId === "string" ? payload.appId.trim() : primaryAppId();
    const groupId = typeof payload.groupOpenid === "string" ? payload.groupOpenid.trim() : "";
    if (!groupId) return { ok: false, error: "groupOpenid 必填" };
    const content = typeof payload.content === "string" ? payload.content : "";
    if (!content.trim()) return { ok: false, error: "测试内容不能为空" };
    const config = payload.config !== undefined ? normalizeConfig(payload.config) : undefined;
    try {
      const result = await svc.testMessage({ appId, groupId, content, config });
      return { ok: true, data: result };
    } catch (error) {
      return { ok: false, error: error instanceof Error ? error.message : String(error) };
    }
  };

  // ── 入群 AI 自动审批（配置读写 / 执行 / 日志） ────────────────────────────
  const joinApprovalRequire = () => {
    if (!joinApproval) return null;
    return joinApproval;
  };

  const joinApprovalGet = async (payload: { appId?: unknown; groupOpenid?: unknown }) => {
    const svc = joinApprovalRequire();
    if (!svc) return { ok: false, error: "入群自动审批服务不可用" };
    const appId = typeof payload.appId === "string" ? payload.appId.trim() : primaryAppId();
    const groupId = typeof payload.groupOpenid === "string" ? payload.groupOpenid.trim() : "";
    if (!groupId) return { ok: false, error: "groupOpenid 必填" };
    const config = await svc.getConfig(appId, groupId);
    return { ok: true, data: { appId, groupOpenid: groupId, config } };
  };

  const joinApprovalSave = async (payload: { appId?: unknown; groupOpenid?: unknown; config?: unknown }) => {
    const svc = joinApprovalRequire();
    if (!svc) return { ok: false, error: "入群自动审批服务不可用" };
    const appId = typeof payload.appId === "string" ? payload.appId.trim() : primaryAppId();
    const groupId = typeof payload.groupOpenid === "string" ? payload.groupOpenid.trim() : "";
    if (!groupId) return { ok: false, error: "groupOpenid 必填" };
    const config = await svc.saveConfig(appId, groupId, payload.config);
    return { ok: true, data: { appId, groupOpenid: groupId, config } };
  };

  const joinApprovalLogs = async (payload: { appId?: unknown; groupOpenid?: unknown; limit?: unknown }) => {
    const svc = joinApprovalRequire();
    if (!svc) return { ok: false, error: "入群自动审批服务不可用" };
    const appId = typeof payload.appId === "string" && payload.appId.trim() ? payload.appId.trim() : undefined;
    const groupId = typeof payload.groupOpenid === "string" && payload.groupOpenid.trim() ? payload.groupOpenid.trim() : undefined;
    const logs = await svc.store.listLogs({ appId, groupId, limit: typeof payload.limit === "number" ? payload.limit : 30 });
    return { ok: true, data: { logs } };
  };

  return {
    "moderation.config.get": (p: any) => moderationGet(p),
    "moderation.config.save": (p: any) => moderationSave(p),
    "moderation.logs": (p: any) => moderationLogs(p),
    "moderation.test": (p: any) => moderationTest(p),
    "join.auto.config.get": (p: any) => joinApprovalGet(p),
    "join.auto.config.save": (p: any) => joinApprovalSave(p),
    "join.auto.logs": (p: any) => joinApprovalLogs(p),
  };
}
