// 小鲸鱼提示的纯判定逻辑：接口用量过载 / 单会话上下文过多。
// 与 host index.js、test/whale-alerts.test.ts 共用，避免三处口径漂移。
export const CONTEXT_WARN_TOKENS = 100000
export const OVERLOAD_IDLE_MS = 5 * 60 * 1000

const OVERLOAD_CODES = new Set(['RATE_LIMIT', 'QUOTA', 'ACCOUNT_QUOTA'])
const OVERLOAD_TEXT = /overload|rate[\s_-]?limit|usage[\s_-]?limit|too many requests|quota|限流|过载|额度不足|繁忙/i

/** 从会话事件里取出可判定的失败对象（重试或轮次终止）。 */
export function failureOf(event) {
  const d = event && event.data
  if (!d || typeof d !== 'object') return null
  if (event.type === 'llm/retry') return d.failure || null
  if (event.type === 'turn/end' && d.reason && d.reason.kind === 'error') return d.reason.error || null
  return null
}

/** 命中限流 / 过载 / 额度不足时返回 { code, status, message }，否则 null（普通 500 不误报）。 */
export function overloadOf(failure) {
  if (!failure || typeof failure !== 'object') return null
  const code = String(failure.code || '')
  const status = Number(failure.status) || 0
  const msg = String(failure.message || '')
  if (OVERLOAD_CODES.has(code) || status === 429 || status === 503 || OVERLOAD_TEXT.test(msg)) {
    return { code: code || (status ? 'HTTP_' + status : 'OVERLOAD'), status, message: msg.slice(0, 160) }
  }
  return null
}

/** 单次请求的上下文 token = 本次输入（含缓存命中）；不含输出。 */
export function contextTokensOf(usage) {
  if (!usage || typeof usage !== 'object') return 0
  return (Number(usage.inputTokens) || 0) + (Number(usage.cacheReadTokens) || 0)
}
