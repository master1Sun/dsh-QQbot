/**
 * 工作区目录选择（host: workspace.browse，只读逐级浏览）。
 *
 * 弹窗形态：单击选中、双击下钻，底部「取消 / 确认」；Esc 或点遮罩空白处关闭。
 * 选定后回调 onPick(dir)，由父组件负责保存配置与提示。
 */
import * as React from "react";
import type { RpcCall } from "../types.js";
export declare function WorkspacePickerDialog(props: {
    rpcCall: RpcCall;
    /** 打开时浏览的初始目录（机器人当前 workspacePath，空串=从默认根开始）。 */
    initialPath: string;
    onClose: () => void;
    /** 选定目录：父组件保存配置、提示并关闭。 */
    onPick: (dir: string) => void;
}): React.DetailedReactHTMLElement<React.InputHTMLAttributes<HTMLInputElement>, HTMLInputElement>;
