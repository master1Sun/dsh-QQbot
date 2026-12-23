/**
 * 记忆管理：按会话浏览长期记忆、搜索、新增 / 编辑 / 删除单条、清空。
 *
 * 记忆按 chatKey（scope:openid）隔离：群聊是 group:<群openid>，单聊是 c2c:<用户openid>。
 * 左栏据此拆成「群聊会话」「私聊会话」两组，每组带类型徽标与条数；名称分别走
 * 群资料接口与平台用户资料接口补齐，失败回退 openid。
 *
 * 群聊会话不只列有记忆的：配置白名单、按群覆盖、会话目录（chats.list）里登记过的群
 * 都算「已加入」，即使记忆为空也显示（条数 0，点进去可直接新增记忆）；
 * 会话目录独立于消息归档，归档插件关闭时依然可用。QQ 官方没有列出机器人所在群的接口。
 *
 * 嵌在右栏里跑（embedded），数据来自 memory.chats / memory.list / memory.add /
 * memory.update / memory.remove / memory.clear 等 RPC。
 */
import * as React from "react";
import { fmt, h, t } from "../i18n/index.js";
import { confirmDlg, val } from "../ui.js";
import type { RpcCall } from "../types.js";
import { useGroupInfos } from "../group-info.js";

interface MemoryChat {
  chatKey: string;
  count: number;
}
interface MemoryEntry {
  text: string;
}

type EditForm = { mode: "add" } | { mode: "edit"; index: number } | null;

/** 会话类型徽标：群聊 / 私聊（其它 scope 原样显示前缀，便于排查）。 */
const scopeLabel = (chatKey: string): string => {
  if (chatKey.startsWith("group:")) return t("ov.scopeGroup");
  if (chatKey.startsWith("c2c:")) return t("ov.scopeDm");
  return chatKey.split(":")[0] || t("ov.unknownChat");
};

