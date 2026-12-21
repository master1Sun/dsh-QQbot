/**
 * 单聊流式回复的「发帧节流器」（QQ `stream_messages`，官方 2026-07 公开接口）。
 *
 * 平台协议要点（官方文档 + 实测，反过来决定了本模块的形状）：
 *  - **仅单聊**有 `stream_messages`，群聊没有对应接口；
 *  - `input_mode=replace`：每帧 `content_raw` 传「当前全量正文」，而不是增量；
 *  - ❗**已下发的内容不可修改**：每帧正文必须以上一帧已下发正文为前缀，
 *    变短、改字、重排都会被平台拒绝（40007「已经提交的消息内容不可修改」）；
 *    本模块因此在发帧前做前缀校验，不满足就跳过这帧（等正文自然长回来）；
 *  - `index` 从 0 开始**严格递增**（不递增报 40006）；
 *  - 首帧不传 `stream_msg_id`，后续帧必须带回首帧响应里的 `id`（否则被判重复消息）；
 *  - 同一条流式消息的所有帧共用同一个 `msg_seq`；
 *  - 帧间隔官方建议 ≥300ms，且限流（429 / 50002）需要退避重试。
 *
 * 这里只做「什么时候发、发什么」，具体 HTTP 调用交给注入的 `send`
 * （QqApiClient.sendStreamMessage），回复泵负责门控 / 记账 / 失败回退。
 */

import { streamDiag } from "./stream-diag.js";
import { withJitter } from "../qq/backoff.js";

/** 流式消息的输入状态：1=生成中，10=生成结束。 */
export type StreamInputState = "generating" | "done";

/** 一帧流式消息（不含目标与 msg_id，由调用方的 send 闭包补齐）。 */
export interface StreamFrame {
  /** 截至本帧应该展示的**完整**正文（replace 语义）。 */
  content: string;
  state: StreamInputState;
  /** 分片序号，从 0 递增。 */
  index: number;
  /** 首帧响应返回的流式消息 id，后续帧必带。 */
  streamMsgId?: string;
}

export interface StreamPumpOptions {
  /** 真正落库的发送函数；返回平台消息 id（首帧即 stream_msg_id 的来源）。 */
  send(frame: StreamFrame): Promise<string | undefined>;
  /** 帧最小间隔（毫秒）。平台建议 300ms 起，低于该值会被夹到下限。 */
  throttleMs?: number;
  logger: Pick<Console, "info" | "warn">;
  /** 首帧真正发出后的回调（停「正在输入」、占被动回复序号、记账）。 */
  onFirstFrame?: (messageId?: string) => void;
}

/** 默认帧间隔：平台建议 ≥300ms；500ms 在观感与 QPS 之间折中。 */
const DEFAULT_THROTTLE_MS = 500;
/** 平台建议的最小帧间隔，低于它没有意义（会被平台限流）。 */
const MIN_THROTTLE_MS = 300;
/** 限流退避：依次尝试这两个间隔，仍失败才判定流式失败。 */
const RATE_LIMIT_BACKOFF_MS = [800, 2000] as const;

/** 两个字符串的最长公共前缀长度（失败回退时用来算「已经展示到哪里」）。 */
export function commonPrefixLength(a: string, b: string): number {
  const max = Math.min(a.length, b.length);
  let i = 0;
  while (i < max && a.charCodeAt(i) === b.charCodeAt(i)) i += 1;
  return i;
}

/** 是否是限流/网络类错误（可退避重试），而非平台对内容本身的拒绝。 */
function retryableError(error: unknown): boolean {
  const message = error instanceof Error ? error.message : String(error ?? "");
  return /HTTP (429|5\d\d)|50002|rate limit|ECONNRESET|ETIMEDOUT|socket hang up|fetch failed/i.test(message);
}

/**
 * 是否是「平台判定这一帧已收过」的去重错误（40054005）。
 * 重试场景下它说明上一次超时/断连的请求其实已经落库，只是响应没回来——
 * 应把该帧按成功记账，而不是整条流判死再兜底重发（那会造成重复内容）。
 */
function duplicateFrameError(error: unknown): boolean {
  const message = error instanceof Error ? error.message : String(error ?? "");
  return /40054005|消息被去重/.test(message);
}

/**
 * 收尾帧正文的选点（纯函数，便于离线自检）。
 *
 * 规则：**已下发内容不可改**，所以 DONE 帧正文必须以上一帧为前缀；
 * 在此前提下尽量把正文补全到单条上限 `cap` 之内，超出的部分由调用方用普通消息续发。
 *
 * @param content 本 turn 的完整正文（已净化）
 * @param shown   已经下发到 QQ 的内容（空串表示一帧都没成）
 * @param cap     单条正文上限（replyChunkChars）
 * @param cut     正文超 `cap` 时，`content` 在 `cap` 内的安全切点
 *                （由调用方用 takeFlushablePrefix 算，保证不断在代码块/URL 中间）
 * @returns `target` 给 DONE 帧；`diverged`=true 表示最终正文不以已下发内容开头
 *          （净化 / 重试导致前文对不上），只能沿用已下发内容收尾、剩余内容另行补发。
 */
