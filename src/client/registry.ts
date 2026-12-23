/**
 * 功能插件 UI 贡献注册表：插件客户端模块加载时登记自己的导航、配置行与概览区块，
 * 核心工作台只渲染已登记的贡献，不按功能参数显隐。
 */
import * as React from "react";
import type { BotInfo, RpcCall } from "./types.js";

export interface FeatureViewProps {
  rpcCall: RpcCall;
  appId: string;
  bot: BotInfo | null;
  groupCount: number;
  groups: string[];
  form: Record<string, any>;
  saveField: (key: string, value: unknown) => Promise<{ ok: boolean; error?: string; data?: any }>;
  refresh: (appId?: string) => Promise<void>;
  flash: (text: string, tone?: "success" | "error") => void;
  setNotice: (text: string) => void;
  closeView: () => void;
}

export type NavGroupId = "run" | "config" | "manage" | "guild";
export type ConfigGroupId = "basic" | "chat";

export interface NavContribution {
  id: string;
  group: NavGroupId;
  order?: number;
  label: () => string;
  render: (props: FeatureViewProps) => any;
}

export interface ConfigRowsContribution {
  id: string;
  group: ConfigGroupId;
  order?: number;
  render: (props: FeatureViewProps) => any;
}

export interface OverviewContribution {
  id: string;
  order?: number;
  render: (props: FeatureViewProps) => any;
}

export interface FeatureUiContribution {
  id: string;
  nav?: NavContribution[];
  configRows?: ConfigRowsContribution[];
  overviewMetrics?: OverviewContribution[];
  overviewSections?: OverviewContribution[];
  chatNames?: (rpcCall: RpcCall, appId?: string) => Promise<Record<string, string>>;
}

const registry = new Map<string, FeatureUiContribution>();
const listeners = new Set<() => void>();
let version = 0;

function emit(): void {
  version += 1;
  for (const fn of [...listeners]) fn();
}

function subscribe(fn: () => void): () => void {
  listeners.add(fn);
  return () => { listeners.delete(fn); };
}

/** 登记一个功能插件的 UI 贡献；返回注销函数。 */
export function registerFeatureUi(contribution: FeatureUiContribution): () => void {
  registry.set(contribution.id, contribution);
  emit();
  return () => {
    if (registry.get(contribution.id) === contribution) {
      registry.delete(contribution.id);
      emit();
    }
  };
}

/** 功能插件 UI 是否已加载。 */
export function isFeatureUiLoaded(id: string): boolean {
  return registry.has(id);
}

/** 取已登记的功能 UI 贡献。 */
export function getFeatureUi(id: string): FeatureUiContribution | undefined {
  return registry.get(id);
}

/** 订阅功能 UI 注册表变化。 */
export function useFeatureUiVersion(): number {
  return React.useSyncExternalStore(subscribe, () => version, () => 0);
}

function byOrder<T extends { order?: number }>(items: T[]): T[] {
  return [...items].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

export function getNavContributions(): NavContribution[] {
  const out: NavContribution[] = [];
  for (const item of registry.values()) if (item.nav) out.push(...item.nav);
  return byOrder(out);
}

export function getConfigRowContributions(): ConfigRowsContribution[] {
  const out: ConfigRowsContribution[] = [];
  for (const item of registry.values()) if (item.configRows) out.push(...item.configRows);
  return byOrder(out);
}

export function getOverviewMetricContributions(): OverviewContribution[] {
  const out: OverviewContribution[] = [];
  for (const item of registry.values()) if (item.overviewMetrics) out.push(...item.overviewMetrics);
  return byOrder(out);
}

export function getOverviewSectionContributions(): OverviewContribution[] {
  const out: OverviewContribution[] = [];
  for (const item of registry.values()) if (item.overviewSections) out.push(...item.overviewSections);
  return byOrder(out);
}

/** 汇总各功能插件提供的会话名称。 */
export async function loadChatNames(rpcCall: RpcCall, appId?: string): Promise<Record<string, string>> {
  const out: Record<string, string> = {};
  for (const item of registry.values()) {
    if (!item.chatNames) continue;
    try {
      Object.assign(out, await item.chatNames(rpcCall, appId));
    } catch { /* 会话名只是展示增强 */ }
  }
  return out;
}
