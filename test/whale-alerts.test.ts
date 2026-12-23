import { test } from "node:test";
import assert from "node:assert/strict";
import {
  CONTEXT_WARN_TOKENS, OVERLOAD_IDLE_MS,
  failureOf, overloadOf, contextTokensOf,
} from "../vendor/whale/lib/alerts.mjs";

test("whale alerts: 识别 llm/retry 与 turn/end 的过载失败", () => {
  const retry = failureOf({
    type: "llm/retry",
    data: { failure: { code: "RATE_LIMIT", status: 429, message: "The model is currently overloaded" } },
  });
  assert.equal(overloadOf(retry)?.code, "RATE_LIMIT");

  const ended = failureOf({
    type: "turn/end",
    data: { reason: { kind: "error", error: { code: "ACCOUNT_QUOTA", message: "Insufficient balance", status: 402 } } },
  });
  assert.equal(overloadOf(ended)?.code, "ACCOUNT_QUOTA");

  assert.ok(overloadOf({ code: "UNKNOWN", status: 503, message: "service unavailable" }));
  assert.equal(overloadOf({ code: "SERVER", status: 500, message: "internal error" }), null);
  assert.equal(overloadOf({ code: "INVALID_REQUEST", status: 400, message: "bad request" }), null);
  assert.equal(failureOf({ type: "turn/end", data: { reason: { kind: "completed" } } }), null);
});

test("whale alerts: 上下文 token 只计本次输入（含缓存命中）", () => {
  assert.equal(CONTEXT_WARN_TOKENS, 100000);
  assert.ok(OVERLOAD_IDLE_MS > 0);
  assert.equal(contextTokensOf({ inputTokens: 60000, cacheReadTokens: 45000, outputTokens: 9000 }), 105000);
  assert.equal(contextTokensOf({ cacheReadTokens: 2000 }), 2000);
  assert.equal(contextTokensOf(null), 0);
  assert.ok(105000 >= CONTEXT_WARN_TOKENS);
  assert.ok(2000 < CONTEXT_WARN_TOKENS);
});
