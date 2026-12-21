/**
 * 记忆管理：列举有长期记忆的会话 / 读取条目 / 新增 / 编辑 / 删除单条 / 清空 /
 * 会话备注名（QQ 私聊无自动昵称来源，由用户手动备注）。
 *
 * 记忆是每聊天独立的 Markdown 文件（~/.dsh/qqbot/memory/），这里做展示与用户
 * 显式触发的增删改；所有写操作经 ChatMemoryStore，保证缓存与磁盘一致。
 */
import type { AdminDeps } from "../deps.js";

export function createMemoryHandlers(d: AdminDeps): Record<string, (payload: any) => any> {
  const { logger } = d;

  /** 列举所有有记忆的会话（含条数）。 */
  const chats = async () => {
    if (!d.memory) return { ok: true, data: { chats: [] } };
    return { ok: true, data: { chats: await d.memory.listChats() } };
  };

  /** 读取某会话的记忆条目。 */
  const list = async (payload: { chatKey?: unknown }) => {
    const chatKey = typeof payload.chatKey === "string" ? payload.chatKey.trim() : "";
    if (!chatKey) return { ok: false, error: "缺少 chatKey" };
    if (!d.memory) return { ok: true, data: { chatKey, entries: [] } };
    const entries = await d.memory.load(chatKey);
    return { ok: true, data: { chatKey, entries } };
  };

  /** 新增一条记忆（文本经 store 净化、去重、截断上限）。 */
  const add = async (payload: { chatKey?: unknown; text?: unknown }) => {
    const chatKey = typeof payload.chatKey === "string" ? payload.chatKey.trim() : "";
    const text = typeof payload.text === "string" ? payload.text : "";
    if (!chatKey) return { ok: false, error: "缺少 chatKey" };
    if (!d.memory) return { ok: false, error: "记忆存储不可用" };
    const ok = await d.memory.add(chatKey, text);
    if (!ok) return { ok: false, error: "记忆内容为空" };
    logger.info(`[dsh-qqbot] 新增记忆：${chatKey}`);
    return { ok: true, data: { chatKey, entries: await d.memory.load(chatKey) } };
  };

  /** 编辑某会话的一条记忆（按索引替换，文本净化）。 */
  const update = async (payload: { chatKey?: unknown; index?: unknown; text?: unknown }) => {
    const chatKey = typeof payload.chatKey === "string" ? payload.chatKey.trim() : "";
    const index = typeof payload.index === "number" ? payload.index : -1;
    const text = typeof payload.text === "string" ? payload.text : "";
    if (!chatKey || index < 0) return { ok: false, error: "缺少 chatKey 或 index" };
    if (!d.memory) return { ok: false, error: "记忆存储不可用" };
    const ok = await d.memory.updateEntry(chatKey, index, text);
    if (!ok) return { ok: false, error: "索引无效或记忆内容为空" };
    logger.info(`[dsh-qqbot] 编辑记忆：${chatKey} 第 ${index + 1} 条`);
    return { ok: true, data: { chatKey, index, entries: await d.memory.load(chatKey) } };
  };

  /** 删除某会话的一条记忆。 */
  const remove = async (payload: { chatKey?: unknown; index?: unknown }) => {
    const chatKey = typeof payload.chatKey === "string" ? payload.chatKey.trim() : "";
    const index = typeof payload.index === "number" ? payload.index : -1;
    if (!chatKey || index < 0) return { ok: false, error: "缺少 chatKey 或 index" };
    if (!d.memory) return { ok: false, error: "记忆存储不可用" };
    const ok = await d.memory.removeEntry(chatKey, index);
    if (ok) logger.info(`[dsh-qqbot] 已删除记忆：${chatKey} 第 ${index + 1} 条`);
    return { ok, data: { chatKey, index, entries: await d.memory.load(chatKey) } };
  };

  /** 清空某会话的全部记忆。 */
  const clear = async (payload: { chatKey?: unknown }) => {
    const chatKey = typeof payload.chatKey === "string" ? payload.chatKey.trim() : "";
    if (!chatKey) return { ok: false, error: "缺少 chatKey" };
    if (!d.memory) return { ok: false, error: "记忆存储不可用" };
    const removed = await d.memory.clear(chatKey);
    logger.info(`[dsh-qqbot] 已清空记忆：${chatKey}（${removed} 条）`);
    return { ok: true, data: { chatKey, removed } };
  };

  /** 读取全部会话备注名。 */
  const names = async () => {
    if (!d.memory) return { ok: true, data: { names: {} } };
    return { ok: true, data: { names: await d.memory.listChatNames() } };
  };

  /** 设置 / 清除某会话备注名（name 为空串即清除）。 */
  const setName = async (payload: { chatKey?: unknown; name?: unknown }) => {
    const chatKey = typeof payload.chatKey === "string" ? payload.chatKey.trim() : "";
    if (!chatKey) return { ok: false, error: "缺少 chatKey" };
    if (!d.memory) return { ok: false, error: "记忆存储不可用" };
    const next = await d.memory.setChatName(chatKey, payload.name);
    if (!next) return { ok: false, error: "备注名保存失败" };
    logger.info(`[dsh-qqbot] 设置会话备注名：${chatKey} → ${next[chatKey] || "(清除)"}`);
    return { ok: true, data: { chatKey, names: next } };
  };

  return {
    "memory.chats": () => chats(),
    "memory.list": (p) => list(p),
    "memory.add": (p) => add(p),
    "memory.update": (p) => update(p),
    "memory.remove": (p) => remove(p),
    "memory.clear": (p) => clear(p),
    "memory.names": () => names(),
    "memory.setName": (p) => setName(p),
  };
}
