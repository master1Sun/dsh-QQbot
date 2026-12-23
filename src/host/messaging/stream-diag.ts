/**
 * 单聊流式的现场诊断（排障用）。
 *
 * 为什么要它：流式失败是**静默回退**设计——任何一帧推不出去，最终表现都是
 * 「回复照常到达、气泡就是不涨」，而失败原因只写进进程 stdout（用户看不到，
 * 外部也拿不到）。这里把「每个 turn 的几条状态迁移」落到
 * `~/.dsh/qqbot/stream-diag.log`：append-only，超过 128KB 自动滚一份 .1，
 * 写失败一律吞掉——诊断绝不能影响回复本身。
 */
import { appendFile, rename, stat } from "../infra/db-fs.js";
import { join } from "node:path";
import { pluginDataDir } from "../infra/store-file.js";

const MAX_BYTES = 128 * 1024;
let chain: Promise<void> = Promise.resolve();
const seen = new Set<string>();

const filePath = (): string => join(pluginDataDir(), "stream-diag.log");

export function streamDiag(line: string): void {
  chain = chain
    .then(async () => {
      try {
        const target = filePath();
        const info = await stat(target).catch(() => undefined);
        if (info && info.size > MAX_BYTES) await rename(target, `${target}.1`).catch(() => undefined);
        await appendFile(target, `${new Date().toISOString().slice(11, 19)} ${line}\n`, "utf8");
      } catch {
        /* 诊断写不进去不影响回复 */
      }
    })
    .catch(() => undefined);
}

/** 同一把钥匙只记一次：token 粒度的事件不能刷屏。 */
export function streamDiagOnce(key: string, line: string): void {
  if (seen.has(key)) return;
  if (seen.size > 512) seen.clear();
  seen.add(key);
  streamDiag(line);
}