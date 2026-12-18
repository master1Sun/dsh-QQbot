/**
 * 落盘存储的共用小工具（P1-3 的落地形态）。
 *
 * 背景：五个业务 store（moderation / guild-moderation / guild-keyword-mod /
 * guild-reply / join-approval）看起来同构，但各自带不同的额外索引
 * （strikes / seen / replied）与日志存放方式（单文件 vs 按月分文件）。
 * 硬做成一个 createJsonStore 大工厂，得把这些差异全部参数化，参数比实现还长 ——
 * 那是把重复换成了间接，不划算。
 *
 * 所以只抽真正零差异的那一小段：把「任意值 → 键值表 + 逐项归一化」写一次，
 * 各 store 继续保留自己的加载/落盘与额外索引逻辑。
 */

/** 归一化成对象（非对象 / 数组一律视为空表），避免每个 store 手写同一段 typeof 判断。 */
export function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as Record<string, unknown>) : {};
}

/** 键值表逐项归一化：读盘时把脏数据整形成合法配置，单个坏项不影响其余。 */
export function normalizeConfigMap<T>(value: unknown, normalize: (raw: unknown) => T): Record<string, T> {
  const out: Record<string, T> = {};
  for (const [key, raw] of Object.entries(asRecord(value))) out[key] = normalize(raw);
  return out;
}