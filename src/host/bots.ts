/**
 * 多机器人运行时：每个机器人在进程内各持一套独立的
 *
 *   配置（QqbotConfig）· 运行状态（BotState）· 价值过滤状态 · API 客户端 · WebSocket 连接 · 归档器
 *
 * 所有已保存且 enabled 的机器人**同时连接**，互不干扰：
 * 同一条群消息会被每个在该群里的机器人各自判定、各自回复（冷却与群缓冲也各自独立）。
 *
 * 归属索引：
 *   deliveryId → appId（事件分发前登记，会话绑定后释放）
 *   sessionId  → appId（会话绑定时登记）
 * 回复泵据此把助手回复发回「来源机器人」的聊天，而不是全局单例客户端。
 */
import { createBotState } from "./messaging/state.js";
import { createValueFilterState } from "./infra/value-filter.js";
import { Archiver } from "./infra/archive.js";
import { RefIndex } from "./messaging/ref-index.js";
import { SelfOpenidStore } from "./messaging/self-id.js";
import { UserProfileStore } from "./messaging/user-profile.js";
import { DmNameStore } from "./infra/dm-names.js";
import { TypingKeeper } from "./messaging/typing.js";
import { ApprovalManager } from "./messaging/approval.js";
import type { QuotaTracker } from "./infra/quota.js";
import { UserQuestionBridge } from "./messaging/user-question.js";
import { QqApiClient } from "./qq/api.js";
import { QqWsSource, type WsStatus } from "./qq/ws.js";
import { StatsStore, ZERO_COUNTERS } from "./infra/stats.js";
import { mergeTokenChats, mergeTokenDaily } from "./infra/token-usage.js";
import { resolveConfig, type QqbotConfig } from "../shared/config.js";
import { loadBotsFile, type BotsFile, type StoredBot } from "./infra/store-file.js";
import type { BotState, QqEnvelope } from "../shared/types.js";

export interface BotRuntime {
  readonly appId: string;
  /** 当前生效的凭据（secretEnv 解析后覆盖明文）。 */
  appSecret: string;
  /** 是否建立连接并收发消息。 */
  enabled: boolean;
  /** 存储层条目（source / savedAt 等展示信息）。 */
  stored: StoredBot;
  config: QqbotConfig;
  state: BotState;
  valueFilterState: ReturnType<typeof createValueFilterState>;
  client: QqApiClient;
  ws: QqWsSource;
  /** 主动消息统一入口：扣配额 → 执行发送 → 计数（失败自动退额）。useQuota=false 仅限测试/预扣场景。 */
  proactiveSend<T>(send: () => Promise<T>, options?: { useQuota?: boolean }): Promise<T>;
  /** 单聊「正在输入」状态保持器（typingIndicator 开启时随会话处理启停）。 */
  typing: TypingKeeper;
  /** 按钮审批管理器：qqbot_request_approval 工具发按钮消息等点击，INTERACTION_CREATE 回调唤醒。 */
  approvals: ApprovalManager;
  /**
   * 交互提问桥：把 DSH 的 ask_user_question 选择转到 QQ 侧（按钮 + 超时按跳过），
   * 避免 Agent 界面的选项卡在 QQ 会话里无人可点、把 turn 挂死。
   */
  questions: UserQuestionBridge;
  archiver: Archiver;
  /**
   * 引用索引（REFIDX → 原文）：用户引用别人消息时，平台只给索引键不给原文，
   * 靠这份本地索引恢复被引用内容并注入模型上下文。每个机器人一份，独立落盘。
   */
  refIndex: RefIndex;
  /** 宿主解析出的真实 Preset id（空串 = 解析失败，禁止创建会话）。 */
  presets: { agentPreset: string; permissionPreset: string };
  /** 群 openid → 本机器人在该群视角的 openid（AT 事件学习，供全量 @ 精确判定）。 */
  selfOpenids: Map<string, string>;
  /** 自身 openid 学习结果的持久化存储。 */
  selfStore: SelfOpenidStore;
  /**
   * 用户资料缓存：openid → { 昵称, 头像 URL }。
   * 20261116 起消息事件 author 携带 username/avatar/member_nickname，收消息时学习；
   * 供归档头像等展示场景查询（缓存缺失时回退 GET /v2/users/{openid}/info）。
   */
  readonly userProfiles: Map<string, { name: string; avatar: string }>;
  /** 用户资料学习结果的持久化存储（防抖写盘，重启后头像昵称不丢）。 */
  profileStore: UserProfileStore;
  /** 私聊发送者昵称记忆（openid → 本人昵称，独立持久化并从归档回填）。 */
  dmNames: DmNameStore;
}

