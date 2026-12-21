/**
 * cron 表达式输入框：聚焦时给出五段语法速查 + 常用表达式，点击即可填入。
 * 菜单挂到 body 并用 fixed 定位，避免被步骤卡片 / 滚动表单裁切或遮盖。
 */
import * as React from "react";
import { createPortal } from "react-dom";
import { h, t } from "./i18n/index.js";

const MENU_MAX = 320;
const MENU_GAP = 4;

/** 常用示例。含 t() 的列表写成函数，渲染时调用，避免模块级冻结语言。 */
function cronPresets(): Array<{ expr: string; label: string }> {
  return [
    { expr: "*/5 * * * *", label: t("sched.cron.every5") },
    { expr: "0 * * * *", label: t("sched.cron.hourly") },
    { expr: "0 9 * * *", label: t("sched.cron.daily9") },
    { expr: "0 9 * * 1-5", label: t("sched.cron.weekdays9") },
    { expr: "0 9 * * 1", label: t("sched.cron.monday9") },
    { expr: "0 9 1 * *", label: t("sched.cron.monthly1") },
    { expr: "0 9-18 * * 1-5", label: t("sched.cron.workHours") },
  ];
}

/**
 * cron 输入 + 语法提示下拉。
 * - 输入 5 段完整表达式时展示全部示例（方便对照改写），否则按输入内容过滤示例。
 * - 候选项点击填入并关闭；Esc 关闭；点击外部关闭；滚动 / 缩放时跟随输入框。
 */
export function CronInput(props: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  ariaLabel?: string;
}) {
  const { value, onChange, placeholder, ariaLabel } = props;
  const [open, setOpen] = React.useState(false);
  const inputRef = React.useRef<HTMLInputElement | null>(null);
  const menuRef = React.useRef<HTMLDivElement | null>(null);
  const [pos, setPos] = React.useState<{ left: number; top: number; width: number; placement: "bottom" | "top" }>({
    left: 0,
    top: 0,
    width: 0,
    placement: "bottom",
  });

  const placeMenu = React.useCallback(() => {
    const input = inputRef.current;
    if (!input) return;
    const r = input.getBoundingClientRect();
    const spaceBelow = window.innerHeight - r.bottom;
    const placement =
      spaceBelow < Math.min(MENU_MAX, 180) + MENU_GAP && r.top > spaceBelow ? "top" : "bottom";
    setPos({
      left: r.left,
      top: placement === "bottom" ? r.bottom + MENU_GAP : r.top - MENU_GAP,
      width: r.width,
      placement,
    });
  }, []);

  const openMenu = React.useCallback(() => {
    placeMenu();
    setOpen(true);
  }, [placeMenu]);

  React.useEffect(() => {
    if (!open) return;
    placeMenu();
    const onDoc = (e: any) => {
      const target = e.target as Node;
      if (inputRef.current?.contains(target) || menuRef.current?.contains(target)) return;
      setOpen(false);
    };
    document.addEventListener("pointerdown", onDoc, true);
    window.addEventListener("scroll", placeMenu, true);
    window.addEventListener("resize", placeMenu);
    return () => {
      document.removeEventListener("pointerdown", onDoc, true);
      window.removeEventListener("scroll", placeMenu, true);
      window.removeEventListener("resize", placeMenu);
    };
  }, [open, placeMenu]);

  const q = value.trim().toLowerCase();
  const isFullExpression = q.split(/\s+/).length === 5;
  const presets = cronPresets();
  const shown = isFullExpression || !q
    ? presets
    : presets.filter((p) => p.expr.toLowerCase().includes(q) || p.label.toLowerCase().includes(q));

  const menuStyle: React.CSSProperties = {
    left: pos.left,
    width: pos.width,
    maxHeight: MENU_MAX,
    ...(pos.placement === "bottom" ? { top: pos.top } : { bottom: window.innerHeight - pos.top }),
  };

  const syntax: Array<{ code: string; label: string }> = [
    { code: "*", label: t("sched.cron.any") },
    { code: "*/n", label: t("sched.cron.step") },
    { code: "a-b", label: t("sched.cron.range") },
    { code: "a,b", label: t("sched.cron.list") },
  ];
  const fields: Array<{ label: string; range: string }> = [
    { label: t("sched.cron.fieldMinute"), range: "0–59" },
    { label: t("sched.cron.fieldHour"), range: "0–23" },
    { label: t("sched.cron.fieldDay"), range: "1–31" },
    { label: t("sched.cron.fieldMonth"), range: "1–12" },
    { label: t("sched.cron.fieldWeek"), range: "0–7" },
  ];

  return h(
    React.Fragment,
    null,
    h("div", { className: "qbot-cronPicker" },
      h("input", {
        ref: inputRef,
        className: "qbot-input qbot-mono",
        value,
        placeholder: placeholder ?? "0 9 * * 1-5",
        autoComplete: "off",
        role: "combobox",
        "aria-expanded": open ? "true" : "false",
        "aria-label": ariaLabel ?? t("sched.form.cron"),
        onFocus: openMenu,
        onBlur: () => setOpen(false),
        onKeyDown: (ev: any) => {
          if (ev.key === "Escape") setOpen(false);
        },
        onChange: (ev: any) => {
          openMenu();
          onChange(ev.target.value);
        },
      }),
    ),
    open
      ? createPortal(
          h(
            "div",
            {
              ref: menuRef,
              className: `qbot-cronMenu is-${pos.placement}`,
              role: "listbox",
              "aria-label": t("sched.cron.menuTitle"),
              style: menuStyle,
              // 点候选项 / 滚动条时保住输入框焦点，避免 blur 先于 click 关闭菜单。
              onMouseDown: (ev: any) => ev.preventDefault(),
            },
            h("div", { className: "qbot-cronMenuHead" },
              h("span", { className: "qbot-cronMenuTitle" }, t("sched.cron.menuTitle")),
              h("span", { className: "qbot-cronMenuHint" }, t("sched.cron.menuHint")),
            ),
            h("div", { className: "qbot-cronFields" },
              fields.map((f) =>
                h("span", { key: f.label, className: "qbot-cronField" }, `${f.label} ${f.range}`),
              ),
            ),
            h("div", { className: "qbot-cronSyntax" },
              syntax.map((s) =>
                h("span", { key: s.code, className: "qbot-cronSyntaxItem" },
                  h("code", { className: "qbot-cronSyntaxCode" }, s.code),
                  h("span", null, s.label),
                ),
              ),
            ),
            h("div", { className: "qbot-cronGroupTitle" }, t("sched.cron.presets")),
            shown.length === 0
              ? h("div", { className: "qbot-cronEmpty" }, t("sched.cron.noMatch"))
              : shown.map((p) =>
                  h(
                    "button",
                    {
                      key: p.expr,
                      type: "button",
                      role: "option",
                      "aria-selected": p.expr === value.trim(),
                      className: `qbot-cronOption${p.expr === value.trim() ? " is-current" : ""}`,
                      onClick: () => {
                        onChange(p.expr);
                        setOpen(false);
                      },
                    },
                    h("span", { className: "qbot-cronExpr" }, p.expr),
                    h("span", { className: "qbot-cronDesc" }, p.label),
                  ),
                ),
          ),
          document.body,
        )
      : null,
  );
}
