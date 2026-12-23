/** 功能块：长期记忆（memory.* RPC 与 qqbot_memory_* 工具）。 */
import { registerQqbotTools } from "../chat/tools.js";
import type { QqbotCore } from "../core.js";

export function installMemory(core: QqbotCore): () => void {
  return registerQqbotTools(core.ctx, {
    bots: core.bots,
    store: core.schedules,
    memory: core.memory,
    logger: core.logger,
  }, "memory");
}
