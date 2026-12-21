/**
 * 定时任务管理弹窗（schedule.list / schedule.add(编辑) / schedule.remove）。
 * 列表 / 编辑双视图；范围 Tab（当前机器人 | 所有机器人）。
 * 状态自包含：挂载即拉取当前机器人名下的任务列表。
 *
 * 支持四种定时条件（对标 OpenClaw）：
 *  - daily：每天 HH:mm（可附加 weekdays 周几过滤）
 *  - interval：每 N 分钟（可附加 weekdays 周几过滤）
 *  - cron：标准 5 段表达式 + 时区（下拉选择）
 *  - at：一次性绝对时间，到点后自动删除
 * 与三种执行方式：
 *  - text：直接发送文本
 *  - ai：把内容当指令交给 AI 生成后回复
 *  - tool：到点执行一条命令（py / ps1 / bat / node …），捕获输出后推送给用户
 *    （resultMode=ai 时先把输出交给 AI 整理成播报，再推送）
 */
import * as React from "react";
import type { CSSProperties } from "react";
import { createPortal } from "react-dom";
import { fmt, h, t } from "./i18n/index.js";
import type { RpcCall } from "./types.js";
import { TextInput, TextArea, confirmDlg, editRow, errText, formatTime, val } from "./ui.js";
import { CronInput } from "./cron-picker.js";
import { OpenIdPicker, useArchiveChats, type ChatOption } from "./id-picker.js";
import { useGroupInfos } from "./group-info.js";
import { useGroupJoinTimes } from "./group-join.js";
import { isEnglish, useLocale } from "./i18n/index.js";
import { isValidCron, nextCronRun, tzOffsetMs, wallToEpoch } from "../shared/cron.js";
import { runAsBackgroundTask } from "./workbench/bg-tasks.js";

/**
 * 周几按钮标签：中文用「日一二三四五六」，英文用两位缩写。
 * 不能把单个汉字当字典 key（「日」「一」…易与其它词条冲突），故按语言直接取值。
 */
const WEEKDAYS = [
  { v: 0, label: t("weekday.sun"), en: "Su" },
  { v: 1, label: t("weekday.mon"), en: "Mo" },
  { v: 2, label: t("weekday.tue"), en: "Tu" },
  { v: 3, label: t("weekday.wed"), en: "We" },
  { v: 4, label: t("weekday.thu"), en: "Th" },
  { v: 5, label: t("weekday.fri"), en: "Fr" },
  { v: 6, label: t("weekday.sat"), en: "Sa" },
];

/** 周几按钮当前语言下的短标签。 */
export function wdLabel(v: number): string {
  const hit = WEEKDAYS.find((x) => x.v === v);
  return isEnglish() ? hit?.en ?? String(v) : hit?.label ?? String(v);
}

/**
 * 用运行时能力判断是否为合法 IANA 时区：正则会误杀 Etc/GMT+8、
 * America/Argentina/Buenos_Aires 等合法写法（本机时区也会被放进下拉候选）。
 */
function isValidTimeZone(tz: string): boolean {
  if (!tz) return false;
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: tz });
    return true;
  } catch {
    return false;
  }
}

/** 常用时区（下拉选择，避免手输 IANA 出错）。
 *  刻意做成函数：模块级只求值一次会把标签冻结在首次导入时的语言上。 */
function tzOptions(): Array<{ value: string; label: string }> {
  return [
    { value: "Asia/Shanghai", label: t("tz.shanghai") },
    { value: "Asia/Hong_Kong", label: t("tz.hongkong") },
    { value: "Asia/Taipei", label: t("tz.taipei") },
    { value: "Asia/Singapore", label: t("tz.singapore") },
    { value: "Asia/Tokyo", label: t("tz.tokyo") },
    { value: "Asia/Seoul", label: t("tz.seoul") },
    { value: "Asia/Kolkata", label: t("tz.kolkata") },
    { value: "Asia/Dubai", label: t("tz.dubai") },
    { value: "Europe/Moscow", label: t("tz.moscow") },
    { value: "Europe/Berlin", label: t("tz.berlin") },
    { value: "Europe/London", label: t("tz.london") },
    { value: "America/Sao_Paulo", label: t("tz.saopaulo") },
    { value: "America/New_York", label: t("tz.newyork") },
    { value: "America/Chicago", label: t("tz.chicago") },
    { value: "America/Denver", label: t("tz.denver") },
    { value: "America/Los_Angeles", label: t("tz.losangeles") },
    { value: "Australia/Sydney", label: t("tz.sydney") },
    { value: "Pacific/Auckland", label: t("tz.auckland") },
    { value: "UTC", label: t("tz.utc") },
  ];
}

const DEFAULT_TZ = "Asia/Shanghai";

/** 本机时区（不在常用列表时插入表头，方便一键选中）。 */
function localTimeZone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || DEFAULT_TZ;
  } catch {
    return DEFAULT_TZ;
  }
}

/** 后台任务 detail：取定时消息正文 / 命令的简短摘要（最多 60 字），无内容时返回 undefined。 */
function schedBgDetail(entry: Record<string, any> | undefined): string | undefined {
  if (!entry) return undefined;
  const s = entry.mode === "tool" ? String(entry.command ?? entry.content ?? "") : String(entry.content ?? "");
  const text = s.trim();
  return text ? text.slice(0, 60) : undefined;
}

/** 命令模板（懒求值：标签含译文，模块级只算一次会冻结语言）。 */
function cmdTemplates(): Array<{ label: string; cmd: string }> {
  return [
    { label: "Python", cmd: "python C:/scripts/report.py" },
    { label: "PowerShell", cmd: "powershell -ExecutionPolicy Bypass -File C:/scripts/check.ps1" },
    { label: t("sched.form.templateBat"), cmd: "C:/scripts/backup.bat" },
    { label: "Node", cmd: "node C:/scripts/sync.mjs" },
    { label: "VBS", cmd: "cscript //Nologo C:/scripts/task.vbs" },
    { label: "Perl", cmd: "perl C:/scripts/task.pl" },
  ];
}

/** 间隔快捷值（分钟，懒求值同上）。 */
function intervalPresets(): Array<{ v: number; label: string }> {
  return [
    { v: 5, label: t("sched.form.quick5m") },
    { v: 10, label: t("sched.form.quick10m") },
    { v: 15, label: t("sched.form.quick15m") },
    { v: 30, label: t("sched.form.quick30m") },
    { v: 60, label: t("sched.form.quick1h") },
    { v: 120, label: t("sched.form.quick2h") },
    { v: 360, label: t("sched.form.quick6h") },
    { v: 720, label: t("sched.form.quick12h") },
    { v: 1440, label: t("sched.form.quick24h") },
  ];
}

/** datetime-local 字符串（按 tz 墙钟解释）→ ISO 即时。 */
function datetimeLocalToInstant(local: string, tz: string): string | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/.exec(local);
  if (!m) return null;
  const epoch = wallToEpoch(Number(m[1]), Number(m[2]), Number(m[3]), Number(m[4]), Number(m[5]), tz);
  if (!Number.isFinite(epoch)) return null;
  return new Date(epoch).toISOString();
}

/** ISO 即时（按 tz 墙钟解释）→ datetime-local 字符串。 */function instantToDatetimeLocal(iso: string, tz: string): string {
  const epoch = new Date(iso).getTime();
  if (!Number.isFinite(epoch)) return "";
  const wd = new Date(epoch + tzOffsetMs(epoch, tz));
  const p = (n: number) => String(n).padStart(2, "0");
  return `${wd.getUTCFullYear()}-${p(wd.getUTCMonth() + 1)}-${p(wd.getUTCDate())}T${p(wd.getUTCHours())}:${p(wd.getUTCMinutes())}`;
}

/**
 * 解析「每行 KEY=VALUE」格式的环境变量文本为对象。
 * 忽略空行、注释行（# 开头）与不合法的键名；无有效项返回 undefined。
 */
function parseEnvText(text: string): Record<string, string> | undefined {
  const out: Record<string, string> = {};
  for (const raw of text.split("\n")) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const eq = line.indexOf("=");
    if (eq <= 0) continue;
    const k = line.slice(0, eq).trim();
    if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(k)) continue;
    out[k] = line.slice(eq + 1).trim();
  }
  return Object.keys(out).length ? out : undefined;
}

/** 分区容器：左侧竖向步骤条 + 右侧卡片（标题 + 说明 + 内容）。 */
function section(title: string, desc: string, children: any) {
  return h(
    "div",
    { className: "qbot-schedStep" },
    h("span", { className: "qbot-schedStepRail", "aria-hidden": "true" }),
    h(
      "section",
      { className: "qbot-schedSection" },
      h(
        "header",
        { className: "qbot-schedSectionHead" },
        h("span", { className: "qbot-schedSectionTitle" }, title),
        h("span", { className: "qbot-schedSectionDesc" }, desc),
      ),
      h("div", { className: "qbot-schedSectionBody" }, children),
    ),
  );
}

/** 「高级选项」折叠块：同一分区里的低频字段收进来，主流程只留必填项。 */
function advancedBlock(rows: any[], hint?: string) {
  const list = rows.filter(Boolean);
  if (!list.length) return null;
  return h(
    "details",
    { className: "qbot-schedAdvanced" },
    h("summary", null, hint || t("sched.form.advanced")),
    h("div", { className: "qbot-schedAdvancedBody" }, ...list),
  );
}

function blankEntry(detailAppId: string) {
  return {
    id: "",
    appId: detailAppId ?? "",
    scope: "group",
    openid: "",
    type: "daily",
    time: "09:00",
    minutes: 30,
    cron: "0 9 * * *",
    tz: localTimeZone(),
    atLocal: "",
    weekdays: [] as number[],
    mode: "text",
    content: "",
    command: "",
    genPrompt: "",
    cwd: "",
    timeoutSec: 120,
    envText: "",
    resultMode: "raw",
    parsePrompt: "",
    gate: "always",
    goal: "",
    notifyWhen: "",
    verify: false,
    atEveryone: false,
    tool: "",
    args: {} as Record<string, unknown>,
  };
}

