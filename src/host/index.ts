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
import { resolveChatTarget } from "./messaging/state.js";
import { recordTokenChat, recordTokenUsage } from "./infra/token-usage.js";
import { installReplyPump } from "./messaging/reply.js";
import { makeQqbotRoutes } from "./admin/routes.js";
import { registerRpcChannel, type RpcChannelOptions } from "./admin/rpc-channel.js";
import { createWsHub, WS_EVENT_BOTS_CHANGED, WS_EVENT_FEATURES_CHANGED, WS_EVENT_SCHED_SEND } from "./admin/ws-hub.js";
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
import { createScriptGenerator, type ScriptGenerator, type ScriptGenLlm } from "./schedule/script-gen.js";
import { sanitizeOutgoingText } from "./messaging/sanitize.js";
import { registerQqbotTools } from "./chat/tools.js";
import { ChatMemoryStore } from "./infra/memory.js";
import { createChatVisibility } from "./infra/chat-visibility.js";
import { createReplySender } from "./messaging/reply.js";
import { createDirectChat } from "./messaging/direct-chat.js";
import { Outbox } from "./messaging/outbox.js";
import { QuotaTracker } from "./infra/quota.js";
import { closeDb } from "./infra/db.js";
import { handleRawEvent } from "./messaging/events.js";
import type { ApprovalInteractionEvent } from "./messaging/approval.js";
import type { ModerationService } from "./moderation/service.js";
import type { QqbotConfig } from "../shared/config.js";
import { SILENT_MARKER, isSilentReply, type PassiveReplyRecord, type ReplyTarget } from "../shared/types.js";
import {
  lazyService,
  publishCore,
  type CoreServices,
  type FeatureName,
  type QqbotCore,
} from "./core.js";
import { applyFeature } from "./features/index.js";

export { applyFeatureSlot, inject as featureInject } from "./features/slot.js";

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