export function planStreamTarget(
  content: string,
  shown: string,
  cap: number,
  cut?: string,
): { target: string; diverged: boolean } {
  let target: string;
  if (content.length <= cap) {
    // 单条装得下：正文本身以已下发内容开头就补全，否则只能沿用已下发内容。
    target = !shown || content.startsWith(shown) ? content : shown;
  } else if (shown.length >= cap) {
    // 已满：不再补长，剩余走普通分片。
    target = shown;
  } else {
    const head = cut ?? content.slice(0, cap).trimEnd();
    target = !shown || head.startsWith(shown) ? head : shown;
  }
  return { target, diverged: Boolean(shown) && !content.startsWith(shown) };
}

/**
 * 把「持续变长的正文」推成一条 QQ 流式消息。
 *
 * 使用方式：`push(当前全文)` 可以高频调用（本类内部按 `throttleMs` 合并），
 * 结束时 `finish(最终正文)` 发出 DONE 帧并把成功下发的内容返回给调用方。
 * 任何一次非限流失败都会停掉本条流（`failed=true`），由调用方决定回退策略。
 */
export class StreamPump {
  readonly #opts: StreamPumpOptions;
  readonly #throttleMs: number;

  /** 下一帧的 index（每次真正发请求就 +1，重试也占用新的 index）。 */
  #index = 0;
  /** 平台已成功接收的完整正文（前缀基准）。 */
  #sent = "";
  /** 最近一次希望展示的正文（可能还没发出去）。 */
  #latest = "";
  #lastSentAt = 0;
  #timer: ReturnType<typeof setTimeout> | null = null;
  /**
   * 发帧串行链：所有帧（生成帧 + DONE 帧）排队执行。
   * 平台要求 index 递增、内容只增不减，两帧并发就必然打架，所以串行是硬要求。
   */
  #chain: Promise<unknown> = Promise.resolve();
  /** 是否有生成帧正在排队/飞行（节流重入判断用）。 */
  #pending = false;
  #failed = false;
  #closed = false;
  #frames = 0;
  #rateLimitRetries = 0;
  #messageId: string | undefined;
  #firstFrameDone = false;
  #divergenceLogged = false;

  constructor(options: StreamPumpOptions) {
    this.#opts = options;
    this.#throttleMs = Math.max(MIN_THROTTLE_MS, Math.floor(options.throttleMs ?? DEFAULT_THROTTLE_MS));
  }

  /** 已成功展示的正文（失败回退时按它的最长公共前缀补发剩余内容）。 */
  get sent(): string {
    return this.#sent;
  }

  /** 是否已有内容真正发到 QQ（false 表示这条流一个帧都没成，可安全改走普通回复）。 */
  get delivered(): boolean {
    return this.#sent.length > 0;
  }

  /** 是否已失败（失败后不再发帧）。 */
  get failed(): boolean {
    return this.#failed;
  }

  /** 已成功发出的帧数（诊断日志用）。 */
  get frames(): number {
    return this.#frames;
  }

  /** 平台消息 id（首帧响应），用于「🗑️ 表情撤回 / /撤回」。 */
  get messageId(): string | undefined {
    return this.#messageId;
  }

