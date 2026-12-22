/**
 * dsh-qqbot — 把多个 QQ 官方机器人（WebSocket 长连接）接入本机 DeepSeek Harness。
 *
 * 多机器人架构：
 *  - bots.json 保存多个机器人（各自凭据 + 独立行为配置），全部 enabled 的机器人**同时连接**；
 *  - 每个机器人各自持一套运行状态 / API 客户端 / WebSocket 连接 / 归档器，互不干扰；
 *  - 同一条群消息会被每个在该群里的机器人各自判定、各自回复（冷却与群缓冲也各自独立）；
 *  - 主动消息 / 定时消息按归属机器人发送，未指定时落入「主机器人」。
 *
 * 能力：
 *  - QQ WebSocket 接收源（本机主动拨出网关，无需公网回调）→ webhookRuntime 会话；
 *  - 群全量消息（价值过滤）+ 群 AT + 单聊，统一会话入口；
 *  - 会话复用、聊天内命令、回复泵（Markdown 优先）；
 *  - 扫码 / 手动登录，凭据落盘并热生效（热重建对应 WS 连接）；
 *  - 设置界面：dsh 设置页「QQ 机器人」（connection.rpc 通道）。
 */
import type { Context } from "@deepseek-ai/cordis";
import { loadConfiguredModels, type ModelOption } from "./admin/catalogs.js";
import { createAdminService } from "./admin/admin.js";
import { credentialRef } from "@deepseek-ai/dsh-credentials";
import { QrLoginManager } from "./qq/qr-login.js";
import { createQqRule } from "./messaging/rule.js";
import { QqWebhookRuntime, webhookRuleId } from "./webhook-runtime.js";
import { resolveChatTarget, sessionIdOf } from "./messaging/state.js";
import { recordTokenChat, recordTokenUsage } from "./infra/token-usage.js";
import { ModerationService } from "./moderation/service.js";
import { JoinApprovalService } from "./join-approval/service.js";
import { installReplyPump } from "./messaging/reply.js";
import { makeQqbotRoutes } from "./admin/routes.js";
import { registerRpcChannel, type RpcFence, type RpcChannelOptions } from "./admin/rpc-channel.js";
import { createWsHub, WS_EVENT_BOTS_CHANGED, WS_EVENT_SCHED_SEND } from "./admin/ws-hub.js";
import { BotRuntimeManager, type BotRuntime } from "./bots.js";
import { loadGlobalConfig, saveCredentials, upsertBot, type StoredBot, type StoredCredentials } from "./infra/store-file.js";
import {
  MAX_SCHEDULES_PER_CHAT,
  ScheduleStore,
  Scheduler,
  gateSkipReason,
  type ScheduleBus,
  type ScheduleEntry,
  type ScheduleSkipResult,
} from "./schedule/schedule.js";
import {
  runCommand,
  formatCommandResult,
  composeParsePrompt,
  composeContractBlock,
  composeVerifyPrompt,
  normalizeScriptCommand,
} from "./schedule/command-runner.js";
import { createUserMessage } from "@deepseek-ai/dsh-llm";
import { runScheduledAction } from "./schedule/schedule-actions.js";
import { createScriptGenerator, type ScriptGenerator, type ScriptGenLlm } from "./schedule/script-gen.js";
import { sanitizeOutgoingText } from "./messaging/sanitize.js";
import { registerQqbotTools } from "./chat/tools.js";
import { ChatMemoryStore } from "./infra/memory.js";
import { createChatVisibility } from "./infra/chat-visibility.js";
import { createReplySender } from "./messaging/reply.js";
import { createDirectChat } from "./messaging/direct-chat.js";
import { createGroupValueJudge } from "./infra/value-judge.js";
import { pruneArchive } from "./infra/archive.js";
import { Outbox } from "./messaging/outbox.js";
import { QuotaTracker } from "./infra/quota.js";
import { handleRawEvent } from "./messaging/events.js";
import { GuildModerationService } from "./guild-moderation/service.js";
import { GuildReplyService } from "./guild-reply/service.js";
import { GuildKeywordService } from "./guild-keyword-mod/service.js";
import { AiOpsService } from "./ai-ops/service.js";
import type { ApprovalInteractionEvent } from "./messaging/approval.js";
import { decisionToOutcome, describeApprovalRequest, type ApprovalOutcome } from "./messaging/approval.js";
import { skipAnswer, type UserQuestionItem } from "./messaging/user-question.js";
import { botRoleInGroup } from "./qq/group-role.js";
import { effectiveReplyLimit } from "../shared/passive-reply.js";
import { configForGroup, type QqbotConfig } from "../shared/config.js";
import { SILENT_MARKER, isSilentReply, type PassiveReplyRecord, type ReplyTarget } from "../shared/types.js";

export const name = "qqbot";

/** 运行时 Agent 注册表（会话复用与 /stop /steer）。 */
interface QqAgentRegistry {
  get(id: string): import("@deepseek-ai/dsh-agent").Agent | undefined;
}

/** webhook 运行时（宿主或插件内置的 ctx.webhookRuntime）。 */
interface WebhookRuntimeLike {
  register(rule: unknown): (() => void | Promise<void>) | Promise<() => void | Promise<void>>;
  dispatch(delivery: unknown): void;
}

/** webhook 运行时 + 规则 id 构造器（优先宿主服务，缺失时用插件内置实现）。 */
interface WebhookRuntimeBundle {
  runtime: WebhookRuntimeLike;
  WebhookRuleId: (name: string) => string;
}

/** 已对某个 context 动态注册过运行时：重试时只等它就绪，避免重复创建同名 Service。 */
const pluginAttempted = new WeakSet<object>();

/**
 * 取 webhook 运行时：
 *  1. 宿主已启用 @deepseek-ai/dsh-webhook → 直接用它的服务；
 *  2. 否则动态注册插件内置的等价运行时（不再依赖外部包，宿主升级也不会丢）；
 *  3. 内置注册失败 → 返回 null，插件以「无会话」降级模式运行（设置界面与 HTTP 端点仍可用）。
 *
 * quiet=true 用于后台重试：首次调用已给出完整日志，重试时只静默等待服务就绪。
 */
