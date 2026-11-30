import type { ScriptGenLlm } from "../schedule/script-gen.js";
import { type ModerationConfig, type MuteLevel } from "./store.js";
/** 内置分类的可读定义（注入模型，中文，与客户端 dict 文案对应）。 */
export declare const CATEGORY_DEFS: Record<string, string>;
/** 判定尺度固定宽松：只判明确违规；保留类型兼容旧配置字段。 */
export type Strictness = "lenient";
/** 分类中文名（群内 @ 通知与日志用；与客户端 pt.modCat.* 文案对应）。 */
export declare const CATEGORY_LABELS: Readonly<Record<string, string>>;
/** 构造审核 system prompt。 */
export declare function moderationSystemPrompt(config: ModerationConfig): string;
export interface ModerationVerdict {
    level: MuteLevel;
    category: string;
    reason: string;
    /** 命中的那一条规则（内置分类名或自定义规则原文）；群内通知的「依据群规」只显示这一条。 */
    rule?: string;
    /** AI 按情节给出的严重度 0–100（新输出），代码据此在配置区间内插值成具体分钟数。 */
    severity?: number;
    /** AI 判定时给出的建议禁言分钟数（老模型兼容，已收敛到配置区间）。 */
    suggestedMinutes?: number;
    /** 系统判定（精确词/刷屏）的违规强度 0–1，用来在配置区间内取时长。 */
    systemSeverity?: number;
}
/**
 * 审核语境：帮模型分辨「玩笑/互怼/引用讨论」与「真违规」。
 * 全部是外部聊天数据，注入时显式标注，且明确告知只审最后一条当前消息。
 */
export interface ModerationContext {
    /** 当前消息之前的最近群聊（旧 → 新），不含当前消息本身。 */
    recent?: Array<{
        sender: string;
        content: string;
    }>;
    /** 当前消息引用/回复的那条原话（能恢复时才有）。 */
    quoted?: {
        sender: string;
        content: string;
    };
    /** 当前待审核消息的发送者名；让模型能把「谁说的」和语境里的发言人对应起来。 */
    currentSender?: string;
}
/**
 * 从模型输出里鲁棒解析 JSON。支持包 ```json``` 围栏、前后解释文字。
 * 解析失败一律返回 none（绝不误禁言）。
 */
export declare function parseVerdict(text: string, config?: ModerationConfig): ModerationVerdict;
/**
 * 本次基础禁言时长（叠加惩罚之前），一律从配置的单一区间里按情节连续取值：
 * - AI 判定：优先用模型给的 0–100 情节严重度（映射到区间）；老模型只给了
 *   minutes 就用它（收敛到区间）；都没有才按等级映射保守强度（轻 0.15 / 中 0.5 / 重 0.9）。
 * - 系统判定（精确词 / 刷屏检测）：按违规强度 0–1 在同一条曲线上取值。
 */
export declare function minutesForLevel(config: ModerationConfig, level: MuteLevel, verdict?: ModerationVerdict, source?: "llm" | "behavior" | "local"): number;
export interface ModerateDeps {
    getLlm: () => ScriptGenLlm | undefined;
    resolveModel: (appId?: string) => {
        provider: string;
        model: string;
    } | undefined;
}
/** 审核一条消息；返回判定结果。模型不可用时抛错（调用方决定如何降级）。 */
export declare function moderateMessage(deps: ModerateDeps, appId: string, content: string, config: ModerationConfig, context?: ModerationContext): Promise<ModerationVerdict>;
export declare function attributionGuard(verdict: ModerationVerdict, content: string, context?: ModerationContext): ModerationVerdict;
