/**
 * 把插件样式注入宿主页面（幂等：已注入则跳过）。
 *
 * 从 index.tsx 抽出，无状态依赖。
 */
import { CSS_TEXT } from "./styles.js";

export function installStyles(): () => void {
  if (typeof document === "undefined") return () => {};
  const existing = document.querySelector('style[data-plugin-css="dsh-qqbot"]');
  if (existing) return () => {};
  const style = document.createElement("style");
  style.dataset.plugin = "@sunjuntao/dsh-qqbot";
  style.dataset.pluginCss = "dsh-qqbot";
  style.textContent = CSS_TEXT;
  document.head.append(style);
  return () => style.remove();
}
