/**
 * 平台能力设置页的共享类型 / 常量 / 纯函数。
 *
 * 从 platform-tools.tsx 抽出，无 React 状态依赖，供主组件与其子组件共用。
 * 纯搬运：行为与文案 key 保持不变。
 */
import { getLocale, t } from "../i18n/index.js";
import { isCommandEnabled } from "../../shared/command-features.js";
import { QQ_ERROR_HINTS, extractQqErrorCode } from "../../shared/qq-error.js";

/** 把已知平台错误码翻译成可操作的中文/英文提示，其余原样返回。 */
export function friendlyError(message: string): string {
  if (/unknown endpoint/i.test(message)) return t("pt.errHostRestart");
  const code = extractQqErrorCode(message);
  const hint = code ? QQ_ERROR_HINTS[code] : undefined;
  if (hint) {
    if (code === "40034105" && /主动消息失败|proactive message.*denied/i.test(message)) return t("pt.errProactiveDenied");
    if (code === "40034141" || code === "40034004") {
      if (/图片转存失败|富媒体信息转存失败/.test(message)) return t("pt.errImageTransfer");
    }
    return `${getLocale() === "en" ? hint.en : hint.zh} (${code})`;
  }
  if (/主动消息失败|proactive message.*denied/i.test(message)) return t("pt.errProactiveDenied");
  if (/图片转存失败|富媒体信息转存失败/i.test(message)) return t("pt.errImageTransfer");
  return message;
}

/** 审核命中但禁言失败时，把平台错误翻译成可操作说明。 */
export function modErrorText(error?: string): string {
  if (!error) return "";
  if (/40103004|不允许被禁言/.test(error)) return t("pt.modErrAdminTarget");
  return error;
}

/** 把 ISO 时间串格式化为 "2027-11-19 09:46"，解析失败时原样返回。 */
export function fmtExpire(iso?: string): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
}

/** 需要管理员权限的 member_role。 */
export const ADMIN_ROLES = new Set(["admin", "owner"]);

export const COMMAND_MENU_ITEMS = [
  { cmd: "/help", name: "帮助" },
  { cmd: "/status", name: "运行状态" },
  { cmd: "/new", name: "新会话" },
  { cmd: "/session", name: "会话信息" },
  { cmd: "/schedule", name: "定时消息" },
  { cmd: "/memory", name: "长期记忆" },
];

/**
 * 指令面板命令按钮的单一数据源：下拉选项、保存校验、回显规范化都从这里取。
 * 平台 PanelItem.name 只是「点击后填入输入框的文本」（官方示例可为任意文案），
 * 我们约定用它承载项目支持的命令，因此统一带前导 /。
 */
export const PANEL_CMD_LABELS: Record<string, string> = {
  "/help": "pt.cmdHelp",
  "/status": "pt.cmdStatus",
  "/new": "pt.cmdNew",
  "/session": "pt.cmdSession",
  "/memory": "pt.cmdMemory",
  "/forget": "pt.cmdForget",
  "/recall": "pt.cmdRecall",
  "/broadcast": "pt.cmdBroadcast",
  "/schedule": "pt.cmdSchedule",
  "/stop": "pt.cmdStop",
  "/steer": "pt.cmdSteer",
  "/perm": "pt.cmdPerm",
};
export const PANEL_COMMANDS = Object.keys(PANEL_CMD_LABELS);

/** 按已启用的功能插件过滤下拉/菜单命令；关闭的功能对应命令不展示。 */
export function availablePanelCommands(has?: (feature: string) => boolean): string[] {
  return PANEL_COMMANDS.filter((cmd) => isCommandEnabled(cmd, has));
}
export function availableCommandMenuItems(has?: (feature: string) => boolean): typeof COMMAND_MENU_ITEMS {
  return COMMAND_MENU_ITEMS.filter((item) => isCommandEnabled(item.cmd, has));
}

/**
 * 把面板元素名规范化为合法命令：旧数据/历史保存可能丢了前导 /（如 "status"），
 * 回显与再次保存前都补回，避免查看时被判无效、编辑下拉回显为空。
 * 非命令元素（link）或不属于已知命令的自定义文案原样保留。
 */
export function normalizePanelCmd(raw: unknown): string {
  const name = typeof raw === "string" ? raw.trim() : "";
  if (PANEL_COMMANDS.includes(name)) return name;
  const withSlash = name.startsWith("/") ? name : `/${name}`;
  return PANEL_COMMANDS.includes(withSlash) ? withSlash : name;
}

export type Perm = "idle" | "checking" | "admin" | "member" | "error";

export interface GroupOption {
  value: string;
  label: string;
  source: "config" | "archive";
  hint?: string;
  /** 官方群资料里的真实人数（有值时在下拉里显示人数徽标）。 */
  memberNum?: number;
}

export interface MemberRow {
  member_openid: string;
  username: string;
  member_role: string;
  bot?: boolean;
  joined_at?: string;
}

export interface BlackRow {
  member_openid: string;
  username: string;
  banned_at: string;
  bot?: boolean;
}

export interface JoinRequestRow {
  join_request_id: string;
  member_openid: string;
  username: string;
  apply_at: string;
  apply_source?: string;
  verify_info?: { method?: string; verify_message?: string };
  risk_tips?: string;
}

export interface JoinApprovalConfig {
  enabled: boolean;
  requirements: string[];
  allowEmpty: boolean;
  /** 免审批名单：昵称/openid 命中即直接通过，不走 AI。 */
  whitelist: string[];
}

export interface JoinAutoLog {
  at: string; username: string; action: "pass" | "keep" | "decline" | "error"; reason: string; intro: string; error?: string;
}

/** 由外层控制台单棵导航树驱动的焦点：指定二级导航项及其三级子 Tab。 */
export interface PlatformFocus {
  nav: string;
  joinTab?: "auto" | "manual" | "records";
  modTab?: "config" | "logs" | "muted" | "autoReply";
}

export type ModTab = NonNullable<PlatformFocus["modTab"]>;