export interface BotRuntimeManagerOptions {
  logger: Pick<Console, "info" | "warn" | "error">;
  /** cordis entry 显式配置（最高优先级，全局覆盖）。 */
  entryConfig: Partial<QqbotConfig>;
  /** HTTP 管理端点令牌（全局项，注入每个 bot 的配置）。 */
  adminToken: () => string;
  /** AppSecret 解析：secretEnv 凭据引用优先，失败回退明文。 */
  resolveSecret: (bot: StoredBot) => Promise<string>;
  /** 把配置里的 Preset 名解析成宿主真实 id；失败时返回空串（禁止建会话）。 */
  resolvePresets: (config: QqbotConfig) => Promise<{ agentPreset: string; permissionPreset: string }>;
  /** 事件出口：由 index.ts 转发进 webhookRuntime。 */
  onEvent: (bot: BotRuntime, eventType: string, payload: QqEnvelope, deliveryId: string) => void;
  /** 归档功能块开关：关闭「消息归档」后不再落盘新的收发记录。 */
  archiveEnabled?: () => boolean;
  /** 主动消息每日配额（注入后主动发送统一受控）。 */
  quota?: QuotaTracker;
  /** 原始网关事件出口（成员进出/表情/好友等），由 index.ts 分派给事件处理器。 */
  onRawEvent?: (bot: BotRuntime, eventType: string, data: unknown) => void;
  /** 频道 READY 事件（含频道侧 bot user id），用于评论@识别。 */
  onReady?: (appId: string, data: unknown) => void;
  /** 频道消息出口（kind=guild），由 index.ts 分派给频道 AI 接管服务。 */
  onGuildMessage?: (bot: BotRuntime, message: import("@tencent-connect/qqbot-nodejs").QQBotInboundMessage) => void;
  /** 按钮回调（INTERACTION_CREATE）出口，由 index.ts 分派给审批管理器。 */
  onInteraction?: (bot: BotRuntime, event: unknown) => void;
  /**
   * 机器人集合或连接状态变化出口（增删 / 启停 / ws 状态迁移）。
   * 已做 300ms 去抖合并，供 WebSocket 推送等订阅方即时感知；通知失败不影响运行。
   */
  onBotsChanged?: () => void;
}

/** delivery 归属表的容量上限（超出后丢弃最旧的一半，防止长期运行泄漏）。 */
const DELIVERY_INDEX_CAP = 2048;
const SESSION_INDEX_CAP = 2048;

/** 运行统计落盘间隔：值变化才写，重启最多丢最后间隔内的增量。 */
const STATS_FLUSH_INTERVAL_MS = 10_000;

export class BotRuntimeManager {
  readonly #options: BotRuntimeManagerOptions;
  readonly #bots = new Map<string, BotRuntime>();
  readonly #deliveryOwner = new Map<string, string>();
  readonly #sessionOwner = new Map<string, string>();
  readonly #stats: StatsStore;
  /** appId → 最近一次落盘的计数快照（序列化串比较，变化才写盘）。 */
  readonly #statsSaved = new Map<string, string>();
  /** appId → 最近一次落盘的按天计数快照。 */
  readonly #statsDailySaved = new Map<string, string>();
  /** appId → 最近一次落盘的按小时计数快照。 */
  readonly #statsHourlySaved = new Map<string, string>();
  /** appId → 最近一次落盘的按天 token 用量快照。 */
  readonly #statsTokenSaved = new Map<string, string>();
  /** appId → 最近一次落盘的会话 token 明细快照。 */
  readonly #statsTokenChatsSaved = new Map<string, string>();
  #statsTimer: ReturnType<typeof setInterval> | null = null;
  #syncing: Promise<void> | null = null;
  #primaryAppId = "";
  /** onBotsChanged 去抖定时器：窗口内的多次状态变化合并成一次通知。 */
  #notifyTimer: ReturnType<typeof setTimeout> | null = null;

