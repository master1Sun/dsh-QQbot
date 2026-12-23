import { test } from "node:test";
import assert from "node:assert/strict";
import {
  effectiveContentOf,
  formatQuoteContext,
  quotedOfEvent,
} from "../src/host/messaging/ref-index.js";
import type { QqMessagePayload } from "../src/shared/types.js";

test("引用原文：私聊 message_type=103 从 msg_elements 恢复，且不污染当前正文", () => {
  const payload: QqMessagePayload = {
    id: "ROBOT1.0_zzz",
    content: "这个建议很有帮助，谢谢你！",
    message_type: 103,
    msg_elements: [{
      msg_idx: "REFIDX_aaaaaaaaaaaaaaa==",
      message_type: 103,
      content: "每天坚持阅读半小时，一个月后你会发现自己的变化",
    }],
    message_scene: {
      source: "default",
      ext: ["ref_msg_idx=REFIDX_aaaaaaaaaaaaaaa==", "msg_idx=REFIDX_zzzzzzzzzzzzzzz=="],
    },
  };
  const quoted = quotedOfEvent(payload);
  assert.deepEqual(quoted, {
    content: "每天坚持阅读半小时，一个月后你会发现自己的变化",
    senderName: "",
    idx: "REFIDX_aaaaaaaaaaaaaaa==",
    attachments: [],
  });
  assert.equal(effectiveContentOf(payload), "这个建议很有帮助，谢谢你！");
  assert.match(formatQuoteContext(quoted!), /用户引用了聊天中的一条消息.*\n> 每天坚持阅读半小时/);
});

test("引用原文：群聊 message_type=103 聊天记录直接下发，正文为空白时不误作用户发言", () => {
  const record = "=== 消息 1 ===\n[消息内容] 今天的学习计划已完成\n\n=== 消息 2 ===\n[消息内容] 很棒！继续保持";
  const payload: QqMessagePayload = {
    id: "ROBOT1.0_group",
    content: " ",
    message_type: 103,
    msg_elements: [{ content: record }],
    message_scene: {
      source: "default",
      ext: ["msg_idx=REFIDX_group==", "ref_msg_idx=TMP_xxxx"],
    },
  };
  const quoted = quotedOfEvent(payload);
  assert.ok(quoted);
  assert.match(quoted!.content, /今天的学习计划已完成/);
  assert.match(quoted!.content, /很棒！继续保持/);
  assert.equal(quoted!.idx, "TMP_xxxx");
  assert.equal(effectiveContentOf(payload), "");
  const formatted = formatQuoteContext(quoted!);
  assert.match(formatted, /\n> === 消息 1 ===\n> \[消息内容\] 今天的学习计划已完成/);
});

test("引用原文：普通文本不构造引用上下文，带作者时显示发送者名", () => {
  const plain: QqMessagePayload = { content: "你好", message_type: 0 };
  assert.equal(quotedOfEvent(plain), null);
  assert.equal(effectiveContentOf(plain), "你好");

  const withAuthor: QqMessagePayload = {
    content: "帮我总结",
    message_type: 103,
    msg_elements: [{
      message_type: 103,
      content: "原文第一行\n原文第二行",
      author: { member_nickname: "小明" },
    }],
    message_scene: { ext: ["ref_msg_idx=REFIDX_abc"] },
  };
  const quoted = quotedOfEvent(withAuthor);
  assert.equal(quoted?.senderName, "小明");
  assert.match(formatQuoteContext(quoted!), /^> 小明：原文第一行\n> 原文第二行$/m);
});

test("引用图片：msg_elements 携带 attachments，正文为空也能恢复引用附件", () => {
  const image = {
    content_type: "image/jpeg",
    filename: "photo.jpg",
    url: "https://multimedia.nt.qq.com.cn/download?fileid=quoted",
    width: 1920,
    height: 1080,
  };
  const payload: QqMessagePayload = {
    id: "ROBOT1.0_img",
    content: "<@42CBEFE9C68DD1F1D946DF17DE1F350C> 看看这是谁",
    message_type: 103,
    msg_elements: [{
      msg_idx: "REFIDX_quoted_img==",
      message_type: 103,
      author: { member_nickname: "习惯就好～" },
      attachments: [image],
    }],
    message_scene: {
      source: "default",
      ext: ["msg_idx=REFIDX_current==", "ref_msg_idx=REFIDX_quoted_img=="],
    },
  };
  const quoted = quotedOfEvent(payload);
  assert.ok(quoted);
  assert.equal(quoted!.content, "");
  assert.deepEqual(quoted!.attachments, [image]);
  assert.equal(quoted!.senderName, "习惯就好～");
  assert.equal(effectiveContentOf(payload), "<@42CBEFE9C68DD1F1D946DF17DE1F350C> 看看这是谁");
  assert.match(formatQuoteContext(quoted!), /引用的是一条附件消息/);
});

test("引用文件：嵌套 msg_elements 的附件被收集且按 URL 去重，不混入当前消息自身元素", () => {
  const file = { content_type: "file", filename: "notes.txt", url: "https://multimedia.nt.qq.com.cn/download?fileid=doc" };
  const ownImage = { content_type: "image/png", filename: "own.png", url: "https://multimedia.nt.qq.com.cn/download?fileid=own" };
  const payload: QqMessagePayload = {
    id: "ROBOT1.0_nested",
    content: "读一下这个文件",
    message_type: 103,
    msg_elements: [
      {
        msg_idx: "REFIDX_current==",
        message_type: 0,
        attachments: [ownImage],
      },
      {
        msg_idx: "REFIDX_quoted==",
        message_type: 103,
        content: "见附件",
        msg_elements: [
          { attachments: [file] },
          { attachments: [file] },
        ],
      },
    ],
    message_scene: { ext: ["msg_idx=REFIDX_current==", "ref_msg_idx=REFIDX_quoted=="] },
  };
  const quoted = quotedOfEvent(payload);
  assert.ok(quoted);
  assert.equal(quoted!.content, "见附件");
  assert.deepEqual(quoted!.attachments, [file]);
});