async function resolveWebhookRuntime(
  ctx: Context,
  logger: Pick<Console, "info" | "warn" | "error">,
  options: { quiet?: boolean } = {},
): Promise<WebhookRuntimeBundle | null> {
  const host = ctx as unknown as {
    get?(name: string, strict?: boolean): unknown;
    plugin?(entry: unknown): unknown;
  };
  const existing = host.get?.("webhookRuntime", false);
  if (existing) return { runtime: existing as WebhookRuntimeLike, WebhookRuleId: webhookRuleId };

  // 不 await fiber：若注入依赖晚到，await 会把整个 apply 卡死。
  // 只动态注册一次，之后靠轮询与后台重试等服务就绪。
  if (!pluginAttempted.has(ctx) && typeof host.plugin === "function") {
    pluginAttempted.add(ctx);
    void Promise.resolve(host.plugin(QqWebhookRuntime)).catch((error) => {
      if (!options.quiet) logger.warn("[dsh-qqbot] 注册内置 webhook 运行时失败:", error);
    });
  }
  for (let i = 0; i < 20; i += 1) {
    const loaded = host.get?.("webhookRuntime", false);
    if (loaded) return { runtime: loaded as WebhookRuntimeLike, WebhookRuleId: webhookRuleId };
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  if (!options.quiet) {
    logger.error(
      "[dsh-qqbot] 内置 webhook 运行时未能就绪，QQ 消息将被丢弃（不会创建会话、不会回复）。"
      + "请重启 dsh web；可用 GET /qqbot/status 的 runtimeReady 确认状态。",
    );
  }
  return null;
}

export const inject = ["connection", "webServer", "agents", "agentPresets", "permissionPresets"];

export async function apply(ctx: Context, entryConfig: Partial<QqbotConfig>) {
  const logger = (() => {
    const raw = (ctx as unknown as { logger?: unknown }).logger;
    if (typeof raw === "function") {
      return (raw as (name: string) => Pick<Console, "info" | "warn" | "error">)("dsh-qqbot");
    }
    return console as Pick<Console, "info" | "warn" | "error">;
  })();

  const gconf = await loadGlobalConfig();
  // 全局 adminToken 实时引用（设置界面可改，立即生效）。
  const adminToken = () => gconf.adminToken ?? "";

  // 宿主 Preset 服务（把配置里的 Preset 名解析成宿主真实 id）。
  const hostPresetServices = ctx as unknown as {
    agentPresets?: { resolve(id?: string): Promise<{ id: string }> };
    permissionPresets?: { defaultPreset: string; resolve(name: string): unknown };
  };

  /** 按机器人配置解析会话 Preset；失败时返回空串（禁止建会话）。 */
  const resolvePresets = async (config: QqbotConfig): Promise<{ agentPreset: string; permissionPreset: string }> => {
    let agentPreset = "";
    let permissionPreset = "";
    try {
      if (config.agentPreset) {
        await hostPresetServices.agentPresets?.resolve(config.agentPreset);
        agentPreset = config.agentPreset;
      } else {
        agentPreset = (await hostPresetServices.agentPresets?.resolve())?.id ?? "";
      }
    } catch (error) {
      logger.error(`[dsh-qqbot] Agent Preset "${config.agentPreset || "<宿主默认>"}" 解析失败:`, error);
    }
    try {
      if (config.permissionPreset) {
        hostPresetServices.permissionPresets?.resolve(config.permissionPreset);
        permissionPreset = config.permissionPreset;
      } else {
        permissionPreset = hostPresetServices.permissionPresets?.defaultPreset ?? "";
      }
    } catch (error) {
      logger.error(`[dsh-qqbot] 权限 Preset "${config.permissionPreset || "<宿主默认>"}" 解析失败:`, error);
    }
    if (agentPreset && permissionPreset) {
      logger.info(`[dsh-qqbot] 会话 Preset：agent=${agentPreset}, permission=${permissionPreset}`);
    } else {
      logger.warn(
        `[dsh-qqbot] 会话 Preset 解析不完整（agent=${agentPreset || "无"}, permission=${permissionPreset || "无"}），对应机器人将无法创建会话`,
      );
    }
    return { agentPreset, permissionPreset };
  };

  /** 按机器人解析 AppSecret：secretEnv（凭据引用）优先，失败回退明文。 */
  const resolveSecret = async (stored: StoredBot): Promise<string> => {
    if (stored.config.secretEnv) {
      try {
        const credentials = (ctx as unknown as {
          credentials?: { resolve(ref: string): Promise<{ value: string } | undefined> };
        }).credentials;
        const resolved = await credentials?.resolve(credentialRef(stored.config.secretEnv));
        if (resolved?.value) return resolved.value;
        logger.warn(`[dsh-qqbot] 凭据引用 ${stored.config.secretEnv} 未解析到值，回退到明文 AppSecret`);
      } catch (error) {
        logger.warn("[dsh-qqbot] 凭据引用解析失败，回退到明文:", error);
      }
    }
    if (!stored.appSecret) {
      throw new Error(`机器人 ${stored.appId} 的 AppSecret 不可用：请扫码登录、在设置中填写，或配置 secretEnv`);
    }
    return stored.appSecret;
  };

  // 定时消息：store + 30s 调度循环（按归属机器人发送）。
  // 单群/单聊定时条数上限按机器人配置解析（bots.json scheduleMaxPerChat；未启用的机器人回落默认值）。
  const schedules = new ScheduleStore(logger, (appId) => {
    const bot = (appId ? bots.get(appId) : undefined) ?? bots.primary();
    return bot?.config?.scheduleMaxPerChat ?? MAX_SCHEDULES_PER_CHAT;
  });
  await schedules.load();
  /** 按机器人 appId 解析当前选择的模型（设置页配置）；AI 脚本生成与定时任务加工/校验共用。 */
  const resolveModelSel = (appId?: string): { provider: string; model: string } | undefined => {
    const bot = (appId ? bots.get(appId) : undefined) ?? bots.primary();
    const m = bot?.config.model;
    return m && typeof m === "object" ? { provider: m.provider, model: m.model } : undefined;
  };
  /** 取宿主 LLM 流式服务（可能尚未就绪）。 */
  const getHostLlm = (): ScriptGenLlm | undefined => {
    const host = ctx;
    const llm = (typeof host.get === "function" ? host.get("llm") : undefined) ?? host.llm;
    return llm as unknown as ScriptGenLlm | undefined;
  };
  /**
   * 非会话链路（直连 / 定时脚本生成）的 token 用量统一入口。
   * 这两条链路不经过 session/event，宿主 stream 直接吐 usage chunk，需在此补记。
   * 失败绝不影响主流程。
   */
  const recordOutOfSessionUsage = (appId: string | undefined, chatKey: string, usage: unknown): void => {
    try {
      const bot = (appId ? bots.get(appId) : undefined) ?? bots.primary();
      if (!bot) return;
      recordTokenUsage(bot.state.tokenDaily, usage);
      recordTokenChat(bot.state.tokenChats, chatKey, usage);
    } catch (error) {
      logger.warn("[dsh-qqbot] 非会话 token 用量记录失败（不影响主流程）:", error instanceof Error ? error.message : error);
    }
  };
  // AI 群规审核服务：共享同一份 LLM 服务与模型选择，按群配置启用。
  const moderationService = new ModerationService(
    { getLlm: getHostLlm, resolveModel: resolveModelSel },
    logger,
  );
  // 入群 AI 自动审批服务：共享同一份 LLM 服务与模型选择，按群配置启用。
  const joinApprovalService = new JoinApprovalService(
    { getLlm: getHostLlm, resolveModel: resolveModelSel },
    logger,
  );
  // 频道 AI 接管服务：共享同一份 LLM 服务与模型选择，按频道配置启用。
  const guildModerationService = new GuildModerationService(
    { getLlm: getHostLlm, resolveModel: resolveModelSel },
    logger,
  );
  // 频道 AI 自动回帖服务：新帖/评论@由频道事件直接触发，与审核服务独立配置。
  const guildReplyService = new GuildReplyService(
    { getLlm: getHostLlm, resolveModel: resolveModelSel },
    logger,
  );
  // 频道违规词自动处置服务：本地词表匹配（零模型调用），命中即禁言+删除，与 AI 审核独立配置。
  const guildKeywordService = new GuildKeywordService(logger);
  // AI 操作助手：群聊 / 频道管理对话框用。本地解析优先，LLM 仅在无法理解时做一次极短路由。
  const aiOpsService = new AiOpsService({
    getLlm: getHostLlm,
    resolveModel: resolveModelSel,
    getBots: () => bots,
    moderation: moderationService,
    joinApproval: joinApprovalService,
    guildModeration: guildModerationService,
    guildReply: guildReplyService,
    logger,
  });
  // tool 模式 AI 脚本生成器：genPrompt 非空的任务由它生成脚本并回填命令。
  const scriptGen: ScriptGenerator = createScriptGenerator({
    store: schedules,
    resolveModel: resolveModelSel,
    getLlm: getHostLlm,
    onUsage: (appId, usage) => recordOutOfSessionUsage(appId, "system:schedule", usage),
    logger,
  });
  // 主动消息每日配额：**按机器人分池**（各机器人独立额度与用量，互不挤占）。
  // 未指定 appId 时回落主机器人（与 quota.ts 的 __primary__ 池语义一致）。
  const quota = new QuotaTracker(logger, (appId) => {
    const bot = (appId ? bots.get(appId) : undefined) ?? bots.primary();
    return bot?.config.quotaPerDay ?? 50;
  });
  /**
   * 定时任务派发时的提示词前缀。
   * 关键作用是把身份讲对：定时任务是「到点自动触发的自主任务」，
   * 不是「用户刚刚 @ 了你」——否则模型会以为有人在等它实时回答，
   * 既不会主动去取数加工，也不会在无事可报时闭嘴。
   */
  const scheduledPromptFor = (instruction: string, entry: ScheduleEntry): string => {
    const contract = composeContractBlock(entry);
    const lines = [
      "【定时任务·自动触发】下面这段是到点自动执行的任务指令，不是用户刚刚发来的消息，此刻没有人在等你即时回答。",
      "请自行完成它：需要数据就调用工具去取（执行命令、读写文件、访问接口等），把取到的数据处理成适合直接发到 QQ 的最终内容，再给出回复。",
    ];
    if (contract) {
      lines.push(contract, "请先按「通知条件」分诊：不满足条件时本次不要发送，直接静默。");
    }
    if (entry.verify) {
      lines.push(
        "发送前先自查：草稿是否满足任务目标与通知条件？是否准确、无编造、无内部字样（命令/脚本/工具/定时任务）？不达标就保持静默。"
      );
    }
    lines.push(
      "输出要求：只输出最终要发出去的那段内容本身——不要复述任务要求，不要出现「定时任务」「工具」「脚本」「命令」等字样，不要解释你的分析过程，不要用 Markdown 标题。",
      `如果你判断本次没有值得发送的内容（例如数据无变化、条件不满足、没有任何异常），只输出 ${SILENT_MARKER}，不要附带任何其它文字。`,
      "",
      "任务指令：",
      instruction
    );
    return lines.join("\n");
  };
  /**
   * 定时任务的一次性模型调用（宿主直连 LLM，无工具、无会话）。
   * 用于 tool 模式的「分诊 / 加工 / 自校验」——此时数据已由命令取到，
   * 只需模型判断与改写，不需要给模型工具权限（Exec 与 AgentTurn 分离）。
   */
  const runScheduledAi = async (entry: ScheduleEntry, prompt: string): Promise<string> => {
    const llm = getHostLlm();
    if (!llm || typeof llm.stream !== "function") throw new Error("宿主 LLM 服务不可用，无法进行 AI 加工/校验");
    const sel = resolveModelSel(entry.appId);
    if (!sel) throw new Error("该机器人未配置模型，无法进行 AI 加工/校验");
    const stream = llm.stream({
      provider: sel.provider,
      model: sel.model,
      system:
        "你是定时任务的内容加工与质检助手。严格按用户要求，只输出最终要发送到 QQ 的正文；不解释过程，不使用 Markdown 标题。",
      messages: [
        createUserMessage({ content: [{ type: "text", text: prompt }], source: { kind: "user" } }),
      ],
      temperature: 0.3,
    });
    let out = "";
    for await (const chunk of stream) {
      if (chunk.type === "text-delta") out += chunk.text ?? "";
    }
    return out.trim();
  };
  // AI 模式定时任务：把 prompt 当作合成事件注入 webhookRuntime，
  // 机器人在目标聊天创建会话生成内容并回复（回复走主动消息通道，消耗配额）。
  // 返回 deliveryId 供测试执行等待真实投递结果。
  // silentOk=true：允许模型输出静默标记放弃本次发送（见 SILENT_MARKER）。
  const dispatchPrompt = (bot: BotRuntime, entry: ScheduleEntry, text: string, opts: { silentOk?: boolean } = {}): string => {
    if (!runtime) throw new Error("webhook 运行时不可用，AI 定时任务无法创建会话");
    const eventId = `sched-${entry.id}-${Date.now()}`;
    const deliveryId = `qqws:${eventId}`;
    const isGroup = entry.scope === "group";
    // 合成事件绕过真实 websocket 入口，必须手动登记 deliveryId→bot 映射，
    // 否则 reply pump 的 botForDelivery 解析失败 → 会话不绑定 → 消息永不发送。
    bots.registerDelivery(deliveryId, bot.appId);
    runtime.dispatch({
      kind: "qq",
      source: bot.config.source,
      deliveryId,
      event: {
        eventType: isGroup ? "GROUP_AT_MESSAGE_CREATE" : "C2C_MESSAGE_CREATE",
        payload: {
          op: 0,
          id: eventId,
          t: isGroup ? "GROUP_AT_MESSAGE_CREATE" : "C2C_MESSAGE_CREATE",
          d: {
            id: eventId,
            content: text,
            timestamp: new Date().toISOString(),
            ...(isGroup ? { group_openid: entry.openid } : {}),
            author: isGroup
              ? { member_openid: entry.createdBy || "scheduler", username: "定时任务" }
              : { user_openid: entry.openid, username: "定时任务" },
            __scheduled: true,
            __scheduleId: entry.id,
            __atEveryone: isGroup && entry.atEveryone === true,
            __silentOk: opts.silentOk === true,
          },
        },
        botAppId: bot.appId,
      },
      receivedAt: Date.now(),
    } as never);
    return deliveryId;
  };
  /** 群聊任务勾选 @全体时，在最终正文前注入平台标记。 */
  const withAtEveryone = (entry: ScheduleEntry, text: string): string =>
    entry.atEveryone === true && entry.scope === "group" ? `<qqbot-at-everyone />${text}` : text;
  const generateAndSend = async (entry: ScheduleEntry, bot: BotRuntime): Promise<string> => {
    // content 由「死句子」升级为「任务指令」：模型可自行取数、加工，并决定是否发送。
    return dispatchPrompt(bot, entry, scheduledPromptFor(entry.content, entry), { silentOk: true });
  };
  // tool 模式：一条「取数 → 加工 → 门控 → 投递」的确定性流水线
  // （旧的动作注册表调用仍兼容）。返回 skipped 时表示本次未投递，由调度层归还预扣配额。
  const executeTool = async (entry: ScheduleEntry, bot: BotRuntime): Promise<ScheduleSkipResult | void> => {
    if (!entry.command && entry.tool) {
      await runScheduledAction(entry.tool, entry.args, { bot, scope: entry.scope, openid: entry.openid, logger });
      return;
    }
    const raw = entry.command?.trim();
    // 脚本还在后台生成（保存后异步回填 command）：这轮先跳过，别记成「未配置命令」的失败，
    // 生成完成后下一次触发自然就能跑。
    if (!raw && String((entry as { genStatus?: string }).genStatus ?? "") === "pending") {
      return { skipped: true, reason: "脚本仍在生成中，本次先跳过" };
    }
    if (!raw) throw new Error("该定时任务未配置要执行的命令");
    const command = normalizeScriptCommand(raw) ?? raw;
    if (command !== raw) {
      logger.info(`[dsh-qqbot] 定时任务命令已按扩展名自动改写：${raw} → ${command}`);
      entry.command = command;
    }
    const result = await runCommand(command, {
      cwd: entry.cwd,
      ...(entry.timeoutMs ? { timeoutMs: entry.timeoutMs } : {}),
      ...(entry.env ? { env: entry.env } : {}),
    });
    logger.info(
      `[dsh-qqbot] 定时任务命令执行完毕 ok=${result.ok} exit=${result.exitCode ?? "-"} ${Math.round(result.durationMs)}ms → ${entry.scope}:${entry.openid}`
    );
    const output = result.stdout.trim();
    if (!result.ok || output.length === 0) {
      const reason = !result.ok
        ? result.stdout.trim() || result.stderr.trim() || result.error || `命令执行失败（退出码 ${result.exitCode ?? "?"}）`
        : "脚本执行成功但无输出内容";
      entry.lastError = reason;
      throw new Error(reason);
    }
    // ① 取数完成 → ② 发送门控：没实质产出 / 与上次一致，直接拦下，
    //    连后续的 AI 加工都不必做（省一次模型调用，也不占主动消息配额）。
    const collected = formatCommandResult(result);
    const skipReason = gateSkipReason(entry, collected);
    if (skipReason) return { skipped: true, reason: skipReason };
    // ③ 加工 + 分诊：raw 直通 / ai 走「分诊 → 加工 →（可选）自校验」流水线。
    //    ai 分支由宿主直连模型完成（数据已由命令取到，无需给模型工具权限），
    //    产出正文或静默标记；静默/不达标时返回 skipped，由调度层归还预扣配额。
    if (entry.resultMode === "ai") {
      const contract = composeContractBlock(entry);
      const draft = await runScheduledAi(
        entry,
        composeParsePrompt(command, result, { instruction: entry.parsePrompt, allowSilent: true, contract })
      );
      if (!draft) return { skipped: true, reason: "AI 加工结果为空，已跳过发送" };
      if (isSilentReply(draft)) return { skipped: true, reason: "AI 分诊判定本次无需发送" };
      let finalText = draft;
      if (entry.verify) {
        const checked = await runScheduledAi(entry, composeVerifyPrompt(command, draft, contract));
        if (isSilentReply(checked)) return { skipped: true, reason: "自校验判定本次无需发送" };
        if (checked) finalText = checked;
      }
      const text = sanitizeOutgoingText(finalText, { enabled: bot.config.sanitizeReplies });
      if (!text) return { skipped: true, reason: "加工结果经净化后为空，已跳过发送" };
      await bot.client.sendText({ scope: entry.scope, openid: entry.openid }, withAtEveryone(entry, text));
      return;
    }
    await bot.client.sendText(
      { scope: entry.scope, openid: entry.openid },
      withAtEveryone(entry, sanitizeOutgoingText(collected, { enabled: bot.config.sanitizeReplies }))
    );
  };
  // WebSocket 推送中枢：机器人增删 / 连接状态变化、定时任务到点触发结果时通知设置界面
  // （替代客户端轮询）。端点 ws://<host>/qqbot-settings/events，与 RPC 共用鉴权栅栏。
  const wsHub = createWsHub({ logger });

  const scheduler = new Scheduler({
    store: schedules,
    // 区分「未指定 appId」（回落主机器人）与「指定了但机器人不存在/已删除」（返回 undefined，
    // 由调度器记为「机器人不可用」并跳过）——否则定时任务会拿主机器人向目标发送，身份错乱。
    resolveBot: (appId?: string) => (appId ? bots.get(appId) : bots.primary()),
    quota,
    generateAndSend,
    executeTool,
    logger,
    // 宿主会话总线：测试执行时监听 session/event 等待真实投递结果
    //（cordis ctx 运行时有 on/off，静态类型缺 off，此处断言）。
    bus: ctx as unknown as ScheduleBus,
    // 到点触发结果 → 客户端后台任务面板（文件工作台底部任务按钮）。
    onSendEvent: (info) => wsHub.broadcast(WS_EVENT_SCHED_SEND, info),
  });
  scheduler.start();
  // 启动时把遗留的「脚本生成中」任务重新入队（上次进程中断的补偿）。
  scriptGen.flushPending();

  // 每聊天长期记忆 + 投递出箱（可靠性）。
  const memory = new ChatMemoryStore(logger);
  const outbox = new Outbox(logger);
  // 出箱重投循环：每 60s 一轮（发送失败的内容走主动消息通道补发）。
  const outboxTimer = setInterval(() => {
    void outbox.flush(async (item) => {
      const bot = bots.get(item.appId);
      if (!bot) throw new Error(`机器人 ${item.appId} 不可用`);
      if (!(await quota.tryConsume(1, item.appId))) throw new Error("主动消息配额不足，稍后重试");
      await bot.client.sendText({ scope: item.scope, openid: item.openid }, item.content);
      bot.state.counters.proactive += 1;
    }).then(({ sent }) => {
      if (sent > 0) logger.info(`[dsh-qqbot] 出箱重投完成：补发 ${sent} 条`);
    }).catch(() => { /* flush 内部已处理 */ });
  }, 60_000);
  outboxTimer.unref?.();

  // webhook 运行时（先占位，机器人事件回调里使用；启动或后台重试成功后赋值）。
  let runtime: WebhookRuntimeLike | null = null;
  let disposeRule: (() => void | Promise<void>) | undefined;
  /** 运行时缺失时的自愈定时器：包恢复或服务晚到后自动接管消息链路。 */
  let runtimeRetryTimer: ReturnType<typeof setInterval> | null = null;
  let runtimeRetryCount = 0;
  /** 降级期间「事件已丢弃」告警限流（每 60s 一条）。 */
  let runtimeDropWarnAt = 0;

  // 多机器人运行时管理器：所有机器人 / 连接 / 状态的中枢。
  const bots = new BotRuntimeManager({
    logger,
    entryConfig,
    adminToken,
    resolveSecret,
    resolvePresets,
    onBotsChanged: () => wsHub.broadcast(WS_EVENT_BOTS_CHANGED),
    onEvent: (bot, eventType, payload, deliveryId) => {
      if (!runtime) {
        if (Date.now() - runtimeDropWarnAt > 60_000) {
          runtimeDropWarnAt = Date.now();
          logger.error(
            "[dsh-qqbot] webhook 运行时不可用，收到的 QQ 消息已被丢弃（不会创建会话、不会回复）。"
            + "请重启 dsh web；详见 GET /qqbot/status 的 runtimeReady。"
          );
        }
        return;
      }
      try {
        runtime.dispatch({
          kind: "qq",
          source: bot.config.source,
          deliveryId,
          event: { eventType, payload, botAppId: bot.appId },
          receivedAt: Date.now(),
        } as never);
      } catch (error) {
        // dispatch 同步抛错（delivery 校验失败等）时清掉等待绑定的记录，别留悬挂 pending。
        bot.state.pending.delete(deliveryId);
        bot.state.counters.errors += 1;
        logger.error("[dsh-qqbot] 事件分发失败:", error);
      }
    },
    onRawEvent: (bot, eventType, data) => {
      // 违规词自动处置：私域 MESSAGE_CREATE + 论坛 FORUM_*（本地匹配，零模型调用）。
      if (eventType === "MESSAGE_CREATE") {
        void guildKeywordService.reviewChannelMessage(bot, data).catch((error) => {
          logger.warn("[dsh-qqbot] 违规词处置失败:", error instanceof Error ? error.message : error);
        });
      } else if (GuildKeywordService.handlesForum(eventType)) {
        void guildKeywordService.reviewForum(bot, eventType, data).catch((error) => {
          logger.warn("[dsh-qqbot] 违规词论坛处置失败:", error instanceof Error ? error.message : error);
        });
      }
      // 频道自动回帖：私域 MESSAGE_CREATE + 论坛 FORUM_*（SDK 未归一化为 message）。
      if (eventType === "MESSAGE_CREATE") {
        void guildReplyService.handleChannelMessage(bot, data).catch((error) => {
          logger.warn("[dsh-qqbot] 频道新帖回帖失败:", error instanceof Error ? error.message : error);
        });
        return;
      }
      if (GuildReplyService.handles(eventType)) {
        void guildReplyService.handleForumEvent(bot, eventType, data).catch((error) => {
          logger.warn("[dsh-qqbot] 论坛回帖失败:", error instanceof Error ? error.message : error);
        });
        return;
      }
      void handleRawEvent(bot, eventType, data).then((outcome) => {
        if (outcome.handled) {
          logger.info(`[dsh-qqbot] 事件 ${eventType} 已处理（机器人 ${bot.appId}${outcome.note ? `：${outcome.note}` : ""}）`);
        } else if (outcome.note) {
          logger.warn(`[dsh-qqbot] 事件 ${eventType} 处理未完成（机器人 ${bot.appId}）：${outcome.note}`);
        }
      }).catch((error) => {
        logger.error(`[dsh-qqbot] 事件 ${eventType} 处理失败:`, error);
      });
    },
    onGuildMessage: (bot, message) => {
      // 违规词自动处置（本地词表，零模型调用）；命中即禁言+删除，与 AI 审核并行独立。
      void guildKeywordService.reviewMessage(bot, message).catch((error) => {
        logger.warn("[dsh-qqbot] 违规词处置失败:", error instanceof Error ? error.message : error);
      });
      void guildModerationService.review({
        bot,
        guildId: message.guildId ?? "",
        channelId: message.channelId ?? "",
        messageId: message.messageId ?? "",
        sender: message.senderId ?? "",
        senderName: message.senderName ?? "",
        content: message.content ?? "",
      }).catch((error) => {
        logger.warn("[dsh-qqbot] 频道 AI 接管处理失败:", error instanceof Error ? error.message : error);
      });
      void guildReplyService.handleMessage(bot, {
        guildId: message.guildId ?? "",
        channelId: message.channelId ?? "",
        messageId: message.messageId ?? "",
        sender: message.senderId ?? "",
        senderName: message.senderName ?? "",
        content: message.content ?? "",
        rawEventType: message.rawEventType,
        raw: message.raw,
      }).catch((error) => {
        logger.warn("[dsh-qqbot] 频道 AI 回帖失败:", error instanceof Error ? error.message : error);
      });
    },
    onReady: (appId, data) => {
      const user = (data && typeof data === "object" ? data as { user?: { id?: unknown } } : {}).user;
      guildReplyService.setBotUser(appId, user?.id);
    },
    onInteraction: (bot, event) => {
      // 审批与交互提问共用 INTERACTION_CREATE，靠各自的 data 前缀区分，先审批后提问。
      void bot.approvals.handleInteraction(event as ApprovalInteractionEvent)
        .then(async (consumedByApproval) => {
          if (consumedByApproval) return;
          const consumedByQuestion = await bot.questions.handleInteraction(event as ApprovalInteractionEvent);
          if (!consumedByQuestion) {
            logger.info(`[dsh-qqbot] 按钮回调未命中任何待决审批/提问（机器人 ${bot.appId}）`);
          }
        })
        .catch((error) => {
          logger.error("[dsh-qqbot] 按钮回调处理失败:", error);
        });
    },
  });

  // token 用量采集：宿主每个 step 提交一条 assistant/message 事件，data.usage 是
  // 宿主 dsh-llm 的 TokenUsage（inputTokens/outputTokens/cacheReadTokens/...）。
  // 一个 turn 可能多条 step，逐条累加；按 sessionId 反查归属机器人后记入其 state。
  // 事件监听绝不抛错——用量统计失败不能影响会话主流程。
  const tokenBus = ctx as unknown as {
    on(event: "session/event", listener: (session: unknown, event: { type: string; data?: unknown }) => void): unknown;
    off(event: "session/event", listener: (session: unknown, event: { type: string; data?: unknown }) => void): unknown;
  };
  const onTokenSessionEvent = (session: unknown, event: { type: string; data?: unknown }) => {
    if (event?.type !== "assistant/message") return;
    try {
      const usage = (event.data as { usage?: unknown } | undefined)?.usage;
      if (!usage || typeof usage !== "object") return; // 模型未上报用量 → 不记，UI 据此显示「未上报」
      const sid = sessionIdOf(session);
      if (!sid) return;
      const bot = bots.findBySession(sid);
      if (!bot) return; // 直连模式 / 未绑定会话无归属，跳过
      recordTokenUsage(bot.state.tokenDaily, usage);
      // 会话维度：按绑定记录的 scope:openid 归档，反查不到则归到 system:unknown。
      const target = resolveChatTarget(bot.state, sid);
      const chatKey = target ? `${target.scope}:${target.openid}` : "system:unknown";
      recordTokenChat(bot.state.tokenChats, chatKey, usage);
    } catch (error) {
      logger.warn("[dsh-qqbot] token 用量采集失败（不影响会话）:", error instanceof Error ? error.message : error);
    }
  };
  tokenBus.on("session/event", onTokenSessionEvent);

  // dsh 聊天列表显隐控制（按机器人 hideInDshChat 开关生效）。
  const chatVisibility = createChatVisibility(ctx, logger);
  // 直连模式：复用回复泵的分片/引用/净化/出箱链路，但不建 dsh 会话。
  const directReplySender = createReplySender({
    quota,
    outbox,
    logger,
    onScheduleSilent: (scheduleId, reason) => schedules.markSkipped(scheduleId, reason),
    archiveReply: (bot, record, text) => {
      void bot.archiver.append({
        kind: "reply",
        chat: record.chatKey,
        content: text.slice(0, 2000),
        note: "direct",
      });
    },
  });
  const directChat = createDirectChat({
    getLlm: getHostLlm,
    resolveModel: resolveModelSel,
    memory,
    logger,
    sendReply: (bot, record, text) => directReplySender(bot, record, text),
    onUsage: (bot, chatKey, usage) => recordOutOfSessionUsage(bot.appId, chatKey, usage),
  });
  // 群消息 AI 价值判断（失败时由规则层回退本地评分）。
  const groupValueJudge = createGroupValueJudge({
    getLlm: getHostLlm,
    resolveModel: resolveModelSel,
    logger,
  });

  /**
   * 兜底反查：不依赖会话 id 的字面值，而是拿请求里的 agent 去**已知会话的 agent 实例**
   * 上对对象身份（`ctx.agents.get(会话id)` 返回的就是该会话的 Agent）。
   * 用于「agent.sessionId 与插件记录的会话 id 对不上」这种情形——身份比对不受命名/来源影响。
   */
  const sessionIdForAgent = (agent: unknown): string => {
    if (!agent || typeof agent !== "object") return "";
    const registry = (ctx as unknown as { agents?: QqAgentRegistry }).agents;
    if (!registry || typeof registry.get !== "function") return "";
    for (const bot of bots.list()) {
      const ids = new Set<string>([...bot.state.recordBySession.keys(), ...bot.state.chatSession.values()]);
      for (const id of ids) {
        try {
          if (registry.get(id) === agent) return id;
        } catch { /* 宿主注册表异常：忽略该 id，继续找 */ }
      }
    }
    return "";
  };

  /**
   * 由 Agent 的会话 id 反查它属于哪个 QQ 聊天。
   * 优先用仍在的被动回复记录（有凭证可走被动通道）；记录已被消费时用 chatSession 反查聊天键。
   */
  const chatForSession = (
    sessionId: string,
  ): { bot: BotRuntime; record: PassiveReplyRecord | null; target: ReplyTarget | null } | null => {
    // 必须用 findBySession：botForSession 只查「会话绑定时登记」的索引表，索引被裁剪、
    // 或会话不是经 webhook delivery 绑定（例如同会话 followup）时会查不到；
    // findBySession 会退一步扫描各机器人的 recordBySession / chatSession。
    const bot = bots.findBySession(sessionId);
    if (!bot) return null;
    const target = resolveChatTarget(bot.state, sessionId);
    if (!target) return null;
    return { bot, record: bot.state.recordBySession.get(sessionId) ?? null, target };
  };

  /**
   * 把 DSH 的交互提问（ask_user_question）接到 QQ 侧。
   *
   * 背景：DSH 的提问默认只渲染在 Agent 界面（Web GUI）。QQ 会话是在后台跑的，用户
   * 看不到那张选项卡，turn 就一直等到超时——表现就是「消息卡死」。这里认领 DSH 的
   * `user-questions/request` 瀑布事件，把选择发到群里 / 单聊里让用户点按钮
   * （实现见 messaging/user-question.ts）。
   *
   * 边界：只认领「能对应到 QQ 聊天」的请求，其余一律 next() 交回界面（不影响你在
   * Agent 界面里的正常选择）；一旦确认是 QQ 会话就**绝不 next()**（那等于挂死），
   * 任何异常都退化成「按跳过」的答案让模型自行决定。
   */
  const onUserQuestionRequest = async (
    request: { questions?: unknown; agent?: { sessionId?: unknown; id?: unknown } } | undefined,
    next: () => Promise<unknown>,
  ): Promise<unknown> => {
    const questions = (Array.isArray(request?.questions) ? request.questions : []) as UserQuestionItem[];
    if (questions.length === 0) return next();
    const agent = request?.agent;
    const idFromAgent = typeof agent?.sessionId === "string" ? agent.sessionId
      : typeof agent?.id === "string" ? agent.id : "";
    let found = idFromAgent ? chatForSession(idFromAgent) : null;
    // 字面 id 对不上时，改用「agent 实例身份」反查（见 sessionIdForAgent）。
    if (!found) {
      const byIdentity = sessionIdForAgent(agent);
      if (byIdentity) found = chatForSession(byIdentity);
    }
    if (!found || !found.target) {
      // 诊断用：一条日志给全「谁在问、我们认得哪些会话」，便于一眼定位反查失败的原因。
      // agent 的自有字段名一并打印——不同宿主版本给的身份字段可能不同，靠它定案。
      const agentId = typeof agent?.id === "string" ? agent.id : "-";
      const agentKeys = agent && typeof agent === "object" ? Object.keys(agent).slice(0, 14).join(",") : "-";
      const reqKeys = request && typeof request === "object" ? Object.keys(request).slice(0, 10).join(",") : "-";
      const owners = bots.list().map((b) => {
        const known = [...b.state.recordBySession.keys()];
        const inRecord = known.includes(idFromAgent) ? "rec✓" : "rec✗";
        const inChat = [...b.state.chatSession.values()].includes(idFromAgent) ? "chat✓" : "chat✗";
        const sample = known.length > 0 ? known[known.length - 1]!.slice(0, 8) : "-";
        return `${b.appId.slice(-4)}:${inRecord}/${inChat}/已知${known.length}(如 ${sample})`;
      }).join(" | ");
      logger.info(
        "[dsh-qqbot] 收到交互提问但认不出是 QQ 会话，交回界面"
        + `（agent.sessionId=${idFromAgent || "-"} agent.id=${agentId}`
        + ` agent键=[${agentKeys}] 请求键=[${reqKeys}]`
        + ` 机器人数=${bots.list().length} ${owners || "-"}）`,
      );
      return next();
    }
    const { bot, record, target } = found;
    try {
      // 提问消息优先走被动回复（不占主动配额）：有凭证就带 msg_id + 递增 msg_seq。
      // 预算用尽/无凭证时 allocate 返回空对象，退回主动通道。
      const config = record ? configForGroup(bot.config, target.openid) : bot.config;
      const role = record && target.scope === "group"
        ? await botRoleInGroup(bot.client, bot.appId, target.openid, logger)
        : null;
      const limit = record
        ? effectiveReplyLimit(config.maxRepliesPerMessage, record.target.scope, role)
        : 0;
      const allocateSendOpts = (): Record<string, unknown> => {
        if (!record || record.nextSeq > limit) return {};
        const msgSeq = record.nextSeq++;
        return { msgId: record.msgId, msgSeq };
      };
      logger.info(
        `[dsh-qqbot] 交互提问转到 QQ chat=${record?.chatKey ?? `${target.scope}:${target.openid}`} 问题数=${questions.length}`,
      );
      return await bot.questions.ask(target, { questions, allocateSendOpts });
    } catch (error) {
      logger.error("[dsh-qqbot] 交互提问转 QQ 失败，改为按跳过返回:", error);
      return skipAnswer(questions);
    }
  };
  // 必须 prepend：宿主 Web 回答者以普通 listener 注册在同一 waterfall 上，
  // 普通注册排在它后面会被它抢先认领——提问就渲染到网页，QQ 侧等到超时。
  // 抢到最前面后：能认出 QQ 会话就直接认领（绝不 next），认不出才 next() 交回网页。
  (ctx as unknown as { on?: (name: string, fn: unknown, options?: unknown) => unknown })
    .on?.("user-questions/request", onUserQuestionRequest, { prepend: true });

  /**
   * 把宿主 DSH 的「工具调用审批」（approval/request）接到 QQ 侧。
   *
   * 为什么必须接管：宿主有**两套**独立的审核瀑布——ask_user_question（上面已接）和
   * 工具执行前的权限审批（本处）。后者默认由 Web 端 dsh-client-ui-approval 弹「允许/拒绝」
   * 确认框；QQ 会话在后台跑，用户根本看不到那张框，turn 就一直挂着——表现就是
   * 「需要审核就卡死、确认页面停在 QQ 上没回执」。
   *
   * 边界与 user-questions 一致：只认领能对应到 QQ 会话的请求（prepend 抢在 Web 回答者前），
   * 一旦确认是 QQ 会话就**绝不 next()**；认不出才交回 Web 界面。任何失败都 fail closed
   * 返回 rejected，绝不误放行一个 QQ 用户没看到的工具调用。
   */
  const onApprovalRequest = async (
    request: {
      agent?: { sessionId?: unknown; id?: unknown };
      toolName?: unknown;
      reason?: unknown;
      displayReason?: unknown;
      callId?: unknown;
    } | undefined,
    next: () => Promise<ApprovalOutcome>,
  ): Promise<ApprovalOutcome> => {
    const agent = request?.agent;
    const idFromAgent = typeof agent?.sessionId === "string" ? agent.sessionId
      : typeof agent?.id === "string" ? agent.id : "";
    let found = idFromAgent ? chatForSession(idFromAgent) : null;
    if (!found) {
      const byIdentity = sessionIdForAgent(agent);
      if (byIdentity) found = chatForSession(byIdentity);
    }
    if (!found || !found.target) {
      const agentId = typeof agent?.id === "string" ? agent.id : "-";
      const toolName = typeof request?.toolName === "string" ? request.toolName : "-";
      logger.info(
        "[dsh-qqbot] 收到工具审批但认不出是 QQ 会话，交回网页确认框"
        + `（工具=${toolName} agent.sessionId=${idFromAgent || "-"} agent.id=${agentId}）`,
      );
      return next();
    }
    const { bot, target } = found;
    const toolName = typeof request?.toolName === "string" && request.toolName.trim()
      ? request.toolName.trim().slice(0, 120) : "敏感操作";
    const why = describeApprovalRequest(request?.reason, request?.displayReason);
    try {
      logger.info(
        `[dsh-qqbot] 工具审批转到 QQ chat=${target.scope}:${target.openid} 工具=${toolName}`,
      );
      const decision = await bot.approvals.request(target, {
        title: `工具审批：${toolName}`,
        description: why || "机器人请求执行一项敏感操作，请确认是否允许。",
      });
      return decisionToOutcome(decision);
    } catch (error) {
      logger.error("[dsh-qqbot] 工具审批转 QQ 失败，按拒绝返回（fail closed）:", error);
      return "rejected";
    }
  };
  // 与 user-questions 同理：必须 prepend 抢在 Web 回答者前，否则审批会渲染到网页，
  // QQ 侧无人点确认框 → turn 挂死。
  (ctx as unknown as { on?: (name: string, fn: unknown, options?: unknown) => unknown })
    .on?.("approval/request", onApprovalRequest, { prepend: true });

  /**
   * 把 webhook 运行时接入消息链路：注册规则后，onEvent 才会把 QQ 事件分发进会话。
   * 冷启动与后台自愈共用，避免「恢复了但规则没注册」这种半可用状态。
   */
  const attachRuntime = async (bundle: WebhookRuntimeBundle): Promise<void> => {
    if (runtime) return;
    const activeRuntime = bundle.runtime;
    const ruleId = bundle.WebhookRuleId;
    const rule = createQqRule({
      resolveBot: (appId?: string) => bots.get(appId) ?? bots.primary(),
      agents: (ctx as unknown as { agents: QqAgentRegistry }).agents,
      chatVisibility,
      directChat,
      schedules,
      memory,
      quota,
      moderation: moderationService,
      valueJudge: groupValueJudge,
      logger,
      WebhookRuleId: ruleId,
    });
    const dispose = await activeRuntime.register(rule);
    // 规则注册成功才放行事件分发：否则会变成「运行时有了、消息却没人接」的半可用状态。
    runtime = activeRuntime;
    disposeRule = dispose;
    if (runtimeRetryTimer) {
      clearInterval(runtimeRetryTimer);
      runtimeRetryTimer = null;
    }
    logger.info("[dsh-qqbot] webhook 运行时已就绪：QQ 消息可以创建会话并回复");
  };

  /**
   * 运行时缺失时后台自愈：每 5s 静默重试，最多 5 分钟。
   * 覆盖「内置运行时注入依赖晚到」「宿主服务尚未就绪」两类场景；
   * 成功后自动注册规则并通知设置页刷新状态，无需重启 dsh web。
   */
  const startRuntimeRetry = (): void => {
    if (runtimeRetryTimer) return;
    runtimeRetryCount = 0;
    runtimeRetryTimer = setInterval(() => {
      if (runtimeRetryTimer && (runtime || runtimeRetryCount >= 60)) {
        clearInterval(runtimeRetryTimer);
        runtimeRetryTimer = null;
        if (!runtime) {
          logger.warn(
            "[dsh-qqbot] webhook 运行时重试已停止（5 分钟仍未就绪）。"
            + "请重启 dsh web 后重试。"
          );
        }
        return;
      }
      runtimeRetryCount += 1;
      void resolveWebhookRuntime(ctx, logger, { quiet: true })
        .then(async (bundle) => {
          if (!bundle || runtime) return;
          try {
            await attachRuntime(bundle);
            logger.info("[dsh-qqbot] webhook 运行时已恢复，QQ 消息恢复正常");
            wsHub.broadcast(WS_EVENT_BOTS_CHANGED);
          } catch (error) {
            logger.error("[dsh-qqbot] webhook 运行时恢复后注册规则失败:", error);
            runtime = null;
            disposeRule = undefined;
          }
        })
        .catch(() => undefined);
    }, 5_000);
    runtimeRetryTimer.unref?.();
  };

  const wh = await resolveWebhookRuntime(ctx, logger);
  if (wh) {
    await attachRuntime(wh);
  } else {
    logger.warn(
      "[dsh-qqbot] 降级运行：webhook 运行时不可用，QQ 消息不会创建会话。"
      + "插件内置了运行时，请重启 dsh web 后重试；后台也会自动重试。"
      + "设置界面与 /qqbot/status 仍可用。"
    );
    startRuntimeRetry();
  }

  // 扫码登录管理器：凭据落盘 + 写入机器人库（多机器人卡片）+ 热同步运行时。
  // source 是「接入平台标识」：QQ 扫码页把它原样传给 QueryBindStatus 校验，自造/未登记的值
  // 会被判为过期（手机端显示「二维码失效」）。默认 `dsh-qqbot` 是腾讯已登记的值，
  // 扫码绑定后 QQ 侧会显示为「DeepSeek Harness」而非「未知 WebSocket 连接」；
  // 留空则显示第三方机器人。若已向腾讯登记自己的 bizId，可用 DSH_QQBOT_QR_SOURCE 覆盖。
  const qrSource = process.env.DSH_QQBOT_QR_SOURCE?.trim() || "dsh-qqbot";
  const qr = new QrLoginManager({
    source: qrSource,
    logger,
    onCredentials: async (credentials: StoredCredentials) => {
      const stored: StoredBot = {
        appId: credentials.appId,
        appSecret: credentials.appSecret,
        source: "qr",
        savedAt: credentials.savedAt,
        ...(credentials.userOpenid ? { userOpenid: credentials.userOpenid } : {}),
        enabled: true,
        config: {},
      };
      await saveCredentials(credentials);
      await upsertBot(stored);
      await bots.sync();
      logger.info(`[dsh-qqbot] 扫码登录成功，机器人 ${stored.appId} 已加入并启用`);
    },
  });

  // 入群 AI 自动审批：启用配置后由后台每 5 分钟自动扫描一轮，无需在界面手动点「AI 自动审批」。
  const stopJoinAuto = joinApprovalService.startAuto(bots);

  const admin = createAdminService({
    bots,
    gconf,
    schedules,
    scheduler,
    scriptGen,
    qr,
    logger,
    moderation: moderationService,
    joinApproval: joinApprovalService,
    guildModeration: guildModerationService,
    guildReply: guildReplyService,
    guildKeyword: guildKeywordService,
    aiOps: aiOpsService,
    memory,
    runtimeReady: () => Boolean(runtime),
    entryConfig,
    listModels: async () => {
      try {
        const host = ctx as unknown as {
          get?(name: string): unknown;
          llm?: {
            listProviders?: () => Array<{ id?: unknown }>;
            listConfigurableProviders?: () => Array<{ provider?: unknown; displayName?: unknown }>;
            listModels?: (provider: string) => Promise<Array<{ provider?: unknown; id?: unknown; name?: unknown }>>;
          };
        };
        const llm = ((typeof host.get === "function" ? host.get("llm") : undefined) ?? host.llm) as typeof host.llm;
        if (llm && typeof llm.listProviders === "function" && typeof llm.listModels === "function") {
          const displayNames = new Map<string, string>();
          if (typeof llm.listConfigurableProviders === "function") {
            for (const entry of llm.listConfigurableProviders()) {
              if (typeof entry?.provider === "string" && typeof entry?.displayName === "string" && entry.displayName.trim()) {
                displayNames.set(entry.provider, entry.displayName.trim());
              }
            }
          }
          const out: ModelOption[] = [];
          for (const p of llm.listProviders()) {
            const providerId = typeof p?.id === "string" ? p.id : "";
            if (!providerId) continue;
            try {
              const listed = await llm.listModels(providerId);
              for (const m of Array.isArray(listed) ? listed : []) {
                if (!m || typeof m.id !== "string" || !m.id) continue;
                out.push({
                  id: `${m.provider && typeof m.provider === "string" ? m.provider : providerId}/${m.id}`,
                  name: typeof m.name === "string" && m.name.trim() ? m.name.trim() : m.id,
                  provider: providerId,
                  providerLabel: displayNames.get(providerId) ?? providerId,
                });
              }
            } catch {
              /* 个别 provider 暂不可用 */
            }
          }
          if (out.length > 0) return out;
        }
      } catch (error) {
        logger.warn("[dsh-qqbot] 读取宿主 llm 模型目录失败，回退 settings.yaml:", error);
      }
      return loadConfiguredModels();
    },
    listAgentPresets: async () => {
      try {
        const host = ctx as unknown as {
          get?(name: string): unknown;
          agentPresets?: { list?: () => Promise<unknown>; defaultId?: unknown };
        };
        const service = (((typeof host.get === "function" ? host.get("agentPresets") : undefined)
          ?? host.agentPresets) as { list?: () => Promise<unknown>; defaultId?: unknown } | undefined);
        if (service && typeof service.list === "function") {
          const listed = await service.list();
          let rawItems: unknown[];
          if (Array.isArray(listed)) rawItems = listed;
          else if (listed && typeof listed === "object") {
            const rec = listed as { items?: unknown; presets?: unknown };
            if (Array.isArray(rec.items)) rawItems = rec.items;
            else if (Array.isArray(rec.presets)) rawItems = rec.presets;
            else rawItems = Object.entries(listed as Record<string, unknown>).map(([id, value]) => ({ id, ...((value && typeof value === "object" ? value : {}) as Record<string, unknown>) }));
          } else rawItems = [];
          const items = rawItems
            .map((entry) => {
              if (typeof entry === "string") return { id: entry, label: entry };
              const rec = entry as { id?: unknown; name?: unknown; label?: unknown };
              if (!rec || typeof rec.id !== "string" || !rec.id) return null;
              const label = typeof rec.name === "string" && rec.name.trim()
                ? rec.name.trim()
                : typeof rec.label === "string" && rec.label.trim() ? rec.label.trim() : rec.id;
              return { id: rec.id, label };
            })
            .filter((v): v is { id: string; label: string } => v !== null);
          return { defaultId: typeof service.defaultId === "string" ? service.defaultId : "", items };
        }
      } catch (error) {
        logger.warn("[dsh-qqbot] 读取宿主 Agent Preset 目录失败:", error);
      }
      return { defaultId: "", items: [] };
    },
    listPermissionPresets: async () => {
      try {
        const host = ctx as unknown as {
          get?(name: string): unknown;
          permissionPresets?: { catalog?(): unknown; defaultPreset?: unknown };
        };
        const service = ((typeof host.get === "function" ? host.get("permissionPresets") : undefined)
          ?? host.permissionPresets) as { catalog?(): unknown; defaultPreset?: unknown } | undefined;
        if (service && typeof service.catalog === "function") {
          // catalog()：{ options: [{ value, name, description? }], defaultOptions, defaultPreset }。
          // options 已含当前可选的「实时」项（如实验性的 auto），是下拉应展示的全集。
          const raw = service.catalog() as { options?: unknown; defaultPreset?: unknown } | undefined;
          const rawOptions = Array.isArray(raw?.options) ? raw!.options : [];
          const items = rawOptions
            .map((entry) => {
              if (typeof entry === "string") return { id: entry, label: entry };
              const rec = entry as { value?: unknown; name?: unknown; description?: unknown };
              if (!rec || typeof rec.value !== "string" || !rec.value) return null;
              const label = typeof rec.name === "string" && rec.name.trim() ? rec.name.trim() : rec.value;
              return {
                id: rec.value,
                label,
                ...(typeof rec.description === "string" && rec.description.trim()
                  ? { description: rec.description.trim() }
                  : {}),
              };
            })
            .filter((v): v is { id: string; label: string; description?: string } => v !== null);
          const defaultPreset = typeof raw?.defaultPreset === "string"
            ? raw.defaultPreset
            : typeof service.defaultPreset === "string" ? service.defaultPreset : "";
          return { defaultPreset, items };
        }
      } catch (error) {
        logger.warn("[dsh-qqbot] 读取宿主权限 Preset 目录失败:", error);
      }
      return { defaultPreset: "", items: [] };
    },
  });

  // 回复泵：会话 → 来源机器人的 QQ 聊天（含出箱重投与主动配额）。
  // onScheduleSilent：AI 判定本次无需发送时，把跳过原因写回对应定时任务条目。
  const disposePump = installReplyPump(ctx, {
    bots,
    outbox,
    quota,
    logger,
    onScheduleSilent: (scheduleId, reason) => schedules.markSkipped(scheduleId, reason),
    chatVisibility,
  });

  // webhookRuntime 规则（QQ 事件 → 会话）已在 attachRuntime 中注册；
  // 运行时缺失时由 startRuntimeRetry 后台自愈，恢复后会自动补注册。

  // AI 工具：让模型帮忙设置/取消/查看定时消息、发送主动消息与图片、管理长期记忆。
  const disposeTools = registerQqbotTools(ctx, { bots, store: schedules, scriptGen, memory, aiOps: aiOpsService, logger });

  // HTTP 路由：管理端点（status / qr / send）。
  const route = makeQqbotRoutes({ logger, admin });
  const disposeRoute = (ctx as unknown as {
    webServer: { register(route: unknown): () => void };
  }).webServer.register(route);

  // 设置界面 RPC：dsh 设置页「QQ 机器人」通过 connection.rpc 调用。
  //
  // 不用 `ctx.connection.rpc.handle(...)`：当前 dsh 版本里该 API 以
  // `HostConnectionService` 的 `this.ctx`（client-connection 插件自身的 context，
  // inject 只有 ["credentials"]）作为 owner，`owner.webServer` 解析必然失败，
  // 通道注册不上且异常会被静默吞掉，前端表现为 HTTP 405。
  // 这里对齐框架挂 `/api` 的写法，自己在具备 webServer 的 context 上注册 prefix 路由。
  try {
    const connection = (ctx as unknown as { connection?: RpcFence }).connection;
    registerRpcChannel({
      ctx: ctx as unknown as RpcChannelOptions["ctx"],
      fence: connection,
      dispatch: (endpoint, payload) => admin.handle(endpoint, payload),
      onWsUpgrade: (req, socket, head) => wsHub.handleUpgrade(req, socket, head),
    });
  } catch (error) {
    logger.warn("[dsh-qqbot] RPC 通道注册失败，设置界面将无法连接（HTTP 管理端点仍可用）:", error);
  }

  // 启动时按 bots.json 重建所有已启用机器人的连接（不阻塞 dsh 启动，结果看日志）。
  const anyConfigured = await (async () => {
    const { loadBotsFile } = await import("./infra/store-file.js");
    const file = await loadBotsFile();
    return file.bots.some((b) => b.enabled);
  })();
  void bots.sync().then(() => {
    if (!anyConfigured) {
      logger.warn(
        "[dsh-qqbot] 已加载但未配置任何机器人：请在 DSH 设置页「QQ 机器人」扫码登录或填写 AppID/AppSecret（也可 dsh-qqbot login）",
      );
    }
    // 启动时按保留期清理过期归档（默认 0=永久保留，行为不变）。
    // 多机器人共享归档目录：取最宽松（最大）的保留月数，避免误删别的机器人想留的数据。
    // 失败只告警，绝不阻塞主流程；sync 完成后 bot.config 才齐全。
    const retention = Math.max(0, ...bots.list().map((b) => Number(b.config.archiveRetentionMonths) || 0));
    if (retention <= 0) return;
    void pruneArchive(retention).then((result) => {
      if (result.filesDeleted.length) {
        logger.info(`[dsh-qqbot] 归档保留期清理：删除 ${result.removed} 条记录 / ${result.filesDeleted.length} 个月份文件（保留 ${retention} 个月）`);
      }
    }).catch((error) => {
      logger.warn("[dsh-qqbot] 归档保留期清理失败:", error);
    });
  });

  return async () => {
    try {
      disposeRoute();
    } catch { /* 已卸载 */ }
    clearInterval(outboxTimer);
    stopJoinAuto();
    try {
      tokenBus.off("session/event", onTokenSessionEvent);
    } catch { /* 总线已卸载 */ }
    if (runtimeRetryTimer) {
      clearInterval(runtimeRetryTimer);
      runtimeRetryTimer = null;
    }
    disposePump();
    disposeTools();
    scheduler.stop();
    qr.dispose();
    wsHub.dispose();
    await bots.stopAll();
    if (disposeRule) {
      try {
        await disposeRule();
      } catch {
        /* 规则卸载失败不影响插件卸载 */
      }
    }
  };
}
