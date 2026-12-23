/**
 * 设置项元数据：标签 / 短说明 / 开关定义 / 冷却候选。
 *
 * 标签与短说明**不再在客户端手抄字段名**：字段的 labelKey/hintKey 写在
 * shared/config-schema.ts 里，这里只做「渲染时按当前语言取文案」的转换。
 * 为什么必须运行期取：模块加载早于宿主 setTranslator()/setLocale()，
 * 顶层 t() 会冻结在默认中文。
 */
import { CONFIG_FIELDS } from "../shared/config-schema.js";
import { fmt, t } from "./i18n/index.js";

/** 设置行标题文案（只取声明了 labelKey 的字段）。 */
export function fieldLabels(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of CONFIG_FIELDS) if (f.labelKey) out[f.key] = t(f.labelKey);
  return out;
}

/** 设置行短说明（只取声明了 hintKey 的字段）。 */
export function fieldHelp(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of CONFIG_FIELDS) if (f.hintKey) out[f.key] = t(f.hintKey);
  return out;
}

export function switchDefs(): Array<{ key: string; label: string; desc: string; def: boolean }> {
  return [
    {
      key: "groupFullReply",
      label: t("policy.fullGroupReply"),
      desc: t("policy.fullGroupReplyHint"),
      def: true,
    },
    {
      key: "respondToBots",
      label: t("policy.respondBots"),
      desc: t("policy.respondBotsHint"),
      def: false,
    },
    {
      key: "approvalButtons",
      label: t("feature.buttonApproval"),
      desc: t("feature.buttonApprovalHint"),
      def: true,
    },
    // 其余开关（响应机器人、审批按钮、SSRF、净化等）与全部调优/传输项不在小白页展示，
    // 保持推荐默认值；需要调整请到「配置清单」JSON 模块按字段修改。
  ];
}

export const COOLDOWN_OPTIONS = [0, 10_000, 30_000, 60_000, 120_000, 300_000, 600_000, 1_800_000];

export function cooldownLabel(ms: number): string {
  if (ms === 0) return t("common.unlimited");
  if (ms % 60_000 === 0 && ms >= 60_000) return fmt("unit.minutes", ms / 60_000);
  return fmt("unit.seconds", ms / 1000);
}
