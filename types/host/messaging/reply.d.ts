import type { BotRuntimeManager } from "../bots.js";
import type { Outbox } from "./outbox.js";
import type { QuotaTracker } from "../infra/quota.js";
export interface ReplyPumpContext {
    /** 多机器人运行时：按来源把回复路由到对应机器人的状态与客户端。 */
    bots: BotRuntimeManager;
    /** 投递出箱：发送失败时把剩余内容入箱重投（可靠性）。 */
    outbox?: Outbox;
    /** 主动消息每日配额（合成事件回复 / 主动兜底消耗）。 */
    quota?: QuotaTracker;
    /**
     * 定时任务被静默（AI 判定本次无需发送）时的回调：
     * 把「跳过原因」写回对应任务条目，设置页可据此解释「为什么这次没发」。
     */
    onScheduleSilent?: (scheduleId: string, reason: string) => void | Promise<void>;
    logger: Pick<Console, "info" | "warn" | "error">;
}
export declare function installReplyPump(ctx: unknown, { bots, outbox, quota, logger, onScheduleSilent }: ReplyPumpContext): () => void;