export function ScheduleManager(props: {
  rpcCall: RpcCall;
  /** 当前详情机器人：scope=current 的任务归属、新任务的默认归属。 */
  detailAppId: string;
  /** 嵌入场景（右侧面板）：锁定范围 current=该机器人 / all=所有机器人，并隐藏内部范围切换 Tab。 */
  forceScope?: "current" | "all";
  /** 弹窗场景提供关闭回调；嵌入场景不传则不渲染关闭按钮。 */
  onClose?: () => void;
  /** 右栏面板形态（没有定高父级）：内容交给外层 .qbot-mainBody 当唯一滚动容器，
   *  内层不再各自建滚动区 —— 否则滚轮会被内层的 overscroll-behavior: contain 吃掉。 */
  paneMode?: boolean;
  /** 平台提示回调（文件工作台 ctx.toast 等）；传入后用平台 toast 承载所有提示，不再渲染内嵌提示条。 */
  toast?: (level: "ok" | "info" | "error", msg: string) => void;
}) {
  const { rpcCall, detailAppId, forceScope, onClose, toast, paneMode } = props;
  // 订阅宿主语言切换：本组件也会挂在右侧面板（不在设置页重渲染链路内），需自行刷新文案。
  useLocale();

  /** 统一提示出口：传入 toast 时走平台 toast（如文件工作台 ctx.toast）；否则回退内嵌提示条。 */
  const notify = (ok: boolean, text: string): void => {
    if (toast) toast(ok ? "ok" : "error", text);
    else setSchedNotice({ ok, text });
  };

  const [scheduleModal, setScheduleModal] = React.useState<{
    loading: boolean;
    error: string;
    items: Array<Record<string, any>>;
    botScope: "current" | "all";
    editing: Record<string, any> | null;
    editError: string;
    saving: boolean;
    /** 每个群/单聊的定时条数上限（服务端 scheduleMaxPerChat，默认 15，0=不限）。 */
    maxPerChat: number;
  }>({
    loading: true,
    error: "",
    items: [],
    botScope: (forceScope ?? "current"),
    editing: null,
    editError: "",
    saving: false,
    maxPerChat: 15,
  });
  const [scheduleRemoving, setScheduleRemoving] = React.useState("");
  const [scheduleToggling, setScheduleToggling] = React.useState("");
  const [scheduleTesting, setScheduleTesting] = React.useState("");
  /** 卡片「更多操作」三点菜单：仅一个展开，存 task id + fixed 定位坐标。 */
  const [opsMenu, setOpsMenu] = React.useState<{
    id: string; left: number; top: number; placement: "bottom" | "top";
  } | null>(null);
  /** 「查看」详情：非 null 时列表区被替换为该任务的执行逻辑流程图。 */
  const [scheduleViewing, setScheduleViewing] = React.useState<Record<string, any> | null>(null);
  const [schedNotice, setSchedNotice] = React.useState<{ ok: boolean; text: string } | null>(null);
  /** 分组折叠态：scope（group / c2c）→ 是否收起。默认全部展开。 */
  const [collapsedGroups, setCollapsedGroups] = React.useState<Record<string, boolean>>({});
  /** 失败原因展开态：任务 id → 是否展开完整报错（默认收起到 3 行）。 */
  const [expandedErrors, setExpandedErrors] = React.useState<Record<string, boolean>>({});
  /** 任务内容弹窗：非 null 时展示该任务完整内容（点「展开全文」打开）。 */
  const [viewingContent, setViewingContent] = React.useState<Record<string, any> | null>(null);
  /** 列表视图：按群分组 / 按时间平铺；默认按群分组。 */
  const [schedView, setSchedView] = React.useState<"group" | "time">("group");
  /** 列表内的即时搜索词（匹配任务内容 / 群名 / openid）。 */
  const [schedQuery, setSchedQuery] = React.useState("");
  /** 跨群复制弹窗：源任务；非 null 时渲染弹窗。 */
  const [copySource, setCopySource] = React.useState<Record<string, any> | null>(null);
  /** 复制弹窗：已勾选的目标群 openid 集合。 */
  const [copyTargets, setCopyTargets] = React.useState<string[]>([]);
  /** 复制弹窗：群名过滤词。 */
  const [copyQuery, setCopyQuery] = React.useState("");
  /** 复制弹窗：提交中（防重复点击）。 */
  const [copying, setCopying] = React.useState(false);
  const opsMenuRef = React.useRef<HTMLDivElement | null>(null);
  React.useEffect(() => {
    if (!opsMenu) return;
    const onDoc = (ev: any) => {
      const target = ev.target as Node;
      if (opsMenuRef.current?.contains(target)) return;
      setOpsMenu(null);
    };
    const onKey = (ev: any) => { if (ev.key === "Escape") setOpsMenu(null); };
    const onScroll = () => setOpsMenu(null);
    document.addEventListener("pointerdown", onDoc, true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, true);
    window.addEventListener("resize", onScroll);
    return () => {
      document.removeEventListener("pointerdown", onDoc, true);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", onScroll);
    };
  }, [opsMenu]);
  // 归档会话聚合：为「接收方 openid」提供 id+名称下拉候选（挂载即拉取当前机器人）。
  const archiveChats = useArchiveChats(rpcCall, detailAppId);
  // 群资料共享缓存：为列表分组头 / 复制弹窗提供真实群名（与归档弹窗、选择器共用，避免重复打接口）。
  // 覆盖「已有任务的群」+「归档里的群」，两者去重；复制弹窗才能列出本机可见的全部群。
  const groupIds = React.useMemo(() => {
    const ids = new Set<string>();
    for (const e of scheduleModal.items) if (e.scope === "group" && e.openid) ids.add(String(e.openid));
    for (const c of archiveChats.chats) if (c.scope === "group" && c.openid) ids.add(c.openid);
    return [...ids];
  }, [scheduleModal.items, archiveChats.chats]);
  const groupInfoMap = useGroupInfos(rpcCall, detailAppId, groupIds);
  // 入群时间：供按群分组稳定排序（越早入群越靠上），与群资料共用同一批 group id。
  const joinTimes = useGroupJoinTimes(rpcCall, detailAppId, groupIds);
  // cron 预览同时记录 ok：样式判定不能依赖中文前缀（英文下前缀会变成 "Next run:"）。
  const [cronPreview, setCronPreview] = React.useState<{ ok: boolean; text: string } | null>(null);

  const loadSchedules = async (botScope: "current" | "all") => {
    setScheduleModal((prev) => (prev ? { ...prev, loading: true, error: "" } : prev));
    const payload = botScope === "current" && detailAppId ? { appId: detailAppId } : { allBots: true };
    const res = await rpcCall("schedule.list", payload);
    if (res.ok) {
      const v = val(res) ?? {};
      setScheduleModal((prev) =>
        prev
          ? {
              ...prev,
              loading: false,
              error: "",
              items: Array.isArray(v.schedules) ? v.schedules : [],
              maxPerChat: Number.isFinite(Number(v.maxPerChat)) ? Number(v.maxPerChat) : prev.maxPerChat,
            }
          : prev,
      );
    } else {
      setScheduleModal((prev) => (prev ? { ...prev, loading: false, error: errText(res.error) } : prev));
    }
  };

  // 提示条自动收起：无论成功还是失败，8 秒后清空（失败原因在列表卡片的错误行里仍可看到）。
  React.useEffect(() => {
    if (!schedNotice || toast) return;
    const timer = setTimeout(() => setSchedNotice(null), 8000);
    return () => clearTimeout(timer);
  }, [schedNotice]);

  /**
   * 脚本生成是后台异步的（保存后 genStatus=pending）：列表里只要还有任务在生成，
   * 就每 3 秒拉一次，进度条能一直动，生成完/失败后自动停。
   */
  const hasPendingGen = (scheduleModal.items ?? []).some((it: any) => String(it.genStatus ?? "") === "pending");
  React.useEffect(() => {
    if (!hasPendingGen) return undefined;
    const timer = setInterval(() => {
      void loadSchedules(scheduleModal.botScope ?? "current");
    }, 3000);
    return () => clearInterval(timer);
  }, [hasPendingGen, scheduleModal.botScope]);

  // 表单级错误（editError）与列表级错误（error）接入平台 toast：有 toast 时优先走平台，
  // 无 toast（设置页等）回退内嵌提示条（下方分别渲染）。避免错误既不在 toast 也不在界面显示。
  React.useEffect(() => {
    if (scheduleModal.editError && toast) toast("error", scheduleModal.editError);
  }, [scheduleModal.editError]);
  React.useEffect(() => {
    if (scheduleModal.error && toast) toast("error", scheduleModal.error);
  }, [scheduleModal.error]);

  React.useEffect(() => {
    const s = forceScope ?? "current";
    setScheduleViewing(null);
    setScheduleModal((prev) => (prev ? { ...prev, botScope: s } : prev));
    void loadSchedules(s);
  }, [forceScope, detailAppId]);

  // 作用域由调用方固定（forceScope：设置页=当前机器人、工作台=全部），
  // 列表头不再提供「当前/全部」切换，故无需 switchScheduleScope。

  // cron 表达式变化时实时预览下次运行时间。
  React.useEffect(() => {
    const e = scheduleModal?.editing;
    if (e && e.type === "cron" && isValidCron(String(e.cron ?? ""))) {
      const next = nextCronRun(String(e.cron), String(e.tz || DEFAULT_TZ), new Date());
      setCronPreview(
        next
          ? { ok: true, text: fmt("sched.nextRun", formatTime(next.toISOString())) }
          : { ok: false, text: t("sched.form.cronNoMatch") },
      );
    } else if (e && e.type === "cron" && String(e.cron ?? "").trim()) {
      setCronPreview({ ok: false, text: t("sched.form.cronIncomplete") });
    } else {
      setCronPreview(null);
    }
  }, [scheduleModal?.editing?.cron, scheduleModal?.editing?.tz, scheduleModal?.editing?.type]);

  const openScheduleEdit = (entry: Record<string, any>) => {
    const base = blankEntry(typeof entry.appId === "string" ? entry.appId : detailAppId);
    setScheduleModal((prev) =>
      prev
        ? {
            ...prev,
            editing: {
              ...base,
              id: String(entry.id ?? ""),
              appId: typeof entry.appId === "string" ? entry.appId : "",
              scope: entry.scope === "group" ? "group" : "c2c",
              openid: String(entry.openid ?? ""),
              type: ["daily", "interval", "cron", "at"].includes(entry.type) ? entry.type : "daily",
              time: String(entry.time ?? "09:00"),
              minutes: Number(entry.minutes ?? 30),
              cron: String(entry.cron ?? "0 9 * * *"),
              tz: String(entry.tz ?? DEFAULT_TZ),
              atLocal: entry.type === "at" && entry.at ? instantToDatetimeLocal(String(entry.at), String(entry.tz || DEFAULT_TZ)) : "",
              weekdays: Array.isArray(entry.weekdays) ? (entry.weekdays as number[]).slice() : [],
              mode: entry.mode === "ai" ? "ai" : entry.mode === "tool" ? "tool" : "text",
              content: entry.mode === "tool" ? "" : String(entry.content ?? ""),
              command: String(entry.command ?? (entry.mode === "tool" && !entry.genPrompt ? String(entry.content ?? "") : "")),
              genPrompt: String(entry.genPrompt ?? ""),
              // AI 生成子模式：曾用描述词的任务默认仍走 AI 生成。
              _cmdMode: entry.genPrompt ? "ai" : "manual",
              genStatus: String(entry.genStatus ?? ""),
              genError: String(entry.genError ?? ""),
              cwd: String(entry.cwd ?? ""),
              // 超时以「秒」编辑（后端存毫秒），便于非技术用户理解。
              timeoutSec: entry.timeoutMs ? Math.round(Number(entry.timeoutMs) / 1000) : 120,
              // 环境变量：每行 KEY=VALUE，提交时解析成对象。
              envText: entry.env && typeof entry.env === "object"
                ? Object.entries(entry.env as Record<string, string>).map(([k, v]) => `${k}=${v}`).join("\n")
                : "",
              resultMode: entry.resultMode === "ai" ? "ai" : "raw",
              parsePrompt: String(entry.parsePrompt ?? ""),
              gate: entry.gate === "nonempty" ? "nonempty" : entry.gate === "changed" ? "changed" : "always",
              goal: String(entry.goal ?? ""),
              notifyWhen: String(entry.notifyWhen ?? ""),
              verify: entry.verify === true,
              atEveryone: entry.atEveryone === true,
              tool: typeof entry.tool === "string" ? entry.tool : "",
              args: entry.args && typeof entry.args === "object" ? { ...entry.args } : {},
            },
            editError: "",
            saving: false,
          }
        : prev,
    );
  };

  const openScheduleCreate = () => {
    setScheduleModal((prev) =>
      prev ? { ...prev, editing: blankEntry(detailAppId ?? ""), editError: "", saving: false } : prev,
    );
  };

  /** 退出编辑/新增，回到任务列表（右上返回按钮与底部取消共用）。 */
  const closeScheduleEdit = () => {
    setScheduleModal((prev) => (prev ? { ...prev, editing: null, editError: "", saving: false } : prev));
  };

  const setEditField = (key: string, value: unknown) => {
    setScheduleModal((prev) => (prev?.editing ? { ...prev, editError: "", editing: { ...prev.editing, [key]: value } } : prev));
  };

  const toggleWeekday = (v: number) => {
    setScheduleModal((prev) => {
      if (!prev?.editing) return prev;
      const cur: number[] = Array.isArray(prev.editing.weekdays) ? (prev.editing.weekdays as number[]) : [];
      const next = cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v].sort((a, b) => a - b);
      return { ...prev, editError: "", editing: { ...prev.editing, weekdays: next } };
    });
  };

  const setWeekdays = (list: number[]) => {
    setScheduleModal((prev) => (prev?.editing ? { ...prev, editError: "", editing: { ...prev.editing, weekdays: [...list] } } : prev));
  };

  const saveScheduleEdit = async () => {
    const e = scheduleModal?.editing;
    if (!e) return;
    if (!String(e.openid ?? "").trim()) {
      setScheduleModal((prev) => (prev ? { ...prev, editError: t("sched.form.recipientRequired") } : prev));
      return;
    }
    if (e.type === "daily" && !/^\d{1,2}:\d{2}$/.test(String(e.time ?? ""))) {
      setScheduleModal((prev) => (prev ? { ...prev, editError: t("sched.form.timeInvalid") } : prev));
      return;
    }
    if (e.type === "interval" && !(Number(e.minutes) >= 5)) {
      setScheduleModal((prev) => (prev ? { ...prev, editError: t("sched.form.intervalTooSmall") } : prev));
      return;
    }
    if (e.type === "cron" && !isValidCron(String(e.cron ?? ""))) {
      setScheduleModal((prev) => (prev ? { ...prev, editError: t("sched.form.cronInvalid") } : prev));
      return;
    }
    let atInstant: string | null = null;
    if (e.type === "at") {
      atInstant = datetimeLocalToInstant(String(e.atLocal ?? ""), String(e.tz || DEFAULT_TZ));
      if (!atInstant) {
        setScheduleModal((prev) => (prev ? { ...prev, editError: t("sched.form.atInvalid") } : prev));
        return;
      }
      if (new Date(atInstant).getTime() <= Date.now()) {
        setScheduleModal((prev) => (prev ? { ...prev, editError: t("sched.form.atMustBeFuture") } : prev));
        return;
      }
    }
    const tz = String(e.tz || DEFAULT_TZ).trim() || DEFAULT_TZ;
    if ((e.type === "cron" || e.type === "at") && !isValidTimeZone(tz)) {
      setScheduleModal((prev) => (prev ? { ...prev, editError: t("sched.form.tzInvalid") } : prev));
      return;
    }
    if (e.mode === "tool") {
      const aiMode = String(e._cmdMode ?? "manual") === "ai";
      if (aiMode) {
        if (!String(e.genPrompt ?? "").trim()) {
          setScheduleModal((prev) => (prev ? { ...prev, editError: t("sched.aiScriptRequired") } : prev));
          return;
        }
      } else if (!String(e.command ?? "").trim()) {
        setScheduleModal((prev) => (prev ? { ...prev, editError: t("sched.form.commandRequired") } : prev));
        return;
      }
    } else if (!String(e.content ?? "").trim()) {
      setScheduleModal((prev) => (prev ? { ...prev, editError: t("sched.form.contentRequired") } : prev));
      return;
    }

    setScheduleModal((prev) => (prev ? { ...prev, saving: true, editError: "" } : prev));
    const payload: Record<string, unknown> = {
      id: e.id,
      scope: e.scope,
      openid: String(e.openid ?? "").trim(),
      type: e.type,
      ...(e.type === "daily" ? { time: String(e.time ?? "").trim() } : {}),
      ...(e.type === "interval" ? { minutes: Number(e.minutes) } : {}),
      ...(e.type === "cron" ? { cron: String(e.cron ?? "").trim(), tz } : {}),
      ...(e.type === "at" ? { at: atInstant, tz } : {}),
      ...(Array.isArray(e.weekdays) && e.weekdays.length ? { weekdays: e.weekdays } : {}),
      mode: e.mode,
      ...(e.mode === "tool"
        ? {
            // 生成方式二选一：AI 生成脚本（只传描述词，宿主后台生成后回填 command）/ 手写命令。
            ...(String(e._cmdMode ?? "manual") === "ai"
              ? { genPrompt: String(e.genPrompt ?? "").trim() }
              : {
                  command: String(e.command ?? "").trim(),
                  ...(String(e.cwd ?? "").trim() ? { cwd: String(e.cwd).trim() } : {}),
                  ...(Number(e.timeoutSec) > 0 ? { timeoutMs: Math.round(Number(e.timeoutSec) * 1000) } : {}),
                  ...(parseEnvText(String(e.envText ?? "")) ? { env: parseEnvText(String(e.envText ?? "")) } : {}),
                }),
            // 「加工 → 门控」两段对两种生成方式都生效（脚本生成完成后走同一条流水线）。
            resultMode: e.resultMode === "ai" ? "ai" : "raw",
            gate: e.gate === "nonempty" || e.gate === "changed" ? e.gate : "always",
            ...(String(e.parsePrompt ?? "").trim() ? { parsePrompt: String(e.parsePrompt).trim() } : {}),
          }
        : { content: String(e.content ?? "").trim() }),
      // @全体成员：群聊的 text / ai / tool 三种模式都携带（宿主侧会再校验 scope）。
      ...(e.scope === "group" ? { atEveryone: e.atEveryone === true } : {}),
      // 任务契约：ai / tool 模式通用（text 是固定句子直发，无需分诊）。
      ...(e.mode === "ai" || e.mode === "tool"
        ? {
            ...(String(e.goal ?? "").trim() ? { goal: String(e.goal).trim() } : {}),
            ...(String(e.notifyWhen ?? "").trim() ? { notifyWhen: String(e.notifyWhen).trim() } : {}),
            verify: e.verify === true,
          }
        : {}),
      ...(e.appId ? { appId: e.appId } : detailAppId ? { appId: detailAppId } : {}),
    };
    await runAsBackgroundTask(
      e.id ? t("sched.bg.update") : t("sched.bg.create"),
      async () => {
        const res = await rpcCall("schedule.add", payload);
        if (res.ok) {
          setScheduleModal((prev) => (prev ? { ...prev, editing: null, saving: false } : prev));
          await loadSchedules(scheduleModal?.botScope ?? "current");
          return { ok: true, message: t("sched.bg.done") };
        }
        setScheduleModal((prev) => (prev ? { ...prev, saving: false, editError: errText(res.error) } : prev));
        return { ok: false, message: errText(res.error) };
      },
      String(e.content ?? "").trim().slice(0, 60) || undefined,
    );
  };

  /** 打开跨群复制弹窗：目标群候选来自归档会话（群聊），默认排除源群。 */
  const openCopyDialog = (source: Record<string, any>) => {
    setCopySource(source);
    setCopyTargets([]);
    setCopyQuery("");
  };
  const closeCopyDialog = () => {
    setCopySource(null);
    setCopyTargets([]);
    setCopyQuery("");
    setCopying(false);
  };
  const toggleCopyTarget = (openid: string) => {
    setCopyTargets((prev) => (prev.includes(openid) ? prev.filter((x) => x !== openid) : [...prev, openid]));
  };

  /**
   * 从已有任务构造 schedule.add 的 payload（只带配置，不带运行状态）。
   * 与 saveScheduleEdit 的 payload 形状保持一致；目标群 openid 由调用方替换，appId 沿用源任务归属。
   */
  const copyEntryToPayload = (e: Record<string, any>, targetOpenid: string): Record<string, unknown> => {
    const tz = String(e.tz || DEFAULT_TZ) || DEFAULT_TZ;
    const payload: Record<string, unknown> = {
      scope: e.scope === "c2c" ? "c2c" : "group",
      openid: targetOpenid,
      type: e.type,
      ...(e.type === "daily" ? { time: String(e.time ?? "") } : {}),
      ...(e.type === "interval" ? { minutes: Number(e.minutes) } : {}),
      ...(e.type === "cron" ? { cron: String(e.cron ?? ""), tz } : {}),
      ...(e.type === "at" ? { at: String(e.at ?? ""), tz } : {}),
      ...(Array.isArray(e.weekdays) && e.weekdays.length ? { weekdays: e.weekdays } : {}),
      mode: e.mode,
      ...(e.mode === "tool"
        ? {
            // 已有生成好的命令就只带命令（复制后立即可用，不必重新生成）；
            // 只有描述词、命令还没回填时才带 genPrompt，让宿主后台再生成一次。
            ...(typeof e.command === "string" && e.command.trim()
              ? { command: e.command }
              : typeof e.genPrompt === "string" && e.genPrompt
                ? { genPrompt: e.genPrompt }
                : {}),
            ...(typeof e.cwd === "string" && e.cwd ? { cwd: e.cwd } : {}),
            ...(Number(e.timeoutMs) > 0 ? { timeoutMs: Number(e.timeoutMs) } : {}),
            ...(e.env && typeof e.env === "object" ? { env: e.env } : {}),
            resultMode: e.resultMode === "ai" ? "ai" : "raw",
            gate: e.gate === "nonempty" || e.gate === "changed" ? e.gate : "always",
            ...(typeof e.parsePrompt === "string" && e.parsePrompt ? { parsePrompt: e.parsePrompt } : {}),
            ...(typeof e.tool === "string" && e.tool ? { tool: e.tool } : {}),
            ...(e.args && typeof e.args === "object" ? { args: e.args } : {}),
          }
        : { content: String(e.content ?? "") }),
      ...(e.scope === "group" ? { atEveryone: e.atEveryone === true } : {}),
      ...(e.mode === "ai" || e.mode === "tool"
        ? {
            ...(typeof e.goal === "string" && e.goal ? { goal: e.goal } : {}),
            ...(typeof e.notifyWhen === "string" && e.notifyWhen ? { notifyWhen: e.notifyWhen } : {}),
            verify: e.verify === true,
          }
        : {}),
      ...(e.appId ? { appId: e.appId } : detailAppId ? { appId: detailAppId } : {}),
    };
    return payload;
  };

  /** 确认复制：逐个目标群调用 schedule.add（新建，不带 id）；运行状态/历史不复制。 */
  const confirmCopy = async () => {
    const src = copySource;
    if (!src || copyTargets.length === 0 || copying) return;
    setCopying(true);
    let ok = 0;
    let fail = 0;
    for (const targetOpenid of copyTargets) {
      try {
        const res = await rpcCall("schedule.add", copyEntryToPayload(src, targetOpenid));
        if (res.ok) ok += 1;
        else fail += 1;
      } catch {
        fail += 1;
      }
    }
    setCopying(false);
    closeCopyDialog();
    await loadSchedules(scheduleModal?.botScope ?? "current");
    if (ok > 0 && fail > 0) notify(false, fmt("sched.copyPartial", ok, fail));
    else if (ok > 0) notify(true, fmt("sched.copyDone", ok));
    else if (fail > 0) notify(false, t("sched.copyFailed"));
  };

  const removeSchedule = async (id: string) => {
    if (!(await confirmDlg({ message: t("sched.removeTaskConfirm"), danger: true }))) return;
    setScheduleRemoving(id);
    const scopeNow = scheduleModal?.botScope ?? "current";
    try {
      await runAsBackgroundTask(
        t("sched.bg.remove"),
        async () => {
          const res = await rpcCall("schedule.remove", { id });
          if (res.ok) {
            await loadSchedules(scopeNow);
            return { ok: true, message: t("sched.bg.done") };
          }
          notify(false, errText(res.error));
          return { ok: false, message: errText(res.error) };
        },
        schedBgDetail(scheduleModal?.items.find((x: any) => String(x.id) === id)),
      );
    } finally {
      setScheduleRemoving("");
    }
  };

  /** 启用 / 禁用：禁用后调度器跳过该条目，不再发送也不占用主动消息配额。 */
  const toggleSchedule = async (id: string, currentlyEnabled: boolean) => {
    if (currentlyEnabled) {
      const ok = await confirmDlg({
        message: t("sched.disableConfirm"),
        confirmLabel: t("common.confirmDisable"),
        danger: true,
      });
      if (!ok) return;
    }
    setScheduleToggling(id);
    const scopeNow = scheduleModal?.botScope ?? "current";
    try {
      await runAsBackgroundTask(
        currentlyEnabled ? t("sched.bg.disable") : t("sched.bg.enable"),
        async () => {
          const res = await rpcCall("schedule.setEnabled", { id, enabled: !currentlyEnabled });
          if (!res.ok) {
            notify(false, errText(res.error));
            return { ok: false, message: errText(res.error) };
          }
          // 明确回显「下次运行」：启用后不会补跑已错过的触发，只排到下一个周期点，
          // 不给提示的话用户会以为开关没生效。
          const s = (val(res) ?? {}) as { schedule?: { nextRunAt?: string }; nextRunAt?: string };
          const nextAt = s.schedule?.nextRunAt ?? s.nextRunAt;
          notify(
            currentlyEnabled
              ? true
              : nextAt
                ? true
                : false,
            currentlyEnabled
              ? t("sched.disabledToast")
              : nextAt
                ? fmt("sched.enabledToast", formatTime(nextAt))
                : t("sched.enabledNoNext"),
          );
          await loadSchedules(scopeNow);
          return { ok: true, message: t("sched.bg.done") };
        },
        schedBgDetail(scheduleModal?.items.find((x: any) => String(x.id) === id)),
      );
    } finally {
      setScheduleToggling("");
    }
  };

  /** 测试执行一次：真实发送，但不计入主动消息配额、不改下次触发时间。 */
  const runOnceSchedule = async (id: string) => {
    if (!id) return;
    setSchedNotice(null);
    setScheduleTesting(id);
    try {
      await runAsBackgroundTask(
        t("sched.bg.runOnce"),
        async () => {
          const res = await rpcCall("schedule.runOnce", { id });
          if (res.ok) {
            const v = val(res) ?? {};
            notify(true, typeof v.message === "string" ? v.message : t("sched.testSent"));
            return { ok: true, message: typeof v.message === "string" ? v.message : t("sched.testSent") };
          }
          notify(false, errText(res.error));
          return { ok: false, message: errText(res.error) };
        },
        schedBgDetail(scheduleModal?.items.find((x: any) => String(x.id) === id)),
      );
    } finally {
      setScheduleTesting("");
    }
    await loadSchedules(scheduleModal?.botScope ?? "current");
  };

  const ed = scheduleModal.editing;

  /** openid 短码（无资料时的回退展示）。 */
  const shortId = (openid: string): string => `${openid.slice(0, 16)}${openid.length > 16 ? "…" : ""}`;
  /** 群聊展示名：优先官方接口返回的真实群名，未开通/失败时回退「短码 + 最近发言成员」提示。 */
  const groupName = (openid: string): string => {
    const real = groupInfoMap[openid]?.group_name;
    if (real) return String(real);
    const hit = archiveChats.chats.find((c) => c.openid === openid && c.scope === "group");
    return hit?.lastSenderName ? fmt("idpick.memberSuffix", shortId(openid), hit.lastSenderName) : shortId(openid);
  };
  /** 归档候选反查展示名：单聊=昵称；群聊=真实群名（失败回退最近发言成员提示）。 */
  const chatLabel = (openid: string, scope?: string): string => {
    if (scope === "group") return groupName(openid);
    const hit = archiveChats.chats.find((c) => c.openid === openid);
    const name = hit ? (hit.scope === "c2c" ? hit.name : hit.lastSenderName) : "";
    if (!name) return shortId(openid);
    return hit && hit.scope === "group" ? fmt("idpick.memberSuffix", shortId(openid), name) : `${shortId(openid)}（${name}）`;
  };

  const summarizeType = (e: Record<string, any>): string => {
    if (e.type === "cron") return `cron ${e.cron ?? ""}${e.tz && e.tz !== DEFAULT_TZ ? ` · ${e.tz}` : ""}`;
    if (e.type === "at") return fmt("sched.form.onceAt", e.at ? formatTime(e.at) : t("sched.pending"));
    if (e.type === "interval") {
      const m = Number(e.minutes ?? 0);
      return m >= 60 && m % 60 === 0 && m < 1440 ? fmt("sched.form.everyHours", m / 60) : m === 1440 ? t("sched.form.every24h") : fmt("sched.form.everyMinutes", m);
    }
    return fmt("sched.form.dailyAt", e.time ?? "--:--");
  };

  /**
   * 周几摘要：中文「周一、三、五」，英文「Mon, Wed, Fri」。
   * 走显式拼接而非「周」+ 汉字字典，避免英文下出现半中半英。
   */
  const weekdayText = (list: number[]): string => {
    if (!list || list.length === 0 || list.length === 7) return t("sched.form.dailyShort");
    if (isEnglish()) return list.map((w) => WEEKDAYS.find((x) => x.v === w)?.en ?? String(w)).join(", ");
    return fmt("sched.form.weekdayPrefix", list.map((w) => WEEKDAYS.find((x) => x.v === w)?.label ?? String(w)).join("、"));
  };

  // ── 列表重排：时间列 / 概览 / 按群分组 / 搜索 ──────────────────────────────

  /** 卡片左列的大字：触发时刻（daily 的 HH:mm / interval 的「N分」/ cron 的表达式 / at 的时间）。 */
  const triggerBig = (e: Record<string, any>): string => {
    if (e.type === "daily") return String(e.time ?? "--:--");
    if (e.type === "interval") {
      const m = Number(e.minutes ?? 0);
      return m >= 60 && m % 60 === 0 ? fmt("sched.form.everyHours", m / 60) : m >= 1440 ? t("sched.form.every24h") : fmt("sched.form.everyMinutes", m);
    }
    if (e.type === "cron") return String(e.cron ?? "--");
    if (e.type === "at" && e.at) {
      const d = new Date(String(e.at));
      if (!Number.isNaN(d.getTime())) {
        const p = (n: number) => String(n).padStart(2, "0");
        return `${p(d.getHours())}:${p(d.getMinutes())}`;
      }
    }
    return "--:--";
  };
  /** 卡片左列的类型徽标：每天 / 工作日 / 间隔 / cron / 一次性。 */
  const triggerKind = (e: Record<string, any>): string => {
    if (e.type === "daily") return Array.isArray(e.weekdays) && e.weekdays.length ? weekdayText(e.weekdays as number[]) : t("sched.form.dailyShort");
    if (e.type === "interval") return t("sched.form.interval");
    if (e.type === "cron") return "cron";
    return t("sched.form.at");
  };

  /** 概览统计：总数 / 启用中 / 今日待发 / 需关注（失败或生成出错）。 */
  const overview = (() => {
    const items = scheduleModal.items;
    const enabled = items.filter((e: any) => e.enabled !== false).length;
    const attention = items.filter((e: any) => e.lastError && String(e.genStatus ?? "") !== "pending").length;
    const now = new Date();
    const dayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const dayEnd = dayStart + 86400000;
    const today = items.filter((e: any) => {
      if (e.enabled === false || !e.nextRunAt) return false;
      const ts = new Date(String(e.nextRunAt)).getTime();
      return Number.isFinite(ts) && ts >= dayStart && ts < dayEnd;
    }).length;
    return { total: items.length, enabled, today, attention };
  })();

  /** 搜索过滤：任务内容 / 命令 / 群名 / openid 命中（小写包含）。 */
  const searchHit = (e: Record<string, any>, q: string): boolean => {
    if (!q) return true;
    const body = String(e.mode === "tool" ? (e.command ?? e.content ?? "") : (e.content ?? "")).toLowerCase();
    const scope = e.scope === "group" ? "group" : "c2c";
    const label = chatLabel(String(e.openid ?? ""), scope).toLowerCase();
    return body.includes(q) || label.includes(q) || String(e.openid ?? "").toLowerCase().includes(q);
  };
  const query = schedQuery.trim().toLowerCase();
  const visibleItems = scheduleModal.items.filter((e: any) => searchHit(e, query));

  /**
   * 按会话分组：每个 (scope, openid) 一组，标题用真实群名 / 单聊昵称。
   * 之前只按 scope 分两大类，导致同类中所有群的任务平铺混在一起。
   */
  type SchedChatGroup = { key: string; scope: "group" | "c2c"; openid: string; title: string; rows: Array<Record<string, any>> };
  const groupedByChat = React.useMemo<SchedChatGroup[]>(() => {
    const map = new Map<string, SchedChatGroup>();
    for (const e of visibleItems) {
      const scope: "group" | "c2c" = e.scope === "c2c" ? "c2c" : "group";
      const openid = String(e.openid ?? "");
      const key = `${scope}:${openid}`;
      let g = map.get(key);
      if (!g) {
        g = { key, scope, openid, title: chatLabel(openid, scope), rows: [] };
        map.set(key, g);
      }
      g.rows.push(e);
    }
    // 排序固定：群聊在前、单聊在后；群聊之间按「机器人入群时间」升序（越早越靠上）。
    // 入群时间是固定值，不随任务数 / 下次运行时间变化，因此分组位置稳定不跳变。
    // 无入群时间（接口失败 / 白名单未开）按 openid 兜底排在有数据的群之后，保证确定性。
    const joinTs = (g: SchedChatGroup): number => {
      const raw = joinTimes[g.openid];
      if (!raw) return Number.MAX_SAFE_INTEGER;
      const t = new Date(raw).getTime();
      return Number.isNaN(t) ? Number.MAX_SAFE_INTEGER : t;
    };
    return [...map.values()].sort((a, b) => {
      if (a.scope !== b.scope) return a.scope === "group" ? -1 : 1;
      const ta = joinTs(a);
      const tb = joinTs(b);
      if (ta !== tb) return ta - tb;
      return a.openid.localeCompare(b.openid);
    });
    // chatLabel 依赖 groupInfoMap / archiveChats，排序依赖 joinTimes，均需重算。
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visibleItems, groupInfoMap, archiveChats.chats, joinTimes, isEnglish()]);

  /** 时间视图：全部任务按 nextRunAt 升序平铺（无下次时间排末尾）。 */
  const timelineItems = React.useMemo(
    () =>
      [...visibleItems].sort((a: any, b: any) => {
        const ta = a.nextRunAt ? new Date(String(a.nextRunAt)).getTime() : Number.MAX_SAFE_INTEGER;
        const tb = b.nextRunAt ? new Date(String(b.nextRunAt)).getTime() : Number.MAX_SAFE_INTEGER;
        return ta - tb;
      }),
    [visibleItems],
  );

  /** 时区下拉：本机时区置顶 + 常用时区。
   *  只提供候选项，不提供手动输入（手输 IANA 名称极易写错且无法校验）。 */
  const tzSelect = (current: string) => {
    const local = localTimeZone();
    const options: Array<{ value: string; label: string }> = [];
    const list = tzOptions();
    if (!list.some((o) => o.value === local)) {
      options.push({ value: local, label: fmt("sched.form.localTz", local) });
    }
    options.push(...list);
    // 历史数据可能保存了不在候选项里的时区：保留为一个只读选项，避免静默改写既有配置。
    if (!options.some((o) => o.value === current)) {
      options.push({ value: String(current), label: String(current) });
    }
    return h(
      "div",
      { className: "qbot-schedTz" },
      h(
        "select",
        {
          className: "qbot-settingSelect",
          value: String(current),
          onChange: (ev: any) => setEditField("tz", String(ev.target.value)),
          "aria-label": t("sched.form.timezone"),
        },
        ...options.map((o) => h("option", { key: o.value, value: o.value }, o.label)),
      ),
    );
  };

  /** 周几过滤器：按钮 + 快捷组 + 当前结果提示（点击有明确选中态）。 */
  const weekdayPicker = (current: number[]) => {
    const list: number[] = Array.isArray(current) ? current : [];
    return h(
      "div",
      { className: "qbot-weekdayPicker" },
      h(
        "div",
        { className: "qbot-weekdayRow", role: "group", "aria-label": t("sched.form.weekdayFilterShort") },
        WEEKDAYS.map((w) =>
          h(
            "button",
            {
              key: w.v,
              type: "button",
              className: `qbot-weekdayBtn${list.includes(w.v) ? " is-on" : ""}`,
              "aria-pressed": list.includes(w.v),
              onClick: () => toggleWeekday(w.v),
            },
            wdLabel(w.v),
          ),
        ),
      ),
      h(
        "div",
        { className: "qbot-weekdayQuick" },
        h("button", { type: "button", className: "qbot-miniBtn", onClick: () => setWeekdays([]) }, t("sched.form.dailyShort")),
        h("button", { type: "button", className: "qbot-miniBtn", onClick: () => setWeekdays([1, 2, 3, 4, 5]) }, t("sched.form.weekdays")),
        h("button", { type: "button", className: "qbot-miniBtn", onClick: () => setWeekdays([0, 6]) }, t("sched.form.weekend")),
        h("span", { className: "qbot-weekdayHint" }, fmt("sched.current", weekdayText(list))),
      ),
    );
  };

  /** 时区行：紧跟着时间字段出现——它决定「几点算几点」，不该藏在高级里。 */
  const tzRow = (e: Record<string, any>) =>
    editRow(t("sched.form.timezone"), t("sched.form.tzDailyHint"), tzSelect(String(e.tz || DEFAULT_TZ)));

  /** 按定时类型渲染对应的时间字段。 */
  const timeField = (e: Record<string, any>) => {
    if (e.type === "daily") {
      return h(
        "div",
        { className: "qbot-schedFieldRow" },
        editRow(
          t("sched.form.dailyTime"),
          t("sched.form.timeHint"),
          h("input", {
            type: "time",
            className: "qbot-input qbot-mono",
            value: String(e.time ?? ""),
            onChange: (ev: any) => setEditField("time", ev.target.value),
            "aria-label": t("sched.form.dailyTime"),
          }),
        ),
        // 时区紧跟着时间出现：它才是「几点算几点」的依据，别藏在高级里
        tzRow(e),
      );
    }
    if (e.type === "interval") {
      return h(
        "div",
        { className: "qbot-schedFieldRow" },
        editRow(
          t("sched.form.intervalMinutes"),
          t("sched.form.intervalHint"),
          h(
            "div",
            { className: "qbot-schedNumber" },
            h("input", {
              type: "number",
              className: "qbot-input qbot-mono",
              min: 5,
              step: 1,
              value: String(e.minutes ?? 30),
              onChange: (ev: any) => setEditField("minutes", Number(ev.target.value)),
              "aria-label": t("sched.form.intervalMinutes"),
            }),
            h("span", { className: "qbot-schedUnit" }, t("sched.form.minutesUnit")),
          ),
        ),
        h(
          "div",
          { className: "qbot-schedPresets" },
          h("span", { className: "qbot-schedPresetLabel" }, t("sched.form.quick")),
          intervalPresets().map((p) =>
            h(
              "button",
              {
                key: p.v,
                type: "button",
                className: `qbot-miniBtn${Number(e.minutes) === p.v ? " is-on" : ""}`,
                onClick: () => setEditField("minutes", p.v),
              },
              p.label,
            ),
          ),
        ),
      );
    }
    if (e.type === "cron") {
      return h(
        "div",
        { className: "qbot-schedFieldRow" },
        editRow(
          t("sched.form.cron"),
          t("sched.form.cronHint"),
          h(CronInput, {
            value: String(e.cron ?? ""),
            placeholder: "0 9 * * 1-5",
            onChange: (v: string) => setEditField("cron", v),
            ariaLabel: t("sched.form.cron"),
          }),
        ),
        tzRow(e),
      );
    }
    return h(
      "div",
      { className: "qbot-schedFieldRow" },
      editRow(
        t("sched.form.atTime"),
        t("sched.form.atHint"),
        h("input", {
          type: "datetime-local",
          className: "qbot-input qbot-mono",
          value: String(e.atLocal ?? ""),
          onChange: (ev: any) => setEditField("atLocal", ev.target.value),
          "aria-label": t("sched.form.atTime"),
        }),
      ),
      tzRow(e),
    );
  };


  /** 任务契约（ai / tool 通用）：目标 + 通知条件 + 发送前自校验。 */
  const contractFields = (e: Record<string, any>) => [
    editRow(
      t("sched.form.goal"),
      t("sched.form.goalHint"),
      TextInput({
        className: "qbot-input",
        value: String(e.goal ?? ""),
        placeholder: t("sched.form.goalPlaceholder"),
        onChange: (ev: any) => setEditField("goal", ev.target.value),
        "aria-label": t("sched.form.goalShort"),
      }),
    ),
    editRow(
      t("sched.form.notifyWhen"),
      t("sched.form.notifyWhenHint"),
      TextArea({
        rows: 2,
        value: String(e.notifyWhen ?? ""),
        placeholder: t("sched.form.notifyWhenPlaceholder"),
        onChange: (ev: any) => setEditField("notifyWhen", ev.target.value),
        "aria-label": t("sched.form.notifyWhenShort"),
      }),
    ),
    editRow(
      t("sched.form.selfCheck"),
      t("sched.form.selfCheckHint"),
      h(
        "label",
        { className: "qbot-checkRow" },
        h("input", {
          type: "checkbox",
          className: "qbot-checkbox",
          checked: e.verify === true,
          onChange: (ev: any) => setEditField("verify", ev.target.checked),
          "aria-label": t("sched.form.selfCheck"),
        }),
        h("span", { className: "qbot-checkText" },
          e.verify === true ? t("sched.form.checkOn") : t("sched.form.checkOff")),
      ),
    ),
  ];

  /** 执行内容区：text/ai 为文本，tool 为命令（手写 / AI 生成脚本）+ 结果处理。 */
  const actionField = (e: Record<string, any>) => {
    if (e.mode === "tool") {
      const aiMode = String(e._cmdMode ?? "manual") === "ai";
      return h(
        "div",
        { className: "qbot-schedFieldCol" },
        editRow(
          t("sched.commandSource"),
          t("sched.commandSourceHint"),
          h(
            "div",
            { className: "qbot-schedSeg", role: "group", "aria-label": t("sched.commandSource") },
            h(
              "button",
              {
                type: "button",
                className: `qbot-segBtn${!aiMode ? " is-on" : ""}`,
                "aria-pressed": !aiMode,
                onClick: () => setEditField("_cmdMode", "manual"),
              },
              t("sched.commandManual"),
            ),
            h(
              "button",
              {
                type: "button",
                className: `qbot-segBtn${aiMode ? " is-on" : ""}`,
                "aria-pressed": aiMode,
                onClick: () => setEditField("_cmdMode", "ai"),
              },
              t("sched.commandAiScript"),
            ),
          ),
        ),
        aiMode
          ? [
              editRow(
                t("sched.aiScriptPrompt"),
                t("sched.aiScriptPromptHint"),
                TextArea({
                  rows: 3,
                  value: String(e.genPrompt ?? ""),
                  placeholder: t("sched.aiScriptPlaceholder"),
                  onChange: (ev: any) => setEditField("genPrompt", ev.target.value),
                  "aria-label": t("sched.aiScriptPrompt"),
                }),
              ),
              e.id && String(e.genStatus ?? "") === "pending"
                ? h("div", { className: "qbot-schedGen is-pending" },
                    h("div", { className: "qbot-schedGenBar", role: "progressbar", "aria-label": t("sched.scriptGeneratingHint") }, h("span")),
                    h("span", null, t("sched.scriptGeneratingHint")))
                : null,
              e.id && String(e.genStatus ?? "") === "done"
                ? h("div", { className: "qbot-schedGen is-done" }, fmt("notice.scriptGenerated", String(e.command ?? "")))
                : null,
              e.id && String(e.genStatus ?? "") === "error"
                ? h("div", { className: "qbot-schedGen is-error" }, fmt("notice.lastGenFailedRetry", String(e.genError ?? t("common.unknownError"))))
                : null,
            ]
          : [
              editRow(
                t("sched.form.command"),
                t("sched.form.commandHint"),
                h(
                  "div",
                  { className: "qbot-schedCmd" },
                  TextArea({
                    rows: 3,
                    className: "qbot-textarea qbot-mono",
                    value: String(e.command ?? ""),
                    placeholder: "python C:/scripts/report.py",
                    onChange: (ev: any) => setEditField("command", ev.target.value),
                    "aria-label": t("sched.form.command"),
                  }),
                  h(
                    "div",
                    { className: "qbot-schedPresets" },
                    h("span", { className: "qbot-schedPresetLabel" }, t("sched.form.templates")),
                    cmdTemplates().map((tpl) =>
                      h("button", { key: tpl.label, type: "button", className: "qbot-miniBtn", onClick: () => setEditField("command", tpl.cmd) }, tpl.label),
                    ),
                  ),
                ),
              ),
            ],
        // 命令模式下的细项（目录 / 超时 / 环境变量 / 结果处理 / 门控 / 任务契约）全部收进「高级选项」
        advancedBlock([
          editRow(
            t("sched.form.cwd"),
            t("sched.form.cwdHint"),
            TextInput({
              className: "qbot-input qbot-mono",
              value: String(e.cwd ?? ""),
              placeholder: t("sched.form.cwdPlaceholder"),
              onChange: (ev: any) => setEditField("cwd", ev.target.value),
              "aria-label": t("sched.form.cwdShort"),
            }),
          ),
          editRow(
            t("sched.form.timeout"),
            t("sched.form.timeoutHint"),
            TextInput({
              className: "qbot-input",
              type: "number",
              min: 1,
              max: 600,
              value: String(e.timeoutSec ?? 120),
              placeholder: "120",
              onChange: (ev: any) => setEditField("timeoutSec", ev.target.value),
              "aria-label": t("sched.form.timeout"),
            }),
          ),
          editRow(
            t("sched.form.env"),
            t("sched.form.envHint"),
            TextArea({
              rows: 2,
              className: "qbot-textarea qbot-mono",
              value: String(e.envText ?? ""),
              placeholder: "API_KEY=xxxx\nREPORT_DIR=D:/reports",
              onChange: (ev: any) => setEditField("envText", ev.target.value),
              "aria-label": t("sched.form.envShort"),
            }),
          ),
          editRow(
            t("sched.form.resultMode"),
            t("sched.form.resultModeHint"),
            h(
              "select",
              {
                className: "qbot-settingSelect",
                value: e.resultMode === "ai" ? "ai" : "raw",
                onChange: (ev: any) => setEditField("resultMode", ev.target.value),
                "aria-label": t("sched.form.resultMode"),
              },
              h("option", { value: "raw" }, t("sched.form.resultRaw")),
              h("option", { value: "ai" }, t("sched.form.resultAi")),
            ),
          ),
          e.resultMode === "ai"
            ? editRow(
                t("sched.form.dataInstruction"),
                t("sched.form.dataInstructionHint"),
                TextArea({
                  rows: 3,
                  value: String(e.parsePrompt ?? ""),
                  placeholder: t("sched.form.dataInstructionPlaceholder"),
                  onChange: (ev: any) => setEditField("parsePrompt", ev.target.value),
                  "aria-label": t("sched.form.dataInstructionShort"),
                }),
              )
            : null,
          editRow(
            t("sched.form.gate"),
            t("sched.form.gateHint"),
            h(
              "select",
              {
                className: "qbot-settingSelect",
                value: e.gate === "nonempty" ? "nonempty" : e.gate === "changed" ? "changed" : "always",
                onChange: (ev: any) => setEditField("gate", ev.target.value),
                "aria-label": t("sched.form.gate"),
              },
              h("option", { value: "always" }, t("sched.form.gateAlways")),
              h("option", { value: "nonempty" }, t("sched.form.gateNonempty")),
              h("option", { value: "changed" }, t("sched.form.gateChanged")),
            ),
          ),
          ...contractFields(e),
        ], t("sched.form.advancedMore")),
      );
    }
    const contentRow = editRow(
      t("sched.form.content"),
      e.mode === "ai"
        ? t("sched.form.aiTaskContentHint")
        : t("sched.form.textContentHint"),
      TextArea({
        rows: 3,
        value: String(e.content ?? ""),
        placeholder: e.mode === "ai" ? t("sched.form.aiTaskPlaceholder") : t("sched.form.legacyPlaceholder2"),
        onChange: (ev: any) => setEditField("content", ev.target.value),
        "aria-label": t("sched.content"),
      }),
    );
    // 群聊的 text / ai / tool 三种执行方式都支持 @全体成员：标记在最终投递时注入，
    // 不写进 prompt 或命令输出，因此对 AI 任务与脚本任务同样有效。
    const atEveryoneRow = e.scope !== "group" ? null : editRow(
      t("sched.form.atEveryone"),
      t("sched.form.atEveryoneHint"),
      h(
        "div",
        { className: "qbot-checkRow" },
        h("input", {
          type: "checkbox",
          className: "qbot-checkbox",
          checked: e.atEveryone === true,
          onChange: (ev: any) => setEditField("atEveryone", ev.target.checked),
          "aria-label": t("sched.form.atEveryone"),
        }),
        h(
          "span",
          { className: "qbot-checkText" },
          e.atEveryone === true ? t("sched.form.atEveryoneOn") : t("sched.form.atEveryoneOff"),
        ),
      ),
    );
    if (e.mode === "text") {
      return h("div", { className: "qbot-schedFieldCol" }, contentRow, atEveryoneRow);
    }
    return h(
      "div",
      { className: "qbot-schedFieldCol" },
      contentRow,
      atEveryoneRow,
      advancedBlock(contractFields(e), t("sched.form.advancedMore")),
    );
  };

  // ── 「查看」详情：把执行链路渲染成纵向流程图 ─────────────────────────────
  const flowNode = (kind: string, title: string, detail?: string) =>
    h(
      "div",
      { className: `qbot-flowNode qbot-flowNode--${kind}` },
      h("div", { className: "qbot-flowTitle" }, title),
      detail ? h("div", { className: "qbot-flowDetail" }, detail) : null,
    );

  const flowDecision = (question: string, answer: string, answerClass?: string, note?: string) =>
    h(
      "div",
      { className: "qbot-flowDecision" },
      h("span", { className: "qbot-flowQ", "aria-hidden": "true" }, "?"),
      h(
        "div",
        { className: "qbot-flowDecisionBody" },
        h("div", { className: "qbot-flowDecisionQ" }, question),
        h("span", { className: `qbot-flowAnswer${answerClass ? ` ${answerClass}` : ""}` }, answer),
        note ? h("div", { className: "qbot-flowDetail" }, note) : null,
      ),
    );

  const flowConn = () => h("div", { className: "qbot-flowConn", "aria-hidden": "true" });

  /** 依据任务配置拼出「触发 → 门控 → 执行 → 结果 → 推送」的执行逻辑流程图。 */
  const buildFlow = (e: Record<string, any>) => {
    const enabled = e.enabled !== false;
    const nodes: Array<React.ReactNode> = [];
    const join = () => { if (nodes.length) nodes.push(flowConn()); };

    let typeDesc = summarizeType(e);
    if ((e.type === "daily" || e.type === "interval") && Array.isArray(e.weekdays) && e.weekdays.length) {
      typeDesc += ` · ${weekdayText(e.weekdays)}`;
    }
    nodes.push(flowNode("trigger", t("sched.flow.trigger"), typeDesc));

    join();
    nodes.push(flowDecision(t("sched.flow.enabled"), enabled ? t("sched.flow.yes") : t("sched.flow.no"), enabled ? "" : "is-no", enabled ? undefined : t("sched.flow.skip")));
    if (!enabled) {
      join();
      nodes.push(flowNode("deliver", t("sched.flow.end"), t("sched.flow.disabled")));
      return nodes;
    }

    join();
    nodes.push(flowNode("recipient", t("sched.flow.recipient"), `${e.scope === "group" ? t("sched.form.scopeGroup") : t("sched.form.scopeDm")} · ${chatLabel(String(e.openid ?? ""), e.scope)}`));

    join();
    const content = String(e.content ?? e.goal ?? "").trim();
    const actionText = e.mode === "tool"
      ? `${t("sched.flow.modeTool")}${e.genPrompt ? `（${t("sched.commandAiScript")}）` : ""}：${String(e.command || e.genPrompt || "").trim() || "—"}`
      : e.mode === "ai"
        ? `${t("sched.flow.modeAi")}：${content || "—"}`
        : `${t("sched.flow.modeText")}：${content || "—"}`;
    nodes.push(flowNode("action", t("sched.flow.action"), actionText));

    if (e.mode === "tool") {
      join();
      nodes.push(flowDecision(t("sched.flow.resultMode"), e.resultMode === "ai" ? t("sched.flow.resultAi") : t("sched.flow.resultRaw"), e.resultMode === "ai" ? "is-warn" : ""));
      join();
      const gate = e.gate === "nonempty" ? t("sched.flow.gateNonempty") : e.gate === "changed" ? t("sched.flow.gateChanged") : t("sched.flow.gateAlways");
      nodes.push(flowDecision(t("sched.flow.gate"), gate, e.gate === "always" ? "" : "is-warn"));
    }
    if ((e.mode === "ai" || e.mode === "tool") && String(e.notifyWhen ?? "").trim()) {
      join();
      nodes.push(flowDecision(t("sched.flow.notify"), String(e.notifyWhen).trim(), "is-warn"));
    }
    if (e.verify === true) {
      join();
      nodes.push(flowDecision(t("sched.flow.verify"), t("sched.flow.yes"), ""));
    }

    join();
    nodes.push(flowNode("deliver", t("sched.flow.deliver"), e.nextRunAt ? fmt("sched.flow.nextRun", formatTime(String(e.nextRunAt))) : t("sched.noNextRun")));
    return nodes;
  };

  const detailView = (e: Record<string, any>) =>
    h(
      "div",
      { className: "qbot-schedDetail" },
      h(
        "div",
        { className: "qbot-schedDetailHead" },
        h("button", { className: "qbot-btn", type: "button", onClick: () => setScheduleViewing(null) }, t("sched.back")),
        h("div", null, h("h3", null, t("sched.detailTitle")), h("p", null, t("sched.detailSubtitle"))),
      ),
      h("div", { className: "qbot-schedDetailBody" }, h("div", { className: "qbot-flow" }, ...buildFlow(e))),
    );

  // 用 flex 增长撑满父容器，而非 height:100% 百分比。百分比在 flex 嵌套里依赖父级“确定高度”
  // 才能解析，内嵌视图（文件工作台 el）下父级高度由 flex 撑出、非显式定高，百分比经常解析失败
  // 导致本根塌成内容高度、整条链失限、editForm 的 overflow-y:auto 永不触发、底部被裁且无滚动条。
  // flex:1 1 auto 不依赖百分比解析，只要 el 有确定高度就一定生效；弹窗里父级 .qbot-modal 是 flex 列，等价。
  // 右栏面板形态反过来：不要 flex 增长（否则会被外层的定高滚动容器压扁、内部的滚动区抢滚轮），
  // 按内容自然高度铺开，由外层 .qbot-mainBody 统一滚动。
  const ROOT: CSSProperties = paneMode
    ? { display: "flex", flexDirection: "column", minHeight: 0, boxSizing: "border-box" }
    : { display: "flex", flexDirection: "column", flex: "1 1 auto", minHeight: 0, boxSizing: "border-box" };
  // 「新建任务」不再单占一行（原来那行只有右上角一个按钮，白白吃掉 50 多像素），
  // 改成挂在第一组标题右侧；空列表时落在空状态里，两种情况都只出现一次。
  const addTaskBtn = h(
    "button",
    {
      type: "button",
      className: "qbot-btn qbot-btnPrimary qbot-schedAdd",
      onClick: openScheduleCreate,
      "aria-label": t("sched.newTask"),
    },
    t("sched.addNew"),
  );
  // 高级选项：时区（interval 用不上）、星期过滤——折叠起来，主表单只留三件事。
  const advancedRows: any[] = [];
  if (ed) {
    if (ed.type === "daily" || ed.type === "interval") {
      advancedRows.push(editRow(t("sched.form.weekdayFilter"), t("sched.form.weekdayHint"), weekdayPicker(ed.weekdays)));
    }
  }

  /** 单张任务卡：左列触发时刻 + 中部内容/元信息 + 右侧操作区（含跨群复制）。 */
  /** 任务内容文本（列表卡片与内容弹窗共用同一套取值逻辑）。 */
  const taskContentText = (e: Record<string, any>): string =>
    e.mode === "tool" && e.genStatus === "pending"
      ? fmt("sched.aiGenerating", String(e.genPrompt ?? ""))
      : e.mode === "tool"
        ? String(e.command ?? e.content ?? "")
        : String(e.content ?? "");

  const renderTaskRow = (e: Record<string, any>) => {
    const failed = Boolean(e.lastError && String(e.genStatus ?? "") !== "pending");
    const contentText = taskContentText(e);
    const contentKey = String(e.id);
    // 超过 4 行（按换行估算）才显示展开按钮，短内容不出现多余交互。
    const contentLong = contentText.split("\n").length > 4 || contentText.length > 220;
    return h(
      "div",
      { key: contentKey, className: `qbot-schedCard${e.enabled === false ? " is-disabled" : ""}${failed ? " is-failed" : ""}` },
      // 顶部：触发时刻 + 类型徽标 + 状态徽标
      h(
        "div",
        { className: "qbot-schedCardHead" },
        h(
          "div",
          { className: "qbot-schedWhen" },
          h("span", { className: "qbot-schedWhenBig", "data-type": String(e.type), title: summarizeType(e) }, triggerBig(e)),
          h("span", { className: "qbot-schedWhenKind", "data-type": String(e.type) }, triggerKind(e)),
        ),
        h(
          "div",
          { className: "qbot-schedTop" },
          e.enabled === false ? h("span", { className: "qbot-chip qbot-chipOff" }, t("sched.disabled")) : null,
          failed ? h("span", { className: "qbot-chip qbot-chipError" }, t("common.runFailed")) : null,
          e.genStatus === "pending" ? h("span", { className: "qbot-chip is-active" }, t("sched.scriptGenerating")) : null,
        ),
      ),
      // 中部：内容 + 元信息
      h(
        "div",
        { className: "qbot-schedCardMain" },
        h(
          "div",
          { className: `qbot-schedContent${contentLong ? " is-clamped" : ""}`, title: contentLong ? t("sched.contentToggle") : undefined },
          contentText,
        ),
        contentLong
          ? h(
              "button",
              {
                className: "qbot-schedContentToggle",
                type: "button",
                onClick: () => setViewingContent(e),
              },
              t("sched.expandContent"),
            )
          : null,
        h(
          "div",
          { className: "qbot-schedMeta" },
          // 群聊/单聊归属：按群分组视图里标题已显示群名，这里仍保留便于时间视图辨认。
          h("span", { className: "qbot-schedMetaChat" }, `${t(e.scope === "group" ? "sched.form.scopeGroup" : "idpick.user")} ${chatLabel(String(e.openid ?? ""), e.scope)}`),
          h("span", { className: "qbot-schedMetaSource" }, e.createdBy === "settings" ? t("sched.sourceSettings") : e.createdBy === "ai" ? t("sched.sourceAi") : t("sched.sourceCommand")),
          h(
            "span",
            null,
            e.enabled === false
              ? t("sched.disabledNoRun")
              : e.genStatus === "pending"
                ? t("sched.scriptReadyHint")
                : fmt("sched.next", e.nextRunAt ? formatTime(e.nextRunAt) : t("sched.noNextRun")),
          ),
          e.genStatus === "pending"
            ? h("div", { className: "qbot-schedGenNotice" },
                h("div", { className: "qbot-schedGenBar", role: "progressbar", "aria-label": t("sched.scriptReadyHint") }, h("span")),
                h("span", null, t("sched.scriptGeneratingHint")))
            : null,
          failed
            ? h(
                "div",
                {
                  className: `qbot-schedError${expandedErrors[String(e.id)] ? " is-expanded" : ""}`,
                  title: String(e.lastError),
                  role: "button",
                  tabIndex: 0,
                  "aria-expanded": expandedErrors[String(e.id)] === true,
                  onClick: () => setExpandedErrors((prev) => ({ ...prev, [String(e.id)]: !prev[String(e.id)] })),
                  onKeyDown: (ev: any) => {
                    if (ev.key === "Enter" || ev.key === " ") {
                      ev.preventDefault();
                      setExpandedErrors((prev) => ({ ...prev, [String(e.id)]: !prev[String(e.id)] }));
                    }
                  },
                },
                String(e.lastError),
              )
            : null,
          e.lastSkipAt
            ? h("span", null, t("sched.lastSkippedPrefix"), formatTime(e.lastSkipAt), "）：", String(e.lastSkipReason ?? t("sched.nothingToSend")))
            : null,
        ),
      ),
      // 右侧操作区：查看/编辑外露，其余进三点菜单（测试、复制、禁用、删除）。
      h(
        "div",
        { className: "qbot-schedOps" },
        h("button", { className: "qbot-btn qbot-schedView", type: "button", onClick: () => setScheduleViewing(e) }, t("sched.view")),
        h("button", { className: "qbot-btn qbot-schedEdit", type: "button", onClick: () => openScheduleEdit(e) }, t("common.edit")),
        h(
          "button",
          {
            className: `qbot-schedMoreBtn${opsMenu?.id === String(e.id) ? " is-on" : ""}`,
            type: "button",
            "aria-label": t("sched.moreActions"),
            "aria-haspopup": "menu",
            "aria-expanded": opsMenu?.id === String(e.id),
            title: t("sched.moreActions"),
            onClick: (ev: any) => {
              if (opsMenu?.id === String(e.id)) { setOpsMenu(null); return; }
              const r = (ev.currentTarget as HTMLElement).getBoundingClientRect();
              const MENU_H = 168;
              const spaceBelow = window.innerHeight - r.bottom;
              const placement = spaceBelow < MENU_H && r.top > spaceBelow ? "top" : "bottom";
              setOpsMenu({ id: String(e.id), left: r.right, top: placement === "bottom" ? r.bottom + 4 : r.top - 4, placement });
            },
          },
          h("span", { "aria-hidden": "true" }, "⋮"),
        ),
      ),
    );
  };

  /** 概览统计条：四个数字卡片，一眼掌握任务规模与健康度。 */
  const renderOverview = () =>
    h(
      "div",
      { className: "qbot-schedOverview" },
      ...([
        { key: "total", label: t("sched.overviewTotal"), value: overview.total, tone: "" },
        { key: "enabled", label: t("sched.overviewEnabled"), value: overview.enabled, tone: "is-ok" },
        { key: "today", label: t("sched.overviewToday"), value: overview.today, tone: "is-info" },
        { key: "attention", label: t("sched.overviewAttention"), value: overview.attention, tone: overview.attention > 0 ? "is-warn" : "" },
      ] as const).map((s) =>
        h("div", { key: s.key, className: `qbot-schedStat${s.tone ? ` ${s.tone}` : ""}` },
          h("span", { className: "qbot-schedStatLabel" }, s.label),
          h("span", { className: "qbot-schedStatValue" }, String(s.value)),
        ),
      ),
    );

  /** 搜索框 + 视图切换（按群分组 / 按时间）。 */
  const renderToolbar = () =>
    h(
      "div",
      { className: "qbot-schedFilterBar" },
      h("input", {
        className: "qbot-schedSearch",
        type: "search",
        value: schedQuery,
        placeholder: t("sched.searchTasks"),
        "aria-label": t("sched.searchTasks"),
        onChange: (ev: any) => setSchedQuery(String(ev.target.value ?? "")),
      }),
      h(
        "div",
        { className: "qbot-schedViewSeg", role: "group", "aria-label": t("sched.viewGrouped") },
        h("button", {
          type: "button",
          className: `qbot-segBtn${schedView === "group" ? " is-on" : ""}`,
          "aria-pressed": schedView === "group",
          onClick: () => setSchedView("group"),
        }, t("sched.viewGrouped")),
        h("button", {
          type: "button",
          className: `qbot-segBtn${schedView === "time" ? " is-on" : ""}`,
          "aria-pressed": schedView === "time",
          onClick: () => setSchedView("time"),
        }, t("sched.viewTimeline")),
      ),
    );

  /** 跨群复制弹窗：源任务预览 + 目标群多选（搜索 / 全选 / 清空）。 */
  const copyDialogCandidates = React.useMemo(() => {
    const q = copyQuery.trim().toLowerCase();
    const srcScope = copySource?.scope === "c2c" ? "c2c" : "group";
    // 候选 = 归档会话 ∪ 已有定时任务的会话（去重）。归档为空时也能从已有任务里挑群复制。
    const byOpenid = new Map<string, ChatOption>();
    archiveChats.chats.forEach((c: ChatOption) => {
      if (c.scope === srcScope) byOpenid.set(c.openid, c);
    });
    scheduleModal.items.forEach((it: any) => {
      const scope = it.scope === "c2c" ? "c2c" : "group";
      const openid = String(it.openid ?? "");
      if (scope !== srcScope || !openid || byOpenid.has(openid)) return;
      byOpenid.set(openid, { scope, openid, name: "", lastSenderName: "", lastTs: "", count: 0 });
    });
    return Array.from(byOpenid.values()).filter((c: ChatOption) => {
      if (!q) return true;
      const name = c.scope === "group" ? groupName(c.openid) : c.name;
      return c.openid.toLowerCase().includes(q) || (name || "").toLowerCase().includes(q);
    });
  }, [copyQuery, copySource, archiveChats.chats, groupInfoMap, scheduleModal.items]);

  /** 任务内容全文弹窗：点卡片「展开全文」打开，独立展示完整内容 + 元信息。 */
  const renderContentDialog = () => {
    if (!viewingContent) return null;
    const e = viewingContent;
    return h(
      "div",
      {
        className: "qbot-modalOverlay qbot-schedContentOverlay",
        role: "dialog",
        "aria-modal": "true",
        "aria-label": t("sched.contentDetailTitle"),
        onMouseDown: (ev: any) => { if (ev.target === ev.currentTarget) setViewingContent(null); },
      },
      h(
        "div",
        { className: "qbot-modal qbot-schedContentDialog" },
        h(
          "div",
          { className: "qbot-modalHead" },
          h("div", null,
            h("strong", null, t("sched.contentDetailTitle")),
            h("p", null, t("sched.contentDetailSubtitle")),
          ),
          h("button", { className: "qbot-modalClose", type: "button", "aria-label": t("common.close"), onClick: () => setViewingContent(null) }, "×"),
        ),
        h(
          "div",
          { className: "qbot-modalBody qbot-schedContentDialogBody" },
          h("div", { className: "qbot-schedContentFull" }, taskContentText(e)),
        ),
        h(
          "div",
          { className: "qbot-modalFoot" },
          h("span", { className: "qbot-hint" }, `${t(e.scope === "group" ? "sched.form.scopeGroup" : "idpick.user")} ${chatLabel(String(e.openid ?? ""), e.scope)}`),
          h(
            "div",
            { className: "qbot-viewActions" },
            h("button", { className: "qbot-btn qbot-btnPrimary", type: "button", onClick: () => setViewingContent(null) }, t("common.close")),
          ),
        ),
      ),
    );
  };

  /** 卡片三点「更多操作」菜单：挂到 body 的 fixed 弹层，避免被卡片 overflow 裁切。 */
  const renderOpsMenu = () => {
    if (!opsMenu) return null;
    const entry = scheduleModal.items.find((it: any) => String(it.id) === opsMenu.id);
    if (!entry) return null;
    const close = () => setOpsMenu(null);
    const style: CSSProperties = {
      left: opsMenu.left,
      top: opsMenu.top,
      ...(opsMenu.placement === "bottom" ? {} : { transform: "translateY(-100%)" }),
    };
    const item = (key: string, label: string, onClick: () => void, tone = "") =>
      h("button", {
        key, type: "button", role: "menuitem",
        className: `qbot-schedOpsItem${tone ? ` is-${tone}` : ""}`,
        onClick: () => { close(); onClick(); },
      }, label);
    return createPortal(
      h(
        "div",
        {
          ref: opsMenuRef,
          className: `qbot-schedOpsMenu is-${opsMenu.placement}`,
          role: "menu",
          style,
          onMouseDown: (ev: any) => ev.preventDefault(),
        },
        item("test", scheduleTesting === String(entry.id) ? t("common.testing") : t("common.test"),
          () => void runOnceSchedule(String(entry.id))),
        item("copy", t("sched.copyTask"), () => openCopyDialog(entry)),
        item("toggle", scheduleToggling === String(entry.id)
          ? (entry.enabled === false ? t("sched.enabling") : t("sched.disabling"))
          : (entry.enabled === false ? t("conn.enable") : t("sched.disable")),
          () => void toggleSchedule(String(entry.id), entry.enabled !== false)),
        h("div", { className: "qbot-schedOpsSep", role: "separator" }),
        item("delete", scheduleRemoving === String(entry.id) ? t("sched.removing") : t("common.delete"),
          () => void removeSchedule(String(entry.id)), "danger"),
      ),
      document.body,
    );
  };

  const renderCopyDialog = () => {
    if (!copySource) return null;
    const srcOpenid = String(copySource.openid ?? "");
    const srcScope = copySource.scope === "c2c" ? "c2c" : "group";
    const allSelectable = copyDialogCandidates.filter((c: ChatOption) => c.openid !== srcOpenid).map((c: ChatOption) => c.openid);
    return h(
      "div",
      { className: "qbot-modalOverlay qbot-schedCopyOverlay", role: "dialog", "aria-modal": "true", "aria-label": t("sched.copyTitle"), onMouseDown: (ev: any) => { if (ev.target === ev.currentTarget) closeCopyDialog(); } },
      h(
        "div",
        { className: "qbot-modal qbot-schedCopyDialog" },
        h(
          "div",
          { className: "qbot-modalHead" },
          h("div", null,
            h("strong", null, t("sched.copyTitle")),
            h("div", { className: "qbot-hint" }, t("sched.copySubtitle")),
          ),
          h("button", { className: "qbot-btn", type: "button", "aria-label": t("common.close"), onClick: closeCopyDialog }, "×"),
        ),
        h(
          "div",
          { className: "qbot-modalBody qbot-schedCopyBody" },
          // 源任务预览
          h(
            "div",
            { className: "qbot-schedCopySource" },
            h("div", { className: "qbot-schedCopySectionLabel" }, t("sched.copySource")),
            h(
              "div",
              { className: "qbot-schedCopySourceCard" },
              h("span", { className: "qbot-schedWhenBig" }, triggerBig(copySource)),
              h("div", { className: "qbot-schedCopySourceInfo" },
                h("div", { className: "qbot-schedContent is-clamped" }, String(copySource.mode === "tool" ? (copySource.command ?? copySource.content ?? "") : (copySource.content ?? ""))),
                h("div", { className: "qbot-schedMeta" },
                  h("span", { className: "qbot-chip c-blue" }, triggerKind(copySource)),
                  h("span", { className: "qbot-chip" }, chatLabel(srcOpenid, srcScope)),
                ),
              ),
            ),
            h("div", { className: "qbot-hint qbot-schedCopySummary" }, t("sched.copySummary")),
          ),
          // 目标群选择
          h(
            "div",
            { className: "qbot-schedCopyTargets" },
            h(
              "div",
              { className: "qbot-schedCopyTargetsHead" },
              h("strong", null, t("sched.copySelectTargets")),
              h("div", { className: "qbot-schedCopyTargetActions" },
                h("button", { className: "qbot-btn", type: "button", onClick: () => setCopyTargets([...allSelectable]) }, t("sched.copyAll")),
                h("button", { className: "qbot-btn", type: "button", onClick: () => setCopyTargets([]) }, t("sched.copyNone")),
              ),
            ),
            h("input", {
              className: "qbot-schedSearch",
              type: "search",
              value: copyQuery,
              placeholder: t("sched.copySearch"),
              "aria-label": t("sched.copySearch"),
              onChange: (ev: any) => setCopyQuery(String(ev.target.value ?? "")),
            }),
            copyDialogCandidates.length === 0
              ? h("div", { className: "qbot-modalState" }, t("sched.copyNoGroups"))
              : h(
                  "div",
                  { className: "qbot-schedCopyList qbot-modalListScroll" },
                  ...copyDialogCandidates.map((c: ChatOption) => {
                    const isSource = c.openid === srcOpenid;
                    const checked = copyTargets.includes(c.openid);
                    return h(
                      "button",
                      {
                        key: c.openid,
                        type: "button",
                        className: `qbot-schedCopyRow${checked ? " is-checked" : ""}${isSource ? " is-source" : ""}`,
                        "aria-pressed": checked,
                        disabled: isSource,
                        onClick: () => { if (!isSource) toggleCopyTarget(c.openid); },
                      },
                      h("span", { className: "qbot-schedCopyCheck", "aria-hidden": "true" }, checked ? "✓" : ""),
                      h("span", { className: "qbot-schedGroupAvatar", "data-scope": c.scope, "aria-hidden": "true" }, (c.scope === "group" ? groupName(c.openid) : c.name).slice(0, 1)),
                      h("span", { className: "qbot-schedCopyRowName" }, c.scope === "group" ? groupName(c.openid) : (c.name || c.openid)),
                      isSource ? h("span", { className: "qbot-schedCopyTag" }, t("sched.copySourceTag")) : null,
                    );
                  }),
                ),
          ),
        ),
        h(
          "div",
          { className: "qbot-modalFoot" },
          h("span", { className: "qbot-hint" }, fmt("sched.copySelected", copyTargets.length)),
          h("div", { className: "qbot-viewActions" },
            h("button", { className: "qbot-btn", type: "button", disabled: copying, onClick: closeCopyDialog }, t("common.cancel")),
            h("button", { className: "qbot-btn qbot-btnPrimary", type: "button", disabled: copying || copyTargets.length === 0, onClick: () => void confirmCopy() },
              copying ? t("sched.copying") : t("sched.copyConfirm")),
          ),
        ),
      ),
    );
  };

  return h(
    React.Fragment,
    null,
    h(
    "div",
    {
      className: `qbot-schedRoot${paneMode ? " is-pane" : ""}`,
      style: ROOT,
    },
    ed
        ? [
            // 顶部返回条：编辑/新增表单很长，先从上面留一个「返回」口，不必滚到底找取消。
            h(
              "div",
              { key: "head", className: "qbot-editHead" },
              h("button", { className: "qbot-btn", type: "button", onClick: closeScheduleEdit }, t("sched.back")),
              h("strong", null, ed.id ? t("sched.editTitle") : t("sched.newTask")),
            ),
            h(
              "div",
              { key: "body", className: "qbot-modalBody" },
              h(
                "div",
                { className: "qbot-editForm qbot-schedForm" },
                scheduleModal.editError && !toast
                  ? h("div", { key: "editErr", className: "qbot-schedNotice is-error" }, scheduleModal.editError)
                  : null,
                section(
                  t("sched.form.stepRecipient"),
                  t("sched.form.stepRecipientHint"),
                  h(
                    "div",
                    { className: "qbot-editGrid" },
                    editRow(
                      t("sched.form.scope"),
                      t("sched.form.scopeHint2"),
                      h(
                        "select",
                        {
                          className: "qbot-settingSelect",
                          value: String(ed.scope),
                          onChange: (ev: any) => {
                            // 切换范围后旧 openid 必然与新范围不匹配（群 openid ≠ 用户 openid），
                            // 直接清空并收起下拉，避免带着错误候选提交。
                            setEditField("openid", "");
                            setEditField("scope", ev.target.value);
                            if (ev.target.value !== "group") setEditField("atEveryone", false);
                          },
                          "aria-label": t("sched.form.scope"),
                        },
                        h("option", { value: "group" }, t("sched.form.scopeGroup")),
                        h("option", { value: "c2c" }, t("sched.form.scopeDm")),
                      ),
                    ),
                    editRow(
                      t("sched.form.recipient"),
                      t("sched.form.recipientHintPicker"),
                      h(OpenIdPicker, {
                        chats: archiveChats.chats,
                        rpcCall,
                        appId: detailAppId,
                        scope: ed.scope === "group" ? "group" : "c2c",
                        value: String(ed.openid ?? ""),
                        loading: archiveChats.loading,
                        error: archiveChats.error,
                        onChange: (v: string) => setEditField("openid", v),
                        ariaLabel: t("sched.form.recipient"),
                      }),
                    ),
                  ),
                ),
                section(
                  t("sched.form.stepTrigger"),
                  t("sched.form.stepTriggerHint"),
                  h(
                    "div",
                    { className: "qbot-schedFieldCol" },
                    editRow(
                      t("sched.form.trigger"),
                      t("sched.form.triggerHint"),
                      h(
                        "div",
                        { className: "qbot-schedSeg", role: "group", "aria-label": t("sched.form.trigger") },
                        (
                          [
                            { v: "daily", label: t("sched.form.dailyShort") },
                            { v: "interval", label: t("sched.form.interval") },
                            { v: "cron", label: "cron" },
                            { v: "at", label: t("sched.form.at") },
                          ] as const
                        ).map((t) =>
                          h(
                            "button",
                            {
                              key: t.v,
                              type: "button",
                              className: `qbot-segBtn${ed.type === t.v ? " is-on" : ""}`,
                              "aria-pressed": ed.type === t.v,
                              onClick: () => {
                                setEditField("type", t.v);
                                if (t.v === "interval" && !(Number(ed.minutes) >= 5)) setEditField("minutes", 30);
                                if (t.v === "cron" && !String(ed.cron ?? "").trim()) setEditField("cron", "0 9 * * *");
                              },
                            },
                            t.label,
                          ),
                        ),
                      ),
                    ),
                    timeField(ed),
                    cronPreview
                      ? h(
                          "div",
                          { className: `qbot-schedPreview${cronPreview.ok ? "" : " is-warn"}` },
                          cronPreview.text,
                        )
                      : null,
                    // 时区 / 星期是「第二步」的细节，就折在第二步里，别甩到表单末尾去
                    advancedBlock(advancedRows),
                  ),
                ),
                section(
                  t("sched.form.stepAction"),
                  t("sched.form.stepActionHint"),
                  h(
                    "div",
                    { className: "qbot-schedFieldCol" },
                    editRow(
                      t("sched.form.action"),
                      t("sched.form.actionHint"),
                      h(
                        "select",
                        {
                          className: "qbot-settingSelect",
                          value: String(ed.mode ?? "text"),
                          onChange: (ev: any) => setEditField("mode", ev.target.value),
                          "aria-label": t("sched.form.action"),
                        },
                        h("option", { value: "text" }, t("sched.form.text")),
                        h("option", { value: "ai" }, t("sched.form.aiTask")),
                        h("option", { value: "tool" }, t("sched.form.tool")),
                      ),
                    ),
                    actionField(ed),
                  ),
                ),
              ),
            ),
            h(
              "div",
              { key: "foot", className: "qbot-modalFoot qbot-schedEditFoot" },
              h(
                "span",
                { className: "qbot-hint" },
                ed.appId && ed.appId !== detailAppId
                  ? fmt("sched.ownerBot", `${ed.appId.slice(0, 4)}••••${ed.appId.slice(-4)}`)
                  : t("sched.saveHint"),
              ),
              h(
                "div",
                { className: "qbot-viewActions" },
                h(
                  "button",
                  {
                    className: "qbot-btn",
                    type: "button",
                    disabled: scheduleModal.saving,
                    onClick: closeScheduleEdit,
                  },
                  t("common.cancel"),
                ),
                h(
                  "button",
                  {
                    className: "qbot-btn qbot-btnPrimary",
                    type: "button",
                    disabled: scheduleModal.saving,
                    onClick: () => void saveScheduleEdit(),
                  },
                  scheduleModal.saving ? t("common.saving") : ed.id ? t("sched.saveChanges") : t("common.create"),
                ),
              ),
            ),
          ]
        : scheduleViewing
          ? detailView(scheduleViewing)
          : h(
            "div",
            { className: `qbot-modalList${scheduleModal.loading && scheduleModal.items.length > 0 ? " is-refreshing" : ""}` },
            [
              schedNotice && !toast
                ? h(
                    "div",
                    { key: "notice", className: `qbot-schedNotice is-autoHide${schedNotice.ok ? "" : " is-error"}` },
                    schedNotice.text,
                  )
                : null,
              // 吸顶：列表顶端固定「新建任务」与 notice，仅内层列表滚动。
              h(
                "div",
                { key: "scroll", className: "qbot-modalListScroll" },
                scheduleModal.error
                  ? h(
                      "div",
                      { key: "listErr", className: "qbot-schedNotice is-error" },
                      scheduleModal.error,
                    )
                  : scheduleModal.items.length === 0
                  ? scheduleModal.loading
                    ? h(
                        "div",
                        { key: "loading", className: "qbot-modalState" },
                        h("span", { className: "qbot-spinner", "aria-hidden": "true" }),
                        t("sched.loadingTasks"),
                      )
                    : h(
                        "div",
                        { key: "empty", className: "qbot-modalState" },
                        h("span", null, t("sched.emptyTasks")),
                        addTaskBtn,
                      )
                  : h(
                    "div",
                    { key: "listBody", className: "qbot-schedListBody" },
                    renderOverview(),
                    renderToolbar(),
                    visibleItems.length === 0
                      ? h("div", { className: "qbot-modalState" }, t("sched.searchTasks"))
                      : schedView === "group"
                      ? groupedByChat.map((g) => {
                          const collapsed = collapsedGroups[g.key] === true;
                          return h(
                            "div",
                            { key: g.key, className: `qbot-schedGroup${collapsed ? " is-collapsed" : ""}` },
                            h(
                              "div",
                              { className: "qbot-schedGroupHead" },
                              h(
                                "button",
                                {
                                  type: "button",
                                  className: "qbot-schedGroupTitle",
                                  "data-scope": g.scope,
                                  "aria-expanded": !collapsed,
                                  title: collapsed ? t("sched.expandGroup") : t("sched.collapseGroup"),
                                  onClick: () => setCollapsedGroups((prev) => ({ ...prev, [g.key]: !collapsed })),
                                },
                                h("span", { className: "qbot-schedCaret", "aria-hidden": "true" }),
                                h("span", { className: "qbot-schedGroupAvatar", "data-scope": g.scope, "aria-hidden": "true" }, g.title.slice(0, 1)),
                                h("span", { className: "qbot-schedGroupName" }, g.title),
                                h("span", { className: "qbot-schedCount" }, `${g.rows.length}`),
                              ),
                              g.key === groupedByChat[0]?.key ? addTaskBtn : null,
                            ),
                            collapsed ? null : h("div", { className: "qbot-schedCards" }, ...g.rows.map((e: any) => renderTaskRow(e))),
                          );
                        })
                      : h("div", { className: "qbot-schedCards" }, ...timelineItems.map((e: any) => renderTaskRow(e))),
                  ),
                ),
            ],
          ),
      !ed && !scheduleViewing
        ? h(
            "div",
            { className: "qbot-modalFoot" },
            h(
              "span",
              { className: "qbot-hint" },
              scheduleModal.maxPerChat > 0
                ? (scheduleModal.botScope === "all"
                  ? fmt("sched.allBotsCountPerChatMax", scheduleModal.items.length, scheduleModal.maxPerChat)
                  : fmt("sched.totalCountPerChatMax", scheduleModal.items.length, scheduleModal.maxPerChat))
                : (scheduleModal.botScope === "all"
                  ? fmt("sched.allBotsTotalCount", scheduleModal.items.length)
                  : fmt("sched.totalCount", scheduleModal.items.length)),
            ),
            h(
              "div",
              { className: "qbot-viewActions" },
              onClose ? h("button", { className: "qbot-btn qbot-btnPrimary", type: "button", onClick: onClose }, t("common.close")) : null,
            ),
          )
        : null,
    ),
    renderContentDialog(),
    renderCopyDialog(),
    renderOpsMenu(),
  );
}
