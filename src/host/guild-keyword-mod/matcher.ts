/**
 * 违规词匹配：Aho-Corasick 自动机，一次扫描匹配全部词（O(文本长度 + 命中数)），
 * 替代原来对每个词做 includes 的 O(n·m) 线性扫描。
 *
 * 变体归一化（绕检防护）：
 *  - 输入与词表都做 NFKC + 小写 + 去空白/标点/符号/图元——「傻 逼」「ＳＢ」「傻*逼」归一后同形；
 *  - 对**多字词**按保守谐音表扩展变体（「尼玛」→「你妈」「泥马」……），
 *    单字词不扩展谐音——否则「麻」会误伤「麻烦」、「马」会误伤「马上」。
 *  - 命中时返回词表里的原词形，供日志与展示使用。
 *
 * 这是纯计算模块，不依赖运行时，便于离线测试。
 */

/** 归一化：NFKC 全角转半角、小写、去掉空白/标点/符号/图元。 */
export function normalizeWordText(text: string): string {
  return text.toLowerCase()
    .normalize("NFKC")
    .replace(/[\s\p{P}\p{S}\p{Extended_Pictographic}\p{Emoji_Presentation}]/gu, "");
}

/**
 * 保守谐音表：只收常见的绕检同音字，且只在多字词里替换。
 * 每个字映射到「可用于绕检」的候选，不含引申义字，避免误伤正常词。
 */
const HOMOPHONES: Readonly<Record<string, readonly string[]>> = Object.freeze({
  逼: ["比", "B", "b"],
  傻: ["沙", "煞"],
  尼: ["你", "泥"],
  玛: ["妈", "马"],
  妈: ["麻"],
  草: ["艹"],
  操: ["草"],
  垃: ["拉"],
  圾: ["鸡"],
  废: ["费"],
  脑: ["闹"],
  残: ["惨"],
  痴: ["吃"],
  滚: ["棍"],
  死: ["四"],
  你: ["尼", "泥"],
});

/** 单个词最多生成多少变体，防止谐音表组合爆炸。 */
const MAX_VARIANTS = 64;

/**
 * 生成词的匹配变体（都已归一化）。
 * 单字词只返回自身；多字词对每个字做「自身 + 谐音」的笛卡尔积，限量截断。
 */
export function wordVariants(word: string): string[] {
  const clean = normalizeWordText(word);
  if (!clean) return [];
  const chars = [...clean];
  if (chars.length < 2) return [clean];
  const candidates = chars.map((ch) => {
    const extras = HOMOPHONES[ch] ?? [];
    return [ch, ...extras.map(normalizeWordText)].filter(Boolean);
  });
  let combos: string[][] = [[]];
  for (const opts of candidates) {
    const next: string[][] = [];
    for (const prefix of combos) {
      for (const ch of opts) {
        next.push([...prefix, ch]);
        if (next.length >= MAX_VARIANTS) break;
      }
      if (next.length >= MAX_VARIANTS) break;
    }
    combos = next;
  }
  return combos.map((c) => c.join(""));
}

interface TrieNode {
  children: Map<string, number>;
  fail: number;
  /** 在该节点结尾的变体对应的原词（可能多个变体指向同一原词）。 */
  outputs: string[];
}

/**
 * 违规词匹配器。构造时一次性建好自动机，之后可反复 match。
 */
export class KeywordMatcher {
  readonly #nodes: TrieNode[] = [{ children: new Map(), fail: 0, outputs: [] }];
  readonly #words: string[];

  constructor(words: string[]) {
    this.#words = words.map((w) => String(w).trim()).filter(Boolean);
    for (const word of this.#words) {
      for (const variant of wordVariants(word)) this.#insert(variant, word);
    }
    this.#buildFailLinks();
  }

  #insert(variant: string, original: string): void {
    let node = 0;
    for (const ch of variant) {
      let next = this.#nodes[node]!.children.get(ch);
      if (next === undefined) {
        next = this.#nodes.length;
        this.#nodes.push({ children: new Map(), fail: 0, outputs: [] });
        this.#nodes[node]!.children.set(ch, next);
      }
      node = next;
    }
    if (!this.#nodes[node]!.outputs.includes(original)) this.#nodes[node]!.outputs.push(original);
  }

  /** BFS 构建 fail 指针，并把 fail 链的 output 继承下来（支持「部分匹配后缀也是词」）。 */
  #buildFailLinks(): void {
    const queue: number[] = [];
    for (const child of this.#nodes[0]!.children.values()) {
      this.#nodes[child]!.fail = 0;
      queue.push(child);
    }
    let head = 0;
    while (head < queue.length) {
      const cur = queue[head++]!;
      for (const [ch, next] of this.#nodes[cur]!.children) {
        let f = this.#nodes[cur]!.fail;
        while (f !== 0 && !this.#nodes[f]!.children.has(ch)) f = this.#nodes[f]!.fail;
        const candidate = this.#nodes[f]!.children.get(ch);
        const fail = candidate !== undefined && candidate !== next ? candidate : 0;
        this.#nodes[next]!.fail = fail;
        for (const out of this.#nodes[fail]!.outputs) {
          if (!this.#nodes[next]!.outputs.includes(out)) this.#nodes[next]!.outputs.push(out);
        }
        queue.push(next);
      }
    }
  }

  /**
   * 扫描文本，返回命中的原词（去重，最多 limit 个）。
   */
  match(content: string, limit = 5): string[] {
    const text = normalizeWordText(content);
    if (!text || !this.#words.length) return [];
    const hit: string[] = [];
    let node = 0;
    for (const ch of text) {
      while (node !== 0 && !this.#nodes[node]!.children.has(ch)) node = this.#nodes[node]!.fail;
      const next = this.#nodes[node]!.children.get(ch);
      node = next !== undefined ? next : 0;
      for (const word of this.#nodes[node]!.outputs) {
        if (!hit.includes(word)) hit.push(word);
        if (hit.length >= limit) return hit;
      }
    }
    return hit;
  }
}
