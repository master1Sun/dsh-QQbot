/** QQ 企鹅 glyph */
export declare function QqLogoGlyph(): import("react").DetailedReactHTMLElement<import("react").InputHTMLAttributes<HTMLInputElement>, HTMLInputElement>;
/** 文件夹 glyph，用于目录选择弹窗的行图标。 */
export declare function FolderGlyph(): import("react").DetailedReactHTMLElement<import("react").InputHTMLAttributes<HTMLInputElement>, HTMLInputElement>;
/** 上一级 glyph。 */
export declare function FolderUpGlyph(): import("react").DetailedReactHTMLElement<import("react").InputHTMLAttributes<HTMLInputElement>, HTMLInputElement>;
/**
 * QQ 机器人 glyph（圆角方头 + 天线 + 双眼 + 微笑）。
 * 空心描边风格：头身只描边不填色，眼珠实心点、嘴是描边曲线——和归档/会话里的
 * 圆形头像占位共用同一套线性语言。currentColor 跟随主题文字色。
 * size 缺省时按 1em 渲染（跟随字号），显式传值则用像素——右侧面板 chip 等
 * 需要精确控制图标尺寸的场景使用后者。
 */
export declare function QqBotGlyph(props: {
    className?: string;
    size?: number;
    /** @deprecated mask 方案取消后不再需要，仅为兼容旧调用点保留。 */
    uid?: string;
}): import("react").DetailedReactHTMLElement<import("react").InputHTMLAttributes<HTMLInputElement>, HTMLInputElement>;
