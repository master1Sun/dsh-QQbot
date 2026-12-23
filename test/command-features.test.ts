import assert from "node:assert/strict";
import test from "node:test";
import { commandFeature, isCommandEnabled } from "../src/shared/command-features.js";
import { helpText, tr } from "../src/shared/reply-i18n.js";
import { runCommand, type CommandContext } from "../src/host/chat/commands.js";

const only = (...enabled: string[]) => (name: string) => enabled.includes(name);

test("命令与功能插件映射（含中文别名）", () => {
  assert.equal(commandFeature("/memory"), "memory");
  assert.equal(commandFeature("/记忆"), "memory");
  assert.equal(commandFeature("/forget"), "memory");
  assert.equal(commandFeature("/清空记忆"), "memory");
  assert.equal(commandFeature("/schedule"), "schedule");
  assert.equal(commandFeature("/定时"), "schedule");
  assert.equal(commandFeature("/定时消息"), "schedule");
  assert.equal(commandFeature("/help"), null);
  assert.equal(commandFeature("/status"), null);
  assert.equal(commandFeature("/perm"), null);
});

test("基础命令恒可用，功能命令随插件开关", () => {
  assert.equal(isCommandEnabled("/help", only()), true);
  assert.equal(isCommandEnabled("/memory", only()), false);
  assert.equal(isCommandEnabled("/memory", only("memory")), true);
  assert.equal(isCommandEnabled("/schedule", only("memory")), false);
  assert.equal(isCommandEnabled("/schedule", only("schedule")), true);
  // 未提供开关时按全开处理，保持向后兼容。
  assert.equal(isCommandEnabled("/forget"), true);
});

test("/help 只列出已启用功能对应的命令", () => {
  const coreOnlyZh = helpText("zh", only());
  assert.match(coreOnlyZh, /\/help/);
  assert.match(coreOnlyZh, /\/status/);
  assert.match(coreOnlyZh, /\/perm/);
  assert.doesNotMatch(coreOnlyZh, /\/memory|\/forget|\/schedule/);

  const withMemory = helpText("zh", only("memory"));
  assert.match(withMemory, /\/memory/);
  assert.match(withMemory, /\/forget/);
  assert.doesNotMatch(withMemory, /\/schedule/);

  const withAll = helpText("zh", only("core", "memory", "schedule"));
  assert.match(withAll, /\/schedule 查看/);
  assert.equal(withAll, helpText("zh"));

  const coreOnlyEn = helpText("en", only());
  assert.match(coreOnlyEn, /\/help/);
  assert.doesNotMatch(coreOnlyEn, /\/memory|\/forget|\/schedule/);
});

test("功能插件关闭时对应命令不执行、并给出提示", async () => {
  const replies: string[] = [];
  const ctx: CommandContext = {
    getConfig: () => ({ appId: "app1", replyLocale: "zh" } as any),
    state: { recordBySession: new Map(), chatSession: new Map(), counters: {} } as any,
    client: { sendReply: async (_target: any, content: string) => { replies.push(content); return "msg1"; } } as any,
    agents: { get: () => undefined },
    schedules: { add: async () => { throw new Error("should not run"); } } as any,
    memory: { load: async () => { throw new Error("should not run"); } } as any,
    hasFeature: only(),
    logger: console,
    appId: "app1",
  };
  const meta = { scope: "c2c" as const, openid: "user1", sender: "user1", msgId: "m1" };

  const off = await runCommand("/schedule 每天 09:00 喝水", meta, ctx);
  assert.equal(off.handled, true);
  assert.equal(replies.length, 1);
  assert.equal(replies[0], tr("zh", "cmd.featureDisabled"));

  replies.length = 0;
  const memOff = await runCommand("/记忆", meta, ctx);
  assert.equal(memOff.handled, true);
  assert.equal(replies[0], tr("zh", "cmd.featureDisabled"));

  replies.length = 0;
  await runCommand("/help", meta, ctx);
  assert.equal(replies.length, 1);
  assert.doesNotMatch(replies[0], /\/schedule|\/memory/);
});
