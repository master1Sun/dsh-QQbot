/**
 * 插件配置：运行时解析。
 *
 * 配置来源合并（高 → 低）：cordis entry 配置 > config.json（设置界面保存）>
 * credentials.json（扫码 / 手动保存的凭据）> 环境变量（仅 appId/appSecret）> 默认值。
 * 解析是容错的：缺凭据不抛错（插件照常加载，状态接口提示未配置，引导扫码/填写）。
 */
import { MAX_REPLIES_CAP, MAX_REPLIES_DEFAULT } from "./passive-reply.js";

/** 可选的显式模型路由，格式 "provider/model[:输出token上限]"。 */
export interface QqbotModelSelection {
  provider: string;
  model: string;
  maxTokens?: number;
}

/**
 * 关键词自动回复规则：消息命中关键词时，程序直接发预设文本（不调用 AI、不吃主动配额）。
 * match=contains 按子串匹配（默认）；match=exact 要求归一化后整段相等。
 */
export interface AutoReplyRule {
  /** 触发关键词（不能为空）。 */
  keyword: string;
  /** 命中的回复文本（不能为空）。 */
  reply: string;
  /** 匹配方式：包含子串 / 整段相等。 */
  match: "contains" | "exact";
}

/** 容错解析自动回复规则：只保留 keyword/reply 都非空的项，match 非法回退 contains。 */
export function resolveAutoReplies(raw: unknown): AutoReplyRule[] {
  if (!Array.isArray(raw)) return [];
  const out: AutoReplyRule[] = [];
  for (const item of raw) {
    if (!item || typeof item !== "object" || Array.isArray(item)) continue;
    const r = item as Record<string, unknown>;
    const keyword = typeof r.keyword === "string" ? r.keyword.trim() : "";
    const reply = typeof r.reply === "string" ? r.reply.trim() : "";
    if (!keyword || !reply) continue;
    out.push({ keyword, reply, match: r.match === "exact" ? "exact" : "contains" });
  }
  return out;
}

/**
 * 按群覆盖配置：对特定群 openid 覆盖一部分行为字段，其余字段跟随机器人默认。
 * 只允许覆盖"聊天行为"子集（阈值/冷却/白名单/敏感词/Preset 等），
 * 不放行凭据、传输（apiBase/tokenUrl）、工作区等系统级字段。
 * 所有字段可选：缺省 = 跟随机器人级配置。
 */
export interface GroupOverrideConfig {
  chatMode?: "agent" | "direct";
  directHistoryMax?: number;
  groupFullReply?: boolean;
  valueThreshold?: number;
  groupCooldownMs?: number;
  senderCooldownMs?: number;
  atContextMessages?: number;
  replyChunkChars?: number;
  maxRepliesPerMessage?: number;
  markdownReply?: boolean;
  memoryEnabled?: boolean;
  bannedWords?: string[];
}

/** 群覆盖里允许出现的字段（写入/合并时的白名单，防止夹带系统级字段）。 */
export const GROUP_OVERRIDE_FIELDS = [
  "chatMode", "directHistoryMax", "groupFullReply", "valueThreshold", "groupCooldownMs", "senderCooldownMs",
  "atContextMessages", "replyChunkChars", "maxRepliesPerMessage",
  "markdownReply", "memoryEnabled", "bannedWords",
] as const satisfies ReadonlyArray<keyof GroupOverrideConfig>;

