import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, mkdir, realpath, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { renderMarkdown } from "../src/client/md.js";
import { isPermissionAdmin } from "../src/host/infra/permissions.js";
import { assertLocalMediaPath, assertSafeMediaUrl, isReservedIPv6, isReservedIp } from "../src/host/infra/net-guard.js";
import { ApprovalManager, type ApprovalInteractionEvent } from "../src/host/messaging/approval.js";
import { Outbox } from "../src/host/messaging/outbox.js";
import { chunkReply, createBotState, markIncoming } from "../src/host/messaging/state.js";
import { formatQuoteContext } from "../src/host/messaging/ref-index.js";
import { nextCronRun, tzOffsetMs, wallToEpoch } from "../src/shared/cron.js";
import { closeDb } from "../src/host/infra/db.js";
import { extractQqErrorCode, formatQqApiErrorZh } from "../src/shared/qq-error.js";

const quietLogger = { info() {}, warn() {}, error() {} };

test("md.ts：引用块与普通段落的 HTML 均被转义，不产出可执行标签", () => {
  const out = renderMarkdown("> <img src=x onerror=alert(1)>\n> <script>alert(2)</script>\n\n普通 <b>文本</b>");
  assert.ok(!out.includes("<img"), out);
  assert.ok(!out.includes("<script>"), out);
  assert.ok(out.includes("<blockquote>"), out);
  assert.ok(out.includes("&lt;img"), out);
  const entityQuote = renderMarkdown("&gt; <svg onload=alert(3)>");
  assert.ok(!entityQuote.includes("<svg"), entityQuote);
});

test("isPermissionAdmin：空名单 fail closed，显式 * 或命中名单才放行", () => {
  assert.equal(isPermissionAdmin([], "user1"), false);
  assert.equal(isPermissionAdmin(undefined as unknown as string[], "user1"), false);
  assert.equal(isPermissionAdmin(["*"], "user1"), true);
  assert.equal(isPermissionAdmin(["admin1"], "admin1"), true);
  assert.equal(isPermissionAdmin(["admin1"], "user1"), false);
  assert.equal(isPermissionAdmin(["admin1"], ""), false);
});

