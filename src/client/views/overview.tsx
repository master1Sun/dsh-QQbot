/**
 * 概览：这台机器人此刻的收发与运行概况。
 *
 * 基础区块：六个指标、收到消息曲线、运行状态与配置摘要；
 * 功能插件区块由插件客户端模块自行注册（归档统计、定时任务指标、Token 用量等）。
 */
import * as React from "react";
import { fmt, h, t } from "../i18n/index.js";
import { OvCard, OvFact, OvMetric } from "../overview-kit.js";
import {
  getOverviewMetricContributions,
  getOverviewSectionContributions,
  useFeatureUiVersion,
  type FeatureViewProps,
} from "../registry.js";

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

/** 面积折线图。 */
function TrendChart(props: { points: Point[]; range: Range }) {
  const { points, range } = props;
  const [hover, setHover] = React.useState<number | null>(null);
  const count = points.length;
  const W = 1000;
  const H = 100;
  const TOP = 8;
  const max = Math.max(1, ...points.map((p) => p.value));
  const x = (i: number) => ((i + 0.5) / count) * W;
  const y = (v: number) => H - (v / max) * (H - TOP);
  const line = points
    .map((p, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)} ${y(p.value).toFixed(1)}`)
    .join(" ");
  const first = points[0]?.value ?? 0;
  const last = points[count - 1]?.value ?? 0;
  const area = `M0 ${y(first).toFixed(1)} L${x(0).toFixed(1)} ${y(first).toFixed(1)}`
    + line.replace(/^M[^ ]+ [^ ]+/, "")
    + ` L${W} ${y(last).toFixed(1)} L${W} ${H} L0 ${H} Z`;
  const peak = Math.max(...points.map((p) => p.value));
  const peakIndex = points.findIndex((p) => p.value === peak);
  const hovered = hover !== null ? points[hover] : null;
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

export function OverviewPane(props: FeatureViewProps) {
  useFeatureUiVersion();
  const { bot, groupCount } = props;
  const counters = bot?.counters ?? { received: 0, sessions: 0, replies: 0, proactive: 0, errors: 0 };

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

  const modelText = String(config.model ?? "").trim() || t("session.followDefaultModel");
  const quoteKey = QUOTE_LABEL_KEYS[String(config.quoteReply ?? "")] ?? "";
  const quoteText = quoteKey ? t(quoteKey) : String(config.quoteReply ?? t("ov.none"));
  const localeText = String(config.replyLocale ?? "zh") === "en" ? "English" : t("replyLocale.zh");
  const quota = Number(config.quotaPerDay ?? 0);
  const banned = Array.isArray(config.bannedWords) ? config.bannedWords.length : 0;
  const overrides = config.groupOverrides && typeof config.groupOverrides === "object"
    ? Object.keys(config.groupOverrides as Record<string, unknown>).length : 0;
  const onOffText = (v: boolean) => t(v ? "ov.enabled" : "ov.disabled");
  const fullReplyText = onOffText(Boolean(config.groupFullReply ?? true));
  const respondBotsText = onOffText(Boolean(config.respondToBots ?? false));

  const metricContribs = getOverviewMetricContributions();
  const sectionContribs = getOverviewSectionContributions();

  return h("div", { className: "qbot-ovPane" },
    h("div", { className: "qbot-consoleMetricGrid qbot-ovMetricGrid" },
      h(OvMetric, {
        key: "today", label: t("ov.today"), value: today,
        sub: fmt("ov.totalSub", String(counters.received ?? 0)), tone: "",
      }),
      h(OvMetric, {
        key: "passive", label: t("stats.passive"), value: passive,
        sub: fmt("console.ovShare", replyShare(passive)), tone: "success",
      }),
      h(OvMetric, {
        key: "proactive", label: t("stats.proactive"), value: proactive,
        sub: fmt("console.ovShare", replyShare(proactive)), tone: "",
      }),
      h(OvMetric, {
        key: "pending", label: t("stats.pendingQueue"), value: pending,
        sub: pending > 0 ? t("console.ovWaiting") : t("console.ovClear"),
        tone: pending > 0 ? "warning" : "",
      }),
      h(OvMetric, {
        key: "sessions", label: t("ov.sessionsActive"), value: boundSessions,
        sub: fmt("ov.sessionsSub", String(counters.sessions ?? 0)), tone: "",
      }),
      h(OvMetric, {
        key: "buffered", label: t("ov.buffered"), value: bufferedTotal,
        sub: fmt("ov.bufferGroups", String(buffers.length)), tone: "",
      }),
      ...metricContribs.map((item) => h(item.render, { key: item.id, ...props }))),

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
        h(OvFact, { label: t("ov.avg"), value: String(avg) }),
        h(OvFact, { label: t("ov.peak"), value: fmt("ov.peakAt", peak.label, String(peak.value)) }),
        h(OvFact, { label: t("ov.today"), value: String(today) }),
        h(OvFact, {
          label: t("ov.vsYesterday"),
          value: delta > 0 ? fmt("ov.up", String(delta)) : delta < 0 ? fmt("ov.down", String(-delta)) : t("ov.flat"),
          tone: delta > 0 ? "success" : delta < 0 ? "error" : "",
        }))),

    h("div", { className: "qbot-ovCards" },
      h(OvCard, {
        title: t("ov.runtime"),
        children: h("div", { className: "qbot-ovCardFacts" },
          h(OvFact, { label: t("console.ovConnect"), value: wsLabel, tone: wsState === "connected" ? "success" : wsState === "error" || wsState === "closed" ? "error" : "" }),
          h(OvFact, { label: t("console.ovLastConnect"), value: lastConnect }),
          h(OvFact, { label: t("ov.appId"), value: bot?.appIdMasked ?? "—" }),
          h(OvFact, { label: t("ov.status"), value: bot?.enabled ? t("ov.enabled") : t("ov.disabled"), tone: bot?.enabled ? "success" : "error" }),
          h(OvFact, { label: t("ov.botRole"), value: bot?.primary ? t("ov.primaryBot") : t("ov.secondaryBot") }),
          h(OvFact, { label: t("console.ovGroups"), value: String(groupCount) }),
          h(OvFact, { label: t("stats.errors"), value: String(errors), tone: errors > 0 ? "error" : "" }),
          h(OvFact, { label: t("ov.lastError"), value: lastError, tone: bot?.ws?.lastError ? "error" : "" })),
      }),
      h(OvCard, {
        title: t("ov.config"),
        children: h("div", { className: "qbot-ovCardFacts" },
          h(OvFact, { label: t("session.model"), value: modelText }),
          h(OvFact, { label: t("policy.quoteScope"), value: quoteText }),
          h(OvFact, { label: t("replyLocale.labelShort"), value: localeText }),
          h(OvFact, { label: t("quota.daily"), value: quota > 0 ? String(quota) : t("quota.unlimitedZero") }),
          h(OvFact, { label: t("feature.bannedWords"), value: banned > 0 ? fmt("ov.bannedCount", String(banned)) : t("ov.none") }),
          h(OvFact, { label: t("group.title"), value: overrides > 0 ? fmt("ov.overrideCount", String(overrides)) : t("ov.none") }),
          h(OvFact, { label: t("policy.fullGroupReply"), value: fullReplyText }),
          h(OvFact, { label: t("policy.respondBots"), value: respondBotsText })),
      })),

    ...sectionContribs.map((item) => h(item.render, { key: item.id, ...props })));
}
