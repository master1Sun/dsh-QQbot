/**
 * Token 用量组件（由 qqbot-stats 插件控制显隐，嵌在「运营总览」底部，不单独占 tab）。
 *
 * 数据只来自 stats.tokens / users.names / memory.names 与共享群资料缓存，
 * 不读取任何消息归档接口；关闭「消息归档」插件不影响本组件。
 */
import * as React from "react";
import { h, t } from "../i18n/index.js";
import type { RpcCall } from "../types.js";
import { val } from "../ui.js";
import { useGroupInfos } from "../group-info.js";
import { formatTokens } from "../../shared/format-tokens.js";

type TokenPeriod = "day" | "month" | "all";

interface TokenAgg {
  input: number;
  output: number;
  cacheRead: number;
  cacheWrite: number;
  reasoning: number;
  steps: number;
  total: number;
}

interface TokenChatRow {
  chatKey: string;
  scope: "group" | "c2c" | "system";
  day: TokenAgg;
  month: TokenAgg;
  all: TokenAgg;
}

const ZERO_TOKEN_AGG: TokenAgg = { input: 0, output: 0, cacheRead: 0, cacheWrite: 0, reasoning: 0, steps: 0, total: 0 };

const fact = (label: string, value: string, tone?: string) =>
  h("div", { className: "qbot-ovFact", key: label, "data-tone": tone },
    h("span", null, label),
    h("strong", { title: value }, value));

const card = (title: string, body: any, desc?: string) =>
  h("section", { className: "qbot-ovCard" },
    h("div", { className: "qbot-ovCardHead" },
      h("strong", null, title),
      desc ? h("span", null, desc) : null),
    body);

/** 分段占比条：按各类计数占比铺满，颜色由 data-kind 区分。 */
const stackedBar = (segments: Array<{ kind: string; label: string; value: number }>, format?: (n: number) => string) => {
  const total = segments.reduce((s, x) => s + x.value, 0);
  const show = format ?? ((n: number) => String(n));
  return h("div", { className: "qbot-ovStack" },
    total > 0
      ? segments.map((seg) => seg.value > 0
          ? h("span", {
              key: seg.kind,
              className: "qbot-ovStackSeg",
              "data-kind": seg.kind,
              style: { width: `${(seg.value / total) * 100}%` },
              title: `${seg.label}: ${show(seg.value)} (${Math.round((seg.value / total) * 100)}%)`,
            })
          : null)
      : h("span", { className: "qbot-ovStackEmpty" }),
    h("div", { className: "qbot-ovStackLegend" },
      segments.map((seg) => h("span", { key: seg.kind, className: "qbot-ovStackItem" },
        h("i", { className: "qbot-ovStackDot", "data-kind": seg.kind }),
        h("em", null, seg.label),
        h("strong", null, show(seg.value))))));
};

