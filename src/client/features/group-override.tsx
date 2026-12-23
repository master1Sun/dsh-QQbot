/**
 * 群插件「按群配置」页：群卡片墙与按群覆盖编辑。
 */
import * as React from "react";
import {
  confirmDlg,
  fmt,
  h,
  t,
  useGroupInfos,
  type FeatureViewProps,
} from "@sunjuntao/dsh-qqbot";
import { OverrideDialog } from "../dialogs/override-dialog.js";
import { cooldownLabel } from "../meta.js";
import { useGroupAutoReplies } from "./group-auto-replies.js";

export function GroupOverrideView(props: FeatureViewProps) {
  const { rpcCall, appId, form, saveField, flash, setNotice } = props;
  const [editing, setEditing] = React.useState<string | null>(null);
  const { map: autoReplies } = useGroupAutoReplies(rpcCall);

  const overrides = (form.groupOverrides && typeof form.groupOverrides === "object" && !Array.isArray(form.groupOverrides))
    ? form.groupOverrides as Record<string, Record<string, unknown>>
    : {};
  const overrideIds = Object.keys(overrides);
  const groupInfos = useGroupInfos(rpcCall, appId, overrideIds);

  const chipsOf = (openid: string, ov: Record<string, unknown>): string[] => {
    const parts: string[] = [];
    if (ov.chatMode === "direct") parts.push(t("session.chatModeDirect"));
    else if (ov.chatMode === "agent") parts.push(t("session.chatModeAgent"));
    if (ov.directHistoryMax !== undefined) parts.push(fmt("group.summaryDirectHistory", String(ov.directHistoryMax)));
    if (ov.groupFullReply !== undefined) parts.push(fmt("group.summaryFullReply", ov.groupFullReply ? t("sched.form.onShort") : t("sched.form.offShort")));
    if (ov.valueThreshold !== undefined) parts.push(fmt("group.summaryThreshold", String(ov.valueThreshold)));
    if (ov.atContextMessages !== undefined) parts.push(fmt("group.summaryContext", String(ov.atContextMessages)));
    if (ov.groupCooldownMs !== undefined) parts.push(fmt("group.summaryGroupCooldown", cooldownLabel(Number(ov.groupCooldownMs))));
    if (ov.senderCooldownMs !== undefined) parts.push(fmt("group.summarySenderCooldown", cooldownLabel(Number(ov.senderCooldownMs))));
    if (ov.replyChunkChars !== undefined) parts.push(fmt("group.summaryChunk", String(ov.replyChunkChars)));
    if (ov.maxRepliesPerMessage !== undefined) parts.push(fmt("group.summaryMaxReplies", String(ov.maxRepliesPerMessage)));
    if (ov.markdownReply !== undefined) parts.push(fmt("group.summaryMarkdown", ov.markdownReply ? t("sched.form.onShort") : t("sched.form.offShort")));
    if (ov.memoryEnabled !== undefined) parts.push(fmt("group.summaryMemory", ov.memoryEnabled ? t("sched.form.onShort") : t("sched.form.offShort")));
    if (Array.isArray(ov.bannedWords) && ov.bannedWords.length > 0) parts.push(fmt("group.summaryBannedWords", ov.bannedWords.length));
    const keywords = autoReplies[openid];
    if (Array.isArray(keywords) && keywords.length > 0) parts.push(fmt("group.summaryAutoReplies", String(keywords.length)));
    return parts;
  };

  const removeOverride = async (openid: string) => {
    if (!(await confirmDlg({ message: fmt("group.removeConfirm", `${openid.slice(0, 10)}…`), danger: true }))) return;
    const next: Record<string, Record<string, unknown>> = { ...overrides };
    delete next[openid];
    await saveField("groupOverrides", next);
  };

  if (editing !== null) {
    return h(OverrideDialog, {
      embedded: true,
      overrides,
      editOpenid: editing,
      rpcCall,
      appId,
      onClose: () => setEditing(null),
      onSave: async (next: Record<string, Record<string, unknown>>, openid: string) => {
        const r = await saveField("groupOverrides", next);
        if (!r.ok) return r;
        const short = `${openid.slice(0, 10)}${openid.length > 10 ? "…" : ""}`;
        if (next[openid]) {
          const saved = (r.data?.groupOverrides ?? {}) as Record<string, unknown>;
          if (!(openid in saved)) {
            const message = fmt("notice.groupOverrideSaveNoEffect", short);
            flash(message, "error");
            return { ok: false, error: message };
          }
        }
        setNotice(fmt("notice.groupOverrideSaved", short));
        setEditing(null);
        return { ok: true };
      },
    });
  }

  const overrideCount = overrideIds.length;
  return h("div", { className: "qbot-overridePage" },
    h("div", { className: `qbot-overrideHero${overrideCount ? " is-on" : ""}` },
      h("div", { className: "qbot-overrideHeroMain" },
        h("div", { className: "qbot-overrideHeroTitle" },
          h("span", { className: "qbot-overrideHeroIcon", "aria-hidden": "true" }, "⌘"),
          h("strong", null, t("group.title"))),
        h("div", { className: "qbot-overrideHeroDesc" }, t("group.hint"))),
      h("div", { className: "qbot-overrideHeroSide" },
        h("span", { className: "qbot-overrideHeroStat" }, fmt("group.configuredCount", String(overrideCount))),
        h("button", { className: "qbot-btn qbot-btnPrimary", type: "button", onClick: () => setEditing("") },
          h("span", { className: "qbot-overrideAddIcon", "aria-hidden": "true" }, "＋"), t("group.add")))),
    overrideCount === 0
      ? h("div", { className: "qbot-overrideEmpty" },
          h("span", { className: "qbot-overrideEmptyIcon", "aria-hidden": "true" }, "⌘"),
          h("strong", null, t("group.empty")))
      : h("div", { className: "qbot-overrideGrid" },
          Object.entries(overrides).map(([openid, ov]) => {
            const chips = chipsOf(openid, ov as Record<string, unknown>);
            const groupName = groupInfos[openid]?.group_name?.trim();
            return h("div", { key: openid, className: "qbot-overrideCard" },
              h("div", { className: "qbot-overrideCardTop" },
                h("span", { className: "qbot-overrideCardIcon", "aria-hidden": "true" }, "#"),
                h("div", { className: "qbot-overrideCardWho" },
                  h("span", { className: "qbot-overrideCardName", title: groupName || openid },
                    groupName || `${openid.slice(0, 12)}${openid.length > 12 ? "…" : ""}`),
                  groupName
                    ? h("span", { className: "qbot-overrideCardId qbot-mono", title: openid }, openid)
                    : null),
                h("div", { className: "qbot-overrideCardOps" },
                  h("button", { className: "qbot-btn qbot-overrideCardBtn", type: "button", onClick: () => setEditing(openid) }, t("common.edit")),
                  h("button", { className: "qbot-btn qbot-btnDanger qbot-overrideCardBtn", type: "button", onClick: () => void removeOverride(openid) }, t("common.delete")))),
              h("div", { className: "qbot-overrideCardChips" },
                chips.length
                  ? chips.map((chip, i) => h("span", { key: i, className: "qbot-overrideChip" }, chip))
                  : h("span", { className: "qbot-overrideChip is-none" }, t("group.noOverrides"))));
          })),
    h("div", { className: "qbot-overrideFoot" },
      h("span", { className: "qbot-hint" }, t("group.overrideHint"))));
}
