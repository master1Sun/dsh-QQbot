import { test } from "node:test";
import assert from "node:assert/strict";
import {
  isGroupAdminRole, passiveReplyLimitFor, effectiveReplyLimit,
  passiveWindowMsForChat, passiveWindowSecForChat,
  PASSIVE_REPLY_LIMIT, PASSIVE_REPLY_LIMIT_GROUP_ADMIN, MAX_REPLIES_DEFAULT,
} from "../src/shared/passive-reply.js";

test("isGroupAdminRole：仅 owner/admin", () => {
  assert.equal(isGroupAdminRole("owner"), true);
  assert.equal(isGroupAdminRole("admin"), true);
  assert.equal(isGroupAdminRole("member"), false);
  assert.equal(isGroupAdminRole(null), false);
  assert.equal(isGroupAdminRole(""), false);
});

test("passiveReplyLimitFor：群角色决定上限", () => {
  assert.equal(passiveReplyLimitFor("c2c"), PASSIVE_REPLY_LIMIT.c2c);
  assert.equal(passiveReplyLimitFor("group"), PASSIVE_REPLY_LIMIT.group);
  assert.equal(passiveReplyLimitFor("group", "member"), 5);
  assert.equal(passiveReplyLimitFor("group", "owner"), PASSIVE_REPLY_LIMIT_GROUP_ADMIN);
  assert.equal(passiveReplyLimitFor("group", "admin"), 50);
});

test("effectiveReplyLimit：取 min(配置, 平台上限)，非法回落默认", () => {
  assert.equal(effectiveReplyLimit(3, "group"), 3);
  assert.equal(effectiveReplyLimit(999, "group"), 5);              // 非管理员封顶 5
  assert.equal(effectiveReplyLimit(999, "group", "admin"), 50);    // 管理员封顶 50
  assert.equal(effectiveReplyLimit(0, "group"), MAX_REPLIES_DEFAULT);
  assert.equal(effectiveReplyLimit(NaN, "group"), MAX_REPLIES_DEFAULT);
  assert.equal(effectiveReplyLimit(-2, "c2c"), 4);
  assert.equal(effectiveReplyLimit(10, "c2c"), 4);                 // 单聊封顶 4
});

test("被动回复窗口：群/单聊均为 60 分钟", () => {
  assert.equal(passiveWindowMsForChat("group:abc"), 60 * 60_000);
  assert.equal(passiveWindowMsForChat("c2c:abc"), 60 * 60_000);
  assert.equal(passiveWindowSecForChat("c2c:abc"), 3600);
});