export function TokenUsagePane(props: { rpcCall: RpcCall; appId?: string }) {
  const { rpcCall, appId } = props;
  const [tokenStats, setTokenStats] = React.useState<{
    reported: boolean;
    periods: Record<TokenPeriod, TokenAgg>;
    scopes: Record<string, Record<TokenPeriod, TokenAgg>>;
    chats: TokenChatRow[];
  } | null>(null);
  const [tokenPeriod, setTokenPeriod] = React.useState<TokenPeriod>("day");
  /** 私聊 openid → 本人昵称（由宿主学习并持久化）。 */
  const [dmNames, setDmNames] = React.useState<Record<string, string>>({});
  /** 会话备注名（记忆管理里设置的名称）。 */
  const [chatNames, setChatNames] = React.useState<Record<string, string>>({});

  React.useEffect(() => {
    let alive = true;
    const payload = appId ? { appId } : {};
    void Promise.allSettled<any>([
      rpcCall("stats.tokens", payload),
      rpcCall("users.names", payload),
      rpcCall("memory.names"),
    ]).then(([tokenRes, namesRes, chatNamesRes]) => {
      if (!alive) return;
      if (tokenRes.status === "fulfilled" && tokenRes.value?.ok) {
        const v = val(tokenRes.value) ?? {};
        const periods = (v.periods ?? {}) as Record<TokenPeriod, TokenAgg>;
        setTokenStats({
          reported: Boolean(v.reported),
          periods: {
            day: periods.day ?? ZERO_TOKEN_AGG,
            month: periods.month ?? ZERO_TOKEN_AGG,
            all: periods.all ?? ZERO_TOKEN_AGG,
          },
          scopes: (v.scopes ?? {}) as Record<string, Record<TokenPeriod, TokenAgg>>,
          chats: Array.isArray(v.chats) ? v.chats : [],
        });
      }
      if (namesRes.status === "fulfilled" && namesRes.value?.ok) {
        setDmNames((val(namesRes.value) ?? {}) as Record<string, string>);
      }
      if (chatNamesRes.status === "fulfilled" && chatNamesRes.value?.ok) {
        setChatNames(((val(chatNamesRes.value) as any)?.names ?? {}) as Record<string, string>);
      }
    });
    return () => { alive = false; };
  }, [rpcCall, appId]);

  // 群名补齐：只取 token 用量会话里的群，不依赖消息归档的活跃排行。
  const groupIds = React.useMemo(() =>
    [...new Set((tokenStats?.chats ?? [])
      .filter((c) => c.scope === "group" && c.chatKey.startsWith("group:"))
      .map((c) => c.chatKey.slice(6)))],
  [tokenStats]);
  const groupInfos = useGroupInfos(rpcCall, appId ?? "", groupIds);

  const fmtTokens = formatTokens;
  const ts = tokenStats;
  if (!ts) {
    return card(t("ov.tokenTitle"),
      h("div", { className: "qbot-ovEmpty" }, t("ov.tokenNotReady")), t("ov.tokenDesc"));
  }
  if (!ts.reported) {
    return card(t("ov.tokenTitle"),
      h("div", { className: "qbot-ovEmpty" }, t("ov.tokenUnreported")), t("ov.tokenDesc"));
  }
  const agg = ts.periods[tokenPeriod] ?? ZERO_TOKEN_AGG;
  const scopeAgg = (scope: string) => ts.scopes[scope]?.[tokenPeriod] ?? ZERO_TOKEN_AGG;
  const group = scopeAgg("group");
  const c2c = scopeAgg("c2c");
  const system = scopeAgg("system");

  const chatName = (c: TokenChatRow): string => {
    if (chatNames[c.chatKey]) return chatNames[c.chatKey];
    if (c.scope === "group" && c.chatKey.startsWith("group:")) {
      return groupInfos[c.chatKey.slice(6)]?.group_name || t("ov.unknownChat");
    }
    if (c.scope === "c2c") {
      const openid = c.chatKey.replace(/^c2c:/, "");
      return dmNames[openid] || openid || t("ov.unknownChat");
    }
    if (c.chatKey === "system:schedule") return t("ov.tokenSysSchedule");
    return c.chatKey || t("ov.unknownChat");
  };
  const scopeLabel = (scope: TokenChatRow["scope"]) =>
    scope === "group" ? t("ov.scopeGroup") : scope === "c2c" ? t("ov.scopeDm") : t("ov.tokenSysLabel");

  const periods: Array<{ id: TokenPeriod; key: string }> = [
    { id: "day", key: "ov.tokenPeriodDay" },
    { id: "month", key: "ov.tokenPeriodMonth" },
    { id: "all", key: "ov.tokenPeriodAll" },
  ];

  const body = h("div", { className: "qbot-ovToken" },
    h("div", { className: "qbot-ovRange qbot-ovTokenRange", role: "group", "aria-label": t("ov.tokenTitle") },
      periods.map((p) => h("button", {
        key: p.id,
        type: "button",
        className: `qbot-ovRangeBtn${tokenPeriod === p.id ? " is-active" : ""}`,
        "aria-pressed": tokenPeriod === p.id,
        onClick: () => setTokenPeriod(p.id),
      }, t(p.key)))),

    h("div", { className: "qbot-ovTokenFacts" },
      fact(t("ov.tokenTotal"), fmtTokens(agg.total)),
      fact(t("ov.tokenInput"), fmtTokens(agg.input)),
      fact(t("ov.tokenOutput"), fmtTokens(agg.output)),
      fact(t("ov.tokenCacheRead"), fmtTokens(agg.cacheRead)),
      fact(t("ov.tokenCacheWrite"), fmtTokens(agg.cacheWrite)),
      fact(t("ov.tokenReasoning"), fmtTokens(agg.reasoning)),
      fact(t("ov.tokenCalls"), String(agg.steps))),

    h("div", { className: "qbot-ovStackBlock" },
      h("span", { className: "qbot-ovStackTitle" }, t("ov.tokenByType")),
      stackedBar([
        { kind: "group", label: t("ov.tokenInput"), value: agg.input },
        { kind: "dm", label: t("ov.tokenOutput"), value: agg.output },
      ], fmtTokens)),

    h("div", { className: "qbot-ovStackBlock" },
      h("span", { className: "qbot-ovStackTitle" }, t("ov.tokenByScope")),
      stackedBar([
        { kind: "group", label: t("ov.scopeGroup"), value: group.total },
        { kind: "dm", label: t("ov.scopeDm"), value: c2c.total },
        { kind: "proactive", label: t("ov.tokenSysLabel"), value: system.total },
      ], fmtTokens)),

    ts.chats.length
      ? h("ol", { className: "qbot-ovTokenChats" },
          ts.chats.map((c) => {
            const a = c[tokenPeriod] ?? ZERO_TOKEN_AGG;
            return h("li", { className: "qbot-ovTokenChat", key: c.chatKey },
              h("span", { className: "qbot-ovTokenChatName", title: c.chatKey }, chatName(c)),
              h("span", { className: "qbot-ovRankTag" }, scopeLabel(c.scope)),
              h("span", {
                className: "qbot-ovTokenChatVal",
                title: `${t("ov.tokenInput")} ${fmtTokens(a.input)} · ${t("ov.tokenOutput")} ${fmtTokens(a.output)} · ${t("ov.tokenCacheRead")} ${fmtTokens(a.cacheRead)} · ${t("ov.tokenCacheWrite")} ${fmtTokens(a.cacheWrite)} · ${t("ov.tokenReasoning")} ${fmtTokens(a.reasoning)}`,
              }, fmtTokens(a.total)));
          }))
      : h("div", { className: "qbot-ovEmpty" }, t("ov.tokenEmpty")));

  return card(t("ov.tokenTitle"), body, t("ov.tokenDesc"));
}
