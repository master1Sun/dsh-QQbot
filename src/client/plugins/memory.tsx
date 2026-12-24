/**
 * 记忆插件 UI 贡献：记忆管理页与会话名称来源。
 */
import { h, t, val, type FeatureUiContribution, type FeatureViewProps } from "../runtime.js";
import { registerFeatureUi } from "../registry.js";
import { MemoryManager } from "../views/memory-manager.js";

function MemoryView(props: FeatureViewProps) {
  const { rpcCall, appId, form, flash } = props;
  const groups = Array.isArray(form.allowGroups) ? (form.allowGroups as string[]) : [];
  const overrides = (form.groupOverrides && typeof form.groupOverrides === "object" && !Array.isArray(form.groupOverrides))
    ? form.groupOverrides as Record<string, unknown>
    : {};
  return h("div", { className: "qbot-pane qbot-memWrap" },
    h(MemoryManager, {
      rpcCall,
      appId,
      groups,
      overrideIds: Object.keys(overrides),
      onNotify: (text: string, tone?: "success" | "error") => flash(text, tone),
    }));
}

/** 构造记忆管理的 UI 贡献。 */
export function memoryFeatureUi(): FeatureUiContribution {
  return {
    id: "memory",
    nav: [{
      id: "memory",
      group: "run",
      order: 20,
      label: () => t("mem.nav"),
      render: (props) => h(MemoryView, props),
    }],
    chatNames: async (rpcCall) => {
      const res = await rpcCall("memory.names");
      if (!res.ok) return {};
      return ((val(res) ?? {}).names ?? {}) as Record<string, string>;
    },
  };
}

export const name = "qqbot-memory-ui";
export const inject: string[] = [];

export function apply(ctx: any) {
  ctx.effect(() => registerFeatureUi(memoryFeatureUi()), "qqbot-memory-ui: register");
}
