import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, rm, readFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { closeDb, getDb } from "../src/host/infra/db.js";
import { StatsStore } from "../src/host/infra/stats.js";

async function withHome(fn: (home: string) => Promise<void>): Promise<void> {
  const home = await mkdtemp(join(tmpdir(), "qqbot-core-stats-"));
  const prev = process.env.DSH_HOME;
  process.env.DSH_HOME = home;
  try {
    await fn(home);
  } finally {
    if (prev === undefined) delete process.env.DSH_HOME;
    else process.env.DSH_HOME = prev;
    closeDb();
    await rm(home, { recursive: true, force: true });
  }
}

test("基础运行统计：计数/按天/按小时独立落在 stats/ 键下，与归档目录隔离", async () => {
  await withHome(async () => {
    const store = new StatsStore(console);
    const appId = "1905271119";
    await store.save(appId, { received: 12, sessions: 3, replies: 7, proactive: 2, errors: 1 });
    await store.saveDaily(appId, { "2026-12-23": 12 });
    await store.saveHourly(appId, { "2026-12-23T16": 4 });

    assert.deepEqual(await store.load(appId), { received: 12, sessions: 3, replies: 7, proactive: 2, errors: 1 });
    assert.deepEqual(await store.loadDaily(appId), { "2026-12-23": 12 });
    assert.deepEqual(await store.loadHourly(appId), { "2026-12-23T16": 4 });

    const paths = (getDb().prepare("SELECT path FROM kv_text").all() as Array<{ path: string }>).map((r) => r.path);
    assert.equal(paths.filter((p) => p.startsWith("stats/")).length, 3);
    assert.equal(paths.filter((p) => p.startsWith("archive/")).length, 0);
    assert.ok(paths.every((p) => !p.startsWith("archive/")), "核心统计不得写入归档键");
  });
});

test("运营总览与入站链路：核心指标不依赖消息归档，归档调用按插件门控", async () => {
  const root = new URL("../", import.meta.url);
  const rule = await readFile(new URL("src/host/messaging/rule.ts", root), "utf8");
  const overview = await readFile(new URL("src/client/views/overview.tsx", root), "utf8");

  // 会话目录登记在归档门控之前；核心计数独立累加，不受 archiveOn 包裹。
  const counterAt = rule.indexOf("state.counters.received += 1");
  const registryAt = rule.indexOf("touchChat(bot.appId");
  const archiveGateAt = rule.indexOf('const archiveOn = !hasFeature || hasFeature("archive")');
  assert.ok(counterAt > 0 && registryAt > 0 && archiveGateAt > 0);
  assert.ok(registryAt < archiveGateAt, "会话目录登记不得依赖归档插件");
  const counterContext = rule.slice(Math.max(0, counterAt - 120), counterAt + 260);
  assert.ok(!counterContext.includes("archiveOn"), "收到消息计数不得依赖归档插件");
  assert.match(rule, /state\.dailyReceived\[today\]/);
  assert.match(rule, /state\.hourlyReceived\[hourKey\]/);
  assert.match(rule, /if \(archiveOn && \(eventType === "GROUP_MESSAGE_CREATE"/);
  assert.match(rule, /if \(archiveOn && target\.scope === "c2c"\)/);

  // 运营总览只从 BotInfo 取核心指标，归档统计由归档插件客户端模块自行注册。
  const archiveUi = await readFile(new URL("src/client/features/archive-overview.tsx", root), "utf8");
  const archivePlugin = await readFile(new URL("src/client/plugins/archive.tsx", root), "utf8");
  assert.match(overview, /const counters = bot\?\.counters/);
  assert.match(overview, /const daily = \(bot\?\.daily/);
  assert.match(overview, /const hourly = \(bot\?\.hourly/);
  assert.match(overview, /getOverviewMetricContributions\(\)/);
  assert.match(overview, /getOverviewSectionContributions\(\)/);
  assert.ok(!overview.includes('rpcCall("archive.stats"'), "归档统计不再写在核心概览里");
  assert.match(archiveUi, /rpcCall\("archive\.stats"/);
  assert.match(archivePlugin, /registerFeatureUi\(archiveFeatureUi\(\)\)/);
  assert.ok(!overview.includes('rpcCall("stats.tokens"'), "Token 用量已独立到 TokenUsagePane");
});
