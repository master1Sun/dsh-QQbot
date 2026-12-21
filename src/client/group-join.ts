/**
 * 入群时间共享缓存（GET /v2/groups/{group_openid}/bot_state → joined_at）。
 * 定时任务的按群分组需要按「机器人入群时间」稳定排序：越早入群越靠上，
 * 且顺序不能随任务数 / 下次运行时间变化而跳变。
 *
 * 成功取到的入群时间会持久化到 localStorage：组件首次渲染即可同步读取，
 * 避免「先按 openid 排、接口返回后再按入群时间重排」造成每次进入都跳一下。
 * bot_state 为白名单接口，失败静默回退（空字符串），按 openid 排到末尾，
 * 失败只写模块内空占位防重试，不持久化，下次进入仍可重试。
 */
import * as React from "react";
import type { RpcCall } from "./types.js";
import { val } from "./ui.js";

/** key = `${appId}:${openid}`，不同机器人下同一群的入群时间互不覆盖。 */
const LS_KEY = "dsh-qqbot.joinTimes";

function loadPersisted(): Record<string, string> {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return {};
    const obj = JSON.parse(raw);
    return obj && typeof obj === "object" ? obj : {};
  } catch {
    return {};
  }
}

export const JOIN_CACHE = new Map<string, string>(Object.entries(loadPersisted()));

function persistJoined(): void {
  try {
    const obj: Record<string, string> = {};
    for (const [k, v] of JOIN_CACHE) if (v) obj[k] = v;
    localStorage.setItem(LS_KEY, JSON.stringify(obj));
  } catch {
    /* localStorage 不可用（隐私模式等）时退化为纯内存缓存 */
  }
}

export const joinCacheKey = (appId: string, openid: string) => `${appId}:${openid}`;

/** 批量补齐入群时间：命中缓存直接用，未命中的并发拉取（最多 limit 个）。 */
export function useGroupJoinTimes(rpcCall: RpcCall, appId: string, ids: string[], limit = 30): Record<string, string> {
  // 同步读缓存初始化：命中持久化数据时首次渲染即为正确顺序，不再「先按 openid 再重排」。
  const [map, setMap] = React.useState<Record<string, string>>(() => {
    const next: Record<string, string> = {};
    for (const id of ids) {
      const t = JOIN_CACHE.get(joinCacheKey(appId, id));
      if (t) next[id] = t;
    }
    return next;
  });
  const idsKey = ids.join("\u0000");
  React.useEffect(() => {
    let alive = true;
    const collect = () => {
      const next: Record<string, string> = {};
      for (const id of ids) {
        const t = JOIN_CACHE.get(joinCacheKey(appId, id));
        if (t) next[id] = t;
      }
      if (alive) setMap(next);
    };
    const missing = ids.filter((id) => !JOIN_CACHE.has(joinCacheKey(appId, id)));
    if (!missing.length) {
      if (ids.length) collect();
      else setMap({});
      return;
    }
    void Promise.all(missing.slice(0, limit).map(async (id) => {
      const key = joinCacheKey(appId, id);
      try {
        const res = await rpcCall("platform.bot.state", { ...(appId ? { appId } : {}), groupOpenid: id });
        const joined = val(res)?.joined_at;
        if (typeof joined === "string" && joined) {
          JOIN_CACHE.set(key, joined);
          persistJoined();
        }
      } catch { /* 白名单接口失败静默回退 */ }
      if (!JOIN_CACHE.has(key)) JOIN_CACHE.set(key, "");
    })).then(collect);
    return () => { alive = false; };
  }, [idsKey, rpcCall, appId, limit]);
  return map;
}
