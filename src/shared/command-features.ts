/**
 * 聊天命令与功能插件的对应关系（宿主命令执行与客户端命令展示共用）。
 * 未列出的命令属于「QQ 机器人 · 基础连接」，始终可用；
 * 列出的命令只有对应功能插件启用时才出现在 /help 与指令面板中，也才允许执行。
 */
export type CommandFeature = "memory" | "schedule";

export const COMMAND_FEATURE: Readonly<Record<string, CommandFeature>> = Object.freeze({
  "/memory": "memory",
  "/记忆": "memory",
  "/forget": "memory",
  "/清空记忆": "memory",
  "/schedule": "schedule",
  "/定时": "schedule",
  "/定时消息": "schedule",
});

/** 取命令所属功能插件；基础命令返回 null。 */
export function commandFeature(rawCmd: string): CommandFeature | null {
  return COMMAND_FEATURE[rawCmd.trim().toLowerCase()] ?? null;
}

/** 命令在当前功能开关下是否可用；未提供 hasFeature 时按全开处理。 */
export function isCommandEnabled(rawCmd: string, hasFeature?: (feature: string) => boolean): boolean {
  const feature = commandFeature(rawCmd);
  if (!feature) return true;
  return hasFeature ? hasFeature(feature) : true;
}
