/**
 * 内置 webhook 运行时。
 *
 * 宿主未加载 @deepseek-ai/dsh-webhook 时，QQ 消息在入口就会被丢弃（不创建会话、不回复）。
 * 这里内置一份等价的 fire-and-forget 规则运行时：只保留会话创建这一内置动作，
 * 其余 Agent / Workspace / Preset 能力全部复用宿主已有服务。宿主已提供
 * ctx.webhookRuntime 时优先复用宿主实例，避免重复注册同名 Service。
 */
import { Service, type Context } from "@deepseek-ai/cordis";
import { boundContextSummary, createUserMessage, errorChain } from "@deepseek-ai/dsh-llm";
import { randomUUID } from "node:crypto";
import { isAbsolute } from "node:path";

/** 规则 id 在运行时只是字符串，品牌类型仅用于编译期区分。 */
export type WebhookRuleIdLike = string;
/** 一次已验证的投递；event 必须是可无损 JSON 化的载荷。 */
export interface VerifiedDeliveryLike {
  kind: string;
  source: string;
  deliveryId: string;
  event: unknown;
  receivedAt: number;
}
/** 规则回调返回的会话创建请求。 */
export interface SessionRequestLike {
  workspacePath: string;
  title: string;
  prompt: string;
  agentPreset: string;
  permissionPreset: string;
  model?: { provider: string; model: string; maxTokens?: number };
}
/** 一条可信规则；返回 null 表示本次投递不需要创建会话。 */
export interface WebhookRuleLike<K extends string = string> {
  id: WebhookRuleIdLike;
  kind: K;
  run(
    delivery: VerifiedDeliveryLike,
    signal: AbortSignal,
  ): SessionRequestLike | null | Promise<SessionRequestLike | null>;
}

export function webhookRuleId(value: string): WebhookRuleIdLike {
  return value;
}

/** 运行时只需要字符串身份；宿主的品牌类型不会在 JS 层留下痕迹。 */
function brand<T>(value: string): T {
  return value as T;
}

/** JSON 无损快照，避免把调用方后续会修改的对象跨 await 传递。 */
function snapshotJsonValue(value: unknown): unknown {
  if (value === undefined) return undefined;
  const json = JSON.stringify(value);
  if (json === undefined) return undefined;
  return JSON.parse(json) as unknown;
}

/** 冻结投递快照，规则无法意外改写共享数据。 */
function deepFreeze<T>(value: T): T {
  if (value !== null && typeof value === "object" && !Object.isFrozen(value)) {
    for (const child of Object.values(value as Record<string, unknown>)) deepFreeze(child);
    Object.freeze(value);
  }
  return value;
}

function requiredString(record: Record<string, unknown>, field: string): string {
  const value = record[field];
  if (typeof value !== "string" || value.trim() === "") {
    throw new TypeError(`webhook Session request ${field} must be a non-empty string`);
  }
  return value;
}

interface ResolvedRequest {
  workspacePath: string;
  title: string;
  prompt: string;
  agentPreset: string;
  permissionPreset: string;
  agentOptions: { provider?: string; model?: string; maxTokens?: number; [key: string]: unknown };
}

