/**
 * 标准 5 段 cron 解析与「下一次运行时间」计算，支持 IANA 时区（默认 Asia/Shanghai）。
 *
 * 与本项目时区约定一致：人类可读的「墙钟」以目标时区为准，nextRunFor 返回的是真实瞬时
 * （epoch 毫秒），存储时再经 toShanghaiISO 序列化为带偏移的 ISO 字符串。
 *
 * 本模块为纯计算，不依赖任何运行时状态，host（调度引擎）与 client（设置页预览）均可共用。
 */
import { SHANGHAI_TZ } from "./time.js";

/** 月名 → 数字（cron 允许 JAN-DEC）。 */
const MONTH_NAMES: Record<string, number> = {
  jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6,
  jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12,
};
/** 星期名 → 数字（0=周日）。 */
const DOW_NAMES: Record<string, number> = {
  sun: 0, mon: 1, tue: 2, wed: 3, thu: 4, fri: 5, sat: 6,
};

/** 按数据缓存 DateTimeFormat 实例，避免重复构造（实例本身不缓存偏移结果）。 */
const dtfCache = new Map<string, Intl.DateTimeFormat>();

/** 给定 epoch（毫秒）与目标时区，返回「墙钟 = epoch + offset」所用的偏移毫秒。 */
export function tzOffsetMs(epochMs: number, tz: string): number {
  try {
    let dtf = dtfCache.get(tz);
    if (!dtf) {
      dtf = new Intl.DateTimeFormat("en-US", {
        timeZone: tz,
        hour12: false,
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
      dtfCache.set(tz, dtf);
    }
    const parts = dtf.formatToParts(new Date(epochMs));
    const m: Record<string, string> = {};
    for (const p of parts) if (p.type !== "literal") m[p.type] = p.value;
    let hour = Number(m.hour);
    if (hour === 24) hour = 0; // 某些实现在午夜返回 24
    const wall = Date.UTC(
      Number(m.year),
      Number(m.month) - 1,
      Number(m.day),
      hour,
      Number(m.minute),
      Number(m.second),
    );
    return wall - epochMs;
  } catch {
    // 非法时区：回退上海，避免调度崩溃（上海无夏令时，固定 +08:00）。
    if (tz === SHANGHAI_TZ) return 8 * 60 * 60 * 1000;
    return tzOffsetMs(epochMs, SHANGHAI_TZ);
  }
}

/**
 * 把「目标时区的一个墙钟时刻」(y/mo/d/h/mi) 转换为真实 epoch 毫秒。
 * 偏移按目标墙钟反解（迭代校正），不再按日缓存——夏令时切换日一天内偏移不同。
 */
export function wallToEpoch(
  y: number,
  mo: number,
  d: number,
  h: number,
  mi: number,
  tz: string,
): number {
  const wallUtc = Date.UTC(y, mo - 1, d, h, mi, 0, 0);
  let epoch = wallUtc - tzOffsetMs(wallUtc, tz);
  for (let i = 0; i < 3; i++) {
    const next = wallUtc - tzOffsetMs(epoch, tz);
    if (next === epoch) break;
    epoch = next;
  }
  return epoch;
}

/** 校验 epoch 在目标时区还原后的墙钟是否仍等于给定墙钟（DST 春季跳表不存在的时刻返回 false）。 */
function isWallTimeReal(y: number, mo: number, d: number, h: number, mi: number, epoch: number, tz: string): boolean {
  const wall = new Date(epoch + tzOffsetMs(epoch, tz));
  return wall.getUTCFullYear() === y && wall.getUTCMonth() + 1 === mo && wall.getUTCDate() === d
    && wall.getUTCHours() === h && wall.getUTCMinutes() === mi;
}

function normalizeTz(tz: string | undefined): string {
  if (tz && tz.trim()) return tz.trim();
  return SHANGHAI_TZ;
}

/** 把字段里可能出现的名称（JAN/Mon/SUN 等）或数字解析为数值。 */
function resolveToken(token: string, names?: Record<string, number>): number | null {
  const s = token.trim().toLowerCase();
  if (/^\d+$/.test(s)) return Number(s);
  if (names && names[s] !== undefined) return names[s];
  return null;
}

/**
 * 解析单个 cron 字段为「允许的取值集合」。
 * 支持：星号（匹配全部）、范围 a-b、带步长 a-b/step、列表 a,b,c，以及上述任意组合（含全部按步长）。
 * 取值范围越界或语法非法返回 null。
 */
function parseField(
  field: string,
  min: number,
  max: number,
  names?: Record<string, number>,
): number[] | null {
  const tokens = field.split(",");
  const result = new Set<number>();
  for (const raw of tokens) {
    const tok = raw.trim();
    if (tok === "") return null;
    let stepStr: string | undefined;
    let range = tok;
    const slash = tok.indexOf("/");
    if (slash >= 0) {
      range = tok.slice(0, slash);
      stepStr = tok.slice(slash + 1);
    }
    const step = stepStr === undefined ? 1 : /^\d+$/.test(stepStr) ? Number(stepStr) : NaN;
    if (!Number.isInteger(step) || step < 1) return null;
    let lo: number;
    let hi: number;
    if (range === "*" || range === "?") {
      lo = min;
      hi = max;
    } else if (range.includes("-")) {
      const [a, b] = range.split("-");
      const la = resolveToken(a, names);
      const lb = resolveToken(b, names);
      if (la == null || lb == null || la > lb) return null;
      lo = la;
      hi = lb;
    } else {
      const v = resolveToken(range, names);
      if (v == null) return null;
      lo = hi = v;
    }
    if (lo < min || hi > max) return null;
    for (let i = lo; i <= hi; i += step) result.add(i);
  }
  return [...result].sort((a, b) => a - b);
}

export interface CronMatcher {
  minute: number[];
  hour: number[];
  dom: number[];
  month: number[];
  dow: number[];
  /** 原始字段是否为 *（用于 dom/dow 的 OR 语义判断）。 */
  domStar: boolean;
  dowStar: boolean;
}

/** 解析标准 5 段 cron 表达式；非法返回 null。 */
export function parseCron(expr: string): CronMatcher | null {
  const fields = expr.trim().split(/\s+/);
  if (fields.length !== 5) return null;
  const minute = parseField(fields[0], 0, 59);
  const hour = parseField(fields[1], 0, 23);
  const dom = parseField(fields[2], 1, 31);
  const month = parseField(fields[3], 1, 12, MONTH_NAMES);
  const dowRaw = parseField(fields[4], 0, 7, DOW_NAMES);
  if (!minute || !hour || !dom || !month || !dowRaw) return null;
  // cron 约定 7=周日=0
  const dow = dowRaw.map((v) => (v === 7 ? 0 : v));
  return {
    minute,
    hour,
    dom,
    month,
    dow,
    domStar: fields[2] === "*" || fields[2] === "?",
    dowStar: fields[4] === "*" || fields[4] === "?",
  };
}

/** 仅校验语法是否合法。 */
export function isValidCron(expr: string): boolean {
  return parseCron(expr) !== null;
}

/** 字段跳跃的最大迭代次数：不可能日期（如 2 月 30 日）最多跳 5 年，每次至少跨一个字段取值。 */
const MAX_JUMP_ITERATIONS = 100_000;

/** 在有序取值集合里找「≥ current 的最小值」，没有则返回 null（表示要进位到下一字段）。 */
function nextAtOrAfter(values: number[], current: number): number | null {
  for (const v of values) if (v >= current) return v;
  return null;
}

/** 墙钟分量进位到下一天（y/mo/d 用 Date.UTC 归一，天然处理月末/闰年/跨年）。 */
function advanceDay(y: number, mo: number, d: number): [number, number, number] {
  const nd = new Date(Date.UTC(y, mo - 1, d + 1));
  return [nd.getUTCFullYear(), nd.getUTCMonth() + 1, nd.getUTCDate()];
}

/**
 * 计算自 now 之后下一次满足 cron 的真实瞬时（epoch 毫秒）。
 *
 * 在目标时区的「墙钟」空间按字段跳跃：月 → 日 → 时 → 分，每次直接跳到下一个可取字段值，
 * 而不是逐分钟线性枚举。最坏情况（不可能日期）只需数千次跳跃，而非 5 年 × 52.5 万分钟。
 * 墙钟分量的进位全部用 Date.UTC 完成（墙钟空间无 DST，进位始终可靠），最终用
 * wallToEpoch 一次性换算成真实瞬时，并跳过 DST 春季跳表中不存在的墙钟时刻。
 *
 * 语义与旧的逐分钟枚举完全一致：起点为墙钟 now+1 分钟并对齐到整分钟，返回严格 > now 的首次命中。
 */
export function nextCronRun(expr: string, tz: string | undefined, now: Date): Date | null {
  const c = parseCron(expr);
  if (!c) return null;
  const tzz = normalizeTz(tz);
  // 起点：now 之后一分钟的墙钟，cursor 的 UTC 字段即墙钟分量（秒被丢弃，对齐整分钟）。
  const startWall = new Date(now.getTime() + tzOffsetMs(now.getTime(), tzz) + 60_000);
  let y = startWall.getUTCFullYear();
  let mo = startWall.getUTCMonth() + 1;
  let d = startWall.getUTCDate();
  let h = startWall.getUTCHours();
  let mi = startWall.getUTCMinutes();

  for (let i = 0; i < MAX_JUMP_ITERATIONS; i++) {
    // 1) 月：不在允许集合就跳到下一个允许月（或明年 1 月），并重置日/时/分。
    let v = nextAtOrAfter(c.month, mo);
    if (v === null) { y += 1; mo = 1; d = 1; h = 0; mi = 0; continue; }
    if (v !== mo) { mo = v; d = 1; h = 0; mi = 0; continue; }

    // 2) 日：dom/dow 的 OR 语义（与 matches 一致），不满足就跳到明天。
    const wd = new Date(Date.UTC(y, mo - 1, d)).getUTCDay();
    const domOk = c.dom.includes(d);
    const dowOk = c.dow.includes(wd);
    let dayOk: boolean;
    if (c.domStar && c.dowStar) dayOk = true;
    else if (c.domStar) dayOk = dowOk;
    else if (c.dowStar) dayOk = domOk;
    else dayOk = domOk || dowOk;
    if (!dayOk) {
      [y, mo, d] = advanceDay(y, mo, d);
      h = 0; mi = 0; continue;
    }

    // 3) 时：当天没有更晚的允许小时就跳到明天 0 点。
    v = nextAtOrAfter(c.hour, h);
    if (v === null) {
      [y, mo, d] = advanceDay(y, mo, d);
      h = 0; mi = 0; continue;
    }
    if (v !== h) { h = v; mi = 0; continue; }

    // 4) 分：当前小时没有更晚的允许分钟就跳到下一小时 0 分（Date.UTC 处理跨天/月/年）。
    v = nextAtOrAfter(c.minute, mi);
    if (v === null) {
      const nh = new Date(Date.UTC(y, mo - 1, d, h + 1, 0, 0));
      y = nh.getUTCFullYear(); mo = nh.getUTCMonth() + 1; d = nh.getUTCDate();
      h = nh.getUTCHours(); mi = 0; continue;
    }
    if (v !== mi) { mi = v; continue; }

    // 四个字段都命中。换算成真实瞬时并确认严格晚于 now（DST 回拨场景可能落在 now 之前）。
    const epoch = wallToEpoch(y, mo, d, h, mi, tzz);
    if (epoch > now.getTime() && isWallTimeReal(y, mo, d, h, mi, epoch, tzz)) return new Date(epoch);
    // 墙钟时刻落在 now 之前或该墙钟不存在（DST 切换）：推进一分钟再找。
    const nm = new Date(Date.UTC(y, mo - 1, d, h, mi + 1, 0, 0));
    y = nm.getUTCFullYear(); mo = nm.getUTCMonth() + 1; d = nm.getUTCDate();
    h = nm.getUTCHours(); mi = nm.getUTCMinutes();
  }
  return null;
}
