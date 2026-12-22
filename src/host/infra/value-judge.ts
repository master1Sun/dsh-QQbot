/** 群消息 AI 价值判断：调用宿主模型给消息打 0–10 分。 */
import { createUserMessage } from "@deepseek-ai/dsh-llm";
import type { ScriptGenLlm } from "../schedule/script-gen.js";

export interface ValueJudgeDeps {
  getLlm: () => ScriptGenLlm | undefined;
  resolveModel: (appId?: string) => { provider: string; model: string } | undefined;
  logger: Pick<Console, "warn" | "error">;
}

export interface GroupValueJudgeInput {
  appId: string;
  group: string;
  sender: string;
  senderName: string;
  content: string;
  recent: Array<{ sender: string; content: string }>;
}

export interface GroupValueJudgeResult {
  score: number;
  reason: string;
}

const SYSTEM = [
  "你在 QQ 群里扮演机器人，需要判断当前群消息是否值得你主动插话，并给出 0–10 分：",
  "0–3 分：闲聊、吐槽、寒暄、群友之间互相说话，不需要机器人回复；",
  "4–6 分：提到机器人/AI，或提出较模糊的问题，可以简短回应；",
  "7–10 分：明确向机器人求助、提问、需要解释或处理的内容。",
  "只输出一行，格式：分数|不超过 20 字的理由。",
].join("\n");

const TIMEOUT_MS = 8000;
const CACHE_TTL_MS = 10_000;
const CACHE_MAX = 512;

/** 解析模型输出：兼容 `7|理由` 与 JSON。 */
function parseJudgeOutput(raw: string): GroupValueJudgeResult | null {
  const text = raw.trim();
  if (!text) return null;
  const jsonText = /```(?:json)?\s*([\s\S]*?)```/.exec(text)?.[1] ?? text;
  try {
    const obj = JSON.parse(jsonText) as { score?: unknown; reason?: unknown };
    const score = Number(obj?.score);
    if (Number.isFinite(score)) {
      return { score, reason: typeof obj?.reason === "string" ? obj.reason.trim().slice(0, 40) : "" };
    }
  } catch { /* 非 JSON：按文本解析 */ }
  const m = /^\s*(\d+(?:\.\d+)?)\s*(?:[|｜:：,，]\s*(.*))?$/m.exec(text);
  if (!m) return null;
  const score = Number(m[1]);
  if (!Number.isFinite(score)) return null;
  return { score, reason: (m[2] ?? "").trim().slice(0, 40) };
}

/** 创建群消息 AI 判断器：同消息 10 秒内复用结果。 */
export function createGroupValueJudge(
  deps: ValueJudgeDeps,
): (input: GroupValueJudgeInput) => Promise<GroupValueJudgeResult | null> {
  const cache = new Map<string, { at: number; promise: Promise<GroupValueJudgeResult | null> }>();

  const run = async (input: GroupValueJudgeInput): Promise<GroupValueJudgeResult | null> => {
    const llm = deps.getLlm();
    const sel = deps.resolveModel(input.appId);
    if (!llm || typeof llm.stream !== "function" || !sel) return null;
    const recent = input.recent.length
      ? input.recent.map((m) => `${m.sender}: ${m.content}`).join("\n")
      : "（无）";
    const prompt = `最近群聊：\n${recent}\n\n当前消息：\n${input.senderName || input.sender}: ${input.content}`;
    let out = "";
    try {
      const stream = llm.stream({
        provider: sel.provider,
        model: sel.model,
        system: SYSTEM,
        messages: [createUserMessage({ content: [{ type: "text", text: prompt }], source: { kind: "user" } })],
        temperature: 0.2,
      });
      const timer = new Promise<null>((resolve) => {
        const t = setTimeout(() => resolve(null), TIMEOUT_MS);
        t.unref?.();
      });
      const read = (async () => {
        for await (const chunk of stream) {
          if (chunk.type === "text-delta" && chunk.text) out += chunk.text;
        }
        return out;
      })();
      const result = await Promise.race([read, timer]);
      if (!result) return null;
      return parseJudgeOutput(result);
    } catch (error) {
      deps.logger.warn(
        "[dsh-qqbot] AI 判断群消息失败，回退本地评分:",
        error instanceof Error ? error.message : error,
      );
      return null;
    }
  };

  return (input) => {
    const key = `${input.appId}:${input.group}:${input.sender}:${input.content.replace(/\s+/g, "").slice(0, 120)}`;
    const now = Date.now();
    if (cache.size > CACHE_MAX) {
      for (const [k, v] of cache) if (now - v.at > CACHE_TTL_MS) cache.delete(k);
    }
    const hit = cache.get(key);
    if (hit && now - hit.at < CACHE_TTL_MS) return hit.promise;
    const promise = run(input);
    cache.set(key, { at: now, promise });
    return promise;
  };
}