  constructor(options: BotRuntimeManagerOptions) {
    this.#options = options;
    this.#stats = new StatsStore(options.logger);
    this.#statsTimer = setInterval(() => void this.#flushStats(), STATS_FLUSH_INTERVAL_MS);
    this.#statsTimer.unref?.();
  }

  // ── 查询 ──────────────────────────────────────────────────────────────────

  list(): BotRuntime[] {
    return [...this.#bots.values()];
  }

  get(appId: string | undefined): BotRuntime | undefined {
    return appId ? this.#bots.get(appId) : undefined;
  }

  /** 主机器人：未指定归属的主动消息 / 定时消息用它发送。 */
  primary(): BotRuntime | undefined {
    return this.get(this.#primaryAppId) ?? this.list()[0];
  }

  primaryAppId(): string {
    return this.primary()?.appId ?? "";
  }

  statusOf(appId: string): WsStatus {
    return this.get(appId)?.ws.status ?? { state: "idle", appId, lastConnectedAt: null, lastError: null, events: 0 };
  }

  /** deliveryId 属于哪个机器人（事件分发前登记）。 */
  botForDelivery(deliveryId: string): BotRuntime | undefined {
    const appId = this.#deliveryOwner.get(deliveryId);
    return appId ? this.#bots.get(appId) : undefined;
  }

  /** 会话属于哪个机器人（会话绑定时登记）。 */
  botForSession(sessionId: string): BotRuntime | undefined {
    const appId = this.#sessionOwner.get(sessionId);
    return appId ? this.#bots.get(appId) : undefined;
  }

  /** 遍历所有机器人，找到绑定了该会话的那个（tools 用）。 */
  findBySession(sessionId: string): BotRuntime | undefined {
    if (!sessionId) return undefined;
    const owner = this.botForSession(sessionId);
    if (owner) return owner;
    return this.list().find((bot) => bot.state.recordBySession.has(sessionId)
      || [...bot.state.chatSession.values()].includes(sessionId));
  }

  registerDelivery(deliveryId: string, appId: string): void {
    this.#deliveryOwner.set(deliveryId, appId);
    if (this.#deliveryOwner.size > DELIVERY_INDEX_CAP) this.#trim(this.#deliveryOwner);
  }

  releaseDelivery(deliveryId: string): void {
    this.#deliveryOwner.delete(deliveryId);
  }

  noteSession(sessionId: string, appId: string): void {
    this.#sessionOwner.set(sessionId, appId);
    if (this.#sessionOwner.size > SESSION_INDEX_CAP) this.#trim(this.#sessionOwner);
  }

  #trim(map: Map<string, string>): void {
    const drop = Math.floor(map.size / 2);
    let i = 0;
    for (const key of map.keys()) {
      if (i++ >= drop) break;
      map.delete(key);
    }
  }

  // ── 变更通知（WebSocket 推送等订阅方） ─────────────────────────────────────

  /** 去抖通知：300ms 窗口内的多次变化（sync 收尾 + 各 ws 状态迁移）合并为一次。 */
  #notifyChanged(): void {
    if (this.#notifyTimer) return;
    this.#notifyTimer = setTimeout(() => {
      this.#notifyTimer = null;
      try {
        this.#options.onBotsChanged?.();
      } catch {
        /* 通知失败不影响机器人运行 */
      }
    }, 300);
    this.#notifyTimer.unref?.();
  }

  // ── 同步：把 bots.json 应用到运行时 ────────────────────────────────────────

  /**
   * 按存储层重建/更新/停止各机器人连接。
   * 串行执行（#syncing 排队），避免并发保存时两个 sync 交错启停。
   */
  sync(): Promise<void> {
    const prev = this.#syncing ?? Promise.resolve();
    const next = prev.then(() => this.#sync()).catch((error) => {
      this.#options.logger.error("[dsh-qqbot] 机器人同步失败:", error);
    });
    this.#syncing = next;
    return next;
  }

