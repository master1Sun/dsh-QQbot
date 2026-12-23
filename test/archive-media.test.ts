import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { closeDb, getDb } from "../src/host/infra/db.js";
import { readArchivedMedia, saveArchivedLocalMedia } from "../src/host/infra/archive-media.js";

async function withHome(fn: (home: string) => Promise<void>): Promise<void> {
  const home = await mkdtemp(join(tmpdir(), "qqbot-archive-media-"));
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

test("归档媒体存到磁盘目录而不是 qqbot.db", async () => {
  await withHome(async (home) => {
    const src = join(home, "src.png");
    const bytes = Buffer.from([0x89, 0x50, 0x4e, 0x47, 1, 2, 3]);
    await writeFile(src, bytes);

    const saved = await saveArchivedLocalMedia(src, { kind: "image", name: "a.png" });
    assert.ok(saved);
    assert.equal(saved.kind, "image");

    const onDisk = await readFile(join(home, "qqbot", "archive", "images", saved.file));
    assert.deepEqual(onDisk, bytes);

    const rows = getDb().prepare("SELECT path FROM kv_blob WHERE path LIKE 'archive/%'").all();
    assert.deepEqual(rows, []);

    const read = await readArchivedMedia("image", saved.file);
    assert.equal(read?.base64, bytes.toString("base64"));
  });
});
