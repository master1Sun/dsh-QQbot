/** 功能块：AI 操作助手（群聊 / 频道管理对话框与 qqbot_manage / qqbot_api_* 工具，群或频道任一开启即共享挂载）。 */
import { AiOpsService } from "../ai-ops/service.js";
import { registerQqbotTools } from "../chat/tools.js";
import type { FeatureName, QqbotCore } from "../core.js";

interface SharedInstall {
  count: number;
  dispose: () => void;
}

const shared = new WeakMap<QqbotCore, SharedInstall>();

/** 引用计数安装 AI 操作助手：group 与 guild 共享同一实例，最后一个关闭时才卸载。 */
export function installAiOps(core: QqbotCore): () => void {
  let entry = shared.get(core);
  if (!entry) {
    const aiOps = new AiOpsService({
      getLlm: core.getHostLlm,
      resolveModel: core.resolveModelSel,
      getBots: () => core.bots,
      getServices: () => core.services,
      logger: core.logger,
    });
    core.services.aiOps = aiOps;
    const disposeTools = registerQqbotTools(core.ctx, {
      bots: core.bots,
      store: core.schedules,
      aiOps,
      hasFeature: (name: string) => core.features.has(name as FeatureName),
      logger: core.logger,
    }, "aiOps");
    entry = {
      count: 0,
      dispose: () => {
        disposeTools();
        if (core.services.aiOps === aiOps) delete core.services.aiOps;
      },
    };
    shared.set(core, entry);
  }
  const current = entry;
  current.count += 1;
  let released = false;
  return () => {
    if (released) return;
    released = true;
    current.count -= 1;
    if (current.count <= 0) {
      shared.delete(core);
      current.dispose();
    }
  };
}
