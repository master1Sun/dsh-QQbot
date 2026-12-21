/**
 * 接收方 openid 选择器（可搜索下拉）：候选来自消息归档聚合（archive.chats），
 * 每项显示「名称 + openid」，点击填入；同时保留手工输入（归档无记录时可直接粘贴）。
 * - 单聊候选显示用户昵称；群聊优先显示归档/平台能力共享缓存里的真实群名 + 人数，
 *   接口未返回时回退用该群最近发言者昵称辅助辨认。
 * - 输入框内容即过滤词：按 openid / 名称 / 真实群名模糊匹配，清空后展示全部候选。
 */
import * as React from "react";
import { createPortal } from "react-dom";
import { useGroupInfos } from "./group-info.js";
import { fmt, h, t } from "./i18n/index.js";
import type { RpcCall } from "./types.js";
import { errText, val } from "./ui.js";

/** 调用方未传 rpcCall 时不拉群资料，仅展示归档原始信息。 */
const NOOP_RPC: RpcCall = async () => ({ ok: false, error: "" });

/** 归档会话聚合项（与宿主 ArchivedChat 对应）。 */
export interface ChatOption {
  scope: "group" | "c2c";
  openid: string;
  /** 单聊=用户昵称；群聊为空。 */
  name: string;
  /** 群聊=该群最近一次发言者昵称。 */
  lastSenderName: string;
  lastTs: string;
  count: number;
}

