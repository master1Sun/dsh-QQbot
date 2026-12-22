/**
 * 群 / openid 可搜索选择器与群资料只读字段。
 *
 * 从 platform-tools.tsx 抽出，自包含（仅依赖 i18n 与共享类型），无主组件闭包状态。
 */
import * as React from "react";
import { createPortal } from "react-dom";
import { fmt, h, t } from "../i18n/index.js";
import type { GroupOption } from "./platform-tools-shared.js";

/** 群资料的一个只读字段。 */
export function infoCell(label: string, content: React.ReactNode) {
  return h("div", { className: "qbot-ptInfoCell" },
    h("span", { className: "qbot-ptInfoLabel" }, label),
    h("span", { className: "qbot-ptInfoValue" }, content || t("pt.infoEmpty")));
}

/**
 * 群 / openid 可搜索选择器：按钮展示当前值，弹出面板内输入即过滤，
 * 候选项显示来源徽章与提示，可手输任意 openid（无选项时仍可用）。
 */
export function GroupPicker(props: {
  value: string;
  options: GroupOption[];
  onChange: (v: string) => void;
  placeholder: string;
  label: string;
}) {
  const { value, options, onChange, placeholder, label } = props;
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const btnRef = React.useRef<HTMLButtonElement | null>(null);
  const panelRef = React.useRef<HTMLDivElement | null>(null);
  /** fixed 弹层坐标（相对视口），下方空间不够时翻到按钮上方。 */
  const [pos, setPos] = React.useState<{ left: number; top: number; width: number; placement: "bottom" | "top" }>({
    left: 0, top: 0, width: 0, placement: "bottom",
  });
  const PANEL_MAX = 300;
  const GAP = 4;

  const reposition = React.useCallback(() => {
    const btn = btnRef.current;
    if (!btn) return;
    const r = btn.getBoundingClientRect();
    const spaceBelow = window.innerHeight - r.bottom;
    const placement = spaceBelow < Math.min(PANEL_MAX, 180) + GAP && r.top > spaceBelow ? "top" : "bottom";
    setPos({
      left: r.left,
      top: placement === "bottom" ? r.bottom + GAP : r.top - GAP,
      width: r.width,
      placement,
    });
  }, []);

  React.useEffect(() => {
    if (!open) return;
    reposition();
    const onDoc = (e: any) => {
      const target = e.target as Node;
      if (btnRef.current?.contains(target) || panelRef.current?.contains(target)) return;
      setOpen(false);
    };
    document.addEventListener("pointerdown", onDoc, true);
    window.addEventListener("scroll", reposition, true);
    window.addEventListener("resize", reposition);
    return () => {
      document.removeEventListener("pointerdown", onDoc, true);
      window.removeEventListener("scroll", reposition, true);
      window.removeEventListener("resize", reposition);
    };
  }, [open, reposition]);

  const q = query.trim().toLowerCase();
  const filtered = q
    ? options.filter((o) => o.value.toLowerCase().includes(q) || o.label.toLowerCase().includes(q))
    : options;
  const current = options.find((o) => o.value === value);
  const panelStyle: React.CSSProperties = {
    left: pos.left,
    width: pos.width,
    maxHeight: PANEL_MAX,
    ...(pos.placement === "bottom" ? { top: pos.top } : { bottom: window.innerHeight - pos.top }),
  };
  return h(React.Fragment, null,
    h("div", { className: "qbot-ptCombo" },
      h("button", {
        ref: btnRef,
        type: "button",
        className: `qbot-ptComboBtn${value ? " is-on" : ""}`,
        onClick: () => setOpen((v) => !v),
        "aria-label": label, "aria-expanded": open,
        title: value ? (current?.label ?? value) : placeholder,
      },
        h("span", { className: "qbot-ptComboBtnText" }, value ? (current?.label ?? value) : placeholder),
        current?.memberNum
          ? h("span", { className: "qbot-convGroupMembers", title: fmt("archive.groupMemberNum", String(current.memberNum)) },
              fmt("archive.groupMembersShort", String(current.memberNum)))
          : null,
        h("svg", { className: "qbot-archMemberCaret", width: 12, height: 12, viewBox: "0 0 24 24", fill: "none",
          stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" },
          h("path", { d: "M6 9l6 6 6-6" })))),
    open
      ? createPortal(
          h("div", { ref: panelRef, className: `qbot-ptComboPanel is-${pos.placement}`, role: "listbox", "aria-label": label, style: panelStyle },
            h("input", { className: "qbot-settingInput qbot-ptComboSearch", value: query,
              placeholder: t("pt.membersSearch"),
              onChange: (e: any) => setQuery(e.target.value), "aria-label": t("pt.membersSearch"), autoFocus: true }),
            h("div", { className: "qbot-ptComboList" },
              filtered.length
                ? filtered.slice(0, 80).map((o) => h("button", { key: o.value, type: "button", role: "option",
                    "aria-selected": o.value === value,
                    className: `qbot-ptComboItem${o.value === value ? " is-on" : ""}`,
                    title: o.value,
                    onClick: () => { onChange(o.value); setQuery(""); setOpen(false); },
                  },
                    h("span", { className: "qbot-ptComboItemLabel" }, o.label),
                    o.memberNum
                      ? h("span", { className: "qbot-convGroupMembers", title: fmt("archive.groupMemberNum", String(o.memberNum)) },
                          fmt("archive.groupMembersShort", String(o.memberNum)))
                      : null,
                    h("span", { className: `qbot-ptComboSource is-${o.source}` },
                      o.source === "config" ? t("pt.groupSourceConfig") : t("pt.groupSourceArchive")),
                    o.hint ? h("span", { className: "qbot-ptComboItemHint" }, o.hint) : null))
                : h("div", { className: "qbot-ptComboEmpty" }, t("pt.comboEmpty"))),
            query.trim()
              ? h("button", { type: "button", className: "qbot-ptComboManual",
                  onClick: () => { onChange(query.trim()); setQuery(""); setOpen(false); } },
                  `${t("pt.comboEmpty")} → ${query.trim()}`)
              : null),
          document.body,
        )
      : null,
  );
}
