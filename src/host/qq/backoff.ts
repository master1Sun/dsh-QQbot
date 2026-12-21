/**
 * 重连退避的抖动计算（纯函数）。
 *
 * 多个机器人同时掉线时，若都用确定性的指数退避（5s→10s→20s…），会在同一时刻
 * 一起重连，形成「雷群」（thundering herd）把 /gateway 再次打限流。加 ±20% 抖动
 * 把重连时刻打散，同时保持量级不变（不会破坏「限流拉长退避」的语义）。
 */

/** 抖动比例：实际延迟 = delay × (1 ± JITTER_RATIO)。 */
export const JITTER_RATIO = 0.2;

/**
 * 给退避延迟加对称抖动。
 * @param delayMs 基础延迟（正数）
 * @param random 0..1 的随机源（默认 Math.random，测试可注入固定值）
 * @returns 抖动后的整数毫秒，永不为负
 */
export function withJitter(delayMs: number, random: () => number = Math.random): number {
  const base = Math.max(0, Number.isFinite(delayMs) ? delayMs : 0);
  if (base === 0) return 0;
  const raw = random();
  const r = Math.min(1, Math.max(0, Number.isFinite(raw) ? raw : 0.5));
  const factor = 1 + (r * 2 - 1) * JITTER_RATIO;
  return Math.round(base * factor);
}