test("assertLocalMediaPath：敏感文件与白名单外路径强制拒绝，工作区内普通图片放行", async () => {
  const root = await mkdtemp(join(tmpdir(), "qqbot-media-"));
  try {
    const allowed = join(root, "ws");
    const outside = join(root, "outside");
    await mkdir(allowed, { recursive: true });
    await mkdir(outside, { recursive: true });
    const okImg = join(allowed, "pic.png");
    await writeFile(okImg, "fake-png");
    const dbFile = join(allowed, "qqbot.db");
    await writeFile(dbFile, "secret");
    const envFile = join(allowed, ".env");
    await writeFile(envFile, "KEY=1");
    const keyFile = join(allowed, "tls.pem");
    await writeFile(keyFile, "pem");
    const outsideFile = join(outside, "a.png");
    await writeFile(outsideFile, "png");

    const guard = { localPathWhitelist: false, allowedRoots: [allowed], logger: quietLogger };
    assert.equal(await assertLocalMediaPath(okImg, guard), await realpath(okImg));
    await assert.rejects(() => assertLocalMediaPath(dbFile, guard), /敏感|禁止/);
    await assert.rejects(() => assertLocalMediaPath(envFile, guard), /敏感|禁止/);
    await assert.rejects(() => assertLocalMediaPath(keyFile, guard), /敏感|禁止/);
    await assert.rejects(() => assertLocalMediaPath(outsideFile, guard), /允许范围/);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("assertSafeMediaUrl：关闭 ssrfGuard 时仍拒绝内网与回环 IP 字面量", async () => {
  const guard = { ssrfGuard: false, logger: quietLogger };
  await assert.rejects(() => assertSafeMediaUrl("http://127.0.0.1/a.png", guard));
  await assert.rejects(() => assertSafeMediaUrl("http://192.168.1.10/a.png", guard));
  await assert.rejects(() => assertSafeMediaUrl("http://10.0.0.5/a.png", guard));
  await assert.rejects(() => assertSafeMediaUrl("http://[::1]/a.png", guard));
  await assert.rejects(() => assertSafeMediaUrl("http://[::ffff:127.0.0.1]/a.png", guard));
  await assert.rejects(() => assertSafeMediaUrl("http://[2001:db8::1]/a.png", guard));
  await assert.rejects(() => assertSafeMediaUrl("http://[64:ff9b::10.0.0.1]/a.png", guard));
});

test("isReservedIPv6：覆盖文档段、NAT64、6to4 与 IPv4 映射", () => {
  for (const ip of [
    "::", "::1", "fc00::1", "fd12::1", "fe80::1", "ff02::1",
    "::ffff:127.0.0.1", "::10.0.0.1", "2001:db8::1", "2001:0db8::1",
    "64:ff9b::10.0.0.1", "64:ff9b:1:0:0:0:0:10.0.0.1",
    "2002:0a00:0001::1", "2001:0:4136:e378:8000:63bf:3fff:fdd2", "2001:0::1",
  ]) {
    assert.equal(isReservedIPv6(ip), true, `应判保留：${ip}`);
    assert.equal(isReservedIp(ip), true, `应判保留：${ip}`);
  }
  assert.equal(isReservedIPv6("2001:4860:4860::8888"), false);
  assert.equal(isReservedIPv6("fe80::1%eth0"), true);
});

function makeInteraction(opts: { id: string; buttonData: string; clicker: string; group?: string; user?: string }): ApprovalInteractionEvent {
  return {
    id: opts.id,
    ...(opts.group ? { group_openid: opts.group, group_member_openid: opts.clicker } : { user_openid: opts.user ?? opts.clicker }),
    data: { resolved: { button_data: opts.buttonData } },
  };
}

test("ApprovalManager：按钮权限仅群主/管理员，非授权点击不消费审批，授权点击放行", async () => {
  const sent: Array<{ content: string; opts?: Record<string, unknown> }> = [];
  const acks: string[] = [];
  const client = {
    async sendMarkdown(_t: unknown, content: string, opts?: Record<string, unknown>) {
      sent.push({ content, opts });
      return "msg-1";
    },
    async sendText() { return "msg-2"; },
    async acknowledgeInteraction(_id: string, prompt?: string) { acks.push(prompt ?? ""); },
  };
  const mgr = new ApprovalManager(client, quietLogger);
  try {
    const pendingPromise = mgr.request(
      { scope: "group", openid: "g1" },
      { title: "执行命令", timeoutSeconds: 30, requester: "admin-a", allowedOpenids: ["admin-a", "admin-b"] },
    );
    // 等微任务让 sendMarkdown 完成，取出按钮 data
    await new Promise((r) => setImmediate(r));
    assert.equal(mgr.pendingCount, 1);
    const keyboard = sent[0]?.opts?.keyboard as { content?: { rows?: Array<{ buttons?: Array<Record<string, any>> }> } };
    const btn = keyboard.content!.rows![0].buttons![0];
    assert.equal(btn.action.permission.type, 1);
    const allowData = String(btn.action.data);

    // 非授权成员点击：不消费 pending
    const consumedBad = await mgr.handleInteraction(makeInteraction({ id: "i1", buttonData: allowData, clicker: "stranger", group: "g1" }));
    assert.equal(consumedBad, true);
    assert.equal(mgr.pendingCount, 1);
    assert.ok(acks[0].length > 0);

    // 其他群同 id 点击：不消费
    await mgr.handleInteraction(makeInteraction({ id: "i2", buttonData: allowData, clicker: "admin-a", group: "other-group" }));
    assert.equal(mgr.pendingCount, 1);

    // 白名单管理员点击：放行
    const consumedOk = await mgr.handleInteraction(makeInteraction({ id: "i3", buttonData: allowData, clicker: "admin-b", group: "g1" }));
    assert.equal(consumedOk, true);
    assert.equal(await pendingPromise, "allow");
    assert.equal(mgr.pendingCount, 0);
  } finally {
    mgr.dispose();
  }
});

test("ApprovalManager：无白名单时仅发起人可点；配额不足直接拒绝且不发送", async () => {
  let keyboardData = "";
  const client = {
    async sendMarkdown(_t: unknown, _c: string, opts?: Record<string, unknown>) {
      const kb = opts?.keyboard as { content?: { rows?: Array<{ buttons?: Array<Record<string, any>> }> } };
      keyboardData = String(kb?.content?.rows?.[0]?.buttons?.[0]?.action?.data ?? "");
      return "m1";
    },
    async acknowledgeInteraction() {},
  };
  const mgr = new ApprovalManager(client, quietLogger);
  try {
    const p = mgr.request({ scope: "c2c", openid: "u1" }, { title: "t", requester: "u1", timeoutSeconds: 30 });
    await new Promise((r) => setImmediate(r));
    assert.ok(keyboardData);
    await mgr.handleInteraction(makeInteraction({ id: "x1", buttonData: keyboardData, clicker: "other", user: "other" }));
    assert.equal(mgr.pendingCount, 1);
    await mgr.handleInteraction(makeInteraction({ id: "x2", buttonData: keyboardData, clicker: "u1", user: "u1" }));
    assert.equal(await p, "allow");
  } finally {
    mgr.dispose();
  }

  let sentCalled = false;
  const limited = new ApprovalManager({
    async sendMarkdown() { sentCalled = true; return "m"; },
    async acknowledgeInteraction() {},
  }, quietLogger, { consume: async () => false, refund: async () => {}, onSent: () => {} });
  await assert.rejects(() => limited.request({ scope: "c2c", openid: "u1" }, { title: "t" }), /配额/);
  assert.equal(sentCalled, false);
});


test("Outbox：并发 flush 互斥不重复发送；达到重试上限丢弃并触发 onDrop", async () => {
  const prevHome = process.env.DSH_HOME;
  const home = await mkdtemp(join(tmpdir(), "qqbot-outbox-"));
  process.env.DSH_HOME = home;
  try {
    const dropped: string[] = [];
    const outbox = new Outbox(quietLogger, (items) => dropped.push(...items.map((i) => i.content)));
    await outbox.push({ appId: "app1", scope: "group", openid: "g1", content: "hello" });
    let calls = 0;
    let release!: () => void;
    const gate = new Promise<void>((r) => { release = r; });
    const sender = async () => { calls += 1; await gate; };
    const f1 = outbox.flush(sender);
    const f2 = outbox.flush(sender);
    await new Promise((r) => setTimeout(r, 30));
    release();
    await Promise.all([f1, f2]);
    assert.equal(calls, 1);
    assert.equal(outbox.size(), 0);

    await outbox.push({ appId: "app1", scope: "group", openid: "g1", content: "bad" });
    for (let i = 0; i < 5; i++) {
      await outbox.flush(async () => { throw new Error("network down"); });
    }
    assert.equal(outbox.size(), 0);
    assert.deepEqual(dropped, ["bad"]);
  } finally {
    closeDb();
    if (prevHome === undefined) delete process.env.DSH_HOME;
    else process.env.DSH_HOME = prevHome;
    await rm(home, { recursive: true, force: true });
  }
});

test("markIncoming：按 message id 去重孪生事件，不误杀 15 秒内同文重发", () => {
  const state = createBotState();
  const t0 = 1_000_000;
  assert.equal(markIncoming(state, "g1", "u1", "好的", t0, "m1"), true);
  assert.equal(markIncoming(state, "g1", "u1", "好的", t0 + 100, "m1"), false);
  assert.equal(markIncoming(state, "g1", "u1", "好的", t0 + 200, "m2"), true);
  assert.equal(markIncoming(state, "g1", "u1", "好的", t0 + 300), true);
  assert.equal(markIncoming(state, "g1", "u1", "好的", t0 + 400), false);
});

test("chunkReply：emoji 代理对不被劈成两半；formatQuoteContext 按 maxChars 截断", () => {
  const chunks = chunkReply(`开头${"😀".repeat(60)}结尾`, 21, 20);
  for (const c of chunks) assert.ok(c.isWellFormed(), `分片含未配对代理项：${c}`);
  const q = { content: "字".repeat(200), senderName: "", idx: "", attachments: [] };
  const ctx = formatQuoteContext(q, 50);
  assert.ok(ctx.includes("…"));
  assert.ok(ctx.length < 150, ctx.length.toString());
});

test("cron DST：纽约夏令时偏移正确，春季不存在的 02:30 跳过，回拨取首次出现", () => {
  assert.equal(tzOffsetMs(wallToEpoch(2026, 1, 15, 12, 0, "America/New_York"), "America/New_York"), -5 * 3600_000);
  assert.equal(tzOffsetMs(wallToEpoch(2026, 7, 15, 12, 0, "America/New_York"), "America/New_York"), -4 * 3600_000);

  // 2026-03-08 美国春季跳表：02:00-02:59 不存在
  const afterJump = nextCronRun("30 2 * * *", "America/New_York", new Date("2026-03-08T06:00:00.000Z"));
  assert.ok(afterJump);
  assert.equal(afterJump.toISOString(), "2026-03-09T06:30:00.000Z");

  // 2026-11-01 美国秋季回拨：01:30 首次出现（EDT, UTC-4）对应 05:30Z
  const beforeFall = nextCronRun("30 1 * * *", "America/New_York", new Date("2026-11-01T04:00:00.000Z"));
  assert.ok(beforeFall);
  assert.equal(beforeFall.toISOString(), "2026-11-01T05:30:00.000Z");
});

test("qq-error：错误响应转为可读文案且提取错误码，不拼接原始 JSON", () => {
  const msg = formatQqApiErrorZh("素材上传", { code: "40093006", message: "请求参数错误", trace_id: "abc" });
  assert.ok(msg.includes("40093006"));
  assert.ok(msg.includes("素材上传参数错误"));
  assert.ok(!msg.includes("{"));
  assert.equal(extractQqErrorCode({ code: 40034105 }), "40034105");
  assert.equal(extractQqErrorCode("失败 [错误码 40093006]"), "40093006");
});
