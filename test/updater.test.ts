import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { gzipSync } from "node:zlib";
import { extractTarballFiles, isNewerVersion, swapStagedUnits, validateReleaseArchive } from "../src/host/admin/updater.js";

function octalField(value: number, length: number): string {
  return value.toString(8).padStart(length - 1, "0") + "\0";
}

function tarBlock(name: string, body: Buffer, typeflag = 48, prefix = ""): Buffer {
  const header = Buffer.alloc(512);
  header.write(name, 0, 100, "utf8");
  header.write(octalField(0o644, 8), 100);
  header.write(octalField(0, 8), 108);
  header.write(octalField(0, 8), 116);
  header.write(octalField(body.length, 12), 124);
  header.write(octalField(0, 12), 136);
  header.fill(0x20, 148, 156);
  header[156] = typeflag;
  header.write("ustar\0", 257, "utf8");
  header.write("00", 263, "utf8");
  if (prefix) header.write(prefix, 345, 500, "utf8");
  let sum = 0;
  for (const byte of header) sum += byte;
  const sumStr = sum.toString(8).padStart(6, "0") + "\0 ";
  header.write(sumStr, 148, "utf8");
  const pad = Buffer.alloc(Math.ceil(body.length / 512) * 512 - body.length);
  return Buffer.concat([header, body, pad]);
}

function buildTgz(entries: Array<{ name: string; body?: string; typeflag?: number; prefix?: string }>): Buffer {
  const blocks: Buffer[] = [];
  for (const e of entries) {
    blocks.push(tarBlock(e.name, Buffer.from(e.body ?? "", "utf8"), e.typeflag ?? 48, e.prefix ?? ""));
  }
  blocks.push(Buffer.alloc(1024));
  return gzipSync(Buffer.concat(blocks));
}

function paxRecord(key: string, value: string): string {
  const tail = ` ${key}=${value}\n`;
  let len = tail.length + 2;
  while (true) {
    const next = String(len).length + tail.length;
    if (next === len) return `${len}${tail}`;
    len = next;
  }
}

test("自更新 tar 解析：剥离 package/ 前缀并解析 prefix、GNU longname 与 pax path", () => {
  const longPath = "package/" + "d".repeat(120) + "/index.js";
  const paxPath = "package/lib/pax-目标.js";
  const tgz = buildTgz([
    { name: "package/lib/index.js", body: "main" },
    { name: "lib/sub.js", prefix: "package", body: "prefixed" },
    { name: "placeholder", typeflag: 76, body: longPath + "\0" },
    { name: "long-ok.js", body: "long" },
    { name: "PaxHeaders/0/x", typeflag: 120, body: paxRecord("path", paxPath) },
    { name: "pax-fallback.js", body: "pax" },
    { name: "package/subdir", typeflag: 53 },
  ]);
  const files = extractTarballFiles(tgz);
  assert.equal(files.get("lib/index.js")?.toString("utf8"), "main");
  assert.equal(files.get("lib/sub.js")?.toString("utf8"), "prefixed");
  assert.equal(files.get("d".repeat(120) + "/index.js")?.toString("utf8"), "long");
  assert.equal(files.get("lib/pax-目标.js")?.toString("utf8"), "pax");
  assert.equal(files.has("subdir"), false, "目录条目不应当作普通文件写入");
});

test("自更新 tar 路径安全：拒绝目录穿越、绝对路径与盘符路径", () => {
  const tgz = buildTgz([
    { name: "package/../../evil.js", body: "x" },
    { name: "/abs/evil.js", body: "x" },
    { name: "C:/win/evil.js", body: "x" },
    { name: "package/./bad.js", body: "x" },
    { name: "package/lib/ok.js", body: "ok" },
  ]);
  const files = extractTarballFiles(tgz);
  assert.deepEqual([...files.keys()], ["lib/ok.js"]);
});

