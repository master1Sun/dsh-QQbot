/**
 * 统一浮层提示：所有操作结果 / 错误 / 更新进度都走右上角同一条浮层。
 *
 * 设计要点：
 *   - 模块级单例 + 独立 React Root 挂到 document.body，避开面板 overflow:hidden 与层级裁切；
 *   - 手动关闭（×）+ 自动关闭倒计时，任意组件可直接调用 showToast；
 *   - 灰色边框 + 高亮色 SVG 进度条：沿矩形边框随剩余时间平滑收缩（见 styles.ts）。
 */
import * as React from "react";
import { createRoot, type Root } from "react-dom/client";
import { h, t, useLocale } from "./i18n/index.js";
import { countdownBadge, useCountdown } from "./ui.js";

export type ToastTone = "success" | "error" | "";

export interface ToastOptions {
  tone?: ToastTone;
  /** 自动关闭秒数，默认 8；0 = 不自动关闭。 */
  seconds?: number;
  /** 更新进行中：按 seconds 倒计时到超时自动关闭（仍可手动点掉）。 */
  busy?: boolean;
  /** 附加警示文案（如「请勿关闭」）。 */
  extra?: string;
  /** 常驻提示（更新进度等），直到 clearToast 才消失。 */
  persistent?: boolean;
}

interface ToastItem extends Required<Omit<ToastOptions, "extra">> {
  text: string;
  seq: number;
  extra: string;
}

const DEFAULT_TOAST_SECONDS = 8;
let current: ToastItem | null = null;
let seq = 0;
const listeners = new Set<() => void>();
let root: Root | null = null;

function publish(next: ToastItem | null): void {
  current = next;
  for (const fn of listeners) fn();
}

function ensureRoot(): void {
  if (root || typeof document === "undefined") return;
  let host = document.getElementById("qbot-toast-root");
  if (!host) {
    host = document.createElement("div");
    host.id = "qbot-toast-root";
    document.body.appendChild(host);
  }
  root = createRoot(host);
  root.render(h(ToastHost, null));
}

/** 显示一条浮层提示；传空文本即清空当前非进行中的提示。 */
export function showToast(text: string, opts: ToastOptions = {}): void {
  if (!text) {
    clearToast();
    return;
  }
  // 更新进行中（不可点掉的进度提示）不被普通操作提示覆盖。
  if (current?.busy && !opts.persistent) return;
  ensureRoot();
  publish({
    text,
    tone: opts.tone ?? "success",
    seconds: opts.seconds ?? DEFAULT_TOAST_SECONDS,
    busy: opts.busy ?? false,
    extra: opts.extra ?? "",
    persistent: opts.persistent ?? false,
    seq: ++seq,
  });
}

/** 清空提示；busy（更新进行中）默认不允许清掉，除非 force=true。 */
export function clearToast(opts: { force?: boolean } = {}): void {
  if (!current) return;
  if (current.busy && !opts.force) return;
  publish(null);
}

function ToastHost() {
  useLocale();
  const [item, setItem] = React.useState<ToastItem | null>(current);
  React.useEffect(() => {
    const sync = () => setItem(current);
    listeners.add(sync);
    return () => { listeners.delete(sync); };
  }, []);

  const ttl = item && !item.persistent ? (item.seconds || DEFAULT_TOAST_SECONDS) : 0;
  const left = useCountdown(item && ttl > 0 ? item.seq : 0, ttl || 1, () => clearToast({ force: true }));
  const floatRef = React.useRef<HTMLDivElement | null>(null);
  const [box, setBox] = React.useState({ w: 0, h: 0 });
  // 边框 SVG 需要浮层的真实宽高作为 viewBox；文本变化导致宽度变化时同步重测。
  React.useLayoutEffect(() => {
    const el = floatRef.current;
    if (!el) { setBox({ w: 0, h: 0 }); return; }
    const measure = () => setBox({ w: el.clientWidth, h: el.clientHeight });
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [item?.seq]);
  if (!item) return null;
  const progress = ttl > 0 ? Math.max(0, Math.min(100, (left / ttl) * 100)) : 100;
  const inset = 2;
  const rect = box.w > 0 && box.h > 0
    ? {
        x: inset,
        y: inset,
        width: Math.max(0, box.w - inset * 2),
        height: Math.max(0, box.h - inset * 2),
        rx: 8,
        ry: 8,
      }
    : null;

  return h("div", {
    className: `qbot-toastFloat${item.tone ? ` is-${item.tone}` : ""}${item.busy ? " is-busy" : ""}`,
    id: "qbot-notice",
    role: item.tone === "error" ? "alert" : "status",
    key: `toast-${item.seq}`,
    ref: floatRef,
  },
    rect
      ? h("svg", {
          className: "qbot-toastBorder",
          viewBox: `0 0 ${box.w} ${box.h}`,
          "aria-hidden": "true",
        },
          h("rect", { className: "qbot-toastBorderTrack", ...rect, pathLength: 100 }),
          h("rect", {
            className: "qbot-toastBorderProgress",
            ...rect,
            pathLength: 100,
            strokeDasharray: "100 100",
            strokeDashoffset: `${100 - progress}`,
          }),
        )
      : null,
    h("span", { className: "qbot-noticeText", key: "text" }, item.text),
    item.extra ? h("strong", { className: "qbot-updateKeepOpen" }, item.extra) : null,
    ttl > 0 ? countdownBadge(left) : null,
    h("button", {
      type: "button",
      className: "qbot-toastClose",
      "aria-label": t("common.close"),
      onClick: () => clearToast({ force: true }),
    }, "×"));
}
