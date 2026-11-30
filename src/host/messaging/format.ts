/**
 * Markdown 语法检测：判断一段内容里是否出现 Markdown 语法。
 *
 * 出站回复用不用 Markdown 由设置开关 `markdownReply` 决定，不再看内容——开就整条用
 * Markdown，关就整条纯文本。这里的检测函数只留给**归档查看**等场景：判断历史消息该按
 * Markdown 还是纯文本渲染（见 client 的 archive-dialog）。
 */
export interface MarkdownSignals {
  /** 结构性语法：代码块 / 表格 / 标题 / 列表 / 引用。 */
  structural: boolean;
  /** 行内语法：粗体 / 行内代码 / 链接 / 删除线。 */
  inline: boolean;
}

/** 抽出内容里出现的 Markdown 语法信号（供判定与日志使用）。 */
export function markdownSignals(text: string): MarkdownSignals {
  const clean = String(text ?? "").replace(/\r\n/g, "\n");
  if (!clean.trim()) return { structural: false, inline: false };
  const structural =
    /^\s*(?:```|~~~)\S*/m.test(clean)          // 代码块围栏
    || /^#{1,6}\s+\S/m.test(clean)             // 标题
    || /^\s*>\s+\S/m.test(clean)               // 引用
    || /^\s*(?:[-*+]|\d+[.)])\s+\S/m.test(clean) // 有序 / 无序列表
    || /^\s*\|.*\|\s*$/m.test(clean);          // 表格（含表头分隔行）
  const inline =
    /\*\*[^*\n]+\*\*/.test(clean)              // **粗体**
    || /__[^_\n]+__/.test(clean)               // __粗体__
    || /`[^`\n]+`/.test(clean)                 // `行内代码`
    || /\[[^\]\n]+\]\([^)\s]+\)/.test(clean)   // [链接](url)
    || /~~[^~\n]+~~/.test(clean);              // ~~删除线~~
  return { structural, inline };
}

/** 该内容是否需要按 Markdown 发送。 */
export function looksLikeMarkdown(text: string): boolean {
  const { structural, inline } = markdownSignals(text);
  return structural || inline;
}

/**
 * 疑似凭据 / 私钥的文件路径（自动外发交付文件前的闸门）。
 *
 * 群聊里可能不止你一个人：模型一旦把 `.env`、私钥或证书当成「产出文件」声明成交付物，
 * 文件就会直接发进群里。命中即跳过外发并记日志。
 * 只匹配「路径末段整体就是凭据文件」，`environment.md`、`credentials-notes.md` 这类正常文件不受影响。
 */
export function isSensitiveFilePath(path: string): boolean {
  return /(?:^|[\\/])(?:\.env(?:\..+)?|\.git|id_rsa|id_ed25519|credentials(?:\..+)?|[^\\/]+\.(?:pem|key|p12|pfx|jks|keystore))$/i
    .test(String(path ?? "").trim());
}
