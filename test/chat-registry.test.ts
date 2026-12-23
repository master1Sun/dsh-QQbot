import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { closeDb, getDb } from "../src/host/infra/db.js";
import { listRegisteredChats, touchChat } from "../src/host/infra/chat-registry.js";

async function withHome(fn: (home: string) => Promise<void>): Promise<void> {
  const home = await mkdtemp(join(tmpdir(), "qqbot-chats-"));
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

test("会话目录独立于归档：入站消息直接登记群与私聊，按机器人隔离", async () => {
  await withHome(async () => {
    touchChat("APP1", "group", "G001", { lastSender: "张三", ts: 1_700_000_000_000 });
    touchChat("APP1", "c2c", "U001", { name: "涛~", ts: 1_700_000_001_000 });
    touchChat("APP1", "group", "G001", { lastSender: "李四", ts: 1_700_000_002_000 });
    touchChat("APP2", "group", "G999", { ts: 1_700_000_003_000 });

    const app1 = listRegisteredChats("APP1");
    assert.equal(app1.length, 2);
    assert.deepEqual(app1.map((c) => [c.scope, c.openid]), [["group", "G001"], ["c2c", "U001"]]);
    const g = app1[0];
    assert.equal(g.lastSenderName, "李四");
    assert.equal(g.count, 2);
    assert.equal(g.lastTs, new Date(1_700_000_002_000).toISOString());
    const dm = app1[1];
    assert.equal(dm.name, "涛~");
    assert.equal(dm.count, 1);

    // 另一个机器人只看到自己的会话。
    assert.deepEqual(listRegisteredChats("APP2").map((c) => c.openid), ["G999"]);
    // 库里没有归档文件时也同样可用。
    assert.equal(getDb().prepare("SELECT 1 FROM kv_text WHERE path LIKE 'archive/%'").get(), undefined);
  });
});

test("首次读取自动回填已有归档 / 记忆 / 配置 / 私聊名称，之后不再依赖归档", async () => {
  await withHome(async () => {
    const db = getDb();
    const put = (path: string, content: string, updatedAt = 1_700_000_000_000) =>
      db.prepare("INSERT OR REPLACE INTO kv_text (path, content, updated_at) VALUES (?, ?, ?)")
        .run(path, content, updatedAt);

    put("bots.json", JSON.stringify({
      primaryAppId: "APP1",
      bots: [{ appId: "APP1", config: { allowGroups: ["*", "G_CFG"], groupOverrides: { G_OV: { groupFullReply: true } } } }],
    }));
    put("archive/group_G_ARCH/2026-12.jsonl", [
      JSON.stringify({ bot: "APP1", chat: "group:G_ARCH", senderName: "王五", ts: "2026-12-01T10:00:00.000Z" }),
      JSON.stringify({ bot: "APP1", chat: "group:G_ARCH", senderName: "赵六", ts: "2026-12-01T11:00:00.000Z" }),
    ].join("\n"));
    put("memory/group_G_MEM.md", "<!-- chatKey: group:G_MEM -->\n- 记住这件事\n");
    put("dm-names/APP1.json", JSON.stringify({ U_NAME: "大肥鱼" }));

    const chats = listRegisteredChats("APP1");
    const byKey = new Map(chats.map((c) => [`${c.scope}:${c.openid}`, c]));
    assert.equal(byKey.get("group:G_ARCH")?.count, 2);
    assert.equal(byKey.get("group:G_ARCH")?.lastSenderName, "赵六");
    assert.equal(byKey.get("group:G_CFG")?.count, 0);
    assert.equal(byKey.get("group:G_OV")?.count, 0);
    assert.equal(byKey.get("group:G_MEM")?.count, 0);
    assert.equal(byKey.get("c2c:U_NAME")?.name, "大肥鱼");
    assert.ok(!byKey.has("group:*"));

    // 回填后新消息继续累加，且不会重复回填覆盖 count。
    touchChat("APP1", "group", "G_ARCH", { lastSender: "新人", ts: 1_800_000_000_000 });
    assert.equal(listRegisteredChats("APP1").find((c) => c.openid === "G_ARCH")?.count, 3);
  });
});
