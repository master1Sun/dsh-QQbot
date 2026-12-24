/**
 * QQ 机器人功能块内核：cordis.patch.yml 的每一行是独立开关，
 * 它们通过本模块共享同一个 core 实例与可插拔服务/钩子注册表。
 *
 * core 条目负责基础连接、配置、消息收发与共享实例；
 * 各功能条目在 apply 时向 core 注册自己的服务、钩子与 feature 标记，
 * 在 dispose 时全部撤销——因此任意块单独关闭都不会残留行为。
 */
import type { Context } from "@deepseek-ai/cordis";
import type { BotRuntime, BotRuntimeManager } from "./bots.js";
import type { QrLoginManager } from "./qq/qr-login.js";
import type { ScheduleStore, Scheduler, ScheduleEntry, ScheduleSkipResult } from "./schedule/schedule.js";
import type { ScriptGenerator, ScriptGenLlm } from "./schedule/script-gen.js";
import type { Outbox } from "./messaging/outbox.js";
import type { QuotaTracker } from "./infra/quota.js";
import type { ChatMemoryStore } from "./infra/memory.js";
import type { createWsHub } from "./admin/ws-hub.js";
import type { createAdminService } from "./admin/admin.js";
import type { createChatVisibility } from "./infra/chat-visibility.js";
import type { createDirectChat } from "./messaging/direct-chat.js";
import type { createGroupValueJudge } from "./infra/value-judge.js";
import type { GlobalConfig, StoredBot } from "./infra/store-file.js";
import type { QqbotConfig } from "../shared/config.js";
import type { ModerationService } from "./moderation/service.js";
import type { JoinApprovalService } from "./join-approval/service.js";
import type { GuildModerationService } from "./guild-moderation/service.js";
import type { GuildReplyService } from "./guild-reply/service.js";
import type { GuildKeywordService } from "./guild-keyword-mod/service.js";
import type { AiOpsService } from "./ai-ops/service.js";
import type { PassiveReplyRecord, ReplyTarget } from "../shared/types.js";

/** 全部功能块名称（与 cordis.patch.yml 的 config.feature 一一对应）。 */
export const FEATURE_NAMES = [
  "core",
  "group",
  "guild",
  "stats",
  "schedule",
  "memory",
  "archive",
  "manifest",
] as const;

export type FeatureName = (typeof FEATURE_NAMES)[number];

/** 面向用户的块名称（RPC 错误提示与设置页提示使用）。 */
export const FEATURE_LABELS: Readonly<Record<FeatureName, string>> = {
  core: "QQ 机器人基础连接",
  group: "群聊能力",
  guild: "频道管理",
  stats: "Token 用量",
  schedule: "定时消息",
  memory: "记忆管理",
  archive: "消息归档",
  manifest: "配置清单",
};

/** 各功能块负责的 RPC 端点前缀（core 的 handle 据此做开关门控）。 */
export const FEATURE_RPC_PREFIXES: Readonly<Record<Exclude<FeatureName, "core">, readonly string[]>> = {
  group: ["autoReply.", "moderation.", "join.auto.", "platform."],
  guild: ["guild."],
  stats: ["stats."],
  schedule: ["schedule."],
  memory: ["memory."],
  archive: ["archive."],
  // 配置清单复用 core 的 config.get / config.set；仅控制页面显隐，无独立 RPC 前缀。
  manifest: [],
};

export type GuildMessagePayload = {
  guildId?: string;
  channelId?: string;
  messageId?: string;
  senderId?: string;
  senderName?: string;
  content?: string;
  rawEventType?: string;
  raw?: unknown;
};

/** 由功能块注册、core 按需调用的可插拔服务槽。 */
export interface CoreServices {
  moderation?: ModerationService;
  joinApproval?: JoinApprovalService;
  guildModeration?: GuildModerationService;
  guildReply?: GuildReplyService;
  guildKeyword?: GuildKeywordService;
  aiOps?: AiOpsService;
  valueJudge?: ReturnType<typeof createGroupValueJudge>;
}

/** 由功能块注册、core 事件回调里遍历执行的钩子。 */
export interface CoreHooks {
  /** 返回 true 表示该事件已被功能块消费，不再进入默认生命周期归档。 */
  rawEvent: Set<(bot: BotRuntime, eventType: string, data: unknown) => boolean | void>;
  guildMessage: Set<(bot: BotRuntime, message: GuildMessagePayload) => void>;
  ready: Set<(appId: string, data: unknown) => void>;
}

