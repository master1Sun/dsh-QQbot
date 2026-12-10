/**
 * 内置 webhook 运行时。
 *
 * 宿主未加载 @deepseek-ai/dsh-webhook 时，QQ 消息在入口就会被丢弃（不创建会话、不回复）。
 * 这里内置一份等价的 fire-and-forget 规则运行时：只保留会话创建这一内置动作，
 * 其余 Agent / Workspace / Preset 能力全部复用宿主已有服务。宿主已提供
 * ctx.webhookRuntime 时优先复用宿主实例，避免重复注册同名 Service。
 */
import { Service, type Context } from "@deepseek-ai/cordis";
/** 规则 id 在运行时只是字符串，品牌类型仅用于编译期区分。 */
export type WebhookRuleIdLike = string;
/** 一次已验证的投递；event 必须是可无损 JSON 化的载荷。 */
export interface VerifiedDeliveryLike {
    kind: string;
    source: string;
    deliveryId: string;
    event: unknown;
    receivedAt: number;
}
/** 规则回调返回的会话创建请求。 */
export interface SessionRequestLike {
    workspacePath: string;
    title: string;
    prompt: string;
    agentPreset: string;
    permissionPreset: string;
    model?: {
        provider: string;
        model: string;
        maxTokens?: number;
    };
}
/** 一条可信规则；返回 null 表示本次投递不需要创建会话。 */
export interface WebhookRuleLike<K extends string = string> {
    id: WebhookRuleIdLike;
    kind: K;
    run(delivery: VerifiedDeliveryLike, signal: AbortSignal): SessionRequestLike | null | Promise<SessionRequestLike | null>;
}
export declare function webhookRuleId(value: string): WebhookRuleIdLike;
/**
 * 与 @deepseek-ai/dsh-webhook 的 WebhookRuntime 等价的内置实现。
 * 只在宿主没有同名 Service 时由本插件动态注册。
 */
export declare class QqWebhookRuntime extends Service {
    static inject: string[];
    private readonly rules;
    private readonly selfCtx;
    private closing;
    constructor(ctx: Context);
    register<K extends string>(rule: WebhookRuleLike<K>): () => Promise<void>;
    dispatch<K extends string>(delivery: VerifiedDeliveryLike & {
        kind: K;
    }): void;
    private startInvocation;
    private disposeRegistration;
}
export default QqWebhookRuntime;