/** 快照并校验规则结果，然后把异步期间需要的字段复制出来。 */
function resolveRequest(ctx: Context, input: SessionRequestLike): ResolvedRequest {
  if (input === null || typeof input !== "object" || Array.isArray(input)) {
    throw new TypeError("webhook rule result must be null or a Session request object");
  }
  const record = input as unknown as Record<string, unknown>;
  const workspacePath = requiredString(record, "workspacePath");
  if (!isAbsolute(workspacePath)) {
    throw new TypeError(`webhook Session request workspacePath must be absolute, got ${JSON.stringify(workspacePath)}`);
  }
  const title = requiredString(record, "title");
  const prompt = requiredString(record, "prompt");
  const agentPreset = requiredString(record, "agentPreset");
  const permissionPreset = requiredString(record, "permissionPreset");
  const model = record.model;
  if (model !== undefined && (model === null || typeof model !== "object" || Array.isArray(model))) {
    throw new TypeError("webhook Session request model must be an object");
  }
  let agentOptions: ResolvedRequest["agentOptions"];
  if (model === undefined) {
    const host = ctx as unknown as {
      agentDefaultModel?: { currentSelection(): Record<string, unknown> };
    };
    agentOptions = { ...(host.agentDefaultModel?.currentSelection() ?? {}) };
  } else {
    const modelRecord = model as Record<string, unknown>;
    const maxTokens = modelRecord.maxTokens;
    if (maxTokens !== undefined
      && (typeof maxTokens !== "number" || !Number.isSafeInteger(maxTokens) || maxTokens <= 0)) {
      throw new TypeError("webhook Session request model.maxTokens must be a positive safe integer");
    }
    agentOptions = {
      provider: requiredString(modelRecord, "provider"),
      model: requiredString(modelRecord, "model"),
      ...(maxTokens === undefined ? {} : { maxTokens }),
    };
  }
  return { workspacePath, title, prompt, agentPreset, permissionPreset, agentOptions };
}

function reportRollbackFailure(ctx: Context, subject: string, error: unknown): void {
  (ctx as unknown as { logger: { warn(...args: unknown[]): void } }).logger.warn(
    `webhook: ${subject} rollback failed: ${errorChain(error)}`,
  );
}

/** 创建一条普通的根会话，并把首条消息投递给新 Agent。 */
async function createWebhookSession(
  ctx: Context,
  delivery: VerifiedDeliveryLike,
  ruleId: WebhookRuleIdLike,
  request: SessionRequestLike,
  signal: AbortSignal,
): Promise<void> {
  const resolved = resolveRequest(ctx, request);
  const host = ctx as unknown as {
    permissionPresets: {
      resolve(name: string): unknown;
      set(session: unknown, name: string): void;
    };
    agentPresets: {
      resolve(name: string): Promise<{ id: string }>;
      acquireScope(id: string): Promise<unknown>;
      mount(agentCtx: unknown, id: string): Promise<void>;
    };
    workspaceRegistry: {
      create(path: string): Promise<{
        path: string;
        attachSession(id: string): Promise<void>;
        detachSession(id: string): Promise<void>;
      }>;
    };
    agents: {
      create(input: {
        sessionId: string;
        signal: AbortSignal;
        meta: Record<string, unknown>;
        agentOptions: ResolvedRequest["agentOptions"];
        setup(agentCtx: unknown): Promise<void>;
      }): Promise<{
        agent: { session: unknown; followup(message: unknown): void };
        dispose(): Promise<void>;
      }>;
    };
    sessionTitle: { rename(session: unknown, title: string): void };
  };

  host.permissionPresets.resolve(resolved.permissionPreset);
  const preset = await host.agentPresets.resolve(resolved.agentPreset);
  await using presetScope = (await host.agentPresets.acquireScope(preset.id)) as AsyncDisposable;
  void presetScope;
  signal.throwIfAborted();

  const workspace = await host.workspaceRegistry.create(resolved.workspacePath);
  signal.throwIfAborted();
  const sessionId = brand<string>(`webhook-${randomUUID()}`);
  const handle = await host.agents.create({
    sessionId,
    signal,
    meta: { cwd: workspace.path, agentPreset: preset.id },
    agentOptions: resolved.agentOptions,
    setup: async (agentCtx) => {
      await host.agentPresets.mount(agentCtx, preset.id);
    },
  });

  let attached = false;
  try {
    signal.throwIfAborted();
    await workspace.attachSession(sessionId);
    attached = true;
    signal.throwIfAborted();
    host.permissionPresets.set(handle.agent.session, resolved.permissionPreset);
    host.sessionTitle.rename(handle.agent.session, resolved.title);
    handle.agent.followup(createUserMessage({
      content: [{ type: "text", text: resolved.prompt }],
      source: {
        kind: "webhook",
        provider: delivery.kind,
        source: delivery.source,
        deliveryId: delivery.deliveryId,
        ruleId,
        form: "notice",
        summary: boundContextSummary(`${delivery.kind} webhook handled by ${ruleId}`),
      },
    }));
  } catch (error) {
    if (attached) {
      try {
        await workspace.detachSession(sessionId);
      } catch (rollbackError) {
        reportRollbackFailure(ctx, `Workspace detach for Session "${sessionId}"`, rollbackError);
      }
    }
    try {
      await handle.dispose();
    } catch (rollbackError) {
      reportRollbackFailure(ctx, `Agent disposal for Session "${sessionId}"`, rollbackError);
    }
    throw error;
  }
}

