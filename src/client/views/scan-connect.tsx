/**
 * 设置菜单「QQ 机器人」分区（settings.section，id = qqbot）。
 *
 * 定位：跟左侧栏的完整工作台是两个入口、同一份宿主状态。
 *   - 这里做：**机器人卡片列表**（含连接状态）、**添加**（扫码 / 手动两种）、**删除**；
 *   - 多机器人策略、群配置、归档、定时这些留给工作台，不重复。
 *
 * 交互约定：
 *   - 没有机器人时，「添加」卡片**常显**（页面上没别的可看）；
 *   - 有机器人时，「添加」卡片默认**收起**，点右上角「添加机器人」展开；
 *     扫码接通或手动保存成功后自动收起，新机器人以卡片出现在列表里。
 *
 * 硬约束（改之前先看）：
 *   1) 状态只读：挂载即拉一次 status，之后每 5 秒刷新；扫码期间 2 秒轮询二维码。
 *      设置面板切分区就会卸载本组件，这些定时器必须都在 cleanup 里清掉，
 *      否则残留的 setInterval 会一直往宿主打 RPC。
 *   2) 删除是不可恢复操作，必须先过自定义确认框（ConfirmHost 在本分区内也挂一份）。
 *   3) 手动填写只在这张卡片里「新建」机器人；修改已有凭据去工作台，免得两处都能改、
 *      谁也说不清最后那次是谁覆盖的。
 *   4) 文案全走 i18n；模块顶层不得求值 t()（会冻结语言）。
 */
import * as React from "react";
import { fmt, h, t } from "../i18n/index.js";
import type { BotsData, BotInfo, QrSnapshot, RpcCall, Tone } from "../types.js";
import { PrimaryCrown, QqBotGlyph, QqLogoGlyph } from "../glyphs.js";
import {
  ConfirmHost,
  Field,
  StateLabel,
  TextInput,
  confirmDlg,
  errText,
  formatRemaining,
  formatTime,
  val,
} from "../ui.js";

/** 二维码有效期：与宿主 bind task 实测一致（3 分钟，过期自动换码）。 */
const QR_TTL_MS = 3 * 60_000;
/** 扫码期间的轮询间隔（对齐添加机器人页）。 */
const QR_POLL_MS = 2_000;
/** 连接状态的刷新间隔：设置页常驻可见，5 秒足够新鲜又不至于打爆 RPC。 */
const STATUS_POLL_MS = 5_000;

/** websocket 状态 → 文案键（与概览页共用同一套说法，不另起一套词）。 */
const WS_LABEL_KEYS: Record<string, string> = {
  idle: "status.idle",
  connecting: "status.connectingShort",
  connected: "status.connected",
  reconnecting: "status.reconnecting",
  closed: "status.disconnectedShort",
  error: "status.error",
};

function wsTone(state: string): Tone {
  if (state === "connected") return "success";
  if (state === "error" || state === "closed") return "error";
  if (state === "connecting" || state === "reconnecting") return "warning";
  return "neutral";
}

/** 「添加」卡片的两种接入方式（与工作台添加页同一套分段 Tab）。 */
type AddTab = "qr" | "manual";

