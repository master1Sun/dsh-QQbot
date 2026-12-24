/**
 * 定时消息插件 UI 贡献：定时消息页与概览指标。
 */
import * as React from "react";
import {
  OvMetric,
  fmt,
  h,
  t,
  val,
  type FeatureUiContribution,
  type FeatureViewProps,
} from "../runtime.js";
import { registerFeatureUi } from "../registry.js";
import { ScheduleManager } from "../schedule-manager.js";

function ScheduleMetric(props: FeatureViewProps) {
  const { rpcCall, appId } = props;
  const [data, setData] = React.useState<{ total: number; enabled: number } | null>(null);
  React.useEffect(() => {
    let alive = true;
    void Promise.resolve(rpcCall("schedule.list", appId ? { appId } : {}))
      .then((res) => {
        if (!alive || !res.ok) return;
        const v = val(res) ?? {};
        const list = Array.isArray(v.schedules) ? v.schedules : [];
        setData({ total: list.length, enabled: list.filter((e: any) => e?.enabled !== false).length });
      })
      .catch(() => undefined);
    return () => { alive = false; };
  }, [rpcCall, appId]);
  return h(OvMetric, {
    label: t("ov.scheduleTotal"),
    value: data?.total ?? 0,
    sub: fmt("ov.scheduleSub", String(data?.enabled ?? 0)),
    tone: "",
  });
}

function ScheduleView(props: FeatureViewProps) {
  const { rpcCall, appId, flash } = props;
  return h("div", { className: "qbot-pane" },
    h(ScheduleManager, {
      rpcCall,
      detailAppId: appId,
      forceScope: "current",
      paneMode: true,
      toast: (level: "ok" | "info" | "error", msg: string) => flash(msg, level === "error" ? "error" : "success"),
    }));
}

/** 构造定时消息的 UI 贡献。 */
export function scheduleFeatureUi(): FeatureUiContribution {
  return {
    id: "schedule",
    nav: [{
      id: "schedule",
      group: "run",
      order: 30,
      label: () => t("nav.schedule"),
      render: (props) => h(ScheduleView, props),
    }],
    overviewMetrics: [{
      id: "schedule-metric",
      order: 20,
      render: (props) => h(ScheduleMetric, props),
    }],
  };
}

export const name = "qqbot-schedule-ui";
export const inject: string[] = [];

export function apply(ctx: any) {
  ctx.effect(() => registerFeatureUi(scheduleFeatureUi()), "qqbot-schedule-ui: register");
}