interface RuleRegistration {
  rule: WebhookRuleLike;
  controller: AbortController;
  active: Set<Promise<void>>;
  closing: boolean;
  disposal?: Promise<void>;
}

function snapshotDelivery(delivery: VerifiedDeliveryLike): VerifiedDeliveryLike {
  if (typeof delivery.kind !== "string" || delivery.kind.trim() === "") {
    throw new TypeError("webhook delivery kind must be a non-empty string");
  }
  if (typeof delivery.source !== "string" || delivery.source.trim() === "") {
    throw new TypeError("webhook delivery source must be a non-empty string");
  }
  if (typeof delivery.deliveryId !== "string" || delivery.deliveryId.trim() === "") {
    throw new TypeError("webhook delivery id must be a non-empty string");
  }
  if (!Number.isSafeInteger(delivery.receivedAt) || delivery.receivedAt < 0) {
    throw new TypeError("webhook delivery receivedAt must be a non-negative safe integer");
  }
  const snapshot = snapshotJsonValue(delivery);
  if (snapshot === undefined) throw new TypeError("webhook delivery must be lossless JSON");
  return deepFreeze(snapshot as VerifiedDeliveryLike);
}

/**
 * 与 @deepseek-ai/dsh-webhook 的 WebhookRuntime 等价的内置实现。
 * 只在宿主没有同名 Service 时由本插件动态注册。
 */
export class QqWebhookRuntime extends Service {
  static inject = [
    "agents",
    "agentDefaultModel",
    "agentPresets",
    "permissionPresets",
    "sessionTitle",
    "workspaceRegistry",
  ];

  private readonly rules = new Map<string, RuleRegistration>();
  private readonly selfCtx: Context;
  private closing = false;
  /** 全局并发上限（防刷屏时并发审核/会话创建无限增长）与排队上限（超出丢弃并打 warn）。 */
  private runningCount = 0;
  private readonly runWaiters: Array<() => void> = [];
  private queuedCount = 0;
  private static readonly MAX_CONCURRENT = 8;
  private static readonly MAX_QUEUED = 64;

  constructor(ctx: Context) {
    // 本地类型垫片与宿主 cordis 的类/接口合并形状不同，这里按运行时契约透传。
    super(ctx as never, "webhookRuntime");
    this.selfCtx = ctx;
    (ctx as unknown as {
      effect(fn: () => (() => Promise<void>) | void, name: string): void;
    }).effect(() => async () => {
      this.closing = true;
      await Promise.all([...this.rules.values()].map((rule) => this.disposeRegistration(rule)));
    }, "webhookRuntime.lifecycle()");
  }