export interface QqbotConfig {
  appId: string;
  appSecret: string;
  secretEnv: string;
  /** 凭据来源（status 展示）：config / secretEnv / store / env / none。 */
  credentialSource: string;
  source: string;
  adminToken: string;
  workspacePath: string;
  /** 回复生成方式：agent=走 dsh 会话；direct=直连模型、不建会话。 */
  chatMode: "agent" | "direct";
  /** 直连模式每聊天保留的历史轮数。 */
  directHistoryMax: number;
  /** QQ 会话回合结束后归档，不在 dsh 聊天列表里显示。 */
  hideInDshChat: boolean;
  agentPreset: string;
  permissionPreset: string;
  model: QqbotModelSelection | null;
  allowC2c: boolean;
  allowGroups: string[];
  allowUsers: string[];
  /** 是否响应其他机器人发出的消息（默认关闭：忽略，防止机器人互相触发刷屏）。 */
  respondToBots: boolean;
  atContextMessages: number;
  groupBufferMax: number;
  replyChunkChars: number;
  maxRepliesPerMessage: number;
  proactiveFallback: boolean;
  /** 消息本地归档（审计轨迹），写入 ~/.dsh/qqbot/archive/。 */
  archiveEnabled: boolean;
  /** 归档保留月数：0=永久保留（默认）；N=只保留当前月及此前 N-1 个月，更早的整月归档在启动时清理。 */
  archiveRetentionMonths: number;
  /**
   * 归档媒体保存级别：
   *   off        = 不保存任何媒体（默认，只留文本与文件名）
   *   image     = 保存图片到 archive/images/
   *   imageVideo= 保存图片与视频到 archive/images/ 与 archive/videos/
   *   all       = 图片 / 视频 / 其它文件全部保存
   * 未开启时归档里只有文字，图片与文件不会被落盘（省磁盘，也避免留存敏感内容）。
   */
  archiveMedia: "off" | "image" | "imageVideo" | "all";
  /**
   * 归档媒体单个体积上限（MB）。仅 bots.json 可配（设置页不展示），
   * 修改 bots.json 对应字段后重启生效。
   */
  archiveMediaMaxImageMB: number;
  /** 归档视频单个体积上限（MB），仅 bots.json 可配（设置页不展示）。 */
  archiveMediaMaxVideoMB: number;
  /** 归档其它文件单个体积上限（MB），仅 bots.json 可配（设置页不展示）。 */
  archiveMediaMaxFileMB: number;
  /** 回复优先用 QQ Markdown（msg_type=2），平台拒绝时逐条回退纯文本。 */
  markdownReply: boolean;
  /**
   * 单聊流式回复：模型边写边把「当前全文」推给 QQ `stream_messages`
   * （2026-07 官方公开的单聊接口），同一条气泡原地变长，等正文写完再补 DONE 帧。
   * 平台只对单聊开放该接口；群聊仍是一次性分片发送（每段一条消息）。
   * 开流后一帧都没成 / 平台不支持 / 入站消息超过 5 分钟 → 自动回退普通被动回复，内容不丢。
   */
  streamReply: boolean;
  /**
   * 出站引用范围（仅群聊生效，单聊一律不引用）：off=不引用；at=仅群 @ 回复引用（避免群全量刷屏）；
   * all=群聊全部回复都引用。引用通过 QQ 原生 message_reference 渲染为可点击定位的引用卡片。
   * 引用卡片与被动回复凭证 msg_id 同传（2026-09 实测矩阵：仅 message_reference 的主动消息通道
   * 手机端同一条内容出现两条；仅 msg_id 不显示引用；被动同传是唯一「有引用且只出现一次」的组合）。
   * 卡片发送失败自动降级为普通被动回复（无卡片，内容不丢）。
   * 入站引用（解析用户引用的上一条消息并注入上下文）不受此开关影响，始终生效。
   */
  quoteReply: "off" | "at" | "all";
  /** 入站引用上下文注入模型的被引用原文字数上限（超长截断）。 */
  quoteMaxChars: number;
  /** 群全量消息直连回复开关：开启全量直连，关闭按价值过滤。 */
  groupFullReply: boolean;
  /** 价值评分阈值（0–10）。 */
  valueThreshold: number;
  /** 同群两次全量回复最小间隔（毫秒）。 */
  groupCooldownMs: number;
  /** 同一发送者两次被回复最小间隔（毫秒）。 */
  senderCooldownMs: number;
  apiBase: string;
  tokenUrl: string;
  /** 入站图片/文件附件转发进会话（让模型"看"图）。 */
  multimodalInbound: boolean;
  /**
   * 语音消息处理方式：off=忽略；note=注入说明占位（优先平台自带转写）；
   * download=下载并注入 URL；asr=调用 asrEndpoint 转写（POST { url } → { text }）；
   * stt=下载音频本地转码后调用 OpenAI 兼容 /audio/transcriptions 转写（失败回退平台转写）。
   */
  voiceTranscription: "off" | "note" | "download" | "asr" | "stt";
  /** 外部语音转写服务（POST 音频字节/URL → 返回文本），voiceTranscription=asr 时使用。 */
  asrEndpoint: string;
  /** STT 服务 Base URL（OpenAI 兼容，如 https://api.openai.com/v1），voiceTranscription=stt 时使用。 */
  sttBaseUrl: string;
  /** STT 服务 API Key（Bearer），voiceTranscription=stt 时使用。 */
  sttApiKey: string;
  /** STT 模型名（如 whisper-1），voiceTranscription=stt 时使用。 */
  sttModel: string;
  /** 单聊回复自动转语音（文字 → TTS → 语音气泡）。合成失败自动回退文字回复。 */
  ttsReply: boolean;
  /** TTS 服务 Base URL（OpenAI 兼容 /audio/speech）。 */
  ttsBaseUrl: string;
  /** TTS 服务 API Key（Bearer）。 */
  ttsApiKey: string;
  /** TTS 模型名（如 tts-1 / gpt-4o-mini-tts）。 */
  ttsModel: string;
  /** TTS 发音人（OpenAI 兼容接口的 voice 参数）。 */
  ttsVoice: string;
  /** 单聊处理消息期间发送「正在输入」状态（QQ 平台能力仅限单聊），回复发出后停止。 */
  typingIndicator: boolean;
  /** 按钮审批：AI 请求执行敏感操作时发送「允许/拒绝」按钮消息，点击回调回传决定。 */
  approvalButtons: boolean;
  /** 文件内容识别：收到文本类文件（txt/md/json/csv/代码等）时下载并截取内容注入模型上下文。 */
  fileIngestion: boolean;
  /** 入群/加好友欢迎语开关。 */
  welcomeEnabled: boolean;
  /** 欢迎语模板（{nick} 占位昵称）。 */
  welcomeMessage: string;
  /** 用户用 🗑️ 表情回应机器人消息时撤回它。 */
  reactionRecall: boolean;
  /** 群消息命中这些词时撤回并跳过回复（敏感词过滤）。 */
  bannedWords: string[];
  /** 每聊天的长期记忆（跨 /new 保留上下文）。 */
  memoryEnabled: boolean;
  /**
   * 每个群/单聊允许的定时消息条数上限（0 = 不限，默认 15）。
   * 仅 bots.json 可配（设置页不展示）。
   */
  scheduleMaxPerChat: number;
  /**
   * 订阅频道私域全量消息事件（MESSAGE_CREATE，intents 1<<9）。
   * 仅私域机器人可在开发者中心申请该权限；无权限却开启会导致 WebSocket 鉴权失败，默认关闭。
   */
  guildMessageEvents: boolean;
  /**
   * 订阅论坛事件（FORUM_*，intents 1<<28）。
   * 仅私域机器人可用；用于「新帖自动回帖 / 评论@回复」，默认关闭。
   */
  forumEvents: boolean;
  /** 主动消息每日配额（0=不限制）；超出后停止主动发送并告警。 */
  quotaPerDay: number;
  /** 发给 QQ 用户的回复文案语言：zh=中文（默认）；en=英文。 */
  replyLocale: "zh" | "en";
  /** 出站回复净化：剥离模型输出中的 system-reminder / <think> 等隐藏标签块（防内部内容泄漏）。 */
  sanitizeReplies: boolean;
  /**
   * Markdown 图片强校验（平台 force_verify_image_resource，20260810）：
   * 开启后 Markdown 消息里的图片资源转存失败即中断发送并报错（默认关闭，保持平台原有行为——
   * 失败时消息仍发出但图片丢失）。
   */
  forceVerifyImage: boolean;
  /** 媒体 URL SSRF 防护：拒绝请求内网/保留地址（qqbot_send_* 工具的 url 来源）。 */
  ssrfGuard: boolean;
  /** 本地路径白名单：qqbot_send_* 工具只能发送工作区/插件数据目录内的文件。 */
  localPathWhitelist: boolean;
  /** 定时任务 tool 模式（在本机执行命令）：默认关闭，需在设置页显式开启。 */
  toolCommandEnabled: boolean;
  /** 「对话权限」注入：把 _default.md 包成指令块注入 prompt 顶部（openclaw 风格）。 */
  permissionInjection: boolean;
  /** 权限管理员 openid 白名单：空 = 不设限（任何人可改默认权限）；配了则仅名单内可改，"*" = 全部。 */
  permissionAdmins: string[];
  /** 按群覆盖配置：群 openid → 覆盖字段（仅聊天行为子集）。 */
  groupOverrides: Record<string, GroupOverrideConfig>;
}

