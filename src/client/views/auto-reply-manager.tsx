/**
 * 关键词自动回复编辑器（按群）：群里有人说出设定关键词时，机器人按预设内容回复。
 *
 * 规则存在该群的覆盖配置 groupOverrides[群openid].autoReplies 里，只对该群生效；
 * 由群管理工具的「关键词回复」Tab 传入当前群的规则与保存回调，保存走 config.save 热生效。
 * 规则顺序即优先级（先配先赢）。
 *
 * 规则以「轮播卡片」展示，交互与处罚记录一致：居中的是 active 卡，两侧 3D 偏移，
 * 支持左右箭头 / 拖拽切换。点「编辑」在当前卡展开表单；「收起」只折叠、不落盘，
 * 保存统一走底部按钮。
 */
import * as React from "react";
import { fmt, h, t } from "../i18n/index.js";
import { confirmDlg } from "../ui.js";

interface AutoReplyRule {
  keyword: string;
  reply: string;
  match: "contains" | "exact";
}

export function AutoReplyManager(props: {
  rules: AutoReplyRule[];
  /** 当前群名称，仅用于说明规则作用范围。 */
  groupName?: string;
  onSave: (rules: AutoReplyRule[]) => Promise<{ ok: boolean; error?: string }>;
  onNotify: (text: string, tone?: "success" | "error") => void;
}) {
  const { rules, groupName, onSave, onNotify } = props;
  const [draft, setDraft] = React.useState<AutoReplyRule[]>(() => rules.map((r) => ({ ...r })));
  const [saving, setSaving] = React.useState(false);
  /** 当前展开编辑的规则索引；-1 表示全部以只读卡片展示。 */
  const [editingIndex, setEditingIndex] = React.useState(-1);
  /** 轮播：当前居中卡片索引 + 拖拽跟手位移。 */
  const [active, setActive] = React.useState(0);
  const [dragDx, setDragDx] = React.useState(0);
  const [dragging, setDragging] = React.useState(false);
  const dragRef = React.useRef<{ x: number; dx: number } | null>(null);
  const movedRef = React.useRef(false);

  // 外部规则变化（切群 / 保存后回读）同步到草稿并收起编辑，避免残留上一个群的内容。
  const rulesKey = JSON.stringify(rules);
  React.useEffect(() => {
    setDraft(rules.map((r) => ({ ...r })));
    setEditingIndex(-1);
    setActive(0);
  }, [rulesKey]);

  const dirty = JSON.stringify(draft) !== rulesKey;

  const update = (index: number, patch: Partial<AutoReplyRule>) =>
    setDraft((prev) => prev.map((r, i) => (i === index ? { ...r, ...patch } : r)));
  const add = () => {
    const idx = draft.length;
    setDraft((prev) => [...prev, { keyword: "", reply: "", match: "contains" }]);
    setEditingIndex(idx);
    setActive(idx);
  };
  const remove = async (index: number) => {
    const ok = await confirmDlg({ message: fmt("ar.removeConfirm", String(index + 1)), danger: true });
    if (!ok) return;
    setDraft((prev) => prev.filter((_, i) => i !== index));
    if (editingIndex === index) setEditingIndex(-1);
    else if (editingIndex > index) setEditingIndex(editingIndex - 1);
    // 轮播索引跟随删除位置收敛。
    setActive((cur) => {
      if (index < cur) return cur - 1;
      if (index === cur) return Math.max(0, Math.min(draft.length - 2, cur));
      return cur;
    });
  };

  const save = async () => {
    const clean = draft
      .map((r) => ({ keyword: r.keyword.trim(), reply: r.reply.trim(), match: r.match }))
      .filter((r) => r.keyword && r.reply);
    if (clean.length !== draft.length) {
      onNotify(t("ar.incomplete"), "error");
      return;
    }
    setSaving(true);
    try {
      const res = await onSave(clean);
      if (res.ok) {
        onNotify(fmt("ar.saved", String(clean.length)));
        setEditingIndex(-1);
      } else onNotify(String(res.error ?? t("common.operationFailed")), "error");
    } finally {
      setSaving(false);
    }
  };

  const startEdit = (i: number) => {
    setEditingIndex(i);
    setActive(i);
  };

  /** 轮播步进：>2 张环形循环（首尾相接），≤2 张线性夹紧。 */
  const step = (dir: 1 | -1) => setActive((cur) => {
    const n = draft.length;
    if (n <= 2) return Math.max(0, Math.min(n - 1, cur + dir));
    return (cur + dir + n) % n;
  });

  const validCount = draft.filter((r) => r.keyword.trim() && r.reply.trim()).length;

  /** 单张规则卡：与处罚记录同款 3D 轮播定位，居中卡可编辑。 */
  const ruleCard = (r: AutoReplyRule, i: number) => {
    const n = draft.length;
    const editing = editingIndex === i;
    // 环形偏移：last 的左边是 first，first 的右边是 last（≤2 张时不做环）。
    const rawOff = i - active;
    const off = n > 2
      ? (((rawOff % n) + n) % n > n / 2 ? ((rawOff % n) + n) % n - n : ((rawOff % n) + n) % n)
      : rawOff;
    const abs = Math.abs(off);
    const isActive = off === 0;
    const stop = (e: any) => e.stopPropagation();
    return h("article", {
      key: i,
      className: `qbot-ptModCard qbot-arStageCard${isActive ? " is-active" : ""}${editing ? " is-editing" : ""}`,
      role: "button",
      tabIndex: isActive ? 0 : -1,
      "aria-current": isActive ? "true" : undefined,
      style: {
        transform: `translateX(${off * 178 + dragDx}px) rotateY(${off * -18}deg) translateZ(${-Math.min(abs, 3) * 85}px) scale(${1 - Math.min(abs, 3) * 0.05})`,
        zIndex: String(20 - Math.min(abs, 6)),
        opacity: abs > 3 ? 0 : Math.max(0.35, 1 - Math.max(0, abs - 1) * 0.3),
        pointerEvents: abs > 3 ? "none" : "auto",
        visibility: abs > 4 ? "hidden" : "visible",
      },
      onClick: () => { if (!isActive && !movedRef.current) { setActive(i); setEditingIndex(-1); } },
      onKeyDown: (e: any) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setActive(i); }
      },
    },
      h("div", { className: "qbot-ptModCardTop" },
        h("span", { className: "qbot-ptModRecAvatar", "aria-hidden": "true" }, String(i + 1)),
        h("span", { className: "qbot-ptModRecWho" }, fmt("ar.ruleTitle", String(i + 1))),
        h("span", { className: `qbot-ptModLevel${r.match === "exact" ? " is-medium" : ""}` },
          r.match === "exact" ? t("ar.matchExact") : t("ar.matchContains")),
        h("div", { className: "qbot-arOps" },
          h("button", {
            className: "qbot-arTextBtn", type: "button", title: editing ? t("ar.doneBtn") : t("ar.editBtn"),
            onClick: (e: any) => { stop(e); if (editing) setEditingIndex(-1); else startEdit(i); },
          }, editing ? t("ar.doneBtn") : t("ar.editBtn")),
          h("button", {
            className: "qbot-arIconBtn qbot-arDel", type: "button", title: t("ar.removeBtn"),
            onClick: (e: any) => { stop(e); void remove(i); },
          }, "×"))),
      editing
        ? h("div", { className: "qbot-arFlow" },
            h("div", { className: "qbot-arStep" },
              h("span", { className: "qbot-arStepTag" }, t("ar.ifTag")),
              h("div", { className: "qbot-arStepFields" },
                h("label", { className: "qbot-arField" },
                  h("span", null, t("ar.keyword")),
                  h("input", {
                    className: "qbot-settingInput", value: r.keyword,
                    placeholder: t("ar.keywordPlaceholder"),
                    onClick: stop,
                    onChange: (e: any) => update(i, { keyword: String(e?.target?.value ?? "") }),
                  })),
                h("label", { className: "qbot-arField qbot-arFieldMatch" },
                  h("span", null, t("ar.match")),
                  h("select", {
                    className: "qbot-settingSelect", value: r.match,
                    onClick: stop,
                    onChange: (e: any) => update(i, { match: e.target.value === "exact" ? "exact" : "contains" }),
                  },
                    h("option", { value: "contains" }, t("ar.matchContains")),
                    h("option", { value: "exact" }, t("ar.matchExact")))))),
            h("span", { className: "qbot-arArrow", "aria-hidden": "true" }, "→"),
            h("div", { className: "qbot-arStep qbot-arStepThen" },
              h("span", { className: "qbot-arStepTag" }, t("ar.thenTag")),
              h("label", { className: "qbot-arField" },
                h("span", null, t("ar.reply")),
                h("textarea", {
                  className: "qbot-textarea", rows: 2, value: r.reply,
                  placeholder: t("ar.replyPlaceholder"),
                  onClick: stop,
                  onChange: (e: any) => update(i, { reply: String(e?.target?.value ?? "") }),
                }))))
        : h("div", { className: "qbot-arViewLines" },
            h("div", { className: "qbot-ptModRecReason" },
              h("span", { className: "qbot-ptModRecReasonTag" }, t("ar.ifTag")),
              h("span", null, r.keyword.trim() || "—")),
            h("div", { className: "qbot-ptModRecReason" },
              h("span", { className: "qbot-ptModRecReasonTag" }, t("ar.thenTag")),
              h("span", null, r.reply.trim() || "—"))));
  };

  return h("div", { className: "qbot-arPane" },
    h("div", { className: `qbot-arHero${validCount ? " is-on" : ""}` },
      h("div", { className: "qbot-arHeroIcon", "aria-hidden": "true" }, "✦"),
      h("div", { className: "qbot-arHeroMain" },
        h("div", { className: "qbot-arHeroTitle" },
          h("h3", null, t("ar.title")),
          h("span", { className: "qbot-arHeroStat" }, fmt("ar.count", String(validCount)))),
        h("p", { className: "qbot-ovHint" }, t("ar.hint")),
        groupName ? h("p", { className: "qbot-arScopeHint" }, fmt("ar.scopeHint", groupName)) : null)),

    draft.length
      ? h("div", {
          className: `qbot-ptModStage qbot-arStage${dragging ? " is-dragging" : ""}`,
          onPointerDown: (e: any) => {
            if (e.pointerType === "mouse" && e.button !== 0) return;
            // 表单控件内不启动拖拽，避免输入时被误判为滑动。
            if ((e.target as HTMLElement)?.closest?.("input, textarea, select, button")) return;
            dragRef.current = { x: e.clientX, dx: 0 };
            movedRef.current = false;
            setDragging(true);
          },
          onPointerMove: (e: any) => {
            const drag = dragRef.current;
            if (!drag) return;
            const dx = e.clientX - drag.x;
            drag.dx = dx;
            if (Math.abs(dx) > 4) movedRef.current = true;
            if (movedRef.current) setDragDx(dx);
          },
          onPointerUp: (e: any) => {
            const drag = dragRef.current;
            dragRef.current = null;
            setDragging(false);
            if (!drag) return;
            const dx = e.clientX - drag.x;
            setDragDx(0);
            if (Math.abs(dx) >= 60) { if (dx < 0) step(1); else step(-1); }
          },
          onPointerCancel: () => {
            dragRef.current = null; setDragging(false); setDragDx(0);
          },
          onPointerLeave: () => {
            const drag = dragRef.current;
            dragRef.current = null; setDragging(false);
            if (!drag) return;
            setDragDx(0);
            if (Math.abs(drag.dx) >= 60) { if (drag.dx < 0) step(1); else step(-1); }
          },
        },
          h("div", { className: "qbot-ptModStageTrack" }, draft.map((r, i) => ruleCard(r, i))),
          draft.length > 1
            ? h("button", {
                type: "button", className: "qbot-ptModArrow is-prev",
                "aria-label": t("pt.modScrollPrev"),
                disabled: draft.length <= 2 && active <= 0,
                onClick: () => step(-1),
              }, "‹")
            : null,
          draft.length > 1
            ? h("button", {
                type: "button", className: "qbot-ptModArrow is-next",
                "aria-label": t("pt.modScrollNext"),
                disabled: draft.length <= 2 && active >= draft.length - 1,
                onClick: () => step(1),
              }, "›")
            : null)
      : h("div", { className: "qbot-arEmpty" },
          h("span", { className: "qbot-arEmptyIcon", "aria-hidden": "true" }, "✦"),
          h("strong", null, t("ar.empty"))),

    h("div", { className: "qbot-arFooter" },
      h("button", { className: "qbot-btn", type: "button", onClick: add },
        h("span", { className: "qbot-arAddIcon", "aria-hidden": "true" }, "＋"), t("ar.add")),
      h("span", { className: "qbot-ovHint" }, fmt("ar.count", String(validCount))),
      h("button", {
        className: "qbot-btn qbot-btnPrimary", type: "button",
        onClick: () => void save(), disabled: saving || !dirty,
      }, saving ? t("common.saving") : t("common.save"))));
}
