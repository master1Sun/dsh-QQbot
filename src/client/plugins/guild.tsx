/**
 * 频道插件 UI 贡献：不注册独立页面，仅保留后端频道与 API 能力。
 */
import type { FeatureUiContribution } from "../runtime.js";
import { registerFeatureUi } from "../registry.js";

/** 构造频道插件的 UI 贡献（无页面入口）。 */
export function guildFeatureUi(): FeatureUiContribution {
  return { id: "guild" };
}

export const name = "qqbot-guild-ui";
export const inject: string[] = [];

export function apply(ctx: any) {
  ctx.effect(() => registerFeatureUi(guildFeatureUi()), "qqbot-guild-ui: register");
}