function completeFiles(version = "9.9.9"): Map<string, Buffer> {
  const map = new Map<string, Buffer>([
    ["package.json", Buffer.from(JSON.stringify({ name: "@sunjuntao/dsh-qqbot", version }))],
    ["cordis.patch.yml", Buffer.from("- insert: []\n")],
    ["lib/index.js", Buffer.from("//")],
    ["lib/slot.js", Buffer.from("//")],
    ["lib/client.js", Buffer.from("//")],
    ["plugins/whale/lib/index.js", Buffer.from("//")],
    ["plugins/whale/package.json", Buffer.from("{}")],
    ["icon.svg", Buffer.from("<svg/>")],
    ["plugins/whale/icon.png", Buffer.from("png")],
  ]);
  for (const f of ["group", "guild", "stats", "schedule", "memory", "archive", "manifest"]) {
    map.set(`plugins/${f}/package.json`, Buffer.from("{}"));
    map.set(`plugins/${f}/lib/index.js`, Buffer.from("//"));
    map.set(`plugins/${f}/icon.svg`, Buffer.from("<svg/>"));
    map.set(`plugins/${f}/locale/zh.json`, Buffer.from("{}"));
    map.set(`plugins/${f}/locale/en.json`, Buffer.from("{}"));
  }
  return map;
}

test("自更新包校验：齐全包通过，缺关键产物或版本不一致拒绝替换", () => {
  assert.doesNotThrow(() => validateReleaseArchive(completeFiles("1.2.3"), "1.2.3"));
  assert.throws(() => validateReleaseArchive(completeFiles("1.2.3"), "1.2.4"), /版本.*不一致/);

  const noClient = completeFiles("1.2.3");
  noClient.delete("lib/client.js");
  assert.throws(() => validateReleaseArchive(noClient, "1.2.3"), /lib\/client\.js/);

  const noSubLocale = completeFiles("1.2.3");
  noSubLocale.delete("plugins/schedule/locale/zh.json");
  assert.throws(() => validateReleaseArchive(noSubLocale, "1.2.3"), /locale\/zh\.json|plugins\/schedule/);

  const wrongName = completeFiles("1.2.3");
  wrongName.set("package.json", Buffer.from(JSON.stringify({ name: "other", version: "1.2.3" })));
  assert.throws(() => validateReleaseArchive(wrongName, "1.2.3"), /包名异常/);
});

test("版本号比较：isNewerVersion 正确判断新旧", () => {
  assert.equal(isNewerVersion("3.4.2", "3.4.1"), true);
  assert.equal(isNewerVersion("3.4.1", "3.4.1"), false);
  assert.equal(isNewerVersion("3.4.0", "3.4.1"), false);
});

test("extractTarballFiles：非 gzip 输入抛出可读错误", () => {
  assert.throws(() => extractTarballFiles(Buffer.from("not gzip")), /gzip/);
});

test("swapStagedUnits：全部成功时替换目标", async () => {
  const root = await mkdtemp(join(tmpdir(), "qqbot-up-"));
  try {
    const install = join(root, "install");
    const backup = join(root, "backup");
    const stage = join(root, "stage");
    await mkdir(join(install, "lib"), { recursive: true });
    await mkdir(join(stage, "lib"), { recursive: true });
    await writeFile(join(install, "lib", "index.js"), "old");
    await writeFile(join(stage, "lib", "index.js"), "new");
    await swapStagedUnits(install, backup, stage, ["lib"]);
    assert.equal(await readFile(join(install, "lib", "index.js"), "utf8"), "new");
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("swapStagedUnits：中途失败时恢复已替换与当前单元", async () => {
  const root = await mkdtemp(join(tmpdir(), "qqbot-up-"));
  try {
    const install = join(root, "install");
    const backup = join(root, "backup");
    const stage = join(root, "stage");
    await mkdir(join(install, "a"), { recursive: true });
    await mkdir(join(install, "b"), { recursive: true });
    await mkdir(join(stage, "a"), { recursive: true });
    await writeFile(join(install, "a", "f"), "old-a");
    await writeFile(join(install, "b", "f"), "old-b");
    await writeFile(join(stage, "a", "f"), "new-a");
    // b 在 stage 中不存在，移动 b 时失败，此时 a 已替换、b 已备份
    await assert.rejects(() => swapStagedUnits(install, backup, stage, ["a", "b"]));
    assert.equal(await readFile(join(install, "a", "f"), "utf8"), "old-a");
    assert.equal(await readFile(join(install, "b", "f"), "utf8"), "old-b");
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
