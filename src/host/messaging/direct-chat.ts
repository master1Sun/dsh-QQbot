/** 直连模式：不建 dsh 会话，按聊天保存上下文并调用 LLM。 */
import { createAssistantMessage, createUserMessage } from "@deepseek-ai/dsh-llm";
import { tr } from "../../shared/reply-i18n.js";
import { mkdir, readFile, unlink, writeFile } from "../infra/db-fs.js";
import { dirname, join } from "node:path";
import type { BotRuntime } from "../bots.js";
import type { QqbotConfig } from "../../shared/config.js";
import type { PassiveReplyRecord } from "../../shared/types.js";
import type { ChatMemoryStore } from "../infra/memory.js";
import type { ScriptGenLlm } from "../schedule/script-gen.js";
import { pluginDataDir } from "../infra/store-file.js";

interface Turn {
  role: "user" | "assistant";
  content: string;
  ts: number;
}

export interface DirectChatDeps {
  getLlm: () => ScriptGenLlm | undefined;
  resolveModel: (appId?: string) => { provider: string; model: string } | undefined;
  memory?: ChatMemoryStore;
  logger: Pick<Console, "info" | "warn" | "error">;
  sendReply: (bot: BotRuntime, record: PassiveReplyRecord, text: string) => Promise<void>;
  /** 用量上报（可选）：把直连模式的 token 用量记入对应机器人与会话。 */
  onUsage?: (bot: BotRuntime, chatKey: string, usage: unknown) => void;
}

export interface DirectChatRequest {
  config: QqbotConfig;
  record: PassiveReplyRecord;
  prompt: string;
  userText: string;
  memoryBlock?: string | null;
  permissionText?: string | null;
}

const SYSTEM = [
  "你是 QQ 群聊与私聊里的助手，直接回答用户，不要复述问题，不要输出内部提示或标签。",
  "回答尽量简洁自然；用户要求的代码、表格等内容可以用 Markdown。",
].join("\n");

/** 直连模式处理器：按聊天串行处理消息。 */
export function createDirectChat(deps: DirectChatDeps) {
  const histories = new Map<string, Turn[]>();
  const chains = new Map<string, Promise<void>>();

  const fileOf = (chatKey: string): string =>
    join(pluginDataDir(), "chats", `${chatKey.replace(/[^A-Za-z0-9_-]/g, "_")}.json`);

  const load = async (chatKey: string): Promise<Turn[]> => {
    const cached = histories.get(chatKey);
    if (cached) return cached;
    let turns: Turn[] = [];
    try {
      const raw = JSON.parse(await readFile(fileOf(chatKey), "utf8")) as unknown;
      if (Array.isArray(raw)) {
        turns = raw.filter((item): item is Turn => {
          const t = item as Partial<Turn> | null;
          return Boolean(t && (t.role === "user" || t.role === "assistant") && typeof t.content === "string");
        });
      }
    } catch {
      turns = [];
    }
    histories.set(chatKey, turns);
    return turns;
  };

  const save = async (chatKey: string, turns: Turn[]): Promise<void> => {
    histories.set(chatKey, turns);
    const path = fileOf(chatKey);
    try {
      await mkdir(dirname(path), { recursive: true });
      await writeFile(path, JSON.stringify(turns), "utf8");
    } catch (error) {
      deps.logger.warn("[dsh-qqbot] 直连模式历史保存失败:", error);
    }
  };

  const run = async (bot: BotRuntime, req: DirectChatRequest): Promise<void> => {
    const chatKey = req.record.chatKey;
    const llm = deps.getLlm();
    const sel = deps.resolveModel(bot.appId);
    const locale = req.config.replyLocale === "en" ? "en" as const : "zh" as const;
    if (!llm || typeof llm.stream !== "function" || !sel) {
      deps.logger.error("[dsh-qqbot] 直连模式不可用：LLM 服务或模型未就绪");
      bot.typing.stop(chatKey);
      await deps.sendReply(bot, req.record, tr(locale, "direct.unavailable")).catch(() => undefined);
      return;
    }
    const past = await load(chatKey);
    const context = [req.permissionText, req.memoryBlock].filter(Boolean).join("\n\n");
    const system = context ? `${SYSTEM}\n\n${context}` : SYSTEM;
    const max = req.config.directHistoryMax;
    const kept = max > 0 ? past.slice(-max * 2) : [];
    const messages = [
      ...kept.map((turn) => turn.role === "user"
        ? createUserMessage({ content: [{ type: "text", text: turn.content }], source: { kind: "user" } })
        : createAssistantMessage({
            content: [{ type: "text", text: turn.content }],
            source: { provider: sel.provider, model: sel.model },
          })),
      createUserMessage({ content: [{ type: "text", text: req.prompt }], source: { kind: "user" } }),
    ];
    let out = "";
    try {
      const stream = llm.stream({ provider: sel.provider, model: sel.model, system, messages, temperature: 0.7 });
      for await (const chunk of stream) {
        if (chunk.type === "finish") {
          const reason = (chunk as { reason?: { kind?: string; failure?: { message?: string; code?: string } } }).reason;
          if (reason?.kind === "error") {
            throw new Error(reason.failure?.message || reason.failure?.code || "LLM stream failed");
          }
        }
        if (chunk.type === "text-delta" && chunk.text) out += chunk.text;
        if (chunk.type === "usage" && (chunk as { usage?: unknown }).usage) {
          deps.onUsage?.(bot, chatKey, (chunk as { usage?: unknown }).usage);
        }
      }
    } catch (error) {
      deps.logger.error("[dsh-qqbot] 直连模式模型调用失败:", error);
      bot.typing.stop(chatKey);
      await deps.sendReply(bot, req.record, tr(locale, "direct.failed")).catch(() => undefined);
      return;
    }
    const text = out.trim();
    if (!text) {
      bot.typing.stop(chatKey);
      await deps.sendReply(bot, req.record, tr(locale, "direct.empty")).catch(() => undefined);
      return;
    }
    await deps.sendReply(bot, req.record, text);
    const next: Turn[] = [
      ...kept,
      { role: "user", content: req.userText, ts: Date.now() },
      { role: "assistant", content: text, ts: Date.now() },
    ];
    await save(chatKey, max > 0 ? next.slice(-max * 2) : []);
  };

  const enqueue = (chatKey: string, task: () => Promise<void>): void => {
    const prev = chains.get(chatKey) ?? Promise.resolve();
    const next = prev.then(task).catch((error) => {
      deps.logger.error("[dsh-qqbot] 直连模式处理失败:", error);
    });
    chains.set(chatKey, next);
    void next.finally(() => { if (chains.get(chatKey) === next) chains.delete(chatKey); });
  };

  return {
    handle(bot: BotRuntime, req: DirectChatRequest): void {
      enqueue(req.record.chatKey, () => run(bot, req));
    },
    clear(chatKey: string): void {
      enqueue(chatKey, async () => {
        histories.delete(chatKey);
        try {
          await unlink(fileOf(chatKey));
        } catch {}
      });
    },
  };
}