  async #sync(): Promise<void> {
    const file: BotsFile = await loadBotsFile();
    this.#primaryAppId = file.primaryAppId ?? file.bots[0]?.appId ?? "";
    const seen = new Set<string>();

    for (const stored of file.bots) {
      seen.add(stored.appId);
      let bot = this.#bots.get(stored.appId);
      let secret = stored.appSecret;
      try {
        secret = await this.#options.resolveSecret(stored);
      } catch (error) {
        this.#options.logger.warn(
          `[dsh-qqbot] 机器人 ${stored.appId} 凭据解析失败，回退明文:`,
          error,
        );
      }
      const config = this.#buildConfig(stored, secret);

      let isNew = false;
      let credentialChanged = false;
      let intentsChanged = false;
      if (!bot) {
        bot = this.#create(stored, secret, config);
        this.#bots.set(stored.appId, bot);
        isNew = true;
        credentialChanged = true;
      } else {
        credentialChanged = bot.appSecret !== secret;
        // intents 只在 IDENTIFY 时生效：开启/关闭私域消息或论坛事件必须重连。
        intentsChanged = bot.config.guildMessageEvents !== config.guildMessageEvents
          || bot.config.forumEvents !== config.forumEvents;
        bot.stored = stored;
        bot.enabled = stored.enabled;
        bot.appSecret = secret;
        bot.config = config;
        if (credentialChanged) bot.client.resetAuthCache();
      }

      bot.presets = await this.#options.resolvePresets(config);

