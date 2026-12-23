/**
 * 回复泵：监听 session/event，把助手回复发回「来源机器人」对应的 QQ 聊天。
 *
 * 流程：
 *  1. `user/message`（source.kind === "webhook"）→ 用 deliveryId 找到来源机器人，
 *     在其独立状态里绑定 QQ 回复目标与 DSH 会话（含聊天键复用绑定）；
 *  2. `assistant/message` → 按 (会话, turn) 收集文本；
 *  3. `turn/end` → 按该机器人的配置分片，优先 Markdown、被拒逐片回退纯文本。
 *
 * 单聊（c2c）另有「流式回复」通道：`agent/assistant-stream` 给出模型正在写的文本，
 * 逐帧推给 QQ `stream_messages`，同一条气泡原地变长，turn/end 时补 DONE 帧收尾
 * （见 stream.ts 的平台约束与 finalizeStream 的收尾策略）。
 *
 * 被动回复失败时，按该机器人的配置可选改用主动消息重发（配额极少，默认关闭）。
 *
 * AI 报错：宿主 turn/end 事件 reason.kind === "error"（LlmFailure）时，把报错提示
 * 回复给用户（而非静默）——已有部分文本则附加提示，无文本则只发提示；
 * 同一聊天 60 秒内只提示一次。
 */
import { basename, isAbsolute, join } from "node:path";
import { stat } from "node:fs/promises";
import type { BotRuntime, BotRuntimeManager } from "../bots.js";
import {
  INCREMENTAL_FLUSH_CHARS,
  INCREMENTAL_MIN_BUDGET,
  PASSIVE_REPLY_LIMIT,
  effectiveReplyLimit,
  isGroupAdminRole,
} from "../../shared/passive-reply.js";
import { botRoleInGroup } from "../qq/group-role.js";
import type { Outbox } from "./outbox.js";
import type { QuotaTracker } from "../infra/quota.js";
import type { ChatVisibility } from "../infra/chat-visibility.js";
import { tr } from "../../shared/reply-i18n.js";
import { SILENT_MARKER, isSilentReply, type PassiveReplyRecord } from "../../shared/types.js";
import { configForGroup } from "../../shared/config.js";
import { sanitizeOutgoingText } from "./sanitize.js";
import { isSensitiveFilePath } from "./format.js";
import { synthesizeSpeech } from "./voice.js";
import {
  appendAssistantText,
  assistantTextOf,
  beginTurnSend,
  bindSession,
  chunkReply,
  dequeueRecord,
  peekRecord,
  peekTurnText,
  removeRecord,
  rememberSent,
  resolveChatTarget,
  sessionIdOf,
  setTurnText,
  takeFlushablePrefix,
  takeTurnSend,
  takeTurnText,
  webhookDeliveryIdOf,
} from "./state.js";
import { StreamPump, commonPrefixLength, planStreamTarget } from "./stream.js";
import { streamDiag, streamDiagOnce } from "./stream-diag.js";

export interface ReplyPumpContext {
  /** 多机器人运行时：按来源把回复路由到对应机器人的状态与客户端。 */
  bots: BotRuntimeManager;
  /** 投递出箱：发送失败时把剩余内容入箱重投（可靠性）。 */
  outbox?: Outbox;
  /** 主动消息每日配额（合成事件回复 / 主动兜底消耗）。 */
  quota?: QuotaTracker;
  /**
   * 定时任务被静默（AI 判定本次无需发送）时的回调：
   * 把「跳过原因」写回对应任务条目，设置页可据此解释「为什么这次没发」。
   */
  onScheduleSilent?: (scheduleId: string, reason: string) => void | Promise<void>;
  /** dsh 聊天列表显隐控制（hideInDshChat 开启时生效）。 */
  chatVisibility?: ChatVisibility;
  logger: Pick<Console, "info" | "warn" | "error">;
}

/** AI 报错提示的限流窗口：同一聊天 60 秒内最多提示一次（连续报错不刷屏）。 */
const ERROR_NOTICE_WINDOW_MS = 60_000;

/** 单个交付文件的体积上限；超限只记日志不发送（QQ 富媒体通道限制较严）。 */
const MAX_DELIVERABLE_BYTES = 30 * 1_048_576;
/** 单个 turn 最多自动外发的交付文件数（防刷屏、防媒体配额被一次吃光）。 */
const MAX_DELIVERABLE_FILES = 5;

// ── 单聊流式回复（QQ stream_messages）的相关常量 ────────────────────────────
/** 帧间隔：平台建议 ≥300ms；500ms 兼顾「打字机」观感与 QPS。 */
const STREAM_THROTTLE_MS = 500;
/** 本地合并窗口：token 粒度的 delta 不必每来一个字就算一次净化 + 推帧。 */
const STREAM_PUSH_INTERVAL_MS = 250;
/** 流式回复只能挂在平台认可的复窗口上（入站消息 5 分钟内），超时改走普通发送。 */
const STREAM_PASSIVE_WINDOW_MS = 5 * 60_000;
/** 熔断阈值：连续这么多条流一个帧都没成 → 判定机器人没有流式能力。 */
const STREAM_BREAKER_FAILS = 2;
/** 熔断冷却：期间单聊回复走普通发送，冷却后再试一次。 */
const STREAM_BREAKER_COOLDOWN_MS = 10 * 60_000;
/** 在飞流式会话表的容量上限（异常残留时兜底清理）。 */
const STREAM_REGISTRY_CAP = 32;

/** 一条正在进行的单聊流式回复。 */
interface ActiveStream {
  pump: StreamPump;
  /** 开流时锁定的被动回复记录（= 本 turn 要回的那条消息）。 */
  record: PassiveReplyRecord;
  /** 整条流式消息占用的 msg_seq（所有帧共用）。 */
  seq: number;
  /** 单条正文上限（取自 replyChunkChars），超出部分由 turn/end 续发。 */
  cap: number;
  createdAt: number;
  /** 上次计算/推帧时间（token 粒度合并用）。 */
  lastPushAt: number;
  /**
   * 本流之前、同一会话已经排队的发送（上一条回复的发送链）。
   * 所有流式帧都要等它完成才发：否则上一条回复的收尾帧/续发还没落地，
   * 下一条回复的气泡就先冒出来了——聊天里看起来就是「回复乱序」。
   */
  gate: Promise<void>;
  /** 释放本流占用的会话顺序槽位（收尾/放弃时调用，幂等）。 */
  release: () => void;
}

/** 一条实时 attempt 的累积状态。 */
interface LiveAttempt {
  attemptId: string;
  text: string;
  turn: number;
  /** 最近接受帧的 revision（宿主每帧全局递增）。 */
  revision: number;
  /** 下一帧应有的 index（宿主每个 attempt 从 0 连续递增）。 */
  nextIndex: number;
}

/**
 * 判断一次发送失败是否「平台明确拒绝、确定未创建消息」（可安全降级重发）：
 * 仅 HTTP 4xx（含 429）算数——平台返回了明确拒绝即未落库；
 * 网络异常 / 超时 / 5xx 均视为结果不确定（平台可能已创建消息），
 * 此类失败后重发会造成同一条内容出现两次（手机端重复的头号来源），改走投递出箱。
 */
function certainNotSent(error: unknown): boolean {
  const message = error instanceof Error ? error.message : "";
  const m = /^QQ 发送失败: HTTP (\d{3})/.exec(message);
  if (!m) return false;
  const status = Number(m[1]);
  return status >= 400 && status < 500;
}

/**
 * 从 turn/end 的 reason 里解析 AI 失败消息（LlmFailure.message）。
 * 宿主无独立错误事件：turn 失败时 reason.kind === "error"，
 * error 为结构化失败（provider 报错如 billing error / 超时等）。无失败返回 null。
 */
