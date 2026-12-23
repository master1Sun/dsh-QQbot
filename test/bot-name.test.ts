import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, mkdir, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { loadBotsFile, setBotName } from "../src/host/infra/store-file.js";
import { closeDb } from "../src/host/infra/db.js";

/** 在隔离的 DSH_HOME 下验证机器人自定义显示名称的读写与清空。 */
async function withBotsFile(
  fn: (home: string) => Promise<void>,
): Promise<void> {
  const home = await mkdtemp(join(tmpdir(), "qqbot-bot-name-"));
  const prev = process.env.DSH_HOME;
  process.env.DSH_HOME = home;
  try {
    const dir = join(home, "qqbot");
    await mkdir(dir, { recursive: true });
    await writeFile(join(dir, "bots.json"), JSON.stringify({
      primaryAppId: "1111111111",
      bots: [
        { appId: "1111111111", appSecret: "s1", source: "manual", savedAt: "2026-12-23T00:00:00+08:00", enabled: true, config: {} },
        { appId: "2222222222", appSecret: "s2", source: "manual", savedAt: "2026-12-23T00:00:00+08:00", enabled: true, config: {} },
      ],
    }), "utf8");
    await fn(home);
  } finally {
    if (prev === undefined) delete process.env.DSH_HOME;
    else process.env.DSH_HOME = prev;
    closeDb();
    await rm(home, { recursive: true, force: true });
  }
}

test("setBotName：写入、去首尾空格、清空恢复默认，且不影响其他机器人", async () => {
  await withBotsFile(async () => {
    await setBotName("1111111111", "  小助手  ");
    let file = await loadBotsFile();
    assert.equal(file.bots[0]!.name, "小助手");
    assert.equal(file.bots[1]!.name, undefined);

    await setBotName("1111111111", "   ");
    file = await loadBotsFile();
    assert.equal(file.bots[0]!.name, undefined);
    assert.equal(file.bots[1]!.name, undefined);

    await setBotName("9999999999", "不存在");
    file = await loadBotsFile();
    assert.equal(file.bots.length, 2);
    assert.equal(file.bots[0]!.name, undefined);
  });
});
