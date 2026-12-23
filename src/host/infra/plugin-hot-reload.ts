/**
 * qqbot 功能插件热启停：dsh 插件管理修改 cordis.patch.yml 后即时生效，无需重启宿主。
 *
 * dsh 的 cordis 插件树本身只在启动时组合；本模块监听当前 profile 的
 * `cordis.patch.yml`，对照 bundle 默认开关解析出各 `qqbot-<feature>` 的期望状态，
 * 与 core.features 实时比较后：
 *   - 开启 → 动态 `ctx.plugin()` 挂载对应独立功能包；
 *   - 关闭 → 调用该条目 cordis fiber 的 dispose 撤销服务、钩子与 RPC 前缀。
 * 变更会经 core.enableFeature / 条目 dispose 自动广播 `features-changed`，设置页即时联动。
 */
import { existsSync, readFileSync, watchFile, unwatchFile } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { load as loadYaml } from "js-yaml";
import type { Context } from "@deepseek-ai/cordis";
import { FEATURE_NAMES, type FeatureName, type QqbotCore } from "../core.js";

const HOT_FEATURES = FEATURE_NAMES.filter((f): f is Exclude<FeatureName, "core"> => f !== "core");

type PatchEntry = { id?: string; disabled?: boolean; name?: string; insert?: PatchEntry[] };

/** 解析 patch 里 `qqbot-*` 条目的 disabled 覆盖表（兼容顶层数组与 `- insert:` 包装）。 */
export function parsePatchDisabled(text: string): Map<string, boolean> {
  const out = new Map<string, boolean>();
  let doc: unknown;
  try { doc = loadYaml(text); } catch { return out; }
  const entries: PatchEntry[] = [];
  const collect = (node: unknown): void => {
    if (Array.isArray(node)) {
      for (const item of node) collect(item);
    } else if (node && typeof node === "object") {
      const rec = node as PatchEntry;
      if (rec.insert) collect(rec.insert);
      if (rec.id) entries.push(rec);
    }
  };
  collect(doc);
  for (const entry of entries) {
    if (entry?.id && typeof entry.disabled === "boolean") out.set(entry.id, entry.disabled);
  }
  return out;
}

/** 当前 profile 名（与 dsh 启动参数一致，默认 web）。 */
export function detectProfile(argv: string[] = process.argv): string {
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i] ?? "";
    const eq = /^--profile=(.+)$/.exec(arg)?.[1];
    if (eq) return eq;
    if (arg === "--profile" && argv[i + 1]) return argv[i + 1]!;
  }
  return process.env.DSH_PROFILE || "web";
}

/** 期望的功能开关集合：bundle 默认值 + 当前 profile 覆盖。 */
export function desiredFeatures(bundlePatchText: string, profilePatchText: string): Set<FeatureName> {
  const defaults = parsePatchDisabled(bundlePatchText);
  const overrides = parsePatchDisabled(profilePatchText);
  const enabled = new Set<FeatureName>(["core"]);
  for (const feature of HOT_FEATURES) {
    const id = `qqbot-${feature}`;
    const disabled = overrides.has(id) ? overrides.get(id) : defaults.get(id);
    if (disabled !== true) enabled.add(feature);
  }
  return enabled;
}

export function startFeatureHotReload(
  ctx: Context,
  core: QqbotCore,
  logger: Pick<Console, "info" | "warn" | "error">,
): () => void {
  const home = process.env.DSH_HOME || join(homedir(), ".dsh");
  const profile = detectProfile();
  const bundlePatch = new URL("../cordis.patch.yml", import.meta.url);
  const profilePatch = join(home, "profiles", profile, "cordis.patch.yml");
  const loaded = new Map<Exclude<FeatureName, "core">, unknown>();
  const busy = new Set<Exclude<FeatureName, "core">>();
  let stopped = false;
  let timer: ReturnType<typeof setTimeout> | undefined;

  const sync = async () => {
    if (stopped) return;
    let bundleText = "";
    let profileText = "";
    try { bundleText = readFileSync(bundlePatch, "utf8"); } catch { return; }
    try { profileText = readFileSync(profilePatch, "utf8"); } catch { /* 尚未生成用户覆盖层 */ }
    const wanted = desiredFeatures(bundleText, profileText);
    for (const feature of HOT_FEATURES) {
      if (busy.has(feature)) continue;
      const shouldEnable = wanted.has(feature);
      const isEnabled = core.features.has(feature);
      if (shouldEnable === isEnabled) continue;
      busy.add(feature);
      try {
        if (shouldEnable) {
          const modUrl = new URL(`../plugins/${feature}/lib/index.js`, import.meta.url);
          const mod = await import(modUrl.href) as { default?: unknown };
          const plugin = mod.default ?? mod;
          const fork = (ctx as unknown as { plugin: (p: unknown) => unknown }).plugin(plugin);
          loaded.set(feature, fork);
          logger.info(`[dsh-qqbot] 插件热启用：${feature}`);
        } else {
          const disposer = core.featureDisposers.get(feature);
          if (disposer) {
            await Promise.resolve(disposer());
          } else {
            const fork = loaded.get(feature) as { dispose?: () => void } | undefined;
            fork?.dispose?.();
            loaded.delete(feature);
          }
          logger.info(`[dsh-qqbot] 插件热关闭：${feature}`);
        }
      } catch (error) {
        logger.warn(`[dsh-qqbot] 插件热切换失败（${feature}）:`, error);
      } finally {
        busy.delete(feature);
      }
    }
  };

  const schedule = () => {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => { timer = undefined; void sync(); }, 400);
  };

  if (existsSync(profilePatch)) {
    watchFile(profilePatch, { interval: 800 }, schedule);
  } else {
    // 用户覆盖层尚未生成时低频轮询一次，出现后切入监听。
    const wait = setInterval(() => {
      if (existsSync(profilePatch)) {
        clearInterval(wait);
        watchFile(profilePatch, { interval: 800 }, schedule);
        schedule();
      }
    }, 1500);
    wait.unref?.();
    return () => { stopped = true; clearInterval(wait); if (timer) clearTimeout(timer); };
  }

  return () => {
    stopped = true;
    unwatchFile(profilePatch, schedule);
    if (timer) clearTimeout(timer);
  };
}