  register<K extends string>(rule: WebhookRuleLike<K>): () => Promise<void> {
    if (this.closing) throw new Error("webhook runtime is closing");
    if (typeof rule.id !== "string" || rule.id.trim() === "") {
      throw new TypeError("webhook rule id must be a non-empty string");
    }
    if (typeof rule.kind !== "string" || rule.kind.trim() === "") {
      throw new TypeError(`webhook rule "${String(rule.id)}" kind must be a non-empty string`);
    }
    if (typeof rule.run !== "function") {
      throw new TypeError(`webhook rule "${String(rule.id)}" requires run()`);
    }
    let registration!: RuleRegistration;
    const disposeEffect = this.ctx.effect(() => {
      if (this.closing) throw new Error("webhook runtime is closing");
      if (this.rules.has(rule.id)) throw new Error(`webhook rule "${rule.id}" is already registered`);
      registration = {
        rule: rule as WebhookRuleLike,
        controller: new AbortController(),
        active: new Set(),
        closing: false,
      };
      this.rules.set(rule.id, registration);
      return () => this.disposeRegistration(registration);
    }, `webhookRuntime.register(${rule.id})`);
    return async () => { await disposeEffect(); };
  }

  dispatch<K extends string>(delivery: VerifiedDeliveryLike & { kind: K }): void {
    if (this.closing) throw new Error("webhook runtime is closing");
    const snapshot = snapshotDelivery(delivery);
    for (const registration of [...this.rules.values()]) {
      if (registration.closing || registration.rule.kind !== snapshot.kind) continue;
      this.startInvocation(registration, snapshot);
    }
  }

  private startInvocation(registration: RuleRegistration, delivery: VerifiedDeliveryLike): void {
    if (this.runningCount >= QqWebhookRuntime.MAX_CONCURRENT && this.queuedCount >= QqWebhookRuntime.MAX_QUEUED) {
      (this.selfCtx as unknown as { logger: { warn(message: string): void } }).logger.warn(
        `[dsh-qqbot] 入站事件积压超过 ${QqWebhookRuntime.MAX_QUEUED} 条，已丢弃 delivery=${delivery.deliveryId}`,
      );
      return;
    }
    let acquired = false;
    const release = () => {
      if (!acquired) return;
      acquired = false;
      this.runningCount -= 1;
      const next = this.runWaiters.shift();
      if (next) {
        this.runningCount += 1;
        next();
      }
    };
    const tracked = Promise.resolve().then(async () => {
      if (this.runningCount < QqWebhookRuntime.MAX_CONCURRENT) {
        this.runningCount += 1;
        acquired = true;
      } else {
        this.queuedCount += 1;
        await new Promise<void>((resolve) => this.runWaiters.push(() => { this.queuedCount -= 1; acquired = true; resolve(); }));
      }
      registration.controller.signal.throwIfAborted();
      const request = await registration.rule.run(delivery, registration.controller.signal);
      registration.controller.signal.throwIfAborted();
      if (request !== null) {
        await createWebhookSession(
          this.selfCtx, delivery, registration.rule.id, request, registration.controller.signal,
        );
      }
    }).catch((error: unknown) => {
      const invocation = `webhook: provider=${JSON.stringify(delivery.kind)} source=${JSON.stringify(delivery.source)} `
        + `delivery=${JSON.stringify(delivery.deliveryId)} rule=${JSON.stringify(registration.rule.id)}`;
      if (registration.controller.signal.aborted) {
        (this.selfCtx as unknown as { logger: { debug(message: string): void } }).logger.debug(
          `${invocation} stopped after disposal: ${errorChain(error)}`,
        );
      } else {
        (this.selfCtx as unknown as { logger: { warn(message: string): void } }).logger.warn(
          `${invocation} failed: ${errorChain(error)}`,
        );
      }
    }).finally(() => {
      release();
      registration.active.delete(tracked);
    });
    registration.active.add(tracked);
  }

  private disposeRegistration(registration: RuleRegistration): Promise<void> {
    registration.disposal ??= (async () => {
      registration.closing = true;
      this.rules.delete(registration.rule.id);
      registration.controller.abort(new Error(`webhook rule "${registration.rule.id}" was disposed`));
      while (registration.active.size > 0) {
        await Promise.allSettled([...registration.active]);
      }
    })();
    return registration.disposal;
  }
}

export default QqWebhookRuntime;