/** 拉取当前机器人的归档会话聚合（archive.chats）；appId 传空走主机器人。 */
export function useArchiveChats(rpcCall: RpcCall, appId: string) {
  const [chats, setChats] = React.useState<ChatOption[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState("");

  const reload = React.useCallback(async () => {
    setLoading(true);
    const res = await rpcCall("archive.chats", appId ? { appId } : {});
    if (res.ok) {
      const v = val(res) ?? {};
      setChats(Array.isArray(v.chats) ? (v.chats as ChatOption[]).filter((c) => c && typeof c.openid === "string") : []);
      setError("");
    } else {
      setChats([]);
      setError(errText(res.error));
    }
    setLoading(false);
  }, [rpcCall, appId]);

  React.useEffect(() => {
    void reload();
  }, [reload]);

  return { chats, loading, error, reload };
}

/** 下拉菜单最多直接渲染的候选条数（其余靠输入过滤收敛）。 */
const MAX_RENDER = 50;
/** 菜单最大高度 / 与输入框的间距，用于判断下方空间是否够放。 */
const MENU_MAX = 240;
const MENU_GAP = 4;

/**
 * openid 可搜索下拉：input + 挂到 body 的 fixed 候选菜单。
 * 菜单必须脱离表单滚动容器：卡片和 .qbot-editForm 都带 overflow，绝对定位会被裁切 / 被下一张卡片盖住。
 * 候选项 onMouseDown preventDefault 保住输入框焦点，点击后不闪断；Esc 关闭。
 */
export function OpenIdPicker(props: {
  chats: ChatOption[];
  scope: "group" | "c2c";
  value: string;
  onChange: (v: string) => void;
  readOnly?: boolean;
  loading?: boolean;
  error?: string;
  placeholder?: string;
  ariaLabel?: string;
  /** 传入后自动补齐群资料（真实群名 + 人数）；不传则保持归档原始展示。 */
  rpcCall?: RpcCall;
  appId?: string;
}) {
  const { chats, scope, value, onChange, readOnly, loading, error, placeholder, ariaLabel, rpcCall, appId } = props;
  const [open, setOpen] = React.useState(false);
  /** 聚焦编辑态：显示真实 openid 供过滤/粘贴；失焦则显示可辨认的名称。 */
  const [editing, setEditing] = React.useState(false);
  const inputRef = React.useRef<HTMLInputElement | null>(null);
  const menuRef = React.useRef<HTMLDivElement | null>(null);
  /** fixed 弹层坐标（相对视口）；下方空间不足时翻到输入框上方。 */
  const [pos, setPos] = React.useState<{ left: number; top: number; width: number; placement: "bottom" | "top" }>({
    left: 0,
    top: 0,
    width: 0,
    placement: "bottom",
  });

  const placeMenu = React.useCallback(() => {
    const input = inputRef.current;
    if (!input) return;
    const r = input.getBoundingClientRect();
    const spaceBelow = window.innerHeight - r.bottom;
    const placement =
      spaceBelow < Math.min(MENU_MAX, 180) + MENU_GAP && r.top > spaceBelow ? "top" : "bottom";
    setPos({
      left: r.left,
      top: placement === "bottom" ? r.bottom + MENU_GAP : r.top - MENU_GAP,
      width: r.width,
      placement,
    });
  }, []);

  const openMenu = React.useCallback(() => {
    placeMenu();
    setOpen(true);
  }, [placeMenu]);

  React.useEffect(() => {
    if (!open || readOnly) return;
    placeMenu();
    const onDoc = (e: any) => {
      const target = e.target as Node;
      if (inputRef.current?.contains(target) || menuRef.current?.contains(target)) return;
      setOpen(false);
    };
    document.addEventListener("pointerdown", onDoc, true);
    window.addEventListener("scroll", placeMenu, true);
    window.addEventListener("resize", placeMenu);
    return () => {
      document.removeEventListener("pointerdown", onDoc, true);
      window.removeEventListener("scroll", placeMenu, true);
      window.removeEventListener("resize", placeMenu);
    };
  }, [open, readOnly, placeMenu]);

  const pool = React.useMemo(() => chats.filter((c) => c.scope === scope), [chats, scope]);
  // 与归档弹窗、平台能力群下拉共用缓存，避免重复打群资料接口（官方限频 30 QPM）。
  const groupInfoMap = useGroupInfos(rpcCall ?? NOOP_RPC, appId ?? "", rpcCall ? pool.map((c) => c.openid) : []);

  /**
   * 已选 openid 反查成可辨认的名称用于「展示」：群聊取真实群名、单聊取昵称；
   * 拿不到就原样显示 openid。提交值始终是 openid，不受展示层影响。
   */
  const selected = pool.find((c) => c.openid === value);
  const selectedName = selected
    ? scope === "group"
      ? groupInfoMap[selected.openid]?.group_name
        ? String(groupInfoMap[selected.openid].group_name)
        : ""
      : selected.name
    : "";
  const showingName = Boolean(selectedName);
  const displayText = showingName ? selectedName : value;
  /** 编辑态显示真实 openid（过滤/粘贴），否则显示名称。 */
  const fieldValue = editing && !readOnly ? value : displayText;

  const q = value.trim().toLowerCase();
  const list = q
    ? pool.filter(
        (c) =>
          c.openid.toLowerCase().includes(q) ||
          (c.name || "").toLowerCase().includes(q) ||
          (c.lastSenderName || "").toLowerCase().includes(q) ||
          (groupInfoMap[c.openid]?.group_name || "").toLowerCase().includes(q),
      )
    : pool;
  const shown = list.slice(0, MAX_RENDER);

  /** 首行标题：群聊优先真实群名，回退「群聊 · 最近发言成员」；单聊显示用户昵称。 */
  const itemTitle = (c: ChatOption): string =>
    scope === "c2c"
      ? c.name || t("idpick.user")
      : groupInfoMap[c.openid]?.group_name
        ? String(groupInfoMap[c.openid].group_name)
        : c.lastSenderName
          ? fmt("idpick.groupRecentSpeaker", c.lastSenderName)
          : t("sched.form.scopeGroup");
  /** 群人数：只在官方接口返回正数时展示徽标。 */
  const memberNum = (c: ChatOption): number => {
    const n = groupInfoMap[c.openid]?.group_member_num;
    return typeof n === "number" && n > 0 ? n : 0;
  };
  const menuStyle: React.CSSProperties = {
    left: pos.left,
    width: pos.width,
    maxHeight: MENU_MAX,
    ...(pos.placement === "bottom" ? { top: pos.top } : { bottom: window.innerHeight - pos.top }),
  };

  return h(
    "div",
    { className: "qbot-idPicker", "data-open": open ? "true" : undefined },
    h("input", {
      ref: inputRef,
      className: `qbot-input${showingName && !editing ? "" : " qbot-mono"}`,
      value: fieldValue,
      readOnly: Boolean(readOnly),
      placeholder: placeholder ?? t("sched.form.recipientPlaceholder"),
      autoComplete: "off",
      onFocus: () => {
        if (!readOnly) setEditing(true);
        openMenu();
      },
      onBlur: () => {
        setEditing(false);
        setOpen(false);
      },
      onKeyDown: (ev: any) => {
        if (ev.key === "Escape") {
          setOpen(false);
          inputRef.current?.blur();
        }
      },
      onChange: (ev: any) => {
        openMenu();
        onChange(ev.target.value);
      },
      "aria-label": ariaLabel ?? t("sched.form.recipient"),
    }),
    open && !readOnly
      ? createPortal(
          h(
            "div",
            {
              ref: menuRef,
              className: `qbot-idPickerMenu is-${pos.placement}`,
              role: "listbox",
              "aria-label": t("idpick.title"),
              style: menuStyle,
              // 菜单整体保住输入框焦点：点候选项 / 滚动条都不触发 blur 关闭。
              onMouseDown: (ev: any) => ev.preventDefault(),
            },
            loading
            ? h("div", { className: "qbot-idPickerState" }, t("idpick.loading"))
            : error
              ? h("div", { className: "qbot-idPickerState" }, fmt("notice.archiveReadFailed", error))
              : shown.length === 0
                ? h(
                    "div",
                    { className: "qbot-idPickerState" },
                    pool.length === 0
                      ? t("idpick.empty")
                      : t("idpick.noMatch"),
                  )
                : [
                    ...shown.map((c) =>
                      h(
                        "button",
                        {
                          key: `${c.scope}:${c.openid}`,
                          type: "button",
                          role: "option",
                          "aria-selected": c.openid === value,
                          className: `qbot-idPickerItem${c.openid === value ? " is-current" : ""}`,
                          // 阻止 mousedown 默认行为保住输入框焦点，避免 blur 先于 click 关闭菜单。
                          onMouseDown: (ev: any) => ev.preventDefault(),
                          onClick: () => {
                            onChange(c.openid);
                            setEditing(false);
                            setOpen(false);
                            inputRef.current?.blur();
                          },
                        },
                        h("span", { className: "qbot-idPickerHead" },
                          h("span", { className: "qbot-idPickerName" }, itemTitle(c)),
                          scope === "group" && memberNum(c) > 0
                            ? h("span", { className: "qbot-convGroupMembers", title: fmt("archive.groupMemberNum", String(memberNum(c))) },
                                fmt("archive.groupMembersShort", String(memberNum(c))))
                            : null),
                        h(
                          "span",
                          { className: "qbot-idPickerId" },
                          fmt(scope === "group" ? "idpick.groupIdLabel" : "idpick.userIdLabel", c.openid),
                        ),
                      ),
                    ),
                    list.length > shown.length
                      ? h("div", { className: "qbot-idPickerState" }, fmt("idpick.candidates", list.length))
                      : null,
                  ],
          ),
          document.body,
        )
      : null,
  );
}
