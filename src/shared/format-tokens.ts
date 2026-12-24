/**
 * token 数量的紧凑展示：逐级用「万 / 亿 / 兆」缩写，避免卡片里出现一长串数字。
 * 仅用于展示，精确值仍由调用方按需放进 title 提示或原始统计里。
 */
const UNITS: Array<[number, string]> = [[1e12, "兆"], [1e8, "亿"], [1e4, "万"]];

export function formatTokens(n: number): string {
  const num = Number(n);
  const v = Number.isFinite(num) ? Math.max(0, num) : 0;
  for (const [step, label] of UNITS) {
    if (v >= step) {
      const scaled = v / step;
      const text = scaled >= 100 ? scaled.toFixed(0) : scaled.toFixed(1).replace(/\.0$/, "");
      return `${text}${label}`;
    }
  }
  if (v >= 1000) return `${(v / 1000).toFixed(1).replace(/\.0$/, "")}K`;
  return String(v);
}
