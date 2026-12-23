import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, mkdir, readdir as realReaddir, rm, writeFile as realWriteFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { closeDb, getDb } from "../src/host/infra/db.js";
import { appendFile, readFile, readdir, rename, rm as dbRm, stat, writeFile } from "../src/host/infra/db-fs.js";
import { loadBotsFile } from "../src/host/infra/store-file.js";

async function withHome(fn: (home: string) => Promise<void>): Promise<void> {
  const home = await mkdtemp(join(tmpdir(), "qqbot-db-"));
  const prev = process.env.DSH_HOME;
  process.env.DSH_HOME = home;
  try {
    await fn(home);
  } finally {
    if (prev === undefined) delete process.env.DSH_HOME;
    else process.env.DSH_HOME = prev;
    closeDb();
    await rm(home, { recursive: true, force: true });
  }
}

test("qqbot.db 初始化仅迁移 bots.json，其他旧文件不兼容", async () => {
  await withHome(async (home) => {
    const dir = join(home, "qqbot");
    await mkdir(dir, { recursive: true });
    await realWriteFile(join(dir, "bots.json"), JSON.stringify({
      primaryAppId: "1111111111",
      bots: [{ appId: "1111111111", appSecret: "s1", source: "manual", savedAt: "2026-12-23T00:00:00+08:00", enabled: true, config: {} }],
    }), "utf8");
    await realWriteFile(join(dir, "schedules.json"), JSON.stringify({ jobs: [{ id: "old" }] }), "utf8");
    await realWriteFile(join(dir, "auto-replies.json"), JSON.stringify({ "group:OLD": [{ keyword: "hi", reply: "old" }] }), "utf8");

    const bots = await loadBotsFile();
    assert.equal(bots.primaryAppId, "1111111111");
    assert.equal(bots.bots.length, 1);

    // 只迁移了 bots.json，其余配置全新开始（不读旧文件）。
    assert.equal(getDb().prepare("SELECT 1 FROM kv_text WHERE path = ?").get("schedules.json"), undefined);
    assert.equal(getDb().prepare("SELECT 1 FROM kv_text WHERE path = ?").get("auto-replies.json"), undefined);

    // 目录里只有 qqbot.db，没有生成散文件或 WAL 旁文件。
    assert.deepEqual((await realReaddir(dir)).sort(), ["auto-replies.json", "bots.json", "qqbot.db", "schedules.json"]);
  });
});

test("db-fs：文本、二进制、追加、列目录、重命名与删除全部落在 qqbot.db", async () => {
  await withHome(async (home) => {
    const dir = join(home, "qqbot");
    const a = join(dir, "archive", "group_A", "2026-12.jsonl");
    const b = join(dir, "archive", "group_B", "2026-12.jsonl");
    await writeFile(a, '{"n":1}\n', "utf8");
    await appendFile(a, '{"n":2}\n', "utf8");
    assert.equal(await readFile(a, "utf8"), '{"n":1}\n{"n":2}\n');
    assert.ok((await stat(a)).size > 0);

    await rename(a, b);
    await assert.rejects(() => readFile(a, "utf8"), (err: any) => err.code === "ENOENT");
    assert.equal(await readFile(b, "utf8"), '{"n":1}\n{"n":2}\n');

    const media = join(dir, "archive", "images", "x.png");
    const bytes = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x00, 0xff]);
    await writeFile(media, bytes);
    assert.deepEqual(await readFile(media), bytes);

    const top = await readdir(join(dir, "archive"), { withFileTypes: true });
    assert.deepEqual(top.map((d: any) => d.name).sort(), ["group_B", "images"]);
    assert.ok(top.every((d: any) => d.isDirectory()));

    await dbRm(join(dir, "archive"), { recursive: true, force: true });
    assert.deepEqual(await readdir(dir), []);
    assert.deepEqual((await realReaddir(dir)).sort(), ["qqbot.db"]);
  });
});
