/**
 * 机器人管理页：一页管全部机器人。
 *
 * 合并了原来的两处入口，都是同一件事却分散在两处：
 *   1) 左栏竖排机器人列表（占 188px，与顶部菜单构成双层导航）；
 *   2) 「连接与移除」tab（启用/停用、设为主机器人、重连、移除 4 行）。
 * 现在统一成卡片列表：点卡片切当前机器人，卡片内 ⋯ 菜单放次级操作，末尾一张虚线卡添加。
 *
 * 只负责渲染；状态与 RPC 由 index.tsx 持有（机器人是全局状态，不该由本组件再拉一遍）。
 */
import { h, t } from "../i18n/index.js";
import { QqBotGlyph } from "../glyphs.js";
import type { BotInfo } from "../types.js";

export type BotTone = "success" | "warning" | "error" | "neutral";

export interface BotsPaneProps {
  bots: BotInfo[];
  currentAppId: string;
  stateOf: (bot: BotInfo) => { tone: BotTone; text: string };
  reconnecting: boolean;
  onSelect: (appId: string) => void;
  onAdd: () => void;
  onToggleEnabled: (bot: BotInfo, enabled: boolean) => void;
  onSetPrimary: (appId: string) => void;
  onRemove: (bot: BotInfo) => void;
  onReconnect: () => void;
}

/** 次级操作菜单：原生 details 实现，零额外状态，Esc/点外部关闭交给浏览器与全局点击。 */
function botMenu(props: BotsPaneProps, bot: BotInfo) {
  const isCurrent = bot.appId === props.currentAppId;
  const stop = (fn: () => void) => (ev: any) => {
    ev.preventDefault();
    ev.stopPropagation();
    fn();
  };
  return h("details", { className: "qbot-botMenu" },
    h("summary", { className: "qbot-botMenuBtn", "aria-label": t("common.note") }, "⋯"),
    h("div", { className: "qbot-botMenuList", role: "group" },
      !bot.primary
        ? h("button", {
            key: "primary", type: "button", className: "qbot-menuItem",
            onClick: stop(() => props.onSetPrimary(bot.appId)),
          }, t("conn.setPrimary"))
        : null,
      h("button", {
        key: "enable", type: "button", className: "qbot-menuItem",
        onClick: stop(() => props.onToggleEnabled(bot, !bot.enabled)),
      }, bot.enabled ? t("conn.disable") : t("conn.enable")),
      isCurrent
        ? h("button", {
            key: "retry", type: "button", className: "qbot-menuItem",
            disabled: props.reconnecting,
            onClick: stop(() => props.onReconnect()),
          }, props.reconnecting ? t("conn.checking") : t("conn.retry"))
        : null,
      h("button", {
        key: "remove", type: "button", className: "qbot-menuItem is-danger",
        onClick: stop(() => props.onRemove(bot)),
      }, t("conn.remove"))));
}

export function BotsPane(props: BotsPaneProps) {
  const pick = (appId: string) => () => {
    if (appId !== props.currentAppId) props.onSelect(appId);
  };
  return h("div", { className: "qbot-bots" },
    h("div", { className: "qbot-botCards" },
      ...props.bots.map((bot) => {
        const st = props.stateOf(bot);
        const current = bot.appId === props.currentAppId;
        return h("div", {
          key: bot.appId,
          className: `qbot-botCard${current ? " is-current" : ""}${bot.primary ? " is-primary" : ""}`,
          role: "button",
          tabIndex: 0,
          "aria-pressed": current ? "true" : "false",
          title: `${bot.primary ? `${t("status.primaryBot")} · ` : ""}${bot.appIdMasked} · ${st.text}`,
          onClick: pick(bot.appId),
          onKeyDown: (ev: any) => {
            if (ev.key === "Enter" || ev.key === " ") {
              ev.preventDefault();
              pick(bot.appId)();
            }
          },
        },
          // 主机器人：右上角一枚金色小标记（与左栏同一套语言）
          bot.primary
            ? h("span", {
                className: "qbot-primaryMark",
                title: t("status.primaryBot"),
                "aria-label": t("status.primaryBot"),
                role: "img",
              })
            : null,
          h("span", { className: "qbot-botAvatar", "aria-hidden": "true" },
            h(QqBotGlyph, { className: "qbot-botGlyph", uid: `bot-${bot.appId}` })),
          h("div", { className: "qbot-botMain" },
            h("div", { className: "qbot-botNameRow" },
              h("span", { className: "qbot-botName" }, bot.appIdMasked)),
            h("span", { className: "qbot-botMeta" },
              bot.enabled ? t("conn.enable") : t("status.disabled"))),
          h("span", { className: "qbot-botState" },
            h("i", { className: "qbot-stateDot", "data-tone": st.tone, "aria-hidden": "true" }),
            st.text),
          botMenu(props, bot));
      }),
      h("button", { type: "button", className: "qbot-addCard", onClick: () => props.onAdd() },
        h("span", { className: "qbot-addCardPlus", "aria-hidden": "true" }, "＋"),
        t("list.addBot"))));
}