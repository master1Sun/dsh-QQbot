/**
 * 归档插件概览区块：归档消息指标与两张归档卡（消息构成 / 群活跃排行）。
 */
import * as React from "react";
import {
  OvCard,
  OvFact,
  OvMetric,
  OvStackedBar,
  fmt,
  formatTime,
  h,
  loadChatNames,
  t,
  useGroupInfos,
  val,
  type FeatureViewProps,
} from "@sunjuntao/dsh-qqbot";

interface ArchiveStatsData {
  total: number;
  chats: number;
  kinds: { inbound: number; reply: number; proactive: number };
  scopes: { group: number; c2c: number };
  storageKinds: { messages: number; images: number; videos: number; files: number };
  bytes: number;
  files: number;
  topChats: Array<{
    chat: string;
    scope: "group" | "c2c";
    name: string;
    count: number;
    kinds?: { inbound: number; reply: number; proactive: number };
    lastAt?: string;
  }>;
}

let cache: { key: string; data: ArchiveStatsData } | null = null;
const inflight = new Map<string, Promise<ArchiveStatsData | null>>();

/** 拉取归档统计；同一机器人的并发请求合并。 */
function fetchArchiveStats(rpcCall: FeatureViewProps["rpcCall"], appId: string): Promise<ArchiveStatsData | null> {
  const key = appId || "";
  let pending = inflight.get(key);
  if (!pending) {
    pending = Promise.resolve(rpcCall("archive.stats", appId ? { appId } : {}))
      .then((res) => {
        if (!res.ok) return null;
        const v = val(res) ?? {};
        const data: ArchiveStatsData = {
          total: Number(v.total ?? 0),
          chats: Number(v.chats ?? 0),
          kinds: v.kinds ?? { inbound: 0, reply: 0, proactive: 0 },
          scopes: v.scopes ?? { group: 0, c2c: 0 },
          storageKinds: v.storageKinds ?? { messages: 0, images: 0, videos: 0, files: 0 },
          bytes: Number(v.bytes ?? 0),
          files: Number(v.files ?? 0),
          topChats: Array.isArray(v.topChats) ? v.topChats : [],
        };
        cache = { key, data };
        return data;
      })
      .catch(() => null)
      .finally(() => { inflight.delete(key); });
    inflight.set(key, pending);
  }
  return pending;
}

/** 归档统计订阅钩子。 */
function useArchiveStats(rpcCall: FeatureViewProps["rpcCall"], appId: string): ArchiveStatsData | null {
  const key = appId || "";
  const [data, setData] = React.useState<ArchiveStatsData | null>(() => (cache && cache.key === key ? cache.data : null));
  React.useEffect(() => {
    let alive = true;
    void fetchArchiveStats(rpcCall, appId).then((next) => {
      if (alive && next) setData(next);
    });
    return () => { alive = false; };
  }, [rpcCall, appId]);
  return data;
}

export function ArchiveMetric(props: FeatureViewProps) {
  const stats = useArchiveStats(props.rpcCall, props.appId);
  return h(OvMetric, {
    label: t("ov.archiveTotal"),
    value: stats?.total ?? 0,
    sub: fmt("ov.archiveSub", String(stats?.chats ?? 0)),
    tone: "",
  });
}

