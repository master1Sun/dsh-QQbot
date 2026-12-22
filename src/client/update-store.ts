/**
 * 设置页「检查更新」进度的模块级状态托管。
 *
 * 从 index.tsx 抽出：切走设置页再回来，更新进度仍在（跨组件挂载存活）。
 * 纯模块单例，无 React / 宿主依赖。
 */

export interface UpdateState {
  busy: boolean;
  message: string;
  done: boolean;
}

export const UPDATE_IDLE: UpdateState = { busy: false, message: "", done: false };

export const updateStore = (() => {
  let current: UpdateState = UPDATE_IDLE;
  const listeners = new Set<(state: UpdateState) => void>();
  return {
    snapshot(): UpdateState {
      return current;
    },
    publish(next: UpdateState): void {
      // busy 结束即丢弃快照，只让当前挂载的组件把终态提示显示完。
      current = next.busy ? next : UPDATE_IDLE;
      for (const listener of [...listeners]) {
        try { listener(next); } catch { /* 单个订阅者异常不影响其余 */ }
      }
    },
    subscribe(listener: (state: UpdateState) => void): () => void {
      listeners.add(listener);
      return () => { listeners.delete(listener); };
    },
  };
})();

/** 写入更新状态并同步给所有挂载中的设置页实例。 */
export function publishUpdate(next: UpdateState): void {
  updateStore.publish(next);
}
