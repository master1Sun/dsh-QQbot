/**
 * 按钮审批（参考 oc-src features/approval-handler 的 Inline Keyboard 模式）：
 *
 * AI 在执行敏感操作（命令、外发、删除等）前调用 qqbot_request_approval 工具，
 * 机器人向当前聊天发一条带「允许 / 拒绝」按钮的 Markdown 消息（msg_type=2 + keyboard）：
 *
 *   - 按钮 action.type=1（Callback）：点击后平台推 INTERACTION_CREATE，
 *     data.resolved.button_data = `qqbot-approval:<id>:allow|deny`；
 *   - group_id 相同 → 点一个后其余变灰（二选一语义）；click_limit=1 每人只能点一次；
 *   - permission.type=1 → 仅群主/管理员可点；且宿主侧还会校验点击者是否为发起人/权限管理员；
 *   - 收到回调先 acknowledgeInteraction（平台要求的数秒内 ACK），再唤醒等待中的工具；
 *   - 超时未点击 → 决议为 timeout（等同拒绝），工具带着明确结论返回给模型。
 *
 * 会话键匹配：回调里的 chat（c2c: openid / group: group_openid）必须与请求时一致，
 * 防止别的聊天点到了别处的审批按钮。
 */

import { tr, type ReplyLocale } from "../../shared/reply-i18n.js";

/** INTERACTION_CREATE 事件体（SDK InteractionEvent 的结构化子集）。 */
export interface ApprovalInteractionEvent {
  id: string;
  user_openid?: string;
  group_openid?: string;
  group_member_openid?: string;
  data?: {
    resolved?: {
      button_data?: string;
      button_id?: string;
    };
  };
}

export type ApprovalDecision = "allow" | "deny" | "timeout";

/** 宿主 DSH `approval/request` 的审批结果枚举（与 dsh-user-approval 的 ApprovalOutcome 对齐）。 */
export type ApprovalOutcome = "allowed-once" | "rejected" | "cancelled" | "unavailable";

/**
 * 把宿主审批请求的多语言理由收敛成一段中文文案。
 * 宿主 `displayReason` 形如 `{ en, zh, ... }`，`reason` 是 asker 原始说明理由。
 * 优先取中文展示文案，回退英文，再回退原始 reason，最后空串。
 */
export function describeApprovalRequest(
  reason: unknown,
  displayReason: unknown,
): string {
  if (displayReason && typeof displayReason === "object" && !Array.isArray(displayReason)) {
    const map = displayReason as Record<string, unknown>;
    for (const key of ["zh", "zh-CN", "zh_CN", "zh-Hans"]) {
      const v = map[key];
      if (typeof v === "string" && v.trim()) return v.trim().slice(0, 400);
    }
    const en = map.en;
    if (typeof en === "string" && en.trim()) return en.trim().slice(0, 400);
  }
  if (typeof reason === "string" && reason.trim()) return reason.trim().slice(0, 400);
  return "";
}

/**
 * 宿主审批结果映射：只有明确允许才放行（allowed-once），其余一律 fail closed。
 * 超时/拒绝/异常都归为 rejected——绝不误放行一个 QQ 用户没看到的工具调用。
 */
export function decisionToOutcome(decision: ApprovalDecision): ApprovalOutcome {
  return decision === "allow" ? "allowed-once" : "rejected";
}

interface PendingApproval {
  chatKey: string;
  target: { scope: "c2c" | "group"; openid: string };
  title: string;
  /** 发起人 openid：未配置白名单时只有本人可点击。 */
  requester: string;
  /** 额外允许点击的 openid 白名单（permissionAdmins，含 "*" 表示全部）。 */
  allowedOpenids: string[];
  locale: ReplyLocale;
  timer: ReturnType<typeof setTimeout>;
  resolve: (decision: ApprovalDecision) => void;
}

function isAllowedClicker(pending: PendingApproval, clicker: string): boolean {
  if (!clicker) return false;
  if (pending.allowedOpenids.includes("*")) return true;
  if (pending.allowedOpenids.includes(clicker)) return true;
  return pending.requester !== "" && clicker === pending.requester;
}

const BUTTON_DATA_PREFIX = "qqbot-approval:";
/** 审批默认等待时长（秒）——平台按钮回调没有过期推送，超时由本端兜底。 */
const DEFAULT_TIMEOUT_SECONDS = 120;
const MAX_TIMEOUT_SECONDS = 600;
/** 同一机器人同时在等的审批上限（防工具滥用堆积）。 */
const MAX_PENDING = 8;

