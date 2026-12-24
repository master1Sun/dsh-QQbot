/**
 * 功能插件 UI 贡献注册表与实时开关状态：核心客户端统一注册贡献，
 * 渲染时按后端实时启用的 features 集合过滤，开关变化即时刷新。
 */
import * as React from "react";
import type { BotInfo, Reply, RpcCall } from "./types.js";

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
const flagListeners = new Set<(features: Set<string> | null) => void>();
let enabledFeatures: Set<string> | null = null;
let version = 0;

function emit(): void {
  version += 1;
  for (const fn of [...listeners]) fn();
}

function subscribe(fn: () => void): () => void {
  listeners.add(fn);
  return () => { listeners.delete(fn); };
}

/** 后端功能开关当前是否启用（尚未拉到状态时先按启用处理，避免首屏闪空）。 */
export function isFeatureEnabled(id: string): boolean {
  return enabledFeatures ? enabledFeatures.has(id) : true;
}

/** 更新后端功能开关集合并通知订阅者（仅在集合变化时触发）。 */
export function setEnabledFeatures(ids: Iterable<string>): void {
  const next = new Set(ids);
  const prev = enabledFeatures;
  if (prev && prev.size === next.size && [...next].every((id) => prev.has(id))) return;
  enabledFeatures = next;
  for (const fn of [...flagListeners]) fn(new Set(next));
  emit();
}

/** 订阅后端功能开关变化，返回注销函数。 */
export function onFeatureFlagsChanged(fn: (features: Set<string> | null) => void): () => void {
  flagListeners.add(fn);
  return () => { flagListeners.delete(fn); };
}

/** 功能插件 UI 是否已注册。 */
export function isFeatureUiLoaded(id: string): boolean {
  return registry.has(id);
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

/** 订阅功能 UI 或开关变化。 */
export function useFeatureUiVersion(): number {
  return React.useSyncExternalStore(subscribe, () => version, () => 0);
}

function byOrder<T extends { order?: number }>(items: T[]): T[] {
  return [...items].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

export function getNavContributions(): NavContribution[] {
  const out: NavContribution[] = [];
  for (const item of registry.values()) {
    if (!isFeatureEnabled(item.id)) continue;
    if (item.nav) out.push(...item.nav);
  }
  return byOrder(out);
}

/** 按导航 id 查所属功能名与导航项（含当前已关闭的功能，供已打开页面提示）。 */
export function findNavFeature(navId: string): { featureId: string; nav: NavContribution } | undefined {
  for (const item of registry.values()) {
    const nav = item.nav?.find((n) => n.id === navId);
    if (nav) return { featureId: item.id, nav };
  }
  return undefined;
}

export function getConfigRowContributions(): ConfigRowsContribution[] {
  const out: ConfigRowsContribution[] = [];
  for (const item of registry.values()) {
    if (!isFeatureEnabled(item.id)) continue;
    if (item.configRows) out.push(...item.configRows);
  }
  return byOrder(out);
}

export function getOverviewMetricContributions(): OverviewContribution[] {
  const out: OverviewContribution[] = [];
  for (const item of registry.values()) {
    if (!isFeatureEnabled(item.id)) continue;
    if (item.overviewMetrics) out.push(...item.overviewMetrics);
  }
  return byOrder(out);
}

export function getOverviewSectionContributions(): OverviewContribution[] {
  const out: OverviewContribution[] = [];
  for (const item of registry.values()) {
    if (!isFeatureEnabled(item.id)) continue;
    if (item.overviewSections) out.push(...item.overviewSections);
  }
  return byOrder(out);
}

/** 汇总已启用功能插件提供的会话名称。 */
export async function loadChatNames(rpcCall: RpcCall, appId?: string): Promise<Record<string, string>> {
  const out: Record<string, string> = {};
  for (const item of registry.values()) {
    if (!isFeatureEnabled(item.id) || !item.chatNames) continue;
    try {
      Object.assign(out, await item.chatNames(rpcCall, appId));
    } catch { /* 会话名只是展示增强 */ }
  }
  return out;
}

const FEATURES_WS_PATH = "/qqbot-settings/events";

function featuresFromReply(res: Reply): string[] | null {
  if (!res || typeof res !== "object" || !res.ok) return null;
  const r = res as { value?: unknown; data?: unknown };
  const payload = (r.value ?? r.data) as { features?: unknown } | undefined;
  if (!payload || !Array.isArray(payload.features)) return null;
  return payload.features.filter((x): x is string => typeof x === "string");
}

/** 拉取后端功能开关并订阅 features-changed 广播，返回停止函数。 */
export function startFeatureSync(rpcCall: RpcCall): () => void {
  let stopped = false;
  let ws: WebSocket | null = null;
  let reconnectTimer: ReturnType<typeof setTimeout> | undefined;
  let backoff = 1000;

  const pull = async (): Promise<void> => {
    try {
      const res = await rpcCall("features");
      if (stopped) return;
      const list = featuresFromReply(res);
      if (list) setEnabledFeatures(list);
    } catch { /* 拉取失败时保持当前状态 */ }
  };

  const scheduleReconnect = (): void => {
    if (stopped) return;
    if (reconnectTimer) clearTimeout(reconnectTimer);
    reconnectTimer = setTimeout(() => { reconnectTimer = undefined; connect(); }, backoff);
    backoff = Math.min(backoff * 2, 30_000);
  };

  function connect(): void {
    if (stopped || typeof window === "undefined") return;
    try {
      ws = new WebSocket(`${location.protocol === "https:" ? "wss:" : "ws:"}//${location.host}${FEATURES_WS_PATH}`);
    } catch {
      scheduleReconnect();
      return;
    }
    ws.onopen = () => {
      backoff = 1000;
      void pull();
    };
    ws.onmessage = (ev) => {
      if (typeof ev.data !== "string") return;
      try {
        const frame = JSON.parse(ev.data) as { event?: unknown; data?: unknown };
        if (frame.event !== "features-changed") return;
        const rawFeatures = frame.data && typeof frame.data === "object"
          ? (frame.data as { features?: unknown }).features
          : null;
        const direct = Array.isArray(rawFeatures)
          ? rawFeatures.filter((x): x is string => typeof x === "string")
          : null;
        if (direct) setEnabledFeatures(direct);
        else void pull();
      } catch { /* 非 JSON 帧忽略 */ }
    };
    ws.onclose = () => scheduleReconnect();
    ws.onerror = () => {
      try { ws?.close(); } catch { /* 已关闭 */ }
    };
  }

  void pull();
  connect();
  const pollTimer = setInterval(() => { void pull(); }, 15_000);
  const onVisible = (): void => { if (!document.hidden) void pull(); };
  if (typeof document !== "undefined") document.addEventListener("visibilitychange", onVisible);

  return () => {
    stopped = true;
    if (reconnectTimer) clearTimeout(reconnectTimer);
    clearInterval(pollTimer);
    if (typeof document !== "undefined") document.removeEventListener("visibilitychange", onVisible);
    try { ws?.close(); } catch { /* 已关闭 */ }
    ws = null;
  };
}