function failureMessageOf(reason: unknown): string | null {
  const r = reason as { kind?: unknown; error?: { message?: unknown } } | null | undefined;
  if (!r || r.kind !== "error" || !r.error) return null;
  const message = typeof r.error.message === "string" ? r.error.message.trim() : "";
  return message ? message.slice(0, 300) : null;
}

type SessionBus = {
  on(
    event: string,
    listener: (session: unknown, event: { type: string; data?: unknown }) => void,
    options?: { global?: boolean },
  ): unknown;
  off(event: string, listener: (session: unknown, event: { type: string; data?: unknown }) => void): unknown;
};

/** 回复发送依赖，供直连模式与回复泵共用。 */
export interface ReplySendDeps {
  quota?: QuotaTracker;
  outbox?: Outbox;
  logger: Pick<Console, "info" | "warn" | "error">;
  onScheduleSilent?: (scheduleId: string, reason: string) => void | Promise<void>;
  archiveReply?: (bot: BotRuntime, record: PassiveReplyRecord, text: string) => void;
}

/** 创建 QQ 回复发送器：分片、引用、净化、语音、配额、出箱共用。 */
export function createReplySender({ quota, outbox, logger, onScheduleSilent, archiveReply }: ReplySendDeps) {
  return async (
    bot: BotRuntime,
    record: PassiveReplyRecord,
    rawText: string,
    opts: { noQuote?: boolean } = {},
  ) => {
    // 生效配置 = 按群覆盖合并（群聊时群覆盖 > 机器人默认；单聊用机器人配置）。
    const config = record.target.scope === "group"
      ? configForGroup(bot.config, record.target.openid)
      : bot.config;
    // 出站净化：剥离模型输出里的 system-reminder / <think> 等隐藏块（防内部内容泄漏）。
    const text = sanitizeOutgoingText(rawText, { enabled: config.sanitizeReplies });
    if (!text) {
      // 净化后一个字都不剩 = 这条不投递：顺手停掉单聊「正在输入」，
      // 否则状态会一直挂到 TypingKeeper 的兜底时限（5 分钟）才消失。
      bot.typing.stop(record.chatKey);
      return;
    }
    // ── 定时任务静默 ────────────────────────────────────────────────
    // 模型按「本次没有值得发送的内容」只输出了静默标记 → 不投递、不吵群、不占配额。
    // 放在净化之后判定：标记带空白/换行也能识别（isSilentReply 会先剥离标记再判空）。
    // 预扣的主动消息额度在此归还——调度层已为本次触发扣过一次。
    if (record.silentOk && isSilentReply(text)) {
      bot.typing.stop(record.chatKey);
      await quota?.refund(1, bot.appId);
      logger.info(`[dsh-qqbot] 定时任务静默：本次不发送 chat=${record.chatKey}（模型判定无事可报）`);
      void bot.archiver.append({
        kind: "proactive",
        chat: record.chatKey,
        content: SILENT_MARKER,
        note: "schedule:silent",
      });
      if (record.scheduleId && onScheduleSilent) {
        try {
          await onScheduleSilent(record.scheduleId, "AI 判定本次无需发送（静默）");
        } catch (error) {
          logger.warn("[dsh-qqbot] 回写静默原因失败:", error);
        }
      }
      return;
    }
    // 群被动回复上限：默认 5 次；机器人为该群群主/管理员时平台放宽到 50 次（官方 20261117）。
    // 角色查询带 10 分钟缓存，探测失败/无权限回落 "member"（保守 5 次）且不抛错，不影响正常投递。
    const groupRole = record.target.scope === "group"
      ? await botRoleInGroup(bot.client, bot.appId, record.target.openid, logger)
      : null;
    const limit = effectiveReplyLimit(config.maxRepliesPerMessage, record.target.scope, groupRole);
    if (isGroupAdminRole(groupRole) && limit > PASSIVE_REPLY_LIMIT.group) {
      logger.info(
        `[dsh-qqbot] 群被动回复上限按平台新规放宽 chat=${record.chatKey} 角色=${groupRole} 上限=${limit}`,
      );
    }
    // 出站引用组合矩阵（平台主动消息能力收敛后实测定版）：
    //   仅 message_reference（主动通道，不传 msg_id）→ 手机端同一条内容出现两条；
    //   仅 msg_id                                    → 两端都不显示引用（实测「引用没了」）；
    //   msg_id + message_reference 被动同传           → 唯一「有引用且只出现一次」的组合。
    // 门控：仅群聊（单聊一律不引用）+ quoteReply（off=不引用；at=仅群 @；all=群聊全部回复）
    // + 必须有 REFIDX 索引（官方要求 message_reference.message_id 用事件 ext 的 msg_idx，
    //   原始 msg id 平台无法解析）+ 必须有 msg_id（被动凭证，同传必需）。
    // 门控：仅群聊（单聊一律不引用）+ quoteReply（off=不引用；at=仅群 @；all=群聊全部回复）
    // + 必须有 REFIDX 索引（官方要求 message_reference.message_id 用事件 ext 的 msg_idx，
    //   原始 msg id 平台无法解析）→ 索引缺失或未过门控时走普通被动回复。
    // 引用发送仅在被平台明确拒绝（HTTP 4xx，确定未创建消息）时降级为普通被动回复
    // （无卡片），并写入归档；结果不确定的失败（超时/网络/5xx）不重发——重发会造成同一条内容
    // 出现两次（手机端「两条重复内容」的头号来源），直接抛出走投递出箱。
    // 限制：message_reference 与 Markdown 同时携带时，部分场景下平台会剥离 Markdown 改为纯文本
    // （引用卡片仍保留）。这是 QQ 平台约束，无法两全；若需保留 Markdown 排版，请将 quoteReply 设为 off。
    const quoteReply = !opts.noQuote
      && record.target.scope === "group"
      && config.quoteReply !== "off"
      && (config.quoteReply === "all" || record.quoteMention)
      && Boolean(record.selfIdx)
      && Boolean(record.msgId);
    logger.info(
      `[dsh-qqbot][diag-quote] chat=${record.chatKey} mode=${config.quoteReply} ` +
      `quoteMention=${record.quoteMention} selfIdx=${record.selfIdx ? "✓" : "∅"} msgId=${record.msgId ? "✓" : "∅"} → quoteReply=${quoteReply}`,
    );
    // 定时群聊任务勾选 @全体：标记只在首片之前注入，不进 prompt、不参与模型正文。
    // 放在静默判定之后——本次不发送时不需要这个标记。
    const atEveryonePrefix = record.atEveryone === true && record.target.scope === "group"
      ? "<qqbot-at-everyone />"
      : "";
    // 分片上限按「本 turn 剩余预算」给：同一 turn 已经提前发过 N 段时，再按整条上限切
    // 会切出发不出去的片（旧行为只打一条 warn 就静默丢内容）。至少给 1 片，把剩余内容
    // 交给片尾的「还有约 N 字未发送」提示。
    const remainingBudget = Math.max(1, limit - record.nextSeq + 1);
    const chunks = chunkReply(`${atEveryonePrefix}${text}`, config.replyChunkChars, remainingBudget, config.replyLocale);
    if (chunks.length === 0) {
      bot.typing.stop(record.chatKey);
      return;
    }
    // 本条回复即将发出：停掉单聊「正在输入」状态（TTS 成功路径同样受益）。
    bot.typing.stop(record.chatKey);
    // 语音回复（ttsReply + 单聊）：整条回复合成语音气泡发送（WAV 直传）。
    // QQ 平台语音消息仅支持单聊，群聊忽略；合成/发送失败回退文字回复（内容不丢）。
    if (config.ttsReply && record.target.scope === "c2c" && record.nextSeq <= limit
      && config.ttsBaseUrl && config.ttsApiKey) {
      try {
        const audioPath = await synthesizeSpeech(
          text,
          { baseUrl: config.ttsBaseUrl, apiKey: config.ttsApiKey, model: config.ttsModel, voice: config.ttsVoice },
          logger,
        );
        if (audioPath) {
          await bot.client.sendVoice(record.target, { localPath: audioPath }, { msgId: record.msgId || undefined });
          record.nextSeq += 1;
          bot.state.counters.replies += 1;
          logger.info(`[dsh-qqbot] 已发送语音回复 chat=${record.chatKey}（文字转语音）`);
          archiveReply?.(bot, record, text);
          return;
        }
      } catch (error) {
        logger.warn("[dsh-qqbot] 语音回复发送失败，回退文字回复:", error instanceof Error ? error.message : error);
      }
    }
    // 排版：完全由设置开关 markdownReply 决定——开就整条按 Markdown 发，关就整条纯文本。
    // 不再按内容猜：内容里有没有 Markdown 语法不影响通道选择，避免「明明写了语法却没渲染」。
    // 平台拒绝 Markdown 后本 turn 内不再尝试（见循环内）。
    let markdownAllowed = config.markdownReply;
    // 合成事件（定时任务）没有 msg_id → 整条回复走主动消息，消耗每日配额。
    // 但定时任务的额度已由调度层在触发时预扣 1 次，这里**不再逐片扣费**：
    // 否则「一条分 N 片的定时广播」会被记成 1+N 次主动消息（旧行为，明显超扣）。
    const isProactive = !record.msgId;
    const quotaPrepaid = record.scheduled === true;
    let sentAny = false;
    for (const [index, chunk] of chunks.entries()) {
      if (record.nextSeq > limit) {
        logger.warn(`[dsh-qqbot] 消息 ${record.msgId} 被动回复次数已达上限，剩余内容未发送`);
        break;
      }
      if (isProactive && quota && !quotaPrepaid && !(await quota.tryConsume(1, bot.appId))) break;
      const seq = record.nextSeq++;
      const wantMarkdown = markdownAllowed;
      // withQuote=true：被动回复（msg_id + msgSeq）同传引用卡片（message_reference=REFIDX）；
      // false：普通被动回复（msg_id，无卡片）。
      const sendOnce = (withQuote: boolean) =>
        bot.client.sendReply(record.target, chunk, withQuote
          ? { msgId: record.msgId || undefined, msgSeq: seq, markdown: wantMarkdown, quoteMsgId: record.selfIdx, forceVerifyImage: bot.config.forceVerifyImage }
          : { msgId: record.msgId || undefined, msgSeq: seq, markdown: wantMarkdown, forceVerifyImage: bot.config.forceVerifyImage });
      try {
        let channel = quoteReply ? "被动(引用)" : "被动";
        let result: { mode: "markdown" | "text"; id?: string };
        if (quoteReply) {
          try {
            result = await sendOnce(true);
          } catch (quoteError) {
            // 仅「平台明确拒绝」（4xx，确定未创建消息）才降级重发；
            // 结果不确定的失败（网络/超时/5xx）直接抛出，避免重发造成两条重复内容。
            if (!certainNotSent(quoteError)) throw quoteError;
            logger.warn(
              "[dsh-qqbot] 引用卡片被平台拒绝，本片降级为普通被动回复（无卡片）:",
              quoteError instanceof Error ? quoteError.message : quoteError,
            );
            bot.archiver.append({
              kind: "session",
              chat: record.chatKey,
              group: record.target.scope === "group" ? record.target.openid : undefined,
              sender: "",
              content: "",
              note: `引用卡片被平台拒绝（${quoteError instanceof Error ? quoteError.message.slice(0, 120) : String(quoteError)}），本条已降级为普通被动回复（无引用）`,
            });
            channel = "被动(引用降级)";
            result = await sendOnce(false);
          }
        } else {
          result = await sendOnce(false);
        }
        // 平台拒绝 Markdown 后，后续分片直接走纯文本（少一次注定失败的请求）。
        if (wantMarkdown && result.mode === "text") markdownAllowed = false;
        // 诊断日志：与手机端「两条重复内容」表现精确关联（每次实际 API 调用一行）。
        logger.info(
          `[dsh-qqbot] 已发送 chat=${record.chatKey} seq=${seq} 通道=${channel} 格式=${result.mode} `
          + `要MD=${wantMarkdown ? "y" : "n"} 消息id=${result.id ?? "-"}`,
        );
        // 记录自己发出的消息 id（供表情撤回 / /撤回 命令使用）。
        if (result.id) rememberSent(bot.state, record.chatKey, result.id);
        bot.state.counters.replies += 1;
        sentAny = true;
      } catch (error) {
        // 主动兜底同样只在「平台明确拒绝」（确定未发送）时进行：
        // 结果不确定的失败重发会造成重复内容，直接入投递出箱由后台处理。
        if (config.proactiveFallback && record.target.scope === "group" && certainNotSent(error)) {
          try {
            // 定时任务同样已预扣过额度，兜底重发不再叠加计费（与主路径一致）。
            if (quota && !quotaPrepaid && !(await quota.tryConsume(1, bot.appId))) throw new Error("主动消息配额已用尽");
            const fallback = await bot.client.sendReply(record.target, chunk, { markdown: false });
            if (fallback.id) rememberSent(bot.state, record.chatKey, fallback.id);
            bot.state.counters.proactive += 1;
            sentAny = true;
            continue;
          } catch (fallbackError) {
            logger.error("[dsh-qqbot] 主动消息兜底也失败:", fallbackError);
          }
        }
        bot.state.counters.errors += 1;
        // 这两行是「回复发不出去」的现场证据：平台拒绝的具体报错全在这。
        streamDiag(`send-fail chat=${record.chatKey} seq=${seq} 分片=${index + 1}/${chunks.length} 原因=${(error instanceof Error ? error.message : String(error)).slice(0, 300)}`);
        logger.error(`[dsh-qqbot] 回复发送失败（msg_seq=${seq}）:`, error);
        // 可靠性：剩余未发送内容入箱，由后台重投（走主动消息通道）。
        const remaining = chunks.slice(index).join("\n\n");
        if (remaining && outbox) {
          await outbox.push({
            appId: bot.appId,
            scope: record.target.scope,
            openid: record.target.openid,
            content: remaining,
          });
          logger.info(`[dsh-qqbot] 剩余 ${remaining.length} 字已入投递出箱，稍后重投`);
        }
        break;
      }
    }
    if (sentAny) archiveReply?.(bot, record, text);
  };
}

