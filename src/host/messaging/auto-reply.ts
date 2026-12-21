/**
 * 关键词自动回复匹配（纯计算模块，不依赖运行时，便于离线测试）。
 *
 * 归一化：NFKC 全角转半角 + 小写 + 去空白/标点/符号/图元——「价 格」「价格！」与
 * 「価格」等写法差异不影响命中。两种匹配方式：
 *  - contains（默认）：关键词是消息的子串；
 *  - exact：归一化后整段相等。
 * 按规则数组顺序取第一条命中（先配先赢），因此可把更具体的规则放前面。
 */
import type { AutoReplyRule } from "../../shared/config.js";

/** 归一化：与违规词匹配器一致，忽略大小写、全半角、空白与标点。 */
export function normalizeAutoReplyText(text: string): string {
  return text.toLowerCase()
    .normalize("NFKC")
    .replace(/[\s\p{P}\p{S}\p{Extended_Pictographic}\p{Emoji_Presentation}]/gu, "");
}

/**
 * 匹配第一条命中的自动回复规则，未命中返回 null。
 * 空关键词/空回复的规则被忽略（resolveAutoReplies 已过滤，这里再兜底防御）。
 */
export function matchAutoReply(rules: readonly AutoReplyRule[] | undefined, content: string): AutoReplyRule | null {
  if (!rules?.length || !content) return null;
  const text = normalizeAutoReplyText(content);
  if (!text) return null;
  for (const rule of rules) {
    const keyword = normalizeAutoReplyText(rule.keyword ?? "");
    if (!keyword || !rule.reply) continue;
    const hit = rule.match === "exact" ? text === keyword : text.includes(keyword);
    if (hit) return rule;
  }
  return null;
}
