/**
 * 消息归档：会话聚合 / 统计 / 单会话记录 / 删除 / 媒体列表。
 *
 * 归档以只读展示为主，删除只作用于该机器人自己的归档文件；appId 兜底解析
 * （archiveAppId）留在 admin.ts，因为它也被 platform.archiveChats 使用。
 */
import type { AdminDeps } from "../deps.js";
import { archiveStats, listArchiveChats, readArchiveChat, removeArchiveChat } from "../../infra/archive.js";
import { readArchivedMedia, type ArchiveMediaKind } from "../../infra/archive-media.js";

export function createArchiveHandlers(d: AdminDeps): Record<string, (payload: any) => any> {
  const { logger, archiveAppId } = d;

  /** 列举归档中出现过的会话（供会话选择器使用）。 */
  const archiveChats = async (payload: { appId?: unknown; limit?: unknown }) => {
    const appId = archiveAppId(payload);
    const limit = typeof payload.limit === "number" && Number.isSafeInteger(payload.limit) ? payload.limit : undefined;
    const result = await listArchiveChats({ bot: appId, limit });
    return { ok: true, data: { appId, ...result } };
  };

  /** 运营总览的归档统计：分类占比、会话来源、月份分布与活跃会话。 */
  const archiveStatsRpc = async (payload: { appId?: unknown }) => {
    const appId = archiveAppId(payload);
    return { ok: true, data: { appId, ...(await archiveStats(appId)) } };
  };

  /** 读取单个会话的归档记录（归档弹窗右栏；支持月份过滤、分页、倒序）。 */
  const archiveChat = async (payload: { appId?: unknown; chat?: unknown; month?: unknown; limit?: unknown; offset?: unknown; order?: unknown }) => {
    const appId = archiveAppId(payload);
    const chat = typeof payload.chat === "string" ? payload.chat : "";
    const month = typeof payload.month === "string" ? payload.month : "";
    const limit = typeof payload.limit === "number" && Number.isSafeInteger(payload.limit) ? payload.limit : undefined;
    const offset = typeof payload.offset === "number" && Number.isSafeInteger(payload.offset) ? payload.offset : undefined;
    const order = payload.order === "asc" ? "asc" : "desc";
    const result = await readArchiveChat({ bot: appId, chat, month, limit, offset, order });
    return { ok: true, data: { appId, chat, month, ...result } };
  };

  /** 删除单个会话的归档记录（按月份文件，其余会话保留）。 */
  const archiveRemoveChat = async (payload: { appId?: unknown; chat?: unknown; month?: unknown }) => {
    const appId = archiveAppId(payload);
    const chat = typeof payload.chat === "string" ? payload.chat : "";
    const month = typeof payload.month === "string" && /^\d{4}-\d{2}$/.test(payload.month) ? payload.month : "";
    const result = await removeArchiveChat({ bot: appId, chat, month });
    logger.info(`[dsh-qqbot] 已删除归档会话 ${chat}${month ? ` 的 ${month}` : ""} 中机器人 ${appId} 的 ${result.removed} 条记录${result.filesDeleted.length ? `（整删 ${result.filesDeleted.length} 个月份文件）` : ""}`);
    const list = await listArchiveChats({ bot: appId });
    // 与 archive.chats 保持同一结构：data.chats 必须是数组（此前把整个 list 对象塞进 chats，
    // 客户端 Array.isArray 判定失败，删除后列表与右栏状态无法刷新）。
    return { ok: true, data: { appId, chat, month, ...result, ...list } };
  };

  /**
   * 读取归档媒体（前端渲染缩略图用）。
   *
   * 媒体已落地在 ~/.dsh/qqbot/archive/<images|videos|files>/ 下，这里按
   * 类别 + 文件名取回 base64。
   * 走 RPC 通道（而非新增裸 HTTP 端点）是为了复用已有的浏览器鉴权栅栏，
   * 归档里的聊天内容不应绕过会话认证被任意读取。
   */
  const archiveMedia = async (payload: { kind?: unknown; file?: unknown }) => {
    const kindRaw = typeof payload.kind === "string" ? payload.kind : "image";
    const kind: ArchiveMediaKind = kindRaw === "video" || kindRaw === "file" ? kindRaw : "image";
    const file = typeof payload.file === "string" ? payload.file.trim() : "";
    if (!file) return { ok: false, error: "file 不能为空" };
    const media = await readArchivedMedia(kind, file);
    if (!media) return { ok: false, error: "媒体不存在或已被清理" };
    return { ok: true, data: { kind, file, ...media } };
  };

  return {
    "archive.chats": (p: any) => archiveChats(p),
    "archive.stats": (p: any) => archiveStatsRpc(p),
    "archive.chat": (p: any) => archiveChat(p),
    "archive.removeChat": (p: any) => archiveRemoveChat(p),
    "archive.media": (p: any) => archiveMedia(p),
  };
}
