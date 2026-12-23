/**
 * 管理服务：设置界面（connection.rpc）与 HTTP 管理端点共用的操作集合。
 *
 * 多机器人架构：
 *  - 机器人库（bots.json）是唯一事实来源；凭据/传输与连接按机器人独立；
 *  - 行为配置（工作区 / 消息回复策略 / 回复调优）同样按机器人独立保存，
 *    config.get / config.save 带 appId 定位到具体机器人，不传时默认主机器人；
 *  - 主动消息 / 定时消息 按 appId 归属到具体机器人，不传 appId 时默认作用在「主机器人」；
 *  - 启用 / 停用 / 删除 / 设为主 都会触发 bots.sync() 热重建运行时（停/起对应连接）。
 */
import { homedir } from "node:os";
import { readdir, stat } from "node:fs/promises";
import path from "node:path";
import type { ModelOption } from "./catalogs.js";
import type { AdminDeps } from "./deps.js";
import { createPlatformHandlers } from "./handlers/platform.js";
import { createGroupModHandlers } from "./handlers/group-mod.js";
import { createArchiveHandlers } from "./handlers/archive.js";
import { createChatsHandlers } from "./handlers/chats.js";
import { seedChatRegistry } from "../infra/chat-registry.js";
import { createMemoryHandlers } from "./handlers/memory.js";
import { createScheduleHandlers } from "./handlers/schedule.js";
import { createAiUpdateHandlers } from "./handlers/ai-update.js";
import type { QrLoginManager } from "../qq/qr-login.js";
import type { ScheduleStore, Scheduler } from "../schedule/schedule.js";
import type { ScriptGenerator } from "../schedule/script-gen.js";
import { toShanghaiISO } from "../../shared/time.js";
import {
  sumChatSummaries,
  summarizeTokenChats,
  tokenTotal,
  ZERO_TOKEN_DAILY,
} from "../infra/token-usage.js";
import type { BotRuntimeManager, BotRuntime } from "../bots.js";
import {
  patchBotConfig,
  removeBot as storeRemoveBot,
  saveGlobalConfig,
  setBotEnabled,
  setBotName,
  setPrimaryBot,
  upsertBot,
  BOT_CONFIG_FIELDS,
  type GlobalConfig,
  type StoredBot,
} from "../infra/store-file.js";
import { loadAutoReplies, saveGroupAutoReplies } from "../infra/auto-replies.js";
import type { QqbotConfig } from "../../shared/config.js";
import { resolveConfig, stringifyModelSelection } from "../../shared/config.js";
import type { ReplyTarget } from "../../shared/types.js";
import type { ModerationService } from "../moderation/service.js";
import type { JoinApprovalService } from "../join-approval/service.js";
import type { GuildModerationService } from "../guild-moderation/service.js";
import type { GuildReplyService } from "../guild-reply/service.js";
import type { GuildKeywordService } from "../guild-keyword-mod/service.js";
import type { AiOpsService } from "../ai-ops/service.js";
import type { ChatMemoryStore } from "../infra/memory.js";
import { disabledFeatureForEndpoint, FEATURE_LABELS, type QqbotCore } from "../core.js";
import { parseAndValidate } from "../../shared/config-schema.js";

export interface AdminServiceContext {
  /** 多机器人运行时：所有按 appId 的查询 / 操作入口。 */
  bots: BotRuntimeManager;
  /** 全局配置（仅 adminToken；其余配置一律按机器人独立保存）。 */
  gconf: GlobalConfig;
  schedules: ScheduleStore;
  /** 调度器：设置页「测试」按钮执行一次（schedule.runOnce）。 */
  scheduler?: Scheduler;
  /** AI 脚本生成器：保存含 genPrompt 的任务后入队生成。 */
  scriptGen?: ScriptGenerator;
  qr: QrLoginManager;
  logger: Pick<Console, "info" | "warn" | "error">;
  /** webhook 运行时是否可用（不可用时 QQ 消息不会创建会话）。 */
  runtimeReady: () => boolean;
  /** cordis entry 显式配置（热更新时保持其优先级）。 */
  entryConfig: Partial<QqbotConfig>;
  /** 已配置的模型目录（读自宿主 settings.yaml）。 */
  listModels?: () => Promise<ModelOption[]>;
  /** 宿主 Agent Preset 目录（ctx.agentPresets 服务：list() + defaultId）。 */
  listAgentPresets?: () => Promise<{ defaultId: string; items: Array<{ id: string; label: string }> }>;
  /**
   * 宿主权限 Preset 目录（ctx.permissionPresets 服务：catalog()）——「工作区权限」下拉的数据源。
   * items 是「沙箱模式 + 审批策略」组合（如 read-only / workspace-write / danger-full-access / auto），
   * defaultPreset 是配置留空时新会话真正生效的那个。
   */
  listPermissionPresets?: () => Promise<{
    defaultPreset: string;
    items: Array<{ id: string; label: string; description?: string }>;
  }>;
  /** AI 群规审核服务（配置读写 / 日志；设置页「AI 群规审核」区使用）。 */
  moderation?: ModerationService;
  /** 入群 AI 自动审批服务（配置读写 / 执行 / 日志）。 */
  joinApproval?: JoinApprovalService;
  /** 频道 AI 接管服务（配置读写 / 日志；频道管理弹窗使用）。 */
  guildModeration?: GuildModerationService;
  /** 频道 AI 自动回帖服务（配置读写 / 日志）。 */
  guildReply?: GuildReplyService;
  /** 频道违规词自动处置服务（配置读写 / 日志；发言管理 Tab 使用）。 */
  guildKeyword?: GuildKeywordService;
  /** 每聊天长期记忆（记忆管理页列举 / 删除 / 清空）。 */
  memory?: ChatMemoryStore;
  /** AI 操作助手（群聊管理 / 频道管理对话式操作，本地优先省 token）。 */
  aiOps?: AiOpsService;
  /** 功能块内核：用于 RPC 开关门控与服务槽动态读取。 */
  core?: QqbotCore;
}

/** AppID 脱敏：保留前 4 与后 4 位。 */
const maskAppId = (appId: string): string =>
  appId.length <= 8 ? appId : `${appId.slice(0, 4)}••••${appId.slice(-4)}`;

