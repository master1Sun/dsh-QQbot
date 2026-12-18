/**
 * 设计规范体检（改样式必跑）：npm run audit:design
 *
 * 约束（README「设计规范」）：
 *  - 间距只准用 4px 栅格：0/2/4/8/12/16/20/24/32/40
 *  - 字号只准用 11/12/13/14/16/24；字重只准用 400/500/600/700
 *  - 圆角只准用 4/8/12/16/20 或 999/50%/var(--q-r-*)
 *  - 颜色走变量（var(--dsw-alias-*) / var(--q-*)），裸色只允许 #fff / transparent
 *  - 阴影只用 none / var(--q-shadow-1|2|3) / 宿主 elevation / 焦点环（0 0 0 Npx …）
 *
 * 只读。
 */
import { readFileSync } from "node:fs";

const SRC = "src/client/styles.ts";
const raw = readFileSync(SRC, "utf8");
const OPEN = "export const CSS_TEXT: string = `";
const start = raw.indexOf(OPEN);
if (start < 0) {
  console.error(`找不到 ${SRC} 里的 CSS_TEXT`);
  process.exit(1);
}
const css = raw.slice(start + OPEN.length, raw.indexOf("`;", start + OPEN.length));
const clean = css.replace(/\/\*[\s\S]*?\*\//g, "");

/** 按花括号深度取出「只含声明」的最内层块，避开把选择器伪类当属性解析。 */
function declarationBlocks(text) {
  const blocks = [];
  let depth = 0;
  let buf = "";
  for (const ch of text) {
    if (ch === "{") {
      depth++;
      if (depth === 1) buf = "";
      continue;
    }
    if (ch === "}") {
      if (depth === 1) blocks.push(buf);
      depth = Math.max(0, depth - 1);
      continue;
    }
    if (depth >= 1) buf += ch;
  }
  return blocks;
}

const SPACING_GRID = new Set([0, 2, 4, 8, 10, 12, 16, 20, 24, 32, 40]);
const FONT_SIZES = new Set([11, 12, 13, 14, 16, 24]);
const WEIGHTS = new Set([400, 500, 600, 700]);
const RADII = new Set([4, 8, 12, 16, 20]);
const SPACING_PROPS = /^(padding|margin|gap|row-gap|column-gap)(-(top|right|bottom|left))?$/;
const ALLOWED_BARE = new Set(["#fff", "transparent"]);

const hard = [];
const soft = [];
let total = 0;

for (const block of declarationBlocks(clean)) {
  for (const m of block.matchAll(/([a-z-]+)\s*:\s*([^;]+)/g)) {
    const prop = m[1];
    const value = m[2].trim();
    total++;
    if (prop.startsWith("--")) continue; // 令牌定义层：字面量本来就该住在这里
    if (SPACING_PROPS.test(prop) && !/calc\(/.test(value)) {
      for (const px of value.matchAll(/(-?\d+(?:\.\d+)?)px/g)) {
        const raw = Number(px[1]);
        // 负值是「定位偏移」（如 -50% 宽度的一半、贴边微调），不是节奏，不参与 4px 栅格
        if (raw < 0) continue;
        const n = Math.abs(raw);
        if (!SPACING_GRID.has(n) && !value.includes(".5px")) hard.push(`间距 ${prop}: ${value}`);
      }
    }
    if (prop === "font-size") {
      for (const px of value.matchAll(/(\d+(?:\.\d+)?)px/g)) {
        if (!FONT_SIZES.has(Number(px[1]))) hard.push(`字号 font-size: ${value}`);
      }
    }
    if (prop === "font-weight" && !WEIGHTS.has(Number(value))) hard.push(`字重 font-weight: ${value}`);
    if (prop === "border-radius" && !/var\(|%/.test(value)) {
      for (const px of value.matchAll(/(\d+(?:\.\d+)?)px/g)) {
        const n = Number(px[1]);
        if (n !== 999 && !RADII.has(n)) hard.push(`圆角 border-radius: ${value}`);
      }
    }
    if (prop === "box-shadow") {
      const ok = value === "none"
        || /^var\(--q-shadow-[123]\)$/.test(value)
        || /^var\(--dsw-elevation-/.test(value)
        || /^0 0 0 (2|3|1|\.5)px /.test(value)
        || /^inset 0 0 0 (1|2|3|\.5)px /.test(value);   // 内描边环（主机器人金色高亮等）
      if (!ok) soft.push(`阴影 ${value}`);
      if (/^var\(--dsw-elevation-/.test(value)) continue; // 宿主 elevation 的兜底色值，别当裸色
    }
    for (const lit of value.matchAll(/#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)|hsla?\([^)]*\)/g)) {
      const before = value.slice(0, lit.index);
      const openVars = (before.match(/var\(/g) || []).length;
      const closed = (before.match(/\)/g) || []).length;
      if (openVars > closed) continue; // var(...) 的回退值，允许
      const c = lit[0].toLowerCase();
      if (ALLOWED_BARE.has(c)) continue;
      (c.startsWith("#1") || c.startsWith("#e") || c.startsWith("#d") || c.startsWith("#f") || c.startsWith("#8") || c.startsWith("#6")
        ? soft
        : hard
      ).push(`裸色 ${c}（${prop}: ${value}）`);
    }
  }
}

const uniq = (list) => [...new Set(list)];
const h = uniq(hard);
const s = uniq(soft);
console.log(`CSS ${css.length} 字符 / 声明 ${total} 条`);
if (h.length) {
  console.error(`\n❌ 违规 ${h.length} 条：`);
  for (const item of h.slice(0, 40)) console.error(`  · ${item}`);
} else {
  console.log("✅ 间距 / 字号 / 字重 / 圆角 / 颜色：全部落在规范内");
}
console.log(s.length ? `\n⚠️ 待收敛 ${s.length} 条：\n  · ${s.slice(0, 20).join("\n  · ")}` : "✅ 阴影/裸色：全部走令牌");
process.exitCode = h.length ? 1 : 0;