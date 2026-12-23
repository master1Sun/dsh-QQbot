/**
 * 群插件配置行：群全量回复 / 引用原话 / 敏感词。
 */
import * as React from "react";
import { SettingRow, TextArea, h, t, type FeatureViewProps } from "@sunjuntao/dsh-qqbot";

export function GroupChatRows(props: FeatureViewProps) {
  const { form, saveField } = props;
  return h(React.Fragment, null,
    SettingRow({
      rowKey: "groupFullReply",
      label: t("policy.fullGroupReply"),
      desc: t("policy.fullGroupReplyHint"),
      control: h("input", {
        type: "checkbox", className: "qbot-switch",
        checked: Boolean(form.groupFullReply ?? true),
        onChange: (e: any) => void saveField("groupFullReply", e.target.checked),
        "aria-label": t("policy.fullGroupReply"),
      }),
    }),
    SettingRow({
      rowKey: "quoteReply",
      label: t("policy.quote"),
      desc: t("policy.quoteHint"),
      control: h("select", {
        className: "qbot-settingSelect", value: String(form.quoteReply ?? "at"),
        onChange: (e: any) => void saveField("quoteReply", e.target.value),
        "aria-label": t("policy.quoteScope"),
      },
        h("option", { value: "off" }, t("policy.quoteScopeOff")),
        h("option", { value: "at" }, t("policy.quoteScopeAt")),
        h("option", { value: "all" }, t("policy.quoteScopeAll"))),
    }),
    SettingRow({
      rowKey: "bannedWords",
      wide: true,
      label: t("feature.bannedWords"),
      desc: t("feature.bannedWordsHint"),
      control: TextArea({
        rows: 2,
        defaultValue: Array.isArray(form.bannedWords) ? (form.bannedWords as string[]).join(", ") : "",
        placeholder: t("feature.bannedWordsPlaceholder"),
        onBlur: (e: any) => {
          const words = String(e?.target?.value ?? "").split(/[,，]/).map((w) => w.trim()).filter(Boolean);
          void saveField("bannedWords", words);
        },
        "aria-label": t("feature.bannedWords"),
      }),
    }));
}