export async function apply(ctx: Context, entryConfig: Partial<QqbotConfig> & { feature?: string }) {
  const feature = entryConfig?.feature ?? "core";
  if (feature !== "core") {
    return applyFeature(ctx, feature as FeatureName);
  }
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
      // 用量采集统一由「Token 用量」功能块控制：插件关闭时不记新用量。
      if (!features.has("stats")) return;
      const bot = (appId ? bots.get(appId) : undefined) ?? bots.primary();
      if (!bot) return;
      recordTokenUsage(bot.state.tokenDaily, usage);
      recordTokenChat(bot.state.tokenChats, chatKey, usage);
    } catch (error) {
      logger.warn("[dsh-qqbot] 非会话 token 用量记录失败（不影响主流程）:", error instanceof Error ? error.message : error);
    }
  };
  // 可选服务槽：由各功能块（审核 / 频道 / AI 操作等）在启用时注入，关闭时清除。
  const services: CoreServices = {};
  const featureListeners = new Set<() => void>();
  const hooks: QqbotCore["hooks"] = {
    rawEvent: new Set(),
    guildMessage: new Set(),
    ready: new Set(),
  };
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
  let botsRef: BotRuntimeManager | undefined;
  const quota = new QuotaTracker(logger, (appId: string | undefined) => {
    const bot = (appId ? botsRef?.get(appId) : undefined) ?? botsRef?.primary();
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
  // tool 模式：一条「取数 → 加工 → 门控 → 投递」的确定性流水线。
  // 返回 skipped 时表示本次未投递，由调度层归还预扣配额。
  const executeTool = async (entry: ScheduleEntry, bot: BotRuntime): Promise<ScheduleSkipResult | void> => {
    if (!bot.config.toolCommandEnabled) {
      throw new Error("定时任务 tool 模式已关闭（toolCommandEnabled=false），拒绝在本机执行命令");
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

  // 定时执行策略由 schedule 功能块按需接管（未启用时调度器不启动）。
  const scheduleCallbacks = { generateAndSend, executeTool };
  const scheduler = new Scheduler({
    store: schedules,
    // 区分「未指定 appId」（回落主机器人）与「指定了但机器人不存在/已删除」（返回 undefined，
    // 由调度器记为「机器人不可用」并跳过）——否则定时任务会拿主机器人向目标发送，身份错乱。
    resolveBot: (appId?: string) => (appId ? bots.get(appId) : bots.primary()),
    quota,
    generateAndSend: (entry, bot) => scheduleCallbacks.generateAndSend(entry, bot),
    executeTool: (entry, bot) => scheduleCallbacks.executeTool(entry, bot),
    logger,
    // 宿主会话总线：测试执行时监听 session/event 等待真实投递结果
    //（cordis ctx 运行时有 on/off，静态类型缺 off，此处断言）。
    bus: ctx as unknown as ScheduleBus,
    // 到点触发结果 → 客户端后台任务面板（文件工作台底部任务按钮）。
    onSendEvent: (info) => wsHub.broadcast(WS_EVENT_SCHED_SEND, info),
  });

  // 每聊天长期记忆 + 投递出箱（可靠性）。
  const memory = new ChatMemoryStore(logger);
  const outbox = new Outbox(logger, (items, lastError) => {
    for (const item of items) {
      const b = bots.get(item.appId);
      if (b) b.state.counters.errors += 1;
    }
    wsHub.broadcast(WS_EVENT_SCHED_SEND, {
      summary: `投递失败：${items.length} 条回复最终未送达`,
      ok: false,
      skipped: false,
      reason: `出箱消息多次重投失败已丢弃（${String(lastError).slice(0, 120)}），可在归档中核对原回复`,
    });
  });
  // 出箱重投循环：每 60s 一轮（Outbox 内部另有 #flushing 互斥，双保险）。
  const outboxTimer = setInterval(() => {
    void outbox.flush(async (item) => {
      const bot = bots.get(item.appId);
      if (!bot) throw new Error(`机器人 ${item.appId} 不可用`);
      await bot.proactiveSend(() => bot.client.sendText({ scope: item.scope, openid: item.openid }, item.content));
    }).then(({ sent, dropped }) => {
      if (sent > 0 || dropped > 0) logger.info(`[dsh-qqbot] 出箱重投完成：补发 ${sent} 条，丢弃 ${dropped} 条`);
    }).catch((error) => {
      logger.error("[dsh-qqbot] 出箱重投异常:", error);
    });
  }, 60_000);
  outboxTimer.unref?.();

  // 会话创建失败时 rule 写入的 state.pending 不会经 bindSession 清理：每 60s 清扫超过 2 分钟的残留。
  const pendingSweepTimer = setInterval(() => {
    const cutoff = Date.now() - 120_000;
    for (const bot of bots.list()) {
      for (const [id, rec] of bot.state.pending) {
        if (rec.receivedAt < cutoff) bot.state.pending.delete(id);
      }
    }
  }, 60_000);
  pendingSweepTimer.unref?.();

  // webhook 运行时（先占位，机器人事件回调里使用；启动或后台重试成功后赋值）。
  let runtime: WebhookRuntimeLike | null = null;
  let disposeRule: (() => void | Promise<void>) | undefined;
  /** 运行时缺失时的自愈定时器：包恢复或服务晚到后自动接管消息链路。 */
  let runtimeRetryTimer: ReturnType<typeof setInterval> | null = null;
  let runtimeRetryCount = 0;
  /** 降级期间「事件已丢弃」告警限流（每 60s 一条）。 */
  let runtimeDropWarnAt = 0;

  // 已启用的功能块集合（core 条目常驻；其余由 cordis.patch.yml 的独立条目启停）。
  const features = new Set<FeatureName>(["core"]);

  // 多机器人运行时管理器：所有机器人 / 连接 / 状态的中枢。
  const bots: BotRuntimeManager = new BotRuntimeManager({
    logger,
    quota,
    entryConfig,
    adminToken,
    resolveSecret,
    resolvePresets,
    archiveEnabled: () => features.has("archive"),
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
      let consumed = false;
      for (const hook of hooks.rawEvent) {
        if (hook(bot, eventType, data) === true) consumed = true;
      }
      if (consumed) return;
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
      for (const hook of hooks.guildMessage) hook(bot, message);
    },
    onReady: (appId, data) => {
      for (const hook of hooks.ready) hook(appId, data);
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
  botsRef = bots;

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
      moderation: lazyService(() => services.moderation, (method) =>
        method === "review" ? Promise.resolve({ actioned: false }) : Promise.resolve(false)) as ModerationService,
      valueJudge: async (judgeCtx) => (await services.valueJudge?.(judgeCtx)) ?? null,
      autoReplyEnabled: () => features.has("group"),
      hasFeature: (name) => features.has(name as any),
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

  // 功能块内核：cordis.patch.yml 的其余条目通过 core.ts 的模块级单例共享本对象。
  let adminInstance: ReturnType<typeof createAdminService>;
  const core: QqbotCore = {
    ctx, logger, bots, gconf, adminToken,
    wsHub, quota, outbox, memory, schedules, scheduler, scriptGen, qr,
    get admin() { return adminInstance; },
    chatVisibility, directChat,
    runtimeReady: () => Boolean(runtime),
    getHostLlm, resolveModelSel, resolvePresets, resolveSecret,
    recordOutOfSessionUsage,
    chatForSession, sessionIdForAgent,
    features, services, hooks, scheduleCallbacks,
    featureDisposers: new Map(),
    enableFeature(name) {
      features.add(name);
      for (const listener of featureListeners) listener();
      return () => {
        features.delete(name);
        for (const listener of featureListeners) listener();
      };
    },
    onFeaturesChanged(listener) {
      featureListeners.add(listener);
      return () => { featureListeners.delete(listener); };
    },
  };
  // 任意功能块热启停都即时广播给设置页，让对应页面/卡片立刻隐藏或出现（无需刷新）。
  core.onFeaturesChanged(() =>
    wsHub.broadcast(WS_EVENT_FEATURES_CHANGED, { features: [...features] }));

  const admin = createAdminService({
    bots,
    gconf,
    schedules,
    scheduler,
    scriptGen,
    qr,
    logger,
    memory,
    runtimeReady: () => Boolean(runtime),
    entryConfig,
    core,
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
  adminInstance = admin;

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

  // 基础 AI 工具（发送主动消息 / 图片 / 文件 / 语音）；其余工具由对应功能块注册。
  const disposeTools = registerQqbotTools(ctx, { bots, store: schedules, scriptGen, memory, logger }, "core");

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
    registerRpcChannel({
      ctx: ctx as unknown as RpcChannelOptions["ctx"],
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
  });

  // 在 cordis 上发布 `qqbot` 服务槽，独立功能插件通过注入/查询与之联合运行。
  const disposeCoreSlot = (ctx as unknown as { provide?: (name: string, value?: unknown) => () => void })
    .provide?.("qqbot", core) ?? (() => {});
  // 唤醒所有功能块（它们等待 core 就绪后再注册自己的服务/钩子）。
  publishCore(core);
  // 插件管理修改 cordis.patch.yml 后即时热启停对应功能块，无需重启宿主。
  const { startFeatureHotReload } = await import("./infra/plugin-hot-reload.js");
  const disposeHotReload = startFeatureHotReload(ctx, core, logger);

  return async () => {
    disposeHotReload();
    publishCore(null);
    disposeCoreSlot();
    try {
      disposeRoute();
    } catch { /* 已卸载 */ }
    clearInterval(outboxTimer);
    clearInterval(pendingSweepTimer);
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
    closeDb();
  };
}
