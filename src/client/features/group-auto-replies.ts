/**
 * 群插件关键词自动回复规则的共享状态与保存。
 */
import * as React from "react";
import { errText, fmt, showToast, val, type RpcCall } from "@sunjuntao/dsh-qqbot";

export type AutoReplyRule = { keyword: string; reply: string; match: "contains" | "exact" };
export type AutoReplyMap = Record<string, AutoReplyRule[]>;

let cached: AutoReplyMap | null = null;
const listeners = new Set<() => void>();

function publish(next: AutoReplyMap): void {
  cached = next;
  for (const fn of [...listeners]) fn();
}

export function useGroupAutoReplies(rpcCall: RpcCall): {
  map: AutoReplyMap;
  save: (openid: string, rules: AutoReplyRule[]) => Promise<{ ok: boolean; error?: string }>;
} {
  const [map, setMap] = React.useState<AutoReplyMap>(cached ?? {});

  React.useEffect(() => {
    let alive = true;
    void rpcCall("autoReply.list")
      .then((res) => {
        if (!alive || !res.ok) return;
        publish((val(res)?.map ?? {}) as AutoReplyMap);
      })
      .catch(() => undefined);
    const sync = () => setMap(cached ?? {});
    listeners.add(sync);
    return () => { alive = false; listeners.delete(sync); };
  }, [rpcCall]);

  const save = React.useCallback(async (openid: string, rules: AutoReplyRule[]) => {
    const res = await rpcCall("autoReply.save", { groupOpenid: openid, rules });
    if (!res.ok) {
      const message = fmt("notice.saveFailedPrefix", errText(res.error));
      showToast(message, { tone: "error" });
      return { ok: false, error: message };
    }
    const next = ((val(res) ?? {}).map ?? {}) as AutoReplyMap;
    publish(next);
    const saved = next[openid];
    if (rules.length > 0 && (!Array.isArray(saved) || saved.length !== rules.length)) {
      const message = fmt("notice.groupOverrideSaveNoEffect", `${openid.slice(0, 10)}…`);
      showToast(message, { tone: "error" });
      return { ok: false, error: message };
    }
    return { ok: true };
  }, [rpcCall]);

  return { map, save };
}
