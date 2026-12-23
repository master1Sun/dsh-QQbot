/**
 * 会话目录端点：独立于消息归档，供记忆管理 / 按群配置 / 群管理 / 定时消息
 * 列出机器人加入过的群与私聊用户。
 *
 * 返回结构与旧的 platform.archiveChats 子集一致（scope / openid / name /
 * lastSenderName / lastTs / count），客户端各选择器可直接切换数据源。
 */
import type { AdminDeps } from "../deps.js";
import { listRegisteredChats } from "../../infra/chat-registry.js";

export function createChatsHandlers(d: AdminDeps): Record<string, (payload: any) => any> {
  const chatsList = (payload: { appId?: unknown; limit?: unknown }) => {
    const appId = d.archiveAppId(payload);
    const limit = typeof payload.limit === "number" && Number.isSafeInteger(payload.limit)
      ? Math.min(Math.max(payload.limit, 1), 2000)
      : 2000;
    return { ok: true, data: { appId, chats: listRegisteredChats(appId, limit) } };
  };

  return {
    "chats.list": (p: any) => chatsList(p),
  };
}
