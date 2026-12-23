/** 概览页共用展示组件：指标卡、卡片、事实项、分段占比条。 */
import { h } from "./i18n/index.js";

export function OvMetric(props: { label: string; value: string | number; sub?: string; tone?: string }) {
  return h("div", { className: "qbot-consoleMetric", "data-tone": props.tone ?? "" },
    h("span", { className: "qbot-consoleMetricLabel" }, props.label),
    h("strong", { className: "qbot-consoleMetricValue" }, String(props.value)),
    props.sub ? h("span", { className: "qbot-consoleMetricSub" }, props.sub) : null);
}

export function OvCard(props: { title: string; desc?: string; children?: any }) {
  return h("section", { className: "qbot-ovCard" },
    h("div", { className: "qbot-ovCardHead" },
      h("strong", null, props.title),
      props.desc ? h("span", null, props.desc) : null),
    props.children);
}

export function OvFact(props: { label: string; value: string; tone?: string }) {
  return h("div", { className: "qbot-ovFact", "data-tone": props.tone },
    h("span", null, props.label),
    h("strong", { title: props.value }, props.value));
}

export function OvStackedBar(props: {
  segments: Array<{ kind: string; label: string; value: number }>;
  format?: (n: number) => string;
}) {
  const total = props.segments.reduce((s, x) => s + x.value, 0);
  const show = props.format ?? ((n: number) => String(n));
  return h("div", { className: "qbot-ovStack" },
    total > 0
      ? props.segments.map((seg) => seg.value > 0
          ? h("span", {
              key: seg.kind,
              className: "qbot-ovStackSeg",
              "data-kind": seg.kind,
              style: { width: `${(seg.value / total) * 100}%` },
              title: `${seg.label}: ${show(seg.value)} (${Math.round((seg.value / total) * 100)}%)`,
            })
          : null)
      : h("span", { className: "qbot-ovStackEmpty" }),
    h("div", { className: "qbot-ovStackLegend" },
      props.segments.map((seg) => h("span", { key: seg.kind, className: "qbot-ovStackItem" },
        h("i", { className: "qbot-ovStackDot", "data-kind": seg.kind }),
        h("em", null, seg.label),
        h("strong", null, show(seg.value))))));
}
