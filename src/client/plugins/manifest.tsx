/**
 * 配置清单插件 UI 贡献：注册配置清单页。
 */
import { h, t, type FeatureUiContribution, type FeatureViewProps } from "../runtime.js";
import { registerFeatureUi } from "../registry.js";
import { ConfigManifestDialog } from "../dialogs/config-manifest-dialog.js";

function ManifestView(props: FeatureViewProps) {
  const { rpcCall, appId, refresh, setNotice } = props;
  return h(ConfigManifestDialog, {
    embedded: true,
    appId,
    rpcCall,
    onClose: () => {},
    onSaved: () => {
      void refresh(appId || undefined);
      setNotice(t("manifest.savedNotice"));
    },
  });
}

/** 构造配置清单的 UI 贡献。 */
export function manifestFeatureUi(): FeatureUiContribution {
  return {
    id: "manifest",
    nav: [{
      id: "manifest",
      group: "config",
      order: 20,
      label: () => t("console.navManifest"),
      render: (props) => h(ManifestView, props),
    }],
  };
}

export const name = "qqbot-manifest-ui";
export const inject: string[] = [];

export function apply(ctx: any) {
  ctx.effect(() => registerFeatureUi(manifestFeatureUi()), "qqbot-manifest-ui: register");
}
