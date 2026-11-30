/**
 * 共享运行状态与辅助操作（去重、群全量消息缓冲、被动回复记录绑定）。
 */
import type { BotState, GroupBufferEntry, PassiveReplyRecord, ReplyTarget, TurnSendState } from "../../shared/types.js";
import { type ReplyLocale } from "../../shared/reply-i18n.js";
export declare function createBotState(): BotState;
export declare function markIncoming(state: BotState, group: string, sender: string, content: string, now?: number): boolean;
/** 事件去重：首次出现返回 true；超容量时淘汰最旧的一半。 */
export declare function markSeen(state: BotState, eventId: string): boolean;
/** 记录机器人自己发出的消息 id（每聊天环形缓冲），供表情撤回 / /撤回 命令使用。 */
export declare function rememberSent(state: BotState, chatKey: string, messageId: string): void;
/** 判断某条消息 id 是否为本机器人在该聊天发出的。 */
export declare function isOwnSent(state: BotState, chatKey: string, messageId: string): boolean;
/** 取本机器人在该聊天最近发出的消息 id（last=1 最近一条）。 */
export declare function lastSent(state: BotState, chatKey: string, back?: number): string | null;
/** 追加一条群全量消息到环形缓冲。 */
export declare function addGroupMessage(state: BotState, groupOpenid: string, entry: GroupBufferEntry, max: number): void;
/**
 * 取某个群的最近 count 条群消息（旧 → 新）。
 *
 * maxChars > 0 时对上下文总量做字符预算：按「新 → 旧」累加，超出预算就丢弃更早的
 * 消息，单条过长则截取尾部（更接近当前话题）并标注省略。这样「条数越多越耗 token」
 * 是有界的——有人刷一大段或贴长日志时不会把整个 prompt 撑爆。
 */
export declare function recentGroupMessages(state: BotState, groupOpenid: string, count: number, maxChars?: number): GroupBufferEntry[];
/**
 * 记录入队：同一会话按入站顺序排队，turn/end 时按序出队，保证每条回复
 * 用回「触发它的那条消息」的引用门控字段（@ 消息不被后到消息覆盖）。
 */
export declare function enqueueRecord(state: BotState, sessionId: string, record: PassiveReplyRecord): void;
/** 记录出队：取最早入队、尚未回复的记录；队列空返回 null。 */
export declare function dequeueRecord(state: BotState, sessionId: string): PassiveReplyRecord | null;
/** 清空某会话的待回复记录队列（/new 解绑等场景）。 */
export declare function clearRecordQueue(state: BotState, sessionId: string): void;
/**
 * 由会话 id 反查它对应的 QQ 聊天（群 / 单聊）。
 * 优先用仍在的被动回复记录；记录已被消费（如 /new 之后）时用 chatSession 反查聊天键。
 * 供「交互提问转 QQ」「交付文件自动发送」这类**不是回复泵主路径**的场景定位目标聊天。
 */
export declare function resolveChatTarget(state: BotState, sessionId: string): ReplyTarget | null;
/** 读取（不出队）最早入队、尚未回复的记录；队列空时回退到该会话最近一条。 */
export declare function peekRecord(state: BotState, sessionId: string): PassiveReplyRecord | null;
/**
 * 按对象身份把一条记录从队列里移除（返回是否移除成功）。
 * 「边生成边发」已用掉这条记录，turn/end 需复用同一条：按身份移除可保证
 * recordQueue 仍与 turn 顺序一一对应，不会误出队别条消息的记录。
 */
export declare function removeRecord(state: BotState, sessionId: string, record: PassiveReplyRecord): boolean;
/** 绑定 deliveryId 与会话：此后该会话的助手回复发回 QQ。 */
export declare function bindSession(state: BotState, deliveryId: string, sessionId: string): PassiveReplyRecord | null;
/** 记录一条助手文本到 (sessionId, turn)；返回是否为该 turn 的首个分片。 */
export declare function appendAssistantText(state: BotState, sessionId: string, turn: number, text: string): boolean;
/** 取并清理某会话某 turn 的文本；若无文本返回 null。 */
export declare function takeTurnText(state: BotState, sessionId: string, turn: number): string | null;
/** 读取（不清理）某会话某 turn 已收集的文本；无则 null。 */
export declare function peekTurnText(state: BotState, sessionId: string, turn: number): string | null;
/** 覆盖写回某会话某 turn 的文本（提前发送后回写剩余内容）；空则清理该 turn。 */
export declare function setTurnText(state: BotState, sessionId: string, turn: number, text: string): void;
/**
 * 取/建本 turn 的发送状态；first=true 表示这是本 turn 的第一次发送
 * （引用卡片只挂第一条，后续分段不重复挂引用）。
 */
export declare function beginTurnSend(state: BotState, sessionId: string, turn: number, record: PassiveReplyRecord): {
    record: PassiveReplyRecord;
    first: boolean;
};
/** 取并清理本 turn 的发送状态（turn/end 消费）；无则 null。 */
export declare function takeTurnSend(state: BotState, sessionId: string, turn: number): TurnSendState | null;
/**
 * 取「可以立刻发出去」的前缀（「边生成边发」的关键）。
 *
 * 在 maxChars 预算内取**最靠后的安全边界**（段落 → 换行 → 句末标点 → 空格）作为切点，
 * 返回 head 与剩余 rest；累计字数不足 minChars、或找不到安全切点时返回 null
 * （回退到 turn/end 走既有的整条分片发送）。
 *
 * 与 chunkReply 的 findCut 刻意不同：findCut 的阈值按 budget 的百分比取（为的是「尽量贴满
 * 一片」），用在提前发送上会导致「350 字的段落边界落在 1000 字预算的 40% 以下」而被判为
 * 无边界 → 永远发不出去。这里改判：只要边界不早于 minChars 就接受，取最靠后的那个。
 *
 * 两道安全约束（每个候选切点都独立校验，不满足则退到更早的候选）：
 *  - head 不能停在未闭合的代码块里（否则单条消息里是残缺的 ``` 块）；
 *  - 不能把 URL 劈成两半（切点后紧跟非空白，说明 URL 还在继续）。
 * 另外不加「还有约 N 字未发送」的截断提示——剩余内容稍后会继续发，不是被丢弃。
 */
export declare function takeFlushablePrefix(text: string, { minChars, maxChars }: {
    minChars: number;
    maxChars: number;
}): {
    head: string;
    rest: string;
} | null;
/**
 * 把长回复切成不超过 maxChars 的多片。
 *
 * 旧实现只有「段落 / 换行 / 硬切」三级，且会在超片数时把截断提示直接拼在最后一片
 * 尾部（可能超出 maxChars 被平台再截一次）。新版：
 *  - 四级边界 + URL 保护 + 代码块跨片自动补 fence，Markdown 不会被切坏；
 *  - 任意片（含补齐的 fence 与截断提示）严格不超过 maxChars；
 *  - 剩余内容给出「还有约 N 字未发送」的明确提示，并按回复语言国际化。
 */
export declare function chunkReply(text: string, maxChars: number, maxChunks: number, locale?: ReplyLocale): string[];
/** 会话 id 的防御式读取（Session.id 为主，header.id 兜底）。 */
export declare function sessionIdOf(session: unknown): string;
/** 从 UserMessage 里读 webhook 来源的 deliveryId；非 webhook 来源返回 null。 */
export declare function webhookDeliveryIdOf(data: unknown): string | null;
/** 从 AssistantMessage 的内容块里提取纯文本。 */
export declare function assistantTextOf(data: unknown): string;
