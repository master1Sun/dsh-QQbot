import { test } from "node:test";
import assert from "node:assert/strict";
import {
  decisionToOutcome,
  describeApprovalRequest,
  type ApprovalDecision,
} from "../src/host/messaging/approval.js";

// ── decisionToOutcome：只有明确允许才放行，其余一律 fail closed ──────────────

test("decisionToOutcome：allow → allowed-once（唯一放行）", () => {
  assert.equal(decisionToOutcome("allow" as ApprovalDecision), "allowed-once");
});

test("decisionToOutcome：deny / timeout → rejected（fail closed）", () => {
  assert.equal(decisionToOutcome("deny" as ApprovalDecision), "rejected");
  assert.equal(decisionToOutcome("timeout" as ApprovalDecision), "rejected");
});

// ── describeApprovalRequest：多语言理由收敛 ───────────────────────────────────

test("describeApprovalRequest：优先取中文展示文案", () => {
  const out = describeApprovalRequest("raw reason", { en: "Delete the file", zh: "删除文件" });
  assert.equal(out, "删除文件");
});

test("describeApprovalRequest：无中文时回退英文", () => {
  const out = describeApprovalRequest("raw reason", { en: "Delete the file" });
  assert.equal(out, "Delete the file");
});

test("describeApprovalRequest：无 displayReason 时回退原始 reason", () => {
  assert.equal(describeApprovalRequest("  需要删除临时目录  ", undefined), "需要删除临时目录");
  assert.equal(describeApprovalRequest("理由", {}), "理由");
});

test("describeApprovalRequest：全空返回空串，超长截断到 400", () => {
  assert.equal(describeApprovalRequest(undefined, undefined), "");
  assert.equal(describeApprovalRequest("", null), "");
  assert.equal(describeApprovalRequest("x".repeat(500), undefined).length, 400);
});

test("describeApprovalRequest：数组/非字符串值不被当成文案", () => {
  assert.equal(describeApprovalRequest(123, { zh: ["不是字符串"] }), "");
  assert.equal(describeApprovalRequest(123, { en: 456 }), "");
});
