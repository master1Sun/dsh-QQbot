import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { disabledFeatureForEndpoint, type FeatureName } from "../src/host/core.js";
import { TOOL_FEATURE, buildQqbotTools } from "../src/host/chat/tools.js";
import { installAiOps } from "../src/host/features/ai-ops.js";
import {
  findNavFeature,
  getNavContributions,
  getOverviewMetricContributions,
  isFeatureEnabled,
  onFeatureFlagsChanged,
  registerFeatureUi,
  setEnabledFeatures,
} from "../src/client/registry.js";

function fakeCore(features: FeatureName[]): any {
  return { features: new Set<string>(features) };
}

test("RPC 门控：ai.* 由 group 或 guild 任一开启放行，guild.* 只由 guild 放行", () => {
  const none = fakeCore(["core"]);
  assert.equal(disabledFeatureForEndpoint(none, "ai.stats"), "group");
  assert.equal(disabledFeatureForEndpoint(none, "ai.logs"), "group");

  const groupOnly = fakeCore(["core", "group"]);
  assert.equal(disabledFeatureForEndpoint(groupOnly, "ai.stats"), null);
  assert.equal(disabledFeatureForEndpoint(groupOnly, "guild.list"), "guild");

  const guildOnly = fakeCore(["core", "guild"]);
  assert.equal(disabledFeatureForEndpoint(guildOnly, "ai.logs"), null);
  assert.equal(disabledFeatureForEndpoint(guildOnly, "guild.list"), null);
});

test("工具分组：qqbot_manage / qqbot_api_* 归共享 aiOps，qqbot_request_approval 归 group", () => {
  assert.equal(TOOL_FEATURE.qqbot_manage, "aiOps");
  assert.equal(TOOL_FEATURE.qqbot_api_help, "aiOps");
  assert.equal(TOOL_FEATURE.qqbot_api_call, "aiOps");
  assert.equal(TOOL_FEATURE.qqbot_request_approval, "group");
});

test("qqbot_api_help 按 scope 校验对应功能插件开关", async () => {
  const logger = { warn() {}, info() {}, error() {} };
  const tools = buildQqbotTools({
    bots: {} as any,
    store: {} as any,
    logger,
    aiOps: {} as any,
    hasFeature: (name: string) => name === "guild",
  });
  const apiHelp = tools.find((t: any) => t.name === "qqbot_api_help") as any;
  assert.ok(apiHelp);
  await assert.rejects(
    apiHelp.execute({ scope: "group", keyword: "禁言" }, {}),
    /群聊.*未启用/,
  );
  const ok = await apiHelp.execute({ scope: "guild", keyword: "禁言" }, {});
  assert.equal((ok as any).ok ?? true, true);
});

test("aiOps 引用计数：group 与 guild 共享一个实例与一套工具，全部释放才卸载", async () => {
  const prevHome = process.env.DSH_HOME;
  const tmp = await mkdtemp(join(tmpdir(), "qqbot-aiops-test-"));
  process.env.DSH_HOME = tmp;
  const registered = new Map<string, any>();
  try {
    const core: any = {
      ctx: {
        get: (name: string) => name === "tools"
          ? { register: (def: any) => { registered.set(def.name, def); return () => registered.delete(def.name); } }
          : undefined,
      },
      bots: {},
      schedules: {},
      getHostLlm: () => undefined,
      resolveModelSel: () => undefined,
      logger: { warn() {}, info() {}, error() {} },
      features: new Set(["group"]),
      services: {},
    };
    const d1 = installAiOps(core);
    const instance = core.services.aiOps;
    assert.ok(instance);
    assert.deepEqual([...registered.keys()].sort(), ["qqbot_api_call", "qqbot_api_help", "qqbot_manage"]);

    const d2 = installAiOps(core);
    assert.equal(core.services.aiOps, instance, "第二次安装复用同一实例");
    assert.equal(registered.size, 3, "工具不重复注册");

    d1();
    d1();
    assert.ok(core.services.aiOps, "重复释放已释放句柄不影响计数");
    assert.equal(registered.size, 3);

    d2();
    assert.equal(core.services.aiOps, undefined);
    assert.equal(registered.size, 0, "最后一个引用释放后工具被卸载");

    const d3 = installAiOps(core);
    assert.ok(core.services.aiOps);
    d3();
    assert.equal(core.services.aiOps, undefined);
  } finally {
    if (prevHome === undefined) delete process.env.DSH_HOME;
    else process.env.DSH_HOME = prevHome;
    try { await rm(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 }); } catch { /* 句柄释放延迟时留给系统清理 */ }
  }
});

test("前端注册表：按后端 features 集合过滤入口，findNavFeature 保留已关闭项供提示", () => {
  const flagEvents: Array<Set<string> | null> = [];
  const offFlags = onFeatureFlagsChanged((s) => flagEvents.push(s));
  const offA = registerFeatureUi({
    id: "alpha",
    nav: [{ id: "nav-alpha", group: "run", label: () => "A", render: () => null }],
    overviewMetrics: [{ id: "m-alpha", render: () => null }],
  });
  const offB = registerFeatureUi({
    id: "beta",
    nav: [{ id: "nav-beta", group: "run", label: () => "B", render: () => null }],
    overviewMetrics: [{ id: "m-beta", render: () => null }],
  });
  try {
    setEnabledFeatures(["alpha", "beta"]);
    assert.equal(getNavContributions().filter((n) => n.id.startsWith("nav-")).length, 2);

    setEnabledFeatures(["alpha"]);
    setEnabledFeatures(["alpha"]);
    assert.deepEqual(getNavContributions().filter((n) => n.id.startsWith("nav-")).map((n) => n.id), ["nav-alpha"]);
    assert.deepEqual(getOverviewMetricContributions().filter((m) => m.id.startsWith("m-")).map((m) => m.id), ["m-alpha"]);
    assert.equal(isFeatureEnabled("beta"), false);
    assert.equal(findNavFeature("nav-beta")?.featureId, "beta");
    assert.deepEqual(flagEvents.filter(Boolean).length, 2, "相同集合不重复触发通知");
  } finally {
    offA();
    offB();
    offFlags();
  }
});