/** 审批消息正文（Markdown 代码块展示操作说明，便于用户看清要批准什么）。 */
function approvalText(title: string, description: string, timeoutSeconds: number, locale: ReplyLocale = "zh"): string {
  const t = (key: string, ...args: Array<string | number>) => tr(locale, key, ...args);
  const lines = [t("approval.title"), ""];
  if (title) lines.push(t("approval.action", title.slice(0, 200)));
  if (description) lines.push(t("approval.desc", description.slice(0, 400)));
  lines.push("", t("approval.footer", timeoutSeconds));
  return lines.join("\n");
}

/** InlineKeyboard：两键一行（允许主样式 1 / 拒绝次样式 0），group_id 相同互斥置灰。 */
function approvalKeyboard(approvalId: string, locale: ReplyLocale = "zh"): {
  content: { rows: Array<{ buttons: Array<Record<string, unknown>> }> };
} {
  const makeBtn = (id: string, label: string, visitedLabel: string, data: string, style: 0 | 1) => ({
    id,
    render_data: { label, visited_label: visitedLabel, style },
    action: { type: 1, data, permission: { type: 1 }, click_limit: 1 },
    group_id: "qqbot-approval",
  });
  return {
    content: {
      rows: [
        {
          buttons: [
            makeBtn("allow", tr(locale, "approval.allow"), tr(locale, "approval.allowed"), `${BUTTON_DATA_PREFIX}${approvalId}:allow`, 1),
            makeBtn("deny", tr(locale, "approval.deny"), tr(locale, "approval.denied"), `${BUTTON_DATA_PREFIX}${approvalId}:deny`, 0),
          ],
        },
      ],
    },
  };
}

/** 审批依赖的客户端能力子集（QqApiClient 满足此形状）。 */
export interface ApprovalClient {
  sendMarkdown: (
    target: { scope: "c2c" | "group"; openid: string },
    content: string,
    opts?: Record<string, unknown>,
  ) => Promise<string | undefined>;
  sendText?: (
    target: { scope: "c2c" | "group"; openid: string },
    content: string,
    opts?: Record<string, unknown>,
  ) => Promise<string | undefined>;
  acknowledgeInteraction: (interactionId: string, prompt?: string) => Promise<void>;
}

/** 审批消息主动配额与计数钩子（由 BotRuntime 注入，避免绕过每日配额）。 */
export interface ApprovalQuotaHooks {
  consume: () => Promise<boolean>;
  refund: () => Promise<void>;
  onSent: () => void;
}

export class ApprovalManager {
  readonly #pending = new Map<string, PendingApproval>();
  readonly #client: ApprovalClient;
  readonly #logger: Pick<Console, "info" | "warn">;
  readonly #quotaHooks?: ApprovalQuotaHooks;

  constructor(client: ApprovalClient, logger: Pick<Console, "info" | "warn">, quotaHooks?: ApprovalQuotaHooks) {
    this.#client = client;
    this.#logger = logger;
    this.#quotaHooks = quotaHooks;
  }

  /** 当前等待中的审批数量（调试/观测）。 */
  get pendingCount(): number {
    return this.#pending.size;
  }

