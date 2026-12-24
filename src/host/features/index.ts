/**
 * 功能块条目分派：cordis.patch.yml 的每一行带着 config.feature，
 * 由本模块按名称把对应功能挂到 core 上，并在卸载时完整撤销。
 */
import type { Context } from "@deepseek-ai/cordis";
import { waitForCore, type FeatureName, type QqbotCore } from "../core.js";
import { installArchive } from "./archive.js";
import { installApprovalBridges } from "./approval.js";
import { installGuild } from "./guild.js";
import { installModeration } from "./moderation.js";
import { installAiOps } from "./ai-ops.js";
import { installSchedule } from "./schedule.js";
import { installMemory } from "./memory.js";
import { installStats } from "./stats.js";

type FeatureInstaller = (core: QqbotCore) => () => void;

/** 多个子安装器合成一个插件条目，按逆序卸载。 */
function compose(...items: FeatureInstaller[]): FeatureInstaller {
  return (core) => {
    const disposers = items.map((install) => install(core));
    return () => {
      for (let i = disposers.length - 1; i >= 0; i--) disposers[i]();
    };
  };
}

const installers: Record<Exclude<FeatureName, "core">, FeatureInstaller> = {
  // 群聊能力：群资料 / 成员 / 禁言、群规审核、入群审批、关键词回复、审批与提问桥接、群聊 AI 操作助手。
  group: compose(installModeration, installApprovalBridges, installAiOps),
  // 频道管理：频道 AI 接管、自动回帖、违规词处置、频道 AI 操作助手与执行记录。
  guild: compose(installGuild, installAiOps),
  stats: installStats,
  schedule: installSchedule,
  memory: installMemory,
  archive: installArchive,
  // 配置清单仅注册 feature 标记，前端页面由客户端按实时 features 集合显隐，无独立 RPC。
  manifest: () => () => {},
};

function loggerOf(ctx: Context): Pick<Console, "info" | "warn" | "error"> {
  const raw = (ctx as unknown as { logger?: unknown }).logger;
  if (typeof raw === "function") {
    return (raw as (name: string) => Pick<Console, "info" | "warn" | "error">)("dsh-qqbot");
  }
  return console;
}

export async function applyFeature(ctx: Context, feature: FeatureName): Promise<() => void> {
  const logger = loggerOf(ctx);
  if (feature === "core") return () => {};
  const core = await waitForCore(logger, feature);
  if (!core) return () => {};
  const disable = core.enableFeature(feature);
  const dispose = installers[feature](core);
  return () => {
    try {
      dispose();
    } finally {
      disable();
    }
  };
}
