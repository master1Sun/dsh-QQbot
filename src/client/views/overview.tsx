/**
 * 概览：这台机器人此刻的收发与运行概况。
 *
 * 四块内容，自上而下：
 *  1. 六个指标（今日收到 / 被动 / 主动 / 排队 / 会话 / 缓冲）；
 *  2. 收到消息曲线（24h / 7d / 30d）+ 曲线下方一行汇总（日均 / 峰值 / 今日 / 较昨日）；
 *  3. 并排两张卡：运行状态（连接 / 最近连接 / 错误 / 启停 / 主副 / AppID）、配置摘要（模型 / 引用 / 语言 / 配额 / 敏感词 / 按群配置）。
 *
 * 数据全部来自宿主 /qqbot/bots 的 BotInfo —— 不额外加请求，进页面就有。
 */
import * as React from "react";
import { fmt, h, t } from "../i18n/index.js";
import type { BotInfo, RpcCall } from "../types.js";
import { formatTime, val } from "../ui.js";
import { useGroupInfos } from "../group-info.js";

type Range = "24h" | "7d" | "30d";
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

const HOUR_MS = 60 * 60 * 1000;
const DAY_MS = 24 * HOUR_MS;
const SHANGHAI_OFFSET_MS = 8 * HOUR_MS;

/** 上海墙上时间：把 UTC 字段当作上海本地时间读（固定 +8，本项目不做夏令时）。 */
function shanghaiWallClock(now = Date.now()): Date {
  return new Date(now + SHANGHAI_OFFSET_MS);
}

const pad2 = (n: number) => String(n).padStart(2, "0");

/** 上海日期键 YYYY-MM-DD。 */
function dayKey(d: Date): string {
  return d.toISOString().slice(0, 10);
}

/** 上海小时键 YYYY-MM-DDTHH，与宿主 `shanghaiHourKey()` 同口径。 */
function hourKey(d: Date): string {
  return `${dayKey(d)}T${pad2(d.getUTCHours())}`;
}

interface Point {
  key: string;
  label: string;
  value: number;
}

/** 近 count 小时的点（旧→新，含当前小时）。 */
function hourlySeries(hourly: Record<string, number>, count: number): Point[] {
  const now = shanghaiWallClock();
  const out: Point[] = [];
  for (let i = count - 1; i >= 0; i--) {
    const d = new Date(now.getTime() - i * HOUR_MS);
    const key = hourKey(d);
    out.push({ key, label: `${pad2(d.getUTCHours())}:00`, value: Number(hourly[key] ?? 0) });
  }
  return out;
}

/** 近 count 天的点（旧→新，含今天）。 */
function dailySeries(daily: Record<string, number>, count: number): Point[] {
  const now = shanghaiWallClock();
  const out: Point[] = [];
  for (let i = count - 1; i >= 0; i--) {
    const d = new Date(now.getTime() - i * DAY_MS);
    const key = dayKey(d);
    out.push({ key, label: key.slice(5), value: Number(daily[key] ?? 0) });
  }
  return out;
}

/** 横轴标签密度：点多的时候抽稀，别糊成一片。 */
function showLabel(range: Range, index: number, count: number): boolean {
  if (count <= 7) return true;
  if (index === count - 1) return true;
  return range === "24h" ? index % 3 === 0 : index % 5 === 0;
}

/**
 * 面积折线图：viewBox 固定 1000×100 + preserveAspectRatio="none"，
 * 线宽用 non-scaling-stroke 保 1.6px；点按「格子中心」排，跟下面标签、悬停列一一对齐。
 * 鼠标移到某一列：画一条竖线 + 在图上浮出「标签 / 条数」的 tooltip。
 */
