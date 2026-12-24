/**
 * 消息归档插件 UI 贡献：归档页、归档媒体配置行与概览归档区块。
 */
import { SettingRow, h, t, type FeatureUiContribution, type FeatureViewProps } from "../runtime.js";
import { registerFeatureUi } from "../registry.js";
import { ArchiveDialog } from "../dialogs/archive-dialog.js";
import { ArchiveMetric, ArchiveOverviewCards } from "../features/archive-overview.js";

function ArchiveMediaRow(props: FeatureViewProps) {
  const { form, saveField } = props;
  if (form.archiveEnabled === false) return null;
  return SettingRow({
    rowKey: "archiveMedia",
    label: t("feature.archiveMedia"),
    desc: t("feature.archiveMediaHint"),
    control: h("select", {
      className: "qbot-settingSelect",
      value: String(form.archiveMedia ?? "off"),
      onChange: (e: any) => void saveField("archiveMedia", e.target.value),
      "aria-label": t("feature.archiveMedia"),
    },
      h("option", { value: "off" }, t("feature.archiveMediaOff")),
      h("option", { value: "image" }, t("feature.archiveMediaImage")),
      h("option", { value: "imageVideo" }, t("feature.archiveMediaImageVideo")),
      h("option", { value: "all" }, t("feature.archiveMediaAll"))),
  });
}

function ArchiveView(props: FeatureViewProps) {
  return h(ArchiveDialog, {
    rpcCall: props.rpcCall,
    detailAppId: props.appId,
    embedded: true,
    onClose: props.closeView,
  });
}

/** 构造消息归档的 UI 贡献。 */
export function archiveFeatureUi(): FeatureUiContribution {
  return {
    id: "archive",
    nav: [{
      id: "archive",
      group: "run",
      order: 10,
      label: () => t("console.navArchive"),
      render: (props) => h(ArchiveView, props),
    }],
    configRows: [{
      id: "archive-media",
      group: "chat",
      order: 20,
      render: (props) => h(ArchiveMediaRow, props),
    }],
    overviewMetrics: [{
      id: "archive-metric",
      order: 10,
      render: (props) => h(ArchiveMetric, props),
    }],
    overviewSections: [{
      id: "archive-cards",
      order: 10,
      render: (props) => h(ArchiveOverviewCards, props),
    }],
  };
}

export const name = "qqbot-archive-ui";
export const inject: string[] = [];

export function apply(ctx: any) {
  ctx.effect(() => registerFeatureUi(archiveFeatureUi()), "qqbot-archive-ui: register");
}
