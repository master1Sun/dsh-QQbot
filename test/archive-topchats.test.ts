import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { archiveStats } from "../src/host/infra/archive.js";
import { writeFile as dbWriteFile } from "../src/host/infra/db-fs.js";
import { closeDb } from "../src/host/infra/db.js";

/** 在隔离的 DSH_HOME 下构造归档，验证 topChats 的数字构成与最近活跃时间。 */
async function withArchive(
  files: Array<{ chat: string; month: string; lines: unknown[] }>,
  fn: (stats: Awaited<ReturnType<typeof archiveStats>>) => Promise<void>,
): Promise<void> {
  const home = await mkdtemp(join(tmpdir(), "qqbot-archive-topchats-"));
  const prev = process.env.DSH_HOME;
  process.env.DSH_HOME = home;
  try {
    const root = join(home, "qqbot", "archive");
    for (const file of files) {
      const dir = join(root, file.chat);
      const body = file.lines.map((line) => JSON.stringify(line)).join("\n") + "\n";
      await dbWriteFile(join(dir, `${file.month}.jsonl`), body, "utf8");
    }
    await fn(await archiveStats());
  } finally {
    if (prev === undefined) delete process.env.DSH_HOME;
    else process.env.DSH_HOME = prev;
    closeDb();
    await rm(home, { recursive: true, force: true });
  }
}

const rec = (kind: string, ts: string, chat: string) => ({ kind, ts, chat });

test("archiveStats：topChats 按累计条数排序并带三类拆分", async () => {
  await withArchive([
    {
      chat: "group_A", month: "2026-12", lines: [
        rec("inbound", "2026-12-01T09:00:00+08:00", "group:A"),
        rec("inbound", "2026-12-02T09:00:00+08:00", "group:A"),
        rec("inbound", "2026-12-03T09:00:00+08:00", "group:A"),
        rec("reply", "2026-12-04T09:00:00+08:00", "group:A"),
        rec("reply", "2026-12-05T09:00:00+08:00", "group:A"),
        rec("proactive", "2026-12-06T09:00:00+08:00", "group:A"),
      ],
    },
    {
      chat: "c2c_B", month: "2026-12", lines: [
        rec("inbound", "2026-12-07T09:00:00+08:00", "c2c:B"),
      ],
    },
  ], async (stats) => {
    assert.equal(stats.topChats.length, 2);
    const top = stats.topChats[0]!;
    assert.equal(top.chat, "group:A");
    assert.equal(top.count, 6);
    assert.deepEqual(top.kinds, { inbound: 3, reply: 2, proactive: 1 });
    assert.equal(top.lastAt, "2026-12-06T09:00:00+08:00");
    const second = stats.topChats[1]!;
    assert.equal(second.chat, "c2c:B");
    assert.equal(second.count, 1);
    assert.deepEqual(second.kinds, { inbound: 1, reply: 0, proactive: 0 });
    assert.equal(second.lastAt, "2026-12-07T09:00:00+08:00");
  });
});

test("archiveStats：topChats 跨月累加，最近时间取最大值", async () => {
  await withArchive([
    {
      chat: "group_C", month: "2026-11", lines: [
        rec("inbound", "2026-11-20T10:00:00+08:00", "group:C"),
        rec("reply", "2026-11-21T10:00:00+08:00", "group:C"),
      ],
    },
    {
      chat: "group_C", month: "2026-12", lines: [
        rec("reply", "2026-12-22T10:00:00+08:00", "group:C"),
        rec("proactive", "2026-12-22T11:00:00+08:00", "group:C"),
      ],
    },
  ], async (stats) => {
    assert.equal(stats.topChats.length, 1);
    const top = stats.topChats[0]!;
    assert.equal(top.count, 4);
    assert.deepEqual(top.kinds, { inbound: 1, reply: 2, proactive: 1 });
    assert.equal(top.lastAt, "2026-12-22T11:00:00+08:00");
  });
});
