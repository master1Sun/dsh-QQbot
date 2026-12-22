/**
 * dsh-qqbot 界面入口：两个注册点、同一份宿主状态。
 *
 *   1) 左侧栏工作台（sidebar.panellist + main，本项目的主界面）：
 *      完整能力都在这里——机器人列表、概览、归档、定时、配置、平台。
 *   2) 设置菜单分区（settings.section id=qqbot，见 views/scan-connect.tsx）：
 *      只做「扫码接入 + 连接状态」，手填凭据与多机器人管理不重复放一份。
 *
 * 工作台布局：**左右分栏**（不再有任何弹窗）。
 *   左栏  ── 机器人列表（选中态 + 状态点）（左栏只放机器人列表）
 *   右栏  ── 当前导航项的内容（概览 / 归档 / 定时 / 配置 / 平台 / 频道）
 *
 * 设计约束（改之前先看）：
 *   1) 子功能一律是右栏里的一个视图，不允许再开遮罩弹窗；
 *      各子组件（归档 / 配置清单 / 按群覆盖 / 目录选择）都支持 `embedded`。
 *   2) 配置项变更即保存热生效（config.save）；左栏导航只切换视图，不触发网络请求。
 *   3) 所有文案走 i18n；模块顶层不得求值 t()（会冻结语言）。
 *
 * 通过 connection.rpc 与 host 管理服务通信（/qqbot-settings 通道）。
 * 模块契约对齐 dsh / dsh-im：导出 name/apply/inject，
 * ctx.slots.inject("settings.section", () => ctx.slots.register(spec, 组件))。
 */
import * as React from "react";
import { QQBOT_LOCALE_NAMESPACE, fmt, h, hostDictionaries, setLocale, setTranslator, t } from "./i18n/index.js";
import {
  EMPTY_CATALOGS,
  type BotInfo,
  type Reply,
  type BotsData,
  type Catalogs,
  type Option,
  type RpcCall,
} from "./types.js";
import { COOLDOWN_OPTIONS, cooldownLabel, fieldHelp, fieldLabels, switchDefs } from "./meta.js";
import { QqBotGlyph, QqLogoGlyph } from "./glyphs.js";
import {
  ConfirmHost,
  SettingRow,
  TextArea,
  confirmDlg,
  countdownBadge,
  errText,
  permissionOptions,
  presetOptions,
  useCountdown,
  val,
} from "./ui.js";
import { CSS_TEXT } from "./styles.js";
import { useGroupInfos } from "./group-info.js";
import { AddBotView } from "./add-bot-view.js";
import { ArchiveDialog } from "./dialogs/archive-dialog.js";
import { ConfigManifestDialog } from "./dialogs/config-manifest-dialog.js";
import { OverrideDialog } from "./dialogs/override-dialog.js";
import { PlatformTools, type PlatformFocus } from "./dialogs/platform-tools.js";
import { GuildManager } from "./dialogs/guild-manager-dialog.js";
import { WorkspacePickerDialog } from "./dialogs/workspace-picker.js";
import { OverviewPane } from "./views/overview.js";
import { MemoryManager } from "./views/memory-manager.js";
import { ScanConnectSection } from "./views/scan-connect.js";
import { ScheduleManager } from "./schedule-manager.js";
import { setRpcCall } from "./right-panel/api.js";
import { installScheduleWorkbenchView } from "./workbench/schedule-view.js";
import { installSchedSendTasks } from "./workbench/sched-send-tasks.js";

export const name = "qqbot-settings";
// locale：宿主语言服务（ctx.locale.register/bind），支撑设置界面双语。
export const inject = ["slots", "connection", "locale"];

declare const __PLUGIN_VERSION__: string;

const RPC_CHANNEL = "/qqbot-settings";

/** 左侧栏面板 id：sidebar.panellist 的图标行与 main 的面板内容共用它。 */
const QQBOT_PANEL_ID = "qqbot";

/** 设置菜单分区 id（settings.section / settings.section.icon 用同一个）。 */
const QQBOT_SECTION_ID = "qqbot";

/** 提示条自动消失时长（秒）：倒计时归零后清空并隐藏。 */
const NOTICE_TTL_SECONDS = 8;

/**
 * 频道（Guild）界面暂不展示：导航里不出现「频道」组。
 * 频道能力本身（服务、端点、审核/关键词/自动回帖）全部保留，把这里改回 true 即可放出。
 */
const GUILD_UI_VISIBLE = false;

/**
 * 群聊管理只放出「群自动禁言」（AI 群规审核）一项：
 * 群资料 / 成员与禁言 / 黑名单 / 入群审批 / 指令面板的组件、端点与文案仍保留在
 * PlatformTools 里，按用户决定暂不放进导航（要全放出来，补全下面的群聊组导航项即可）。
 */

/* ── 更新状态（模块级托管） ───────────────────────────────────────────────
 * 设置页切到别的分区会卸载本组件，组件内 state 随之丢失，而宿主侧的
 * update.apply（下载 → 备份 → 覆盖安装目录）仍在跑。这里把状态托管到模块级，
 * 于是切回来时仍能显示「更新尚未执行完，请勿关闭本面板」。
 *
 * 只保留**进行中（busy）**的快照：终态（成功/失败/无新版本）是短提示，
 * 按原样 8 秒后消失，不留 residue，避免下次进入设置页看到过期消息。 */

interface UpdateState {
  busy: boolean;
  message: string;
  done: boolean;
}

const UPDATE_IDLE: UpdateState = { busy: false, message: "", done: false };

const updateStore = (() => {
  let current: UpdateState = UPDATE_IDLE;
  const listeners = new Set<(state: UpdateState) => void>();
  return {
    snapshot(): UpdateState {
      return current;
    },
    publish(next: UpdateState): void {
      // busy 结束即丢弃快照，只让当前挂载的组件把终态提示显示完。
      current = next.busy ? next : UPDATE_IDLE;
      for (const listener of [...listeners]) {
        try { listener(next); } catch { /* 单个订阅者异常不影响其余 */ }
      }
    },
    subscribe(listener: (state: UpdateState) => void): () => void {
      listeners.add(listener);
      return () => { listeners.delete(listener); };
    },
  };
})();

/** 写入更新状态并同步给所有挂载中的设置页实例。 */
function publishUpdate(next: UpdateState): void {
  updateStore.publish(next);
}

/** 右栏视图。全部在设置页内部切换，不打开任何弹窗。 */
type View =
  | { kind: "add" }
  | { kind: "overview" }
  | { kind: "archive" }
  | { kind: "memory" }
  | { kind: "schedule" }
  | { kind: "config" }
  | { kind: "override" }
  | { kind: "manifest" }
  | { kind: "overrideEdit"; openid: string }
  | { kind: "platform"; focus?: PlatformFocus }
  | { kind: "guild" };

