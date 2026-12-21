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
import { val } from "../ui.js";
import { useGroupInfos } from "../group-info.js";

type Range = "24h" | "7d" | "30d";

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

  // 归档消息总数 / 定时任务条数：这两项不在 BotInfo 里，进页面按需拉一次。
  const [archiveTotal, setArchiveTotal] = React.useState(0);
  const [archiveChats, setArchiveChats] = React.useState(0);
  const [topChats, setTopChats] = React.useState<Array<{ chat: string; scope: "group" | "c2c"; name: string; count: number }>>([]);
  const [scheduleTotal, setScheduleTotal] = React.useState(0);
  const [scheduleEnabled, setScheduleEnabled] = React.useState(0);
  React.useEffect(() => {
    let alive = true;
    const payload = appId ? { appId } : {};
    void Promise.allSettled([
      rpcCall("archive.stats", payload),
      rpcCall("schedule.list", payload),
    ]).then(([archRes, schedRes]) => {
      if (!alive) return;
      if (archRes.status === "fulfilled" && archRes.value.ok) {
        const v = val(archRes.value) ?? {};
        setArchiveTotal(Number(v.total ?? 0));
        setArchiveChats(Number(v.chats ?? 0));
        setTopChats(Array.isArray(v.topChats) ? v.topChats : []);
      }
      if (schedRes.status === "fulfilled" && schedRes.value.ok) {
        const v = val(schedRes.value) ?? {};
        const list = Array.isArray(v.schedules) ? v.schedules : [];
        setScheduleTotal(list.length);
        setScheduleEnabled(list.filter((e: any) => e?.enabled !== false).length);
      }
    });
    return () => { alive = false; };
  }, [rpcCall, appId]);

  // 群活跃排行的群名补齐：topChats 的 chat 是 group:<openid>，走共享群资料缓存。
  const rankGroupIds = React.useMemo(() =>
    topChats.filter((c) => c.scope === "group" && c.chat.startsWith("group:")).map((c) => c.chat.slice(6)),
    [topChats]);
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

  const card = (title: string, body: any) =>
    h("section", { className: "qbot-ovCard" },
      h("div", { className: "qbot-ovCardHead" }, h("strong", null, title)),
      body);

  /** 群活跃排行：归档统计里的 topChats，群名走共享群资料缓存，缺失回退到 chat 键。 */
  const rankCard = card(t("ov.rankTitle"),
    topChats.length
      ? h("ol", { className: "qbot-ovRank" },
          topChats.map((c, i) =>
            h("li", { className: "qbot-ovRankRow", key: c.chat },
              h("span", { className: "qbot-ovRankNo" }, String(i + 1)),
              h("span", { className: "qbot-ovRankName", title: c.chat }, rankName(c)),
              h("span", { className: "qbot-ovRankTag" },
                c.scope === "group" ? t("ov.scopeGroup") : t("ov.scopeDm")),
              h("strong", { className: "qbot-ovRankCount" }, String(c.count)))))
      : h("div", { className: "qbot-ovEmpty" }, t("ov.empty")));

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
          fact(t("policy.respondBots"), respondBotsText))),
      rankCard));
}