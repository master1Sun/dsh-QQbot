/**
 * 交互提问桥：把 DSH 的 `ask_user_question` 选择**转到 QQ 侧**，让群里 / 单聊里的用户直接点按钮回答。
 *
 * 为什么需要：DSH 的提问默认只渲染在 Agent 界面（Web GUI）。QQ 会话是在后台跑的，
 * 用户在 QQ 里根本看不到那张选项卡，于是整个 turn 一直等到超时——表现就是「消息卡死」。
 *
 * 接入接缝：DSH 暴露 Cordis 瀑布事件 `user-questions/request`（`Scoped<Agent>`）。
 * 认领它并返回答案即可接管；不属于 QQ 会话的请求一律 `next()` 交回界面，互不影响。
 *
 * 交互形态（**只认按钮**，刻意不支持自由文本——避免把用户随口聊的两句误判成答案）：
 *   - 正文里列全问题与选项文案；按钮只带序号，规避平台「按钮文字 ≤10 字符」的限制；
 *   - 单选：所有选项按钮同 `group_id`（点一个后其余变灰），点中即定案；
 *   - 多选：选项按钮各自独立、可连点（`visited_label` 显示「已选」），点「✅ 完成」定案；
 *   - 每个问题都带「跳过」按钮；**超时（默认 120 秒）同样按跳过返回**，并把
 *     「请你自行决定」写进 `custom` —— 宁可按跳过，也绝不把会话挂死。
 *
 * 消息通道：优先走被动回复（调用方给 `msgId` + 递增 `msgSeq`，不占主动消息配额）；
 * 没有凭证时退回主动通道（消耗每日配额）。发送失败直接按跳过返回，调用方不会卡住。
 */
import type { ApprovalInteractionEvent } from "./approval.js";
/** 一个可选项（与 DSH `AskUserQuestionOption` 同形）。 */
export interface UserQuestionOption {
    label: string;
    description?: string;
}
/** 一个问题（与 DSH `AskUserQuestionItem` 同形的结构化子集）。 */
export interface UserQuestionItem {
    id: string;
    question: string;
    detail?: string;
    header?: string;
    options?: UserQuestionOption[];
    multiSelect?: boolean;
}
/** 单个问题的答案（与 DSH `AskUserQuestionAnswerItem` 同形）。 */
export interface UserQuestionAnswerItem {
    id: string;
    selected: string[];
    custom?: string;
}
/** 一批答案（与 DSH `AskUserQuestionAnswer` 同形）。 */
export interface UserQuestionAnswer {
    answers: UserQuestionAnswerItem[];
}
/** 提问桥依赖的客户端能力子集（QqApiClient 满足此形状）。 */
export interface QuestionClient {
    sendMarkdown: (target: {
        scope: "c2c" | "group";
        openid: string;
    }, content: string, opts?: Record<string, unknown>) => Promise<string | undefined>;
    acknowledgeInteraction: (interactionId: string, prompt?: string) => Promise<void>;
}
/** 给「非 QQ 会话」或异常兜底用的整批跳过答案（每个问题一项，契约要求不多不少）。 */
export declare function skipAnswer(questions: UserQuestionItem[], custom?: string): UserQuestionAnswer;
export declare class UserQuestionBridge {
    #private;
    constructor(client: QuestionClient, logger: Pick<Console, "info" | "warn">);
    /** 当前等待中的问题数（观测用）。 */
    get pendingCount(): number;
    /**
     * 依次把每个问题发到 QQ 并等用户点按钮，凑齐一批答案返回。
     * 任何失败（无选项、发送失败、超时）都按「跳过」记该项答案，**永不抛错、永不挂死**。
     * @param allocateSendOpts 每条提问消息的发送参数（有被动凭证时给 { msgId, msgSeq }）。
     */
    ask(target: {
        scope: "c2c" | "group";
        openid: string;
    }, { questions, timeoutSeconds, allocateSendOpts, }: {
        questions: UserQuestionItem[];
        timeoutSeconds?: number;
        allocateSendOpts?: () => Record<string, unknown>;
    }): Promise<UserQuestionAnswer>;
    /**
     * 处理 INTERACTION_CREATE：命中本桥的待答问题时回 ACK 并记下选择。
     * 返回 true 表示事件已消费（index.ts 不再记未处理告警）。
     */
    handleInteraction(event: ApprovalInteractionEvent): Promise<boolean>;
    /** 机器人移除/停机时清理等待（一律按跳过返回，避免上游挂住）。 */
    dispose(): void;
}
