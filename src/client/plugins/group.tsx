/**
 * 群插件 UI 贡献：按群配置页、群自动禁言页与群聊配置行。
 */
import { h, t, type FeatureUiContribution, type FeatureViewProps } from "../runtime.js";
import { registerFeatureUi } from "../registry.js";
import { PlatformTools } from "../dialogs/platform-tools.js";
import { GroupChatRows } from "../features/group-config-rows.js";
import { GroupOverrideView } from "../features/group-override.js";
import { useGroupAutoReplies } from "../features/group-auto-replies.js";

function GroupModerationView(props: FeatureViewProps) {
  const { rpcCall, appId, groups, form, flash } = props;
  const { map: autoReplies, save: saveAutoReplies } = useGroupAutoReplies(rpcCall);
  const overrides = (form.groupOverrides && typeof form.groupOverrides === "object" && !Array.isArray(form.groupOverrides))
    ? form.groupOverrides as Record<string, Record<string, unknown>>
    : {};
  return h(PlatformTools, {
    rpcCall,
    appId,
    groups,
    onNotify: (text: string, tone?: "success" | "error") => flash(text, tone ?? "success"),
    embedded: true,
    focus: { nav: "g:moderation" },
    groupOverrides: overrides,
    autoReplies,
    onSaveAutoReplies: saveAutoReplies,
  });
}

/** 构造群聊能力的 UI 贡献。 */
export function groupFeatureUi(): FeatureUiContribution {
  return {
    id: "group",
    nav: [
      {
        id: "override",
        group: "config",
        order: 10,
        label: () => t("group.title"),
        render: (props) => h(GroupOverrideView, props),
      },
      {
        id: "moderation",
        group: "manage",
        order: 10,
        label: () => t("console.navAutoMute"),
        render: (props) => h(GroupModerationView, props),
      },
    ],
    configRows: [{
      id: "group-chat",
      group: "chat",
      order: 10,
      render: (props) => h(GroupChatRows, props),
    }],
  };
}

export const name = "qqbot-group-ui";
export const inject: string[] = [];

export function apply(ctx: any) {
  ctx.effect(() => registerFeatureUi(groupFeatureUi()), "qqbot-group-ui: register");
}
