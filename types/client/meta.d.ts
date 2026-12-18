/** 设置行标题文案（只取声明了 labelKey 的字段）。 */
export declare function fieldLabels(): Record<string, string>;
/** 设置行短说明（只取声明了 hintKey 的字段）。 */
export declare function fieldHelp(): Record<string, string>;
export declare function switchDefs(): Array<{
    key: string;
    label: string;
    desc: string;
    def: boolean;
}>;
export declare const COOLDOWN_OPTIONS: number[];
export declare function cooldownLabel(ms: number): string;
