/**
 * 核心客户端对外共享的运行时：共享状态模块、基础 UI 原语、概览组件与功能 UI 注册表。
 */
export * from "./i18n/index.js";
export * from "./ui.js";
export * from "./toast.js";
export * from "./group-info.js";
export * from "./right-panel/api.js";
export * from "./registry.js";
export * from "./overview-kit.js";
export type { BotInfo, BotsData, Catalogs, Option, Reply, RpcCall, Tone } from "./types.js";