export function ScanConnectSection(props: { rpcCall: RpcCall; close?: () => void }) {
  const { rpcCall } = props;
  const [data, setData] = React.useState<BotsData | null>(null);
  const [readError, setReadError] = React.useState("");
  const [actionError, setActionError] = React.useState("");
  const [qr, setQr] = React.useState<QrSnapshot | null>(null);
  const [now, setNow] = React.useState(() => Date.now());
  /** 成功回执（扫码 / 手动共用一条：把「刚才干了啥」说清楚）。 */
  const [receipt, setReceipt] = React.useState("");
  /** 「添加」卡片是否手动展开（没有机器人时无论如何都展开，见 showAdd）。 */
  const [addOpen, setAddOpen] = React.useState(false);
  const [tab, setTab] = React.useState<AddTab>("qr");
  const [manual, setManual] = React.useState({ appId: "", appSecret: "" });
  const [saving, setSaving] = React.useState(false);
  /** 平台资料（头像 + 昵称），按 appId 从 platform.selfInfo 拉取一次。 */
  const [selfInfos, setSelfInfos] = React.useState<Record<string, { name?: string; avatar?: string }>>({});
  const selfRequested = React.useRef(new Set<string>());
  /** 头像链接失效时回退默认机器人图标。 */
  const [brokenAvatars, setBrokenAvatars] = React.useState<Record<string, boolean>>({});

  const refresh = React.useCallback(async () => {
    try {
      const res = await rpcCall("status");
      if (res.ok) {
        setData((val(res) ?? null) as BotsData | null);
        setReadError("");
      } else {
        setReadError(errText(res.error) || t("common.statusReadFailed"));
      }
    } catch (error) {
      setReadError(error instanceof Error ? error.message : String(error));
    }
  }, [rpcCall]);

  // 连接状态轮询：进分区就拉一次，之后按固定间隔刷新；卸载即停表。
  React.useEffect(() => {
    void refresh();
    const timer = setInterval(() => void refresh(), STATUS_POLL_MS);
    return () => clearInterval(timer);
  }, [refresh]);

  // 平台头像与昵称：每个 appId 只拉一次；失败时清掉标记，下一次状态刷新会重试。
  React.useEffect(() => {
    let alive = true;
    for (const bot of data?.bots ?? []) {
      if (selfRequested.current.has(bot.appId)) continue;
      selfRequested.current.add(bot.appId);
      void (async () => {
        try {
          const res = await rpcCall("platform.selfInfo", { appId: bot.appId });
          if (!res.ok) {
            if (alive) selfRequested.current.delete(bot.appId);
            return;
          }
          const info = val(res) as { name?: string; avatar?: string } | null;
          if (alive && info) setSelfInfos((prev) => ({ ...prev, [bot.appId]: info }));
        } catch {
          if (alive) selfRequested.current.delete(bot.appId);
        }
      })();
    }
    return () => { alive = false; };
  }, [data, rpcCall]);

  const qrPending = qr?.status === "pending";

  // 倒计时心跳：只在扫码进行中走表，驱动二维码进度条。
  React.useEffect(() => {
    if (!qrPending) return undefined;
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [qrPending]);

  // 扫码结果轮询：pending 期间每 2 秒问一次；拿到终态就停表。
  React.useEffect(() => {
    if (!qrPending) return undefined;
    let alive = true;
    const timer = setInterval(() => {
      void (async () => {
        const res = await rpcCall("qr.state");
        if (!alive || !res.ok) return;
        const snap = val(res) as QrSnapshot | null;
        if (!snap) return;
        setQr(snap);
        if (snap.status !== "success") return;
        // 接通即收「添加」卡片：新机器人会以卡片出现，这条回执负责交代结果。
        setReceipt(fmt("notice.qrLinked", snap.appId ?? ""));
        setAddOpen(false);
        await refresh();
      })();
    }, QR_POLL_MS);
    return () => {
      alive = false;
      clearInterval(timer);
    };
  }, [qrPending, rpcCall, refresh]);

  const openAdd = () => {
    setReceipt("");
    setActionError("");
    setAddOpen(true);
  };

  const startQr = async () => {
    setReceipt("");
    setActionError("");
    setNow(Date.now());
    const res = await rpcCall("qr.start");
    setQr((res.ok
      ? val(res)
      : { status: "failure", error: errText(res.error) }) as QrSnapshot);
  };

  const cancelQr = async () => {
    const res = await rpcCall("qr.cancel");
    setQr(res.ok ? (val(res) as QrSnapshot) : null);
  };

  /** 手动填写：两个字段都要，保存即启用（宿主侧写入凭据并热重建连接）。 */
  const saveManual = async () => {
    const appId = manual.appId.trim();
    const appSecret = manual.appSecret.trim();
    setReceipt("");
    setActionError("");
    if (!appId || !appSecret) {
      setActionError(t("sec.credsRequired"));
      return;
    }
    setSaving(true);
    try {
      const res = await rpcCall("credentials.save", { appId, appSecret });
      if (!res.ok) {
        setActionError(errText(res.error));
        return;
      }
      setManual({ appId: "", appSecret: "" });
      setReceipt(fmt("notice.credentialsSaved", appId));
      setAddOpen(false);
      await refresh();
    } finally {
      setSaving(false);
    }
  };

  /** 删除机器人：先确认再删，删完立刻回读列表（卡片消失就是最直接的反馈）。 */
  const removeBot = async (bot: BotInfo) => {
    setActionError("");
    setReceipt("");
    if (!(await confirmDlg({ message: fmt("conn.removeConfirm", bot.appIdMasked), danger: true }))) return;
    const res = await rpcCall("bots.remove", { appId: bot.appId });
    if (!res.ok) {
      setActionError(errText(res.error));
      return;
    }
    await refresh();
  };

  // ── 机器人卡片 ──────────────────────────────────────────────────────────────
  const bots = data?.bots ?? [];
  /** 有机器人时「添加」卡片收起；没机器人时常显（页面上没别的可看）。 */
  const showAdd = addOpen || bots.length === 0;

  const fact = (label: string, value: string, tone?: Tone) =>
    h("div", { className: "qbot-secFact", key: label, "data-tone": tone },
      h("span", null, label),
      h("strong", { title: value }, value));

  const botCard = (bot: BotInfo) => {
    const wsState = String(bot.ws?.state ?? "idle");
    const tone: Tone = bot.enabled ? wsTone(wsState) : "neutral";
    const text = bot.enabled
      ? t(WS_LABEL_KEYS[wsState] ?? wsState)
      : t("status.disabled");
    const info = selfInfos[bot.appId];
    const nickname = info?.name?.trim() ?? "";
    const displayName = bot.name?.trim() || nickname || bot.appIdMasked;
    const avatar = info?.avatar ?? "";
    const sourceText = bot.source === "qr" ? t("sec.sourceQr") : t("sec.sourceManual");
    return h("article", { className: `qbot-secBot${bot.enabled ? "" : " is-disabled"}`, key: bot.appId },
      h("div", { className: "qbot-secBotProfile" },
        h("span", { className: "qbot-secAvatar" },
          avatar && !brokenAvatars[bot.appId]
            ? h("img", {
                className: "qbot-secAvatarImg",
                src: avatar,
                alt: "",
                loading: "lazy",
                referrerPolicy: "no-referrer",
                onError: () => setBrokenAvatars((prev) => ({ ...prev, [bot.appId]: true })),
              })
            : h(QqBotGlyph, { className: "qbot-secAvatarGlyph" }),
          bot.primary
            ? h(PrimaryCrown, { className: "qbot-primaryMark", title: t("status.primaryBot") })
            : null),
        h("div", { className: "qbot-secBotIdentity" },
          h("div", { className: "qbot-secBotNameRow" },
            h("strong", { className: "qbot-secBotName" }, displayName),
            bot.primary ? h("span", { className: "qbot-secBotRole" }, t("status.primaryBot")) : null),
          h("div", { className: "qbot-secBotSub" },
            StateLabel({ tone, text, busy: bot.enabled && (wsState === "connecting" || wsState === "reconnecting") }),
            nickname && displayName !== nickname
              ? h("span", { className: "qbot-secBotNick" }, nickname)
              : null))),
      h("div", { className: "qbot-secFacts" },
        fact(t("ov.appId"), bot.appIdMasked),
        fact(t("sec.source"), sourceText),
        nickname ? fact(t("sec.nickname"), nickname) : null,
        fact(t("console.ovLastConnect"),
          bot.ws?.lastConnectedAt ? formatTime(bot.ws.lastConnectedAt) : t("console.ovNever")),
        bot.ws?.lastError ? fact(t("sec.lastError"), String(bot.ws.lastError), "error") : null),
      h("div", { className: "qbot-secBotFoot" },
        h("button", {
          className: "qbot-btn qbot-btnDanger",
          type: "button",
          title: t("conn.removeHint"),
          onClick: () => void removeBot(bot),
        }, t("common.delete"))));
  };

  // ── 添加卡片（扫码 / 手动） ────────────────────────────────────────────────
  const qrRemaining = qrPending && qr?.expiresAt ? Math.max(0, qr.expiresAt - now) : 0;
  const qrProgress = Math.round(Math.min(1, qrRemaining / QR_TTL_MS) * 100);
  /** pending 但图片还没到位：SDK 正在自动换下一张。 */
  const qrRefreshing = Boolean(qrPending && !qr?.qrCodeDataUrl);
  const qrStatusText = qr?.status === "success" ? t("qr.linked")
    : qr?.status === "failure" ? t("qr.failed")
      : qrRefreshing ? t("qr.refreshing")
        : qrPending ? t("qr.waitingScan")
          : t("qr.notGenerated");
  const qrStatusTone: Tone = qr?.status === "success" ? "success"
    : qr?.status === "failure" ? "error"
      : qrPending ? "warning"
        : "neutral";

  const qrPane = h("div", { className: "qbot-qrColumn", key: "qr-pane" },
    h("div", { className: "qbot-qrFrame" },
      qr?.qrCodeDataUrl
        ? h("img", { src: qr.qrCodeDataUrl, alt: t("qr.alt") })
        : h("div", { className: "qbot-qrPlaceholder" },
            h("span", { className: "qbot-qrPlaceholderIcon", "aria-hidden": "true" }, h(QqLogoGlyph)),
            h("strong", null, qrRefreshing ? t("qr.refreshingNow") : t("qr.noQrYet")),
            h("span", { className: "qbot-qrPlaceholderHint" },
              qrRefreshing ? t("qr.soonNewQr") : t("qr.clickGenerate")))),
    h("div", { className: "qbot-countdown" },
      h("div", { className: "qbot-countdownTop" },
        h("span", null, t("qr.validFor")),
        h("strong", null, qrPending && qr?.qrCodeDataUrl ? formatRemaining(qrRemaining) : "--:--")),
      h("div", {
        className: "qbot-progress",
        style: { "--qbot-progress": `${qrProgress}%` } as React.CSSProperties,
      }, h("span"))));

  const manualPane = h("div", { className: "qbot-secManual", key: "manual-pane" },
    h("p", { className: "qbot-hint" }, t("manual.intro")),
    h("div", { className: "qbot-credentialForm qbot-secForm" },
      Field({ label: "AppID" }, TextInput({
        value: manual.appId,
        placeholder: t("manual.appIdPlaceholder"),
        autoComplete: "off",
        spellCheck: false,
        onChange: (ev: any) => setManual({ ...manual, appId: ev.target.value }),
      })),
      Field({ label: "AppSecret" }, TextInput({
        type: "password",
        value: manual.appSecret,
        placeholder: t("manual.appSecretPlaceholder"),
        autoComplete: "off",
        onChange: (ev: any) => setManual({ ...manual, appSecret: ev.target.value }),
      }))));

  /** 分段 Tab：同一张卡片里切换两种接入方式（有机器人时也可以手动补一个）。 */
  const tabButton = (id: AddTab, label: string) =>
    h("button", {
      key: id,
      type: "button",
      role: "tab",
      "aria-selected": tab === id,
      onClick: () => { setTab(id); setActionError(""); },
    }, label);

  // 按钮行按当前方式给：扫码给「生成 / 取消」，手动给「保存并启用」；「收起」两种都有。
  const addActions = h("div", { className: "qbot-qrActions", key: "actions" },
    tab === "qr"
      ? [
          h("button", {
            key: "gen",
            className: "qbot-btn qbot-btnPrimary",
            type: "button",
            onClick: () => void startQr(),
          }, qrPending ? t("qr.regenerate") : t("qr.generate")),
          qrPending
            ? h("button", { key: "cancel", className: "qbot-btn", type: "button", onClick: () => void cancelQr() }, t("qr.cancelScan"))
            : null,
        ]
      : h("button", {
          key: "save",
          className: "qbot-btn qbot-btnPrimary",
          type: "button",
          disabled: saving,
          onClick: () => void saveManual(),
        }, t("manual.saveAndEnable")),
    // 有机器人时这张卡片是「按需展开」的，收起入口必须给，否则只能刷新页面才能收。
    bots.length > 0
      ? h("button", { key: "collapse", className: "qbot-btn", type: "button", onClick: () => setAddOpen(false) }, t("sec.collapseAdd"))
      : null);

  const addCard = h("section", { className: "qbot-secCard", key: "add" },
    h("div", { className: "qbot-secCardHead" },
      h("strong", null, t("sec.addBot")),
      tab === "qr" ? StateLabel({ tone: qrStatusTone, text: qrStatusText }) : null),
    h("div", { className: "qbot-secCardBody" },
      h("div", { className: "qbot-segTabs", role: "tablist" },
        tabButton("qr", t("qr.tabScan")),
        tabButton("manual", t("qr.tabManual"))),
      tab === "qr" ? qrPane : manualPane,
      tab === "qr" && qr?.status === "failure"
        ? h("p", { className: "qbot-secError" }, qr.error ?? t("qr.failed"))
        : null,
      addActions,
      tab === "qr" ? h("p", { className: "qbot-hint" }, t("qr.note1")) : null,
      // 手动填写只留「凭据不校验」这一条：IP 白名单那套说明在设置页太吵（工作台添加页仍有全文）。
      tab === "manual" ? h("p", { className: "qbot-hint" }, t("manual.note2")) : null,
      // 还没有机器人时，先答一句「扫完会发生什么」。
      tab === "qr" && bots.length === 0 ? h("p", { className: "qbot-hint" }, t("sec.emptyHint")) : null));

  return h("section", { className: "qbot-sec", "aria-label": t("app.settingsTitle") },
    h("header", { className: "qbot-secHead" },
      h("div", { className: "qbot-secHeadText" },
        h("h2", null, t("app.title")),
        h("p", null, t("app.subtitle"))),
      // 添加卡片已经展开时按钮没有意义，收起来（等价于「已就位」）。
      showAdd ? null : h("button", {
        className: "qbot-btn qbot-btnPrimary",
        type: "button",
        onClick: openAdd,
      }, t("sec.addBot"))),

    receipt ? h("p", { className: "qbot-secLinked" }, receipt) : null,
    actionError ? h("p", { className: "qbot-secError", role: "alert" }, actionError) : null,
    readError ? h("p", { className: "qbot-secError", role: "alert" }, readError) : null,

    bots.length > 0 ? h("div", { className: "qbot-secBots" }, bots.map(botCard)) : null,

    showAdd ? addCard : null,

    // 删除确认框：本分区自带一份（工作台那份在主区，设置面板里拿不到）。
    h(ConfirmHost, { key: "confirm" }));
}