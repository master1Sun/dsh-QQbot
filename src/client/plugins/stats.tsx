/**
 * Token 用量插件 UI 贡献：在概览页底部注册 Token 用量区块。
 */
import { h, type FeatureUiContribution } from "../runtime.js";
import { registerFeatureUi } from "../registry.js";
import { TokenUsagePane } from "../views/token-usage.js";

/** 构造 Token 用量的 UI 贡献。 */
export function statsFeatureUi(): FeatureUiContribution {
  return {
    id: "stats",
    overviewSections: [{
      id: "stats-token",
      order: 20,
      render: (props: { rpcCall: any; appId: string }) =>
        h("div", { className: "qbot-ovTokenRow" }, h(TokenUsagePane, { rpcCall: props.rpcCall, appId: props.appId })),
    }],
  };
}

export const name = "qqbot-stats-ui";
export const inject: string[] = [];

export function apply(ctx: any) {
  ctx.effect(() => registerFeatureUi(statsFeatureUi()), "qqbot-stats-ui: register");
}