  /**
   * 发送审批按钮消息并等待用户点击。解析为 allow / deny / timeout；
   * 配额不足抛错；消息发送失败退额并按 deny 结束，避免模型误以为已获批。
   */
  async request(
    target: { scope: "c2c" | "group"; openid: string },
    {
      title, description, timeoutSeconds, requester = "", allowedOpenids = [], locale = "zh",
    }: {
      title: string;
      description?: string;
      timeoutSeconds?: number;
      /** 发起人 openid：未给白名单时仅本人可点。 */
      requester?: string;
      /** 额外允许点击的白名单（permissionAdmins）。 */
      allowedOpenids?: string[];
      locale?: ReplyLocale;
    },
  ): Promise<ApprovalDecision> {
    if (this.#pending.size >= MAX_PENDING) {
      throw new Error(`已有 ${MAX_PENDING} 个审批等待处理，请先等用户点击或超时后再发起新审批`);
    }
    const seconds = Math.min(MAX_TIMEOUT_SECONDS, Math.max(10, Math.round(timeoutSeconds ?? DEFAULT_TIMEOUT_SECONDS)));
    const approvalId = `a${Date.now().toString(36)}${Math.floor(Math.random() * 1296).toString(36)}`.slice(0, 12);
    const chatKey = `${target.scope}:${target.openid}`;
    const content = approvalText(title, description ?? "", seconds, locale);
    if (this.#quotaHooks && !(await this.#quotaHooks.consume())) {
      throw new Error("主动消息配额不足，无法发送审批消息");
    }
    // 先挂起超时与登记 pending，再发送消息：发送挂起同样受超时兜底，且回调不会早于登记到达。
    return await new Promise<ApprovalDecision>((resolve) => {
      const timer = setTimeout(() => {
        this.#pending.delete(approvalId);
        if (this.#client.sendText) {
          void (async () => {
            const q = this.#quotaHooks;
            if (q && !(await q.consume())) return;
            try {
              await this.#client.sendText!(target, tr(locale, "approval.timeoutNotice", seconds));
              q?.onSent();
            } catch (error) {
              if (q) await q.refund();
              this.#logger.warn("[dsh-qqbot] 审批超时回执发送失败:", error);
            }
          })();
        }
        resolve("timeout");
      }, seconds * 1000);
      timer.unref?.();
      this.#pending.set(approvalId, {
        chatKey, target, title, timer, resolve,
        requester, allowedOpenids: [...allowedOpenids], locale,
      });
      this.#client.sendMarkdown(target, content, { keyboard: approvalKeyboard(approvalId, locale) })
        .then(() => {
          this.#quotaHooks?.onSent();
          this.#logger.info(`[dsh-qqbot] 审批请求已发送 ${approvalId} → ${chatKey}（${seconds}s）`);
        })
        .catch((error: unknown) => {
          if (this.#quotaHooks) void this.#quotaHooks.refund();
          const entry = this.#pending.get(approvalId);
          if (!entry) return;
          clearTimeout(entry.timer);
          this.#pending.delete(approvalId);
          entry.resolve("deny");
          this.#logger.warn(`[dsh-qqbot] 审批消息发送失败 ${approvalId}，按拒绝处理:`, error);
        });
    });
  }

  /**
   * 处理 INTERACTION_CREATE 事件：先校验会话归属与点击者身份，只有授权点击才消费待决审批。
   */
  async handleInteraction(event: ApprovalInteractionEvent): Promise<boolean> {
    const buttonData = event.data?.resolved?.button_data ?? "";
    if (!buttonData.startsWith(BUTTON_DATA_PREFIX)) return false;
    const [, approvalId = "", decisionRaw = ""] = buttonData.split(":");
    const pending = approvalId ? this.#pending.get(approvalId) : undefined;
    const clicker = event.group_member_openid || event.user_openid || "";
    const group = event.group_openid ?? "";
    const eventChatKey = group ? `group:${group}` : `c2c:${event.user_openid ?? ""}`;

    let feedback = tr(pending?.locale ?? "zh", "approval.fbExpired");
    if (pending) {
      if (eventChatKey !== pending.chatKey) {
        this.#logger.warn(
          `[dsh-qqbot] 审批 ${approvalId} 回调聊天不匹配（${eventChatKey} ≠ ${pending.chatKey}），已忽略`,
        );
        feedback = tr(pending.locale, "approval.fbForbidden");
      } else if (!isAllowedClicker(pending, clicker)) {
        this.#logger.warn(`[dsh-qqbot] 审批 ${approvalId} 点击者非发起人/白名单（${clicker.slice(-6)}），已忽略`);
        feedback = tr(pending.locale, "approval.fbForbidden");
      } else if (decisionRaw === "allow") {
        feedback = tr(pending.locale, "approval.fbAllow");
      } else if (decisionRaw === "deny") {
        feedback = tr(pending.locale, "approval.fbDeny");
      }
    }
    try {
      await this.#client.acknowledgeInteraction(event.id, feedback);
    } catch (error) {
      this.#logger.warn(`[dsh-qqbot] 审批回调 ACK 失败（不影响决议）: ${error instanceof Error ? error.message : String(error)}`);
    }
    if (!pending) {
      this.#logger.info(`[dsh-qqbot] 审批回调 ${approvalId} 不存在或已超时（点击者 ${clicker.slice(-6)}）`);
      return true;
    }
    if (eventChatKey !== pending.chatKey || !isAllowedClicker(pending, clicker)) return true;
    clearTimeout(pending.timer);
    this.#pending.delete(approvalId);
    this.#logger.info(`[dsh-qqbot] 审批 ${approvalId} → ${decisionRaw}（点击者 ${clicker.slice(-6)}）`);
    pending.resolve(decisionRaw === "allow" ? "allow" : decisionRaw === "deny" ? "deny" : "timeout");
    return true;
  }

  /** 机器人移除/停机时清理全部等待（等待方收到 timeout）。 */
  dispose(): void {
    for (const [, pending] of this.#pending) {
      clearTimeout(pending.timer);
      pending.resolve("timeout");
    }
    this.#pending.clear();
  }
}
