/** QQ 会话在 dsh 聊天列表中的显隐控制。 */
export interface ChatVisibility {
  /** 下一条消息前恢复会话，避免归档门控拦截模型步骤。 */
  reveal(sessionId: string): Promise<void>;
  /** 回合结束后隐藏会话。 */
  hide(sessionId: string): void;
}

interface WorkspaceRegistryLike {
  archivedSessionIds: readonly string[];
  archiveSession(id: never, options?: { stopActivity?: boolean }): Promise<void>;
  unarchiveSession(id: never): Promise<void>;
}

const RETRY_MS = 1000;
const MAX_RETRIES = 5;

/** 通过宿主工作区归档集控制会话显隐；宿主未提供服务时静默跳过。 */
export function createChatVisibility(
  ctx: unknown,
  logger: Pick<Console, "info" | "warn" | "error">,
): ChatVisibility {
  const host = ctx as { get?(name: string, strict?: boolean): unknown };
  const desired = new Map<string, boolean>();
  const timers = new Map<string, ReturnType<typeof setTimeout>>();
  const retries = new Map<string, number>();

  const registry = (): WorkspaceRegistryLike | undefined => {
    const value = host.get?.("workspaceRegistry", false);
    if (!value || typeof value !== "object") return undefined;
    const candidate = value as Partial<WorkspaceRegistryLike>;
    return typeof candidate.archiveSession === "function" && typeof candidate.unarchiveSession === "function"
      ? candidate as WorkspaceRegistryLike
      : undefined;
  };

  const apply = async (sessionId: string): Promise<void> => {
    const reg = registry();
    if (!reg) return;
    const hidden = desired.get(sessionId) === true;
    const archived = reg.archivedSessionIds.includes(sessionId as never);
    if (hidden === archived) {
      retries.delete(sessionId);
      return;
    }
    try {
      if (hidden) await reg.archiveSession(sessionId as never, { stopActivity: false });
      else await reg.unarchiveSession(sessionId as never);
      retries.delete(sessionId);
      if (desired.get(sessionId) !== hidden) void apply(sessionId);
    } catch (error) {
      logger.warn(`[dsh-qqbot] dsh 会话显隐切换失败（${hidden ? "隐藏" : "恢复"}）:`, error);
      if (!hidden || desired.get(sessionId) !== true) return;
      const attempt = (retries.get(sessionId) ?? 0) + 1;
      if (attempt > MAX_RETRIES) {
        retries.delete(sessionId);
        return;
      }
      retries.set(sessionId, attempt);
      clearRetry(sessionId);
      timers.set(sessionId, setTimeout(() => {
        timers.delete(sessionId);
        void apply(sessionId);
      }, RETRY_MS));
    }
  };

  const clearRetry = (sessionId: string): void => {
    const timer = timers.get(sessionId);
    if (timer !== undefined) clearTimeout(timer);
    timers.delete(sessionId);
  };

  return {
    reveal(sessionId) {
      clearRetry(sessionId);
      retries.delete(sessionId);
      desired.set(sessionId, false);
      return apply(sessionId);
    },
    hide(sessionId) {
      desired.set(sessionId, true);
      void apply(sessionId);
    },
  };
}