export function QqbotSettingsTab({ rpcCall }: { rpcCall: RpcCall }) {
  const [bots, setBots] = React.useState<BotsData | null>(null);
  const [catalogs, setCatalogs] = React.useState<Catalogs>(EMPTY_CATALOGS);
  const [form, setForm] = React.useState<Record<string, any>>({});
  /** 关键词自动回复规则映射（群 openid → 规则列表），独立于机器人配置存储。 */
  const [autoReplies, setAutoReplies] = React.useState<Record<string, Array<{ keyword: string; reply: string; match: "contains" | "exact" }>>>({});
  const [detailAppId, setDetailAppId] = React.useState("");
  const [view, setView] = React.useState<View>({ kind: "overview" });
  /** 工作区目录选择弹窗（不再占一个右栏视图，点「选择目录」浮层打开）。 */
  const [pickerOpen, setPickerOpen] = React.useState(false);
  /** 页面级提示（错误 + 主动操作结果）：一套吸顶 toast，tone 决定配色。 */
  const [notice, setNotice] = React.useState("");
  const [noticeTone, setNoticeTone] = React.useState<"success" | "error">("success");
  /** 写入提示并指定配色；空串即清空。 */
  const flash = React.useCallback((text: string, tone: "success" | "error" = "success") => {
    setNoticeTone(tone);
    setNotice(text);
  }, []);
  const [reconnecting, setReconnecting] = React.useState(false);
  // 更新状态托管到模块级（见文件顶部 updateStore）：切走设置页再回来，
  // 未执行完的更新仍显示「请勿关闭本面板」，而不是让人以为更新没发生。
  const [update, setLocalUpdate] = React.useState<UpdateState>(() => updateStore.snapshot());
  const setUpdate = publishUpdate;
  React.useEffect(() => updateStore.subscribe(setLocalUpdate), []);

  const refresh = React.useCallback(async (appId?: string) => {
    try {
      const [s, c, b, cat, ar] = await Promise.all([
        rpcCall("status"),
        rpcCall("config.get", appId ? { appId } : {}),
        rpcCall("bots.list"),
        rpcCall("catalogs"),
        rpcCall("autoReply.list"),
      ]);
      if (!s.ok) flash(errText(s.error ?? t("common.statusReadFailed")), "error");
      if (c.ok) {
        const stored = val(c)?.config ?? {};
        setForm({ ...stored });
      }
      if (b.ok) setBots(val(b) ?? null);
      if (cat.ok) setCatalogs({ ...EMPTY_CATALOGS, ...(val(cat) ?? {}) });
      if (ar.ok) setAutoReplies((val(ar)?.map ?? {}) as Record<string, Array<{ keyword: string; reply: string; match: "contains" | "exact" }>>);
    } catch (error) {
      flash(error instanceof Error ? error.message : String(error), "error");
    }
  }, [rpcCall, flash]);
  React.useEffect(() => {
    void refresh();
  }, [refresh]);

  // 默认选中：列表就绪后（或当前选中的机器人被移除 / 列表变化后失效）自动落到第一个，
  // 免得进来先看到一片空白、还得去左栏点一下。选中已存在时不动，避免刷新时把用户的选择顶掉。
  React.useEffect(() => {
    const list = bots?.bots ?? [];
    if (!list.length) {
      if (detailAppId) setDetailAppId("");
      return;
    }
    if (detailAppId && list.some((b) => b.appId === detailAppId)) return;
    setDetailAppId(list[0]!.appId);
  }, [bots, detailAppId]);

  // 左栏机器人行的 ⋯ 菜单是原生 <details>，浏览器不会自己收起来：点别处 / 按 Esc 手动关。
  React.useEffect(() => {
    const closeAll = (keep?: Node | null) => {
      document.querySelectorAll<HTMLDetailsElement>("details.qbot-botMenu[open]").forEach((el) => {
        if (keep && el.contains(keep)) return; // 点在菜单自己身上就交给它自己处理
        el.open = false;
      });
    };
    const onPointerDown = (ev: Event) => closeAll(ev.target as Node | null);
    const onKeyDown = (ev: KeyboardEvent) => {
      if (ev.key === "Escape") closeAll();
    };
    document.addEventListener("pointerdown", onPointerDown, true);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown, true);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  // 切换机器人时，载入「该机器人」的生效配置到表单，避免沿用上一个机器人的 form。
  React.useEffect(() => {
    if (!detailAppId) return undefined;
    let alive = true;
    rpcCall("config.get", { appId: detailAppId }).then((res) => {
      if (!alive) return;
      if (res.ok) setForm({ ...(val(res)?.config ?? {}) });
    });
    return () => { alive = false; };
  }, [detailAppId, rpcCall]);

  // ── 行为配置（下拉/开关变更即保存热生效；作用于当前选中机器人） ──
  const saveField = async (key: string, value: unknown): Promise<{ ok: boolean; error?: string; data?: any }> => {
    setForm((prev) => ({ ...prev, [key]: value }));
    const res = await rpcCall("config.save", { appId: detailAppId || undefined, [key]: value });
    if (!res.ok) {
      const message = fmt("notice.saveFailedPrefix", errText(res.error));
      flash(message, "error");
      return { ok: false, error: message };
    }
    setNotice("");
    await refresh(detailAppId || undefined);
    return { ok: true, data: val(res) };
  };

  // 提示条自动消失：8 秒倒计时后清空；倒计时秒数实时显示在提示条右侧。
  const noticeLeft = useCountdown(notice, NOTICE_TTL_SECONDS, () => setNotice(""));

  // ── 机器人卡片操作 ──────────────────────────────────────────────────────────
  const setPrimaryBot = async (appId: string) => {
    setNotice("");
    const res = await rpcCall("bots.setPrimary", { appId });
    flash(res.ok ? t("notice.setPrimary") : fmt("notice.operationFailedPrefix", errText(res.error)), res.ok ? "success" : "error");
    if (res.ok) await refresh();
  };

  /** 启用 / 停用：停用的机器人不会建立 QQ 长连接，也不会接收或回复消息。 */
  const toggleEnabled = async (bot: BotInfo, enabled: boolean) => {
    setNotice("");
    const res = await rpcCall("bots.enable", { appId: bot.appId, enabled });
    flash(res.ok ? (enabled ? t("notice.botEnabled") : t("notice.botDisabled")) : fmt("notice.operationFailedPrefix", errText(res.error)), res.ok ? "success" : "error");
    if (res.ok) await refresh();
  };

  const removeBot = async (bot: BotInfo) => {
    if (!(await confirmDlg({ message: fmt("conn.removeConfirm", bot.appIdMasked), danger: true }))) return;
    setNotice("");
    const res = await rpcCall("bots.remove", { appId: bot.appId });
    if (res.ok) {
      setDetailAppId("");
      setView({ kind: "overview" });
      await refresh();
      flash(t("notice.botRemoved"));
    } else {
      flash(fmt("notice.removeFailedPrefix", errText(res.error)), "error");
    }
  };

  // ── 重试连接：按当前凭据强制重建 WebSocket 长连接 ────────────────────────────
  const retryConnection = async () => {
    setNotice("");
    setReconnecting(true);
    try {
      const res = await rpcCall("bots.reconnect", detailAppId ? { appId: detailAppId } : {});
      if (res.ok) await refresh();
      flash(res.ok ? t("notice.reconnectStarted") : fmt("notice.retryFailedPrefix", errText(res.error)), res.ok ? "success" : "error");
    } finally {
      setReconnecting(false);
    }
  };

  // ── 版本检查与自更新（host: update.check / update.apply，源 GitHub master 分支） ──
  const runUpdateCheck = async () => {
    setUpdate({ busy: true, message: t("update.checking"), done: false });
    try {
      const res = await rpcCall("update.check");
      if (!res.ok) {
        setUpdate({ busy: false, message: fmt("notice.checkFailedPrefix", errText(res.error)), done: false });
        return;
      }
      const v = (val(res) ?? {}) as { current?: string; latest?: string; hasUpdate?: boolean };
      if (!v.hasUpdate) {
        setUpdate({ busy: false, message: fmt("update.noNewVersion", v.current || "?"), done: false });
        return;
      }
      // 检查到新版本：自动更新（下载 → 备份旧文件 → 覆盖安装目录）。
      setUpdate({ busy: true, message: fmt("update.found", v.latest ?? "?"), done: false });
      const applied = await rpcCall("update.apply");
      if (applied.ok) {
        const r = (val(applied) ?? {}) as { updatedTo?: string };
        setUpdate({
          busy: false,
          message: fmt("update.updatedTo", r.updatedTo ?? v.latest ?? "?"),
          done: true,
        });
      } else {
        setUpdate({ busy: false, message: fmt("notice.updateFailedPrefix", errText(applied.error)), done: false });
      }
    } catch (error) {
      setUpdate({
        busy: false,
        message: fmt("notice.checkFailedPrefix", error instanceof Error ? error.message : String(error)),
        done: false,
      });
    }
  };

  // 检查更新的提示条不常驻：非进行中的消息（成功/失败/无新版本）8 秒后自动消失；
  // 进行中（busy）的进度提示保留，busy 结束后重新计时。
  React.useEffect(() => {
    if (!update.message || update.busy) return undefined;
    const timer = setTimeout(() => publishUpdate({ ...update, message: "" }), NOTICE_TTL_SECONDS * 1000);
    return () => clearTimeout(timer);
  }, [update]);

  const groupOverrides = (form.groupOverrides && typeof form.groupOverrides === "object" && !Array.isArray(form.groupOverrides))
    ? form.groupOverrides as Record<string, Record<string, unknown>>
    : {};

  /** 按群配置卡片显示真实群名：与定时/归档共用群资料缓存，拉取失败静默回退 openid。 */
  const overrideIds = React.useMemo(() => Object.keys(groupOverrides), [groupOverrides]);
  const overrideGroupInfos = useGroupInfos(rpcCall, detailAppId, overrideIds);

  /** 覆盖字段拆成独立 chip 文案（卡片墙展示用）。 */
  const overrideChips = (openid: string, ov: Record<string, unknown>): string[] => {
    const parts: string[] = [];
    if (ov.chatMode === "direct") parts.push(t("session.chatModeDirect"));
    else if (ov.chatMode === "agent") parts.push(t("session.chatModeAgent"));
    if (ov.directHistoryMax !== undefined) parts.push(fmt("group.summaryDirectHistory", String(ov.directHistoryMax)));
    if (ov.groupFullReply !== undefined) parts.push(fmt("group.summaryFullReply", ov.groupFullReply ? t("sched.form.onShort") : t("sched.form.offShort")));
    if (ov.valueThreshold !== undefined) parts.push(fmt("group.summaryThreshold", String(ov.valueThreshold)));
    if (ov.atContextMessages !== undefined) parts.push(fmt("group.summaryContext", String(ov.atContextMessages)));
    if (ov.groupCooldownMs !== undefined) parts.push(fmt("group.summaryGroupCooldown", cooldownLabel(Number(ov.groupCooldownMs))));
    if (ov.senderCooldownMs !== undefined) parts.push(fmt("group.summarySenderCooldown", cooldownLabel(Number(ov.senderCooldownMs))));
    if (ov.replyChunkChars !== undefined) parts.push(fmt("group.summaryChunk", String(ov.replyChunkChars)));
    if (ov.maxRepliesPerMessage !== undefined) parts.push(fmt("group.summaryMaxReplies", String(ov.maxRepliesPerMessage)));
    if (ov.markdownReply !== undefined) parts.push(fmt("group.summaryMarkdown", ov.markdownReply ? t("sched.form.onShort") : t("sched.form.offShort")));
    if (ov.memoryEnabled !== undefined) parts.push(fmt("group.summaryMemory", ov.memoryEnabled ? t("sched.form.onShort") : t("sched.form.offShort")));
    if (Array.isArray(ov.bannedWords) && ov.bannedWords.length > 0) parts.push(fmt("group.summaryBannedWords", ov.bannedWords.length));
    const keywords = autoReplies[openid];
    if (Array.isArray(keywords) && keywords.length > 0) parts.push(fmt("group.summaryAutoReplies", String(keywords.length)));
    return parts;
  };

  const removeOverride = async (openid: string) => {
    if (!(await confirmDlg({ message: fmt("group.removeConfirm", `${openid.slice(0, 10)}…`), danger: true }))) return;
    const next: Record<string, Record<string, unknown>> = { ...groupOverrides };
    delete next[openid];
    await saveField("groupOverrides", next);
  };

  /** 保存某群的关键词回复规则：写入独立 auto-replies.json，按群 openid 映射。 */
  const saveGroupAutoReplies = async (openid: string, rules: Array<{ keyword: string; reply: string; match: "contains" | "exact" }>) => {
    const res = await rpcCall("autoReply.save", { groupOpenid: openid, rules });
    if (!res.ok) {
      const message = fmt("notice.saveFailedPrefix", errText(res.error));
      flash(message, "error");
      return { ok: false, error: message };
    }
    const data = val(res) ?? {};
    const map = (data.map ?? {}) as Record<string, Array<{ keyword: string; reply: string; match: "contains" | "exact" }>>;
    setAutoReplies(map);
    const saved = map[openid];
    if (rules.length > 0 && (!Array.isArray(saved) || saved.length !== rules.length)) {
      const message = fmt("notice.groupOverrideSaveNoEffect", `${openid.slice(0, 10)}…`);
      flash(message, "error");
      return { ok: false, error: message };
    }
    return { ok: true };
  };

  // ── 下拉选项 ────────────────────────────────────────────────────────────────
  /**
   * 模型按供应商分组（group 顺序即服务端返回顺序）；无 id 的脏数据直接过滤。
   * 由于「默认模型」可能同时出现在目录的多个分组里（id 相同），这里按 id 去重——否则
   * `<select>` 只会选中第一条，用户选下面那条会「跳」回上面那条（表现为跳回默认）。
   * 另外：当前已存模型若不在目录中（如自定义/本地模型），补一条，避免下拉找不到匹配
   * 而回退显示第一项「跟随默认模型」。
   */
  const modelGroups = (): Array<{ label: string; options: Option[] }> => {
    const groups: Array<{ label: string; options: Option[] }> = [];
    const index = new Map<string, number>();
    const seen = new Set<string>();
    const push = (groupLabel: string, option: Option): void => {
      if (seen.has(option.value)) return;
      seen.add(option.value);
      const at = index.get(groupLabel);
      if (at === undefined) {
        index.set(groupLabel, groups.length);
        groups.push({ label: groupLabel, options: [option] });
      } else {
        groups[at].options.push(option);
      }
    };
    const cur = String(form.model ?? "").trim();
    if (cur && !catalogs.models.some((m) => m && typeof m.id === "string" && m.id === cur)) {
      push(t("sched.scopeCurrent"), { value: cur, label: fmt("notice.currentSuffix", cur) });
    }
    for (const m of catalogs.models) {
      if (!m || typeof m.id !== "string" || !m.id) continue;
      const slash = m.id.indexOf("/");
      const label = String(m.group ?? (slash > 0 ? m.id.slice(0, slash) : t("session.model")));
      push(label, { value: m.id, label: typeof m.label === "string" && m.label ? m.label : m.id });
    }
    return groups;
  };

  /** 数值候选 → 下拉选项；当前值不在候选中时并入，避免下拉回退到第一项。 */
  const withCurrent = (candidates: number[], current: unknown, labelFn?: (n: number) => string): Option[] => {
    const list = candidates.map((n) => ({ value: String(n), label: labelFn ? labelFn(n) : String(n) }));
    const cur = Number(current);
    if (Number.isSafeInteger(cur) && !candidates.includes(cur)) {
      list.unshift({ value: String(cur), label: labelFn ? labelFn(cur) : String(cur) });
    }
    return list;
  };

  /** 数值下拉：变更即保存热生效（config.save 会同步替换内存配置并落盘）。 */
  const numSelect = (key: string, candidates: number[], labelFn?: (n: number) => string) => {
    // 每次渲染现取文案，避免模块顶层 t() 冻结成默认语言。
    const labels = fieldLabels();
    const helps = fieldHelp();
    return SettingRow({
      label: labels[key] ?? key,
      desc: helps[key] ?? "",
      control: h("select", {
        className: "qbot-settingSelect",
        value: String(form[key] ?? ""),
        onChange: (event: any) => void saveField(key, Number(event?.target?.value)),
        "aria-label": labels[key] ?? key,
      }, withCurrent(candidates, form[key], labelFn).map((o) =>
        h("option", { key: o.value, value: o.value }, o.label))),
    });
  };

  /** 数值映射开关：当前值 > offVal 视为开，开/关分别写入 onVal / offVal。 */
  const numSwitchRow = (key: string, label: string, desc: string, onVal: number, offVal = 0) =>
    SettingRow({
      label, desc,
      control: h("input", {
        type: "checkbox", className: "qbot-switch",
        checked: Number(form[key] ?? offVal) > offVal,
        onChange: (e: any) => void saveField(key, e.target.checked ? onVal : offVal),
        "aria-label": label,
      }),
    });

  // ── 机器人状态 ──────────────────────────────────────────────────────────────
  const detailBot = React.useMemo(
    () => bots?.bots.find((b) => b.appId === detailAppId) ?? null,
    [bots, detailAppId],
  );
  const botState = (bot: BotInfo): { tone: "success" | "warning" | "error" | "neutral"; text: string } => {
    if (!bot.enabled) return { tone: "neutral", text: t("status.disabled") };
    return bot.ws?.state === "connected"
      ? { tone: "success", text: t("status.connected") }
      : bot.ws?.state === "connecting"
        ? { tone: "warning", text: t("status.connecting") }
        : { tone: "error", text: t("status.disconnected") };
  };

  /**
   * 左栏每行右侧的 ⋯ 菜单：启用/停用、设为主机器人、重连、移除。
   * 原生 details 实现（零额外状态）；行容器不是 button，所以菜单合法且不会连带切行。
   */
  const botSideMenu = (bot: BotInfo, isCurrent: boolean) => {
    const stop = (fn: () => void) => (ev: any) => {
      ev.preventDefault();
      ev.stopPropagation();
      const menu = ev.currentTarget.closest?.("details");
      if (menu) menu.open = false;
      fn();
    };
    return h("details", {
      className: "qbot-botMenu",
      onKeyDown: (ev: any) => {
        if (ev.key !== "Escape") return;
        ev.currentTarget.open = false;
        (ev.currentTarget.firstElementChild as any)?.focus?.();
      },
    },
      h("summary", { className: "qbot-botMenuBtn", "aria-label": t("common.note"), "aria-haspopup": "menu" }, "⋯"),
      h("div", { className: "qbot-botMenuList", role: "group" },
        !bot.primary
          ? h("button", {
              key: "primary", type: "button", className: "qbot-menuItem",
              onClick: stop(() => void setPrimaryBot(bot.appId)),
            }, t("conn.setPrimary"))
          : null,
        h("button", {
          key: "enable", type: "button", className: "qbot-menuItem",
          onClick: stop(() => void toggleEnabled(bot, !bot.enabled)),
        }, bot.enabled ? t("conn.disable") : t("conn.enable")),
        isCurrent
          ? h("button", {
              key: "retry", type: "button", className: "qbot-menuItem",
              disabled: reconnecting,
              onClick: stop(() => void retryConnection()),
            }, reconnecting ? t("conn.checking") : t("conn.retry"))
          : null,
        h("button", {
          key: "remove", type: "button", className: "qbot-menuItem is-danger",
          onClick: stop(() => void removeBot(bot)),
        }, t("conn.remove"))));
  };
  const groups = Array.isArray(form.allowGroups) ? (form.allowGroups as string[]) : [];

  /**
   * 会话运行时缺失告警：此时 QQ 消息在宿主入口就被丢弃，光看 WebSocket「已连接」会误判。
   * 常驻展示在右栏顶部，直到 runtimeReady 变回 true（后台自愈成功后刷新即消失）。
   */
  const runtimeAlert = bots && !bots.runtimeReady
    ? h("div", { className: "qbot-statusNotice qbot-runtimeNotice", role: "alert" },
        h("strong", null, t("runtime.disabled")),
        h("span", null, t("runtime.disabledHint")),
        h("button", {
          className: "qbot-btn", type: "button",
          onClick: () => void refresh(),
        }, t("runtime.recheck")))
    : null;

  /** 工作区权限提示：静态说明 + 宿主对该 preset 的一句话描述（理解「选了等于什么」）。 */
  const effectivePermission = String(form.permissionPreset ?? "").trim() || catalogs.permissionDefaultPreset;
  const permissionDesc = (catalogs.permissionPresets ?? []).find((p) => p.id === effectivePermission)?.description;
  const permissionHint = permissionDesc
    ? `${t("session.permissionHint")} ${permissionDesc}`
    : t("session.permissionHint");

  /** 右栏面板外壳：标题 + 一句说明 + 内容。 */
  /**
   * 右栏内容壳：**只渲染内容**。
   *
   * 之前这里还会再画一层「15px 面板标题 + 12px 说明」，叠在页头（20px）和卡片标题
   * （13px）之上——一屏三层标题，每层都在说"你在哪"。位置信息由顶部菜单的选中态负责，
   * 说明文字只在空状态/首次使用时出现，不再每屏重复。
   */
  const pane = (_title: string, _hint: string, body: any) => h("div", { className: "qbot-pane" }, body);

  // 「连接与移除」是「对某个机器人做的动作」，所以挂在左栏每行的 ⋯ 菜单里
  // （见 botSideMenu），不再单独占一个 tab。

  // ── 配置：一页两层 ──────────────────────────────────────────────────────────
  // 结构原则：**一屏一件事**。
  //   常用（8 行，常驻）：每天都可能动的——工作区、模型、预设、是否插话、语言、阈值、
  //     条数上限、敏感词。
  //   更多（4 个折叠组，默认全收起）：接入范围与权限、引用/归档、节奏数值、
  //     安全与按钮。
  //   高级（语音服务连接、体积上限、平台事件订阅等）：界面不给控件，只在「配置清单」里。

  const switchOf = new Map(switchDefs().map((it) => [it.key, it] as const));
  /** 开关行：标签/说明/默认值全部来自 meta.ts，避免再抄一遍。 */
  const switchRow = (key: string) => {
    const it = switchOf.get(key);
    if (!it) return null;
    return SettingRow({
      rowKey: key, label: it.label, desc: it.desc,
      control: h("input", {
        type: "checkbox", className: "qbot-switch",
        checked: Boolean(form[key] ?? it.def),
        onChange: (e: any) => void saveField(key, e.target.checked),
        "aria-label": it.label,
      }),
    });
  };

  const workspaceRow = SettingRow({
    label: t("session.workspace"), desc: t("session.workspaceHint"),
    // 控件是「路径 code + 选择目录按钮」，塞进 200px 会把路径压成一坨 → 走 is-wide 通栏布局。
    wide: true,
    control: h("div", { className: "qbot-inlineActions" },
      h("code", { className: "qbot-workspacePath", title: String(form.workspacePath ?? "") },
        String(form.workspacePath ?? "").trim() || t("session.defaultWorkspace")),
      h("button", { className: "qbot-btn", type: "button", onClick: () => setPickerOpen(true) }, t("session.chooseDir"))),
  });

  const modelRow = SettingRow({
    label: t("session.model"), desc: t("session.modelHint"),
    control: h("select", {
      key: `model-${String(form.model ?? "")}-${catalogs.models.length}`,
      className: "qbot-settingSelect", value: String(form.model ?? ""),
      onChange: (e: any) => void saveField("model", e.target.value),
      "aria-label": t("session.model"),
    },
      h("option", { value: "" }, t("session.followDefaultModel")),
      modelGroups().map((g) => h("optgroup", { key: g.label, label: g.label },
        g.options.map((o) => h("option", { key: o.value, value: o.value }, o.label))))),
  });

  const presetRow = SettingRow({
    label: t("session.preset"), desc: t("session.presetHint"),
    control: h("select", {
      className: "qbot-settingSelect", value: String(form.agentPreset ?? ""),
      onChange: (e: any) => void saveField("agentPreset", e.target.value),
      "aria-label": t("session.preset"),
    }, presetOptions(catalogs.agentPresets).map((o) =>
      h("option", { key: o.value, value: o.value }, o.label))),
  });

  const localeRow = SettingRow({
    rowKey: "replyLocale", label: t("replyLocale.label"), desc: t("replyLocale.hint"),
    control: h("select", {
      className: "qbot-settingSelect", value: String(form.replyLocale ?? "zh"),
      onChange: (e: any) => void saveField("replyLocale", e.target.value),
      "aria-label": t("replyLocale.labelShort"),
    },
      h("option", { value: "zh" }, t("replyLocale.zh")),
      h("option", { value: "en" }, "English")),
  });

  const bannedWordsRow = SettingRow({
    rowKey: "bannedWords", wide: true,
    label: t("feature.bannedWords"), desc: t("feature.bannedWordsHint"),
    control: TextArea({
      rows: 2,
      defaultValue: Array.isArray(form.bannedWords) ? (form.bannedWords as string[]).join(", ") : "",
      placeholder: t("feature.bannedWordsPlaceholder"),
      onBlur: (e: any) => {
        const words = String(e?.target?.value ?? "").split(/[,，]/).map((w) => w.trim()).filter(Boolean);
        void saveField("bannedWords", words);
      },
      "aria-label": t("feature.bannedWords"),
    }),
  });

  const permissionRow = SettingRow({
    label: t("session.permission"), desc: permissionHint,
    control: h("select", {
      className: "qbot-settingSelect", value: String(form.permissionPreset ?? ""),
      onChange: (e: any) => void saveField("permissionPreset", e.target.value),
      "aria-label": t("session.permission"),
    }, permissionOptions(catalogs.permissionPresets, catalogs.permissionDefaultPreset).map((o) =>
      h("option", { key: o.value, value: o.value }, o.label))),
  });

  const quoteRow = SettingRow({
    rowKey: "quoteReply", label: t("policy.quote"), desc: t("policy.quoteHint"),
    control: h("select", {
      className: "qbot-settingSelect", value: String(form.quoteReply ?? "at"),
      onChange: (e: any) => void saveField("quoteReply", e.target.value),
      "aria-label": t("policy.quoteScope"),
    },
      h("option", { value: "off" }, t("policy.quoteScopeOff")),
      h("option", { value: "at" }, t("policy.quoteScopeAt")),
      h("option", { value: "all" }, t("policy.quoteScopeAll"))),
  });

  const archiveMediaRow = SettingRow({
    rowKey: "archiveMedia", label: t("feature.archiveMedia"), desc: t("feature.archiveMediaHint"),
    control: h("select", {
      className: "qbot-settingSelect", value: String(form.archiveMedia ?? "off"),
      onChange: (e: any) => void saveField("archiveMedia", e.target.value),
      "aria-label": t("feature.archiveMedia"),
    },
      h("option", { value: "off" }, t("feature.archiveMediaOff")),
      h("option", { value: "image" }, t("feature.archiveMediaImage")),
      h("option", { value: "imageVideo" }, t("feature.archiveMediaImageVideo")),
      h("option", { value: "all" }, t("feature.archiveMediaAll"))),
  });

  /**
   * 更多：按类型分四箱，箱子按权重排——会话与权限（最敏感）→ 安全与按钮 → 消息与归档 → 节奏与冷却（纯调参）。
   * 会话箱只留「跟谁说话、在哪干活」：模型 → 预设 → 工作区 → 权限；
   * 安全箱收「回不回、回的时候要守什么」：群全量回复 → 响应机器人 → 敏感词 → 回复语言 → 审批按钮 → SSRF；
   * 归档箱「引用范围 → 媒体落盘」。
   */
  const moreGroups: Array<{ id: string; label: string; desc: string; rows: any[] }> = [
    {
      id: "scope", label: t("cfg.groupScope"), desc: t("cfg.groupScopeDesc"),
      rows: [modelRow, presetRow, workspaceRow, permissionRow],
    },
    {
      id: "safety", label: t("cfg.groupSafety"), desc: t("cfg.groupSafetyDesc"),
      rows: [
        switchRow("groupFullReply"),
        switchRow("respondToBots"),
        bannedWordsRow,
        localeRow,
        switchRow("approvalButtons"),
        switchRow("ssrfGuard"),
      ],
    },
    { id: "reply", label: t("cfg.groupReply"), desc: t("cfg.groupReplyDesc"), rows: [quoteRow, archiveMediaRow] },
    {
      id: "pacing", label: t("cfg.groupPacing"), desc: t("cfg.groupPacingDesc"),
      rows: [
        // 先「回不回 / 回几条」这类量级，再冷却、上下文、分块、配额
        numSwitchRow("valueThreshold", t("tune.aiJudge"), t("tune.aiJudgeHint"), 5),
        numSelect("maxRepliesPerMessage", [1, 2, 3, 4, 5, 10, 20, 50]),
        numSwitchRow("atContextMessages", t("tune.atContextSwitch"), t("tune.atContextSwitchHint"), 2),
        numSelect("groupCooldownMs", COOLDOWN_OPTIONS, cooldownLabel),
        numSelect("senderCooldownMs", COOLDOWN_OPTIONS, cooldownLabel),
        numSelect("replyChunkChars", [200, 300, 500, 800, 1000, 1500, 2000, 3000, 4000]),
        numSelect("quoteMaxChars", [40, 60, 80, 100, 120, 160, 200, 300, 500], (n) => fmt("override.charsOption", n)),
        numSelect("quotaPerDay", [0, 10, 20, 30, 50, 100, 200, 500], (n) => (n === 0 ? t("quota.unlimitedZero") : fmt("override.perDayOption", n))),
      ],
    },
  ].filter((g) => g.rows.every(Boolean));

  /** 按群覆盖列表（「按群配置」tab 的内容）：Hero 概览 + 群卡片墙。 */
  const overrideCount = Object.keys(groupOverrides).length;
  const overrideList = h("div", { className: "qbot-overridePage" },
    // Hero 概览
    h("div", { className: `qbot-overrideHero${overrideCount ? " is-on" : ""}` },
      h("div", { className: "qbot-overrideHeroMain" },
        h("div", { className: "qbot-overrideHeroTitle" },
          h("span", { className: "qbot-overrideHeroIcon", "aria-hidden": "true" }, "⌘"),
          h("strong", null, t("group.title"))),
        h("div", { className: "qbot-overrideHeroDesc" }, t("group.hint"))),
      h("div", { className: "qbot-overrideHeroSide" },
        h("span", { className: "qbot-overrideHeroStat" }, fmt("group.configuredCount", String(overrideCount))),
        h("button", { className: "qbot-btn qbot-btnPrimary", type: "button", onClick: () => setView({ kind: "overrideEdit", openid: "" }) },
          h("span", { className: "qbot-overrideAddIcon", "aria-hidden": "true" }, "＋"), t("group.add")))),
    // 群卡片墙 / 空状态
    overrideCount === 0
      ? h("div", { className: "qbot-overrideEmpty" },
          h("span", { className: "qbot-overrideEmptyIcon", "aria-hidden": "true" }, "⌘"),
          h("strong", null, t("group.empty")))
      : h("div", { className: "qbot-overrideGrid" },
          Object.entries(groupOverrides).map(([openid, ov]) => {
            const chips = overrideChips(openid, ov as Record<string, unknown>);
            const groupName = overrideGroupInfos[openid]?.group_name?.trim();
            return h("div", { key: openid, className: "qbot-overrideCard" },
              h("div", { className: "qbot-overrideCardTop" },
                h("span", { className: "qbot-overrideCardIcon", "aria-hidden": "true" }, "#"),
                h("div", { className: "qbot-overrideCardWho" },
                  h("span", { className: "qbot-overrideCardName", title: groupName || openid },
                    groupName || `${openid.slice(0, 12)}${openid.length > 12 ? "…" : ""}`),
                  groupName
                    ? h("span", { className: "qbot-overrideCardId qbot-mono", title: openid }, openid)
                    : null),
                h("div", { className: "qbot-overrideCardOps" },
                  h("button", { className: "qbot-btn qbot-overrideCardBtn", type: "button", onClick: () => setView({ kind: "overrideEdit", openid }) }, t("common.edit")),
                  h("button", { className: "qbot-btn qbot-btnDanger qbot-overrideCardBtn", type: "button", onClick: () => void removeOverride(openid) }, t("common.delete")))),
              h("div", { className: "qbot-overrideCardChips" },
                chips.length
                  ? chips.map((chip, i) => h("span", { key: i, className: "qbot-overrideChip" }, chip))
                  : h("span", { className: "qbot-overrideChip is-none" }, t("group.noOverrides"))));
          })),
    h("div", { className: "qbot-overrideFoot" },
      h("span", { className: "qbot-hint" }, t("group.overrideHint"))));

  // ── 右栏顶部菜单（navGroups）────────────────────────────────────────────────
  type NavItem = { id: string; label: string; view: View; match: (v: View) => boolean };
  const navGroups: Array<{ id: string; label: string; items: NavItem[] }> = [
    {
      id: "run", label: t("console.grpRuntime"),
      items: [
        { id: "overview", label: t("console.navOverview"), view: { kind: "overview" }, match: (v) => v.kind === "overview" },
        { id: "archive", label: t("console.navArchive"), view: { kind: "archive" }, match: (v) => v.kind === "archive" },
        { id: "memory", label: t("mem.nav"), view: { kind: "memory" }, match: (v) => v.kind === "memory" },
        { id: "schedule", label: t("nav.schedule"), view: { kind: "schedule" }, match: (v) => v.kind === "schedule" },
      ],
    },
    {
      id: "config", label: t("console.grpConfig"),
      items: [
        // 配置拆成三页：常用 + 更多分组 / 按群配置 / 配置清单。
        // 后两个原来压在配置页最底下的两张卡片里，得滚到底才看得见——现在平铺到 tab 条上。
        { id: "config", label: t("cfg.tab"), view: { kind: "config" }, match: (v: View) => v.kind === "config" },
        { id: "override", label: t("group.title"), view: { kind: "override" }, match: (v: View) => v.kind === "override" || v.kind === "overrideEdit" },
        { id: "manifest", label: t("console.navManifest"), view: { kind: "manifest" }, match: (v: View) => v.kind === "manifest" },
      ],
    },
    {
      id: "manage", label: t("console.grpManage"),
      items: [
        {
          id: "moderation", label: t("console.navAutoMute"),
          view: { kind: "platform", focus: { nav: "g:moderation" } } as View,
          match: (v: View) => v.kind === "platform" && v.focus?.nav === "g:moderation",
        },
      ],
    },
    ...(GUILD_UI_VISIBLE
      ? [{
          id: "guild", label: t("console.navGuild"),
          items: [{ id: "guild", label: t("gv.title"), view: { kind: "guild" } as View, match: (v: View) => v.kind === "guild" }],
        }]
      : []),
    ];

  // ── 右栏内容 ────────────────────────────────────────────────────────────────
  const content = (() => {
    if (view.kind === "add") {
      return h(AddBotView, {
        rpcCall,
        setNotice,
        onBotReady: async (appId: string) => {
          await refresh();
          setDetailAppId(appId);
          setView({ kind: "overview" });
        },
        onBack: () => setView({ kind: "overview" }),
      });
    }
    if (!detailBot) {
      return h("div", { className: "qbot-emptyView qbot-pane" },
        h("div", { className: "qbot-emptyBrand", "aria-hidden": "true" }, h(QqLogoGlyph)),
        h("div", { className: "qbot-emptyCopy" },
          h("h3", null, (bots?.bots.length ?? 0) === 0 ? t("list.empty") : t("nav.pickBot")),
          h("p", null, `${t("app.subtitle")} · ${t("list.emptyHint")}`)),
        h("button", {
          className: "qbot-btn qbot-btnPrimary", type: "button",
          onClick: () => setView({ kind: "add" }),
        }, t("list.addBot")));
    }
    switch (view.kind) {
      case "overview":
        return pane(t("console.navOverview"), t("nav.overviewHint"), h(OverviewPane, { bot: detailBot, groupCount: groups.length, rpcCall, appId: detailAppId }));
      case "archive":
        return h(ArchiveDialog, { rpcCall, detailAppId, embedded: true, onClose: () => setView({ kind: "overview" }) });
      case "memory":
        // 独立包装：让记忆面板 flex 吃掉 .qbot-mainBody 的剩余高度（与归档 embedShell 同款），
        // 两栏内部各自滚动，页面不再在底部留一大片死白。
        return h("div", { className: "qbot-pane qbot-memWrap" },
          h(MemoryManager, {
            rpcCall, appId: detailAppId,
            groups, overrideIds: overrideIds,
            onNotify: (text: string, tone?: "success" | "error") => flash(text, tone),
          }));
      case "schedule":
        // 定时消息：嵌在右栏里跑完整 CRUD（跨机器人视角在文件工作台的同名 tab 里还有一份，
        // 这里按"当前机器人"锁定，避免两处各写一套实现）。
        return pane(t("nav.schedule"), "", h(ScheduleManager, {
          rpcCall,
          detailAppId,
          forceScope: "current",
          // 右栏面板形态：滚动交给 .qbot-mainBody，内层不再各自建滚动区
          paneMode: true,
          toast: (level: "ok" | "info" | "error", msg: string) => flash(msg, level === "error" ? "error" : "success"),
        }));
      case "config":
        return h("div", { className: "qbot-configPage" },
          // 四组分箱，常驻展开：原来是 <details>，不点开就等于把半页配置藏起来。
          h("div", { className: "qbot-moreGroups" },
            moreGroups.map((group) =>
              h("div", { className: "qbot-moreGroup", key: group.id },
                h("div", { className: "qbot-moreGroupHead" },
                  h("strong", null, group.label),
                  h("span", null, group.desc)),
                h("div", { className: "qbot-settingList" }, ...group.rows)))));
      case "override":
        return overrideList;
      case "manifest":
        return h(ConfigManifestDialog, {
          embedded: true,
          appId: detailAppId,
          rpcCall,
          // 这一页自己就是 tab，保存/收尾后原地待着，不往别的 tab 跳。
          onClose: () => setView({ kind: "manifest" }),
          onSaved: () => {
            void refresh(detailAppId || undefined);
            setNotice(t("manifest.savedNotice"));
          },
        });
      case "overrideEdit":
        return h(OverrideDialog, {
          embedded: true,
          overrides: groupOverrides,
          editOpenid: view.openid,
          rpcCall,
          appId: detailAppId,
          onClose: () => setView({ kind: "override" }),
          onSave: async (next: Record<string, Record<string, unknown>>, openid: string) => {
            const r = await saveField("groupOverrides", next);
            if (!r.ok) return r;
            const short = `${openid.slice(0, 10)}${openid.length > 10 ? "…" : ""}`;
            // 端到端回读校验：确认该群覆盖确实落盘，避免「返回成功却没写进去」的静默失败。
            if (next[openid]) {
              const saved = (r.data?.groupOverrides ?? {}) as Record<string, unknown>;
              if (!(openid in saved)) {
                const message = fmt("notice.groupOverrideSaveNoEffect", short);
                flash(message, "error");
                return { ok: false, error: message };
              }
            }
            setNotice(fmt("notice.groupOverrideSaved", short));
            setView({ kind: "override" });
            return { ok: true };
          },
        });
      case "platform":
        return h(PlatformTools, {
          rpcCall, appId: detailAppId, groups, onNotify: (text: string) => setNotice(text), embedded: true,
          focus: view.focus,
          groupOverrides,
          autoReplies,
          onSaveAutoReplies: saveGroupAutoReplies,
        });
      case "guild":
        return h(GuildManager, { rpcCall, appId: detailAppId, onNotify: (text: string) => setNotice(text), embedded: true });
      default:
        return null;
    }
  })();

  // 全页只有一条 toast：更新进度（模块级托管）优先于临时操作提示，
  // 两者不会同时堆叠；更新进行中即使切走设置页再回来也还在。
  const toastText = update.message || notice;
  const toastTone: "" | "success" | "error" = update.message
    ? (update.done ? "success" : update.busy ? "" : "error")
    : noticeTone;

  // ═══ 页面骨架：标题栏 + 左右分栏 ═══════════════════════════════════════════
  return h("section", { className: "qbot-page", "aria-label": t("app.settingsTitle") },
    // 页头只有「标题 + 检查更新」一行：tab 条归右栏，不横跨左边的机器人列。
    h("header", { className: "qbot-title" },
      h("div", { className: "qbot-titleRow" },
        h("div", { className: "qbot-titleMain" },
          h("div", { className: "qbot-brandHeading" },
            h("strong", { className: "qbot-brandName" }, t("app.title")),
            h("span", { className: "qbot-brandVersion" }, `v${typeof __PLUGIN_VERSION__ === "string" ? __PLUGIN_VERSION__ : "0.0.2"}`)),
          h("p", { className: "qbot-pageIntro" }, t("app.subtitle"))),
        h("div", { className: "qbot-titleActions" },
          h("button", {
            className: `qbot-btn qbot-updateBtn${update.done ? " is-done" : ""}`,
            type: "button",
            disabled: update.busy,
            title: t("update.hint"),
            onClick: () => void runUpdateCheck(),
          }, update.busy ? t("conn.checking") : update.done ? t("update.updated") : t("update.check"))))),

    // 左右分栏：左栏只放机器人列表（状态点 + 掩码 AppID + 主机器人标），
    // 右栏是 功能 tab + 各功能视图。切机器人 = 切右栏的上下文，不改导航项。
    h("div", { className: "qbot-split" },
      h("aside", { className: "qbot-side", "aria-label": t("nav.bots") },
        h("div", { className: "qbot-sideGroup" },
          h("div", { className: "qbot-sideHead" }, t("nav.bots")),
          ...(bots?.bots ?? []).map((bot) => {
            const st = botState(bot);
            const active = bot.appId === detailAppId && view.kind !== "add";
            return h("div", {
              key: bot.appId,
              // 主机器人只靠右上角一枚金色小标记区分（不再整行描边，免得行高/底色跟着变）
              className: `qbot-sideRow${active ? " is-active" : ""}${bot.primary ? " is-primary" : ""}`,
              // 整行都带 title：小标记是 pointer-events:none，鼠标悬在标记上时命中的是这层，
              // 所以「主机器人」这句必须挂在行上才看得见。
              title: `${bot.primary ? `${t("status.primaryBot")} · ` : ""}${bot.appIdMasked} · ${st.text}`,
            },
              bot.primary
                ? h("span", {
                    className: "qbot-primaryMark",
                    "aria-label": t("status.primaryBot"),
                    role: "img",
                  })
                : null,
              h("button", {
                type: "button",
                className: "qbot-sidePick",
                title: `${bot.primary ? `${t("status.primaryBot")} · ` : ""}${bot.appIdMasked} · ${st.text}`,
                "aria-current": active ? "true" : "false",
                onClick: () => {
                  setNotice("");
                  setDetailAppId(bot.appId);
                  setView({ kind: "overview" });
                },
              },
                h("span", { className: "qbot-sideDot", "data-tone": st.tone, "aria-hidden": "true" }),
                h("span", { className: "qbot-sideLabel" }, bot.appIdMasked)),
              botSideMenu(bot, active));
          }),
          // 末尾常驻「添加机器人」行：文案自带「＋」，这里剥掉后由左侧图标位显示，避免重复。
          h("button", {
            className: "qbot-sideRow qbot-sideRowAdd",
            type: "button",
            onClick: () => setView({ kind: "add" }),
          },
            h("span", { className: "qbot-sideDot", "aria-hidden": "true" }, "＋"),
            h("span", { className: "qbot-sideLabel" }, t("list.addBot").replace(/^[＋+]\s*/, ""))))),

      h("div", { className: "qbot-main" },
        runtimeAlert,
        // 功能菜单：右栏顶部一排横向标签（只覆盖右侧内容区）
        detailBot && view.kind !== "add"
          ? h("div", { className: "qbot-tabs", role: "tablist", "aria-label": t("nav.menu") },
              navGroups.flatMap((group) =>
                group.items.map((item) =>
                  h("button", {
                    key: item.id,
                    type: "button",
                    role: "tab",
                    className: `qbot-tab${item.match(view) ? " is-active" : ""}`,
                    "aria-selected": item.match(view) ? "true" : "false",
                    onClick: () => setView(item.view),
                  }, item.label)))) : null,
        toastText
          ? h("div", {
              className: `qbot-detailToast qbot-pageToast${toastTone ? ` is-${toastTone}` : ""}`,
              id: "qbot-notice",
              role: toastTone === "error" ? "alert" : "status",
              key: `toast-${toastText}`,
              onClick: () => {
                // 更新下载/覆盖安装进行中不允许点掉提示（切走面板看不到结果）。
                if (update.message && update.busy) return;
                if (update.message) publishUpdate({ ...update, message: "" });
                setNotice("");
              },
            },
              h("span", { className: "qbot-noticeText", key: "text" }, toastText),
              update.busy
                ? h("strong", { className: "qbot-updateKeepOpen" }, t("update.keepOpen"))
                : null,
              update.message ? null : countdownBadge(noticeLeft))
          : null,
        h("div", { className: "qbot-mainBody", key: `${view.kind}-${detailAppId}` }, content))),

    // ── 工作区目录选择：弹窗形态（单击选中、双击下钻，底部取消 / 确认） ──
    pickerOpen
      ? h(WorkspacePickerDialog, {
          rpcCall,
          initialPath: String(form.workspacePath ?? "").trim(),
          onClose: () => setPickerOpen(false),
          onPick: (dir: string) => {
            setPickerOpen(false);
            void (async () => {
              await saveField("workspacePath", dir);
              setNotice(fmt("notice.workspaceSavedPrefix", dir));
            })();
          },
        })
      : null,

    // ── 全局自定义确认框（替代 window.confirm；唯一允许出现的浮层） ──
    h(ConfirmHost, null));
}

export function apply(ctx: any) {
  // 国际化：注册 cn/en 两份字段名文案表并绑定宿主翻译函数。
  // 宿主 locale id 固定为 zh/en，这里把项目内部的 cn 映射为 zh 后注册。
  ctx.effect(
    () => ctx.locale?.register?.(QQBOT_LOCALE_NAMESPACE, hostDictionaries),
    "qqbot-settings: locale dictionaries",
  );
  const bound = ctx.locale?.bind?.(QQBOT_LOCALE_NAMESPACE);
  setTranslator(typeof bound === "function" ? bound : undefined);

  // 跟随宿主语言：读一次当前语言，并订阅后续切换事件。
  try {
    const initial = ctx.locale?.getLocale?.();
    if (typeof initial === "string") setLocale(initial);
  } catch { /* 宿主未提供 getLocale 时保持默认 */ }
  ctx.effect(() => {
    const off = ctx.locale?.subscribe?.((locale: string) => setLocale(locale));
    return typeof off === "function" ? off : () => {};
  }, "qqbot-settings: locale subscription");

  const rpcCall: RpcCall = async (endpoint, payload, signal) => {
    // framework 的 clientRequestSchema 要求信封必须带 payload 字段；始终传一个对象（至少 {}）。
    const raw = await ctx.connection.rpc.call(RPC_CHANNEL, endpoint, payload ?? {}, signal);
    // DSH RPC 在通道/处理器未真正响应时，会返回结构化错误信封 { code, message, details }，
    // 而不是约定的 { ok, value }。在此统一规整，避免下游把对象当 React 子节点（#31）。
    if (raw && typeof raw === "object" && "code" in raw && !("ok" in raw)) {
      const r = raw as { code?: unknown; message?: unknown };
      const msg = typeof r.message === "string" && r.message
        ? r.message
        : typeof r.code === "string" ? r.code : t("common.rpcFailed");
      return { ok: false, error: msg };
    }
    return raw as Reply;
  };

  // 把 rpc 调用能力桥接给右侧面板组件（组件层拿不到 ctx）。
  setRpcCall(rpcCall);

  ctx.effect(() => installStyles(), "qqbot-settings: styles");

  // ── 左侧栏入口（完整工作台，设置菜单里另有一个轻量分区） ──────────────────
  // 宿主的左侧栏是「图标列表 + 主区面板」两段式：
  //   sidebar.panellist 注册图标行（宿主负责按钮与 label），
  //   main 按 id 注册被点开时渲染的面板内容。
  // 内置「插件」就是 id=plugins、order=0 的这类入口；我们排 order=1，正好落在它下面。
  ctx.slots.inject("main", () =>
    ctx.slots.register(
      { name: "main", key: QQBOT_PANEL_ID, inject: () => ({ rpcCall }) },
      QqbotSettingsTab,
    ));

  ctx.slots.inject("sidebar.panellist", () =>
    ctx.slots.register(
      { name: "sidebar.panellist", id: QQBOT_PANEL_ID, order: 1, label: () => t("app.title") },
      (props: { size?: number; active?: boolean }) =>
        h(QqBotGlyph, { className: "qbot-navGlyph", uid: "panel", size: props?.size }),
    ));

  // ── 设置菜单分区（settings.section） ───────────────────────────────────────
  // 跟上面的左侧栏工作台是两个入口、同一份宿主状态：
  //   这里只有「扫码接入 + 连接状态」两件事，手填凭据与多机器人管理留在工作台。
  // order 排在宿主内置分区之后（通用 0 / 模型 10 / 插件 15 / Agent 20）。
  ctx.slots.inject("settings.section", () =>
    ctx.slots.register(
      {
        name: "settings.section",
        id: QQBOT_SECTION_ID,
        order: 30,
        label: () => t("app.title"),
        inject: () => ({ rpcCall }),
      },
      ScanConnectSection,
    ));

  // 设置导航图标：id 必须与上面的 section 一致，否则不渲染。
  ctx.slots.inject("settings.section.icon", () =>
    ctx.slots.register(
      { name: "settings.section.icon", id: QQBOT_SECTION_ID, label: () => t("app.title") },
      (props: { size?: number; active?: boolean }) =>
        h(QqBotGlyph, { className: "qbot-navGlyph", uid: "settings", size: props?.size }),
    ));

  // ── 定时消息：文件工作台（见 src/client/workbench/schedule-view.tsx） ──
  installScheduleWorkbenchView();
  // 定时发送结果 → 文件工作台后台任务面板（WebSocket 订阅宿主 sched-send 广播）。
  installSchedSendTasks();
}

function installStyles(): () => void {
  if (typeof document === "undefined") return () => {};
  const existing = document.querySelector('style[data-plugin-css="dsh-qqbot"]');
  if (existing) return () => {};
  const style = document.createElement("style");
  style.dataset.plugin = "@sunjuntao/dsh-qqbot";
  style.dataset.pluginCss = "dsh-qqbot";
  style.textContent = CSS_TEXT;
  document.head.append(style);
  return () => style.remove();
}