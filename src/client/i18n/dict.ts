/**
 * dsh-qqbot 设置界面文案表（聚合入口，自动生成，勿手改）。
 *
 * 结构：字段名 → 文案。zh / en 两张表字段名完全一致。
 * 取值一律走 i18n/index.ts 导出的 t() / fmt() / localizeText()，不要再写中文字面量。
 * {0} {1} … 为位置参数，配 fmt(key, ...args) 使用。
 *
 * 文案按功能拆成 5 个片段（每个片段内 zh/en 相邻，改一个功能只改一个文件）：
 *  - dict-core.ts      基础界面 / 接入 / 通用
 *  - dict-settings.ts  配置清单 / 策略 / 调优
 *  - dict-schedule.ts  定时消息
 *  - dict-chat.ts      概览 / 归档 / 会话 / 记忆 / AI 记录
 *  - dict-platform.ts  群聊管理 / 频道管理（平台工具）
 * 本文件只做聚合，对外导出 cn / en 与 LocaleId 保持不变。
 */
import { zh as coreZh, en as coreEn } from "./dict-core.js";
import { zh as settingsZh, en as settingsEn } from "./dict-settings.js";
import { zh as scheduleZh, en as scheduleEn } from "./dict-schedule.js";
import { zh as chatZh, en as chatEn } from "./dict-chat.js";
import { zh as platformZh, en as platformEn } from "./dict-platform.js";

/** 简体中文 */
export const cn: Readonly<Record<string, string>> = Object.freeze({
  ...coreZh,
  ...settingsZh,
  ...scheduleZh,
  ...chatZh,
  ...platformZh,
});

/** English */
export const en: Readonly<Record<string, string>> = Object.freeze({
  ...coreEn,
  ...settingsEn,
  ...scheduleEn,
  ...chatEn,
  ...platformEn,
});

/** 语言标识：项目内部用 cn/en，注册到宿主时映射为 zh/en。 */
export type LocaleId = "cn" | "en";
