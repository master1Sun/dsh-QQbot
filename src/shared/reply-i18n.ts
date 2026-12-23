/**
 * 宿主侧回复文案国际化（发给 QQ 用户的文字，与设置界面 i18n 相互独立）。
 *
 * 结构：字段名 → 文案，cn / en 两张独立表（见 ./reply-i18n/dict.ts）。
 * 语言来自每机器人独立配置 `replyLocale`（"zh" | "en"，默认 "zh"）。
 *
 * 取值：
 *   tr(locale, "schedule.createdDaily", "09:00", "喝水") →
 *     zh: "已设置：每天 09:00 发送「喝水」"
 *     en: "Scheduled: daily at 09:00 sending \"喝水\""
 *
 * 文案里的 {0} {1} … 为位置参数；zh 表同样支持占位符，
 * 未传参时原样保留（便于排错）。未命中的字段名原样返回，绝不因翻译丢信息。
 */

import { cn, en } from "./reply-i18n/dict.js";

export type ReplyLocale = "zh" | "en";

/** 中文文案表（源语言，字段名与 en 完全一致）。 */
export { cn as replyCn, en as replyEn };

const TABLES: Readonly<Record<ReplyLocale, Readonly<Record<string, string>>>> = Object.freeze({
  zh: cn,
  en,
});

/** 用位置参数替换 {0} {1} …；缺参时保留占位符本身。 */
function interpolate(template: string, args: ReadonlyArray<string | number>): string {
  if (!args.length) return template;
  return template.replace(/\{(\d+)\}/g, (whole, rawIndex) => {
    const index = Number(rawIndex);
    return index < args.length ? String(args[index]) : whole;
  });
}

/** 按语言取字段文案并插值；未命中字段名时原样返回（不丢信息）。 */
export function tr(locale: ReplyLocale, key: string, ...args: Array<string | number>): string {
  if (!key) return key;
  const table = TABLES[locale] ?? cn;
  const template = table[key] ?? cn[key] ?? key;
  return interpolate(template, args);
}

/** 该字段名是否存在于双语表（用于校验与兜底判断）。 */
export function hasReplyKey(key: string): boolean {
  return Object.prototype.hasOwnProperty.call(en, key);
}

/** /help 条目：带 feature 的行仅在对应功能插件启用时显示。 */
// 命令名统一用英文（不分语言），与设置页命令下拉、commands.ts 的英文 case 一一对应；
// 仅命令说明按语言区分。顺序与设置页下拉保持一致。
const HELP_LINES: ReadonlyArray<{ feature?: "memory" | "schedule"; zh: string; en: string }> = [
  { zh: "QQ 机器人已连接 DeepSeek Harness。", en: "The QQ bot is connected to DeepSeek Harness." },
  { zh: "", en: "" },
  { zh: "直接发消息即可对话（同一群/单聊复用同一会话）。", en: "Just send messages to chat (each group/DM reuses one session)." },
  { zh: "/help            显示本帮助", en: "/help            Show this help" },
  { zh: "/status          查看连接与统计", en: "/status          Connection & stats" },
  { zh: "/new             开启全新会话（直连模式清空上下文）", en: "/new             Start fresh (clears direct context)" },
  { zh: "/session         查看当前绑定的会话 id", en: "/session         Show the bound session id" },
  { feature: "memory", zh: "/memory          查看本聊天的长期记忆", en: "/memory          View this chat's long-term memory" },
  { feature: "memory", zh: "/forget          清空本聊天的长期记忆", en: "/forget          Clear this chat's long-term memory" },
  { zh: "/recall          撤回机器人最近一条消息", en: "/recall          Recall the bot's latest message" },
  { zh: "/broadcast <内容> 向机器人所在的已知群广播（仅权限管理员·单聊）", en: "/broadcast <text>  Broadcast to all known groups (permissionAdmins, DM only)" },
  { feature: "schedule", zh: "/schedule 查看 | /schedule 每天 HH:mm 内容 | /schedule 间隔 分钟 内容 | /schedule 取消 序号", en: "/schedule list | /schedule daily HH:mm text | /schedule interval minutes text | /schedule cancel index" },
  { feature: "schedule", zh: "        也支持：/schedule 每周一三五 下午3:00 内容 | /schedule cron <5段> 内容 | /schedule 在 2026-09-20 15:00 内容", en: "        also: /schedule Mon,Wed,Fri 3:00pm text | /schedule cron <5 fields> text | /schedule at 2026-09-20 15:00 text" },
  { feature: "schedule", zh: "        加「智能」走 AI 生成、加「脚本」执行命令：/schedule 智能 每天 20:00 总结群聊重点", en: "        prefix 'ai' for AI-generated or 'tool' to run a command: /schedule ai daily 20:00 summarize highlights" },
  { zh: "/stop            停止当前任务", en: "/stop            Stop the running task" },
  { zh: "/steer <指令>    给正在运行的任务补充要求", en: "/steer <text>    Add instructions to the running task" },
  { zh: "/perm set/view/clear  设置·查看·清除默认对话权限（修改仅权限管理员·单聊）", en: "/perm set/view/clear  Set · view · clear the default conversation permission (set/clear: permissionAdmins in DM)" },
];

/** /help 全文：仅列出已启用功能插件支持的命令。 */
export function helpText(locale: ReplyLocale, hasFeature?: (feature: string) => boolean): string {
  return HELP_LINES
    .filter((line) => !line.feature || !hasFeature || hasFeature(line.feature))
    .map((line) => (locale === "en" ? line.en : line.zh))
    .join("\n");
}