export function MemoryManager(props: {
  rpcCall: RpcCall;
  appId: string;
  /** 配置白名单里的群 openid（"*" 表示不限群，不是真实群号，需过滤）。 */
  groups?: string[];
  /** 按群覆盖配置过的群 openid。 */
  overrideIds?: string[];
  onNotify: (text: string, tone?: "success" | "error") => void;
}) {
  const { rpcCall, appId, groups, overrideIds, onNotify } = props;
  const [chats, setChats] = React.useState<MemoryChat[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [query, setQuery] = React.useState("");
  const [selected, setSelected] = React.useState<string>("");
  const [entries, setEntries] = React.useState<MemoryEntry[]>([]);
  const [entryLoading, setEntryLoading] = React.useState(false);
  /** 行内编辑 / 新增表单：mode=edit 带条目索引，切换会话时重置。 */
  const [form, setForm] = React.useState<EditForm>(null);
  const [formText, setFormText] = React.useState("");
  /** 单聊用户昵称（openid → 名称），拉取失败写空串占位防重复请求。 */
  const [userNames, setUserNames] = React.useState<Record<string, string>>({});
  /** 用户手动备注的会话名（chatKey → 名称），优先级高于平台昵称。 */
  const [chatNames, setChatNames] = React.useState<Record<string, string>>({});
  /** 行内备注编辑：正在改的 chatKey + 草稿。 */
  const [renameKey, setRenameKey] = React.useState<string>("");
  const [renameText, setRenameText] = React.useState("");

  // 数组 props 可能是父组件每次渲染新建的（Object.keys 等），用内容 key 做依赖避免无限刷新。
  const groupsKey = (groups ?? []).join("\u0000");
  const overrideKey = (overrideIds ?? []).join("\u0000");
  const loadChats = React.useCallback(async () => {
    setLoading(true);
    try {
      const res = await rpcCall("memory.chats");
      const remembered = (res.ok ? (val(res)?.chats ?? []) : []) as MemoryChat[];
      // 已加入的群：配置白名单 + 按群覆盖 + 会话目录（独立于消息归档插件）。
      // 会话目录由入站消息持续登记，归档插件关闭时这里依然能列出机器人在群里。
      const configIds = [...(groups ?? []), ...(overrideIds ?? [])].filter((id) => id && id !== "*");
      let registeredIds: string[] = [];
      if (appId) {
        try {
          const cr = await rpcCall("chats.list", { appId });
          if (cr.ok) {
            registeredIds = ((val(cr)?.chats ?? []) as Array<{ scope?: string; openid?: string }>)
              .filter((c) => c.scope === "group" && c.openid)
              .map((c) => c.openid as string);
          }
        } catch { /* 会话目录拉取失败不影响已有记忆展示 */ }
      }
      const seen = new Set<string>(remembered.map((c) => c.chatKey));
      const extras = [...new Set([...configIds, ...registeredIds])]
        .filter((id) => !seen.has(`group:${id}`))
        .map((id) => ({ chatKey: `group:${id}`, count: 0 }));
      setChats([...remembered, ...extras]);
    } finally {
      setLoading(false);
    }
  }, [rpcCall, appId, groupsKey, overrideKey]);

  React.useEffect(() => { void loadChats(); }, [loadChats]);

  // 会话备注名：QQ 私聊无自动昵称来源，用户备注优先展示。
  React.useEffect(() => {
    let alive = true;
    void rpcCall("memory.names")
      .then((res) => { if (alive && res.ok) setChatNames((val(res)?.names ?? {}) as Record<string, string>); })
      .catch(() => undefined);
    return () => { alive = false; };
  }, [rpcCall]);

  const loadEntries = React.useCallback(async (chatKey: string) => {
    if (!chatKey) { setEntries([]); return; }
    setEntryLoading(true);
    try {
      const res = await rpcCall("memory.list", { chatKey });
      if (res.ok) setEntries((val(res)?.entries ?? []) as MemoryEntry[]);
      else setEntries([]);
    } finally {
      setEntryLoading(false);
    }
  }, [rpcCall]);

  // 切换会话时收起编辑 / 新增表单，避免把草稿带到别的会话。
  React.useEffect(() => {
    setForm(null);
    setFormText("");
    void loadEntries(selected);
  }, [selected, loadEntries]);

  // 群名补齐：群聊会话从 chatKey 取 openid，走共享群资料缓存。
  const groupIds = React.useMemo(() =>
    chats.filter((c) => c.chatKey.startsWith("group:")).map((c) => c.chatKey.slice(6)),
    [chats]);
  const groupInfos = useGroupInfos(rpcCall, appId, groupIds);

  // 单聊昵称补齐：批量拉平台用户资料，失败静默（与归档弹窗同一接口）。
  const dmIdsKey = React.useMemo(() =>
    [...new Set(chats.filter((c) => c.chatKey.startsWith("c2c:")).map((c) => c.chatKey.slice(4)))].slice(0, 30).join("\u0000"),
    [chats]);
  React.useEffect(() => {
    const ids = dmIdsKey ? dmIdsKey.split("\u0000") : [];
    const missing = ids.filter((id) => !userNames[id]);
    if (!missing.length) return;
    let alive = true;
    void Promise.resolve(rpcCall("platform.userInfo", { ...(appId ? { appId } : {}), openids: missing }))
      .then((res) => {
        if (!alive || !res.ok) return;
        const users = (val(res)?.users ?? {}) as Record<string, { name?: string }>;
        setUserNames((prev) => ({ ...prev, ...Object.fromEntries(missing.map((id) => [id, users[id]?.name ?? ""])) }));
      })
      .catch(() => undefined);
    return () => { alive = false; };
    // userNames 仅用于过滤已拉取项；拉取完成后写占位，避免每次渲染重试。
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dmIdsKey, rpcCall, appId]);

  const chatName = (chatKey: string): string => {
    // 用户备注优先（尤其私聊：QQ 官方接口对 C2C 返回 11255，拿不到昵称）。
    if (chatNames[chatKey]) return chatNames[chatKey];
    if (chatKey.startsWith("group:")) {
      const openid = chatKey.slice(6);
      return groupInfos[openid]?.group_name || openid;
    }
    if (chatKey.startsWith("c2c:")) {
      const openid = chatKey.slice(4);
      return userNames[openid] || openid;
    }
    return chatKey;
  };

  /** 保存会话备注名（空串清除）；成功后更新本地映射。 */
  const saveRename = async (chatKey: string) => {
    const res = await rpcCall("memory.setName", { chatKey, name: renameText });
    if (res.ok) {
      setChatNames((val(res)?.names ?? {}) as Record<string, string>);
      onNotify(t("mem.nameSaved"));
    } else {
      onNotify(String(res.error ?? t("common.operationFailed")), "error");
      return;
    }
    setRenameKey("");
    setRenameText("");
  };

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return chats;
    return chats.filter((c) =>
      c.chatKey.toLowerCase().includes(q)
      || chatName(c.chatKey).toLowerCase().includes(q)
      || scopeLabel(c.chatKey).toLowerCase().includes(q));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chats, query, groupInfos, userNames, chatNames]);

  const groupChats = filtered.filter((c) => c.chatKey.startsWith("group:"));
  const dmChats = filtered.filter((c) => !c.chatKey.startsWith("group:"));

  // 存储按追加顺序（旧→新），展示反转让最新的在最上面；保留原始索引供编辑/删除命中正确条目。
  const orderedEntries = React.useMemo(
    () => entries.map((entry, index) => ({ entry, index })).reverse(),
    [entries]);

  const chatRow = (c: MemoryChat) =>
    renameKey === c.chatKey
      ? h("div", { className: "qbot-memChatRow is-renaming", key: c.chatKey },
          h("input", {
            className: "qbot-settingInput qbot-memRenameInput", type: "text",
            value: renameText, placeholder: t("mem.namePlaceholder"),
            "aria-label": t("mem.namePlaceholder"),
            onChange: (e: any) => setRenameText(String(e?.target?.value ?? "")),
            onKeyDown: (e: any) => {
              if (e?.key === "Enter") void saveRename(c.chatKey);
              if (e?.key === "Escape") { setRenameKey(""); setRenameText(""); }
            },
          }),
          h("button", {
            className: "qbot-btn qbot-btnPrimary qbot-memRenameBtn", type: "button",
            onClick: () => void saveRename(c.chatKey),
          }, t("common.save")),
          h("button", {
            className: "qbot-btn qbot-memRenameBtn", type: "button",
            onClick: () => { setRenameKey(""); setRenameText(""); },
          }, t("common.cancel")))
      : h("div", {
          key: c.chatKey,
          className: `qbot-memChatRow${selected === c.chatKey ? " is-active" : ""}`,
        },
          h("button", {
            className: "qbot-memChatMain", type: "button",
            onClick: () => setSelected(c.chatKey),
          },
            h("span", { className: "qbot-memScopeTag" }, scopeLabel(c.chatKey)),
            h("span", { className: "qbot-memChatName", title: c.chatKey }, chatName(c.chatKey)),
            h("span", { className: "qbot-memChatCount" }, String(c.count))),
          h("button", {
            className: "qbot-memChatRename", type: "button",
            title: t("mem.setNameBtn"), "aria-label": t("mem.setNameBtn"),
            onClick: () => { setRenameKey(c.chatKey); setRenameText(chatNames[c.chatKey] ?? ""); },
          }, "✎"));

  const section = (title: string, list: MemoryChat[]) =>
    h("div", { className: "qbot-memSection" },
      h("div", { className: "qbot-memSectionHead" },
        h("span", null, title),
        h("span", { className: "qbot-memSectionCount" }, String(list.length))),
      list.map(chatRow));

  /** 行内编辑器（新增 / 编辑共用）：文本域 + 上限提示 + 取消 / 保存。 */
  const editor = (key: string) =>
    h("div", { className: "qbot-memEditor", key },
      h("textarea", {
        className: "qbot-textarea", rows: 2, value: formText,
        placeholder: t("mem.editPlaceholder"), "aria-label": t("mem.editPlaceholder"),
        onChange: (e: any) => setFormText(String(e?.target?.value ?? "")),
      }),
      h("div", { className: "qbot-memEditorFoot" },
        h("span", { className: "qbot-ovHint" }, t("mem.editHint")),
        h("button", {
          className: "qbot-btn", type: "button",
          onClick: () => { setForm(null); setFormText(""); },
        }, t("common.cancel")),
        h("button", {
          className: "qbot-btn qbot-btnPrimary", type: "button",
          onClick: () => void saveForm(),
        }, t("common.save"))));

  const startAdd = () => {
    if (!selected) return;
    setForm({ mode: "add" });
    setFormText("");
  };
  const startEdit = (index: number) => {
    setForm({ mode: "edit", index });
    setFormText(entries[index]?.text ?? "");
  };

  const saveForm = async () => {
    if (!selected || !form) return;
    const text = formText.trim();
    if (!text) { onNotify(t("mem.emptyText"), "error"); return; }
    const res = form.mode === "add"
      ? await rpcCall("memory.add", { chatKey: selected, text })
      : await rpcCall("memory.update", { chatKey: selected, index: form.index, text });
    if (res.ok) {
      onNotify(t(form.mode === "add" ? "mem.added" : "mem.updated"));
      setForm(null);
      setFormText("");
      await Promise.all([loadEntries(selected), loadChats()]);
    } else {
      onNotify(String(res.error ?? t("common.operationFailed")), "error");
    }
  };

  const removeEntry = async (index: number) => {
    const res = await rpcCall("memory.remove", { chatKey: selected, index });
    if (res.ok) {
      onNotify(t("mem.removed"));
      await Promise.all([loadEntries(selected), loadChats()]);
    } else {
      onNotify(String(res.error ?? t("common.operationFailed")), "error");
    }
  };

  const clearChat = async () => {
    if (!selected) return;
    const ok = await confirmDlg({ message: fmt("mem.clearConfirm", chatName(selected), String(entries.length)), danger: true });
    if (!ok) return;
    const res = await rpcCall("memory.clear", { chatKey: selected });
    if (res.ok) {
      onNotify(fmt("mem.cleared", String((val(res)?.removed ?? 0))));
      setForm(null);
      setFormText("");
      setEntries([]);
      await loadChats();
    } else {
      onNotify(String(res.error ?? t("common.operationFailed")), "error");
    }
  };

  return h("div", { className: "qbot-memPane" },
    h("div", { className: "qbot-memHead" },
      h("h3", null, t("mem.title")),
      h("p", { className: "qbot-ovHint" }, t("mem.hint")),
      h("div", { className: "qbot-memSearch" },
        h("input", {
          className: "qbot-settingInput", type: "search", value: query,
          placeholder: t("mem.searchPlaceholder"),
          onChange: (e: any) => setQuery(String(e?.target?.value ?? "")),
          "aria-label": t("mem.searchPlaceholder"),
        }))),
    h("div", { className: "qbot-memBody" },
      h("div", { className: "qbot-memList" },
        loading
          ? h("div", { className: "qbot-ovEmpty" }, t("common.loading"))
          : filtered.length
            ? h("div", { className: "qbot-memSections" },
                groupChats.length ? section(fmt("mem.groupSection", String(groupChats.length)), groupChats) : null,
                dmChats.length ? section(fmt("mem.dmSection", String(dmChats.length)), dmChats) : null)
            : h("div", { className: "qbot-ovEmpty" }, t("mem.empty"))),
      h("div", { className: "qbot-memDetail" },
        !selected
          ? h("div", { className: "qbot-ovEmpty" }, t("mem.pickChat"))
          : h("div", { className: "qbot-memDetailInner" },
              h("div", { className: "qbot-memDetailHead" },
                h("span", { className: "qbot-memScopeTag" }, scopeLabel(selected)),
                h("strong", { title: selected }, chatName(selected)),
                h("span", { className: "qbot-ovHint" }, fmt("mem.entryCount", String(entries.length))),
                h("div", { className: "qbot-memDetailOps" },
                  h("button", {
                    className: "qbot-btn qbot-btnPrimary", type: "button",
                    onClick: startAdd, disabled: entryLoading || form?.mode === "add",
                  }, t("mem.addBtn")),
                  h("button", {
                    className: "qbot-btn qbot-btnDanger", type: "button",
                    onClick: () => void clearChat(), disabled: entryLoading || !entries.length,
                  }, t("mem.clearBtn")))),
              entryLoading
                ? h("div", { className: "qbot-ovEmpty" }, t("common.loading"))
                : h("div", { className: "qbot-memDetailBody" },
                    form?.mode === "add" ? editor("mem-add") : null,
                    orderedEntries.length
                      ? h("ol", { className: "qbot-memEntries" },
                          orderedEntries.map(({ entry: e, index: i }) =>
                            form?.mode === "edit" && form.index === i
                              ? h("li", { className: "qbot-memEntry is-editing", key: `${i}-${e.text}` }, editor(`mem-edit-${i}`))
                              : h("li", { className: "qbot-memEntry", key: `${i}-${e.text}` },
                                  h("span", { className: "qbot-memEntryText" }, e.text),
                                  h("div", { className: "qbot-memEntryOps" },
                                    h("button", {
                                      className: "qbot-memEntryEdit", type: "button",
                                      title: t("mem.editBtn"), "aria-label": t("mem.editBtn"),
                                      onClick: () => startEdit(i),
                                    }, "✎"),
                                    h("button", {
                                      className: "qbot-memEntryDel", type: "button",
                                      title: t("mem.removeBtn"), "aria-label": t("mem.removeBtn"),
                                      onClick: () => void removeEntry(i),
                                    }, "×")))))
                      : form?.mode === "add"
                        ? null
                        : h("div", { className: "qbot-ovEmpty" }, t("mem.noEntries")))))));
}
