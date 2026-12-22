import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, mkdir, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { archiveStorageKinds } from "../src/host/infra/archive.js";

async function withTemp(fn: (root: string) => Promise<void>): Promise<void> {
  const root = await mkdtemp(join(tmpdir(), "qqbot-archive-storage-"));
  try {
    await fn(root);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
}

async function putFile(dir: string, rel: string, bytes: number): Promise<void> {
  const full = join(dir, rel);
  await mkdir(join(full, ".."), { recursive: true });
  await writeFile(full, "x".repeat(bytes), "utf8");
}

test("archiveStorageKinds：空目录返回全零", async () => {
  await withTemp(async (root) => {
    assert.deepEqual(await archiveStorageKinds(root), { messages: 0, images: 0, videos: 0, files: 0 });
  });
});

test("archiveStorageKinds：目录不存在返回全零", async () => {
  await withTemp(async (root) => {
    assert.deepEqual(await archiveStorageKinds(join(root, "missing")), { messages: 0, images: 0, videos: 0, files: 0 });
  });
});

test("archiveStorageKinds：按 images/videos/files/消息记录 四类归集字节", async () => {
  await withTemp(async (root) => {
    await putFile(root, "images/a.img", 100);
    await putFile(root, "images/b.img", 50);
    await putFile(root, "videos/c.mp4", 300);
    await putFile(root, "files/d.bin", 20);
    await putFile(root, "group_ABC/2026-12.jsonl", 70);
    await putFile(root, "c2c_DEF/2026-12.jsonl", 30);
    await putFile(root, "_legacy/old.jsonl", 10);
    const kinds = await archiveStorageKinds(root);
    assert.equal(kinds.images, 150);
    assert.equal(kinds.videos, 300);
    assert.equal(kinds.files, 20);
    assert.equal(kinds.messages, 110); // 70 + 30 + 10
  });
});

test("archiveStorageKinds：顶层散落文件归入消息记录", async () => {
  await withTemp(async (root) => {
    await putFile(root, "archive-2026-12-01.jsonl", 42);
    const kinds = await archiveStorageKinds(root);
    assert.equal(kinds.messages, 42);
    assert.equal(kinds.images + kinds.videos + kinds.files, 0);
  });
});

test("archiveStorageKinds：媒体目录内二级子目录仍归对应媒体类", async () => {
  await withTemp(async (root) => {
    await putFile(root, "images/nested/deep.img", 64);
    const kinds = await archiveStorageKinds(root);
    assert.equal(kinds.images, 64);
  });
});
