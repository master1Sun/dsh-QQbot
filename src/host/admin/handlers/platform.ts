/**
 * 骞冲彴鑳藉姏锛堢兢鑱婁晶锛夛細缇よ祫鏂?/ 鎴愬憳涓庣瑷€ / 榛戝悕鍗?/ 鍏ョ兢瀹℃壒 / 鎸囦护闈㈡澘 / 鑿滃崟 /
 * 鍒嗕韩閾炬帴 / 鍗＄墖 / 绱犳潗涓婁紶 / 杩戞湡娑堟伅銆俓n *
 * 杩欐壒绔偣鍘熸潵鎸ゅ湪 createAdminService 鐨勯棴鍖呴噷锛堢害 600 琛岋級锛屼笌娑堟伅閾捐矾鏃犲叧锛孿n * 鍙槸 QQ 寮€鏀惧钩鍙扮殑钖勫皝瑁咃紝鍥犳鍗曠嫭鎴愬煙銆俓n */
import type { AdminDeps } from "../deps.js";
import { listArchiveChats } from "../../infra/archive.js";
import type { ReplyTarget } from "../../../shared/types.js";
import { passiveWindowMsForChat } from "../../../shared/passive-reply.js";

export function createPlatformHandlers(d: AdminDeps): Record<string, (payload: any) => any> {
const { logger, platformBot, archiveAppId } = d;

  /** 批量解析用户资料：先读消息事件学习的内存缓存，缺失的回退平台接口（带缓存）。 */
  const platformUserInfo = async (payload: { appId?: unknown; openids?: unknown }) => {
    const bot = platformBot(payload.appId);
    if (!bot) return { ok: false, error: "没有可用的机器人（请先添加机器人）" };
    const openids = Array.isArray(payload.openids)
      ? payload.openids.filter((o): o is string => typeof o === "string" && o.trim() !== "").slice(0, 30)
      : [];
    if (!openids.length) return { ok: true, data: { users: {} } };
    const users: Record<string, { name: string; avatar: string }> = {};
    const missing: string[] = [];
    for (const o of openids) {
      const cached = bot.userProfiles.get(o);
      if (cached && (cached.name || cached.avatar)) users[o] = cached;
      else missing.push(o);
    }
    if (missing.length) {
      try {
        const fetched = await bot.client.getUserInfoBatch(missing);
        let learned = false;
        for (const [o, info] of Object.entries(fetched)) {
          users[o] = { name: info.username, avatar: info.avatar };
          if (info.username || info.avatar) {
            bot.userProfiles.set(o, { name: info.username, avatar: info.avatar });
            learned = true;
          }
        }
        if (learned) bot.profileStore.scheduleSave(bot.appId, bot.userProfiles);
      } catch (error) {
        logger.warn(`[dsh-qqbot] 批量拉取用户资料失败（已学习的资料仍可用）:`, error);
      }
    }
    return { ok: true, data: { users } };
  };

  /** 获取机器人自身详情（GET /users/@me）。 */
  const platformSelfInfo = async (payload: { appId?: unknown }) => {
    const bot = platformBot(payload.appId);
    if (!bot) return { ok: false, error: "没有可用的机器人" };
    return { ok: true, data: await bot.client.getSelfInfo() };
  };

  /** 查询全局自定义菜单（仅 C2C 单聊展示）。 */
  const platformMenuGet = async (payload: { appId?: unknown }) => {
    const bot = platformBot(payload.appId);
    if (!bot) return { ok: false, error: "没有可用的机器人" };
    const menu = await bot.client.getMenu();
    return { ok: true, data: menu };
  };

  /** 保存全局自定义菜单（整份覆盖）。items 由客户端从菜单编辑器 / 指令清单生成。 */
  const platformMenuPut = async (payload: { appId?: unknown; items?: unknown }) => {
    const bot = platformBot(payload.appId);
    if (!bot) return { ok: false, error: "没有可用的机器人" };
    if (!Array.isArray(payload.items)) return { ok: false, error: "items 必须是菜单项数组" };
    const version = await bot.client.putMenu(payload.items as never[]);
    logger.info(`[dsh-qqbot] 已更新机器人 ${bot.appId} 的全局自定义菜单（version=${version}）`);
    return { ok: true, data: { version } };
  };

  /** 查询指令面板列表（scope 必填：c2c/group/channel/dm）。 */
  const platformPanelsList = async (payload: { appId?: unknown; scope?: unknown }) => {
    const bot = platformBot(payload.appId);
    if (!bot) return { ok: false, error: "没有可用的机器人" };
    const scope = typeof payload.scope === "string" ? payload.scope : "c2c";
    const panels = await bot.client.listPanels(scope);
    return { ok: true, data: { panels } };
  };

  /** 创建指令面板（body 透传平台字段：scope/target_type/group_openids/panel）。 */
  const platformPanelCreate = async (payload: { appId?: unknown; body?: unknown }) => {
    const bot = platformBot(payload.appId);
    if (!bot) return { ok: false, error: "没有可用的机器人" };
    if (!payload.body || typeof payload.body !== "object" || Array.isArray(payload.body)) {
      return { ok: false, error: "body 必须是对象（scope/target_type/panel）" };
    }
    const panelId = await bot.client.createPanel(payload.body as Record<string, unknown>);
    return { ok: true, data: { panelId } };
  };

  /** 修改指令面板配置（整份覆盖 items/remark）。 */
  const platformPanelUpdate = async (payload: { appId?: unknown; panelId?: unknown; panel?: unknown; version?: unknown }) => {
    const bot = platformBot(payload.appId);
    if (!bot) return { ok: false, error: "没有可用的机器人" };
    const panelId = typeof payload.panelId === "string" ? payload.panelId.trim() : "";
    if (!panelId) return { ok: false, error: "panelId 必填" };
    if (!payload.panel || typeof payload.panel !== "object" || Array.isArray(payload.panel)) {
      return { ok: false, error: "panel 必须是对象（items/remark）" };
    }
    const panel = { ...(payload.panel as Record<string, unknown>) };
    if (typeof payload.version === "number") panel.version = payload.version;
    const version = await bot.client.updatePanel(panelId, { panel });
    return { ok: true, data: { version } };
  };

  /** 删除指令面板。 */
  const platformPanelDelete = async (payload: { appId?: unknown; panelId?: unknown }) => {
    const bot = platformBot(payload.appId);
    if (!bot) return { ok: false, error: "没有可用的机器人" };
    const panelId = typeof payload.panelId === "string" ? payload.panelId.trim() : "";
    if (!panelId) return { ok: false, error: "panelId 必填" };
    await bot.client.deletePanel(panelId);
    return { ok: true, data: { done: true } };
  };

  /** 生成机器人好友分享链接。 */
  const platformShareLink = async (payload: { appId?: unknown; callbackData?: unknown }) => {
    const bot = platformBot(payload.appId);
    if (!bot) return { ok: false, error: "没有可用的机器人" };
    const callbackData = typeof payload.callbackData === "string" ? payload.callbackData.trim() : "";
    const url = await bot.client.generateShareLink(callbackData || undefined);
    return { ok: true, data: { url } };
  };

  /** 手动发送图文卡片（msg_type=8）。 */
  const platformSendCard = async (payload: {
    appId?: unknown; scope?: unknown; openid?: unknown; msgId?: unknown;
    title?: unknown; description?: unknown; url?: unknown; picUrl?: unknown;
  }) => {
    const bot = platformBot(payload.appId);
    if (!bot) return { ok: false, error: "没有可用的机器人" };
    const scope = payload.scope === "group" ? "group" : payload.scope === "c2c" ? "c2c" : null;
    const openid = typeof payload.openid === "string" ? payload.openid.trim() : "";
    const msgId = typeof payload.msgId === "string" ? payload.msgId.trim() : "";
    const title = typeof payload.title === "string" ? payload.title.trim() : "";
    const description = typeof payload.description === "string" ? payload.description.trim() : "";
    const url = typeof payload.url === "string" ? payload.url.trim() : "";
    const picUrl = typeof payload.picUrl === "string" ? payload.picUrl.trim() : "";
    if (!scope || !openid) return { ok: false, error: "scope/openid 必填" };
    const id = await bot.client.sendCard(
      { scope, openid } satisfies ReplyTarget,
      { title, description, url, picUrl },
      msgId ? { msgId } : {},
    );
    if (msgId) bot.state.counters.replies += 1;
    else bot.state.counters.proactive += 1;
    void bot.archiver.append({ kind: msgId ? "reply" : "proactive", chat: scope + ":" + openid, content: `[图文卡片] ${title}`, note: `manual:card:${bot.appId}` });
    return { ok: true, data: { sent: true, id: id ?? "" } };
  };

  /** 列出某聊天最近可作为被动回复凭证的消息（msg_id 在被动回复窗口内有效：单聊 / 群聊 60 分钟）。 */
  const platformRecentMessages = async (payload: { appId?: unknown; scope?: unknown; openid?: unknown }) => {
    const bot = platformBot(payload.appId);
    if (!bot) return { ok: false, error: "没有可用的机器人" };
    const scope = payload.scope === "group" ? "group" : payload.scope === "c2c" ? "c2c" : null;
    const openid = typeof payload.openid === "string" ? payload.openid.trim() : "";
    if (!scope || !openid) return { ok: false, error: "scope/openid 必填" };
    const chat = `${scope}:${openid}`;
    const now = Date.now();
    const windowMs = passiveWindowMsForChat(chat);
    const items = bot.refIndex.recentByChat(chat, 20, windowMs).map((entry) => ({
      msgId: entry.msgId,
      senderName: entry.senderName,
      sender: entry.sender,
      content: entry.content,
      at: entry.at,
      /** 剩余有效秒数（被动回复窗口：单聊 / 群聊 60 分钟）。 */
      leftSec: Math.max(0, Math.floor((entry.at + windowMs - now) / 1000)),
    }));
    return { ok: true, data: { messages: items } };
  };

  /** 上传素材图片（url），返回 Markdown 可引用的 qqbot-media:// 地址。 */
  const platformUploadMaterial = async (payload: { appId?: unknown; url?: unknown }) => {
    const bot = platformBot(payload.appId);
    if (!bot) return { ok: false, error: "没有可用的机器人" };
    const url = typeof payload.url === "string" ? payload.url.trim() : "";
    if (!url) return { ok: false, error: "url 必填" };
    const media = await bot.client.uploadMaterialImage({ url });
    return { ok: true, data: media };
  };

  /** 群成员列表（分页）。 */
  const platformGroupMembers = async (payload: { appId?: unknown; groupOpenid?: unknown; cursor?: unknown }) => {
    const bot = platformBot(payload.appId);
    if (!bot) return { ok: false, error: "没有可用的机器人" };
    const groupOpenid = typeof payload.groupOpenid === "string" ? payload.groupOpenid.trim() : "";
    if (!groupOpenid) return { ok: false, error: "groupOpenid 必填" };
    const cursor = typeof payload.cursor === "string" ? payload.cursor : "";
    const result = await bot.client.listGroupMembers(groupOpenid, cursor);
    return { ok: true, data: result };
  };

  /** 查询群禁言状态。 */
  const platformMuteGet = async (payload: { appId?: unknown; groupOpenid?: unknown }) => {
    const bot = platformBot(payload.appId);
    if (!bot) return { ok: false, error: "没有可用的机器人" };
    const groupOpenid = typeof payload.groupOpenid === "string" ? payload.groupOpenid.trim() : "";
    if (!groupOpenid) return { ok: false, error: "groupOpenid 必填" };
    const state = await bot.client.getMuteState(groupOpenid);
    return { ok: true, data: state };
  };

  /** 设置/解除成员禁言。minutes≤0 表示立即解除。 */
  const platformMuteSet = async (payload: { appId?: unknown; groupOpenid?: unknown; memberOpenids?: unknown; minutes?: unknown }) => {
    const bot = platformBot(payload.appId);
    if (!bot) return { ok: false, error: "没有可用的机器人" };
    const groupOpenid = typeof payload.groupOpenid === "string" ? payload.groupOpenid.trim() : "";
    if (!groupOpenid) return { ok: false, error: "groupOpenid 必填" };
    const memberOpenids = Array.isArray(payload.memberOpenids)
      ? payload.memberOpenids.filter((o): o is string => typeof o === "string" && o.trim() !== "").slice(0, 20)
      : [];
    if (!memberOpenids.length) return { ok: false, error: "memberOpenids 必填（≤20 个）" };
    const minutes = Number(payload.minutes);
    await bot.client.setMemberMute(groupOpenid, memberOpenids, Number.isFinite(minutes) && minutes > 0 ? Math.round(minutes) : 0);
    logger.info(`[dsh-qqbot] 群 ${groupOpenid.slice(0, 8)}… ${minutes > 0 ? `禁言 ${minutes} 分钟` : "解除禁言"}：${memberOpenids.length} 名成员`);
    return { ok: true, data: { done: true } };
  };

  /**
   * 续费 / 减轻已禁言成员的到期时间：按当前到期时间 + deltaMinutes 计算新到期（op=update）。
   * deltaMinutes>0 延长，<0 缩短；结果被夹在 [1 分钟后, 30 天后]（平台最大禁言 30 天）。
   */
  const platformMuteAdjust = async (payload: {
    appId?: unknown; groupOpenid?: unknown; memberOpenids?: unknown; deltaMinutes?: unknown;
  }) => {
    const bot = platformBot(payload.appId);
    if (!bot) return { ok: false, error: "没有可用的机器人" };
    const groupOpenid = typeof payload.groupOpenid === "string" ? payload.groupOpenid.trim() : "";
    if (!groupOpenid) return { ok: false, error: "groupOpenid 必填" };
    const memberOpenids = Array.isArray(payload.memberOpenids)
      ? payload.memberOpenids.filter((o): o is string => typeof o === "string" && o.trim() !== "").slice(0, 20)
      : [];
    if (!memberOpenids.length) return { ok: false, error: "memberOpenids 必填（≤20 个）" };
    const delta = Number(payload.deltaMinutes);
    if (!Number.isFinite(delta) || delta === 0) return { ok: false, error: "调整分钟数必须是非零数字" };

    const state = await bot.client.getMuteState(groupOpenid);
    const expireMap = new Map(state.members.map((m) => [m.member_openid, m.mute_expire_at]));
    const now = Date.now();
    const minExpire = now + 60_000;
    const maxExpire = now + 30 * 24 * 60 * 60_000;
    const entries: Array<{ member_openid: string; mute_expire_at: string }> = [];
    for (const openid of memberOpenids) {
      const raw = expireMap.get(openid);
      const current = raw ? Date.parse(raw) : NaN;
      // 找不到当前到期时间（已自然解除 / 不在列表）时，以「现在」为基准，视作重新禁言 delta 分钟。
      const base = Number.isNaN(current) ? now : current;
      const next = Math.min(maxExpire, Math.max(minExpire, base + Math.round(delta) * 6e4));
      entries.push({ member_openid: openid, mute_expire_at: new Date(next).toISOString() });
    }
    await bot.client.updateMemberMuteExpire(groupOpenid, entries);
    logger.info(
      `[dsh-qqbot] 群 ${groupOpenid.slice(0, 8)}… ${delta > 0 ? "续费" : "减轻"}禁言 ${Math.abs(Math.round(delta))} 分钟：${entries.length} 名成员`,
    );
    return { ok: true, data: { done: entries.length } };
  };

  /** 批量移除群成员（≤20 个/次；需群主开启权限）。 */
  const platformRemoveMembers = async (payload: { appId?: unknown; groupOpenid?: unknown; memberOpenids?: unknown }) => {
    const bot = platformBot(payload.appId);
    if (!bot) return { ok: false, error: "没有可用的机器人" };
    const groupOpenid = typeof payload.groupOpenid === "string" ? payload.groupOpenid.trim() : "";
    if (!groupOpenid) return { ok: false, error: "groupOpenid 必填" };
    const memberOpenids = Array.isArray(payload.memberOpenids)
      ? payload.memberOpenids.filter((o): o is string => typeof o === "string" && o.trim() !== "").slice(0, 20)
      : [];
    if (!memberOpenids.length) return { ok: false, error: "memberOpenids 必填（≤20 个）" };
    await bot.client.batchRemoveMembers(groupOpenid, memberOpenids);
    logger.warn(`[dsh-qqbot] 群 ${groupOpenid.slice(0, 8)}… 已批量移除 ${memberOpenids.length} 名成员`);
    return { ok: true, data: { removed: memberOpenids.length } };
  };

  /** 入群申请列表（分页）。 */
  const platformJoinRequests = async (payload: { appId?: unknown; groupOpenid?: unknown; cursor?: unknown; limit?: unknown }) => {
    const bot = platformBot(payload.appId);
    if (!bot) return { ok: false, error: "没有可用的机器人" };
    const groupOpenid = typeof payload.groupOpenid === "string" ? payload.groupOpenid.trim() : "";
    if (!groupOpenid) return { ok: false, error: "groupOpenid 必填" };
    const cursor = typeof payload.cursor === "string" ? payload.cursor : "";
    const limit = typeof payload.limit === "number" && Number.isFinite(payload.limit) ? payload.limit : 20;
    const result = await bot.client.listJoinRequests(groupOpenid, { cursor, limit });
    return { ok: true, data: result };
  };

  /** 审批入群申请（approve / decline）。 */
  const platformJoinApprove = async (payload: {
    appId?: unknown; groupOpenid?: unknown; memberOpenid?: unknown;
    approve?: unknown; joinRequestId?: unknown; rejectReason?: unknown; addToBlacklist?: unknown;
  }) => {
    const bot = platformBot(payload.appId);
    if (!bot) return { ok: false, error: "没有可用的机器人" };
    const groupOpenid = typeof payload.groupOpenid === "string" ? payload.groupOpenid.trim() : "";
    const memberOpenid = typeof payload.memberOpenid === "string" ? payload.memberOpenid.trim() : "";
    if (!groupOpenid || !memberOpenid) return { ok: false, error: "groupOpenid/memberOpenid 必填" };
    const approve = payload.approve === true;
    await bot.client.approveJoinRequest(groupOpenid, memberOpenid, {
      approve,
      joinRequestId: typeof payload.joinRequestId === "string" ? payload.joinRequestId : "",
      rejectReason: typeof payload.rejectReason === "string" ? payload.rejectReason : "",
      addToBlacklist: payload.addToBlacklist === true,
    });
    logger.info(`[dsh-qqbot] 群 ${groupOpenid.slice(0, 8)}… 入群申请已${approve ? "通过" : "拒绝"}：${memberOpenid.slice(0, 8)}…`);
    return { ok: true, data: { done: true } };
  };

  /** 群基本信息（群名/简介/标签/人数）。 */
  const platformGroupInfo = async (payload: { appId?: unknown; groupOpenid?: unknown }) => {
    const bot = platformBot(payload.appId);
    if (!bot) return { ok: false, error: "没有可用的机器人" };
    const groupOpenid = typeof payload.groupOpenid === "string" ? payload.groupOpenid.trim() : "";
    if (!groupOpenid) return { ok: false, error: "groupOpenid 必填" };
    const info = await bot.client.getGroupInfo(groupOpenid);
    return { ok: true, data: info };
  };

  /** 单个群成员详情（内邀接口）。 */
  const platformGroupMember = async (payload: { appId?: unknown; groupOpenid?: unknown; memberOpenid?: unknown }) => {
    const bot = platformBot(payload.appId);
    if (!bot) return { ok: false, error: "没有可用的机器人" };
    const groupOpenid = typeof payload.groupOpenid === "string" ? payload.groupOpenid.trim() : "";
    const memberOpenid = typeof payload.memberOpenid === "string" ? payload.memberOpenid.trim() : "";
    if (!groupOpenid || !memberOpenid) return { ok: false, error: "groupOpenid/memberOpenid 必填" };
    const info = await bot.client.getGroupMember(groupOpenid, memberOpenid);
    return { ok: true, data: info ?? {} };
  };

  /** 机器人群内状态（管理员权限检测）。 */
  const platformBotState = async (payload: { appId?: unknown; groupOpenid?: unknown }) => {
    const bot = platformBot(payload.appId);
    if (!bot) return { ok: false, error: "没有可用的机器人" };
    const groupOpenid = typeof payload.groupOpenid === "string" ? payload.groupOpenid.trim() : "";
    if (!groupOpenid) return { ok: false, error: "groupOpenid 必填" };
    const state = await bot.client.getBotGroupState(groupOpenid);
    return { ok: true, data: state };
  };

  /** 群黑名单查询（分页）。 */
  const platformBlacklistList = async (payload: { appId?: unknown; groupOpenid?: unknown; cursor?: unknown; limit?: unknown }) => {
    const bot = platformBot(payload.appId);
    if (!bot) return { ok: false, error: "没有可用的机器人" };
    const groupOpenid = typeof payload.groupOpenid === "string" ? payload.groupOpenid.trim() : "";
    if (!groupOpenid) return { ok: false, error: "groupOpenid 必填" };
    const cursor = typeof payload.cursor === "string" ? payload.cursor : "";
    const limit = typeof payload.limit === "number" && Number.isFinite(payload.limit) ? payload.limit : 20;
    const result = await bot.client.listBlacklist(groupOpenid, { cursor, limit });
    return { ok: true, data: result };
  };

  /** 群黑名单操作（add/del，≤20 人）。 */
  const platformBlacklistSet = async (payload: {
    appId?: unknown; groupOpenid?: unknown; op?: unknown; memberOpenids?: unknown;
  }) => {
    const bot = platformBot(payload.appId);
    if (!bot) return { ok: false, error: "没有可用的机器人" };
    const groupOpenid = typeof payload.groupOpenid === "string" ? payload.groupOpenid.trim() : "";
    if (!groupOpenid) return { ok: false, error: "groupOpenid 必填" };
    const op = payload.op === "add" || payload.op === "del" ? payload.op : null;
    if (!op) return { ok: false, error: "op 必须是 add 或 del" };
    const memberOpenids = Array.isArray(payload.memberOpenids)
      ? payload.memberOpenids.filter((o): o is string => typeof o === "string" && o.trim() !== "").slice(0, 20)
      : [];
    if (!memberOpenids.length) return { ok: false, error: "memberOpenids 必填（≤20 个）" };
    const failOpenids = await bot.client.modifyBlacklist(groupOpenid, op, memberOpenids);
    return { ok: true, data: { failOpenids } };
  };

  /** 归档中出现过的会话（供平台能力群选择器候选：群 openid + 最近发言者辨认）。 */
  const platformArchiveChats = async (payload: { appId?: unknown }) => {
    const appId = archiveAppId(payload);
    const result = await listArchiveChats({ bot: appId });
    // 只回传选择器需要的字段，避免整份归档记录（含 months）走 RPC。
    const chats = result.chats.map((c) => ({
      scope: c.scope, openid: c.openid, name: c.name,
      lastSenderName: c.lastSenderName, lastTs: c.lastTs, count: c.count,
    }));
    return { ok: true, data: { appId, chats } };
  };

  return {
    "platform.userInfo": (p: any) => platformUserInfo(p),
    "platform.selfInfo": (p: any) => platformSelfInfo(p),
    "platform.menu.get": (p: any) => platformMenuGet(p),
    "platform.menu.put": (p: any) => platformMenuPut(p),
    "platform.panels.list": (p: any) => platformPanelsList(p),
    "platform.panel.create": (p: any) => platformPanelCreate(p),
    "platform.panel.update": (p: any) => platformPanelUpdate(p),
    "platform.panel.delete": (p: any) => platformPanelDelete(p),
    "platform.shareLink": (p: any) => platformShareLink(p),
    "platform.sendCard": (p: any) => platformSendCard(p),
    "platform.recentMessages": (p: any) => platformRecentMessages(p),
    "platform.uploadMaterial": (p: any) => platformUploadMaterial(p),
    "platform.group.members": (p: any) => platformGroupMembers(p),
    "platform.mute.get": (p: any) => platformMuteGet(p),
    "platform.mute.set": (p: any) => platformMuteSet(p),
    "platform.mute.adjust": (p: any) => platformMuteAdjust(p),
    "platform.group.removeMembers": (p: any) => platformRemoveMembers(p),
    "platform.join.requests": (p: any) => platformJoinRequests(p),
    "platform.join.approve": (p: any) => platformJoinApprove(p),
    "platform.group.info": (p: any) => platformGroupInfo(p),
    "platform.group.member": (p: any) => platformGroupMember(p),
    "platform.bot.state": (p: any) => platformBotState(p),
    "platform.blacklist.list": (p: any) => platformBlacklistList(p),
    "platform.blacklist.set": (p: any) => platformBlacklistSet(p),
    "platform.archiveChats": (p: any) => platformArchiveChats(p),
  };
}