function str(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

/**
 * "provider/model" 或 "provider/model:cap" → 显式模型路由；非法返回 null。
 * 模型 id 自身可能含 "/"（如 deepseek-ai/DeepSeek-V4.1-Flash），所以只能在第一个
 * "/" 处切出 provider，其余整段是模型 id；只有结尾的 :<正整数> 才算 maxTokens。
 */
export function parseModelSelection(raw: string): QqbotModelSelection | null {
  const text = raw.trim();
  const slash = text.indexOf("/");
  if (slash <= 0 || slash === text.length - 1) return null;
  const provider = text.slice(0, slash);
  const rest = text.slice(slash + 1);
  const tail = /^(.*):(\d+)$/.exec(rest);
  const model = tail ? tail[1] : rest;
  if (!model) return null;
  const cap = tail ? Number(tail[2]) : Number.NaN;
  return {
    provider,
    model,
    ...(Number.isSafeInteger(cap) && cap > 0 ? { maxTokens: cap } : {}),
  };
}

/**
 * QqbotModelSelection → "provider/model[:cap]"。
 * config.get 回读设置页用：生效配置里的 model 已解析为对象，
 * 设置页下拉期望与保存时一致的字符串形式，须反向序列化。
 */
export function stringifyModelSelection(model: QqbotModelSelection | null | undefined): string {
  if (!model || typeof model.provider !== "string" || typeof model.model !== "string") return "";
  if (!model.provider || !model.model) return "";
  return `${model.provider}/${model.model}${model.maxTokens ? `:${model.maxTokens}` : ""}`;
}

function clampInt(value: unknown, min: number, max: number, fallback: number): number {
  const n = Number(value);
  if (!Number.isSafeInteger(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

function boolOr(value: unknown, fallback: boolean): boolean {
  return typeof value === "boolean" ? value : fallback;
}

/** 枚举取值：不在白名单内回退到默认值。 */
function oneOf<T extends string>(value: unknown, options: readonly T[], fallback: T): T {
  return typeof value === "string" && (options as readonly string[]).includes(value) ? (value as T) : fallback;
}

function listOr(value: unknown, fallback: string[]): string[] {
  return Array.isArray(value) && value.every((v) => typeof v === "string") && value.length > 0
    ? value as string[]
    : fallback;
}

/** 容错解析按群覆盖配置：只保留白名单字段、数值 clamp、丢弃非法群 openid。 */
export function resolveGroupOverrides(raw: unknown): Record<string, GroupOverrideConfig> {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const out: Record<string, GroupOverrideConfig> = {};
  for (const [openid, value] of Object.entries(raw as Record<string, unknown>)) {
    const id = openid.trim();
    if (!id || !value || typeof value !== "object" || Array.isArray(value)) continue;
    const src = value as Record<string, unknown>;
    const ov: GroupOverrideConfig = {};
    for (const field of GROUP_OVERRIDE_FIELDS) {
      const v = src[field];
      if (v === undefined || v === null) continue;
      switch (field) {
        case "chatMode":
          if (v === "agent" || v === "direct") ov.chatMode = v;
          break;
        case "directHistoryMax":
          ov.directHistoryMax = clampInt(v, 0, 100, 20);
          break;
        case "groupFullReply":
        case "markdownReply":
        case "memoryEnabled":
          if (typeof v === "boolean") ov[field] = v;
          break;
        case "valueThreshold":
          ov.valueThreshold = clampInt(v, 0, 10, 5);
          break;
        case "atContextMessages":
          ov.atContextMessages = clampInt(v, 0, 50, 2);
          break;
        case "replyChunkChars":
          ov.replyChunkChars = clampInt(v, 200, 4000, 1000);
          break;
        case "maxRepliesPerMessage":
          ov.maxRepliesPerMessage = clampInt(v, 1, MAX_REPLIES_CAP, MAX_REPLIES_DEFAULT);
          break;
        case "groupCooldownMs":
        case "senderCooldownMs":
          ov[field] = clampInt(v, 0, 30 * 60_000, 60_000);
          break;
        case "bannedWords":
          if (Array.isArray(v)) {
            ov.bannedWords = v.filter((w): w is string => typeof w === "string" && w.trim().length > 0)
              .map((w) => w.trim());
          }
          break;
      }
    }
    if (Object.keys(ov).length > 0) out[id] = ov;
  }
  return out;
}

/**
 * 按群取生效配置：该群有覆盖时合并（群覆盖 > 机器人默认），否则原样返回。
 * 返回浅拷贝（有覆盖时），调用方可安全读取；不会修改传入对象。
 */
export function configForGroup(config: QqbotConfig, groupOpenid: string): QqbotConfig {
  const override = groupOpenid ? config.groupOverrides?.[groupOpenid] : undefined;
  if (!override) return config;
  return { ...config, ...override };
}

/** 本条消息的回复模式：群消息按群直连优先，否则 @ 走 agent、非 @ 走直连；单聊沿用配置。 */
export function resolveMessageChatMode(
  config: QqbotConfig,
  scope: "group" | "c2c",
  groupOpenid: string,
  isAt: boolean,
): "agent" | "direct" {
  if (scope !== "group") return config.chatMode;
  if (groupOpenid && config.groupOverrides?.[groupOpenid]?.chatMode === "direct") return "direct";
  return isAt ? "agent" : "direct";
}

/** 非 @ 群消息是否绕过价值过滤与冷却。 */
export function bypassGroupReplyGate(args: {
  groupPluginOn: boolean;
  groupFullReply: boolean;
  isAt: boolean;
}): boolean {
  return !args.isAt && (!args.groupPluginOn || args.groupFullReply);
}

export interface ConfigOverrides {
  /** cordis entry 传入的显式配置（最高优先级，只取非空值）。 */
  entry?: Partial<QqbotConfig>;
  /** 设置界面 config.json。 */
  stored?: Record<string, unknown>;
  /** credentials.json（扫码 / 手动保存）。 */
  credentials?: { appId?: string; appSecret?: string };
}

/** 容错解析：缺凭据不抛错，credentialSource 记录实际来源。 */
export function resolveConfig({ entry = {}, stored = {}, credentials = {} }: ConfigOverrides = {}): QqbotConfig {
  const pick = (key: keyof QqbotConfig & string): unknown =>
    entry[key] !== undefined && entry[key] !== "" ? entry[key] : stored[key];

  // 凭据：多机器人下，每个机器人的 per-bot 凭据（credentials）为权威来源；entry 直填 / 环境变量仅兜底。
  // 否则 entry 上残留的旧 appId/appSecret 会覆盖 per-bot 凭据，导致「invalid appid or secret」(100016)。
  // secretEnv 已在运行时由 resolveSecret 解析并注入 credentials.appSecret，故此处无需再读 entry.secretEnv。
  const envAppId = process.env.QQBOT_APP_ID ?? "";
  const envSecret = process.env.QQBOT_APP_SECRET ?? "";
  const appId = str(credentials.appId) || str(entry.appId) || envAppId;
  const appSecret = str(credentials.appSecret) || str(entry.appSecret) || envSecret;
  const credentialSource = str(credentials.appSecret)
    ? "store"
    : str(entry.appSecret)
      ? "config"
      : envSecret ? "env" : "none";

  return {
    appId,
    appSecret,
    secretEnv: str(pick("secretEnv") as string),
    credentialSource: appId && appSecret ? credentialSource : "none",
    source: str(pick("source") as string) || "primary-qq",
    adminToken: str(pick("adminToken") as string),
    workspacePath: str(pick("workspacePath") as string) || process.cwd(),
    // chatMode / directHistoryMax 仅按群配置可设，全局层固定默认。
    chatMode: "agent",
    directHistoryMax: 20,
    hideInDshChat: boolOr(pick("hideInDshChat"), false),
    agentPreset: str(pick("agentPreset") as string),
    permissionPreset: str(pick("permissionPreset") as string),
    model: parseModelSelection(str(pick("model") as string)),
    allowC2c: boolOr(pick("allowC2c"), true),
    allowGroups: listOr(pick("allowGroups"), ["*"]),
    allowUsers: listOr(pick("allowUsers"), ["*"]),
    respondToBots: boolOr(pick("respondToBots"), false),
    atContextMessages: clampInt(pick("atContextMessages"), 0, 50, 2),
    groupBufferMax: clampInt(pick("groupBufferMax"), 0, 200, 50),
    replyChunkChars: clampInt(pick("replyChunkChars"), 200, 4000, 1000),
    maxRepliesPerMessage: clampInt(pick("maxRepliesPerMessage"), 1, MAX_REPLIES_CAP, MAX_REPLIES_DEFAULT),
    proactiveFallback: boolOr(pick("proactiveFallback"), false),
    archiveEnabled: boolOr(pick("archiveEnabled"), true),
    // 归档保留月数：0=永久保留；上限 120 个月（10 年），防止误配成天文数字。
    archiveRetentionMonths: clampInt(pick("archiveRetentionMonths"), 0, 120, 0),
    archiveMedia: oneOf(pick("archiveMedia"), ["off", "image", "imageVideo", "all"], "off"),
    // 归档媒体体积上限（MB）：仅 bots.json 可配（设置页不展示），默认 图8/视频64/文件32
    archiveMediaMaxImageMB: clampInt(pick("archiveMediaMaxImageMB"), 1, 512, 8),
    archiveMediaMaxVideoMB: clampInt(pick("archiveMediaMaxVideoMB"), 1, 2048, 64),
    archiveMediaMaxFileMB: clampInt(pick("archiveMediaMaxFileMB"), 1, 1024, 32),
    markdownReply: boolOr(pick("markdownReply"), true),
    streamReply: boolOr(pick("streamReply"), true),
    quoteReply: oneOf(pick("quoteReply"), ["off", "at", "all"], "at"),
    quoteMaxChars: clampInt(pick("quoteMaxChars"), 20, 1000, 120),
    groupFullReply: boolOr(pick("groupFullReply"), true),
    valueThreshold: clampInt(pick("valueThreshold"), 0, 10, 5),
    groupCooldownMs: clampInt(pick("groupCooldownMs"), 0, 30 * 60_000, 60_000),
    senderCooldownMs: clampInt(pick("senderCooldownMs"), 0, 30 * 60_000, 30_000),
    apiBase: str(pick("apiBase") as string) || "https://api.sgroup.qq.com",
    tokenUrl: str(pick("tokenUrl") as string) || "https://bots.qq.com/app/getAppAccessToken",
    multimodalInbound: boolOr(pick("multimodalInbound"), true),
    // 默认 note：语音优先用平台自带转写文本（asr_refer_text），仅 bots.json 可配（界面不展示）。
    voiceTranscription: oneOf(pick("voiceTranscription"), ["off", "note", "download", "asr", "stt"], "note"),
    asrEndpoint: str(pick("asrEndpoint") as string),
    sttBaseUrl: str(pick("sttBaseUrl") as string),
    sttApiKey: str(pick("sttApiKey") as string),
    sttModel: str(pick("sttModel") as string) || "whisper-1",
    ttsReply: boolOr(pick("ttsReply"), false),
    ttsBaseUrl: str(pick("ttsBaseUrl") as string),
    ttsApiKey: str(pick("ttsApiKey") as string),
    ttsModel: str(pick("ttsModel") as string) || "tts-1",
    ttsVoice: str(pick("ttsVoice") as string) || "alloy",
    typingIndicator: boolOr(pick("typingIndicator"), true),
    approvalButtons: boolOr(pick("approvalButtons"), true),
    fileIngestion: boolOr(pick("fileIngestion"), true),
    welcomeEnabled: boolOr(pick("welcomeEnabled"), true),
    welcomeMessage: str(pick("welcomeMessage") as string),
    reactionRecall: boolOr(pick("reactionRecall"), true),
    bannedWords: Array.isArray(pick("bannedWords"))
      ? (pick("bannedWords") as unknown[]).filter((w): w is string => typeof w === "string" && w.length > 0)
      : [],
    memoryEnabled: boolOr(pick("memoryEnabled"), true),
    // 0 = 不限；默认 15（定时消息按群/单聊计数）
    scheduleMaxPerChat: clampInt(pick("scheduleMaxPerChat"), 0, 500, 15),
    guildMessageEvents: boolOr(pick("guildMessageEvents"), false),
    forumEvents: boolOr(pick("forumEvents"), false),
    quotaPerDay: clampInt(pick("quotaPerDay"), 0, 100000, 50),
    replyLocale: oneOf(pick("replyLocale"), ["zh", "en"], "zh"),
    sanitizeReplies: boolOr(pick("sanitizeReplies"), true),
    forceVerifyImage: boolOr(pick("forceVerifyImage"), false),
    ssrfGuard: boolOr(pick("ssrfGuard"), true),
    localPathWhitelist: boolOr(pick("localPathWhitelist"), true),
    toolCommandEnabled: boolOr(pick("toolCommandEnabled"), false),
    permissionInjection: boolOr(pick("permissionInjection"), true),
    permissionAdmins: listOr(pick("permissionAdmins"), []),
    groupOverrides: resolveGroupOverrides(pick("groupOverrides")),
  };
}