export function installReplyPump(ctx: unknown, { bots, outbox, quota, logger, onScheduleSilent, chatVisibility }: ReplyPumpContext): () => void {
  const bus = ctx as SessionBus;

  /** 在飞的单聊流式回复：`appId:sessionId:turn` → 流。 */
  const activeStreams = new Map<string, ActiveStream>();
  /** 一条实时 attempt 的累积状态。 */
  /**
   * 宿主实时 token 流：`liveAttempts` 记录「本次 attempt 已产出的文本」。
   *
   * ⚠️ turn 只在 `start` 帧里带：`chunk` 帧的载荷是
   * `{ type:'chunk', attemptId, revision, index, time, chunk }`——**没有 turn**。
   * 早先按 `Number(frame.turn)` 取，chunk 帧上是 NaN，`isSafeInteger` 一判就 return，
   * 于是「文本明明到了、会话也认出来了，却从头到尾没推过一帧」。
   * 现在把 turn 从 start 帧记进 attempt，chunk 帧沿用。
   */
  const liveAttempts = new Map<string, LiveAttempt>();
  /** 每个会话最近接受过的帧 revision：用于丢弃迟到/重复帧，保证实时正文顺序。 */
  const liveRevisions = new Map<string, number>();
  /**
   * 已收尾的 turn：`appId:sessionId:turn` → 时间。
   * 防止 turn/end 之后仍残留的实时帧把「下一条消息」的流式气泡提前开出来。
   */
  const finishedTurns = new Map<string, number>();
  /** 流式熔断表：appId → 连续失败次数 / 冷却截止时间。 */
  const streamFailures = new Map<string, { fails: number; until: number }>();
  const streamKeyOf = (appId: string, sessionId: string, turn: number): string => `${appId}:${sessionId}:${turn}`;
  const liveKeyOf = (appId: string, sessionId: string): string => `${appId}:${sessionId}`;
  const streamBlocked = (appId: string): boolean => (streamFailures.get(appId)?.until ?? 0) > Date.now();
  const resetStreamFailures = (appId: string): void => {
    streamFailures.delete(appId);
  };
  /**
   * 记一次流式失败；连续失败到阈值就熔断一段时间。
   * 平台对「没有流式能力的机器人」是直接拒接口的，不熔断会在每条私聊回复上都白试一次。
   */
  const noteStreamFailure = (appId: string): void => {
    const now = Date.now();
    const prev = streamFailures.get(appId);
    const fails = (prev?.fails ?? 0) + 1;
    if (fails >= STREAM_BREAKER_FAILS) {
      streamFailures.set(appId, { fails: 0, until: now + STREAM_BREAKER_COOLDOWN_MS });
      logger.warn(
        `[dsh-qqbot] 单聊流式连续失败 ${fails} 次，暂停 ${Math.round(STREAM_BREAKER_COOLDOWN_MS / 60_000)} 分钟：`
        + "期间单聊回复走普通发送（确认开放平台已给该机器人开通流式消息能力）",
      );
      return;
    }
    streamFailures.set(appId, { fails, until: prev?.until ?? 0 });
  };

  const sendQq = createReplySender({ quota, outbox, logger, onScheduleSilent });
  const send = (
    bot: BotRuntime,
    sessionId: string,
    rawText: string,
    recordOverride?: PassiveReplyRecord,
    opts: { noQuote?: boolean } = {},
  ) => {
    const record = recordOverride ?? bot.state.recordBySession.get(sessionId);
    return record ? sendQq(bot, record, rawText, opts) : Promise.resolve();
  };

  /**
   * 每会话一条发送链：同一聊天的多次发送串行化。
   * 「边生成边发」下同一 turn 会有多段发送，串行才能保证：
   *  - msg_seq 不重复（平台对「相同 msg_id + msg_seq」的直接判失败）；
   *  - 群里显示顺序与生成顺序一致。
   * 链在后台运行（不 await），agent 继续执行后续步骤，用户不必等整个 turn 结束。
   */
  const sendChains = new Map<string, Promise<void>>();
  /** 看门狗：任何单次发送超时后强制放行后续队列，避免一次挂起卡死整个会话。 */
  const withWatchdog = (work: Promise<void>, ms: number, label: string): Promise<void> =>
    new Promise<void>((resolve) => {
      const timer = setTimeout(() => {
        logger.error(`[dsh-qqbot] ${label}（${Math.round(ms / 1000)}s），看门狗释放发送链`);
        resolve();
      }, ms);
      timer.unref?.();
      work.then(
        () => { clearTimeout(timer); resolve(); },
        (error) => { clearTimeout(timer); resolve(); void error; },
      );
    });
  const enqueueSend = (
    bot: BotRuntime,
    sessionId: string,
    text: string,
    recordOverride?: PassiveReplyRecord,
    opts: { noQuote?: boolean } = {},
  ): void => {
    const previous = sendChains.get(sessionId) ?? Promise.resolve();
    const next = previous
      .then(() => withWatchdog(send(bot, sessionId, text, recordOverride, opts), 90_000, `回复发送超时 chat=${sessionId}`))
      .catch((error) => {
        logger.error("[dsh-qqbot] 回复发送失败（发送链）:", error);
      })
      .finally(() => {
        if (sendChains.get(sessionId) === next) sendChains.delete(sessionId);
      });
    sendChains.set(sessionId, next);
  };

  /**
   * 为一条流式回复在会话发送链上「占位」：返回它前面的发送链（gate）与释放函数。
   *
   * 占位后，同一会话里后到的普通发送（enqueueSend）和后开的流（新 gate）都会排在
   * 本流之后，直到 release 才继续——从而保证「上一条回复彻底发完（含 DONE 帧、
   * 超长续发、失败兜底）之后，下一条回复才出现在聊天里」。
   * 释放必须幂等且一定发生（收尾 finally / 超时清扫 / 卸载），否则会话链会卡死。
   */
  const reserveSessionSlot = (sessionId: string): { gate: Promise<void>; release: () => void } => {
    const gate = sendChains.get(sessionId) ?? Promise.resolve();
    let release!: () => void;
    const done = new Promise<void>((resolve) => {
      release = resolve;
    });
    const slot: Promise<void> = gate
      .then(() => done, () => done)
      .finally(() => {
        if (sendChains.get(sessionId) === slot) sendChains.delete(sessionId);
      });
    sendChains.set(sessionId, slot);
    let released = false;
    const doRelease = release;
    const watchdog = setTimeout(() => {
      if (released) return;
      logger.error(`[dsh-qqbot] 流式回复槽位超时未释放，看门狗强制释放 session=${sessionId}`);
      doRelease();
    }, 120_000);
    watchdog.unref?.();
    return {
      gate,
      release: () => {
        if (released) return;
        released = true;
        clearTimeout(watchdog);
        doRelease();
      },
    };
  };

  /**
   * 「边生成边发」：本 turn 的助手文本攒够阈值，就先把成篇的一段发出去。
   *
   * 只在「群聊 + 有被动凭证 + 非静默定时任务 + 有效上限 ≥ INCREMENTAL_MIN_BUDGET」时启用：
   *  - 官方明确「群消息不支持流式参数」，所以每段就是一条独立的被动回复，各占 1 次回复次数；
   *  - 预算不足（非管理员群只有 5 次）时整条回退到 turn/end 一次性分片发送；
   *  - record.silentOk（定时任务）必须攒到最后，否则「本次无需发送」的静默标记会被提前发出去；
   *  - 切点必须落在自然边界且不在未闭合的代码块里（见 takeFlushablePrefix）。
   */
  const flushEarly = async (bot: BotRuntime, sessionId: string, turn: number): Promise<void> => {
    const record = peekRecord(bot.state, sessionId);
    if (!record || !record.msgId || record.silentOk) return;
    if (record.target.scope !== "group") return;
    const config = configForGroup(bot.config, record.target.openid);
    const role = await botRoleInGroup(bot.client, bot.appId, record.target.openid, logger);
    const limit = effectiveReplyLimit(config.maxRepliesPerMessage, record.target.scope, role);
    if (limit < INCREMENTAL_MIN_BUDGET || record.nextSeq > limit) return;
    const pending = peekTurnText(bot.state, sessionId, turn);
    if (!pending) return;
    const split = takeFlushablePrefix(pending, {
      minChars: INCREMENTAL_FLUSH_CHARS,
      maxChars: config.replyChunkChars,
    });
    if (!split) return;
    // 先同步回写剩余内容再排入发送链：下一条 assistant/message 不会重复读到已发文本。
    setTurnText(bot.state, sessionId, turn, split.rest);
    const { record: bound, first } = beginTurnSend(bot.state, sessionId, turn, record);
    void bot.archiver.append({
      kind: "reply",
      chat: `${record.target.scope}:${record.target.openid}`,
      content: split.head.slice(0, 2000),
      sessionId,
    });
    logger.info(
      `[dsh-qqbot] 边生成边发 chat=${record.chatKey} turn=${turn} `
      + `本段=${split.head.length}字 剩余=${split.rest.length}字 序号=${bound.nextSeq}/${limit}`,
    );
    enqueueSend(bot, sessionId, split.head, bound, { noQuote: !first });
  };

  /** 清理异常残留的流（turn/end 没到的极端情况），避免在飞表无限增长。 */
  const sweepStreams = (): void => {
    const cutoff = Date.now() - 10 * 60_000;
    for (const [key, entry] of activeStreams) {
      if (entry.createdAt >= cutoff) continue;
      entry.pump.cancel();
      // 必须释放顺序槽位，否则该会话后续回复会一直等这条已废弃的流。
      entry.release();
      activeStreams.delete(key);
    }
  };

  /** 会话已解绑（/new 等）时丢弃它的在飞流并释放顺序槽位，避免后续发送被卡住。 */
  const abandonSessionStreams = (appId: string, sessionId: string): void => {
    const prefix = `${appId}:${sessionId}:`;
    for (const [key, entry] of activeStreams) {
      if (!key.startsWith(prefix)) continue;
      entry.pump.cancel();
      entry.release();
      activeStreams.delete(key);
    }
  };

  /**
   * 单聊流式：把「模型正在写的文本」推进同一条 QQ 消息（气泡原地变长）。
   *
   * 门控（任一不满足都整条回退到 turn/end 的一次性分片发送）：
   *  单聊 + 有被动凭证 msg_id + 非静默定时任务 + 配置 streamReply + 未熔断
   *  + 被动回复预算未耗尽 + 入站消息在 5 分钟内 + 未开 ttsReply（语音优先，
   *    两种气泡会打架）。
   *
   * 关键取舍：只有「接受流式」的文本才推帧——正文超过单条上限就先冻住，
   * 余下部分由 turn/end 用普通分片续发，绝不把一条消息撑爆。
   */
  const pushLive = (bot: BotRuntime, sessionId: string, turn: number): void => {
    const config = bot.config; // 单聊没有群覆盖，直接用机器人配置。
    const gateKey = `${bot.appId}:${sessionId}:${turn}`;
    if (!config.streamReply) { streamDiagOnce(`${gateKey}:cfg`, `skip 配置 streamReply=false app=${bot.appId}`); return; }
    const key = streamKeyOf(bot.appId, sessionId, turn);
    if (finishedTurns.has(key)) { streamDiagOnce(`${gateKey}:finished`, "skip 该 turn 已收尾"); return; }
    let active = activeStreams.get(key);
    if (!active) {
      if (streamBlocked(bot.appId)) { streamDiagOnce(`${gateKey}:breaker`, `skip 熔断中 app=${bot.appId}`); return; }
      const record = peekRecord(bot.state, sessionId);
      if (!record) { streamDiagOnce(`${gateKey}:noRecord`, `skip 无被动回复记录 sid=${sessionId}`); return; }
      if (record.target.scope !== "c2c") { streamDiagOnce(`${gateKey}:scope`, `skip 非单聊 scope=${record.target.scope}`); return; }
      if (!record.msgId) { streamDiagOnce(`${gateKey}:noMsg`, "skip 无被动凭证 msgId"); return; }
      if (record.silentOk) { streamDiagOnce(`${gateKey}:silent`, "skip 静默任务"); return; }
      if (config.ttsReply) { streamDiagOnce(`${gateKey}:tts`, "skip 开了语音回复 ttsReply"); return; }
      // 平台只认可「5 分钟内入站消息」上的流式回复；超出就老实走普通被动回复。
      const ageMs = Date.now() - record.receivedAt;
      if (ageMs > STREAM_PASSIVE_WINDOW_MS) { streamDiagOnce(`${gateKey}:window`, `skip 入站超过 5 分钟 age=${Math.round(ageMs / 1000)}s`); return; }
      const limit = effectiveReplyLimit(config.maxRepliesPerMessage, "c2c", null);
      if (record.nextSeq > limit) { streamDiagOnce(`${gateKey}:seq`, `skip 被动回复序号用尽 ${record.nextSeq}/${limit}`); return; }
      const seq = record.nextSeq;
      // 开流即占住这个被动回复序号：首帧一旦发出去（哪怕响应丢了、结果不确定），
      // 平台就已经占用了 msg_id+msg_seq；等到首帧成功才扣号会让兜底普通消息复用同一
      // msg_seq，被平台判「消息被去重」（40054005）。
      record.nextSeq = Math.max(record.nextSeq, seq + 1);
      // 在会话发送链上占位：本流的所有帧、收尾与续发都排在上一条回复之后，
      // 下一条回复的普通发送/新流也会等本流彻底收尾，聊天里不会出现回复乱序。
      const { gate, release } = reserveSessionSlot(sessionId);
      // 单条正文上限沿用 replyChunkChars（默认 1000），给平台 4000 字符硬上限留余量。
      const cap = Math.max(200, Math.min(4000, config.replyChunkChars));
      const target = record.target;
      const contentType = config.markdownReply ? "markdown" : "text";
      let streamMsgId: string | undefined;
      const pump: StreamPump = new StreamPump({
        throttleMs: STREAM_THROTTLE_MS,
        logger,
        onFirstFrame: (messageId) => {
          const current = activeStreams.get(key);
          if (!current) return;
          bot.typing.stop(current.record.chatKey);
          if (messageId) rememberSent(bot.state, current.record.chatKey, messageId);
          streamDiag(`first-frame ok chat=${current.record.chatKey} turn=${turn} seq=${seq}/${limit} 格式=${contentType} 流式id=${messageId ?? "-"}`);
          logger.info(
            `[dsh-qqbot] 单聊流式回复开始 chat=${current.record.chatKey} turn=${turn} `
            + `seq=${seq}/${limit} 格式=${contentType}`,
          );
        },
        send: async (frame) => {
          // 等上一条回复的发送链彻底完成再发第一帧（后续帧该 promise 已 resolved）。
          await gate;
          const id = await bot.client.sendStreamMessage(target, {
            content: frame.content,
            state: frame.state,
            seq,
            index: frame.index,
            msgId: record.msgId,
            streamMsgId,
            contentType,
          });
          if (id && !streamMsgId) streamMsgId = id;
          return id;
        },
      });
      active = { pump, record, seq, cap, createdAt: Date.now(), lastPushAt: 0, gate, release };
      activeStreams.set(key, active);
      if (activeStreams.size > STREAM_REGISTRY_CAP) sweepStreams();
    }
    // token 粒度合并：每来一个字都做净化 + 前缀比较是浪费，250ms 算一次足够。
    const now = Date.now();
    if (now - active.lastPushAt < STREAM_PUSH_INTERVAL_MS) return;
    active.lastPushAt = now;
    const base = peekTurnText(bot.state, sessionId, turn) ?? "";
    const live = liveAttempts.get(liveKeyOf(bot.appId, sessionId));
    // 只拼接「属于本 turn」的实时文本：跨 turn 的残留会把别的回复拼进来，造成正文错位。
    const liveText = live && live.turn === turn && live.text ? live.text : "";
    const raw = liveText ? (base ? `${base}\n${liveText}` : liveText) : base;
    if (!raw.trim()) { streamDiagOnce(`${gateKey}:empty`, "skip 正文还是空的（还没有 text-delta）"); return; }
    const text = sanitizeOutgoingText(raw, { enabled: config.sanitizeReplies });
    // 超单条上限先冻住：继续推会被平台拒，剩余内容由 turn/end 续发。
    if (!text || text.length > active.cap) {
      streamDiagOnce(`${gateKey}:cap`, `skip 净化后=${text.length}字 上限=${active.cap}字 原文=${raw.length}字`);
      return;
    }
    active.pump.push(text);
  };

  /**
   * 单聊流式收尾：把本 turn 的完整回复落进同一条流式消息（DONE 帧）。
   *
   * 三条铁律（都来自平台协议，违反就是 40006/40007/40054005）：
   *  1. **已下发内容不可改**：DONE 帧正文必须以上一帧为前缀。所以先在 replyChunkChars
   *     预算内取「能补到的最长正文」，超出部分交给普通分片续发（不丢字）；
   *  2. 整条流式消息只占 1 次被动回复序号（开流时已占住），续发才往后走；
   *  3. 流式失败时按「最长公共前缀」补发剩余内容——已经显示出来的不再重发，
   *     既不会丢字，也尽量不出现重复。
   *
   * 收尾全程占着会话顺序槽位：DONE 帧、超长续发、失败兜底都发完之后才 release，
   * 保证同一会话里下一条回复一定排在本条之后（不会出现回复乱序）。
   */
  const finalizeStream = async (
    bot: BotRuntime,
    sessionId: string,
    record: PassiveReplyRecord,
    active: ActiveStream,
    content: string,
  ): Promise<void> => {
    const { pump, cap } = active;
    try {
      bot.typing.stop(record.chatKey);
      const shown = pump.sent;
      // 正文超单条上限时先算安全切点（别断在代码块 / URL 中间），选点规则见 planStreamTarget。
      // 切点必须是 content 的真实前缀：takeFlushablePrefix 会规范化 \r\n / trim，
      // 万一算出的 head 不是 content 的前缀就退回硬切，否则后续按公共前缀续发会重复一大段。
      let cut: string | undefined;
      if (content.length > cap && shown.length < cap) {
        const split = takeFlushablePrefix(content, { minChars: 1, maxChars: cap });
        cut = split && content.startsWith(split.head) ? split.head : content.slice(0, cap).trimEnd();
      }
      const plan = planStreamTarget(content, shown, cap, cut);
      if (plan.diverged) {
        logger.warn(
          `[dsh-qqbot] 流式正文与已下发内容不一致 chat=${record.chatKey}，`
          + "收尾沿用已下发内容，剩余内容单独补发（平台不允许修改已发内容）",
        );
      }
      const result = await pump.finish(plan.target);
      if (!result.ok) {
        // 熔断只统计「本来有内容、却一帧都没发成」——那才说明机器人可能没有流式能力；
        // 已经显示过内容的流中途失败（限流/网络抖动/引导被平台结束）不应熔断整个功能。
        if (result.sent) resetStreamFailures(bot.appId);
        else if (content) noteStreamFailure(bot.appId);
        streamDiag(`finish fail chat=${record.chatKey} 帧=${pump.frames} 已显示=${result.sent.length}字`);
        logger.warn(
          `[dsh-qqbot] 单聊流式收尾失败 chat=${record.chatKey} 已显示=${result.sent.length}字，改走普通回复`,
        );
        const remain = result.sent ? content.slice(commonPrefixLength(content, result.sent)).trim() : content;
        // 直接 await 发送（不走 enqueueSend）：本流还占着会话顺序槽位，续发必须在本流
        // 释放之前完成，否则下一条回复会插到前面。
        if (remain) await send(bot, sessionId, remain, record, { noQuote: true });
        return;
      }
      resetStreamFailures(bot.appId);
      streamDiag(`finish ok chat=${record.chatKey} 帧=${pump.frames} 已展示=${result.sent.length}字`);
      bot.state.counters.replies += 1;
      if (result.messageId) rememberSent(bot.state, record.chatKey, result.messageId);
      // 最长公共前缀之后的内容：正常情况下就是「超出单条上限的余额」。
      const tail = content.slice(commonPrefixLength(content, result.sent)).trim();
      logger.info(
        `[dsh-qqbot] 单聊流式回复完成 chat=${record.chatKey} 帧=${pump.frames} `
        + `已展示=${result.sent.length}字${tail ? ` 续发=${tail.length}字` : ""}`,
      );
      if (tail) await send(bot, sessionId, tail, record, { noQuote: true });
    } finally {
      // 无论成功、失败还是抛错都要释放会话顺序槽位，否则同一会话后续回复全部卡住。
      active.release();
    }
  };

  /**
   * 宿主实时 token 流（`agent/assistant-stream`，dsh-agent 在每次模型尝试中逐块发布）：
   * 攒出「本次 attempt 已产出的文本」，连同本 turn 已提交的文本一起推给流式气泡。
   *
   * 为什么还要已提交文本：一个 turn 可能有多步（工具调用前后各一段），
   * 已提交部分在 state.turnText 里，正在写的这部分只在实时流里，两者拼起来才是完整回复。
   * attempt 结束（含被放弃的重试）就清掉实时文本——被放弃那次的内容不算数。
   */
  /**
   * 从事件载荷里解出「这条流属于哪个会话」。
   *
   * 宿主 dsh-agent-loop 通过 `agentEvents.emit` 派发，监听器实收 `{ frame, agent }`，
   * 但 **`agent` 上没有 `id`**（Agent 接口只有 session / options / model / inbox / status / ctx），
   * 会话身份只能从 `frame.attemptId` 里取——宿主构造时写的是 `${sessionId}:${attempt}`。
   *
   * 这里不靠猜：把两个候选都交给 `bots.botForSession()` 试，能对上已知会话的那个才算数。
   * （历史教训：早先按 `agent.id` 取，取不到就静默 return，整条流式一帧都不推。）
   */
  const resolveStreamTarget = (agentId: unknown, attemptId: unknown): { bot: BotRuntime; sessionId: string } | undefined => {
    const candidates: string[] = [];
    if (typeof attemptId === "string") {
      const at = attemptId.lastIndexOf(":");
      if (at > 0) candidates.push(attemptId.slice(0, at));
    }
    if (typeof agentId === "string" && agentId) candidates.push(agentId);
    for (const id of candidates) {
      const bot = bots.botForSession(id);
      if (bot) return { bot, sessionId: id };
    }
    return undefined;
  };

  const onAssistantStream = (payload: unknown): void => {
    try {
      const data = payload as
        | {
          agent?: { id?: unknown; session?: { id?: unknown } };
          frame?: {
            type?: unknown;
            turn?: unknown;
            attemptId?: unknown;
            revision?: unknown;
            index?: unknown;
            chunk?: { type?: unknown; text?: unknown; blockType?: unknown };
          };
        }
        | null
        | undefined;
      const frame = data?.frame;
      if (!frame || typeof frame.type !== "string") return;
      const agentSession = data?.agent?.session?.id;
      const resolved = resolveStreamTarget(
        typeof agentSession === "string" ? agentSession : data?.agent?.id,
        frame.attemptId,
      );
      if (!resolved) {
        streamDiagOnce(
          `unresolved:${String(frame.attemptId ?? "")}`,
          `unresolved attemptId=${String(frame.attemptId ?? "-")} agentSession=${String(agentSession ?? "-")}`
          + ` 已知会话=${bots.list().flatMap((b) => [...b.state.recordBySession.keys()]).slice(0, 3).join(",")}`,
        );
        return;
      }
      const { bot, sessionId } = resolved;
      const liveKey = liveKeyOf(bot.appId, sessionId);
      // 帧顺序守卫：宿主给每帧编了全局递增的 revision，迟到/重复的旧帧必须丢弃，
      // 否则旧 attempt 的分片会覆盖/续写到新正文上，气泡里就会看到错序的文字。
      const revision = typeof frame.revision === "number" && Number.isSafeInteger(frame.revision)
        ? frame.revision
        : undefined;
      if (revision !== undefined) {
        // 宿主新生命周期（或重连替换）revision 从 1 重新开始。
        if (frame.type === "start" && revision === 1 && (liveRevisions.get(liveKey) ?? 0) !== 0) {
          liveRevisions.set(liveKey, 0);
          liveAttempts.delete(liveKey);
        }
        const lastRevision = liveRevisions.get(liveKey) ?? 0;
        if (revision <= lastRevision) return;
        if (lastRevision !== 0 && revision !== lastRevision + 1) {
          // 中间缺帧 = 实时流已不连续，继续拼会把不连续的片段错接；放弃本次 attempt 的
          // 实时推送，turn/end 的 DONE 帧仍会用完整正文把气泡补齐。
          liveAttempts.delete(liveKey);
          liveRevisions.set(liveKey, revision);
          streamDiagOnce(
            `revGap:${liveKey}:${revision}`,
            `skip 实时帧 revision 不连续 last=${lastRevision} rev=${revision} attempt=${String(frame.attemptId)}`,
          );
          return;
        }
        liveRevisions.set(liveKey, revision);
      }
      if (frame.type === "start") {
        const started = Number(frame.turn);
        streamDiag(`start sid=${sessionId} turn=${String(frame.turn)} attempt=${String(frame.attemptId)}`);
        liveAttempts.set(liveKey, {
          attemptId: String(frame.attemptId ?? ""),
          text: "",
          turn: Number.isSafeInteger(started) ? started : 0,
          revision: revision ?? 0,
          nextIndex: 0,
        });
        return;
      }
      if (frame.type === "end") {
        // 只清掉「被结束的那个 attempt」：旧 attempt 迟到的 end 不能把新 attempt 的缓冲清掉。
        const prev = liveAttempts.get(liveKey);
        if (prev && prev.attemptId === String(frame.attemptId ?? "")) liveAttempts.delete(liveKey);
        return;
      }
      if (frame.type !== "chunk") return;
      const chunk = frame.chunk;
      // 分片类型只记一次/attempt：确认适配器真的在发 text-delta（否则流式永远拿不到正文）。
      streamDiagOnce(
        `chunkKind:${String(frame.attemptId)}:${String(chunk?.type)}`,
        `chunk 类型=${String(chunk?.type)} attempt=${String(frame.attemptId)} 字数=${typeof chunk?.text === "string" ? chunk.text.length : 0}`,
      );
      const attemptId = String(frame.attemptId ?? "");
      const prev = liveAttempts.get(liveKey);
      // 没有匹配的 start 帧（或已被新 attempt 顶替）的分片一律不接：宁可等 turn/end
      // 用完整正文收尾，也不把来历不明的片段拼进当前气泡。
      if (!prev || prev.attemptId !== attemptId) {
        streamDiagOnce(
          `orphanChunk:${attemptId}`,
          `skip 收到无主分片（未收到对应 start）attempt=${attemptId}`,
        );
        return;
      }
      // index 对「每一个 chunk 帧」都必须连续（block-start / usage / finish 也占号），
      // 只在 text-delta 上校验/推进会把后面的正文整段丢掉。
      if (typeof frame.index === "number" && frame.index !== prev.nextIndex) {
        streamDiagOnce(
          `indexGap:${attemptId}:${String(frame.index)}`,
          `skip 分片 index 不连续 期望=${prev.nextIndex} 实际=${String(frame.index)} attempt=${attemptId}`,
        );
        // 流已经不连续：放弃本 attempt 的实时推送，等 turn/end 的 DONE 帧用完整正文补全。
        liveAttempts.delete(liveKey);
        return;
      }
      // chunk 帧不带 turn，沿用该 attempt 在 start 帧记下的 turn（见 liveAttempts 的注释）。
      const frameTurn = Number(frame.turn);
      const turn = Number.isSafeInteger(frameTurn) ? frameTurn : prev.turn;
      if (!Number.isSafeInteger(turn) || turn <= 0) {
        streamDiagOnce(`noTurn:${attemptId}`, `skip 拿不到 turn（chunk 无 turn 且 start 未记录）attempt=${attemptId}`);
        return;
      }
      const next: LiveAttempt = {
        attemptId,
        text: prev.text,
        turn,
        revision: revision ?? prev.revision,
        nextIndex: prev.nextIndex + 1,
      };
      if (chunk && chunk.type === "text-delta" && typeof chunk.text === "string" && chunk.text) {
        next.text = prev.text + chunk.text;
      } else if (chunk && chunk.type === "block-start" && chunk.blockType === "text" && prev.text) {
        // 同一 attempt 内出现第二个文本块：与 assistantTextOf 的 "\n" 拼接保持一致，
        // 否则实时正文和最终正文前缀对不上，收尾只能另起一条消息。
        next.text = `${prev.text}\n`;
      } else {
        // 非文本帧只推进 index，不改正文。
        liveAttempts.set(liveKey, next);
        return;
      }
      liveAttempts.set(liveKey, next);
      pushLive(bot, sessionId, turn);
    } catch (error) {
      logger.warn("[dsh-qqbot] 处理实时流事件失败:", error);
    }
  };

  /**
   * 交付文件自动外发：模型用 `present` 声明了交付物时，DSH 会发会话事件
   * `deliverables/presented`（{ turn, callId, files: [{ path, description }] }），
   * 这里把文件发到对应的 QQ 聊天。
   *
   * 设计取舍：
   *  - **只发模型显式声明为交付物的文件**，不去扫描工作区新建文件——后者会把临时文件、
   *    中间产物一并外发；
   *  - 文件走富媒体通道（**不挂 msg_id**）：既不占被动回复次数，也不会和回复泵的
   *    msg_seq 计数打架（`sendFile` 没有 msgSeq 参数，挂 msg_id 会让序号失去统一管理）；
   *  - 三道闸：敏感文件（.env/*.pem/id_rsa 等）不外发、超体积不发、单 turn 限量，
   *    每一条都写日志说明原因，不静默吞掉。
   */
  const sendPresentedFiles = async (bot: BotRuntime, sessionId: string, data: unknown): Promise<void> => {
    const target = resolveChatTarget(bot.state, sessionId);
    if (!target) return;
    const files = (data as { files?: unknown } | null | undefined)?.files;
    if (!Array.isArray(files) || files.length === 0) return;
    const workspace = bot.config.workspacePath || process.cwd();
    const chatKey = `${target.scope}:${target.openid}`;
    const seen = new Set<string>();
    let sent = 0;
    for (const raw of files) {
      if (sent >= MAX_DELIVERABLE_FILES) {
        logger.warn(`[dsh-qqbot] 交付文件超过 ${MAX_DELIVERABLE_FILES} 个，其余未自动发送 chat=${chatKey}`);
        break;
      }
      const rel = typeof (raw as { path?: unknown } | null)?.path === "string"
        ? (raw as { path: string }).path.trim()
        : "";
      if (!rel) continue;
      const full = isAbsolute(rel) ? rel : join(workspace, rel);
      if (seen.has(full)) continue;
      seen.add(full);
      if (isSensitiveFilePath(full)) {
        logger.warn(`[dsh-qqbot] 交付文件疑似凭据，已跳过不外发：${full}`);
        continue;
      }
      let size = 0;
      try {
        const info = await stat(full);
        if (!info.isFile()) {
          logger.warn(`[dsh-qqbot] 交付路径不是普通文件，跳过：${full}`);
          continue;
        }
        size = info.size;
      } catch {
        logger.warn(`[dsh-qqbot] 交付文件不存在或不可读，跳过：${full}`);
        continue;
      }
      if (size > MAX_DELIVERABLE_BYTES) {
        logger.warn(
          `[dsh-qqbot] 交付文件超过 ${Math.round(MAX_DELIVERABLE_BYTES / 1_048_576)}MB，未自动发送：${full}`,
        );
        continue;
      }
      const description = (raw as { description?: unknown } | null)?.description;
      try {
        await bot.client.sendFile(target, { localPath: full }, {
          fileName: basename(full),
          content: typeof description === "string" && description.trim()
            ? description.trim().slice(0, 100)
            : undefined,
        });
        sent += 1;
        bot.state.counters.proactive += 1;
        logger.info(
          `[dsh-qqbot] 交付文件已发送 chat=${chatKey} 文件=${basename(full)}（${Math.round(size / 1024)}KB）`,
        );
        void bot.archiver.append({
          kind: "proactive",
          chat: chatKey,
          content: `[交付文件] ${basename(full)}`,
          note: "deliverable:present",
        });
      } catch (error) {
        logger.error(
          `[dsh-qqbot] 交付文件发送失败（${basename(full)}）:`,
          error instanceof Error ? error.message : error,
        );
      }
    }
  };

  const onSessionEvent = (session: unknown, event: { type: string; data?: unknown }) => {
    try {
      switch (event.type) {
        case "user/message": {
          const deliveryId = webhookDeliveryIdOf(event.data);
          if (!deliveryId) return;
          const sessionId = sessionIdOf(session);
          if (!sessionId) return;
          // 来源机器人：事件分发时登记的 deliveryId → appId。
          const bot = bots.botForDelivery(deliveryId);
          if (!bot) return;
          const record = bindSession(bot.state, deliveryId, sessionId);
          bots.noteSession(sessionId, bot.appId);
          bots.releaseDelivery(deliveryId);
          if (record) {
            logger.info(
              `[dsh-qqbot] 会话 ${sessionId} 已绑定机器人 ${bot.appId} 的 QQ ${record.target.scope} ${record.target.openid}`,
            );
          }
          return;
        }
        case "assistant/message": {
          const sessionId = sessionIdOf(session);
          if (!sessionId) return;
          const bot = bots.botForSession(sessionId);
          if (!bot || !bot.state.recordBySession.has(sessionId)) return;
          const data = event.data as { turn?: unknown } | undefined;
          const turn = Number(data?.turn);
          if (!Number.isSafeInteger(turn)) return;
          appendAssistantText(bot.state, sessionId, turn, assistantTextOf(event.data));
          // 本步已落库：实时流里那段文本已经并进 turnText，清掉避免下帧重复计算。
          liveAttempts.delete(liveKeyOf(bot.appId, sessionId));
          // 边生成边发（群聊）：攒够阈值就先把成篇的一段发出去，agent 继续执行后续步骤。
          void flushEarly(bot, sessionId, turn);
          return;
        }
        case "deliverables/presented": {
          // 模型用 present 声明了交付文件 → 自动发到对应 QQ 聊天（见 sendPresentedFiles）。
          const sessionId = sessionIdOf(session);
          if (!sessionId) return;
          const bot = bots.botForSession(sessionId);
          if (!bot) return;
          void sendPresentedFiles(bot, sessionId, event.data);
          return;
        }
        case "turn/end": {
          const sessionId = sessionIdOf(session);
          if (!sessionId) return;
          const bot = bots.botForSession(sessionId);
          if (!bot) return;
          if (bot.config.hideInDshChat) chatVisibility?.hide(sessionId);
          if (!bot.state.recordBySession.has(sessionId)) {
            // 会话已解绑：残留的流不能一直占着会话发送顺序槽位。
            abandonSessionStreams(bot.appId, sessionId);
            return;
          }
          // reason.kind === "error" 表示该 turn 因 AI 失败结束（LlmFailure）：
          // 已有部分文本则照常发送并附上提示；完全没有文本时把报错提示发给用户
          // （而非静默），同一聊天 60 秒内只提示一次（连续报错不刷屏）。
          const data = event.data as
            | { turn?: unknown; reason?: { kind?: unknown; error?: { message?: unknown } } }
            | undefined;
          const turn = Number(data?.turn);
          if (!Number.isSafeInteger(turn)) return;
          const text = takeTurnText(bot.state, sessionId, turn);
          const failure = failureMessageOf(data?.reason);
          // 按 turn 精确取出触发本次回复的记录（FIFO）：并发消息下避免读到后到消息的记录，
          // 从而保住 @ 消息的引用门控字段（quoteMention/selfIdx/msgId）。队列空则回退最新记录。
          // 本 turn 已提前分段发送过时复用同一条记录（msg_seq 继续往下走），并按对象身份把它
          // 从队列移除——队列按 turn 顺序一一出队，不能重复取走别条消息的记录。
          const sentState = takeTurnSend(bot.state, sessionId, turn);
          const record = sentState?.record
            ?? dequeueRecord(bot.state, sessionId)
            ?? bot.state.recordBySession.get(sessionId);
          if (sentState) removeRecord(bot.state, sessionId, sentState.record);
          let notice: string | null = null;
          if (failure) {
            const now = Date.now();
            const last = record ? bot.state.errorNoticeAt.get(record.chatKey) ?? 0 : 0;
            if (!record || now - last >= ERROR_NOTICE_WINDOW_MS) {
              if (record) bot.state.errorNoticeAt.set(record.chatKey, now);
              if (bot.state.errorNoticeAt.size > 256) {
                for (const [key, at] of bot.state.errorNoticeAt) {
                  if (now - at > ERROR_NOTICE_WINDOW_MS) bot.state.errorNoticeAt.delete(key);
                }
              }
              const locale = bot.config.replyLocale === "en" ? "en" : "zh";
              notice = tr(locale, "reply.aiError") + failure;
            } else {
              logger.warn(`[dsh-qqbot] AI 报错（限流窗口内未重复提示）: ${failure}`);
            }
          }
          const content = notice ? (text ? `${text}\n\n${notice}` : notice) : text;
          // 本 turn 结束：实时流缓冲一定作废（无论走哪条发送路径）。
          liveAttempts.delete(liveKeyOf(bot.appId, sessionId));
          // 记下本 turn 已收尾：之后再飘来的实时帧不该给后一条消息提前开流。
          finishedTurns.set(streamKeyOf(bot.appId, sessionId, turn), Date.now());
          if (finishedTurns.size > 128) {
            const cutoff = Date.now() - 5 * 60_000;
            for (const [k, at] of finishedTurns) if (at < cutoff) finishedTurns.delete(k);
          }
          // 本 turn 的流式气泡（如果有）——空正文时也要收尾，别让气泡一直显示「生成中」。
          const streamKey = streamKeyOf(bot.appId, sessionId, turn);
          const active = activeStreams.get(streamKey);
          if (!content) {
            // 没有可发内容（只调了工具 / 定时任务被静默）：停掉单聊「正在输入」。
            if (record) bot.typing.stop(record.chatKey);
            if (active) {
              activeStreams.delete(streamKey);
              void finalizeStream(bot, sessionId, record ?? active.record, active, active.pump.sent)
                .catch((error) => logger.error("[dsh-qqbot] 流式收尾异常（空正文）:", error));
            }
            return;
          }
          void bot.archiver.append({
            kind: "reply",
            chat: record ? record.target.scope + ":" + record.target.openid : sessionId,
            content: content.slice(0, 2000),
            sessionId,
          });
          // 单聊流式：本 turn 已经开过流 → 改走收尾（DONE 帧 + 超出单条上限的续发），
          // 不再一次性分片发送，否则同一条内容会出现两遍。
          if (active) {
            activeStreams.delete(streamKey);
            // 出站净化在这条路径上也要做（普通发送是在 send() 里做的）：
            // 剥离 system-reminder / 思考块，防内部内容顺着流式气泡漏给用户。
            const cleaned = sanitizeOutgoingText(content, { enabled: bot.config.sanitizeReplies });
            void finalizeStream(
              bot,
              sessionId,
              record ?? active.record,
              active,
              cleaned || active.pump.sent,
            ).catch((error) => logger.error("[dsh-qqbot] 流式收尾异常:", error));
            return;
          }
          enqueueSend(bot, sessionId, content, record ?? undefined, { noQuote: Boolean(sentState) });
          return;
        }
        default:
          return;
      }
    } catch (error) {
      logger.error("[dsh-qqbot] 处理会话事件失败:", error);
    }
  };

  bus.on("session/event", onSessionEvent as never);
  // 宿主实时 token 流：单聊流式回复的数据来源。
  // 必须带 `{ global: true }`：该事件由各 Agent 自己的上下文派发，不加 global 就收不到
  // （宿主自己的 session-controller 也是这么登记的）。宿主不提供该事件时只是收不到，
  // 回复照常走一次性发送。
  const disposeStreamEvents = bus.on(
    "agent/assistant-stream",
    onAssistantStream as never,
    { global: true },
  );
  return () => {
    bus.off("session/event", onSessionEvent as never);
    if (typeof disposeStreamEvents === "function") (disposeStreamEvents as () => void)();
    // 停机/卸载时放弃未收尾的流：不补 DONE 帧（平台侧留最后一帧内容即可）。
    for (const entry of activeStreams.values()) {
      entry.pump.cancel();
      entry.release();
    }
    activeStreams.clear();
    liveAttempts.clear();
    liveRevisions.clear();
    finishedTurns.clear();
  };
}
