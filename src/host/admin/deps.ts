/**
 * 管理服务各域的公共依赖。
 *
 * 端点原来全塞在 createAdminService 的一个闭包里（1,500 行、118 个 switch 分支），
 * 按域拆分后每个 handler 模块只拿到这份 deps，彼此不互相导入 —— 域之间唯一的
 * 耦合点就是这里，加依赖要显式写进来。
 */
import type { AdminServiceContext } from "./admin.js";
import type { BotRuntimeManager, BotRuntime } from "../bots.js";
import type { GlobalConfig, StoredBot } from "../infra/store-file.js";
import type { ScheduleStore, ScheduleEntry, Scheduler } from "../schedule/schedule.js";
import type { ScriptGenerator } from "../schedule/script-gen.js";
import type { QrLoginManager } from "../qq/qr-login.js";
import type { AiOpsService } from "../ai-ops/service.js";
import type { ModerationService } from "../moderation/service.js";
import type { JoinApprovalService } from "../join-approval/service.js";
import type { GuildModerationService } from "../guild-moderation/service.js";
import type { GuildReplyService } from "../guild-reply/service.js";
import type { GuildKeywordService } from "../guild-keyword-mod/service.js";
import type { ChatMemoryStore } from "../infra/memory.js";

export interface AdminDeps {
  ctx: AdminServiceContext;
  bots: BotRuntimeManager;
  gconf: GlobalConfig;
  schedules: ScheduleStore;
  scheduler?: Scheduler;
  scriptGen?: ScriptGenerator;
  qr: QrLoginManager;
  logger: Pick<Console, "info" | "warn" | "error">;
  runtimeReady: () => boolean;
  /** AppID 脱敏：保留前 4 与后 4 位。 */
  maskAppId: (appId: string) => string;
  /** 主机器人 appId。 */
  primaryAppId: () => string;
  /** 单机器人可序列化摘要（bots.list / status 共用）。 */
  botSummary: (bot: BotRuntime) => Record<string, unknown>;
  /** 归档端点用的 appId 兜底解析（缺省落到主机器人）。 */
  archiveAppId: (payload: { appId?: unknown }) => string;
  /** QQ 客户端机器人（appId 缺省为主机器人）：平台域与频道域共用。 */
  platformBot: (appId: unknown) => BotRuntime | null;
  /** 行为配置白名单（供 config 相关端点遍历）。 */
  botConfigFields: readonly string[];
  /** 每聊天长期记忆（记忆管理页列举 / 删除 / 清空）。 */
  memory?: ChatMemoryStore;
  /** AI 操作助手（日志 / 用量）。 */
  aiOps?: AiOpsService;
  /** AI 群规审核服务。 */
  moderation?: ModerationService;
  /** 入群 AI 自动审批服务。 */
  joinApproval?: JoinApprovalService;
  /** 频道 AI 接管 / 自动回帖 / 违规词服务（保留频道能力时使用）。 */
  guildModeration?: GuildModerationService;
  guildReply?: GuildReplyService;
  guildKeyword?: GuildKeywordService;
}

export type { AdminServiceContext, BotRuntime, StoredBot, ScheduleEntry, GlobalConfig };