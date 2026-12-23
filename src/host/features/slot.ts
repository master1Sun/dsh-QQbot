/**
 * 独立功能插件的 cordis 插槽入口。
 *
 * 每个功能都是一个独立的本地插件包（@sunjuntao/dsh-qqbot-<feature>），
 * 由 cordis.patch.yml 以插槽方式插入宿主；启动时在 cordis 上声明自己的
 * `qqbot.feature.<name>` 服务槽，并从 `qqbot` 服务槽取得基础连接实例。
 * 基础连接关闭时功能包不会启动，开启后即热联合运行；各功能包彼此独立。
 */
import type { Context } from "@deepseek-ai/cordis";
import { waitForCore, type FeatureName } from "../core.js";
import { applyFeature } from "./index.js";

/** 与基础连接一致的宿主依赖，保证 cordis 按相同顺序激活。 */
export const inject = ["connection", "webServer", "agents", "agentPresets", "permissionPresets", "qqbot"];

export async function applyFeatureSlot(
  ctx: Context,
  feature: Exclude<FeatureName, "core">,
): Promise<() => void> {
  const host = ctx as unknown as {
    get?: (name: string, strict?: boolean) => unknown;
    provide?: (name: string, value?: unknown) => () => void;
    logger?: unknown;
  };
  const disposeSlot = host.provide?.(`qqbot.feature.${feature}`, { feature }) ?? (() => {});
  const raw = host.logger;
  const logger = typeof raw === "function"
    ? (raw as (name: string) => Pick<Console, "info" | "warn" | "error">)("dsh-qqbot")
    : console;
  const core = await waitForCore(logger, feature, ctx);
  if (!core) return disposeSlot;
  const dispose = await applyFeature(ctx, feature);
  // 记录该 cordis fiber 的卸载入口：插件管理把开关改为关闭时可即时热卸载，无需重启宿主。
  const fiber = (ctx as unknown as { fiber?: { dispose?: () => void } }).fiber;
  if (fiber?.dispose) core.featureDisposers.set(feature, () => fiber.dispose?.());
  return () => {
    try {
      dispose();
    } finally {
      core.featureDisposers.delete(feature);
      disposeSlot();
    }
  };
}