  /** 推一帧「截至目前的全文」；内部按节流合并，不会每 token 打一次 HTTP。 */
  push(content: string): void {
    if (this.#closed || this.#failed) return;
    if (!content) return;
    this.#latest = content;
    this.#schedule();
  }

  /**
   * 收尾：把 DONE 帧排到串行链尾（先于它排队的生成帧一定先发完）。
   *
   * `content` 会被平台的前缀规则约束：若它不以已下发正文开头（例如流式途中
   * 净化/回滚改动了前文），则改用已下发正文收尾，剩余内容由调用方另发。
   */
  async finish(content: string): Promise<{ ok: boolean; sent: string; messageId?: string }> {
    if (this.#closed) return { ok: false, sent: this.#sent, messageId: this.#messageId };
    this.#closed = true;
    if (this.#timer) {
      clearTimeout(this.#timer);
      this.#timer = null;
    }
    if (this.#failed) return { ok: false, sent: this.#sent, messageId: this.#messageId };
    if (!content) return { ok: false, sent: this.#sent, messageId: this.#messageId };
    const target = this.#sent && !content.startsWith(this.#sent) ? this.#sent : content;
    // 结束帧允许与上一帧内容相同（平台实测 200），仍然要发：不发客户端会一直转圈。
    // 排队在链尾 → 一定是「最后一帧」，不会和飞行中的生成帧抢 index。
    return await this.#enqueue(() => this.#dispatch(target, "done"));
  }

  /** 放弃收尾（不补 DONE 帧）：turn 异常、或调用方决定改走普通回复时使用。 */
  cancel(): void {
    this.#closed = true;
    if (this.#timer) {
      clearTimeout(this.#timer);
      this.#timer = null;
    }
  }

  // ── 内部实现 ────────────────────────────────────────────────────────────

  /** 把一次发送排到串行链尾；链上前一帧失败也不会阻断后面的帧。 */
  #enqueue<T>(task: () => Promise<T>): Promise<T> {
    const run = this.#chain.then(task, task);
    this.#chain = run.then(() => undefined, () => undefined);
    return run;
  }

  #schedule(): void {
    if (this.#closed || this.#failed || this.#pending) return;
    const elapsed = Date.now() - this.#lastSentAt;
    if (elapsed >= this.#throttleMs) {
      void this.#flush("generating");
      return;
    }
    if (this.#timer) return;
    const timer = setTimeout(() => {
      this.#timer = null;
      void this.#flush("generating");
    }, this.#throttleMs - elapsed);
    timer.unref?.();
    this.#timer = timer;
  }

  async #flush(state: StreamInputState): Promise<void> {
    if (this.#closed || this.#failed || this.#pending) return;
    this.#pending = true;
    let sent = false;
    try {
      // 正文在「真正轮到这一帧发」时才取：排队期间攒的新文本一并带上，帧数更少也更新。
      sent = await this.#enqueue(async () => {
        if (this.#closed || this.#failed) return false;
        const text = this.#latest;
        if (!text || text === this.#sent) return false;
        // 平台不允许改动已下发内容：只发「以上一帧为前缀、且确实更长」的正文。
        if (this.#sent && !text.startsWith(this.#sent)) {
          if (!this.#divergenceLogged) {
            this.#divergenceLogged = true;
            this.#opts.logger.warn(
              `[dsh-qqbot] 流式正文与已下发内容不一致（${text.length}字 vs ${this.#sent.length}字），`
              + "本帧跳过（平台不允许修改已下发内容）",
            );
          }
          return false;
        }
        await this.#dispatch(text, state);
        return true;
      });
    } finally {
      this.#pending = false;
    }
    // 只有真的发出去一帧才补发：否则「正文与已发内容不一致」会立刻重排，变成死循环。
    if (sent && !this.#failed && !this.#closed && this.#latest !== this.#sent) this.#schedule();
  }

  /** 真正发一帧（含限流退避重试）；内部不抛错，失败即返回 ok=false。 */
  async #dispatch(content: string, state: StreamInputState): Promise<{ ok: boolean; sent: string; messageId?: string }> {
    try {
      const index = this.#index++;
      const id = await this.#opts.send({
        content,
        state,
        index,
        ...(this.#messageId ? { streamMsgId: this.#messageId } : {}),
      });
      if (id && !this.#messageId) this.#messageId = id;
      this.#markSent(content);
      return { ok: true, sent: this.#sent, messageId: this.#messageId };
    } catch (error) {
      // 重试时收到「消息被去重」：上一发已被平台受理（响应丢了），按成功记账。
      // 仅限已经有 streamMsgId 的后续帧——首帧没有 id 可用，只能判失败走兜底。
      if (this.#rateLimitRetries > 0 && this.#messageId && duplicateFrameError(error)) {
        this.#markSent(content);
        return { ok: true, sent: this.#sent, messageId: this.#messageId };
      }
      // 限流/网络抖动可以退避重试；内容类拒绝重试无意义，直接判失败。
      const retry = this.#rateLimitRetries < RATE_LIMIT_BACKOFF_MS.length && retryableError(error);
      if (!retry) {
        this.#failed = true;
        const reason = error instanceof Error ? error.message : String(error);
        this.#opts.logger.warn(
          `[dsh-qqbot] 流式发送失败（已发 ${this.#frames} 帧 / ${this.#sent.length}字）:`,
          error instanceof Error ? error.message : error,
        );
        // 这行是排障关键：平台拒绝的具体原因（能力未开通 / 参数非法 / 序号错）都在这。
        streamDiag(`frame-fail 已发=${this.#frames}帧 字数=${this.#sent.length} 失败帧index=${this.#index - 1} 原因=${reason.slice(0, 300)}`);
        return { ok: false, sent: this.#sent, messageId: this.#messageId };
      }
      const delay = withJitter(RATE_LIMIT_BACKOFF_MS[this.#rateLimitRetries]!);
      this.#rateLimitRetries += 1;
      this.#opts.logger.info(`[dsh-qqbot] 流式被限流，${delay}ms 后重试（第 ${this.#rateLimitRetries} 次）`);
      await new Promise((resolve) => setTimeout(resolve, delay));
      // 重试仍然在本帧内完成（换了新的 index，index 只增不减，符合平台要求）。
      return await this.#dispatch(content, state);
    }
  }

  /** 一帧确认成功后记账（首帧回调、节流时间、帧数、清重试计数）。 */
  #markSent(content: string): void {
    this.#sent = content;
    this.#lastSentAt = Date.now();
    this.#frames += 1;
    this.#rateLimitRetries = 0;
    if (!this.#firstFrameDone) {
      this.#firstFrameDone = true;
      this.#opts.onFirstFrame?.(this.#messageId);
    }
  }
}