export function createAdminService(ctx: AdminServiceContext) {
  const { bots, gconf, schedules, scriptGen, qr, logger, runtimeReady, moderation, joinApproval, guildModeration, guildReply, guildKeyword, aiOps } = ctx;
  const primaryAppId = () => bots.primaryAppId();

  /** 单个机器人的可序列化摘要（bots.list / status 共用）。 */
  const botSummary = (bot: BotRuntime) => {
    const ws = bots.statusOf(bot.appId);
    return {
      appId: bot.appId,
      appIdMasked: maskAppId(bot.appId),
      /** 用户自定义显示名称（空串表示未设置，界面回退平台昵称 / 脱敏 AppID）。 */
      name: bot.stored.name ?? "",
      source: bot.stored.source,
      savedAt: bot.stored.savedAt,
      enabled: bot.enabled,
      primary: bot.appId === primaryAppId(),
      ws: { state: ws.state, lastConnectedAt: ws.lastConnectedAt, lastError: ws.lastError },
      counters: { ...bot.state.counters },
      daily: { ...bot.state.dailyReceived },
      hourly: { ...bot.state.hourlyReceived },
      pendingReplies: bot.state.pending.size,
      boundSessions: bot.state.chatSession.size,
      groupBuffers: [...bot.state.groupBuffer.entries()].map(([openid, list]) => ({ openid, buffered: list.length })),
      /** 该机器人独立的行为配置（设置界面编辑对象）。 */
      config: { ...bot.stored.config },
    };
  };

  const status = () => ({
    ok: true,
    data: {
      sessionEnabled: runtimeReady(),
      runtimeReady: runtimeReady(),
      primaryAppId: primaryAppId(),
      bots: bots.list().map(botSummary),
    },
  });

  /**
   * token 用量：按天返回最近 30 天的明细 + 今日 + 累计 + 是否上报过。
   * 未指定 appId 时取主机器人；指定但不存在时返回空表（不报错，前端显示「未上报」）。
   */
  const tokenStats = (payload: Record<string, unknown>) => {
    const appId = typeof payload.appId === "string" && payload.appId ? payload.appId : primaryAppId();
    const bot = bots.get(appId) ?? bots.primary();
    const daily = (bot?.state.tokenDaily ?? {}) as Record<string, import("../../shared/types.js").TokenDaily>;
    // summarizeTokenChats 内部自行调 shanghaiDay(now)，这里必须传真实 epoch Date，
    // 不能传 shanghaiWallClock()（会重复 +8 小时导致「今日」跨到次日、统计为 0）。
    const now = new Date();

    // 会话维度明细。
    const chats = (bot?.state.tokenChats ?? {}) as Record<string, import("../../shared/types.js").TokenChatDaily>;
    const summaries = summarizeTokenChats(chats, now);
    const periods = sumChatSummaries(summaries);

    const scopeKeys = ["group", "c2c", "system"] as const;
    const scopes: Record<string, ReturnType<typeof sumChatSummaries>> = {};
    for (const scope of scopeKeys) {
      scopes[scope] = sumChatSummaries(summaries.filter((s) => s.scope === scope));
    }

    // 近 30 天趋势用全局按天表。
    const dayKeys = Object.keys(daily).sort();
    const recent = dayKeys.slice(-30).map((day) => {
      const e = daily[day] ?? ZERO_TOKEN_DAILY;
      return { day, input: e.input, output: e.output, cacheRead: e.cacheRead, cacheWrite: e.cacheWrite, reasoning: e.reasoning, steps: e.steps, total: tokenTotal(e) };
    });

    return {
      ok: true,
      data: {
        appId: bot?.appId ?? "",
        reported: periods.all.steps > 0,
        days: recent,
        periods,
        scopes,
        chats: summaries,
      },
    };
  };

  /** 私聊名称表：openid → 本人昵称（学习与归档回填，供运营总览显示名称而非 openid）。 */
  const userNames = (payload: Record<string, unknown>) => {
    const appId = typeof payload.appId === "string" && payload.appId ? payload.appId : primaryAppId();
    const bot = bots.get(appId) ?? bots.primary();
    const names: Record<string, string> = bot ? { ...bot.dmNames.snapshot() } : {};
    for (const [openid, profile] of bot?.userProfiles ?? []) {
      if (!names[openid] && profile.name) {
        names[openid] = profile.name;
        // 顺手固化到私聊名称表：即使资料缓存日后淘汰，昵称也仍保留。
        bot?.dmNames.learn(openid, profile.name);
      }
    }
    return { ok: true, data: names };
  };

  const configGet = async (appId?: string) => {
    // 返回「生效中的配置」（含默认值），保证设置页显示值与实际生效值完全一致——
    // 新建机器人时页面显示的就是真正生效的策略/调优/工作区，而非空白。
    const bot = (appId && bots.get(appId)) || bots.primary();
    const effective: QqbotConfig = bot
      ? bot.config
      : resolveConfig({
          entry: ctx.entryConfig,
          stored: {
            adminToken: gconf.adminToken ?? "",
          },
        });
    const config: Record<string, unknown> = {};
    const effectiveRec = effective as unknown as Record<string, unknown>;
    for (const f of BOT_CONFIG_FIELDS) {
      const v = effectiveRec[f];
      if (v === undefined) continue;
      // model 在生效配置里是解析后的对象（QqbotModelSelection），
      // 回读给设置页时须还原成 "provider/model[:cap]" 字符串，否则下拉无法回显。
      config[f] = f === "model" ? stringifyModelSelection(effective.model) : v;
    }
    return { ok: true, data: { appId: bot?.appId ?? "", config } };
  };

  const configSave = async (payload: Record<string, unknown>) => {
    const appId = (typeof payload.appId === "string" && payload.appId) || primaryAppId();
    if (!appId) return { ok: false, error: "没有可用的机器人（请先添加机器人）" };
    // adminToken 是全局项，单独落到 global.json，不进入单机器人配置。
    const { appId: _omit, adminToken, ...rest } = payload;
    void _omit;
    if (typeof adminToken === "string") {
      gconf.adminToken = adminToken.trim();
      await saveGlobalConfig(gconf);
    }
    // 宿主侧二次校验：只接受 schema 内字段，非 null 值过类型/枚举/区间校验（防绕过前端直调 RPC）。
    const clean: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(rest)) {
      if (!BOT_CONFIG_FIELDS.includes(k)) continue;
      clean[k] = v;
    }
    const nonNull = Object.fromEntries(Object.entries(clean).filter(([, v]) => v !== null));
    const modelObj = nonNull.model && typeof nonNull.model === "object" && !Array.isArray(nonNull.model);
    if (modelObj) delete nonNull.model;
    const parsed = parseAndValidate(JSON.stringify(nonNull));
    const issues = [
      ...(!parsed.ok ? [{ path: "", code: "syntax" }] : (parsed.issues ?? []).filter((i) => i.code !== "unknown")),
    ];
    if (issues.length) {
      return { ok: false, error: `配置字段校验失败：${issues.map((i) => `${i.path || "(root)"}(${i.code})`).join(", ")}` };
    }
    // 行为配置写入该机器人独立 config，仅对该机器人热生效。
    const savedFile = await patchBotConfig(appId, clean);
    const savedBot = savedFile.bots.find((b) => b.appId === appId);
    if (!savedBot) {
      return { ok: false, error: `机器人 ${maskAppId(appId)} 不存在，配置未写入` };
    }
    await bots.sync();
    logger.info(`[dsh-qqbot] 机器人 ${maskAppId(appId)} 的策略/调优/工作区配置已更新并热生效`);
    // 回读落盘后的配置（以 bots.json 为准），供客户端做端到端校验
    // （如确认 groupOverrides 中该群键确实写入）。
    return { ok: true, data: { saved: true, appId, groupOverrides: savedBot.config.groupOverrides ?? {} } };
  };

  /** 关键词回复：读取全部群的规则映射。 */
  const autoReplyList = async () => ({ ok: true, data: { map: await loadAutoReplies() } });

  /** 关键词回复：按群 openid 写入规则（空规则即删除该群）。 */
  const autoReplySave = async (payload: { groupOpenid?: unknown; rules?: unknown }) => {
    const groupOpenid = typeof payload.groupOpenid === "string" ? payload.groupOpenid.trim() : "";
    if (!groupOpenid) return { ok: false, error: "缺少群 openid" };
    const saved = await saveGroupAutoReplies(groupOpenid, payload.rules);
    logger.info(`[dsh-qqbot] 群 ${groupOpenid.slice(0, 10)}… 关键词回复已保存（${saved.rules.length} 条）`);
    return { ok: true, data: { groupOpenid, rules: saved.rules, map: saved.map } };
  };

  const credentialsSave = async (payload: { appId?: unknown; appSecret?: unknown }) => {
    const appId = typeof payload.appId === "string" ? payload.appId.trim() : "";
    const appSecret = typeof payload.appSecret === "string" ? payload.appSecret.trim() : "";
    if (!appId || !appSecret) return { ok: false, error: "appId 与 appSecret 必填" };
    const stored: StoredBot = {
      appId,
      appSecret,
      source: "manual",
      savedAt: toShanghaiISO(),
      enabled: true,
      config: {},
    };
    await upsertBot(stored);
    await bots.sync();
    logger.info(`[dsh-qqbot] 凭据已保存（手动），机器人 ${maskAppId(appId)} 已启用`);
    return { ok: true, data: { appId } };
  };

  const qrStart = async () => ({ ok: true, data: await qr.start() });
  const qrState = () => ({ ok: true, data: qr.snapshot() });
  const qrCancel = () => ({ ok: true, data: qr.cancel() });

  // ── 多机器人：卡片列表 / 启用 / 删除 / 设为主 ──────────────────────────────────

  const botsList = async () => ({
    ok: true,
    data: {
      primaryAppId: primaryAppId(),
      runtimeReady: runtimeReady(),
      bots: bots.list().map(botSummary),
    },
  });

  const botsSetPrimary = async (payload: { appId?: unknown }) => {
    const appId = typeof payload.appId === "string" ? payload.appId.trim() : "";
    if (!appId) return { ok: false, error: "缺少 appId" };
    if (!bots.get(appId)) return { ok: false, error: `未找到机器人 ${appId || "(空)"}` };
    await setPrimaryBot(appId);
    await bots.sync();
    logger.info(`[dsh-qqbot] 已设机器人 ${maskAppId(appId)} 为主机器人`);
    return { ok: true, data: { primaryAppId: appId } };
  };

  const botsEnable = async (payload: { appId?: unknown; enabled?: unknown }) => {
    const appId = typeof payload.appId === "string" ? payload.appId.trim() : "";
    // 严格解析布尔值：Boolean("false") 会得到 true，导致「停用」被误当成「启用」。
    if (typeof payload.enabled !== "boolean") return { ok: false, error: "enabled 必须为布尔值" };
    const enabled = payload.enabled;
    if (!appId) return { ok: false, error: "缺少 appId" };
    if (!bots.get(appId)) return { ok: false, error: `未找到机器人 ${appId || "(空)"}` };
    await setBotEnabled(appId, enabled);
    await bots.sync();
    logger.info(`[dsh-qqbot] 机器人 ${maskAppId(appId)} 已${enabled ? "启用" : "停用"}`);
    return { ok: true, data: { appId, enabled } };
  };

  /** 设置 / 清空机器人显示名称（仅影响本机界面展示，不改 QQ 开放平台昵称）。 */
  const botsRename = async (payload: { appId?: unknown; name?: unknown }) => {
    const appId = typeof payload.appId === "string" ? payload.appId.trim() : "";
    if (!appId) return { ok: false, error: "缺少 appId" };
    if (typeof payload.name !== "string") return { ok: false, error: "name 必须为字符串" };
    if (!bots.get(appId)) return { ok: false, error: `未找到机器人 ${appId || "(空)"}` };
    const name = payload.name.trim();
    if (name.length > 40) return { ok: false, error: "名称最多 40 个字符" };
    await setBotName(appId, name);
    await bots.sync();
    logger.info(`[dsh-qqbot] 机器人 ${maskAppId(appId)} 显示名称已${name ? `改为「${name}」` : "恢复默认"}`);
    return { ok: true, data: { appId, name } };
  };

  const botsRemove = async (payload: { appId?: unknown }) => {
    const appId = typeof payload.appId === "string" ? payload.appId.trim() : "";
    if (!bots.get(appId)) return { ok: false, error: `未找到机器人 ${appId || "(空)"}` };
    await storeRemoveBot(appId);
    await bots.sync();
    logger.info(`[dsh-qqbot] 已删除机器人 ${maskAppId(appId)}`);
    return { ok: true, data: { removed: appId } };
  };

  // ── 下拉目录：模型 / Agent Preset / 权限 Preset（读宿主真实配置） ──────────────

  const catalogs = async () => {
    const models: Array<{ id: string; label: string; group?: string }> = [];
    try {
      const configured = ctx.listModels ? await ctx.listModels() : [];
      for (const m of configured) {
        if (!m?.id || typeof m.id !== "string") continue;
        const slash = m.id.indexOf("/");
        const modelPart = slash > 0 ? m.id.slice(slash + 1) : m.id;
        const label = m.name && m.name !== modelPart ? `${m.name}（${m.id}）` : m.id;
        const group = typeof m.providerLabel === "string" && m.providerLabel
          ? m.providerLabel
          : typeof m.provider === "string" && m.provider ? m.provider : undefined;
        models.push({ id: m.id, label, group });
      }
    } catch (error) {
      logger.warn("[dsh-qqbot] 读取已配置模型失败:", error);
    }
    // 主机器人当前模型兜底并入（host 目录未含时仍可显示）。
    const primary = bots.primary();
    if (primary?.config.model) {
      const cur = `${primary.config.model.provider}/${primary.config.model.model}`;
      if (!models.some((m) => m.id === cur)) {
        models.unshift({ id: cur, label: `${cur}（当前）`, group: primary.config.model.provider });
      }
    }

    let presets: Array<{ id: string; label: string }> = [];
    try {
      const catalog = ctx.listAgentPresets ? await ctx.listAgentPresets() : { defaultId: "", items: [] };
      presets = (catalog.items ?? [])
        .filter((item) => item && typeof item.id === "string" && item.id)
        .map((item) => ({ id: item.id, label: item.label && item.label !== item.id ? `${item.label}（${item.id}）` : item.id }));
    } catch (error) {
      logger.warn("[dsh-qqbot] 读取 Agent Preset 目录失败:", error);
    }
    if (presets.length === 0) presets = [{ id: "default", label: "default" }];

    // 权限 Preset（工作区权限）：沙箱 + 审批的组合，宿主 permissionPresets 服务是唯一真源。
    // 宿主服务缺失（老版本 / 未装插件）时回落到官方默认三项，保证下拉永远可选。
    let permissionPresets: Array<{ id: string; label: string; description?: string }> = [];
    let permissionDefaultPreset = "";
    try {
      const catalog = ctx.listPermissionPresets ? await ctx.listPermissionPresets() : { defaultPreset: "", items: [] };
      permissionPresets = (catalog.items ?? [])
        .filter((item) => item && typeof item.id === "string" && item.id)
        .map((item) => ({
          id: item.id,
          label: typeof item.label === "string" && item.label ? item.label : item.id,
          ...(typeof item.description === "string" && item.description ? { description: item.description } : {}),
        }));
      permissionDefaultPreset = typeof catalog.defaultPreset === "string" ? catalog.defaultPreset : "";
    } catch (error) {
      logger.warn("[dsh-qqbot] 读取权限 Preset 目录失败:", error);
    }
    if (permissionPresets.length === 0) {
      permissionPresets = [
        { id: "read-only", label: "read-only" },
        { id: "workspace-write", label: "workspace-write" },
        { id: "danger-full-access", label: "danger-full-access" },
      ];
      permissionDefaultPreset = permissionDefaultPreset || "workspace-write";
    }

    return {
      ok: true,
      data: { models, agentPresets: presets, permissionPresets, permissionDefaultPreset },
    };
  };

  /**
   * 目录浏览：列出指定目录下的子文件夹（仅目录，不做任何写操作）。
   *
   * 「此电脑」虚拟层：Windows 各盘符之间没有文件系统父目录（dirname("C:\\")==="C:\\"），
   * 浏览到盘符根后再往上一级就到不了其他盘。约定哨兵路径 COMPUTER_PATH 表示虚拟的
   * 「此电脑」层级——返回本机所有盘符作为可进入的子目录；盘符根目录的 parent 也指向它。
   * （客户端 workspace-picker.tsx 持有同名哨兵常量，两侧必须一致。）
   */
  const COMPUTER_PATH = "__computer__";
  const isDriveRoot = (p: string) => /^[a-zA-Z]:[\\/]?$/.test(p);

  /** 枚举本机盘符（仅 Windows）：逐个 stat A:\–Z:\，存在的即为可用盘。 */
  const listWindowsDrives = async (): Promise<Array<{ path: string; name: string }>> => {
    if (process.platform !== "win32") return [];
    const probes: Array<Promise<{ path: string; name: string } | null>> = [];
    for (let code = 65; code <= 90; code++) {
      const letter = String.fromCharCode(code);
      const root = `${letter}:\\`;
      probes.push(
        stat(root).then(
          () => ({ path: root, name: `${letter}:` }),
          () => null,
        ),
      );
    }
    const found = await Promise.all(probes);
    return found.filter((d): d is { path: string; name: string } => d !== null);
  };

  const workspaceBrowse = async (payload: { path?: unknown }) => {
    const root = path.join(homedir(), ".dsh", "file");
    const requested = typeof payload.path === "string" && payload.path.trim() ? payload.path.trim() : root;
    // 「此电脑」虚拟层：列出所有盘符，parent 为 null（不能再往上）。
    if (requested === COMPUTER_PATH) {
      const drives = await listWindowsDrives();
      return {
        ok: true,
        data: { path: COMPUTER_PATH, parent: null, isDefault: false, dirs: drives },
      };
    }
    const target = path.resolve(requested);
    let info;
    try {
      info = await stat(target);
    } catch {
      return { ok: false, error: `目录不存在: ${target}` };
    }
    if (!info.isDirectory()) return { ok: false, error: `不是目录: ${target}` };
    const parent = path.dirname(target);
    const dirs: Array<{ path: string; name: string }> = [];
    try {
      const dirents = await readdir(target, { withFileTypes: true });
      for (const dirent of dirents) {
        if (!dirent.isDirectory()) continue;
        if (dirent.name.startsWith(".")) continue;
        dirs.push({ path: path.join(target, dirent.name), name: dirent.name });
      }
    } catch (error) {
      return { ok: false, error: `无法读取目录: ${error instanceof Error ? error.message : String(error)}` };
    }
    dirs.sort((a, b) => a.name.localeCompare(b.name));
    // 盘符根目录（如 C:\）的上一级是「此电脑」虚拟层，保证可以跨盘浏览；
    // 非 Windows 的文件系统根（/）没有上级，仍返回 null。
    const atDriveRoot = process.platform === "win32" && isDriveRoot(target);
    return {
      ok: true,
      data: {
        path: target,
        parent: parent === target ? (atDriveRoot ? COMPUTER_PATH : null) : parent,
        isDefault: target === path.resolve(root),
        dirs,
      },
    };
  };

  const sendProactive = async (payload: { appId?: unknown; scope?: unknown; openid?: unknown; content?: unknown }) => {
    const appId = typeof payload.appId === "string" && payload.appId ? payload.appId : primaryAppId();
    const bot = appId ? bots.get(appId) : bots.primary();
    if (!bot) return { ok: false, error: "没有可用的机器人（请先添加机器人）" };
    const scope = payload.scope === "group" ? "group" : payload.scope === "c2c" ? "c2c" : null;
    const openid = typeof payload.openid === "string" ? payload.openid.trim() : "";
    const content = typeof payload.content === "string" ? payload.content.trim() : "";
    if (!scope || !openid || !content) return { ok: false, error: "scope/openid/content 必填" };
    try {
      await bot.proactiveSend(() => bot.client.sendText({ scope, openid } satisfies ReplyTarget, content));
    } catch (error) {
      return { ok: false, error: error instanceof Error ? error.message : String(error) };
    }
    void bot.archiver.append({ kind: "proactive", chat: scope + ":" + openid, content, note: `manual:${bot.appId}` });
    return { ok: true, data: { sent: true, appId: bot.appId } };
  };

  // ── 定时消息（全局 store，按 appId 归属机器人） ────────────────────────────────

  // ── 消息归档（设置页「消息归档」弹窗：只读最近记录） ─────────────────────────

  // ── 平台能力（20261021~20261116 QQ OpenAPI 新增接口） ───────────────────────

  /** 按 appId 取运行时（缺省主机器人）；不存在返回 null。 */
  const archiveAppId = (payload: { appId?: unknown }) =>
    typeof payload.appId === "string" && payload.appId ? payload.appId : primaryAppId();

  /** 按 appId 取运行时（缺省主机器人）；不存在返回 null。 */
  const platformBot = (appId: unknown) => {
    const id = typeof appId === "string" && appId ? appId : primaryAppId();
    return bots.get(id) ?? bots.primary() ?? null;
  };

  // ── QQ 频道管理（Guild：频道 / 子频道 / 成员 / 身份组 / 消息） ─────────────
  type GuildBot = NonNullable<ReturnType<typeof platformBot>>;
  const guildReq = async (
    appId: unknown,
    required: Array<[string, unknown]>,
    fn: (bot: GuildBot) => Promise<unknown>,
  ) => {
    const bot = platformBot(appId);
    if (!bot) return { ok: false as const, error: "没有可用的机器人" };
    for (const [name, value] of required) {
      if (typeof value !== "string" || !value.trim()) return { ok: false as const, error: `${name} 必填` };
    }
    return { ok: true as const, data: await fn(bot) };
  };
  const guildBody = (v: unknown): Record<string, unknown> | null =>
    v && typeof v === "object" && !Array.isArray(v) ? (v as Record<string, unknown>) : null;

  const guildList = (p: { appId?: unknown }) => guildReq(p.appId, [], (bot) => bot.client.listGuilds());
  const guildInfo = (p: { appId?: unknown; guildId?: unknown }) =>
    guildReq(p.appId, [["guildId", p.guildId]], (bot) => bot.client.getGuild(String(p.guildId).trim()));
  const guildChannels = (p: { appId?: unknown; guildId?: unknown }) =>
    guildReq(p.appId, [["guildId", p.guildId]], (bot) => bot.client.listGuildChannels(String(p.guildId).trim()));
  const guildChannelGet = (p: { appId?: unknown; channelId?: unknown }) =>
    guildReq(p.appId, [["channelId", p.channelId]], (bot) => bot.client.getGuildChannel(String(p.channelId).trim()));
  const guildChannelCreate = async (p: { appId?: unknown; guildId?: unknown; body?: unknown }) => {
    const guildId = typeof p.guildId === "string" ? p.guildId.trim() : "";
    if (!guildId) return { ok: false as const, error: "guildId 必填" };
    const body = guildBody(p.body);
    if (!body) return { ok: false as const, error: "body 必须是对象" };
    return await guildReq(p.appId, [], (bot) => bot.client.createGuildChannel(guildId, body));
  };
  const guildChannelPatch = async (p: { appId?: unknown; channelId?: unknown; body?: unknown }) => {
    const channelId = typeof p.channelId === "string" ? p.channelId.trim() : "";
    if (!channelId) return { ok: false as const, error: "channelId 必填" };
    const body = guildBody(p.body);
    if (!body) return { ok: false as const, error: "body 必须是对象" };
    return await guildReq(p.appId, [], (bot) => bot.client.patchGuildChannel(channelId, body));
  };
  const guildChannelDelete = (p: { appId?: unknown; channelId?: unknown }) =>
    guildReq(p.appId, [["channelId", p.channelId]], async (bot) => {
      await bot.client.deleteGuildChannel(String(p.channelId).trim());
      return { deleted: true };
    });
  const guildMembers = (p: { appId?: unknown; guildId?: unknown; after?: unknown; limit?: unknown }) =>
    guildReq(p.appId, [["guildId", p.guildId]], (bot) => bot.client.listGuildMembers(String(p.guildId).trim(), {
      after: typeof p.after === "string" ? p.after : "0",
      limit: typeof p.limit === "number" && Number.isFinite(p.limit) ? p.limit : 100,
    }));
  const guildMember = (p: { appId?: unknown; guildId?: unknown; userId?: unknown }) =>
    guildReq(p.appId, [["guildId", p.guildId], ["userId", p.userId]], (bot) =>
      bot.client.getGuildMember(String(p.guildId).trim(), String(p.userId).trim()));
  const guildRoles = (p: { appId?: unknown; guildId?: unknown }) =>
    guildReq(p.appId, [["guildId", p.guildId]], (bot) => bot.client.listGuildRoles(String(p.guildId).trim()));
  const guildRoleCreate = async (p: { appId?: unknown; guildId?: unknown; body?: unknown }) => {
    const guildId = typeof p.guildId === "string" ? p.guildId.trim() : "";
    if (!guildId) return { ok: false as const, error: "guildId 必填" };
    const body = guildBody(p.body);
    if (!body) return { ok: false as const, error: "body 必须是对象" };
    return await guildReq(p.appId, [], (bot) => bot.client.createGuildRole(guildId, body));
  };
  const guildRolePatch = async (p: { appId?: unknown; guildId?: unknown; roleId?: unknown; body?: unknown }) => {
    const guildId = typeof p.guildId === "string" ? p.guildId.trim() : "";
    const roleId = typeof p.roleId === "string" ? p.roleId.trim() : "";
    if (!guildId) return { ok: false as const, error: "guildId 必填" };
    if (!roleId) return { ok: false as const, error: "roleId 必填" };
    const body = guildBody(p.body);
    if (!body) return { ok: false as const, error: "body 必须是对象" };
    return await guildReq(p.appId, [], (bot) => bot.client.patchGuildRole(guildId, roleId, body));
  };
  const guildRoleDelete = (p: { appId?: unknown; guildId?: unknown; roleId?: unknown }) =>
    guildReq(p.appId, [["guildId", p.guildId], ["roleId", p.roleId]], async (bot) => {
      await bot.client.deleteGuildRole(String(p.guildId).trim(), String(p.roleId).trim());
      return { deleted: true };
    });
  const guildRoleMember = (p: {
    appId?: unknown; guildId?: unknown; userId?: unknown; roleId?: unknown; add?: unknown; channelId?: unknown;
  }) =>
    guildReq(p.appId, [["guildId", p.guildId], ["userId", p.userId], ["roleId", p.roleId]], async (bot) => {
      await bot.client.setGuildMemberRole(
        String(p.guildId).trim(), String(p.userId).trim(), String(p.roleId).trim(),
        p.add === true, typeof p.channelId === "string" ? p.channelId.trim() : "",
      );
      return { done: true };
    });
  const guildMessageSend = (p: { appId?: unknown; channelId?: unknown; content?: unknown }) =>
    guildReq(p.appId, [["channelId", p.channelId]], (bot) =>
      bot.client.sendChannelMessage(String(p.channelId).trim(), typeof p.content === "string" ? p.content : ""));
  // 发言管理：全员 / 指定成员 / 批量禁言（minutes=0 解除）
  const guildMuteAll = (p: { appId?: unknown; guildId?: unknown; minutes?: unknown }) =>
    guildReq(p.appId, [["guildId", p.guildId]], async (bot) => {
      await bot.client.muteGuildAll(String(p.guildId).trim(), typeof p.minutes === "number" ? p.minutes : 0);
      return { done: true };
    });
  const guildMuteMember = (p: { appId?: unknown; guildId?: unknown; userId?: unknown; minutes?: unknown }) =>
    guildReq(p.appId, [["guildId", p.guildId], ["userId", p.userId]], async (bot) => {
      await bot.client.muteGuildMember(String(p.guildId).trim(), String(p.userId).trim(), typeof p.minutes === "number" ? p.minutes : 0);
      return { done: true };
    });
  const guildMuteMembers = (p: { appId?: unknown; guildId?: unknown; userIds?: unknown; minutes?: unknown }) =>
    guildReq(p.appId, [["guildId", p.guildId]], async (bot) => {
      const ids = Array.isArray(p.userIds) ? p.userIds.filter((id): id is string => typeof id === "string") : [];
      return await bot.client.muteGuildMembers(String(p.guildId).trim(), ids, typeof p.minutes === "number" ? p.minutes : 0);
    });
  const guildSettingGet = (p: { appId?: unknown; guildId?: unknown }) =>
    guildReq(p.appId, [["guildId", p.guildId]], (bot) =>
      bot.client.getGuildMessageSetting(String(p.guildId).trim()));
  const guildSettingPut = async (p: { appId?: unknown; guildId?: unknown; body?: unknown }) => {
    const guildId = typeof p.guildId === "string" ? p.guildId.trim() : "";
    if (!guildId) return { ok: false as const, error: "guildId 必填" };
    const body = guildBody(p.body);
    if (!body) return { ok: false as const, error: "body 必须是对象" };
    return await guildReq(p.appId, [], (bot) => bot.client.putGuildMessageSetting(guildId, body));
  };
  const guildMessageDelete = (p: { appId?: unknown; channelId?: unknown; messageId?: unknown; hideTip?: unknown }) =>
    guildReq(p.appId, [["channelId", p.channelId], ["messageId", p.messageId]], async (bot) => {
      await bot.client.deleteGuildMessage(
        String(p.channelId).trim(), String(p.messageId).trim(), p.hideTip !== false);
      return { deleted: true };
    });
  const guildChannelRoleGet = (p: { appId?: unknown; channelId?: unknown; roleId?: unknown }) =>
    guildReq(p.appId, [["channelId", p.channelId], ["roleId", p.roleId]], (bot) =>
      bot.client.getGuildChannelRolePermission(String(p.channelId).trim(), String(p.roleId).trim()));
  const guildChannelRolePatch = (p: {
    appId?: unknown; channelId?: unknown; roleId?: unknown; add?: unknown; remove?: unknown;
  }) =>
    guildReq(p.appId, [["channelId", p.channelId], ["roleId", p.roleId]], (bot) =>
      bot.client.patchGuildChannelRolePermission(
        String(p.channelId).trim(), String(p.roleId).trim(),
        guildBody(p.add) ?? undefined, guildBody(p.remove) ?? undefined));
  const guildMemberRoles = (p: { appId?: unknown; guildId?: unknown; userId?: unknown }) =>
    guildReq(p.appId, [["guildId", p.guildId], ["userId", p.userId]], (bot) =>
      bot.client.getGuildMemberRoles(String(p.guildId).trim(), String(p.userId).trim()));

  // ── 频道成员 / 内容管理 / 权限（全量补齐） ──────────────────────────────────
  const guildChannelOnline = (p: { appId?: unknown; channelId?: unknown }) =>
    guildReq(p.appId, [["channelId", p.channelId]], (bot) =>
      bot.client.getGuildChannelOnlineNums(String(p.channelId).trim()));
  const guildRoleMembers = (p: {
    appId?: unknown; guildId?: unknown; roleId?: unknown; startIndex?: unknown; limit?: unknown;
  }) =>
    guildReq(p.appId, [["guildId", p.guildId], ["roleId", p.roleId]], (bot) =>
      bot.client.getGuildRoleMembers(
        String(p.guildId).trim(), String(p.roleId).trim(),
        typeof p.startIndex === "number" ? p.startIndex : 0,
        typeof p.limit === "number" ? p.limit : 100));
  const guildMemberDelete = (p: { appId?: unknown; guildId?: unknown; userId?: unknown }) =>
    guildReq(p.appId, [["guildId", p.guildId], ["userId", p.userId]], async (bot) => {
      await bot.client.deleteGuildMember(String(p.guildId).trim(), String(p.userId).trim());
      return { deleted: true };
    });
  const guildApiPermGet = (p: { appId?: unknown; guildId?: unknown }) =>
    guildReq(p.appId, [["guildId", p.guildId]], (bot) =>
      bot.client.getGuildApiPermission(String(p.guildId).trim()));
  const guildApiPermDemand = async (p: { appId?: unknown; guildId?: unknown; body?: unknown }) => {
    const guildId = typeof p.guildId === "string" ? p.guildId.trim() : "";
    if (!guildId) return { ok: false as const, error: "guildId 必填" };
    const body = guildBody(p.body) ?? {};
    return await guildReq(p.appId, [], (bot) => bot.client.demandGuildApiPermission(guildId, body));
  };
  // QQ 官方没有「获取公告列表」接口（GET /guilds/{id}/announces 返回 405 请求方法非法），
  // 公告只有 POST 创建 / DELETE 删除。保留此 RPC 但返回说明，兼容旧客户端，避免抛原始 405。
  const guildAnnounceList = async (_p?: { appId?: unknown; guildId?: unknown }) => ({
    ok: true as const,
    data: { supported: false, note: "QQ 官方不提供公告列表查询接口；请用消息 ID 发布 / 删除公告。" },
  });
  const guildAnnounceCreate = async (p: { appId?: unknown; guildId?: unknown; body?: unknown }) => {
    const guildId = typeof p.guildId === "string" ? p.guildId.trim() : "";
    if (!guildId) return { ok: false as const, error: "guildId 必填" };
    const body = guildBody(p.body);
    if (!body) return { ok: false as const, error: "body 必须是对象" };
    return await guildReq(p.appId, [], (bot) => bot.client.createGuildAnnounce(guildId, body));
  };
  const guildAnnounceDelete = (p: { appId?: unknown; guildId?: unknown; messageId?: unknown }) =>
    guildReq(p.appId, [["guildId", p.guildId], ["messageId", p.messageId]], async (bot) => {
      await bot.client.deleteGuildAnnounce(String(p.guildId).trim(), String(p.messageId).trim());
      return { deleted: true };
    });
  const guildPinAdd = (p: { appId?: unknown; channelId?: unknown; messageId?: unknown }) =>
    guildReq(p.appId, [["channelId", p.channelId], ["messageId", p.messageId]], (bot) =>
      bot.client.addGuildPin(String(p.channelId).trim(), String(p.messageId).trim()));
  const guildPinDelete = (p: { appId?: unknown; channelId?: unknown; messageId?: unknown }) =>
    guildReq(p.appId, [["channelId", p.channelId], ["messageId", p.messageId]], (bot) =>
      bot.client.deleteGuildPin(String(p.channelId).trim(), String(p.messageId).trim()));
  const guildPinList = (p: { appId?: unknown; channelId?: unknown }) =>
    guildReq(p.appId, [["channelId", p.channelId]], (bot) =>
      bot.client.getGuildPins(String(p.channelId).trim()));
  /**
   * 拉取子频道消息列表，返回精简消息数组供客户端选真实 message_id。
   * 精华 / 撤回 / 引用回复都要真实消息 ID，不能用子频道 ID 代替（否则 501009）。
   */
  const guildMessageList = (p: { appId?: unknown; channelId?: unknown; limit?: unknown }) =>
    guildReq(p.appId, [["channelId", p.channelId]], async (bot) => {
      const raw = await bot.client.getChannelMessages(String(p.channelId).trim(), {
        limit: typeof p.limit === "number" ? p.limit : 50,
      });
      const list = Array.isArray(raw)
        ? raw
        : (raw && typeof raw === "object" ? (raw as Record<string, unknown>).messages : []);
      const rows = Array.isArray(list) ? list : [];
      return rows
        .filter((m): m is Record<string, unknown> => !!m && typeof m === "object")
        .map((m) => {
          const author = m.author && typeof m.author === "object"
            ? m.author as Record<string, unknown> : {};
          return {
            id: String(m.id ?? m.message_id ?? ""),
            content: String(m.content ?? "").slice(0, 160),
            author: String(author.username ?? author.id ?? ""),
            timestamp: String(m.timestamp ?? ""),
          };
        })
        .filter((m) => !!m.id);
    });
  const guildScheduleList = (p: { appId?: unknown; channelId?: unknown }) =>
    guildReq(p.appId, [["channelId", p.channelId]], (bot) =>
      bot.client.getGuildSchedules(String(p.channelId).trim()));
  const guildScheduleGet = (p: { appId?: unknown; channelId?: unknown; scheduleId?: unknown }) =>
    guildReq(p.appId, [["channelId", p.channelId], ["scheduleId", p.scheduleId]], (bot) =>
      bot.client.getGuildSchedule(String(p.channelId).trim(), String(p.scheduleId).trim()));
  const guildScheduleCreate = async (p: { appId?: unknown; channelId?: unknown; body?: unknown }) => {
    const channelId = typeof p.channelId === "string" ? p.channelId.trim() : "";
    if (!channelId) return { ok: false as const, error: "channelId 必填" };
    const body = guildBody(p.body);
    if (!body) return { ok: false as const, error: "body 必须是对象" };
    return await guildReq(p.appId, [], (bot) => bot.client.createGuildSchedule(channelId, body));
  };
  const guildSchedulePatch = async (p: {
    appId?: unknown; channelId?: unknown; scheduleId?: unknown; body?: unknown;
  }) => {
    const channelId = typeof p.channelId === "string" ? p.channelId.trim() : "";
    const scheduleId = typeof p.scheduleId === "string" ? p.scheduleId.trim() : "";
    if (!channelId) return { ok: false as const, error: "channelId 必填" };
    if (!scheduleId) return { ok: false as const, error: "scheduleId 必填" };
    const body = guildBody(p.body);
    if (!body) return { ok: false as const, error: "body 必须是对象" };
    return await guildReq(p.appId, [], (bot) => bot.client.patchGuildSchedule(channelId, scheduleId, body));
  };
  const guildScheduleDelete = (p: { appId?: unknown; channelId?: unknown; scheduleId?: unknown }) =>
    guildReq(p.appId, [["channelId", p.channelId], ["scheduleId", p.scheduleId]], async (bot) => {
      await bot.client.deleteGuildSchedule(String(p.channelId).trim(), String(p.scheduleId).trim());
      return { deleted: true };
    });
  const guildAudio = async (p: { appId?: unknown; channelId?: unknown; body?: unknown }) => {
    const channelId = typeof p.channelId === "string" ? p.channelId.trim() : "";
    if (!channelId) return { ok: false as const, error: "channelId 必填" };
    const body = guildBody(p.body) ?? {};
    return await guildReq(p.appId, [], (bot) => bot.client.guildAudioControl(channelId, body));
  };
  // 论坛接口官方现行路径只用 channel_id，没有 forum_id（旧 /forums/{forum}/ 已废弃）。
  // 仍接受 forumId 入参以兼容旧调用方，但不再要求必填。
  const guildForumThreads = (p: { appId?: unknown; channelId?: unknown; forumId?: unknown }) =>
    guildReq(p.appId, [["channelId", p.channelId]], (bot) =>
      bot.client.getGuildForumThreads(String(p.channelId).trim()));
  const guildForumThreadGet = (p: {
    appId?: unknown; channelId?: unknown; forumId?: unknown; threadId?: unknown;
  }) =>
    guildReq(p.appId, [["channelId", p.channelId], ["threadId", p.threadId]], (bot) =>
      bot.client.getGuildForumThread(
        String(p.channelId).trim(), "", String(p.threadId).trim()));
  const guildForumThreadCreate = async (p: {
    appId?: unknown; channelId?: unknown; forumId?: unknown; body?: unknown;
  }) => {
    const channelId = typeof p.channelId === "string" ? p.channelId.trim() : "";
    if (!channelId) return { ok: false as const, error: "channelId 必填" };
    const body = guildBody(p.body);
    if (!body) return { ok: false as const, error: "body 必须是对象" };
    return await guildReq(p.appId, [], (bot) => bot.client.createGuildForumThread(channelId, "", body));
  };
  const guildForumThreadDelete = (p: {
    appId?: unknown; channelId?: unknown; forumId?: unknown; threadId?: unknown;
  }) =>
    guildReq(p.appId, [["channelId", p.channelId], ["threadId", p.threadId]], async (bot) => {
      await bot.client.deleteGuildForumThread(
        String(p.channelId).trim(), "", String(p.threadId).trim());
      return { deleted: true };
    });
  const guildChannelPermGet = (p: { appId?: unknown; channelId?: unknown }) =>
    guildReq(p.appId, [["channelId", p.channelId]], (bot) =>
      bot.client.getGuildChannelPermissions(String(p.channelId).trim()));
  const guildChannelPermAll = async (p: { appId?: unknown; channelId?: unknown; body?: unknown }) => {
    const channelId = typeof p.channelId === "string" ? p.channelId.trim() : "";
    if (!channelId) return { ok: false as const, error: "channelId 必填" };
    const body = guildBody(p.body) ?? {};
    return await guildReq(p.appId, [], (bot) => bot.client.putGuildChannelPermissionAll(channelId, body));
  };

  // ── 频道 AI 接管（配置读写 / 日志） ────────────────────────────────────────
  // 频道服务由 guild 功能块在运行期装配，这里通过 deps 代理实时读取以支持热启停。
  const guildModRequire = () => deps.guildModeration ?? null;
  const guildModGet = async (payload: { appId?: unknown; guildId?: unknown }) => {
    const svc = guildModRequire();
    if (!svc) return { ok: false, error: "频道 AI 接管服务不可用" };
    const appId = typeof payload.appId === "string" ? payload.appId.trim() : "";
    const guildId = typeof payload.guildId === "string" ? payload.guildId.trim() : "";
    if (!appId || !guildId) return { ok: false, error: "appId 与 guildId 必填" };
    return { ok: true, data: { config: await svc.store.getConfig(appId, guildId) } };
  };
  const guildModSave = async (payload: { appId?: unknown; guildId?: unknown; config?: unknown }) => {
    const svc = guildModRequire();
    if (!svc) return { ok: false, error: "频道 AI 接管服务不可用" };
    const appId = typeof payload.appId === "string" ? payload.appId.trim() : "";
    const guildId = typeof payload.guildId === "string" ? payload.guildId.trim() : "";
    if (!appId || !guildId) return { ok: false, error: "appId 与 guildId 必填" };
    const config = await svc.store.setConfig(appId, guildId, payload.config);
    return { ok: true, data: { config } };
  };
  const guildModLogs = async (payload: { appId?: unknown; guildId?: unknown; limit?: unknown }) => {
    const svc = guildModRequire();
    if (!svc) return { ok: false, error: "频道 AI 接管服务不可用" };
    const appId = typeof payload.appId === "string" && payload.appId.trim() ? payload.appId.trim() : undefined;
    const guildId = typeof payload.guildId === "string" && payload.guildId.trim() ? payload.guildId.trim() : undefined;
    const logs = await svc.store.listLogs({ appId, guildId, limit: typeof payload.limit === "number" ? payload.limit : 30 });
    return { ok: true, data: { logs } };
  };

  // ── 频道违规词自动处置（配置读写 / 日志） ──────────────────────────────────
  const guildKeywordGet = async (payload: { appId?: unknown; guildId?: unknown }) => {
    const svc = deps.guildKeyword;
    if (!svc) return { ok: false, error: "违规词自动处置服务不可用" };
    const appId = typeof payload.appId === "string" ? payload.appId.trim() : "";
    const guildId = typeof payload.guildId === "string" ? payload.guildId.trim() : "";
    if (!appId || !guildId) return { ok: false, error: "appId 与 guildId 必填" };
    return { ok: true, data: { config: await svc.store.getConfig(appId, guildId) } };
  };
  const guildKeywordSave = async (payload: { appId?: unknown; guildId?: unknown; config?: unknown }) => {
    const svc = deps.guildKeyword;
    if (!svc) return { ok: false, error: "违规词自动处置服务不可用" };
    const appId = typeof payload.appId === "string" ? payload.appId.trim() : "";
    const guildId = typeof payload.guildId === "string" ? payload.guildId.trim() : "";
    if (!appId || !guildId) return { ok: false, error: "appId 与 guildId 必填" };
    const config = await svc.store.setConfig(appId, guildId, payload.config);
    return { ok: true, data: { config } };
  };
  const guildKeywordLogs = async (payload: { appId?: unknown; guildId?: unknown; limit?: unknown }) => {
    const svc = deps.guildKeyword;
    if (!svc) return { ok: false, error: "违规词自动处置服务不可用" };
    const appId = typeof payload.appId === "string" && payload.appId.trim() ? payload.appId.trim() : undefined;
    const guildId = typeof payload.guildId === "string" && payload.guildId.trim() ? payload.guildId.trim() : undefined;
    const logs = await svc.store.listLogs({ appId, guildId, limit: typeof payload.limit === "number" ? payload.limit : 30 });
    return { ok: true, data: { logs } };
  };

  // ── 频道 AI 自动回帖（配置读写 / 日志） ────────────────────────────────────
  const guildReplyGet = async (payload: { appId?: unknown; guildId?: unknown }) => {
    const svc = deps.guildReply;
    if (!svc) return { ok: false, error: "频道自动回帖服务不可用" };
    const appId = typeof payload.appId === "string" ? payload.appId.trim() : "";
    const guildId = typeof payload.guildId === "string" ? payload.guildId.trim() : "";
    if (!appId || !guildId) return { ok: false, error: "appId 与 guildId 必填" };
    return { ok: true, data: { config: await svc.store.getConfig(appId, guildId) } };
  };
  const guildReplySave = async (payload: { appId?: unknown; guildId?: unknown; config?: unknown }) => {
    const svc = deps.guildReply;
    if (!svc) return { ok: false, error: "频道自动回帖服务不可用" };
    const appId = typeof payload.appId === "string" ? payload.appId.trim() : "";
    const guildId = typeof payload.guildId === "string" ? payload.guildId.trim() : "";
    if (!appId || !guildId) return { ok: false, error: "appId 与 guildId 必填" };
    const config = await svc.store.setConfig(appId, guildId, payload.config);
    return { ok: true, data: { config } };
  };
  const guildReplyLogs = async (payload: { appId?: unknown; guildId?: unknown; limit?: unknown }) => {
    const svc = deps.guildReply;
    if (!svc) return { ok: false, error: "频道自动回帖服务不可用" };
    const appId = typeof payload.appId === "string" && payload.appId.trim() ? payload.appId.trim() : undefined;
    const guildId = typeof payload.guildId === "string" && payload.guildId.trim() ? payload.guildId.trim() : undefined;
    const logs = await svc.store.listLogs({ appId, guildId, limit: typeof payload.limit === "number" ? payload.limit : 30 });
    return { ok: true, data: { logs } };
  };

  // ── 版本检查与自更新（GitHub master1Sun/dsh-QQbot） ──────────────────────────

  /**
   * 把内部 reply 规整成 DSH RPC 信封：成功用 value（不是 data），
   * 失败用 { code, message, details }（三个字段齐全，否则浏览器端 parseConnectionResponse
   * 会抛 "connection: invalid server-response failure"）。
   */
  const normalizeReply = (reply: unknown): { ok: boolean; value?: unknown; error?: unknown } => {
    if (!reply || typeof reply !== "object") {
      return { ok: false, error: { code: "qqbot-operation-failed", message: "空响应", details: {} } };
    }
    const r = reply as { ok?: boolean; value?: unknown; data?: unknown; error?: unknown };
    if (r.ok) {
      const value = "value" in r ? r.value : r.data;
      return { ok: true, value };
    }
    const err = r.error;
    const message = typeof err === "string"
      ? err
      : err && typeof err === "object" && typeof (err as { message?: unknown }).message === "string"
        ? (err as { message: string }).message
        : "操作失败";
    return { ok: false, error: { code: "qqbot-operation-failed", message, details: {} } };
  };

  /** 设置界面 RPC 分发：endpoint → 处理函数。 */
  /** 各域 handler 的公共依赖（见 admin/deps.ts）：加依赖要显式列在这里。 */
  const baseDeps: AdminDeps = {
    ctx, bots, gconf, schedules, scheduler: ctx.scheduler, scriptGen, qr, logger, runtimeReady,
    maskAppId, primaryAppId, botSummary, botConfigFields: BOT_CONFIG_FIELDS, archiveAppId, platformBot,
    memory: ctx.memory, aiOps, moderation, joinApproval, guildModeration, guildReply, guildKeyword,
  };
  // 可选服务由各功能块在 core 启动后动态注入：handler 通过 Proxy 实时读取，
  // 无需在 core apply 时就知道哪个块已启用。
  // 宿主启动时回填会话目录（幂等），不依赖消息归档插件或客户端何时打开页面。
  seedChatRegistry();

  const deps: AdminDeps = ctx.core
    ? new Proxy(baseDeps, {
        get(target, prop) {
          const live = (ctx.core!.services as unknown as Record<string | symbol, unknown>)[prop];
          return live === undefined ? Reflect.get(target, prop) : live;
        },
      })
    : baseDeps;

  /**
   * 端点表：endpoint → 处理函数。
   *
   * 原来是 118 个 case 平铺在一个 switch 里（改一处要滚 1500 行）。现在按域拆到
   * handlers/* 里，这里只做拼装与信封规整；新增端点 = 在对应域的表里加一行。
   */
  const handlers: Record<string, (payload: Record<string, unknown>) => unknown> = {
    ...createPlatformHandlers(deps),
    ...createGroupModHandlers(deps),
    ...createArchiveHandlers(deps),
    ...createChatsHandlers(deps),
    ...createMemoryHandlers(deps),
    ...createScheduleHandlers(deps),
    ...createAiUpdateHandlers(deps),
    "status": () => status(),
    "stats.tokens": (p) => tokenStats(p),
    "users.names": (p) => userNames(p),
    "qr.start": () => qrStart(),
    "qr.state": () => qrState(),
    "qr.cancel": () => qrCancel(),
    "bots.list": () => botsList(),
    "catalogs": () => catalogs(),
    "config.save": (p) => configSave(p),
    "credentials.save": (p) => credentialsSave(p),
    "bots.setPrimary": (p) => botsSetPrimary(p),
    "bots.enable": (p) => botsEnable(p),
    "bots.rename": (p) => botsRename(p),
    "bots.remove": (p) => botsRemove(p),
    "workspace.browse": (p) => workspaceBrowse(p),
    "send": (p) => sendProactive(p),
    "guild.list": (p) => guildList(p),
    "guild.info": (p) => guildInfo(p),
    "guild.channels": (p) => guildChannels(p),
    "guild.channel.get": (p) => guildChannelGet(p),
    "guild.channel.create": (p) => guildChannelCreate(p),
    "guild.channel.patch": (p) => guildChannelPatch(p),
    "guild.channel.delete": (p) => guildChannelDelete(p),
    "guild.members": (p) => guildMembers(p),
    "guild.member": (p) => guildMember(p),
    "guild.roles": (p) => guildRoles(p),
    "guild.role.create": (p) => guildRoleCreate(p),
    "guild.role.patch": (p) => guildRolePatch(p),
    "guild.role.delete": (p) => guildRoleDelete(p),
    "guild.role.member": (p) => guildRoleMember(p),
    "guild.message.send": (p) => guildMessageSend(p),
    "guild.mute.all": (p) => guildMuteAll(p),
    "guild.mute.member": (p) => guildMuteMember(p),
    "guild.mute.members": (p) => guildMuteMembers(p),
    "guild.setting.get": (p) => guildSettingGet(p),
    "guild.setting.put": (p) => guildSettingPut(p),
    "guild.message.delete": (p) => guildMessageDelete(p),
    "guild.channel.role.get": (p) => guildChannelRoleGet(p),
    "guild.channel.role.patch": (p) => guildChannelRolePatch(p),
    "guild.member.roles": (p) => guildMemberRoles(p),
    "guild.channel.online": (p) => guildChannelOnline(p),
    "guild.role.members": (p) => guildRoleMembers(p),
    "guild.member.delete": (p) => guildMemberDelete(p),
    "guild.apiPerm.get": (p) => guildApiPermGet(p),
    "guild.apiPerm.demand": (p) => guildApiPermDemand(p),
    "guild.announce.list": (p) => guildAnnounceList(p),
    "guild.announce.create": (p) => guildAnnounceCreate(p),
    "guild.announce.delete": (p) => guildAnnounceDelete(p),
    "guild.pin.add": (p) => guildPinAdd(p),
    "guild.pin.delete": (p) => guildPinDelete(p),
    "guild.pin.list": (p) => guildPinList(p),
    "guild.message.list": (p) => guildMessageList(p),
    "guild.schedule.list": (p) => guildScheduleList(p),
    "guild.schedule.get": (p) => guildScheduleGet(p),
    "guild.schedule.create": (p) => guildScheduleCreate(p),
    "guild.schedule.patch": (p) => guildSchedulePatch(p),
    "guild.schedule.delete": (p) => guildScheduleDelete(p),
    "guild.audio": (p) => guildAudio(p),
    "guild.forum.threads": (p) => guildForumThreads(p),
    "guild.forum.thread.get": (p) => guildForumThreadGet(p),
    "guild.forum.thread.create": (p) => guildForumThreadCreate(p),
    "guild.forum.thread.delete": (p) => guildForumThreadDelete(p),
    "guild.channelPerm.get": (p) => guildChannelPermGet(p),
    "guild.channelPerm.all": (p) => guildChannelPermAll(p),
    "guild.mod.config.get": (p) => guildModGet(p),
    "guild.mod.config.save": (p) => guildModSave(p),
    "guild.mod.logs": (p) => guildModLogs(p),
    "guild.keyword.config.get": (p) => guildKeywordGet(p),
    "guild.keyword.config.save": (p) => guildKeywordSave(p),
    "guild.keyword.logs": (p) => guildKeywordLogs(p),
    "guild.reply.config.get": (p) => guildReplyGet(p),
    "guild.reply.config.save": (p) => guildReplySave(p),
    "guild.reply.logs": (p) => guildReplyLogs(p),
    "config.get": (p) => configGet(typeof p.appId === "string" ? p.appId : undefined),
    "autoReply.list": () => autoReplyList(),
    "autoReply.save": (p) => autoReplySave(p),
    "bots.reconnect": async (p) => {
      const targetId = typeof p.appId === "string" ? p.appId : undefined;
      const reconnected = await bots.reconnect(targetId);
      return reconnected
        ? { ok: true, data: { reconnected: true, appId: reconnected.appId, ws: bots.statusOf(reconnected.appId) } }
        : { ok: false, error: `未找到机器人 ${targetId ?? "(主机器人)"}，无法重连` };
    },
  };

  /** 设置界面 RPC 分发：查表执行，未登记的端点返回 unknown endpoint。 */
  const handle = async (endpoint: string, payload: Record<string, unknown> = {}): Promise<unknown> => {
    if (endpoint === "features") {
      return normalizeReply({ ok: true, data: { features: [...(ctx.core?.features ?? ["core"])] } });
    }
    const disabled = ctx.core ? disabledFeatureForEndpoint(ctx.core, endpoint) : null;
    if (disabled) {
      return normalizeReply({
        ok: false,
        error: `功能未启用：${FEATURE_LABELS[disabled]}，请在插件管理中开启对应模块`,
      });
    }
    const entry = handlers[endpoint];
    if (!entry) return normalizeReply({ ok: false, error: `unknown endpoint: ${endpoint}` });
    let result: unknown;
    try {
      result = await entry(payload);
    } catch (error) {
      logger.error(`[dsh-qqbot] RPC ${endpoint} 失败:`, error);
      result = { ok: false, error: error instanceof Error ? error.message : String(error) };
    }
    return normalizeReply(await result);
  };

  return {
    status,
    configGet,
    configSave,
    credentialsSave,
    qrStart,
    qrState,
    qrCancel,
    sendProactive,
    handle,
    /** 当前 adminToken（HTTP /send 鉴权用）。 */
    adminToken: () => gconf.adminToken ?? "",
    /** 当前管理路由前缀（/status /qr /send）。 */
    callbackPath: () => "/qqbot",
  };
}

export type AdminService = ReturnType<typeof createAdminService>;
