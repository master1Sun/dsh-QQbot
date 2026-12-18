/**
 * dsh-qqbot 界面入口：两个注册点、同一份宿主状态。
 *
 *   1) 左侧栏工作台（sidebar.panellist + main，本项目的主界面）：
 *      完整能力都在这里——机器人列表、概览、归档、定时、配置、平台。
 *   2) 设置菜单分区（settings.section id=qqbot，见 views/scan-connect.tsx）：
 *      只做「扫码接入 + 连接状态」，手填凭据与多机器人管理不重复放一份。
 *
 * 工作台布局：**左右分栏**（不再有任何弹窗）。
 *   左栏  ── 机器人列表（选中态 + 状态点）（左栏只放机器人列表）
 *   右栏  ── 当前导航项的内容（概览 / 归档 / 定时 / 配置 / 平台 / 频道）
 *
 * 设计约束（改之前先看）：
 *   1) 子功能一律是右栏里的一个视图，不允许再开遮罩弹窗；
 *      各子组件（归档 / 配置清单 / 按群覆盖 / 目录选择）都支持 `embedded`。
 *   2) 配置项变更即保存热生效（config.save）；左栏导航只切换视图，不触发网络请求。
 *   3) 所有文案走 i18n；模块顶层不得求值 t()（会冻结语言）。
 *
 * 通过 connection.rpc 与 host 管理服务通信（/qqbot-settings 通道）。
 * 模块契约对齐 dsh / dsh-im：导出 name/apply/inject，
 * ctx.slots.inject("settings.section", () => ctx.slots.register(spec, 组件))。
 */
import * as React from "react";
import { type RpcCall } from "./types.js";
export declare const name = "qqbot-settings";
export declare const inject: string[];
export declare function QqbotSettingsTab({ rpcCall }: {
    rpcCall: RpcCall;
}): React.DetailedReactHTMLElement<React.InputHTMLAttributes<HTMLInputElement>, HTMLInputElement>;
export declare function apply(ctx: any): void;
