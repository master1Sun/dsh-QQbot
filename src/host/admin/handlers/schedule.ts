/**
 * 定时消息：列表 / 增删 / 启停 / 立即执行（设置页与 AI 工具共用同一批端点）。
 */
import type { AdminDeps, ScheduleEntry } from "../deps.js";

export function createScheduleHandlers(d: AdminDeps): Record<string, (payload: any) => any> {
const { ctx, schedules, scriptGen, primaryAppId, logger } = d;
  const scheduleList = async (payload: { scope?: unknown; openid?: unknown; appId?: unknown; allBots?: unknown }) => {
    const scope = payload.scope === "c2c" ? "c2c" : payload.scope === "group" ? "group" : null;
    const openid = typeof payload.openid === "string" ? payload.openid.trim() : "";
    const all = schedules.list();
    // 机器人过滤：allBots=true 返回全部；否则默认只看「当前机器人」
    // （条目未写 appId 时归属主机器人，与运行时 resolveBot 的兜底语义一致）。
    let mine = all;
    const effAppId = typeof payload.appId === "string" && payload.appId ? payload.appId : primaryAppId();
    if (payload.allBots !== true) {
      mine = mine.filter((e: ScheduleEntry) => (e.appId ?? primaryAppId()) === effAppId);
    }
    if (scope && openid) mine = mine.filter((e: ScheduleEntry) => e.scope === scope && e.openid === openid);
    // 上限按机器人配置解析（bots.json scheduleMaxPerChat，默认 15；allBots 视图回落主机器人）。
    const maxPerChat = schedules.maxPerChat(payload.allBots === true ? undefined : effAppId);
    return { ok: true, data: { schedules: mine, total: all.length, maxPerChat } };
  };

  const scheduleAdd = async (payload: Record<string, unknown>) => {
    const appId = typeof payload.appId === "string" && payload.appId ? payload.appId : primaryAppId();
    const botForTool = d.bots?.get(appId) ?? d.bots?.primary();
    const wantsTool = payload.mode === "tool" || (payload.mode === undefined && typeof payload.id === "string"
      && schedules.findById(payload.id)?.mode === "tool");
    if (wantsTool && botForTool && !botForTool.config.toolCommandEnabled) {
      return { ok: false, error: "定时任务 tool 模式（本机命令执行）默认关闭，请先在安全设置中开启 toolCommandEnabled。" };
    }
    // 传 id 时为编辑（ScheduleStore.add 保留原 id 与创建时间）。
    const added = await schedules.add({
      ...(typeof payload.id === "string" && payload.id ? { id: payload.id } : {}),
      scope: String(payload.scope ?? ""),
      openid: String(payload.openid ?? ""),
      type: String(payload.type ?? ""),
      time: typeof payload.time === "string" ? payload.time : undefined,
      minutes: typeof payload.minutes === "number" ? payload.minutes : undefined,
      cron: typeof payload.cron === "string" ? payload.cron : undefined,
      tz: typeof payload.tz === "string" ? payload.tz : undefined,
      at: typeof payload.at === "string" ? payload.at : undefined,
      weekdays: Array.isArray(payload.weekdays) ? payload.weekdays.map((w) => Number(w)).filter((w) => Number.isFinite(w)) : undefined,
      content: typeof payload.content === "string" ? payload.content : undefined,
      command: typeof payload.command === "string" ? payload.command : undefined,
      cwd: typeof payload.cwd === "string" ? payload.cwd : undefined,
      timeoutMs: payload.timeoutMs === undefined ? undefined : Number(payload.timeoutMs),
      env: payload.env && typeof payload.env === "object" && !Array.isArray(payload.env) ? payload.env as Record<string, string> : undefined,
      resultMode: payload.resultMode === "ai" || payload.resultMode === "raw" ? payload.resultMode : undefined,
      parsePrompt: typeof payload.parsePrompt === "string" ? payload.parsePrompt : undefined,
      gate: typeof payload.gate === "string" ? payload.gate : undefined,
      goal: typeof payload.goal === "string" ? payload.goal : undefined,
      notifyWhen: typeof payload.notifyWhen === "string" ? payload.notifyWhen : undefined,
      verify: typeof payload.verify === "boolean" ? payload.verify : undefined,
      // @全体成员：与群聊任务的勾选框对应（text / ai / tool 均可），漏传会导致保存后不生效。
      atEveryone: typeof payload.atEveryone === "boolean" ? payload.atEveryone
        : payload.atEveryone === "true" ? true
          : payload.atEveryone === "false" ? false : undefined,
      genPrompt: typeof payload.genPrompt === "string" ? payload.genPrompt : undefined,
      tool: typeof payload.tool === "string" ? payload.tool : undefined,
      args: payload.args && typeof payload.args === "object" && !Array.isArray(payload.args) ? payload.args as Record<string, unknown> : undefined,
      createdBy: "settings",
      appId,
      ...(payload.mode === "ai" || payload.mode === "text" || payload.mode === "tool" ? { mode: payload.mode } : {}),
      // 省略 enabled 时：新建=启用，编辑=保留原状态。
      ...(typeof payload.enabled === "boolean" ? { enabled: payload.enabled } : {}),
    });
    if (added.ok) {
      if (added.entry?.genStatus === "pending") scriptGen?.enqueue(added.entry);
      return { ok: true, data: { schedule: added.entry } };
    }
    return { ok: false, error: added.error };
  };

  const scheduleRemove = async (payload: { scope?: unknown; openid?: unknown; id?: unknown; index?: unknown }) => {
    // 设置页弹窗只传全局 id；聊天命令路径仍带 scope/openid（支持聊天内序号）。
    const id = typeof payload.id === "string" ? payload.id.trim() : "";
    if (id && !(typeof payload.scope === "string" && payload.scope) && !(typeof payload.openid === "string" && payload.openid)) {
      const removed = await schedules.removeById(id);
      return removed.ok ? { ok: true, data: { removed: removed.entry } } : { ok: false, error: removed.error };
    }
    const scope = String(payload.scope ?? "");
    const openid = String(payload.openid ?? "");
    const removed = await schedules.remove(scope, openid, String(payload.id ?? payload.index ?? ""));
    return removed.ok ? { ok: true, data: { removed: removed.entry } } : { ok: false, error: removed.error };
  };

  /** 启用 / 禁用（设置页行内开关）。 */
  const scheduleSetEnabled = async (payload: { id?: unknown; enabled?: unknown }) => {
    const id = typeof payload.id === "string" ? payload.id.trim() : "";
    if (!id) return { ok: false, error: "缺少 id" };
    if (typeof payload.enabled !== "boolean") return { ok: false, error: "enabled 必须是布尔值" };
    if (payload.enabled) {
      const cur = schedules.findById(id);
      if (cur?.mode === "tool") {
        const b = (cur.appId ? d.bots?.get(cur.appId) : undefined) ?? d.bots?.primary();
        if (b && !b.config.toolCommandEnabled) {
          return { ok: false, error: "tool 模式已关闭（toolCommandEnabled=false），无法启用命令任务" };
        }
      }
    }
    const res = await schedules.setEnabled(id, payload.enabled);
    if (!res.ok) return { ok: false, error: res.error };
    // 重新启用时若脚本需要（重新）生成（新任务或上次生成失败被复位），交给后台生成器，
    // 否则 genStatus=pending 的任务会一直排队、永远不执行。
    if (res.entry?.genStatus === "pending") scriptGen?.enqueue(res.entry);
    logger.info(`[dsh-qqbot] 定时任务 ${id} 已${payload.enabled ? "启用" : "禁用"}`);
    return { ok: true, data: { schedule: res.entry } };
  };

  /** 测试执行一次（真实发送，但不计入主动消息配额、不改下次触发时间）。 */
  const scheduleRunOnce = async (payload: { id?: unknown }) => {
    const id = typeof payload.id === "string" ? payload.id.trim() : "";
    if (!id) return { ok: false, error: "缺少 id" };
    if (!ctx.scheduler) return { ok: false, error: "调度器不可用" };
    const r = await ctx.scheduler.runOnce(id);
    if (r.ok) return { ok: true, data: { message: r.message } };
    return { ok: false, error: r.message };
  };

  return {
    "schedule.list": (p: any) => scheduleList(p),
    "schedule.add": (p: any) => scheduleAdd(p),
    "schedule.remove": (p: any) => scheduleRemove(p),
    "schedule.setEnabled": (p: any) => scheduleSetEnabled(p),
    "schedule.runOnce": (p: any) => scheduleRunOnce(p),
  };
}