      if (!stored.enabled) {
        await bot.ws.stop();
        continue;
      }
      const state = bot.ws.status.state;
      // 新建 / 凭据变化 / 之前没连上 → 重新发起连接；已连接的不打断。
      if (isNew || credentialChanged || intentsChanged || state === "idle" || state === "failed") {
        void bot.ws.start(config);
      }
    }

    // 已删除的机器人：断开并从表里移除。
    for (const [appId, bot] of [...this.#bots]) {
      if (seen.has(appId)) continue;
      this.#disposeBotLocals(bot);
      await bot.ws.stop();
      this.#bots.delete(appId);
      this.#options.logger.info(`[dsh-qqbot] 机器人 ${appId} 已移除，连接已断开`);
    }
    this.#notifyChanged();
  }

  #disposeBotLocals(bot: BotRuntime): void {
    bot.typing.stopAll();
    bot.approvals.dispose();
    bot.questions.dispose();
    bot.dmNames?.stop();
    bot.profileStore?.stopFor(bot.appId);
    for (const [k, v] of this.#deliveryOwner) if (v === bot.appId) this.#deliveryOwner.delete(k);
    for (const [k, v] of this.#sessionOwner) if (v === bot.appId) this.#sessionOwner.delete(k);
    this.#statsSaved.delete(bot.appId);
  }

  #buildConfig(stored: StoredBot, secret: string): QqbotConfig {
    return resolveConfig({
      entry: this.#options.entryConfig,
      stored: {
        // 该机器人独立的行为配置（工作区 / 策略 / 调优）与传输/凭据配置。
        ...stored.config,
        adminToken: this.#options.adminToken(),
        // 适配器实例名按机器人区分（事件 source / 日志定位）。
        source: `qq-${stored.appId}`,
      },
      credentials: { appId: stored.appId, appSecret: secret },
    });
  }

  #create(stored: StoredBot, secret: string, config: QqbotConfig): BotRuntime {
    const bot: BotRuntime = {
      appId: stored.appId,
      appSecret: secret,
      enabled: stored.enabled,
      stored,
      config,
      state: createBotState(),
      valueFilterState: createValueFilterState(),
      presets: { agentPreset: "", permissionPreset: "" },
      selfOpenids: new Map(),
      userProfiles: new Map(),
      profileStore: undefined as unknown as UserProfileStore,
      dmNames: undefined as unknown as DmNameStore,
      // 占位：下面立即替换（对象需要自引用闭包）
      client: undefined as unknown as QqApiClient,
      ws: undefined as unknown as QqWsSource,
      typing: undefined as unknown as TypingKeeper,
      approvals: undefined as unknown as ApprovalManager,
      questions: undefined as unknown as UserQuestionBridge,
      archiver: undefined as unknown as Archiver,
      refIndex: undefined as unknown as RefIndex,
      selfStore: undefined as unknown as SelfOpenidStore,
      proactiveSend: undefined as unknown as BotRuntime["proactiveSend"],
    };
    bot.client = new QqApiClient({
      getCredentials: () => ({ appId: bot.appId, appSecret: bot.appSecret }),
      getApiBase: () => bot.config.apiBase,
      getTokenUrl: () => bot.config.tokenUrl,
      logger: this.#options.logger,
      getSdk: () => bot.ws.sdk,
    });
    bot.typing = new TypingKeeper(bot.client, this.#options.logger);
    bot.approvals = new ApprovalManager(bot.client, this.#options.logger, {
      consume: () => this.#options.quota ? this.#options.quota.tryConsume(1, bot.appId) : Promise.resolve(true),
      refund: () => this.#options.quota ? this.#options.quota.refund(1, bot.appId) : Promise.resolve(),
      onSent: () => { bot.state.counters.proactive += 1; },
    });
    bot.questions = new UserQuestionBridge(bot.client, this.#options.logger);
    bot.archiver = new Archiver(
      () => bot.config.archiveEnabled && (this.#options.archiveEnabled?.() ?? true),
      this.#options.logger,
      bot.appId,
    );
    bot.refIndex = new RefIndex({ logger: this.#options.logger, appId: bot.appId });
    // 历史引用索引异步加载（缓存性质，加载慢不影响建连与收发）。
    void bot.refIndex.load();
    // 持久化运行统计异步读回：与内存计数取 max 合并（计数单调递增，max 对竞态安全）。
    void this.#restoreCounters(bot);
    // 已学习的各群自身 openid 异步读回（判定全量消息 @ 的是不是本 bot）。
    bot.selfStore = new SelfOpenidStore(this.#options.logger);
    void bot.selfStore.load(bot.appId).then((map) => {
      for (const [group, id] of map) bot.selfOpenids.set(group, id);
    });
    // 已学习的用户资料异步读回（归档头像昵称重启不丢）。
    bot.profileStore = new UserProfileStore(this.#options.logger);
    void bot.profileStore.load(bot.appId).then((map) => {
      for (const [openid, profile] of map) {
        if (!bot.userProfiles.has(openid)) bot.userProfiles.set(openid, profile);
      }
    });
    // 私聊名称：读回持久化表，并从历史归档回填早期私聊的发送者昵称。
    bot.dmNames = new DmNameStore(this.#options.logger, bot.appId);
    void bot.dmNames.load().then(() => bot.dmNames.backfill());
    bot.ws = new QqWsSource({
      logger: this.#options.logger,
      onEvent: (eventType, payload, deliveryId) => {
        this.registerDelivery(deliveryId, bot.appId);
        this.#options.onEvent(bot, eventType, payload, deliveryId);
      },
      onRawEvent: (eventType, data) => {
        this.#options.onRawEvent?.(bot, eventType, data);
      },
      onReady: (data) => {
        this.#options.onReady?.(bot.appId, data);
      },
      onGuildMessage: (message) => {
        this.#options.onGuildMessage?.(bot, message);
      },
      onInteraction: (event) => {
        this.#options.onInteraction?.(bot, event);
      },
      onStatusChange: () => {
        this.#notifyChanged();
      },
    });
    bot.proactiveSend = async <T>(send: () => Promise<T>, options?: { useQuota?: boolean }): Promise<T> => {
      const useQuota = options?.useQuota ?? true;
      const q = this.#options.quota;
      if (useQuota && q && !(await q.tryConsume(1, bot.appId))) {
        throw new Error(bot.config.replyLocale === "en"
          ? "Daily proactive message quota exhausted (quotaPerDay); raise it in settings or try tomorrow."
          : "今日主动消息配额已用尽（quotaPerDay），可在设置中调高额度或明日再试");
      }
      try {
        const result = await send();
        bot.state.counters.proactive += 1;
        return result;
      } catch (error) {
        if (useQuota && q) await q.refund(1, bot.appId).catch(() => undefined);
        throw error;
      }
    };
    return bot;
  }

  /** 手动重连指定机器人（设置界面「重试连接」）。 */
  async reconnect(appId?: string): Promise<BotRuntime | undefined> {
    const bot = appId ? this.get(appId) : this.primary();
    if (!bot) return undefined;
    await bot.ws.start(bot.config);
    return bot;
  }

  // ── 运行统计持久化 ─────────────────────────────────────────────────────────

  /** 读回持久计数并与内存取 max 合并（启动时调用，异步不阻塞建连）。 */
  async #restoreCounters(bot: BotRuntime): Promise<void> {
    const [saved, savedDaily, savedHourly, savedToken, savedTokenChats] = await Promise.all([
      this.#stats.load(bot.appId),
      this.#stats.loadDaily(bot.appId),
      this.#stats.loadHourly(bot.appId),
      this.#stats.loadTokenDaily(bot.appId),
      this.#stats.loadTokenChats(bot.appId),
    ]);
    const counters = bot.state.counters;
    for (const key of Object.keys(ZERO_COUNTERS) as (keyof typeof ZERO_COUNTERS)[]) {
      if (saved[key] > counters[key]) counters[key] = saved[key];
    }
    // 按天计数按天取 max 合并（同一天重启后继续累加，跨天各算各的）。
    for (const [day, n] of Object.entries(savedDaily)) {
      if (n > (bot.state.dailyReceived[day] ?? 0)) bot.state.dailyReceived[day] = n;
    }
    // 按小时计数同理（同一小时取 max，跨小时互不影响）。
    for (const [hour, n] of Object.entries(savedHourly)) {
      if (n > (bot.state.hourlyReceived[hour] ?? 0)) bot.state.hourlyReceived[hour] = n;
    }
    // token 按天逐字段取 max（单调递增，重启后继续累加）。
    mergeTokenDaily(bot.state.tokenDaily, savedToken);
    // 会话维度 token 明细同理（同 chatKey 同天取 max）。
    mergeTokenChats(bot.state.tokenChats, savedTokenChats);
  }

  /** 把所有机器人的当前计数落盘（值无变化跳过）。 */
  async #flushStats(): Promise<void> {
    for (const bot of this.#bots.values()) {
      // 累计计数与按天计数各自独立变化，分开比较快照，避免一方变化漏写另一方。
      const countersJson = JSON.stringify(bot.state.counters);
      if (this.#statsSaved.get(bot.appId) !== countersJson) {
        this.#statsSaved.set(bot.appId, countersJson);
        await this.#stats.save(bot.appId, bot.state.counters);
      }
      const dailyJson = JSON.stringify(bot.state.dailyReceived);
      if (this.#statsDailySaved.get(bot.appId) !== dailyJson) {
        this.#statsDailySaved.set(bot.appId, dailyJson);
        await this.#stats.saveDaily(bot.appId, bot.state.dailyReceived);
      }
      const hourlyJson = JSON.stringify(bot.state.hourlyReceived);
      if (this.#statsHourlySaved.get(bot.appId) !== hourlyJson) {
        this.#statsHourlySaved.set(bot.appId, hourlyJson);
        await this.#stats.saveHourly(bot.appId, bot.state.hourlyReceived);
      }
      const tokenJson = JSON.stringify(bot.state.tokenDaily);
      if (this.#statsTokenSaved.get(bot.appId) !== tokenJson) {
        this.#statsTokenSaved.set(bot.appId, tokenJson);
        await this.#stats.saveTokenDaily(bot.appId, bot.state.tokenDaily);
      }
      const tokenChatsJson = JSON.stringify(bot.state.tokenChats);
      if (this.#statsTokenChatsSaved.get(bot.appId) !== tokenChatsJson) {
        this.#statsTokenChatsSaved.set(bot.appId, tokenChatsJson);
        await this.#stats.saveTokenChats(bot.appId, bot.state.tokenChats);
      }
    }
  }

  async stopAll(): Promise<void> {
    await this.#flushStats().catch(() => undefined);
    if (this.#statsTimer) {
      clearInterval(this.#statsTimer);
      this.#statsTimer = null;
    }
    for (const bot of this.#bots.values()) {
      this.#disposeBotLocals(bot);
      await bot.ws.stop();
    }
    this.#bots.clear();
    this.#deliveryOwner.clear();
    this.#sessionOwner.clear();
  }
}