function fmtBytes(bytes: number): string {
  if (bytes <= 0) return "0 B";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/** 最近活跃的短日期（上海时区 MM-DD）。 */
function fmtDay(raw?: string): string {
  if (!raw) return "—";
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return "—";
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Shanghai", month: "2-digit", day: "2-digit" }).format(d);
}

export function ArchiveOverviewCards(props: FeatureViewProps) {
  const { rpcCall, appId } = props;
  const stats = useArchiveStats(rpcCall, appId);
  const topChats = stats?.topChats ?? [];
  const [dmNames, setDmNames] = React.useState<Record<string, string>>({});
  const [chatNames, setChatNames] = React.useState<Record<string, string>>({});

  React.useEffect(() => {
    let alive = true;
    const payload = appId ? { appId } : {};
    void Promise.allSettled<any>([
      rpcCall("users.names", payload),
      loadChatNames(rpcCall, appId),
    ]).then(([namesRes, chatNamesRes]) => {
      if (!alive) return;
      if (namesRes.status === "fulfilled" && namesRes.value?.ok) {
        setDmNames((val(namesRes.value) ?? {}) as Record<string, string>);
      }
      if (chatNamesRes.status === "fulfilled" && chatNamesRes.value) {
        setChatNames(chatNamesRes.value as Record<string, string>);
      }
    });
    return () => { alive = false; };
  }, [rpcCall, appId]);

  const rankGroupIds = React.useMemo(() =>
    [...new Set(topChats.filter((c) => c.scope === "group" && c.chat.startsWith("group:")).map((c) => c.chat.slice(6)))],
  [topChats]);
  const groupInfos = useGroupInfos(rpcCall, appId ?? "", rankGroupIds);

  const rankName = (c: { chat: string; scope: "group" | "c2c"; name: string }): string => {
    if (chatNames[c.chat]) return chatNames[c.chat];
    if (c.scope === "group" && c.chat.startsWith("group:")) {
      return groupInfos[c.chat.slice(6)]?.group_name || c.name || t("ov.unknownChat");
    }
    if (c.scope === "c2c") {
      const openid = c.chat.replace(/^c2c:/, "");
      return c.name || dmNames[openid] || openid || t("ov.unknownChat");
    }
    return c.name || c.chat || t("ov.unknownChat");
  };

  const kinds = stats?.kinds ?? { inbound: 0, reply: 0, proactive: 0 };
  const scopes = stats?.scopes ?? { group: 0, c2c: 0 };
  const sk = stats?.storageKinds ?? { messages: 0, images: 0, videos: 0, files: 0 };

  const composeCard = h(OvCard, {
    title: t("ov.composeTitle"),
    desc: t("ov.composeDesc"),
    children: h("div", { className: "qbot-ovCompose" },
      h("div", { className: "qbot-ovStackBlock" },
        h("span", { className: "qbot-ovStackTitle" }, t("ov.composeByKind")),
        h(OvStackedBar, { segments: [
          { kind: "inbound", label: t("ov.kindInbound"), value: kinds.inbound },
          { kind: "reply", label: t("ov.kindReply"), value: kinds.reply },
          { kind: "proactive", label: t("ov.kindProactive"), value: kinds.proactive },
        ] })),
      h("div", { className: "qbot-ovStackBlock" },
        h("span", { className: "qbot-ovStackTitle" }, t("ov.composeByScope")),
        h(OvStackedBar, { segments: [
          { kind: "group", label: t("ov.scopeGroupMsgs"), value: scopes.group },
          { kind: "dm", label: t("ov.scopeDmMsgs"), value: scopes.c2c },
        ] })),
      h("div", { className: "qbot-ovStackBlock" },
        h("span", { className: "qbot-ovStackTitle" }, t("ov.composeByStorage")),
        h(OvStackedBar, { segments: [
          { kind: "inbound", label: t("ov.storageMessages"), value: sk.messages },
          { kind: "reply", label: t("ov.storageImages"), value: sk.images },
          { kind: "dm", label: t("ov.storageVideos"), value: sk.videos },
          { kind: "proactive", label: t("ov.storageFiles"), value: sk.files },
        ], format: fmtBytes })),
      h("div", { className: "qbot-ovCardFacts" },
        h(OvFact, { label: t("ov.archiveBytes"), value: fmtBytes(stats?.bytes ?? 0) }),
        h(OvFact, { label: t("ov.archiveFiles"), value: String(stats?.files ?? 0) }))),
  });

  const rankCard = h(OvCard, {
    title: t("ov.rankTitle"),
    desc: t("ov.rankDesc"),
    children: topChats.length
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
  });

  return h("div", { className: "qbot-ovCards" }, composeCard, rankCard);
}