export interface QqbotCore {
  readonly ctx: Context;
  readonly logger: Pick<Console, "info" | "warn" | "error">;
  readonly bots: BotRuntimeManager;
  readonly gconf: GlobalConfig;
  readonly adminToken: () => string;
  readonly wsHub: ReturnType<typeof createWsHub>;
  readonly quota: QuotaTracker;
  readonly outbox: Outbox;
  readonly memory: ChatMemoryStore;
  readonly schedules: ScheduleStore;
  readonly scheduler: Scheduler;
  readonly scriptGen: ScriptGenerator;
  readonly qr: QrLoginManager;
  readonly admin: ReturnType<typeof createAdminService>;
  readonly chatVisibility: ReturnType<typeof createChatVisibility>;
  readonly directChat: ReturnType<typeof createDirectChat>;
  readonly runtimeReady: () => boolean;
  readonly getHostLlm: () => ScriptGenLlm | undefined;
  readonly resolveModelSel: (appId?: string) => { provider: string; model: string } | undefined;
  readonly resolvePresets: (config: QqbotConfig) => Promise<{ agentPreset: string; permissionPreset: string }>;
  readonly resolveSecret: (stored: StoredBot) => Promise<string>;
  readonly recordOutOfSessionUsage: (appId: string | undefined, chatKey: string, usage: unknown) => void;
  readonly chatForSession: (sessionId: string) => { bot: BotRuntime; record: PassiveReplyRecord | null; target: ReplyTarget | null } | null;
  readonly sessionIdForAgent: (agent: unknown) => string;
  readonly features: Set<FeatureName>;
  /** 各功能条目 cordis fiber 的卸载函数（供热关闭时即时撤销，无需重启宿主）。 */
  readonly featureDisposers: Map<Exclude<FeatureName, "core">, () => void>;
  /** 定时执行策略（由 schedule 功能块接管；未启用时调度器不启动）。 */
  readonly scheduleCallbacks: {
    generateAndSend: (entry: ScheduleEntry, bot: BotRuntime) => Promise<string>;
    executeTool: (entry: ScheduleEntry, bot: BotRuntime) => Promise<ScheduleSkipResult | void>;
  };
  readonly services: CoreServices;
  readonly hooks: CoreHooks;
  /** 启用一个功能块，返回注销函数（供 cordis 条目 dispose 调用）。 */
  enableFeature(name: FeatureName): () => void;
  /** 功能集合变化时通知（设置页据此刷新导航）。 */
  onFeaturesChanged(listener: () => void): () => void;
}

/** 当前 core 实例与就绪信号：同一进程只有一个 web profile 的 qqbot 实例。 */
let coreInstance: QqbotCore | null = null;
let coreWaiters: Array<(core: QqbotCore | null) => void> = [];
let coreSettled = false;

/** core 条目启动完成后调用，唤醒所有等待中的功能条目。 */
export function publishCore(core: QqbotCore | null): void {
  coreInstance = core;
  // 传 null 表示 core 卸载（热重启中）：复位 settled，允许后续功能块重新等待新 core。
  coreSettled = core !== null;
  const waiters = coreWaiters;
  coreWaiters = [];
  for (const resolve of waiters) resolve(core);
}

/** 功能条目等待 core 就绪；core 条目被禁用时返回 null。 */
export async function waitForCore(
  logger: Pick<Console, "info" | "warn" | "error">,
  feature: FeatureName,
  ctx?: Context,
): Promise<QqbotCore | null> {
  // 优先从 cordis 服务槽取核心实例；各功能插件是独立条目，通过槽联合运行。
  const slotted = (ctx as unknown as { get?: (name: string, strict?: boolean) => unknown } | undefined)
    ?.get?.("qqbot", false);
  if (slotted) return slotted as QqbotCore;
  if (coreInstance) return coreInstance;
  if (coreSettled) {
    logger.warn(`[dsh-qqbot] 功能块 ${feature} 需要启用「QQ 机器人基础连接」(qqbot-core)`);
    return null;
  }
  const core = await new Promise<QqbotCore | null>((resolve) => {
    coreWaiters.push(resolve);
    // core 不启用时不能让功能条目永久挂住 fiber。
    setTimeout(() => {
      const idx = coreWaiters.indexOf(resolve);
      if (idx >= 0) {
        coreWaiters.splice(idx, 1);
        resolve(coreInstance);
      }
    }, 15_000).unref?.();
  });
  if (!core) {
    logger.warn(`[dsh-qqbot] 功能块 ${feature} 未找到已启用的基础连接 (qqbot-core)`);
  }
  return core;
}

/**
 * 惰性服务代理：core 在启动时把规则对象注册一次，
 * 可选服务（如群审核）由功能块之后动态注入，通过代理按调用时刻解析。
 */
export function lazyService<T extends object>(
  get: () => T | undefined,
  fallback: (method: string) => unknown,
): T {
  return new Proxy({} as T, {
    get(_target, prop) {
      const live = get();
      if (live && typeof (live as unknown as Record<string | symbol, unknown>)[prop] === "function") {
        return (...args: unknown[]) =>
          (live as unknown as Record<string | symbol, (...a: unknown[]) => unknown>)[prop](...args);
      }
      return () => fallback(String(prop));
    },
  });
}

/** 判断某个 RPC 端点是否属于已禁用的功能块，返回被禁用的功能名或 null。 */
export function disabledFeatureForEndpoint(core: QqbotCore, endpoint: string): FeatureName | null {
  if (endpoint.startsWith("ai.")) {
    return core.features.has("group") || core.features.has("guild") ? null : "group";
  }
  for (const [feature, prefixes] of Object.entries(FEATURE_RPC_PREFIXES) as Array<
    [Exclude<FeatureName, "core">, readonly string[]]
  >) {
    if (prefixes.some((prefix) => endpoint.startsWith(prefix)) && !core.features.has(feature)) {
      return feature;
    }
  }
  return null;
}