function TrendChart(props: { points: Point[]; range: Range }) {
  const { points, range } = props;
  /** 当前悬停的列下标；null = 没有悬停。 */
  const [hover, setHover] = React.useState<number | null>(null);
  const count = points.length;
  const W = 1000;
  const H = 100;
  /** 顶部留 8（百分比高度），峰值不至于顶到卡片边。 */
  const TOP = 8;
  const max = Math.max(1, ...points.map((p) => p.value));
  const x = (i: number) => ((i + 0.5) / count) * W;
  const y = (v: number) => H - (v / max) * (H - TOP);
  const line = points
    .map((p, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)} ${y(p.value).toFixed(1)}`)
    .join(" ");
  // 面积：左右各补到画布边缘（线本身按格子中心起，不然两端会差半格）。
  const first = points[0]?.value ?? 0;
  const last = points[count - 1]?.value ?? 0;
  const area = `M0 ${y(first).toFixed(1)} L${x(0).toFixed(1)} ${y(first).toFixed(1)}`
    + line.replace(/^M[^ ]+ [^ ]+/, "")
    + ` L${W} ${y(last).toFixed(1)} L${W} ${H} L0 ${H} Z`;
  const peak = Math.max(...points.map((p) => p.value));
  const peakIndex = points.findIndex((p) => p.value === peak);
  const hovered = hover !== null ? points[hover] : null;
  // tooltip 横向按列中心浮出；两端 8% 内收一下，避免贴边被裁。
  const tipLeft = hovered ? Math.min(92, Math.max(8, ((hover! + 0.5) / count) * 100)) : 0;

  return h("div", null,
    h("div", { className: "qbot-ovPlot", onMouseLeave: () => setHover(null) },
      h("svg", {
        className: "qbot-ovArea",
        viewBox: `0 0 ${W} ${H}`,
        preserveAspectRatio: "none",
        "aria-hidden": "true",
      },
        h("path", { className: "qbot-ovAreaFill", d: area }),
        h("path", { className: "qbot-ovAreaLine", d: line, vectorEffect: "non-scaling-stroke" })),
      peak > 0
        ? h("span", {
            className: "qbot-ovPeakDot",
            style: { left: `${(x(peakIndex) / W) * 100}%`, top: `${(y(peak) / H) * 100}%` },
            "aria-hidden": "true",
          })
        : null,
      hovered
        ? h("span", {
            className: "qbot-ovCaret",
            style: { left: `${(x(hover!) / W) * 100}%` },
            "aria-hidden": "true",
          })
        : null,
      h("div", { className: "qbot-ovHits" },
        points.map((p, i) => h("span", {
          key: p.key,
          className: `qbot-ovHit${hover === i ? " is-on" : ""}`,
          onMouseEnter: () => setHover(i),
          "aria-label": fmt("console.barTip", p.label, String(p.value)),
        }))),
      hovered
        ? h("div", { className: "qbot-ovTip", style: { left: `${tipLeft}%` }, role: "status" },
            h("span", { className: "qbot-ovTipLabel" }, hovered.label),
            h("strong", { className: "qbot-ovTipValue" }, String(hovered.value)),
            h("span", { className: "qbot-ovTipUnit" }, t("ov.msgsUnit")))
        : null),
    h("div", { className: "qbot-ovAxis" },
      points.map((p, i) => h("span", { key: p.key, className: "qbot-ovAxisLabel" },
        showLabel(range, i, count) ? p.label : ""))));
}

const RANGES: Array<{ id: Range; key: string }> = [
  { id: "24h", key: "ov.range24h" },
  { id: "7d", key: "ov.range7d" },
  { id: "30d", key: "ov.range30d" },
];

const QUOTE_LABEL_KEYS: Record<string, string> = {
  off: "policy.quoteScopeOff",
  at: "policy.quoteScopeAt",
  all: "policy.quoteScopeAll",
};

export function OverviewPane(props: { bot: BotInfo | null; groupCount: number; rpcCall: RpcCall; appId?: string }) {
  const { bot, groupCount, rpcCall, appId } = props;
  const counters = bot?.counters ?? { received: 0, sessions: 0, replies: 0, proactive: 0, errors: 0 };

  // 归档统计 / 定时任务 / token 用量：这些数据不在 BotInfo 里，进页面按需拉一次。
  const [archiveTotal, setArchiveTotal] = React.useState(0);
  const [archiveChats, setArchiveChats] = React.useState(0);
  const [archiveKinds, setArchiveKinds] = React.useState({ inbound: 0, reply: 0, proactive: 0 });
  const [archiveScopes, setArchiveScopes] = React.useState({ group: 0, c2c: 0 });
  const [archiveStorageKinds, setArchiveStorageKinds] = React.useState({ messages: 0, images: 0, videos: 0, files: 0 });
  const [archiveBytes, setArchiveBytes] = React.useState(0);
  const [archiveFiles, setArchiveFiles] = React.useState(0);
  const [topChats, setTopChats] = React.useState<Array<{
    chat: string;
    scope: "group" | "c2c";
    name: string;
    count: number;
    kinds?: { inbound: number; reply: number; proactive: number };
    lastAt?: string;
  }>>([]);
  const [scheduleTotal, setScheduleTotal] = React.useState(0);
  const [scheduleEnabled, setScheduleEnabled] = React.useState(0);
  // token 用量：结构对齐 stats.tokens 的 data，reported=false 表示模型未上报。
  const [tokenStats, setTokenStats] = React.useState<{
    reported: boolean;
    periods: Record<TokenPeriod, TokenAgg>;
    scopes: Record<string, Record<TokenPeriod, TokenAgg>>;
    chats: TokenChatRow[];
    days: Array<{ day: string; input: number; output: number; total: number }>;
  } | null>(null);
  const [tokenPeriod, setTokenPeriod] = React.useState<TokenPeriod>("all");
  React.useEffect(() => {
    let alive = true;
    const payload = appId ? { appId } : {};
    void Promise.allSettled([
      rpcCall("archive.stats", payload),
      rpcCall("schedule.list", payload),
      rpcCall("stats.tokens", payload),
    ]).then(([archRes, schedRes, tokenRes]) => {
      if (!alive) return;
      if (archRes.status === "fulfilled" && archRes.value.ok) {
        const v = val(archRes.value) ?? {};
        setArchiveTotal(Number(v.total ?? 0));
        setArchiveChats(Number(v.chats ?? 0));
        setTopChats(Array.isArray(v.topChats) ? v.topChats : []);
        setArchiveKinds(v.kinds ?? { inbound: 0, reply: 0, proactive: 0 });
        setArchiveScopes(v.scopes ?? { group: 0, c2c: 0 });
        setArchiveStorageKinds(v.storageKinds ?? { messages: 0, images: 0, videos: 0, files: 0 });
        setArchiveBytes(Number(v.bytes ?? 0));
        setArchiveFiles(Number(v.files ?? 0));
      }
      if (schedRes.status === "fulfilled" && schedRes.value.ok) {
        const v = val(schedRes.value) ?? {};
        const list = Array.isArray(v.schedules) ? v.schedules : [];
        setScheduleTotal(list.length);
        setScheduleEnabled(list.filter((e: any) => e?.enabled !== false).length);
      }
      if (tokenRes.status === "fulfilled" && tokenRes.value.ok) {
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
          days: Array.isArray(v.days) ? v.days : [],
        });
      }
    });
    return () => { alive = false; };
  }, [rpcCall, appId]);

  // 群名补齐：群活跃排行 + token 用量会话里的群，chat 形如 group:<openid>，走共享群资料缓存。
  const rankGroupIds = React.useMemo(() => {
    const ids = topChats.filter((c) => c.scope === "group" && c.chat.startsWith("group:")).map((c) => c.chat.slice(6));
    const tokenIds = (tokenStats?.chats ?? [])
      .filter((c) => c.scope === "group" && c.chatKey.startsWith("group:"))
      .map((c) => c.chatKey.slice(6));
    return [...new Set([...ids, ...tokenIds])];
  }, [topChats, tokenStats]);
  const groupInfos = useGroupInfos(rpcCall, appId ?? "", rankGroupIds);
  const rankName = (c: { chat: string; scope: "group" | "c2c"; name: string }): string => {
    if (c.scope === "group" && c.chat.startsWith("group:")) {
      return groupInfos[c.chat.slice(6)]?.group_name || c.name || c.chat || t("ov.unknownChat");
    }
    return c.name || c.chat || t("ov.unknownChat");
  };

  const daily = (bot?.daily ?? {}) as Record<string, number>;
  const hourly = (bot?.hourly ?? {}) as Record<string, number>;
  const config = (bot?.config ?? {}) as Record<string, unknown>;

  const [range, setRange] = React.useState<Range>("7d");
  const points = range === "24h" ? hourlySeries(hourly, 24)
    : range === "7d" ? dailySeries(daily, 7)
      : dailySeries(daily, 30);
  const total = points.reduce((sum, p) => sum + p.value, 0);
  const rangeLabel = t(RANGES.find((r) => r.id === range)!.key);
  const today = Number(daily[dayKey(shanghaiWallClock())] ?? 0);
  const yesterday = Number(daily[dayKey(new Date(shanghaiWallClock().getTime() - DAY_MS))] ?? 0);
  const peak = points.reduce((best, p) => (p.value > best.value ? p : best), points[0] ?? { key: "", label: "—", value: 0 });
  const avg = points.length ? Math.round(total / points.length) : 0;
  const delta = today - yesterday;

  const pending = Number(bot?.pendingReplies ?? 0);
  const boundSessions = Number(bot?.boundSessions ?? 0);
  const errors = Number(counters.errors ?? 0);
  const passive = Number(counters.replies ?? 0);
  const proactive = Number(counters.proactive ?? 0);
  const buffers = Array.isArray(bot?.groupBuffers) ? bot.groupBuffers : [];
  const bufferedTotal = buffers.reduce((sum, b) => sum + Number(b.buffered ?? 0), 0);
  const replyShare = (n: number) => `${passive + proactive > 0 ? Math.round((n / (passive + proactive)) * 100) : 0}%`;

  const metric = (label: string, value: string | number, tone: string, sub: string) =>
    h("div", { className: "qbot-consoleMetric", "data-tone": tone, key: label },
      h("span", { className: "qbot-consoleMetricLabel" }, label),
      h("strong", { className: "qbot-consoleMetricValue" }, String(value)),
      sub ? h("span", { className: "qbot-consoleMetricSub" }, sub) : null);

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

  /** 分段占比条：按各类计数占比铺满，颜色由 data-kind 区分。format 可自定义图例数值（如字节转 MB）。 */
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

  const fmtBytes = (bytes: number): string => {
    if (bytes <= 0) return "0 B";
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  /** token 数：万以上用「万 / K」缩写，卡片里更紧凑。 */
  const fmtTokens = (n: number): string => {
    const v = Number(n) || 0;
    if (v >= 10000) return `${(v / 10000).toFixed(1)}万`;
    if (v >= 1000) return `${(v / 1000).toFixed(1)}K`;
    return String(v);
  };

  /** 最近活跃的短日期（上海时区 MM-DD），副行展示用。 */
  const fmtDay = (raw?: string): string => {
    if (!raw) return "—";
    const d = new Date(raw);
    if (Number.isNaN(d.getTime())) return "—";
    return new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Shanghai", month: "2-digit", day: "2-digit" }).format(d);
  };

  /** 群活跃排行：按累计归档消息数排序，展示三类拆分与最近活跃；群名走共享群资料缓存。 */
  const rankCard = card(t("ov.rankTitle"),
    topChats.length
      ? h("ol", { className: "qbot-ovRank" },
          topChats.map((c, i) => {
            const k = c.kinds ?? { inbound: 0, reply: 0, proactive: 0 };
            return h("li", { className: "qbot-ovRankRow", key: c.chat },
              h("div", { className: "qbot-ovRankMain" },
                h("span", { className: "qbot-ovRankNo" }, String(i + 1)),
                h("span", { className: "qbot-ovRankName", title: c.chat }, rankName(c)),
                h("span", { className: "qbot-ovRankTag" },
                  c.scope === "group" ? t("ov.scopeGroup") : t("ov.scopeDm")),
                h("strong", { className: "qbot-ovRankCount" }, fmt("ov.rankMsgs", String(c.count)))),
              h("div", { className: "qbot-ovRankMeta", title: c.lastAt ? formatTime(c.lastAt) : "" },
                fmt("ov.rankBreakdown", String(k.inbound), String(k.reply), String(k.proactive), fmtDay(c.lastAt))));
          }))
      : h("div", { className: "qbot-ovEmpty" }, t("ov.empty")),
    t("ov.rankDesc"));

  /** token 用量卡：时段切换 + 类型细分 + 群/私聊/系统拆分 + 会话明细。 */
  const tokenCard = (() => {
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
      if (c.scope === "group" && c.chatKey.startsWith("group:")) {
        return groupInfos[c.chatKey.slice(6)]?.group_name || c.chatKey || t("ov.unknownChat");
      }
      if (c.scope === "c2c") return c.chatKey.replace(/^c2c:/, "") || t("ov.unknownChat");
      if (c.chatKey === "system:schedule") return t("ov.tokenSysSchedule");
      if (c.chatKey === "system:legacy") return t("ov.tokenSysLegacy");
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
        ])),

      h("div", { className: "qbot-ovStackBlock" },
        h("span", { className: "qbot-ovStackTitle" }, t("ov.tokenByScope")),
        stackedBar([
          { kind: "group", label: t("ov.scopeGroup"), value: group.total },
          { kind: "dm", label: t("ov.scopeDm"), value: c2c.total },
          { kind: "proactive", label: t("ov.tokenSysLabel"), value: system.total },
        ])),

      ts.chats.length
        ? h("ol", { className: "qbot-ovTokenChats" },
            ts.chats.map((c) => {
              const a = c[tokenPeriod] ?? ZERO_TOKEN_AGG;
              return h("li", { className: "qbot-ovTokenChat", key: c.chatKey },
                h("span", { className: "qbot-ovTokenChatName", title: c.chatKey }, chatName(c)),
                h("span", { className: "qbot-ovRankTag" }, scopeLabel(c.scope)),
                h("span", {
                  className: "qbot-ovTokenChatVal",
                  title: `${t("ov.tokenInput")} ${a.input} · ${t("ov.tokenOutput")} ${a.output} · ${t("ov.tokenCacheRead")} ${a.cacheRead} · ${t("ov.tokenCacheWrite")} ${a.cacheWrite} · ${t("ov.tokenReasoning")} ${a.reasoning}`,
                }, fmtTokens(a.total)));
            }))
        : h("div", { className: "qbot-ovEmpty" }, t("ov.tokenEmpty")));

    return card(t("ov.tokenTitle"), body, t("ov.tokenDesc"));
  })();

  const wsState = String(bot?.ws?.state ?? "idle");
  const wsLabel = ({
    idle: t("status.idle"),
    connecting: t("status.connectingShort"),
    connected: t("status.connected"),
    reconnecting: t("status.reconnecting"),
    closed: t("status.disconnectedShort"),
    error: t("status.error"),
  } as Record<string, string>)[wsState] ?? wsState;
  const lastConnect = bot?.ws?.lastConnectedAt
    ? new Date(Number(bot.ws.lastConnectedAt)).toLocaleString()
    : t("console.ovNever");
  const lastError = bot?.ws?.lastError ? String(bot.ws.lastError) : t("ov.none");

  // 配置摘要：全部取生效配置，缺失就走默认/跟随。
  const modelText = String(config.model ?? "").trim() || t("session.followDefaultModel");
  const quoteKey = QUOTE_LABEL_KEYS[String(config.quoteReply ?? "")] ?? "";
  const quoteText = quoteKey ? t(quoteKey) : String(config.quoteReply ?? t("ov.none"));
  const localeText = String(config.replyLocale ?? "zh") === "en" ? "English" : t("replyLocale.zh");
  const quota = Number(config.quotaPerDay ?? 0);
  const banned = Array.isArray(config.bannedWords) ? config.bannedWords.length : 0;
  const overrides = config.groupOverrides && typeof config.groupOverrides === "object"
    ? Object.keys(config.groupOverrides as Record<string, unknown>).length : 0;
  // 开关项取生效值（缺失走 meta.ts 的 def），补满摘要网格最后一行两位。
  const onOffText = (v: boolean) => t(v ? "ov.enabled" : "ov.disabled");
  const fullReplyText = onOffText(Boolean(config.groupFullReply ?? true));
  const respondBotsText = onOffText(Boolean(config.respondToBots ?? false));

  // 消息构成卡片：上半消息收发占比（收发类型 + 群私来源），下半磁盘占用占比 + 各类大小。
  const sk = archiveStorageKinds;
  const composeCard = card(t("ov.composeTitle"),
    h("div", { className: "qbot-ovCompose" },
      h("div", { className: "qbot-ovStackBlock" },
        h("span", { className: "qbot-ovStackTitle" }, t("ov.composeByKind")),
        stackedBar([
          { kind: "inbound", label: t("ov.kindInbound"), value: archiveKinds.inbound },
          { kind: "reply", label: t("ov.kindReply"), value: archiveKinds.reply },
          { kind: "proactive", label: t("ov.kindProactive"), value: archiveKinds.proactive },
        ])),
      h("div", { className: "qbot-ovStackBlock" },
        h("span", { className: "qbot-ovStackTitle" }, t("ov.composeByScope")),
        stackedBar([
          { kind: "group", label: t("ov.scopeGroupMsgs"), value: archiveScopes.group },
          { kind: "dm", label: t("ov.scopeDmMsgs"), value: archiveScopes.c2c },
        ])),
      h("div", { className: "qbot-ovStackBlock" },
        h("span", { className: "qbot-ovStackTitle" }, t("ov.composeByStorage")),
        stackedBar([
          { kind: "inbound", label: t("ov.storageMessages"), value: sk.messages },
          { kind: "reply", label: t("ov.storageImages"), value: sk.images },
          { kind: "dm", label: t("ov.storageVideos"), value: sk.videos },
          { kind: "proactive", label: t("ov.storageFiles"), value: sk.files },
        ], fmtBytes)),
      h("div", { className: "qbot-ovCardFacts" },
        fact(t("ov.archiveBytes"), fmtBytes(archiveBytes)),
        fact(t("ov.archiveFiles"), String(archiveFiles)))),
    t("ov.composeDesc"));

  return h("div", { className: "qbot-ovPane" },
    h("div", { className: "qbot-consoleMetricGrid qbot-ovMetricGrid" },
      metric(t("ov.today"), today, "", fmt("ov.totalSub", String(counters.received ?? 0))),
      metric(t("stats.passive"), passive, "success", fmt("console.ovShare", replyShare(passive))),
      metric(t("stats.proactive"), proactive, "", fmt("console.ovShare", replyShare(proactive))),
      metric(t("stats.pendingQueue"), pending, pending > 0 ? "warning" : "", pending > 0 ? t("console.ovWaiting") : t("console.ovClear")),
      metric(t("ov.sessionsActive"), boundSessions, "", fmt("ov.sessionsSub", String(counters.sessions ?? 0))),
      metric(t("ov.buffered"), bufferedTotal, "", fmt("ov.bufferGroups", String(buffers.length))),
      metric(t("ov.archiveTotal"), archiveTotal, "", fmt("ov.archiveSub", String(archiveChats))),
      metric(t("ov.scheduleTotal"), scheduleTotal, "", fmt("ov.scheduleSub", String(scheduleEnabled)))),

    h("div", { className: "qbot-consoleChart qbot-ovTrendCard" },
      h("div", { className: "qbot-ovChartHead" },
        h("div", null,
          h("strong", null, t("ov.chartTitle")),
          h("span", null, total > 0
            ? fmt("ov.rangeTotal", rangeLabel, String(total))
            : t("ov.empty"))),
        h("div", { className: "qbot-ovRange", role: "group", "aria-label": t("ov.chartTitle") },
          RANGES.map((r) => h("button", {
            key: r.id,
            type: "button",
            className: `qbot-ovRangeBtn${range === r.id ? " is-active" : ""}`,
            "aria-pressed": range === r.id,
            onClick: () => setRange(r.id),
          }, t(r.key))))),
      h(TrendChart, { points, range, key: range }),
      h("div", { className: "qbot-ovChartStats" },
        fact(t("ov.avg"), String(avg)),
        fact(t("ov.peak"), fmt("ov.peakAt", peak.label, String(peak.value))),
        fact(t("ov.today"), String(today)),
        fact(t("ov.vsYesterday"),
          delta > 0 ? fmt("ov.up", String(delta)) : delta < 0 ? fmt("ov.down", String(-delta)) : t("ov.flat"),
          delta > 0 ? "success" : delta < 0 ? "error" : ""))),

    h("div", { className: "qbot-ovCards" },
      card(t("ov.runtime"),
        h("div", { className: "qbot-ovCardFacts" },
          fact(t("console.ovConnect"), wsLabel, wsState === "connected" ? "success" : wsState === "error" || wsState === "closed" ? "error" : ""),
          fact(t("console.ovLastConnect"), lastConnect),
          fact(t("ov.appId"), bot?.appIdMasked ?? "—"),
          fact(t("ov.status"), bot?.enabled ? t("ov.enabled") : t("ov.disabled"), bot?.enabled ? "success" : "error"),
          fact(t("ov.botRole"), bot?.primary ? t("ov.primaryBot") : t("ov.secondaryBot")),
          fact(t("console.ovGroups"), String(groupCount)),
          fact(t("stats.errors"), String(errors), errors > 0 ? "error" : ""),
          fact(t("ov.lastError"), lastError, bot?.ws?.lastError ? "error" : ""))),
      card(t("ov.config"),
        h("div", { className: "qbot-ovCardFacts" },
          fact(t("session.model"), modelText),
          fact(t("policy.quoteScope"), quoteText),
          fact(t("replyLocale.labelShort"), localeText),
          fact(t("quota.daily"), quota > 0 ? String(quota) : t("quota.unlimitedZero")),
          fact(t("feature.bannedWords"), banned > 0 ? fmt("ov.bannedCount", String(banned)) : t("ov.none")),
          fact(t("group.title"), overrides > 0 ? fmt("ov.overrideCount", String(overrides)) : t("ov.none")),
          fact(t("policy.fullGroupReply"), fullReplyText),
          fact(t("policy.respondBots"), respondBotsText)))),
    h("div", { className: "qbot-ovCards" },
      composeCard,
      rankCard),
    h("div", { className: "qbot-ovTokenRow" }, tokenCard));
}