/**
 * 设置界面样式表（原 index.tsx 内联 CSS_TEXT，整段搬移未做修改）：
 * 对齐 @xmanrui/dsh-im 的 --dsw-alias-* 设计令牌（含浅色回退）。
 */
/**
 * 样式完全对齐 @xmanrui/dsh-im 的 plugin-src/client/styles.js：
 * 同一套 --dsw-alias-* 设计令牌（含浅色回退）、同样的圆角/阴影/字号/间距/交互态。
 */
// 显式标注 string：否则生成的声明会把这个巨大的样式表当成字面量类型，.d.ts 膨胀到 250KB+
export const CSS_TEXT: string = `
/* 品牌令牌放到 :root，保证右侧面板（不在 .qbot-page 内）也能解析，
   按钮/强调色在深色与浅色下都正确。宿主若定义 --dsw-alias-* 则在各自作用域覆盖。 */


.qbot-page {
  /* 左侧栏独立面板：常规页面内边距（底部留白统一交给 .qbot-main，避免叠加） */
  width: 100%;
  padding: 16px 24px 0;
  /* 让下面 @container qbotpanel 的窄面板规则真正生效（之前缺这一行，规则从没命中过） */
  container-type: inline-size;
  container-name: qbotpanel;
  color: var(--dsw-alias-label-primary, #1f2329);
  box-sizing: border-box;
}
.qbot-page *, .qbot-page *::before, .qbot-page *::after { box-sizing: border-box; }
.qbot-sec *, .qbot-sec *::before, .qbot-sec *::after { box-sizing: border-box; }

/* ── 标题栏（dim-title）────────────────────────────────────────────────── */
/* sticky 吸顶：长页面滚动时标题栏（含连接状态）常驻视口顶部；负顶 margin 抵消
   .qbot-page 的 2px 顶部 padding，使吸附时背景无缝贴合滚动容器顶缘。 */
.qbot-title { position: sticky; top: 0; z-index: 40; display: flex; align-items: center; justify-content: space-between; gap: 16px; margin: -2px 0 8px; padding: 8px 0; border-bottom: 1px solid var(--dsw-alias-border-l1, #eef0f3); background: var(--dsw-alias-bg-layer-1, #fff); }
.qbot-brand { min-width: 0; width: max-content; max-width: 100%; display: flex; align-items: center; gap: 12px; }
.qbot-brandHeading { display: flex; align-items: baseline; gap: 8px; white-space: nowrap; }
.qbot-brandName { color: var(--dsw-alias-label-primary, #1f2329); font-size: 16px; line-height: 22px; font-weight: 600; }
.qbot-brandVersion { color: var(--dsw-alias-label-tertiary, #8f959e); font: 500 12px/16px ui-monospace, SFMono-Regular, Menlo, monospace; letter-spacing: 0; }
.qbot-updateBtn { align-self: center; min-height: 28px; padding: 0 12px; border-radius: 8px; font-size: 12px; line-height: 16px; font-weight: 600; }
.qbot-updateBtn:disabled { cursor: default; opacity: .65; }
.qbot-updateBtn.is-done { color: var(--dsw-alias-state-success-primary, #2ea121); border-color: color-mix(in srgb, var(--dsw-alias-state-success-primary, #2ea121) 45%, var(--dsw-alias-border-l2, #dfe1e5)); }
.qbot-titleActions { display: flex; align-items: center; justify-content: flex-end; gap: 8px; flex-wrap: wrap; }

/* 标题栏品牌区：QQ 机器人图标 + 文案（横向排列） */
.qbot-brandText { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.qbot-brandGlyph { flex: none; width: 24px; height: 24px; color: var(--q-business, #3370ff); }

/* 设置侧栏导航项：QQ 机器人图标 + 文案，隐藏宿主默认齿轮 */
.qbot-navGlyph { flex: none; width: 18px; height: 18px; color: inherit; }

/* ── 面板（dim-panel）──────────────────────────────────────────────────── */

/* ── 状态胶囊 / 状态标签（dim-onlineBadge / dim-stateLabel / dim-stateDot）─ */
.qbot-onlineBadge { min-height: 30px; display: inline-flex; align-items: center; gap: 8px; padding: 0 12px; border: 0; border-radius: 999px; color: var(--dsw-alias-label-secondary, #646a73); background: var(--dsw-alias-bg-module-platform, #f2f3f5); font: inherit; font-size: 12px; font-weight: 400; line-height: normal; white-space: nowrap; }
.qbot-stateLabel { display: inline-flex; align-items: center; gap: 8px; color: var(--dsw-alias-label-secondary, #646a73); font-size: 12px; line-height: normal; font-weight: 600; }
.qbot-stateDot { flex: none; width: 8px; height: 8px; border-radius: 50%; background: var(--dsw-alias-label-tertiary, #8f959e); box-shadow: none; }
.qbot-stateDot[data-tone="success"] { background: var(--dsw-alias-state-success-primary, #20a162); box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-state-success-primary, #20a162) 14%, transparent); }
.qbot-stateDot[data-tone="warning"] { background: var(--dsw-alias-state-warn-primary, var(--dsw-alias-state-warn-label, var(--dsw-alias-state-warn-label, #b26a00))); }
.qbot-stateDot[data-tone="error"] { background: var(--dsw-alias-state-error-primary, #d54941); }
/* 连接中 / 重连中：状态点变旋转环，避免与静止的已连接、已断开圆点混淆 */
.qbot-stateDot.is-busy { box-sizing: border-box; background: transparent; border: 2px solid color-mix(in srgb, var(--q-warn, #f59e0b) 28%, transparent); border-top-color: var(--q-warn, #f59e0b); box-shadow: none; animation: qbot-spin .75s linear infinite; }

/* ── 面板通用（dim-channelPage / dim-surfaceCard）─────────────────────── */
.qbot-channelPage { min-width: 0; width: 100%; max-width: none; display: flex; flex-direction: column; gap: 12px; padding: 0; color: var(--dsw-alias-label-primary, #1f2329); }
.qbot-surfaceCard { position: relative; overflow: hidden; border: 1px solid var(--dsw-alias-border-l2, #e5e6eb); border-radius: 12px; background: var(--dsw-alias-bg-layer-1, #fff); }
.qbot-surfaceBody { padding: 0; min-width: 0; display: flex; flex-direction: column; gap: 16px; }
.qbot-hint { margin: 0; color: var(--dsw-alias-label-secondary, #646a73); font-size: 12px; line-height: 1.6; overflow-wrap: anywhere; }

/* ── 通知（dim-statusNotice / info 变体）──────────────────────────────── */
.qbot-statusNotice { display: flex; align-items: flex-start; gap: 12px; padding: 12px 16px; border: 1px solid color-mix(in srgb, var(--dsw-alias-state-error-primary, #d54941) 22%, var(--dsw-alias-border-l2, #dfe1e5)); border-radius: 8px; color: var(--dsw-alias-state-error-primary, #d54941); background: color-mix(in srgb, var(--dsw-alias-state-error-primary, #d54941) 8%, var(--dsw-alias-bg-layer-1, #fff)); font-size: 13px; line-height: 1.5; }
/* 会话运行时缺失告警：主文案 + 修复指引竖排，常驻不淡出（与 8s 消失的 infoNotice 区分）。 */
.qbot-runtimeNotice { flex-direction: column; gap: 8px; }
.qbot-runtimeNotice strong { font-weight: 600; }
.qbot-runtimeNotice span { min-width: 0; font-weight: 400; overflow-wrap: anywhere; }
.qbot-runtimeNotice .qbot-btn { align-self: flex-start; }

.qbot-noticeText { flex: 1 1 auto; min-width: 0; overflow-wrap: anywhere; }
/* 提示条右侧倒计时胶囊：右对齐、等宽数字、随 8s 自动消失同步归零。 */
.qbot-noticeCount { margin-left: auto; flex: none; align-self: flex-start; font-variant-numeric: tabular-nums; font-weight: 600; font-size: 12px; line-height: 1.4; padding: 2px 8px; border-radius: 999px; white-space: nowrap; background: color-mix(in srgb, var(--q-business) 14%, var(--dsw-alias-bg-layer-1, #fff)); border: 1px solid color-mix(in srgb, var(--q-business) 28%, var(--dsw-alias-border-l2, #dfe1e5)); }
/* 更新进行中：整条提示里追加的「请勿关闭」警示行（与操作提示共用同一条 toast）。 */
.qbot-updateKeepOpen { margin-left: 8px; color: var(--dsw-alias-state-error-primary, #d54941); font-size: 13px; font-weight: 600; line-height: 1.5; }

/* 页面级提示统一走右上角浮层（见文件末尾 .qbot-toastFloat） */

/* ── 机器人卡片（dim-botCard）─────────────────────────────────────────── */
/* 奇数张时最后一张占满整行：1 张铺满、3 张 2+1、2 张并排，不留半行空白 */

/* ── 空状态（dim-emptyView）───────────────────────────────────────────── */
.qbot-emptyView { min-height: 230px; display: grid; grid-template-columns: minmax(0, 1fr); align-items: center; gap: 16px; }
.qbot-emptyCopy { min-width: 0; }
.qbot-emptyCopy h3 { margin: 8px 0; color: var(--dsw-alias-label-primary, #1f2329); font-size: 13px; line-height: 1.4; font-weight: 600; }
.qbot-emptyCopy > p { max-width: 560px; margin: 0; color: var(--dsw-alias-label-secondary, #646a73); line-height: 1.6; }
.qbot-emptyBrand { width: 40px; height: 40px; display: grid; place-items: center; justify-self: start; color: var(--dsw-alias-label-tertiary, #8f959e); }
.qbot-emptyBrand svg { width: 40px; height: 40px; }

/* ── 分段 Tab（dim-contextTabs）───────────────────────────────────────── */
.qbot-segTabs { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 4px; padding: 4px; border: 1px solid var(--dsw-alias-border-l1, #eef0f3); border-radius: 8px; background: var(--dsw-alias-bg-module-platform, #f7f8fa); }
.qbot-segTabs button { min-width: 0; min-height: 32px; padding: 4px 12px; border: 0; border-radius: 8px; color: var(--dsw-alias-label-secondary, #646a73); background: transparent; font: inherit; font-weight: 500; cursor: pointer; transition: color .15s ease, background .15s ease, box-shadow .15s ease; }
.qbot-segTabs button:hover:not([aria-selected="true"]) { color: var(--dsw-alias-label-primary, #1f2329); background: var(--dsw-alias-interactive-bg-hover, #eef0f3); }
.qbot-segTabs button[aria-selected="true"] { color: var(--q-business); background: var(--dsw-alias-bg-layer-1, #fff); box-shadow: var(--q-shadow-1); }

/* ── 扫码布局（dim-qrLayout / dim-qrFrame / dim-steps）────────────────── */
/* 设置面板实际宽度有限，扫码区改为纵向：二维码在上，说明在下（不再左右分栏）。 */
.qbot-qrLayout { display: flex; flex-direction: column; align-items: stretch; gap: 16px; }
.qbot-qrColumn { width: 100%; min-width: 0; max-width: 320px; margin: 0 auto; display: flex; flex-direction: column; align-items: center; gap: 12px; }
.qbot-qrFrame { position: relative; width: min(270px, 100%); height: auto; aspect-ratio: 1; display: grid; place-items: center; overflow: hidden; padding: 12px; border: 1px solid var(--dsw-alias-border-l2, #dfe1e5); border-radius: 12px; background: #fff; }
.qbot-countdown { width: 100%; margin: 0; color: var(--dsw-alias-label-secondary, #646a73); font-size: 12px; line-height: normal; }
.qbot-qrCopy { width: 100%; min-width: 0; display: flex; flex-direction: column; gap: 12px; overflow-wrap: anywhere; }
.qbot-qrCopy h3 { margin: 0; color: var(--dsw-alias-label-primary, #1f2329); font-size: 16px; line-height: 1.4; font-weight: 600; }
.qbot-qrCopy > p { margin: 0; color: var(--dsw-alias-label-secondary, #646a73); line-height: 1.6; }
.qbot-qrLead { margin: 0; color: var(--dsw-alias-label-secondary, #646a73); font-size: 12px; line-height: 1.6; }

/* ── 添加机器人：页面层级（页头）───────────────────────────────────────── */
.qbot-addView { gap: 16px; }
/* 返回导航吸顶（添加页 / 详情页）：滚动时返回按钮（详情页含连接状态）常驻顶部 */
.qbot-addNav { position: sticky; top: 0; z-index: 40; display: flex; align-items: center; gap: 12px; margin: -2px 0 0; padding: 8px 2px 8px; background: var(--dsw-alias-bg-layer-1, #fff); }
.qbot-addHead { display: flex; flex-direction: column; gap: 4px; }
.qbot-addHead h2 { margin: 0; color: var(--dsw-alias-label-primary, #1f2329); font-size: 16px; line-height: 1.4; font-weight: 700; }
.qbot-addHead p { max-width: 760px; margin: 0; color: var(--dsw-alias-label-secondary, #646a73); font-size: 12px; line-height: 1.6; }

/* ── 添加机器人：引导块（第二层层次）──────────────────────────────────── */
.qbot-manualPanel { gap: 16px; }
.qbot-copyHead { display: flex; flex-direction: column; gap: 4px; }
.qbot-copyHead h3 { margin: 0; color: var(--dsw-alias-label-primary, #1f2329); font-size: 16px; line-height: 1.4; font-weight: 600; }
.qbot-copyHead p { max-width: 660px; margin: 0; color: var(--dsw-alias-label-secondary, #646a73); font-size: 12px; line-height: 1.6; }
.qbot-guideBlock { min-width: 0; display: flex; flex-direction: column; gap: 12px; padding: 16px 16px; border: 1px solid var(--dsw-alias-border-l1, #eef0f3); border-radius: 8px; background: var(--dsw-alias-bg-module-platform, #f7f8fa); }
.qbot-guideTitle { color: var(--dsw-alias-label-tertiary, #8f959e); font-size: 12px; font-weight: 700; letter-spacing: .1em; }
.qbot-steps.is-rich { width: 100%; margin: 0; }
.qbot-steps.is-rich li { flex-direction: column; align-items: flex-start; gap: 2px; min-height: 0; padding: 2px 0 8px 32px; }
.qbot-steps.is-rich li:last-child { padding-bottom: 0; }
.qbot-steps.is-rich li strong { color: var(--dsw-alias-label-primary, #1f2329); font-size: 13px; font-weight: 600; line-height: 1.5; }
.qbot-steps.is-rich li > span { color: var(--dsw-alias-label-secondary, #646a73); font-size: 12px; line-height: 1.6; }

/* ── 添加机器人：补充说明（第三层层次）────────────────────────────────── */
.qbot-noteList { min-width: 0; display: flex; flex-direction: column; gap: 8px; padding: 12px 0 0; }
.qbot-noteTitle { color: var(--dsw-alias-label-tertiary, #8f959e); font-size: 12px; font-weight: 700; letter-spacing: .1em; }
.qbot-noteList ul { display: flex; flex-direction: column; gap: 8px; margin: 0; padding: 0; list-style: none; }
.qbot-noteList li { position: relative; padding-left: 12px; color: var(--dsw-alias-label-secondary, #646a73); font-size: 12px; line-height: 1.6; }
.qbot-noteList li::before { content: ""; position: absolute; left: 0; top: 9px; width: 4px; height: 4px; border-radius: 50%; background: var(--dsw-alias-border-l2, #c9cdd4); }

/* ── 扫码：二维码占位 + 操作区 ─────────────────────────────────────────── */
/* 二维码框底色恒为白（扫码必须白底），所以框内文字**不能用主题令牌**：
   深色主题下 label-primary 是近白，压在白底上等于没写。这里用「白底墨色」令牌。 */
.qbot-qrPlaceholder { position: relative; z-index: 1; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; text-align: center; color: var(--q-ink-onlight-2); }
.qbot-qrPlaceholderIcon { display: grid; place-items: center; width: 54px; height: 54px; border-radius: 12px; color: var(--q-business); background: color-mix(in srgb, var(--q-business) 10%, transparent); }
.qbot-qrPlaceholderIcon svg { width: 28px; height: 28px; }
.qbot-qrPlaceholder strong { color: var(--q-ink-onlight-1); font-size: 13px; font-weight: 600; }
.qbot-qrPlaceholderHint { color: var(--q-ink-onlight-3); font-size: 12px; line-height: 1.6; }
.qbot-qrActions { display: flex; align-items: center; justify-content: center; flex-wrap: wrap; gap: 12px; }
.qbot-qrError { margin: 12px 0 0; color: var(--dsw-alias-state-error-primary, #d54941); font-size: 12px; line-height: 1.5; overflow-wrap: anywhere; }
.qbot-steps { margin: 20px 0 0; padding: 0; list-style: none; counter-reset: qbot-step; }
.qbot-steps li { position: relative; min-height: 28px; display: flex; align-items: center; padding: 4px 0 4px 32px; color: var(--dsw-alias-label-secondary, #646a73); line-height: 1.5; counter-increment: qbot-step; }
.qbot-steps li::before { content: counter(qbot-step); position: absolute; left: 0; top: 4px; width: 25px; height: 25px; display: grid; place-items: center; border-radius: 8px; color: var(--q-business); background: color-mix(in srgb, var(--q-business) 16%, var(--dsw-alias-bg-layer-1, #fff)); font-size: 12px; font-weight: 600; }

/* ── 凭据表单（dim-credentialPanel / dim-credentialField）─────────────── */
.qbot-credentialForm { min-width: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px 12px; }
.qbot-credentialActions { grid-column: 1 / -1; }
.qbot-field { min-width: 0; display: grid; gap: 8px; color: var(--dsw-alias-label-secondary, #646a73); font-size: 12px; line-height: normal; font-weight: 600; }
.qbot-fieldLabel { display: block; min-width: 0; overflow-wrap: anywhere; }
.qbot-input { width: 100%; min-width: 0; height: 32px; padding: 0 12px; border: 1px solid var(--dsw-alias-border-l2, #dfe1e5); border-radius: 8px; outline: none; color: var(--dsw-alias-label-primary, #1f2329); background: var(--dsw-alias-bg-layer-1, #fff); font: 13px ui-monospace, SFMono-Regular, Menlo, monospace; transition: border-color .16s ease, box-shadow .16s ease; }
.qbot-input:focus { border-color: var(--q-business); box-shadow: 0 0 0 3px color-mix(in srgb, var(--q-business) 10%, transparent); }
.qbot-input::placeholder { color: var(--dsw-alias-label-tertiary, #8f959e); font-family: inherit; }
select.qbot-input { cursor: pointer; font-family: inherit; }

/* ── 配置网格 ─────────────────────────────────────────────────────────── */

/* ── 卡片层级：标题块 / 分组标签 ──────────────────────────────────────── */

/* ── 工作区路径字段 ───────────────────────────────────────────────────── */

/* ── 高级选项折叠区（模仿 dsh-im dim-collapsibleAccount）──────────────── */

/* ── 目录选择弹窗 ─────────────────────────────────────────────────────── */
.qbot-modalOverlay { position: fixed; inset: 0; z-index: 9999; display: grid; place-items: center; padding: 24px; background: color-mix(in srgb, var(--q-fg-1, #0f1115) 42%, transparent); backdrop-filter: blur(2px); animation: qbotFadeIn 0.16s ease-out; }
/* 自定义确认框：z-index 高于 modalOverlay，盖在任意打开的弹窗之上 */
.qbot-confirmOverlay { position: fixed; inset: 0; z-index: 10010; display: grid; place-items: center; padding: 24px; background: color-mix(in srgb, var(--q-fg-1, #0f1115) 42%, transparent); backdrop-filter: blur(2px); animation: qbotFadeIn 0.16s ease-out; }
.qbot-confirmBox { width: min(420px, 92vw); display: flex; flex-direction: column; gap: 16px; padding: 20px 20px; border: 1px solid var(--dsw-alias-border-l2, #e5e6eb); border-radius: 12px; background: var(--dsw-alias-bg-layer-1, #fff); box-shadow: var(--q-shadow-3); animation: qbotPopIn 0.16s ease-out; }
.qbot-confirmMsg { color: var(--dsw-alias-label-primary, #1f2329); font-size: 13px; line-height: 1.6; overflow-wrap: anywhere; white-space: pre-wrap; }
.qbot-confirmFoot { display: flex; justify-content: flex-end; gap: 12px; }
.qbot-modal { width: min(560px, 100%); height: min(72vh, 640px); display: flex; flex-direction: column; border: 1px solid var(--dsw-alias-border-l2, #e5e6eb); border-radius: 12px; background: var(--dsw-alias-bg-layer-1, #fff); box-shadow: var(--q-shadow-3); overflow: hidden; animation: qbotPopIn 0.18s ease-out; }
@keyframes qbotFadeIn { from { opacity: 0; } to { opacity: 1; } }
@keyframes qbotPopIn { from { opacity: 0; transform: scale(0.97) translateY(6px); } to { opacity: 1; transform: none; } }
.qbot-modalHead { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; padding: 20px 20px 16px; }
.qbot-modalHead strong { color: var(--dsw-alias-label-primary, #1f2329); font-size: 16px; line-height: 1.4; font-weight: 600; }
.qbot-modalHead p { margin: 2px 0 0; color: var(--dsw-alias-label-secondary, #646a73); font-size: 12px; }
.qbot-modalClose { flex: none; width: 28px; height: 28px; border: 0; border-radius: 8px; color: var(--dsw-alias-label-tertiary, #8f959e); background: transparent; font-size: 16px; line-height: 1; cursor: pointer; }
.qbot-modalClose:hover { color: var(--dsw-alias-label-primary, #1f2329); background: var(--dsw-alias-interactive-bg-hover, #eef0f3); }
.qbot-modalPath { margin: 0 20px; padding: 8px 12px; border: 1px solid var(--dsw-alias-border-l1, #eef0f3); border-radius: 8px; color: var(--dsw-alias-label-primary, #1f2329); background: var(--dsw-alias-bg-module-platform, #f7f8fa); font-size: 12px; overflow-wrap: anywhere; }
/* 列表容器：右栏内嵌时外层已有一层容器线，这里不再套边框/圆角（每屏容器 ≤2 层）。 */
.qbot-modalList { flex: 1 1 auto; min-width: 0; min-height: 0; margin: 12px var(--qbot-gutter, 20px) 0; border: 0; border-radius: 0; overflow: hidden; display: flex; flex-direction: column; }
/* 无外壳管理器根（右侧面板 / 设置页弹窗共用）：宽度完全由父容器决定，禁止撑破父级 */
/* 无外壳管理器根（右侧面板 / 设置页弹窗共用）：宽度完全由父容器决定，禁止撑破父级。
   --qbot-gutter 是唯一的水平留白来源：列表容器外边距、编辑表单内边距、底部操作区共用，
   因此表单卡片与列表容器的外边缘始终对齐，面板宽窄变化时同步收敛，不会出现两套间距。 */
.qbot-schedRoot { --qbot-gutter: clamp(12px, 3.2%, 20px); min-width: 0; width: 100%; max-width: 100%; }
/* 吸顶：tabs/notice 固定在面板头部，仅内层内容区滚动 */
.qbot-modalListScroll { flex: 1 1 auto; min-height: 0; overflow-y: auto; overscroll-behavior: contain; display: flex; flex-direction: column; gap: 2px; padding: 0 8px 8px; }
.qbot-dirRow { display: flex; align-items: center; gap: 12px; min-height: 38px; padding: 0 12px; border: 0; border-radius: 8px; color: var(--dsw-alias-label-primary, #1f2329); background: transparent; font: inherit; font-size: 13px; text-align: left; cursor: pointer; transition: background .12s ease; }
.qbot-dirRow.is-selected { background: var(--dsw-alias-bg-active, rgba(22, 119, 255, .14)); font-weight: 600; }
.qbot-dirRow:hover { background: var(--dsw-alias-interactive-bg-hover, #eef0f3); }
.qbot-dirRow svg { flex: none; width: 16px; height: 16px; color: var(--q-business); }
.qbot-modalState { display: flex; align-items: center; justify-content: center; gap: 12px; min-height: 96px; color: var(--dsw-alias-label-secondary, #646a73); font-size: 13px; }
.qbot-modalError { color: var(--dsw-alias-state-error-primary, #d54941); }
.qbot-modalFoot { min-width: 0; flex: none; display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; padding: 12px clamp(12px, 3.2%, 20px) 16px; font-variant-numeric: tabular-nums; }
/* 弹窗底部内联错误：常驻可见，不随弹窗内容滚动而移出视口 */
.qbot-footError { margin: 0; color: var(--dsw-alias-state-error-primary, #d54941); font-size: 12px; line-height: 1.6; overflow-wrap: anywhere; }
/* 宽弹窗：定时消息 / 消息归档 列表内容较长，放宽上限 */
.qbot-modalWide { width: min(760px, 100%); }
/* ── 概览第一行右侧操作区（定时消息 / 消息归档 入口） ── */
/* 右侧面板「定时消息」工具栏：机器人作用域 + 刷新（自适应面板宽度、可换行） */
.qbot-schedToolbar { flex: none; position: sticky; top: 0; z-index: 2; min-width: 0; display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; padding: 12px clamp(8px, 3%, 16px); border-bottom: 1px solid var(--dsw-alias-border-l1, #eef0f3); background: var(--dsw-alias-bg-module-platform, #f7f8fa); }
.qbot-fieldInline { min-width: 0; flex: 1 1 auto; display: inline-flex; align-items: center; gap: 8px; }
.qbot-fieldInlineLabel { flex: none; font-size: 12px; font-weight: 600; color: var(--dsw-alias-label-secondary, #646a73); }
.qbot-schedToolbar .qbot-settingSelect { flex: 1 1 auto; min-width: 0; max-width: 240px; }
.qbot-schedRefresh { flex: none; }
/* 面板级错误提示：走错误态令牌，深浅色均正确 */
.qbot-schedPanelError { margin: 12px clamp(8px, 3%, 16px); padding: 8px 12px; border: 1px solid color-mix(in srgb, var(--dsw-alias-state-error-primary, #d54941) 34%, transparent); border-radius: 8px; background: color-mix(in srgb, var(--dsw-alias-state-error-primary, #d54941) 8%, transparent); color: var(--dsw-alias-state-error-primary, #d54941); font-size: 12px; line-height: 1.5; overflow-wrap: anywhere; }
.qbot-schedAdd { margin-left: auto; padding: 4px 12px; font-size: 12px; }

/* 消息归档双栏：左会话列表（个人/群聊）/ 右消息内容（卡片式） */
.qbot-modalAlert { flex: none; margin: 12px 20px 0; padding: 8px 12px; border-radius: 8px; background: var(--dsw-alias-state-error-bg, #fee9e7); color: var(--dsw-alias-state-error-primary, #d54941); font-size: 12px; font-weight: 600; }
.qbot-modalWide { width: min(880px, 100%); height: min(80vh, 760px); }
/* 定时编辑态底部动作条：与表单区隔一层，按钮靠右、提示靠左 */
.qbot-schedEditFoot { border-top: 1px solid var(--dsw-alias-border-l1, #eef0f3); background: color-mix(in srgb, var(--dsw-alias-bg-module-platform, #f7f8fa) 55%, var(--dsw-alias-bg-layer-1, #fff)); }
.qbot-schedEditFoot .qbot-viewActions { margin-left: auto; }
.qbot-archSplit { flex: 1 1 auto; min-height: 140px; margin: 12px 20px 0; border: 1px solid var(--dsw-alias-border-l1, #eef0f3); border-radius: 8px; overflow: hidden; display: flex; }
.qbot-archSplit.is-refreshing { opacity: 0.6; pointer-events: none; }
/* 左栏：会话列表 */
.qbot-archSide { width: 252px; flex: none; overflow-y: auto; padding: 8px; border-right: 1px solid var(--dsw-alias-border-l1, #eef0f3); background: var(--dsw-alias-bg-module-platform, #f7f8fa); }
.qbot-archSideEmpty { padding: 16px 8px; color: var(--dsw-alias-label-secondary, #646a73); font-size: 12px; line-height: 1.6; }
.qbot-archChats { display: flex; flex-direction: column; gap: 12px; }
.qbot-convSection { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.qbot-convSectionTitle { padding: 4px 8px 2px; font-size: 12px; font-weight: 700; letter-spacing: .08em; color: var(--dsw-alias-label-tertiary, #8f959e); text-transform: uppercase; }
/* 左栏会话 → 月份 两级折叠树 */
.qbot-convGroup { border-radius: 8px; }
.qbot-convGroup.is-open { background: var(--dsw-alias-bg-module-platform, #f7f8fa); }
.qbot-convGroupHeadRow { display: flex; align-items: stretch; gap: 2px; }
.qbot-convGroupHead { flex: 1; min-width: 0; display: flex; align-items: center; gap: 8px; padding: 8px 8px; border: 0; border-radius: 8px; background: transparent; color: inherit; font: inherit; text-align: left; cursor: pointer; }
.qbot-convGroupHead:hover { background: var(--dsw-alias-interactive-bg-hover, #eef0f3); }
.qbot-convGroupName { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 13px; font-weight: 600; color: var(--dsw-alias-label-primary, #1f2329); }
.qbot-convGroupCount { flex: none; min-width: 20px; padding: 0 8px; height: 18px; display: inline-flex; align-items: center; justify-content: center; border-radius: 999px; background: var(--dsw-alias-bg-layer-1, #fff); border: 1px solid var(--dsw-alias-border-l2, #e5e6eb); color: var(--dsw-alias-label-secondary, #646a73); font-size: 12px; font-weight: 700; font-variant-numeric: tabular-nums; }
.qbot-convGroupMembers { flex: none; padding: 0 8px; height: 16px; display: inline-flex; align-items: center; border-radius: 999px; background: color-mix(in srgb, var(--q-business, #3370ff) 12%, transparent); color: var(--q-business, #3370ff); font-size: 12px; font-weight: 600; white-space: nowrap; }
.qbot-chevron { flex: none; color: var(--dsw-alias-label-tertiary, #8f959e); transition: transform .15s ease; }
.qbot-convGroup.is-open .qbot-chevron { transform: rotate(90deg); }
.qbot-convMonths { display: flex; flex-direction: column; gap: 2px; padding: 2px 0 8px; }
.qbot-convMonth { display: flex; align-items: center; gap: 8px; width: 100%; padding: 8px 8px 8px 24px; border: 0; border-radius: 8px; background: transparent; color: inherit; font: inherit; text-align: left; cursor: pointer; }
.qbot-convMonth:hover { background: var(--dsw-alias-interactive-bg-hover, #eef0f3); }
.qbot-convMonth.is-active { background: var(--dsw-alias-bg-active, rgba(22, 119, 255, .14)); }
.qbot-convMonthMeta { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.qbot-convMonthName { font-size: 12px; font-weight: 600; color: var(--dsw-alias-label-primary, #1f2329); }
.qbot-convMonth.is-active .qbot-convMonthName { color: var(--q-business); }
.qbot-convMonthSub { min-width: 0; font-size: 12px; color: var(--dsw-alias-label-tertiary, #8f959e); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.qbot-convMonthCount { flex: none; font-size: 12px; color: var(--dsw-alias-label-tertiary, #8f959e); font-variant-numeric: tabular-nums; }
.qbot-convMonthEmpty { padding: 4px 8px 4px 24px; font-size: 12px; color: var(--dsw-alias-label-tertiary, #8f959e); }
.qbot-convMonthsToggle { display: flex; align-items: center; justify-content: space-between; gap: 8px; width: 100%; padding: 6px 8px 6px 24px; border: 0; border-radius: 8px; background: transparent; color: var(--dsw-alias-label-secondary, #646a73); font: inherit; font-size: 11px; text-align: left; cursor: pointer; }
.qbot-convMonthsToggle:hover { background: var(--dsw-alias-interactive-bg-hover, #eef0f3); color: var(--q-business); }
.qbot-convMonthsChevron { flex: none; color: var(--dsw-alias-label-tertiary, #8f959e); transition: transform .15s ease; }
.qbot-convMonthsChevron.is-up { transform: rotate(180deg); }
.qbot-avatarXs { width: 18px; height: 18px; flex: none; }
/* 右栏：消息内容（标题栏固定，仅消息列表滚动，滚动条不越过标题） */
.qbot-archMain { flex: 1; min-width: 0; display: flex; flex-direction: column; overflow: hidden; }
.qbot-archChatHead { flex: none; display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 12px 16px; border-bottom: 1px solid var(--dsw-alias-border-l1, #eef0f3); background: var(--dsw-alias-bg-layer-1, #fff); }
.qbot-archChatTitleWrap { min-width: 0; display: flex; flex-direction: column; gap: 4px; }
.qbot-archChatTitle { display: inline-flex; align-items: center; gap: 8px; min-width: 0; font-size: 13px; font-weight: 600; color: var(--dsw-alias-label-primary, #1f2329); }
.qbot-archChatTitle > span:last-child { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.qbot-archGroupMeta { min-width: 0; display: flex; flex-wrap: wrap; align-items: center; gap: 4px 8px; padding-left: 32px; font-size: 12px; font-weight: 400; color: var(--dsw-alias-label-secondary, #646a73); }
.qbot-archGroupMeta > span { min-width: 0; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; padding: 2px 8px; border-radius: 999px; background: var(--dsw-alias-bg-module-platform, #f7f8fa); }
.qbot-archChatActions { flex: none; display: inline-flex; align-items: center; gap: 4px; }
.qbot-archChatDel:disabled { opacity: 0.5; cursor: default; }
.qbot-archChatDel { flex: none; width: 28px; height: 28px; display: inline-flex; align-items: center; justify-content: center; border: 0; border-radius: 8px; background: transparent; color: var(--dsw-alias-label-secondary, #646a73); cursor: pointer; }
.qbot-archChatDel:hover { background: var(--dsw-alias-state-error-bg, #fee9e7); color: var(--dsw-alias-state-error-primary, #d54941); }
/* 右栏筛选栏（仿聊天记录搜索）：关键词 / 群成员（仅群聊） / 日期，客户端过滤已加载记录 */
.qbot-archSearchBar { flex: none; display: flex; align-items: center; gap: 8px; flex-wrap: wrap; padding: 8px 16px; border-bottom: 1px solid var(--dsw-alias-border-l1, #eef0f3); background: var(--dsw-alias-bg-layer-1, #fff); }
.qbot-archSearchBox { flex: 1 1 170px; min-width: 0; display: flex; align-items: center; gap: 8px; height: 32px; padding: 0 8px; border: 1px solid var(--dsw-alias-border-l2, #e5e6eb); border-radius: 8px; background: var(--dsw-alias-bg-module-platform, #f7f8fa); transition: border-color .15s ease, background .15s ease; }
.qbot-archSearchBox:focus-within { border-color: var(--q-business); background: var(--dsw-alias-bg-layer-1, #fff); box-shadow: 0 0 0 2px color-mix(in srgb, var(--q-business) 22%, transparent); }
.qbot-archSearchIcon { flex: none; color: var(--dsw-alias-label-tertiary, #8f959e); }
.qbot-archSearchInput { flex: 1 1 auto; min-width: 0; height: 100%; border: 0; outline: none; background: transparent; font: inherit; font-size: 12px; color: var(--dsw-alias-label-primary, #1f2329); }
.qbot-archSearchInput::placeholder { color: var(--dsw-alias-label-tertiary, #8f959e); }
.qbot-archSearchX { flex: none; width: 18px; height: 18px; display: inline-flex; align-items: center; justify-content: center; border: 0; border-radius: 50%; background: transparent; color: var(--dsw-alias-label-tertiary, #8f959e); font-size: 16px; line-height: 1; cursor: pointer; }
.qbot-archSearchX:hover { background: var(--dsw-alias-interactive-bg-hover, #eef0f3); color: var(--dsw-alias-label-primary, #1f2329); }

/* ── 群成员下拉（自定义弹层，替代原生 select）：只高亮选中项与悬停项 ── */
.qbot-archMemberWrap { flex: none; position: relative; }
.qbot-archMemberBtn { max-width: 168px; height: 32px; padding: 0 8px; display: inline-flex; align-items: center; justify-content: space-between; gap: 8px; border: 1px solid var(--dsw-alias-border-l2, #e5e6eb); border-radius: 8px; background: var(--dsw-alias-bg-layer-1, #fff); font: inherit; font-size: 12px; color: var(--dsw-alias-label-primary, #1f2329); cursor: pointer; transition: border-color .15s ease; }
.qbot-archMemberBtn:hover { border-color: var(--dsw-alias-border-l3, #d8dadf); }
.qbot-archMemberBtn.is-on { border-color: color-mix(in srgb, var(--q-business) 45%, transparent); color: var(--q-business); font-weight: 600; }
.qbot-archMemberBtnText { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.qbot-archMemberCaret { flex: none; opacity: 0.65; }
.qbot-archMemberPanel { position: absolute; top: calc(100% + 6px); left: 0; z-index: 60; min-width: 200px; max-width: 280px; max-height: 248px; overflow-y: auto; overflow-x: hidden; padding: 8px; border: 1px solid var(--dsw-alias-border-l2, #e5e6eb); border-radius: 12px; background: var(--dsw-alias-bg-layer-1, #fff); box-shadow: var(--q-shadow-2); }
.qbot-archMemberItem { display: flex; width: 100%; align-items: center; border: 0; border-radius: 8px; background: transparent; padding: 8px 12px; font: inherit; font-size: 12px; line-height: 1.4; text-align: left; color: var(--dsw-alias-label-primary, #1f2329); cursor: pointer; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
/* 悬停高亮：淡灰 */
.qbot-archMemberItem:hover { background: var(--dsw-alias-interactive-bg-hover, #eef0f3); }
/* 选中高亮：淡品牌底 + 品牌色字（不是大色块） */
.qbot-archMemberItem.is-on { background: color-mix(in srgb, var(--q-business) 10%, transparent); color: var(--q-business); font-weight: 600; }
.qbot-archMemberItem.is-on:hover { background: color-mix(in srgb, var(--q-business) 16%, transparent); }

/* ── 日期范围选择器：触发按钮 + 弹出日历（有消息的日子打点标记） ── */
.qbot-archDateWrap { flex: none; position: relative; }
.qbot-archDateBtn { height: 32px; min-width: 136px; padding: 0 12px; display: inline-flex; align-items: center; justify-content: space-between; gap: 8px; border: 1px solid var(--dsw-alias-border-l2, #e5e6eb); border-radius: 8px; background: var(--dsw-alias-bg-layer-1, #fff); font: inherit; font-size: 12px; color: var(--dsw-alias-label-primary, #1f2329); cursor: pointer; transition: border-color .15s ease; }
.qbot-archDateBtn:hover { border-color: var(--dsw-alias-border-l3, #d8dadf); }
.qbot-archDateBtn.is-on { border-color: color-mix(in srgb, var(--q-business) 45%, transparent); color: var(--q-business); font-weight: 600; }
.qbot-archDateBtnText { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.qbot-archDatePanel { position: absolute; top: calc(100% + 6px); right: 0; z-index: 60; width: 254px; padding: 12px 12px 8px; border: 1px solid var(--dsw-alias-border-l2, #e5e6eb); border-radius: 12px; background: var(--dsw-alias-bg-layer-1, #fff); box-shadow: var(--q-shadow-2); }
.qbot-archDateHead { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; }
.qbot-archDateTitle { flex: 1; min-width: 0; text-align: center; font-size: 13px; font-weight: 600; color: var(--dsw-alias-label-primary, #1f2329); white-space: nowrap; }
.qbot-archDateNav { flex: none; width: 24px; height: 24px; display: inline-flex; align-items: center; justify-content: center; border: 0; border-radius: 8px; background: transparent; color: var(--dsw-alias-label-secondary, #646a73); font-size: 13px; line-height: 1; cursor: pointer; }
.qbot-archDateNav:hover { background: var(--dsw-alias-interactive-bg-hover, #eef0f3); color: var(--dsw-alias-label-primary, #1f2329); }
.qbot-archDateGrid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 2px; }
.qbot-archDateWd { text-align: center; padding: 2px 0 4px; font-size: 12px; color: var(--dsw-alias-label-tertiary, #8f959e); }
.qbot-archDateCell { position: relative; height: 28px; display: inline-flex; align-items: center; justify-content: center; border: 0; border-radius: 8px; background: transparent; font: inherit; font-size: 12px; line-height: 1; color: var(--dsw-alias-label-primary, #1f2329); cursor: pointer; font-variant-numeric: tabular-nums; transition: background .12s ease; }
.qbot-archDateCell:hover { background: var(--dsw-alias-interactive-bg-hover, #eef0f3); }
.qbot-archDateCell.is-out { color: var(--dsw-alias-label-quaternary, #b8bcc2); cursor: default; pointer-events: none; }
/* 打点：当天有消息 */
.qbot-archDateCell::after { content: ""; position: absolute; bottom: 3px; left: 50%; transform: translateX(-50%); width: 4px; height: 4px; border-radius: 50%; background: transparent; }
.qbot-archDateCell.is-marked::after { background: color-mix(in srgb, var(--q-business) 72%, transparent); }
/* 范围中间日 / 起止端点 */
.qbot-archDateCell.is-inrange { background: color-mix(in srgb, var(--q-business) 12%, transparent); border-radius: 0; }
.qbot-archDateCell.is-edge, .qbot-archDateCell.is-edge:hover { background: var(--q-business); color: #fff; font-weight: 600; }
.qbot-archDateCell.is-edge.is-marked::after { background: color-mix(in srgb, var(--q-bg-1, #fff) 85%, transparent); }
.qbot-archDateFoot { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-top: 8px; padding-top: 8px; border-top: 1px solid var(--dsw-alias-border-l1, #eef0f3); }
.qbot-archDateClear { flex: none; border: 0; background: transparent; padding: 2px 8px; border-radius: 8px; color: var(--dsw-alias-label-secondary, #646a73); font: inherit; font-size: 12px; cursor: pointer; }
.qbot-archDateClear:hover { background: var(--dsw-alias-interactive-bg-hover, #eef0f3); color: var(--dsw-alias-label-primary, #1f2329); }
.qbot-archDateHint { min-width: 0; font-size: 12px; color: var(--dsw-alias-label-tertiary, #8f959e); text-align: right; }
/* 一键清除：固定尺寸的 × 图标按钮，常驻占位（隐藏用 visibility），避免出现/消失引起布局抖动 */
.qbot-archState { flex: 1 1 auto; min-height: 0; display: flex; align-items: center; justify-content: center; padding: 12px 16px; text-align: center; }
.qbot-msgList { flex: 1 1 auto; min-height: 0; padding: 12px 16px 16px; display: flex; flex-direction: column; gap: 16px; overflow-y: auto; overflow-x: hidden; }
/* 消息卡片：聊天式左右对话——用户消息靠左、机器人靠右（头像在外侧），内容收进气泡 */
.qbot-msgCard { display: flex; gap: 12px; align-items: flex-start; min-width: 0; }
.qbot-msgCard.is-bot { flex-direction: row-reverse; }
.qbot-msgAvatar { flex: none; }
/* 真实头像（消息事件学习的 avatar URL），与占位图标同尺寸。 */
.qbot-avatarImg { width: 28px; height: 28px; border-radius: 50%; object-fit: cover; display: block; background: var(--dsw-alias-bg-module-platform, #f7f8fa); }
/* 左栏会话头 / 月份节点的真实头像尺寸，与占位图标对齐。 */
.qbot-avatarImg.qbot-convAvatarImg { width: 34px; height: 34px; }
.qbot-avatarImg.qbot-convMonthAvatarImg { width: 18px; height: 18px; }
/* 气泡：不占满全宽（max-width 86%），按内容收缩；用户灰底、机器人淡品牌底 */
.qbot-msgBody { min-width: 0; flex: 0 1 auto; max-width: min(86%, 760px); display: flex; flex-direction: column; gap: 4px; padding: 8px 12px 12px; border-radius: 12px 12px 12px 8px; border: 1px solid var(--dsw-alias-border-l1, #eef0f3); background: var(--dsw-alias-bg-module-platform, #f7f8fa); }
.qbot-msgCard.is-bot .qbot-msgBody { border-radius: 12px 12px 8px 12px; border-color: color-mix(in srgb, var(--q-business) 16%, transparent); background: color-mix(in srgb, var(--q-business) 8%, var(--dsw-alias-bg-layer-1, #fff)); }
.qbot-msgHead { display: flex; align-items: baseline; gap: 8px; }
.qbot-msgCard.is-bot .qbot-msgHead { justify-content: flex-end; }
.qbot-msgName { font-size: 13px; font-weight: 600; color: var(--dsw-alias-label-primary, #1f2329); }
.qbot-msgTime { font-size: 12px; color: var(--dsw-alias-label-tertiary, #8f959e); font-variant-numeric: tabular-nums; }
/* 引用块：嵌在气泡内，改用浮起的白底 + 左侧竖线 */
.qbot-msgQuote { margin: 2px 0; padding: 8px 12px; border-left: 3px solid var(--dsw-alias-border-l2, #d0d3d9); border-radius: 0 8px 8px 0; background: var(--dsw-alias-bg-layer-1, #fff); }
.qbot-msgQuoteName { font-size: 12px; font-weight: 600; color: var(--dsw-alias-label-secondary, #646a73); margin-bottom: 2px; }
.qbot-msgQuoteText { font-size: 12px; color: var(--dsw-alias-label-secondary, #646a73); overflow-wrap: anywhere; }
.qbot-msgText { font-size: 13px; line-height: 1.6; color: var(--dsw-alias-label-primary, #1f2329); overflow-wrap: anywhere; word-break: break-word; white-space: pre-wrap; }
.qbot-msgFace { display: inline-block; font-size: 12px; line-height: 1.5; padding: 2px 8px; margin: 0 2px; border-radius: 999px; background: var(--dsw-alias-fill-secondary, rgba(31,35,41,.06)); color: var(--dsw-alias-label-secondary, #646a73); vertical-align: baseline; }
.qbot-msgNote { font-size: 12px; color: var(--dsw-alias-label-tertiary, #8f959e); }
/* 已撤回标记：消息头的小徽章 + 原文未保留时的占位文案 */
.qbot-msgRecalled { display: inline-block; font-size: 12px; line-height: 1.5; padding: 0 8px; border-radius: 999px; background: var(--dsw-alias-fill-secondary, rgba(31,35,41,.06)); color: var(--dsw-alias-label-tertiary, #8f959e); font-weight: 500; }
.qbot-msgRecalledHint { color: var(--dsw-alias-label-tertiary, #8f959e); font-style: italic; }
/* 归档媒体：图片缩略图 / 视频 / 文件条目 */
.qbot-archMediaList { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 4px; }
.qbot-archMedia { display: flex; flex-direction: column; gap: 4px; max-width: 100%; min-width: 0; }
.qbot-archMediaBtn { display: flex; flex-direction: column; align-items: flex-start; gap: 4px; padding: 8px; border: 1px solid var(--dsw-alias-border-l1, #eef0f3); border-radius: 8px; background: var(--dsw-alias-bg-layer-1, #fff); cursor: pointer; max-width: 240px; min-width: 0; transition: border-color .15s ease, background .15s ease; }
.qbot-archMediaBtn:hover { border-color: color-mix(in srgb, var(--q-business) 40%, transparent); }
.qbot-archMediaBtn.is-expanded { border-color: var(--q-business); }
.qbot-archMediaImg { display: block; width: 100%; max-width: 228px; height: auto; max-height: 320px; object-fit: contain; border-radius: 8px; background: var(--dsw-alias-bg-module-platform, #f7f8fa); }
.qbot-archMediaPlaceholder { display: flex; align-items: center; justify-content: center; width: 180px; height: 110px; font-size: 12px; color: var(--dsw-alias-label-tertiary, #8f959e); border-radius: 8px; background: var(--dsw-alias-bg-module-platform, #f7f8fa); text-align: center; padding: 8px; }
.qbot-archMediaName { font-size: 12px; color: var(--dsw-alias-label-secondary, #646a73); max-width: 228px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.qbot-archMediaSize { font-size: 12px; color: var(--dsw-alias-label-tertiary, #8f959e); }
.qbot-archMediaIcon { font-size: 16px; line-height: 1; color: var(--q-business); }
.qbot-archMediaBtn.is-file, .qbot-archMediaBtn.is-video { flex-direction: row; align-items: center; gap: 8px; padding: 8px 12px; }
.qbot-archMediaErr { font-size: 12px; color: var(--dsw-alias-label-tertiary, #8f959e); }
.qbot-archMediaVideo { display: block; max-width: 100%; max-height: 360px; border-radius: 8px; background: var(--dsw-alias-bg-module-platform, #f7f8fa); }
.qbot-msgCard.is-bot .qbot-msgName { color: var(--q-business); }
/* 右栏按月分组分隔线 */
.qbot-monthGroup { display: flex; flex-direction: column; gap: 16px; }
.qbot-monthDivider { display: flex; align-items: center; gap: 8px; margin: 2px 0 0; padding: 0 2px; }
.qbot-monthDividerLabel { font-size: 12px; font-weight: 700; color: var(--dsw-alias-label-secondary, #646a73); }
.qbot-monthDivider::before, .qbot-monthDivider::after { content: ""; height: 1px; background: var(--dsw-alias-border-l1, #eef0f3); }
.qbot-monthDivider::before { flex: none; width: 14px; }
.qbot-monthDivider::after { flex: 1; }
.qbot-monthDividerCount { font-size: 12px; color: var(--dsw-alias-label-tertiary, #8f959e); font-variant-numeric: tabular-nums; }
/* 右栏底部分页条（显示进度 + 加载更多 / 显示全部） */
.qbot-archFoot { flex: none; display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: nowrap; padding: 4px 16px; border-top: 1px solid var(--dsw-alias-border-l1, #eef0f3); background: var(--dsw-alias-bg-layer-1, #fff); }
.qbot-archFootInfo { flex: none; font-size: 12px; color: var(--dsw-alias-label-tertiary, #8f959e); font-variant-numeric: tabular-nums; }
.qbot-archFootMore { flex: none; display: flex; align-items: center; justify-content: flex-end; gap: 8px; margin-left: auto; color: var(--dsw-alias-border-l1, #eef0f3); }
.qbot-archFootLink { flex: none; padding: 2px 4px; border: 0; border-radius: 8px; background: transparent; font-size: 12px; line-height: 1.4; color: var(--dsw-alias-label-tertiary, #8f959e); cursor: pointer; white-space: nowrap; }
.qbot-archFootLink:hover:not(:disabled) { color: var(--dsw-alias-state-error-primary, #d54941); }
.qbot-archFootLink:disabled { opacity: .55; cursor: default; }
.qbot-archFootSep { flex: none; color: var(--dsw-alias-border-l1, #eef0f3); }
/* Markdown：代码块换行，避免横向滚动条 */
.qbot-md pre { white-space: pre-wrap; word-break: break-word; max-width: 100%; }
/* 头像（无真实头像图，用图标占位）：浅色底 + 品牌色图标，与控制台浅色风格一致 */
.qbot-avatar { flex: none; display: inline-flex; align-items: center; justify-content: center; width: 40px; height: 40px; border-radius: 50%; color: var(--q-business, #3370ff); }
.qbot-avatar svg { width: 22px; height: 22px; }
.qbot-avatarSm { width: 22px; height: 22px; }
.qbot-avatarSm svg { width: 13px; height: 13px; }
.qbot-modalStateInline { min-height: 60px; padding: 0; }
/* 分组（群聊 / 单聊）：标题即折叠开关，可收起以减少滚动长度。
   同时作为「任务卡」的宽度容器：卡片实际可用宽度随面板拖拽变化，
   由下方 @container schedgroup 决定正文与操作列是并排还是上下堆叠。 */
.qbot-schedGroup { container-type: inline-size; container-name: schedgroup; min-width: 0; display: flex; flex-direction: column; gap: 8px; padding: 8px clamp(8px, 2.5%, 12px) 4px; }
.qbot-schedGroupTitle {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  box-sizing: border-box;
  margin: 4px 0 2px;
  padding: 4px 8px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  font: inherit;
  font-size: 12px;
  font-weight: 600;
  text-align: left;
  color: var(--dsw-alias-label-secondary, #646a73);
  cursor: pointer;
  transition: background .14s ease;
}
.qbot-schedGroupTitle:hover { background: var(--dsw-alias-interactive-bg-hover, #eef0f3); }
.qbot-schedGroupTitle:focus-visible { outline: 2px solid color-mix(in srgb, var(--q-business) 55%, transparent); outline-offset: 1px; }
.qbot-schedGroupTitle[data-scope="group"] { color: var(--q-business); }
.qbot-schedGroupTitle::after { content: ""; flex: 1; height: 1px; background: var(--dsw-alias-border-l1, #eef0f3); }
/* 折叠指示箭头：展开朝下，收起朝右（纯 CSS 旋转，随主题色 currentColor） */
.qbot-schedCaret { flex: none; width: 7px; height: 7px; border-right: 1.6px solid currentColor; border-bottom: 1.6px solid currentColor; transform: rotate(45deg); transition: transform .18s ease; transform-origin: 50% 50%; }
.qbot-schedGroup.is-collapsed .qbot-schedCaret { transform: rotate(-45deg); }
.qbot-schedCount { flex: none; min-width: 20px; text-align: center; padding: 0 8px; border-radius: 999px; background: var(--dsw-alias-interactive-bg-hover, #eef0f3); color: var(--dsw-alias-label-secondary, #646a73); font-size: 12px; font-weight: 600; font-variant-numeric: tabular-nums; }
.qbot-schedGroupTitle[data-scope="group"] .qbot-schedCount { color: var(--q-business); background: color-mix(in srgb, var(--q-business) 12%, transparent); }
.qbot-schedGroup.is-collapsed .qbot-schedGroupTitle { opacity: .82; }
/* 定时消息行：清单行（无卡片、无边框、无彩条），行与行之间一条 1px 线。 */
.qbot-schedRow { min-width: 0; position: relative; display: flex; align-items: flex-start; gap: 12px; padding: 12px 0; border: 0; border-bottom: 1px solid var(--dsw-alias-border-l1, #eef0f3); background: transparent; }
.qbot-schedRow:last-child { border-bottom: 0; }
.qbot-schedMain { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: 8px; }
.qbot-schedTop { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.qbot-schedContent { color: var(--dsw-alias-label-primary, #1f2329); font-size: 13px; font-weight: 500; line-height: 1.5; overflow-wrap: anywhere; white-space: pre-wrap; }
.qbot-schedMeta { min-width: 0; max-width: 100%; display: flex; align-items: center; gap: 8px 12px; flex-wrap: wrap; color: var(--dsw-alias-label-tertiary, #8f959e); font-size: 12px; }
/* 元信息里的每一项都必须可收缩：flex item 默认 min-width:auto，遇到无空格长串
   （典型是 python 报错里的绝对路径）会把整行撑破、溢出卡片外。 */
.qbot-schedMeta > * { min-width: 0; max-width: 100%; overflow-wrap: anywhere; word-break: break-word; }
/* 运行失败原因：独占整行、必须换行（报错常含无空格长路径），默认限高 + 内部滚动，
   点击展开 / 收起查看完整报错；滚动条本身即「还有更多内容」的提示。 */
.qbot-schedError {
  flex: 1 1 100%;
  min-width: 0;
  max-width: 100%;
  box-sizing: border-box;
  margin-top: 2px;
  padding: 4px 8px;
  border: 1px solid color-mix(in srgb, var(--dsw-alias-state-error-primary, #d54941) 22%, transparent);
  border-radius: 8px;
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary, #d54941) 7%, transparent);
  color: var(--dsw-alias-state-error-primary, #d54941);
  overflow-wrap: anywhere;
  word-break: break-word;
  max-height: 7.5em;
  overflow-y: auto;
  overscroll-behavior: contain;
  cursor: pointer;
  transition: background .15s ease;
}
.qbot-schedError:hover { background: color-mix(in srgb, var(--dsw-alias-state-error-primary, #d54941) 12%, transparent); }
.qbot-schedError.is-expanded { max-height: none; overflow-y: visible; }
.qbot-schedError:focus-visible { outline: 2px solid color-mix(in srgb, var(--dsw-alias-state-error-primary, #d54941) 55%, transparent); outline-offset: 2px; }
.qbot-schedRemove { flex: none; }
/* 行内操作列：查看 / 测试 / 编辑 / 启用禁用 / 删除 右对齐紧凑排布；
   删除前用细分隔条与常规操作隔开，弱化视觉权重。 */
.qbot-schedOps { display: inline-flex; flex-direction: row; flex-wrap: wrap; align-items: center; justify-content: flex-end; gap: 8px; flex: none; align-self: flex-start; margin-left: auto; }
.qbot-schedOps .qbot-btn { min-height: 28px; padding: 4px 12px; font-size: 12px; line-height: 1; border-radius: 8px; }
.qbot-schedView { color: var(--q-business, #3370ff); border-color: color-mix(in srgb, var(--q-business, #3370ff) 42%, transparent); }
.qbot-schedView:hover:not(:disabled) { background: color-mix(in srgb, var(--q-business, #3370ff) 10%, transparent); }
.qbot-schedDivider { width: 1px; height: 16px; margin: 0 2px; background: var(--dsw-alias-border-l2, #dfe1e5); align-self: center; }
.qbot-schedTest { border-color: color-mix(in srgb, var(--q-business) 42%, transparent); color: var(--q-business); }
.qbot-schedTest:hover:not(:disabled) { background: color-mix(in srgb, var(--q-business) 10%, transparent); }
.qbot-schedTest:disabled { opacity: .6; cursor: default; }
/* 表单/列表错误内联提示（操作结果走右上角浮层） */
.qbot-schedNotice { min-width: 0; max-width: calc(100% - 16px); margin: 8px; padding: 8px 12px; border-radius: 8px; font-size: 12px; line-height: 1.5; border: 1px solid color-mix(in srgb, var(--q-business) 34%, transparent); background: color-mix(in srgb, var(--q-business) 8%, transparent); color: var(--q-business); flex: none; overflow-wrap: anywhere; word-break: break-word; white-space: pre-wrap; max-height: 32vh; overflow-y: auto; overscroll-behavior: contain; }
.qbot-schedNotice.is-error { border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary, #d54941) 34%, transparent); background: color-mix(in srgb, var(--dsw-alias-state-error-primary, #d54941) 8%, transparent); color: var(--dsw-alias-state-error-primary, #d54941); }
/* 列表行：清单行（无卡片外观、无左侧彩条、无悬浮边框、无失败底色） */
.qbot-schedEdit { padding: 4px 12px; font-size: 12px; }
.qbot-schedRemove { padding: 4px 12px; font-size: 12px; }
/* 禁用态：内容降透明，一眼看出「不会再执行」；不再用虚线边框 */
.qbot-schedRow.is-disabled .qbot-schedMain { opacity: .55; }
/* 失败只在文字色上表达，整行不染色 */
.qbot-schedRow.is-failed .qbot-schedError { color: var(--dsw-alias-state-error-primary, #d54941); font-weight: 600; }
.qbot-chipOff { color: var(--dsw-alias-state-warn-primary, var(--dsw-alias-state-warn-label, var(--dsw-alias-state-warn-label, #b26a00))); }
.qbot-schedToggle { padding: 4px 12px; font-size: 12px; }
.qbot-schedToggle.is-off { border-color: color-mix(in srgb, var(--q-business) 32%, transparent); color: var(--q-business); }
/* AI 脚本生成状态条（编辑表单内） */
.qbot-schedGen { padding: 8px 12px; border-radius: 8px; font-size: 12px; line-height: 1.5; overflow-wrap: anywhere; }
.qbot-schedGen.is-pending { border: 1px solid color-mix(in srgb, var(--dsw-alias-state-warn-primary, var(--dsw-alias-state-warn-label, var(--dsw-alias-state-warn-label, #b26a00))) 34%, transparent); background: color-mix(in srgb, var(--dsw-alias-state-warn-primary, var(--dsw-alias-state-warn-label, var(--dsw-alias-state-warn-label, #b26a00))) 8%, transparent); color: var(--dsw-alias-state-warn-primary, var(--dsw-alias-state-warn-label, var(--dsw-alias-state-warn-label, #b26a00))); }
.qbot-schedGen.is-done { border: 1px solid color-mix(in srgb, var(--q-business) 28%, transparent); background: color-mix(in srgb, var(--q-business) 8%, transparent); color: var(--q-business); }
.qbot-schedGen.is-error { border: 1px solid color-mix(in srgb, var(--dsw-alias-state-error-primary, #d54941) 34%, transparent); background: color-mix(in srgb, var(--dsw-alias-state-error-primary, #d54941) 8%, transparent); color: var(--dsw-alias-state-error-primary, #d54941); }
.qbot-chipInfo { color: var(--q-business); }
.qbot-chipError { color: var(--dsw-alias-state-error-primary, #d54941); }
.qbot-schedContent.qbot-mono, .qbot-schedCmd .qbot-textarea { font-family: var(--dsw-alias-font-mono, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace); }
/* ── 定时编辑表单：三步向导卡片（发送给谁 / 什么时候 / 做什么） ──
   宽度自适应面板：字段一律单列堆叠、控件宽度 100%、容器 min-width:0，
   窄面板不挤压文字、不产生横向滚动条；宽面板自动铺满，间距由 clamp 收敛。 */
.qbot-schedForm { gap: 16px; counter-reset: qbot-schedStep; min-width: 0; padding-bottom: 2px; }
.qbot-schedSection {
  min-width: 0; width: 100%; max-width: 100%; box-sizing: border-box;
  border: 1px solid var(--dsw-alias-border-l2, #e5e6eb);
  border-radius: 12px;
  background: var(--dsw-alias-bg-layer-1, #fff);
  box-shadow: var(--q-shadow-1);
  transition: border-color .16s ease, box-shadow .16s ease;
}
.qbot-schedSection:focus-within { border-color: color-mix(in srgb, var(--q-business) 42%, var(--dsw-alias-border-l2, #e5e6eb)); box-shadow: var(--q-shadow-2); }
.qbot-schedSectionHead {
  display: flex; align-items: center; gap: 12px; flex-wrap: wrap;
  padding: 12px clamp(12px, 3%, 16px);
  border-bottom: 1px solid var(--dsw-alias-border-l1, #eef0f3);
  border-radius: 12px 12px 0 0;
  background: linear-gradient(100deg, color-mix(in srgb, var(--q-business) 9%, var(--dsw-alias-bg-layer-1, #fff)), var(--dsw-alias-bg-layer-1, #fff) 78%);
}
/* 步骤序号：实心品牌圆牌，由 CSS 计数器生成，与文案解耦，随语言切换保持 1/2/3 顺序 */
.qbot-schedSectionHead::before {
  counter-increment: qbot-schedStep;
  content: counter(qbot-schedStep);
  flex: none;
  width: 24px;
  height: 24px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  background: linear-gradient(135deg, var(--q-business), color-mix(in srgb, var(--q-business) 78%, var(--q-business, #3370ff)));
  color: #fff;
  font-size: 13px;
  font-weight: 700;
  line-height: 1;
  font-variant-numeric: tabular-nums;
  box-shadow: var(--q-shadow-2);
}
.qbot-schedSectionTitle { flex: 1 1 auto; min-width: 0; font-size: 13px; font-weight: 600; color: var(--dsw-alias-label-primary, #1f2329); }
.qbot-schedSectionDesc { flex: 1 1 100%; min-width: 0; margin-left: 32px; font-size: 12px; line-height: 1.5; color: var(--dsw-alias-label-tertiary, #8f959e); overflow-wrap: anywhere; }
.qbot-schedSectionBody { min-width: 0; display: flex; flex-direction: column; gap: 16px; padding: 16px clamp(12px, 3%, 16px) 16px; }
/* 字段行 / 编辑栅格：一律单列竖向堆叠（步骤式配置），子项允许收缩 */
.qbot-schedFieldRow, .qbot-editGrid { min-width: 0; display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; align-items: start; }
.qbot-schedFieldCol { min-width: 0; display: flex; flex-direction: column; gap: 16px; }
/* 触发条件分段按钮：等宽弹性铺满，绝不横向溢出（窄面板由省略号收敛） */
.qbot-schedSeg { min-width: 0; max-width: 100%; width: 100%; box-sizing: border-box; display: flex; flex-wrap: nowrap; gap: 4px; padding: 4px; border: 1px solid var(--dsw-alias-border-l1, #eef0f3); border-radius: 8px; background: var(--dsw-alias-bg-module-platform, #f7f8fa); }
.qbot-segBtn { flex: 1 1 0; min-width: 0; padding: 4px 8px; border: 1px solid transparent; border-radius: 8px; background: transparent; color: var(--dsw-alias-label-secondary, #646a73); font: inherit; font-size: 12px; line-height: 1.4; text-align: center; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; cursor: pointer; transition: background .15s ease, color .15s ease; }
.qbot-segBtn:hover { background: var(--dsw-alias-interactive-bg-hover, #eef0f3); }
.qbot-segBtn.is-on { background: var(--dsw-alias-bg-layer-1, #fff); border-color: var(--dsw-alias-border-l2, #e5e6eb); color: var(--q-business); font-weight: 600; box-shadow: var(--q-shadow-1); }
/* 勾选框行：原生 checkbox + 状态文字，整行可点 */
.qbot-checkRow { min-width: 0; align-self: flex-start; display: inline-flex; align-items: center; gap: 8px; padding: 8px 12px; border: 1px solid var(--dsw-alias-border-l2, #e5e6eb); border-radius: 8px; background: var(--dsw-alias-bg-layer-1, #fff); cursor: pointer; transition: border-color .16s ease, background .16s ease; }
.qbot-checkRow:hover { border-color: color-mix(in srgb, var(--q-business) 45%, var(--dsw-alias-border-l2, #e5e6eb)); }
.qbot-checkRow:has(.qbot-checkbox:checked) { border-color: color-mix(in srgb, var(--q-business) 42%, transparent); background: color-mix(in srgb, var(--q-business) 6%, var(--dsw-alias-bg-layer-1, #fff)); }
.qbot-checkbox { appearance: none; flex: none; width: 17px; height: 17px; margin: 0; border: 1.5px solid var(--dsw-alias-border-l2, #c9cdd4); border-radius: 8px; background: var(--dsw-alias-bg-layer-1, #fff); cursor: pointer; position: relative; transition: background .15s ease, border-color .15s ease; }
.qbot-checkbox:hover { border-color: var(--q-business); }
.qbot-checkbox:checked { background: var(--q-business); border-color: var(--q-business); }
.qbot-checkbox:checked::after { content: ""; position: absolute; left: 5px; top: 2px; width: 4px; height: 8px; border: solid #fff; border-width: 0 2px 2px 0; transform: rotate(45deg); }
.qbot-checkbox:focus-visible { outline: 2px solid color-mix(in srgb, var(--q-business) 45%, transparent); outline-offset: 2px; }
.qbot-checkText { min-width: 0; font-size: 13px; line-height: 1.4; color: var(--dsw-alias-label-secondary, #646a73); }
.qbot-checkRow:has(.qbot-checkbox:checked) .qbot-checkText { color: var(--q-business); font-weight: 600; }
/* 星期过滤：七等分网格，随面板宽度自适应，不再固定像素导致溢出 */
.qbot-weekdayPicker { min-width: 0; display: flex; flex-direction: column; gap: 8px; }
.qbot-weekdayRow { min-width: 0; display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 4px; }
.qbot-weekdayBtn { min-width: 0; height: 32px; padding: 0; border: 1px solid var(--dsw-alias-border-l2, #e5e6eb); border-radius: 8px; background: var(--dsw-alias-bg-layer-1, #fff); color: var(--dsw-alias-label-secondary, #646a73); font: inherit; font-size: 13px; cursor: pointer; transition: background .12s ease, color .12s ease, border-color .12s ease; }
.qbot-weekdayBtn:hover { border-color: color-mix(in srgb, var(--q-business) 45%, transparent); }
.qbot-weekdayBtn.is-on { background: var(--q-business); border-color: var(--q-business); color: #fff; font-weight: 600; box-shadow: var(--q-shadow-1); }
.qbot-weekdayQuick { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.qbot-weekdayHint { font-size: 12px; color: var(--dsw-alias-label-tertiary, #8f959e); }
/* 通用小按钮（快捷值 / 模板） */
.qbot-miniBtn { flex: none; padding: 4px 12px; border: 1px solid var(--dsw-alias-border-l2, #e5e6eb); border-radius: 999px; background: var(--dsw-alias-bg-layer-1, #fff); color: var(--dsw-alias-label-secondary, #646a73); font-size: 12px; cursor: pointer; transition: background .12s ease, color .12s ease, border-color .12s ease; }
.qbot-miniBtn:hover { background: var(--dsw-alias-interactive-bg-hover, #eef0f3); }
.qbot-miniBtn.is-on { border-color: color-mix(in srgb, var(--q-business) 40%, transparent); color: var(--q-business); background: color-mix(in srgb, var(--q-business) 10%, transparent); font-weight: 600; }
/* 快捷值行 */
.qbot-schedPresets { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.qbot-schedPresetLabel { font-size: 12px; color: var(--dsw-alias-label-tertiary, #8f959e); }
/* 数字输入 + 单位：单位紧随其后，输入框吃满剩余宽度，
   右边缘与同列的下拉 / 文本域对齐（全表单控件宽度一致） */
.qbot-schedNumber { min-width: 0; display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.qbot-schedNumber .qbot-input { flex: 1 1 auto; width: 100%; min-width: 0; max-width: none; }
.qbot-schedUnit { font-size: 12px; color: var(--dsw-alias-label-tertiary, #8f959e); }
/* cron 预览 */
.qbot-schedPreview { min-width: 0; padding: 8px 12px; border: 1px solid color-mix(in srgb, var(--q-business) 30%, transparent); border-left: 3px solid var(--q-business); border-radius: 8px; background: color-mix(in srgb, var(--q-business) 8%, transparent); color: var(--dsw-alias-label-primary, #1f2329); font-size: 12px; line-height: 1.5; overflow-wrap: anywhere; }
.qbot-schedPreview.is-warn { border-color: var(--dsw-alias-state-warn-primary, var(--dsw-alias-state-warn-label, var(--dsw-alias-state-warn-label, #b26a00))); border-left-color: var(--dsw-alias-state-warn-primary, var(--dsw-alias-state-warn-label, var(--dsw-alias-state-warn-label, #b26a00))); background: color-mix(in srgb, var(--dsw-alias-state-warn-primary, var(--dsw-alias-state-warn-label, var(--dsw-alias-state-warn-label, #b26a00))) 10%, transparent); }
/* cron 输入语法提示：菜单挂 body 用 fixed 定位，避免被卡片 / 滚动表单裁切 */
.qbot-cronPicker { position: relative; min-width: 0; width: 100%; }
.qbot-cronMenu { position: fixed; z-index: 10020; box-sizing: border-box; max-height: 320px; overflow-y: auto; padding: 8px; border: 1px solid var(--dsw-alias-border-l2, #e5e6eb); border-radius: 10px; background: var(--dsw-alias-bg-layer-1, #fff); box-shadow: var(--q-shadow-2); }
.qbot-cronMenuHead { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; padding: 2px 4px 8px; }
.qbot-cronMenuTitle { font-size: 12px; font-weight: 600; color: var(--dsw-alias-label-primary, #1f2329); }
.qbot-cronMenuHint { font-size: 11px; color: var(--dsw-alias-label-tertiary, #8f959e); }
.qbot-cronFields { display: flex; flex-wrap: wrap; gap: 4px; padding-bottom: 8px; }
.qbot-cronField { padding: 3px 7px; border: 1px solid var(--dsw-alias-border-l1, #eef0f3); border-radius: 6px; background: var(--dsw-alias-bg-module-platform, #f7f8fa); color: var(--dsw-alias-label-secondary, #646a73); font-size: 11px; line-height: 1.4; font-variant-numeric: tabular-nums; }
.qbot-cronSyntax { display: flex; flex-wrap: wrap; gap: 4px; margin-bottom: 6px; padding-bottom: 8px; border-bottom: 1px solid var(--dsw-alias-border-l1, #eef0f3); }
.qbot-cronSyntaxItem { display: inline-flex; align-items: center; gap: 4px; padding: 3px 7px; border-radius: 6px; background: color-mix(in srgb, var(--q-business, #3370ff) 8%, transparent); color: var(--dsw-alias-label-secondary, #646a73); font-size: 11px; line-height: 1.4; }
.qbot-cronSyntaxCode { font: 600 11px/1.4 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: var(--q-business, #3370ff); }
.qbot-cronGroupTitle { padding: 4px 4px 6px; font-size: 12px; font-weight: 600; color: var(--dsw-alias-label-primary, #1f2329); }
.qbot-cronOption { width: 100%; box-sizing: border-box; display: flex; align-items: center; gap: 10px; padding: 7px 8px; border: 0; border-radius: 8px; background: transparent; font: inherit; text-align: left; cursor: pointer; }
.qbot-cronOption:hover { background: var(--dsw-alias-interactive-bg-hover, #eef0f3); }
.qbot-cronOption.is-current { background: color-mix(in srgb, var(--q-business, #3370ff) 10%, transparent); }
.qbot-cronExpr { flex: none; min-width: 94px; font: 600 12px/1.4 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: var(--q-business, #3370ff); }
.qbot-cronDesc { min-width: 0; font-size: 12px; line-height: 1.4; color: var(--dsw-alias-label-secondary, #646a73); overflow-wrap: anywhere; }
.qbot-cronEmpty { padding: 12px 8px; font-size: 12px; line-height: 1.5; color: var(--dsw-alias-label-tertiary, #8f959e); text-align: center; }
/* 时区：下拉 + 自定义输入 */
.qbot-schedTz { display: flex; flex-direction: column; gap: 8px; }
.qbot-schedTz .qbot-settingSelect { max-width: 100%; }
/* 表单内控件宽度统一：输入框 / 文本域 / 下拉 / 接收对象选择器一律铺满当前列，
   右边缘互相对齐，宽度随面板变化保持一致。
   写在具体控件规则之后，用于覆盖 .qbot-settingSelect 的全局 260px 上限等问题。 */
.qbot-schedForm .qbot-input,
.qbot-schedForm .qbot-textarea,
.qbot-schedForm .qbot-settingSelect,
.qbot-schedForm .qbot-idPicker,
.qbot-schedForm .qbot-idPicker .qbot-input,
.qbot-schedForm .qbot-cronPicker,
.qbot-schedForm .qbot-cronPicker .qbot-input { width: 100%; min-width: 0; max-width: 100%; box-sizing: border-box; }
/* 命令编辑区 */
.qbot-schedCmd { display: flex; flex-direction: column; gap: 8px; }
.qbot-schedCmd .qbot-textarea { resize: vertical; }
/* ── 定时消息编辑表单：标签 + 控件 + 提示 竖向三行式（步骤内单列堆叠） ── */
.qbot-editForm { min-width: 0; width: 100%; max-width: 100%; box-sizing: border-box; display: flex; flex-direction: column; gap: 16px; padding: 16px 16px 20px; }
/* 定时消息编辑视图：编辑表单放在无边的 modalBody 里，与带边框的列表容器区分。
   overflow-x: hidden 是「不出现横向滚动条」的兜底（overflow-y:auto 会把另一轴隐式变为 auto）。 */
.qbot-modalBody { flex: 1 1 auto; min-width: 0; min-height: 140px; margin: 12px 0 0; overflow: hidden; display: flex; flex-direction: column; }
.qbot-modalBody .qbot-editForm { flex: 1 1 auto; min-width: 0; min-height: 0; overflow-y: auto; overflow-x: hidden; padding: 16px var(--qbot-gutter, 20px) 20px; overscroll-behavior: contain; }
/* 群覆盖弹窗：editForm 直接作为 modalList（overflow:hidden）的子元素，内容超高时自身成为滚动层，
   否则超出部分被裁掉无法查看/编辑（弹窗高度固定 72vh，字段多时必然溢出）。 */
.qbot-modalList > .qbot-editForm { flex: 1 1 auto; min-width: 0; min-height: 0; overflow-y: auto; overflow-x: hidden; overscroll-behavior: contain; }
/* 注：.qbot-editGrid 已在上方「定时编辑表单」块中与 .qbot-schedFieldRow 统一为单列，此处不再重复定义。 */
.qbot-editRow { min-width: 0; display: flex; flex-direction: column; gap: 4px; }
.qbot-editRow > * { min-width: 0; max-width: 100%; }
.qbot-editLabel { min-width: 0; font-size: 13px; font-weight: 600; line-height: 1.5; color: var(--dsw-alias-label-primary, #1f2329); overflow-wrap: anywhere; }
.qbot-editHint { min-width: 0; font-size: 12px; line-height: 1.5; color: var(--dsw-alias-label-tertiary, #8f959e); overflow-wrap: anywhere; }
.qbot-editActions { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; margin-top: 2px; }
/* ── 归档时间轴：左竖线 + 节点圆点；用户蓝气泡靠左、机器人灰气泡靠右 ── */
/* Markdown 可视化：块级元素排版（转义后的受控 HTML，非用户可写标签） */
/* 用户：蓝色高亮气泡（左） */
/* 机器人：中性灰气泡（右） */

/* ── 开关行（dim-contextSwitchRow / dim-contextSwitch）────────────────── */
.qbot-switch { appearance: none; flex: none; width: 34px; height: 20px; margin: 0; border: 1px solid var(--dsw-alias-border-l2, #dfe1e5); border-radius: 999px; background: var(--dsw-alias-interactive-bg-hover, #eef0f3); cursor: pointer; transition: background .16s ease, border-color .16s ease; }
.qbot-switch::before { content: ""; display: block; width: 14px; height: 14px; margin: 4px; border-radius: 50%; background: var(--dsw-alias-label-secondary, #646a73); transition: transform .16s ease, background .16s ease; }
.qbot-switch:checked { border-color: var(--q-business); background: var(--q-business); }
.qbot-switch:checked::before { transform: translateX(12px); background: #fff; }

/* ── 按钮（dim-viewActions / dim-cardActions / dim-updateButton）──────── */
.qbot-viewActions { display: flex; align-items: center; flex-wrap: wrap; gap: 12px; }
.qbot-btn { min-height: 32px; display: inline-flex; align-items: center; justify-content: center; padding: 0 12px; border: 1px solid var(--dsw-alias-border-l2, #dfe1e5); border-radius: 8px; color: var(--dsw-alias-label-primary, #1f2329); background: var(--dsw-alias-bg-layer-1, #fff); font: inherit; font-size: 13px; font-weight: 600; line-height: normal; white-space: nowrap; cursor: pointer; transition: border-color .15s ease, background .15s ease, color .15s ease; }
.qbot-btn:hover:not(:disabled) { border-color: var(--q-line-3); background: var(--dsw-alias-interactive-bg-hover, #f7f8fa); }
.qbot-btn:focus-visible { outline: 2px solid color-mix(in srgb, var(--q-business) 62%, white); outline-offset: 2px; }
.qbot-btn:disabled { opacity: .55; cursor: default; }
.qbot-btnPrimary, .qbot-btnPrimary:hover:not(:disabled) { border-color: var(--q-business); color: #fff; background: var(--q-business); }
.qbot-btnPrimary:hover:not(:disabled) { border-color: var(--q-business); background: var(--q-business); }
.qbot-btnDanger { color: var(--dsw-alias-state-error-primary, #d54941); }
.qbot-btnDanger:hover:not(:disabled) { border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary, #d54941) 40%, var(--dsw-alias-border-l2, #dfe1e5)); background: color-mix(in srgb, var(--dsw-alias-state-error-primary, #d54941) 7%, var(--dsw-alias-bg-layer-1, #fff)); }

/* ── KV 网格（dim-updateVersions）─────────────────────────────────────── */
.qbot-mono { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; }

/* ── 双卡并排 / 加载 ──────────────────────────────────────────────────── */
.qbot-spinner { width: 24px; height: 24px; border: 3px solid var(--dsw-alias-border-l2, #e6e8eb); border-top-color: var(--q-business); border-radius: 50%; animation: qbot-spin .8s linear infinite; }
@keyframes qbot-spin { to { transform: rotate(360deg); } }

/* ── 扫码倒计时（dim-countdown / dim-progress）────────────────────────── */
.qbot-qrFrame img { position: relative; z-index: 1; width: 100%; height: 100%; display: block; image-rendering: pixelated; }
.qbot-countdown { width: 100%; margin: 0; color: var(--dsw-alias-label-secondary, #646a73); font-size: 12px; line-height: normal; }
.qbot-countdownTop { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 8px; }
.qbot-countdownTop strong { color: var(--dsw-alias-label-primary, #1f2329); font-variant-numeric: tabular-nums; }
.qbot-progress { height: 4px; overflow: hidden; margin: 0; border-radius: 999px; background: var(--dsw-alias-bg-module-platform, #eef0f3); }
.qbot-progress span { display: block; width: var(--qbot-progress, 100%); height: 100%; border-radius: 999px; background: var(--q-business); transition: width 1s linear; }


/* 行内标签降级为纯文字（无边框/底色/圆角）：状态只用「点 + 文字」表达 */
.qbot-chip { flex: none; max-width: 100%; overflow: hidden; text-overflow: ellipsis; padding: 0; border: 0; background: transparent; color: var(--dsw-alias-label-tertiary, #8f959e); font-size: 12px; font-weight: 400; line-height: 18px; white-space: nowrap; }
.qbot-chip.is-active { color: var(--dsw-alias-label-primary); }

/* ── 设置行列表（第二层层次）─────────────────────────────────────────── */
.qbot-settingList { display: flex; flex-direction: column; gap: 0; }
/* 设置行 = 清单行：没有边框、没有灰底、没有阴影；行与行之间一条 1px 线。
   之前的"每行一张卡"是界面显得花花绿绿的根因（一屏 8 个边框）。 */
.qbot-settingRow { display: grid; grid-template-columns: minmax(0, 1fr) 200px; align-items: center; column-gap: 16px; row-gap: 8px; padding: 12px 0; border-bottom: 1px solid var(--dsw-alias-border-l1, #eef0f3); }
.qbot-settingRow:last-child { border-bottom: 0; }
.qbot-settingCopy { min-width: 0; display: flex; flex-direction: column; gap: 4px; }
.qbot-settingTitle { color: var(--dsw-alias-label-primary, #1f2329); font-size: 13px; font-weight: 600; line-height: normal; }
.qbot-settingDesc { min-width: 0; color: var(--dsw-alias-label-secondary, #646a73); font-size: 12px; line-height: 1.6; }
.qbot-settingControl { flex: none; width: 200px; min-width: 0; display: flex; align-items: center; justify-content: flex-start; }
.qbot-settingSelect { width: 100%; min-width: 0; max-width: 260px; height: 32px; padding: 0 8px; border: 1px solid var(--dsw-alias-border-l2, #dfe1e5); border-radius: 8px; outline: none; color: var(--dsw-alias-label-primary, #1f2329); background: var(--dsw-alias-bg-layer-1, #fff); font: inherit; font-size: 13px; cursor: pointer; transition: border-color .16s ease, box-shadow .16s ease; }
.qbot-settingSelect:focus { border-color: var(--q-business); box-shadow: 0 0 0 3px color-mix(in srgb, var(--q-business) 10%, transparent); }
/* ── 平台能力（设置页管理 Tab：分享链接 / 菜单 / 面板 / 卡片 / 审批 / 群管理） ──
   布局已改为左侧分组导航（见下方 .qbot-ptLayout / .qbot-ptNav*），与频道管理同款。 */
/* 选群入口卡：淡品牌色底 + 左侧步骤标签。 */
.qbot-ptPickCard { min-width: 0; display: flex; flex-direction: column; gap: 8px; margin-bottom: 16px; padding: 12px; border: 1px solid color-mix(in srgb, var(--q-business) 25%, transparent); border-radius: 12px; background: color-mix(in srgb, var(--q-business) 4%, var(--dsw-alias-bg-layer-1, #fff)); }
.qbot-ptStepTag { align-self: flex-start; padding: 2px 8px; border-radius: 8px; background: color-mix(in srgb, var(--q-business) 12%, transparent); color: var(--q-business); font-size: 12px; font-weight: 600; }
/* 子标签导航：横向可换行，选中态品牌色下划线。 */
.qbot-ptSubNav { min-width: 0; display: flex; flex-wrap: wrap; gap: 4px; padding: 4px; border-radius: 8px; background: var(--dsw-alias-bg-layer-2, #f7f8fa); }
.qbot-ptSubTab { min-width: 0; padding: 8px 12px; border: 0; border-radius: 8px; background: transparent; color: var(--dsw-alias-label-secondary, #646a73); font: inherit; font-size: 12px; cursor: pointer; white-space: nowrap; }
.qbot-ptSubTab:hover { background: var(--dsw-alias-interactive-bg-hover, #f2f3f5); color: var(--dsw-alias-label-primary, #1f2329); }
.qbot-ptSubTab.is-active { background: var(--dsw-alias-bg-layer-1, #fff); color: var(--q-business); font-weight: 600; box-shadow: var(--q-shadow-1); }
.qbot-ptSubPane { min-width: 0; }
/* 未选群空态引导。 */
.qbot-ptEmpty { min-width: 0; display: flex; align-items: center; justify-content: center; gap: 8px; padding: 24px 16px; border: 1px dashed var(--dsw-alias-border-l2, #e5e6eb); border-radius: 12px; color: var(--dsw-alias-label-tertiary, #8f959e); font-size: 12px; text-align: center; }
.qbot-ptEmptyIcon { font-size: 16px; color: var(--dsw-alias-label-tertiary, #8f959e); }
/* 操作按钮行：与上方内容分隔，避免挤在一起。 */
.qbot-ptOps { padding-top: 8px; border-top: 1px dashed var(--dsw-alias-border-l1, #eef0f3); }
/* 能力卡片分区：每个能力一块，标题 + 说明 + 内容。 */
.qbot-ptBlock { min-width: 0; display: flex; flex-direction: column; gap: 12px; padding: 12px 16px; border: 1px solid var(--dsw-alias-border-l1, #eef0f3); border-radius: 12px; background: var(--dsw-alias-bg-layer-1, #fff); }
.qbot-ptBlockHead { min-width: 0; display: flex; flex-direction: column; gap: 4px; padding-bottom: 8px; border-bottom: 1px solid var(--dsw-alias-border-l1, #eef0f3); }
.qbot-ptBlockTitle { font-size: 13px; font-weight: 600; color: var(--dsw-alias-label-primary, #1f2329); }
.qbot-ptBlockDesc { font-size: 12px; line-height: 1.5; color: var(--dsw-alias-label-tertiary, #8f959e); }
.qbot-ptRow { min-width: 0; display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.qbot-ptShareUrl { min-width: 0; flex: 1 1 220px; font-size: 12px; color: var(--dsw-alias-label-secondary, #646a73); overflow-wrap: anywhere; }
.qbot-ptFieldLabel { flex: none; font-size: 12px; color: var(--dsw-alias-label-secondary, #646a73); }
/* 图文卡片·被动回复选择区。 */
.qbot-ptReply { min-width: 0; display: flex; flex-direction: column; gap: 8px; padding: 8px 12px; border: 1px solid var(--dsw-alias-border-l1, #eef0f3); border-radius: 8px; background: var(--dsw-alias-bg-layer-2, #f7f8fa); }
.qbot-ptReplySelect { width: 100%; }
.qbot-ptTextarea { min-width: 0; width: 100%; box-sizing: border-box; padding: 8px 12px; border: 1px solid var(--dsw-alias-border-l2, #e5e6eb); border-radius: 8px; background: var(--dsw-alias-bg-layer-1, #fff); color: var(--dsw-alias-label-primary, #1f2329); font: 12px ui-monospace, SFMono-Regular, Menlo, monospace; line-height: 1.5; resize: vertical; }
.qbot-ptTextarea:focus { outline: none; border-color: var(--q-business); }
.qbot-ptList { min-width: 0; display: flex; flex-direction: column; gap: 8px; }
.qbot-ptPanelRow { min-width: 0; display: flex; align-items: center; gap: 8px; flex-wrap: wrap; padding: 8px 12px; border: 1px solid var(--dsw-alias-border-l1, #eef0f3); border-radius: 8px; background: var(--dsw-alias-bg-layer-1, #fff); }
.qbot-ptPanelRow > .qbot-mono { font-size: 12px; color: var(--dsw-alias-label-tertiary, #8f959e); overflow-wrap: anywhere; }
.qbot-ptPanelRemark { min-width: 0; flex: 1 1 120px; font-size: 12px; color: var(--dsw-alias-label-secondary, #646a73); overflow-wrap: anywhere; }
.qbot-ptGrid { min-width: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr)); gap: 8px; }
.qbot-ptField { min-width: 0; display: flex; flex-direction: column; gap: 4px; font-size: 12px; color: var(--dsw-alias-label-secondary, #646a73); }
/* 禁言时长范围：最短 ~ 最长，两个输入框等宽且可被容器压缩。 */
.qbot-ptDurRange { min-width: 0; width: 100%; display: flex; align-items: center; gap: 8px; }
.qbot-ptDurRange > .qbot-settingInput { min-width: 0; flex: 1 1 0; width: 0; box-sizing: border-box; }
.qbot-ptDurSep { flex: none; font-size: 12px; color: var(--dsw-alias-label-tertiary, #8f959e); }
.qbot-ptFieldWide { grid-column: 1 / -1; }
.qbot-ptFieldHint { font-size: 12px; line-height: 1.5; color: var(--dsw-alias-label-tertiary, #8f959e); overflow-wrap: anywhere; }
/* Combo 放进纵向 Field 时不能被 flex:1 1 240px 当高度撑高整行。 */
.qbot-ptField > .qbot-ptCombo { flex: 0 0 auto; width: 100%; }
.qbot-ptGroupPick { min-width: 0; flex: 1 1 240px; }
/* ── 群 / openid 可搜索选择器（按钮 + 弹出搜索面板，候选项带来源徽章） ── */
.qbot-ptCombo { position: relative; min-width: 0; flex: 1 1 240px; }
.qbot-ptComboBtn { min-width: 0; width: 100%; height: 32px; display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 0 12px; border: 1px solid var(--dsw-alias-border-l2, #e5e6eb); border-radius: 8px; background: var(--dsw-alias-bg-layer-1, #fff); color: var(--dsw-alias-label-tertiary, #8f959e); font: inherit; font-size: 12px; text-align: left; cursor: pointer; }
.qbot-ptComboBtn.is-on { color: var(--dsw-alias-label-primary, #1f2329); border-color: color-mix(in srgb, var(--q-business) 40%, var(--dsw-alias-border-l2, #e5e6eb)); }
.qbot-ptComboBtn:hover { border-color: var(--q-business); }
.qbot-ptComboBtnText { min-width: 0; flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
/* fixed 定位挂到 body，避开 .qbot-section 的 overflow:hidden 裁切；坐标由 JS 计算（下方不够则翻到上方）。
   z-index 高于弹窗遮罩（9999）、低于全局确认框（10010），保证平台能力弹窗内也能正常展开。 */
.qbot-ptComboPanel { position: fixed; z-index: 10005; overflow: hidden; padding: 8px; border: 1px solid var(--dsw-alias-border-l2, #e5e6eb); border-radius: 8px; background: var(--dsw-alias-bg-layer-1, #fff); box-shadow: var(--q-shadow-2); display: flex; flex-direction: column; gap: 4px; }
.qbot-ptComboSearch { width: 100%; flex: none; }
.qbot-ptComboList { flex: 1 1 auto; min-height: 0; overflow-y: auto; display: flex; flex-direction: column; gap: 2px; }
.qbot-ptComboItem { min-width: 0; display: flex; align-items: center; gap: 8px; flex-wrap: wrap; padding: 8px 8px; border: 0; border-radius: 8px; background: transparent; color: var(--dsw-alias-label-primary, #1f2329); text-align: left; cursor: pointer; }
.qbot-ptComboItem:hover { background: var(--dsw-alias-interactive-bg-hover, #f2f3f5); }
.qbot-ptComboItem.is-on { background: color-mix(in srgb, var(--q-business) 12%, transparent); }
.qbot-ptComboItemLabel { min-width: 0; flex: 1 1 130px; font-size: 12px; overflow-wrap: anywhere; }
.qbot-ptComboSource { flex: none; padding: 2px 8px; border-radius: 8px; font-size: 12px; line-height: 1.6; color: var(--dsw-alias-label-secondary, #646a73); background: var(--dsw-alias-interactive-bg-hover, #f2f3f5); }
.qbot-ptComboSource.is-config { color: var(--q-business); background: color-mix(in srgb, var(--q-business) 10%, transparent); }
.qbot-ptComboItemHint { flex: 1 1 100%; font-size: 12px; color: var(--dsw-alias-label-tertiary, #8f959e); overflow-wrap: anywhere; }
.qbot-ptComboEmpty { padding: 8px 8px; font-size: 12px; color: var(--dsw-alias-label-tertiary, #8f959e); }
.qbot-ptComboManual { padding: 8px 8px; border: 1px dashed var(--dsw-alias-border-l2, #e5e6eb); border-radius: 8px; background: color-mix(in srgb, var(--q-business) 5%, transparent); color: var(--q-business); font-size: 12px; text-align: left; cursor: pointer; overflow-wrap: anywhere; }
.qbot-ptComboManual:hover { border-color: var(--q-business); }
/* 群聊管理：左侧分组导航（群聊 / 通用两大组），与频道管理同款布局。 */
.qbot-ptLayout { flex: 1 1 auto; min-width: 0; min-height: 0; display: flex; }
.qbot-ptNav { flex: none; width: 168px; display: flex; flex-direction: column; gap: 4px; padding: 16px 12px; border-right: 1px solid var(--dsw-alias-border-l1, #eef0f3); background: var(--dsw-alias-bg-module-platform, #f7f8fa); overflow-y: auto; overscroll-behavior: contain; }
.qbot-ptNavGroup { min-width: 0; display: flex; flex-direction: column; gap: 4px; }
.qbot-ptNavGroup + .qbot-ptNavGroup { margin-top: 12px; padding-top: 12px; border-top: 1px solid var(--dsw-alias-border-l1, #eef0f3); }
.qbot-ptNavGroupTitle { flex: none; padding: 4px 12px 4px; color: var(--dsw-alias-label-tertiary, #8f959e); font-size: 12px; font-weight: 600; letter-spacing: 0.4px; }
.qbot-ptNavItem { flex: none; min-width: 0; display: flex; align-items: center; gap: 8px; padding: 8px 12px; border: 1px solid transparent; border-radius: 8px; color: var(--dsw-alias-label-secondary, #646a73); background: transparent; font: inherit; font-size: 12px; text-align: left; cursor: pointer; }
.qbot-ptNavItem:hover { background: var(--dsw-alias-interactive-bg-hover, #eef0f3); }
.qbot-ptNavItem.is-active { border-color: color-mix(in srgb, var(--q-business, #3370ff) 32%, transparent); background: var(--dsw-alias-bg-layer-1, #fff); color: var(--q-business, #3370ff); font-weight: 600; }
.qbot-ptNavIcon { flex: none; width: 18px; text-align: center; font-size: 13px; }
.qbot-ptContent { flex: 1 1 auto; min-width: 0; min-height: 0; padding: 16px 20px 20px; overflow-x: hidden; overflow-y: auto; overscroll-behavior: contain; }
.qbot-ptDialogFoot { border-top: 1px solid var(--dsw-alias-border-l1, #eef0f3); }
/* ── 权限状态横幅 ── */
.qbot-ptPerm { min-width: 0; display: flex; align-items: center; gap: 12px; flex-wrap: wrap; padding: 8px 12px; border-radius: 8px; font-size: 12px; line-height: 1.5; }
.qbot-ptPerm.is-checking { border: 1px solid var(--dsw-alias-border-l1, #eef0f3); background: var(--dsw-alias-bg-layer-2, #f7f8fa); color: var(--dsw-alias-label-secondary, #646a73); }
.qbot-ptPerm.is-admin { border: 1px solid color-mix(in srgb, var(--q-business) 28%, transparent); background: color-mix(in srgb, var(--q-business) 6%, transparent); color: var(--q-business); }
.qbot-ptPerm.is-member, .qbot-ptPerm.is-error { border: 1px solid color-mix(in srgb, var(--dsw-alias-state-error-primary, #d54941) 28%, transparent); background: color-mix(in srgb, var(--dsw-alias-state-error-primary, #d54941) 6%, transparent); color: var(--dsw-alias-state-error-primary, #d54941); }
.qbot-ptPermBadge { flex: none; padding: 2px 8px; border-radius: 8px; background: color-mix(in srgb, currentColor 12%, transparent); font-weight: 600; font-size: 12px; }
.qbot-ptPermText { min-width: 0; flex: 1 1 200px; overflow-wrap: anywhere; }
.qbot-ptPermRetry { flex: none; }
.qbot-ptPermTip { min-width: 0; padding: 8px 12px; border-left: 3px solid var(--dsw-alias-state-error-primary, #d54941); background: var(--dsw-alias-bg-layer-2, #f7f8fa); color: var(--dsw-alias-state-error-primary, #d54941); font-size: 12px; }
.qbot-ptGroupId { min-width: 0; flex: 1 1 200px; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 12px; line-height: 16px; color: var(--dsw-alias-label-tertiary, #8f959e); overflow-wrap: anywhere; }
/* ── 群资料栅格 ── */
.qbot-ptInfoGrid { min-width: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr)); gap: 8px; }
/* 指令面板：列表元信息 / 编辑表单 */
.qbot-ptPanelMeta { min-width: 0; flex: 1 1 100%; display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.qbot-ptPanelForm { min-width: 0; display: flex; flex-direction: column; gap: 8px; padding: 12px 12px; border: 1px solid color-mix(in srgb, var(--q-business) 25%, transparent); border-radius: 8px; background: color-mix(in srgb, var(--q-business) 4%, var(--dsw-alias-bg-layer-1, #fff)); }
.qbot-ptPanelForm .qbot-settingInput:disabled,
.qbot-ptPanelForm .qbot-ptTextarea:disabled,
.qbot-ptPanelForm .qbot-settingSelect:disabled,
.qbot-ptPanelForm .qbot-checkbox:disabled { opacity: 1; cursor: default; color: var(--dsw-alias-label-secondary, #646a73); background: var(--dsw-alias-bg-layer-2, #f7f8fa); border-color: var(--dsw-alias-border-l1, #eef0f3); }
.qbot-ptPanelHelp { min-width: 0; border: 1px dashed color-mix(in srgb, var(--q-business) 40%, transparent); border-radius: 8px; padding: 8px 12px; background: var(--dsw-alias-bg-layer-1, #fff); }
.qbot-ptPanelHelp > summary { cursor: pointer; font-size: 12px; color: var(--q-business); font-weight: 600; }
.qbot-ptPanelHelpCode { margin: 8px 0 2px; padding: 8px 12px; white-space: pre-wrap; overflow-wrap: anywhere; font: 12px/1.6 ui-monospace, SFMono-Regular, Menlo, monospace; color: var(--dsw-alias-label-secondary, #646a73); background: var(--dsw-alias-bg-layer-2, #f7f8fa); border-radius: 8px; }
.qbot-ptItemCard { min-width: 0; display: flex; flex-direction: column; gap: 8px; padding: 12px 12px; border: 1px solid var(--dsw-alias-border-l1, #eef0f3); border-radius: 8px; background: var(--dsw-alias-bg-layer-1, #fff); }
.qbot-ptItemHead { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
.qbot-ptItemHeadOps { min-width: 0; display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
.qbot-ptItemNo { font-size: 12px; font-weight: 600; color: var(--dsw-alias-label-secondary, #646a73); }
/* 查看模式的「仅管理员可见」状态徽标：明确显示是/否，勾选态一眼可见。 */
.qbot-ptAdminBadge { font-size: 12px; padding: 4px 8px; border-radius: 8px; color: var(--dsw-alias-label-secondary, #646a73); background: var(--dsw-alias-bg-layer-2, #f7f8fa); border: 1px solid var(--dsw-alias-border-l1, #eef0f3); white-space: nowrap; }
.qbot-ptAdminBadge.is-on { color: var(--q-business); background: color-mix(in srgb, var(--q-business) 10%, transparent); border-color: color-mix(in srgb, var(--q-business) 30%, transparent); }
/* 查看模式的命令值纯文本回显 + 无效值提醒。 */
.qbot-ptCmdReadonly { min-height: 32px; display: flex; align-items: center; gap: 8px; flex-wrap: wrap; padding: 8px 12px; border: 1px solid var(--dsw-alias-border-l1, #eef0f3); border-radius: 8px; background: var(--dsw-alias-bg-layer-2, #f7f8fa); font-size: 12px; overflow-wrap: anywhere; }
.qbot-ptCmdWarn { font-size: 12px; color: var(--dsw-alias-state-error-primary, #d54941); }
/* 元素字段两列固定栅格：类型较窄、名称较宽，描述/链接整行。 */
.qbot-ptItemGrid { min-width: 0; display: grid; grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.4fr); gap: 8px 12px; }
.qbot-ptItemGrid .qbot-ptFieldWide { grid-column: 1 / -1; }
.qbot-ptItemGrid .qbot-ptField > .qbot-settingInput,
.qbot-ptItemGrid .qbot-ptField > .qbot-settingSelect { width: 100%; box-sizing: border-box; }
/* 「删除按钮」改为轻量危险按钮，不抢主操作视觉。 */
.qbot-ptItemDel { min-height: 28px; padding: 0 8px; font-size: 12px; color: var(--dsw-alias-state-error-primary, #d54941); border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary, #d54941) 28%, var(--dsw-alias-border-l2, #dfe1e5)); background: transparent; }
/* 表单底部操作栏：添加靠左、保存/取消靠右并分开。 */
.qbot-ptPanelActions { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; padding-top: 12px; margin-top: 2px; border-top: 1px solid var(--dsw-alias-border-l1, #eef0f3); }
.qbot-ptPanelActionsEnd { margin-left: auto; }
.qbot-ptAddBtn { border-style: dashed; color: var(--q-business); }
.qbot-ptSelf { min-width: 0; display: flex; flex-direction: column; gap: 8px; padding-top: 8px; border-top: 1px solid var(--dsw-alias-border-l1, #eef0f3); }
.qbot-ptInfoCell { min-width: 0; display: flex; flex-direction: column; gap: 4px; padding: 8px 12px; border: 1px solid var(--dsw-alias-border-l1, #eef0f3); border-radius: 8px; background: var(--dsw-alias-bg-layer-2, #f7f8fa); }
.qbot-ptInfoLabel { font-size: 12px; color: var(--dsw-alias-label-tertiary, #8f959e); }
.qbot-ptInfoValue { min-width: 0; font-size: 12px; color: var(--dsw-alias-label-primary, #1f2329); overflow-wrap: anywhere; }
.qbot-ptTags { display: inline-flex; flex-wrap: wrap; gap: 4px; }
/* ── 成员行 / 搜索 ── */
.qbot-ptSearch { min-width: 0; flex: 1 1 180px; }
.qbot-ptMemberCheck { min-width: 0; flex: 1; display: flex; align-items: center; gap: 8px; cursor: pointer; }
.qbot-ptMemberInfo { flex: none; padding: 2px 8px; font-size: 12px; }
/* ── AI 群规审核：违规类型 + 配置/记录双 tab ───────────────────────────── */
.qbot-ptModCats { min-width: 0; display: flex; flex-wrap: wrap; gap: 8px 12px; }
.qbot-ptModCat { min-width: 0; display: inline-flex; align-items: center; gap: 8px; font-size: 12px; color: var(--dsw-alias-label-primary, #1f2329); cursor: pointer; }
.qbot-ptModPane { min-width: 0; display: flex; flex-direction: column; gap: 12px; }
/* 配置 Hero：状态总览卡，开启时用品牌色渐变强调。 */
.qbot-ptModHero { min-width: 0; display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap; padding: 16px 16px; border: 1px solid var(--dsw-alias-border-l1, #eef0f3); border-radius: 12px; background: var(--dsw-alias-bg-layer-1, #fff); box-shadow: var(--q-shadow-2); }
.qbot-ptModHero.is-on { border-color: color-mix(in srgb, var(--q-business) 32%, transparent); background: linear-gradient(120deg, color-mix(in srgb, var(--q-business) 9%, var(--dsw-alias-bg-layer-1, #fff)), var(--dsw-alias-bg-layer-1, #fff) 72%); }
.qbot-ptModHeroMain { min-width: 0; display: flex; flex-direction: column; gap: 8px; }
.qbot-ptModHeroTitle { min-width: 0; display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.qbot-ptModHeroTitle > strong { font-size: 13px; font-weight: 700; color: var(--dsw-alias-label-primary, #1f2329); }
.qbot-ptModHeroIcon { flex: none; width: 28px; height: 28px; display: inline-grid; place-items: center; border-radius: 8px; background: var(--dsw-alias-interactive-bg-hover, #f2f3f5); color: var(--dsw-alias-label-secondary, #646a73); font-size: 16px; font-weight: 700; }
.qbot-ptModHero.is-on .qbot-ptModHeroIcon { background: var(--q-business); color: #fff; }
.qbot-ptModHeroDesc { min-width: 0; font-size: 12px; line-height: 1.5; color: var(--dsw-alias-label-secondary, #646a73); overflow-wrap: anywhere; }
.qbot-ptModHeroSummary { min-width: 0; display: flex; flex-wrap: wrap; gap: 8px; }
.qbot-ptModHeroSummary > span { display: inline-flex; padding: 2px 8px; border-radius: 999px; font-size: 12px; font-weight: 500; color: var(--q-business); background: color-mix(in srgb, var(--q-business) 9%, transparent); }
/* 分组头：左侧色条 + 主标题 + 副标题，形成清晰的两段层次。 */
.qbot-ptModGroupHead { min-width: 0; display: flex; align-items: stretch; gap: 12px; margin-top: 2px; }
.qbot-ptModGroupBar { flex: none; width: 3px; border-radius: 8px; background: var(--q-business); }
.qbot-ptModGroupText { min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.qbot-ptModGroupText strong { font-size: 13px; font-weight: 700; color: var(--dsw-alias-label-primary, #1f2329); }
.qbot-ptModGroupText span { font-size: 12px; color: var(--dsw-alias-label-tertiary, #8f959e); }
.qbot-ptModGroup { min-width: 0; display: flex; flex-direction: column; gap: 8px; }
/* 表单项：左 label（序号 + 标题 + 说明）+ 右控件区，Element UI 风格两栏布局。
   flex-wrap：宽面板两栏（label 固定 150px），窄面板自动堆叠，无需容器查询名。 */
.qbot-ptModStep { min-width: 0; display: flex; flex-wrap: wrap; align-items: flex-start; gap: 12px; padding: 12px 16px; border: 1px solid var(--dsw-alias-border-l1, #eef0f3); border-radius: 12px; background: var(--dsw-alias-bg-layer-1, #fff); }
.qbot-ptModStepHead { flex: 0 0 150px; min-width: 0; display: flex; align-items: flex-start; gap: 8px; padding-top: 4px; }
.qbot-ptModStepNo { flex: none; width: 20px; height: 20px; display: inline-grid; place-items: center; border-radius: 8px; background: var(--q-business); color: #fff; font-size: 12px; font-weight: 700; }
.qbot-ptModStepText { min-width: 0; display: flex; flex-direction: column; gap: 4px; }
.qbot-ptModStepText strong { font-size: 12px; font-weight: 600; color: var(--dsw-alias-label-primary, #1f2329); }
.qbot-ptModStepText span { font-size: 12px; line-height: 1.5; color: var(--dsw-alias-label-secondary, #646a73); overflow-wrap: anywhere; }
.qbot-ptModStepBody { flex: 1 1 280px; min-width: 0; display: flex; flex-direction: column; gap: 8px; }
/* 开关勾选行：整行可点，勾选后高亮。 */
.qbot-ptModCheck { min-width: 0; align-self: flex-start; display: inline-flex; align-items: center; gap: 8px; padding: 8px 12px; border: 1px solid var(--dsw-alias-border-l2, #e5e6eb); border-radius: 8px; background: var(--dsw-alias-bg-layer-1, #fff); cursor: pointer; transition: border-color .16s ease, background .16s ease; }
.qbot-ptModCheck:hover { border-color: color-mix(in srgb, var(--q-business) 45%, var(--dsw-alias-border-l2, #e5e6eb)); }
.qbot-ptModCheck:has(.qbot-checkbox:checked) { border-color: color-mix(in srgb, var(--q-business) 45%, transparent); background: color-mix(in srgb, var(--q-business) 6%, var(--dsw-alias-bg-layer-1, #fff)); }
.qbot-ptModCheck > span { font-size: 12px; color: var(--dsw-alias-label-secondary, #646a73); }
.qbot-ptModCheck:has(.qbot-checkbox:checked) > span { color: var(--q-business); font-weight: 600; }
.qbot-ptModStatus { display: inline-flex; align-items: center; gap: 8px; padding: 4px 8px; border-radius: 999px; font-size: 12px; font-weight: 600; white-space: nowrap; color: var(--dsw-alias-label-secondary, #646a73); background: var(--dsw-alias-interactive-bg-hover, #f2f3f5); }
.qbot-ptModStatusDot { flex: none; width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
.qbot-ptModStatus.is-on { color: var(--dsw-alias-state-success-primary, #20a162); background: color-mix(in srgb, var(--dsw-alias-state-success-primary, #20a162) 12%, transparent); }
/* 规则自测：虚线内嵌卡，输入 + 测试按钮一行，判定结果就地展示（不弹 toast）。 */
.qbot-ptModTest { min-width: 0; display: flex; flex-direction: column; gap: 8px; padding: 8px 12px; border: 1px dashed var(--dsw-alias-border-l2, #dee0e3); border-radius: 8px; background: var(--dsw-alias-bg-layer-1, #fff); }
.qbot-ptModTestTitle { font-size: 12px; font-weight: 600; color: var(--dsw-alias-label-secondary, #646a73); }
.qbot-ptModTestRow { min-width: 0; display: flex; align-items: center; gap: 8px; }
.qbot-ptModTestRow .qbot-settingInput { min-width: 0; flex: 1 1 auto; }
.qbot-ptModTestRow .qbot-btn { flex: none; }
.qbot-ptModTestResult { min-width: 0; display: flex; align-items: center; flex-wrap: wrap; gap: 8px; padding: 8px 8px; border-radius: 8px; background: var(--dsw-alias-bg-layer-2, #f7f8fa); }
.qbot-ptModTestResult.is-none { opacity: 0.86; }
.qbot-ptModTestReason { min-width: 0; font-size: 12px; color: var(--dsw-alias-label-primary, #1f2329); overflow-wrap: anywhere; }
.qbot-ptModTestChip { flex: none; font-size: 12px; color: var(--dsw-alias-label-tertiary, #8f959e); }
/* 叠加惩罚：开启时展开参数卡，关闭时一行说明；预览按前 3 次违规展示效果。 */
.qbot-ptModEsc { min-width: 0; display: flex; flex-direction: column; gap: 8px; padding: 8px 12px; border: 1px dashed var(--dsw-alias-border-l2, #dee0e3); border-radius: 8px; background: var(--dsw-alias-bg-layer-1, #fff); }
.qbot-ptModEsc .qbot-ptField > .qbot-settingInput,
.qbot-ptModEsc .qbot-ptField > .qbot-settingSelect { width: 100%; box-sizing: border-box; }
.qbot-ptModEscOff { min-width: 0; padding: 8px 12px; border-radius: 8px; font-size: 12px; line-height: 1.5; color: var(--dsw-alias-label-tertiary, #8f959e); background: var(--dsw-alias-bg-layer-2, #f7f8fa); overflow-wrap: anywhere; }
.qbot-ptModEscPreview { min-width: 0; display: flex; align-items: baseline; gap: 8px; flex-wrap: wrap; padding: 8px 8px; border-radius: 8px; background: color-mix(in srgb, var(--q-business) 8%, transparent); }
.qbot-ptModEscPreview > span { min-width: 0; font-size: 12px; color: var(--dsw-alias-label-secondary, #646a73); overflow-wrap: anywhere; }
.qbot-ptModEscPreview > strong { min-width: 0; font-size: 12px; font-weight: 600; color: var(--q-business); overflow-wrap: anywhere; }
.qbot-ptModSaveBar { display: flex; justify-content: flex-end; margin-top: 2px; padding: 12px 12px; border: 1px solid var(--dsw-alias-border-l1, #eef0f3); border-radius: 12px; background: var(--dsw-alias-bg-layer-2, #f7f8fa); }
/* 概览统计：固定一行四列，紧凑卡片；数字带语义色。 */
.qbot-ptModStats { min-width: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; }
.qbot-ptModStat { min-width: 0; display: flex; flex-direction: column; gap: 2px; padding: 8px 12px; border: 1px solid var(--dsw-alias-border-l1, #eef0f3); border-radius: 8px; background: var(--dsw-alias-bg-layer-1, #fff); }
.qbot-ptModStat strong { font-size: 16px; line-height: 1.4; font-weight: 700; font-variant-numeric: tabular-nums; color: var(--dsw-alias-label-primary, #1f2329); }
.qbot-ptModStat span { font-size: 12px; color: var(--dsw-alias-label-tertiary, #8f959e); }
.qbot-ptModStat.is-ok strong { color: var(--dsw-alias-state-success-primary, #20a162); }
.qbot-ptModStat.is-esc strong { color: var(--q-business); }
.qbot-ptModStat.is-fail strong { color: var(--dsw-alias-state-error-primary, #d54941); }
.qbot-ptModLogHead { min-width: 0; display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
.qbot-ptModLogHeadText { min-width: 0; display: flex; flex-direction: column; gap: 4px; }
.qbot-ptModLogHeadText strong { font-size: 13px; font-weight: 600; color: var(--dsw-alias-label-primary, #1f2329); }
.qbot-ptModLogHeadText span { font-size: 12px; color: var(--dsw-alias-label-secondary, #646a73); }
/* 处罚记录：iOS 多任务式 3D 轮播——中间一张正面，两侧卡片缩小后仰并叠在后面 */
.qbot-ptModStage { position: relative; min-width: 0; height: 388px; margin-top: 8px; perspective: 1400px; overflow: hidden; touch-action: pan-y; cursor: grab; user-select: none; }
.qbot-ptModStage.is-dragging { cursor: grabbing; }
.qbot-ptModStage.is-dragging .qbot-ptModCard { transition: none; }
.qbot-ptModCardDate { flex: none; margin-left: auto; color: var(--dsw-alias-label-tertiary, #8f959e); font-size: 12px; font-variant-numeric: tabular-nums; white-space: nowrap; }
.qbot-ptModStageTrack { position: absolute; inset: 0; transform-style: preserve-3d; }
.qbot-ptModCard {
  position: absolute; top: 10px; left: 50%; width: 312px; height: 356px; margin-left: -156px;
  display: flex; flex-direction: column; gap: 8px; padding: 12px;
  overflow-y: auto; overscroll-behavior: contain; scrollbar-width: none; touch-action: pan-y;
  border: 1px solid var(--dsw-alias-border-l1, #eef0f3); border-radius: 12px;
  background: var(--dsw-alias-bg-layer-1, #fff);
  box-shadow: var(--q-shadow-1);
  cursor: pointer; backface-visibility: hidden;
  transition: transform .32s cubic-bezier(.22,.61,.36,1), opacity .32s ease, box-shadow .32s ease;
  will-change: transform, opacity;
}
.qbot-ptModCard::-webkit-scrollbar { display: none; }
.qbot-ptModCard:hover { border-color: var(--dsw-alias-border-l2, #e5e6eb); }
.qbot-ptModCard:focus-visible { outline: 2px solid color-mix(in srgb, var(--q-business) 45%, transparent); outline-offset: 2px; }
.qbot-ptModCard.is-active { cursor: default; box-shadow: var(--q-shadow-3); }
/* 最新一条：品牌色描边 + 淡底，扫一眼就能定位最新记录 */
.qbot-ptModCard.is-latest { border-color: color-mix(in srgb, var(--q-business) 45%, var(--dsw-alias-border-l1, #eef0f3)); background: color-mix(in srgb, var(--q-business) 3%, var(--dsw-alias-bg-layer-1, #fff)); }
.qbot-ptModCard.is-latest.is-active { box-shadow: 0 0 0 1px color-mix(in srgb, var(--q-business) 30%, transparent), var(--q-shadow-3); }
.qbot-ptModChip.is-latest { color: var(--q-business); border-color: color-mix(in srgb, var(--q-business) 32%, transparent); background: color-mix(in srgb, var(--q-business) 10%, transparent); font-weight: 600; }
.qbot-ptModCardTop { min-width: 0; display: flex; align-items: center; gap: 8px; }
.qbot-ptModCardMsg { margin: 0; font-size: 12px; line-height: 1.6; color: var(--dsw-alias-label-secondary, #646a73); overflow-wrap: anywhere; }
.qbot-ptModCardMeta { min-width: 0; display: flex; flex-wrap: wrap; align-items: center; gap: 4px; }
.qbot-ptModArrow { position: absolute; top: 50%; z-index: 30; width: 28px; height: 28px; display: inline-grid; place-items: center; padding: 0; border: 1px solid var(--dsw-alias-border-l2, #e5e6eb); border-radius: 999px; background: var(--dsw-alias-bg-layer-1, #fff); color: var(--dsw-alias-label-secondary, #646a73); font-size: 16px; line-height: 1; cursor: pointer; box-shadow: var(--q-shadow-1); transform: translateY(-50%); }
.qbot-ptModArrow:hover:not(:disabled) { color: var(--dsw-alias-label-primary, #1f2329); }
.qbot-ptModArrow:disabled { opacity: .35; cursor: default; }
.qbot-ptModArrow.is-prev { left: 6px; }
.qbot-ptModArrow.is-next { right: 6px; }

.qbot-ptModRecAvatar { flex: none; width: 20px; height: 20px; display: inline-flex; align-items: center; justify-content: center; border-radius: 8px; background: var(--q-business); color: #fff; font-size: 12px; font-weight: 700; }
.qbot-ptModRecWho { min-width: 0; flex: 1 1 80px; font-size: 12px; font-weight: 600; color: var(--dsw-alias-label-primary, #1f2329); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.qbot-ptModRecTime { flex: none; font-size: 12px; color: var(--dsw-alias-label-tertiary, #8f959e); font-variant-numeric: tabular-nums; }
.qbot-ptModLevel { flex: none; padding: 2px 8px; border-radius: 999px; font-size: 12px; font-weight: 600; color: var(--dsw-alias-label-secondary, #646a73); background: var(--dsw-alias-interactive-bg-hover, #f2f3f5); }
.qbot-ptModLevel.is-light { color: var(--dsw-alias-state-warn-label, #b26a00); background: color-mix(in srgb, var(--q-warn, #f59e0b) 16%, transparent); }
.qbot-ptModLevel.is-medium { color: var(--q-business); background: color-mix(in srgb, var(--q-business) 12%, transparent); }
.qbot-ptModLevel.is-severe { color: var(--dsw-alias-state-error-primary, #d54941); background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 12%, transparent); }
.qbot-ptModRecReason { min-width: 0; display: flex; align-items: baseline; gap: 8px; flex-wrap: wrap; font-size: 12px; line-height: 1.5; color: var(--dsw-alias-label-secondary, #646a73); overflow-wrap: anywhere; }
.qbot-ptModRecReasonTag { flex: none; font-weight: 600; color: var(--dsw-alias-label-tertiary, #8f959e); }
.qbot-ptModChip { display: inline-flex; align-items: center; padding: 2px 8px; border: 1px solid var(--dsw-alias-border-l1, #eef0f3); border-radius: 999px; font-size: 12px; font-weight: 500; color: var(--dsw-alias-label-secondary, #646a73); background: var(--dsw-alias-bg-layer-2, #f7f8fa); }
.qbot-ptModChip.is-strike { color: var(--q-business); border-color: color-mix(in srgb, var(--q-business) 24%, transparent); background: color-mix(in srgb, var(--q-business) 8%, transparent); }
.qbot-ptModChip.is-meta { font-weight: 400; color: var(--dsw-alias-label-tertiary, #8f959e); }
.qbot-ptModChip.is-error { color: var(--dsw-alias-state-error-primary, #d54941); border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 24%, transparent); background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 8%, transparent); }
.qbot-ptModRecErr { min-width: 0; padding: 4px 8px; border-radius: 8px; font-size: 12px; line-height: 1.5; color: var(--dsw-alias-state-error-primary, #d54941); background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 8%, transparent); overflow-wrap: anywhere; }
.qbot-ptModRecErr.is-warn { color: var(--dsw-alias-state-warn-primary, var(--dsw-alias-state-warn-label, var(--dsw-alias-state-warn-label, #b26a00))); background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 9%, transparent); }
.qbot-ptModLogEmpty { min-width: 0; display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 32px 16px; border: 1px dashed var(--dsw-alias-border-l2, #e5e6eb); border-radius: 12px; text-align: center; }
.qbot-ptModLogEmptyIcon { width: 44px; height: 44px; display: grid; place-items: center; border-radius: 12px; color: var(--q-business); background: color-mix(in srgb, var(--q-business) 10%, transparent); font-size: 16px; }
.qbot-ptModLogEmpty strong { font-size: 13px; color: var(--dsw-alias-label-primary, #1f2329); }
.qbot-ptModLogEmpty span { font-size: 12px; color: var(--dsw-alias-label-tertiary, #8f959e); }
/* AI 审核 · 禁言成员：Hero 概览 + 批量操作卡 + 成员卡片墙。 */
.qbot-ptMuteHero { min-width: 0; display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap; padding: 16px; border: 1px solid var(--dsw-alias-border-l1, #eef0f3); border-radius: 12px; background: var(--dsw-alias-bg-layer-1, #fff); box-shadow: var(--q-shadow-2); }
.qbot-ptMuteHero.is-on { border-color: color-mix(in srgb, var(--q-business) 32%, transparent); background: linear-gradient(120deg, color-mix(in srgb, var(--q-business) 8%, var(--dsw-alias-bg-layer-1, #fff)), var(--dsw-alias-bg-layer-1, #fff) 72%); }
.qbot-ptMuteHeroMain { min-width: 0; display: flex; flex-direction: column; gap: 8px; }
.qbot-ptMuteHeroTitle { min-width: 0; display: flex; align-items: center; gap: 8px; }
.qbot-ptMuteHeroTitle > strong { font-size: 13px; font-weight: 700; color: var(--dsw-alias-label-primary, #1f2329); }
.qbot-ptMuteHeroIcon { flex: none; width: 28px; height: 28px; display: inline-grid; place-items: center; border-radius: 8px; background: var(--dsw-alias-interactive-bg-hover, #f2f3f5); color: var(--dsw-alias-label-secondary, #646a73); font-size: 16px; font-weight: 700; }
.qbot-ptMuteHero.is-on .qbot-ptMuteHeroIcon { background: var(--q-business); color: #fff; }
.qbot-ptMuteHeroDesc { min-width: 0; font-size: 12px; line-height: 1.5; color: var(--dsw-alias-label-secondary, #646a73); overflow-wrap: anywhere; }
.qbot-ptMuteHeroStats { min-width: 0; display: flex; flex-wrap: wrap; gap: 8px; }
.qbot-ptMuteHeroStats > span { display: inline-flex; padding: 4px 10px; border-radius: 999px; font-size: 12px; font-weight: 600; color: var(--dsw-alias-label-secondary, #646a73); background: var(--dsw-alias-bg-module-platform, #f7f8fa); font-variant-numeric: tabular-nums; white-space: nowrap; }
.qbot-ptMuteHeroStats > span.is-on { color: var(--q-business); background: color-mix(in srgb, var(--q-business) 10%, transparent); }

/* 批量操作卡：选择/时长一行 + 三个语义色按钮一行。 */
.qbot-ptMuteOps { min-width: 0; display: flex; flex-direction: column; gap: 10px; padding: 14px; border: 1px solid var(--dsw-alias-border-l1, #eef0f3); border-radius: 12px; background: var(--dsw-alias-bg-layer-1, #fff); }
.qbot-ptMuteOpsTop { min-width: 0; display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.qbot-ptMutedOpsSpacer { flex: 1 1 auto; min-width: 8px; }
.qbot-ptMutedDuration { flex: none; display: inline-flex; align-items: center; gap: 8px; font-size: 12px; color: var(--dsw-alias-label-secondary, #646a73); }
.qbot-ptMutedDuration .qbot-settingSelect { width: 118px; max-width: none; height: 32px; font-size: 12px; }
.qbot-ptMuteOpsActions { min-width: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; padding-top: 12px; border-top: 1px dashed var(--dsw-alias-border-l1, #eef0f3); }
.qbot-btn.qbot-ptMuteBtn { width: 100%; min-width: 0; min-height: 38px; display: inline-flex; align-items: center; justify-content: center; gap: 6px; padding: 0 10px; font-size: 13px; border-radius: 8px; }
.qbot-ptMuteBtnIcon { flex: none; font-size: 15px; line-height: 1; font-weight: 700; }
.qbot-btn.qbot-ptMuteBtn.qbot-btnWarn { color: var(--dsw-alias-state-warn-primary, var(--dsw-alias-state-warn-label, #b26a00)); border-color: color-mix(in srgb, var(--q-warn, #f59e0b) 40%, transparent); background: color-mix(in srgb, var(--q-warn, #f59e0b) 8%, transparent); }
.qbot-btn.qbot-ptMuteBtn.qbot-btnWarn:hover:not(:disabled) { background: color-mix(in srgb, var(--q-warn, #f59e0b) 16%, transparent); }
.qbot-btn.qbot-ptMuteBtn.qbot-btnDanger { background: color-mix(in srgb, var(--q-err, #d54941) 7%, transparent); }
.qbot-ptMutedCheck { min-width: 0; display: inline-flex; align-items: center; gap: 8px; flex: none; font-size: 12px; font-weight: 600; color: var(--dsw-alias-label-primary, #1f2329); cursor: pointer; }

/* 成员卡片墙：自适应多列，勾选态高亮。 */
.qbot-ptMuteGrid { min-width: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 10px; padding: 2px; }
.qbot-ptMuteCard { min-width: 0; display: flex; flex-direction: column; gap: 12px; padding: 14px; border: 1px solid var(--dsw-alias-border-l1, #eef0f3); border-radius: 12px; background: var(--dsw-alias-bg-layer-1, #fff); cursor: pointer; transition: border-color .15s ease, background .15s ease, box-shadow .15s ease; }
.qbot-ptMuteCard:hover { border-color: color-mix(in srgb, var(--q-business) 40%, var(--dsw-alias-border-l2, #dfe1e5)); box-shadow: var(--q-shadow-1); }
.qbot-ptMuteCard.is-on { border-color: color-mix(in srgb, var(--q-business) 55%, transparent); background: color-mix(in srgb, var(--q-business) 6%, var(--dsw-alias-bg-layer-1, #fff)); box-shadow: 0 0 0 2px color-mix(in srgb, var(--q-business) 12%, transparent); }
.qbot-ptMuteCardTop { min-width: 0; display: flex; align-items: center; gap: 8px; }
.qbot-ptMuteAvatar { flex: none; width: 30px; height: 30px; display: inline-flex; align-items: center; justify-content: center; border-radius: 9px; background: color-mix(in srgb, var(--q-business) 14%, transparent); color: var(--q-business); font-size: 12px; font-weight: 700; }
.qbot-ptMuteCard.is-on .qbot-ptMuteAvatar { background: var(--q-business); color: #fff; }
.qbot-ptMuteWho { min-width: 0; flex: 1 1 auto; font-size: 13px; font-weight: 600; color: var(--dsw-alias-label-primary, #1f2329); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.qbot-ptMuteCardFoot { min-width: 0; display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; padding-top: 10px; border-top: 1px solid var(--dsw-alias-border-l1, #eef0f3); }
.qbot-ptMuteExpire { min-width: 0; font-size: 12px; color: var(--dsw-alias-label-secondary, #646a73); font-variant-numeric: tabular-nums; overflow-wrap: anywhere; }
.qbot-ptMuteRemain { flex: none; padding: 2px 8px; border-radius: 999px; font-size: 12px; font-weight: 600; color: var(--dsw-alias-state-warn-primary, var(--dsw-alias-state-warn-label, #b26a00)); background: color-mix(in srgb, var(--q-warn, #f59e0b) 12%, transparent); }
.qbot-ptModLogEmpty .qbot-btn { margin-top: 4px; }
.qbot-settingInput { height: 34px; padding: 0 12px; border: 1px solid var(--dsw-alias-border-l2, #e5e6eb); border-radius: 8px; background: var(--dsw-alias-bg-layer-1, #fff); font: inherit; font-size: 12px; color: var(--dsw-alias-label-primary, #1f2329); box-sizing: border-box; min-width: 0; }
.qbot-settingInput:focus { outline: none; border-color: var(--q-business); }
.qbot-ptReqRow { min-width: 0; display: flex; align-items: center; gap: 12px; padding: 8px 12px; border: 1px solid var(--dsw-alias-border-l1, #eef0f3); border-radius: 8px; background: var(--dsw-alias-bg-layer-1, #fff); }
.qbot-ptReqMain { min-width: 0; flex: 1; display: flex; flex-direction: column; gap: 4px; }
.qbot-ptReqMain > strong { font-size: 13px; color: var(--dsw-alias-label-primary, #1f2329); overflow-wrap: anywhere; }
.qbot-ptReqMain > .qbot-hint { font-size: 12px; }
.qbot-ptReqVerify { font-size: 12px; color: var(--dsw-alias-label-secondary, #646a73); overflow-wrap: anywhere; }
.qbot-ptReqRisk { font-size: 12px; color: var(--dsw-alias-state-error-primary, #d54941); overflow-wrap: anywhere; }
.qbot-ptReqOps { flex: none; display: flex; gap: 8px; }
/* 入群 AI 自动审批配置卡 */
.qbot-ptJaR { display: inline-flex; padding: 4px 8px; border-radius: 999px; font-size: 12px; font-weight: 600; }
.qbot-ptJaR.is-ok { color: var(--dsw-alias-state-success-primary, #20a162); background: color-mix(in srgb, var(--dsw-alias-state-success-primary, #20a162) 12%, transparent); }
.qbot-ptJaR.is-keep { color: var(--dsw-alias-label-secondary, #646a73); background: var(--dsw-alias-interactive-bg-hover, #f2f3f5); }
.qbot-ptJaR.is-fail { color: var(--dsw-alias-state-error-primary, #d54941); background: color-mix(in srgb, var(--dsw-alias-state-error-primary, #d54941) 10%, transparent); }
.qbot-ptJaAutoState { min-width: 0; display: inline-flex; align-items: center; gap: 8px; padding: 8px 12px; border-radius: 8px; font-size: 12px; line-height: 1.5; overflow-wrap: anywhere; }
.qbot-ptJaAutoState.is-on { color: var(--dsw-alias-state-success-primary, #20a162); background: color-mix(in srgb, var(--dsw-alias-state-success-primary, #20a162) 10%, transparent); border: 1px solid color-mix(in srgb, var(--dsw-alias-state-success-primary, #20a162) 24%, transparent); }
.qbot-ptJaAutoState.is-off { color: var(--dsw-alias-label-secondary, #646a73); background: var(--dsw-alias-bg-module-platform, #f7f8fa); border: 1px solid var(--dsw-alias-border-l1, #eef0f3); }
.qbot-ptJaAutoDot { flex: none; width: 7px; height: 7px; border-radius: 50%; background: currentColor; }
.qbot-ptJaEnableCheck { min-width: 0; display: flex; align-items: center; gap: 8px; padding: 8px 12px; border: 1px solid var(--dsw-alias-border-l1, #eef0f3); border-radius: 8px; background: var(--dsw-alias-bg-layer-1, #fff); cursor: pointer; }
.qbot-ptJaEnableCheck.is-on { border-color: color-mix(in srgb, var(--q-business) 45%, transparent); background: color-mix(in srgb, var(--q-business) 6%, var(--dsw-alias-bg-layer-1, #fff)); }
.qbot-ptJaEnableText { min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.qbot-ptJaEnableText strong { font-size: 12px; font-weight: 600; color: var(--dsw-alias-label-primary, #1f2329); }
.qbot-ptJaEnableText span { font-size: 12px; line-height: 1.5; color: var(--dsw-alias-label-tertiary, #8f959e); overflow-wrap: anywhere; }
/* 空介绍处理：两张并列选项卡，选中态有边框/底色/勾选标记，形成层次。 */
.qbot-ptJaEmptyOpts { min-width: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
.qbot-btn.qbot-ptJaEmptyOpt { width: 100%; min-width: 0; height: auto; min-height: 62px; display: flex; align-items: flex-start; gap: 8px; padding: 12px; text-align: left; white-space: normal; border-radius: 8px; }
.qbot-ptJaEmptyOpt:hover:not(:disabled) { border-color: color-mix(in srgb, var(--q-business) 38%, var(--dsw-alias-border-l2, #dfe1e5)); }
.qbot-ptJaEmptyOpt.is-on { border-color: var(--q-business); background: color-mix(in srgb, var(--q-business) 8%, var(--dsw-alias-bg-layer-1, #fff)); box-shadow: 0 0 0 2px color-mix(in srgb, var(--q-business) 12%, transparent); }
.qbot-ptJaEmptyIcon { flex: none; width: 26px; height: 26px; display: grid; place-items: center; border-radius: 8px; background: var(--dsw-alias-interactive-bg-hover, #f2f3f5); color: var(--dsw-alias-label-secondary, #646a73); font-size: 13px; }
.qbot-ptJaEmptyOpt.is-on .qbot-ptJaEmptyIcon { background: var(--q-business); color: #fff; }
.qbot-ptJaEmptyText { min-width: 0; flex: 1; display: flex; flex-direction: column; gap: 4px; }
.qbot-ptJaEmptyText strong { font-size: 12px; font-weight: 600; color: var(--dsw-alias-label-primary, #1f2329); }
.qbot-ptJaEmptyText span { font-size: 12px; line-height: 1.5; color: var(--dsw-alias-label-tertiary, #8f959e); overflow-wrap: anywhere; }
.qbot-ptJaEmptyCheck { flex: none; width: 16px; height: 16px; display: grid; place-items: center; border: 1px solid var(--dsw-alias-border-l2, #dfe1e5); border-radius: 50%; color: transparent; font-size: 12px; }
.qbot-ptJaEmptyOpt.is-on .qbot-ptJaEmptyCheck { border-color: var(--q-business); background: var(--q-business); color: #fff; }
/* 审批记录：统计条 + 卡片列表（申请人 / 结果 / 判定理由 / 申请理由）。 */
.qbot-ptJaRecordList { min-width: 0; display: flex; flex-direction: column; gap: 8px; }
.qbot-ptJaRecord { min-width: 0; display: flex; flex-direction: column; gap: 8px; padding: 12px 12px; border: 1px solid var(--dsw-alias-border-l1, #eef0f3); border-left: 3px solid var(--dsw-alias-label-tertiary, #8f959e); border-radius: 8px; background: var(--dsw-alias-bg-layer-1, #fff); }
.qbot-ptJaRecord.is-pass { border-left-color: var(--dsw-alias-state-success-primary, #20a162); }
.qbot-ptJaRecord.is-keep { border-left-color: var(--dsw-alias-state-warn-label, var(--dsw-alias-state-warn-label, #b26a00)); }
.qbot-ptJaRecord.is-decline, .qbot-ptJaRecord.is-error { border-left-color: var(--dsw-alias-state-error-primary, #d54941); }
.qbot-ptJaRecordHead { min-width: 0; display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.qbot-ptJaRecordAvatar { flex: none; width: 24px; height: 24px; display: grid; place-items: center; border-radius: 8px; background: color-mix(in srgb, var(--q-business) 14%, transparent); color: var(--q-business); font-size: 12px; font-weight: 700; }
.qbot-ptJaRecordWho { min-width: 0; flex: 1 1 90px; font-size: 12px; font-weight: 600; color: var(--dsw-alias-label-primary, #1f2329); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.qbot-ptJaRecordAct { flex: none; padding: 2px 8px; border-radius: 999px; font-size: 12px; font-weight: 600; color: var(--dsw-alias-label-secondary, #646a73); background: var(--dsw-alias-interactive-bg-hover, #f2f3f5); }
.qbot-ptJaRecordAct.is-pass { color: var(--dsw-alias-state-success-primary, #20a162); background: color-mix(in srgb, var(--dsw-alias-state-success-primary, #20a162) 12%, transparent); }
.qbot-ptJaRecordAct.is-keep { color: var(--dsw-alias-state-warn-label, var(--dsw-alias-state-warn-label, #b26a00)); background: color-mix(in srgb, var(--dsw-alias-state-warn-label, var(--dsw-alias-state-warn-label, #b26a00)) 12%, transparent); }
.qbot-ptJaRecordAct.is-decline, .qbot-ptJaRecordAct.is-error { color: var(--dsw-alias-state-error-primary, #d54941); background: color-mix(in srgb, var(--dsw-alias-state-error-primary, #d54941) 10%, transparent); }
.qbot-ptJaRecordTime { flex: none; font-size: 12px; color: var(--dsw-alias-label-tertiary, #8f959e); font-variant-numeric: tabular-nums; }
.qbot-ptJaRecordRow { min-width: 0; display: flex; align-items: flex-start; gap: 8px; font-size: 12px; line-height: 1.5; }
.qbot-ptJaRecordLabel { flex: none; min-width: 52px; color: var(--dsw-alias-label-tertiary, #8f959e); font-weight: 600; }
.qbot-ptJaRecordValue, .qbot-ptJaRecordIntro { min-width: 0; flex: 1; color: var(--dsw-alias-label-secondary, #646a73); overflow-wrap: anywhere; }
.qbot-ptJaRecordIntro { padding: 8px 8px; border-radius: 8px; background: var(--dsw-alias-bg-layer-2, #f7f8fa); color: var(--dsw-alias-label-primary, #1f2329); }
.qbot-ptJaRecordErr { font-size: 12px; color: var(--dsw-alias-state-error-primary, #d54941); overflow-wrap: anywhere; }
.qbot-ptMembers { min-width: 0; display: flex; flex-direction: column; gap: 4px; max-height: 280px; overflow-y: auto; padding: 2px; }
.qbot-ptMemberRow { min-width: 0; display: flex; align-items: center; gap: 8px; padding: 8px 8px; border-radius: 8px; cursor: pointer; }
.qbot-ptMemberRow:hover { background: var(--dsw-alias-interactive-bg-hover, #f2f3f5); }
.qbot-ptMemberName { min-width: 0; flex: 1; font-size: 12px; color: var(--dsw-alias-label-primary, #1f2329); overflow-wrap: anywhere; }

/* 文本输入设置行（textarea）：说明在上、输入框通栏在下，长文本不再被窄框截断 */
.qbot-settingRow.is-wide { grid-template-columns: minmax(0, 1fr); }
.qbot-settingControl.is-wide { width: 100%; min-width: 0; justify-content: stretch; }
.qbot-settingControl.is-wide > .qbot-textarea { width: 100%; }
/* 通栏行里的多控件纵向堆叠（规则文本 + 自测输入 + 结果）：flex 行布局会把它们挤成一排 */
.qbot-settingStack { min-width: 0; width: 100%; display: flex; flex-direction: column; gap: 8px; }
/* 面板底部的主操作：只放按钮，不再套一层灰底卡片 */
.qbot-settingActions { display: flex; justify-content: flex-end; padding-top: 12px; }
/* 审核配置：清单整体缩进一格，与上方选群卡片的内边距、子标签文字对齐 */
.qbot-ptModCfg { min-width: 0; padding: 8px 16px 0; }
/* 审核配置的行距比「配置」页松一格：12px → 16px，密集表单不再挤成一坨 */
.qbot-ptModCfg .qbot-settingRow { padding: 16px 0; }
/* 审核配置 Hero 状态卡：与入群审批同一视觉语言，开启时整卡高亮 */
.qbot-ptModCfg > .qbot-ptModHero { margin-bottom: 12px; }
/* Hero 内的启用开关卡：跟主信息左右分列，窄屏换行铺满 */
.qbot-ptModCfg > .qbot-ptModHero > .qbot-ptJaEnableCheck { flex: 0 0 auto; min-width: 180px; }
@media (max-width: 560px) { .qbot-ptModCfg > .qbot-ptModHero > .qbot-ptJaEnableCheck { flex: 1 1 100%; } }
.qbot-textarea { display: block; width: 100%; min-width: 0; min-height: 56px; max-height: 240px; padding: 8px 12px; border: 1px solid var(--dsw-alias-border-l2, #dfe1e5); border-radius: 8px; outline: none; resize: vertical; color: var(--dsw-alias-label-primary, #1f2329); background: var(--dsw-alias-bg-layer-1, #fff); font: inherit; font-size: 13px; line-height: 1.6; transition: border-color .16s ease, box-shadow .16s ease; }
.qbot-textarea:focus { border-color: var(--q-business); box-shadow: 0 0 0 3px color-mix(in srgb, var(--q-business) 10%, transparent); }
.qbot-textarea::placeholder { color: var(--dsw-alias-label-tertiary, #8f959e); font-family: inherit; }

/* ── 按群覆盖弹窗：12 栅格对称排版 + 分组序号层次 ────────────────────────
   5 组浅底卡按语义自上而下，组头用「序号 + 标题 + 延伸线」建立层次；
   组内统一 12 栅格，字段按 --ov-span 等分（1 项通栏 / 2 项各 6 / 3 项各 4 /
   4 项各 3），每行铺满、左右对称，窄屏塌成单列。 */
.qbot-ovModal { height: auto; max-height: min(88vh, 840px); }
.qbot-ovModal .qbot-modalHead { padding-bottom: 14px; border-bottom: 1px solid var(--q-line-1); }
.qbot-ovModal .qbot-modalList { border: 0; border-radius: 0; margin: 0; background: transparent; }
.qbot-ovForm { flex: 1 1 auto; min-width: 0; min-height: 0; display: flex; flex-direction: column; gap: 14px; padding: 16px 20px 20px; overflow-y: auto; overscroll-behavior: contain; }
.qbot-ovGroup { min-width: 0; display: flex; flex-direction: column; gap: 14px; padding: 14px 18px 18px; border: 1px solid var(--q-line-1); border-radius: var(--q-r-md); background: var(--q-card); }
.qbot-ovGroupHead { display: flex; align-items: center; gap: 10px; }
/* 序号徽章：品牌色淡底 + 等宽数字，让分组顺序一眼可读 */
.qbot-ovGroupIndex { flex: none; display: inline-flex; align-items: center; justify-content: center; min-width: 24px; height: 22px; padding: 0 6px; border-radius: var(--q-r-xs); color: var(--q-business); background: color-mix(in srgb, var(--q-business) 10%, transparent); font: 600 12px/1 var(--dsw-font-family, system-ui); font-variant-numeric: tabular-nums; letter-spacing: .04em; }
.qbot-ovGroupHead h3 { margin: 0; color: var(--q-fg-1); font-size: 13px; line-height: 1.4; font-weight: 700; letter-spacing: .02em; white-space: nowrap; }
/* 标题右侧延伸线：把分组头拉通到卡片右缘，强化「栏目标题」感 */
.qbot-ovGroupLine { flex: 1 1 auto; height: 1px; min-width: 12px; background: var(--q-line-1); }
.qbot-ovGrid { min-width: 0; display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 16px 18px; align-items: start; }
.qbot-ovField { min-width: 0; grid-column: span var(--ov-span, 4); display: flex; flex-direction: column; gap: 6px; }
.qbot-ovLabel { min-width: 0; color: var(--q-fg-1); font-size: 13px; line-height: 1.4; font-weight: 600; }
/* 控件独立成行且通栏：下拉/输入框/文本域宽度始终等于所在栅格列宽 */
.qbot-ovControl { min-width: 0; display: flex; }
.qbot-ovControl > * { flex: 1 1 auto; min-width: 0; }
.qbot-ovField .qbot-settingSelect { width: 100%; max-width: none; height: 34px; }
.qbot-ovField .qbot-input { height: 34px; }
.qbot-ovForm .qbot-ovHint { min-width: 0; margin: 0; color: var(--q-fg-3); font-size: 12px; line-height: 1.55; overflow-wrap: anywhere; }
.qbot-ovForm .qbot-textarea { min-height: 56px; background: var(--q-bg-1); }
/* 编辑已有群时 openid 只读：弱化文字但保持可选中复制 */
.qbot-ovModal .qbot-input:read-only { color: var(--q-fg-2); }
.qbot-ovModal .qbot-modalFoot { border-top: 1px solid var(--q-line-1); }
/* 窄屏：12 栅格塌成单列，避免字段被挤成细条 */
@media (max-width: 640px) {
  .qbot-ovField { grid-column: 1 / -1 !important; }
}

/* ── 详情页：工作区卡片 ───────────────────────────────────────────────── */
.qbot-workspaceCard { min-width: 0; display: flex; flex-direction: column; gap: 8px; padding: 12px 16px; border: 1px solid var(--dsw-alias-border-l1, #eef0f3); border-radius: 8px; background: var(--dsw-alias-bg-module-platform, #f7f8fa); }
.qbot-workspaceCardHead { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; column-gap: 16px; row-gap: 8px; }
.qbot-workspacePath { flex: 1 1 auto; min-width: 0; display: block; padding: 8px 0; color: var(--dsw-alias-label-secondary, #646a73); font: 12px/1.5 ui-monospace, SFMono-Regular, Menlo, monospace; overflow-wrap: anywhere; text-overflow: ellipsis; overflow: hidden; white-space: nowrap; }

/* ── 详情页：运行统计指标卡 ───────────────────────────────────────────── */

/* ── openid 可搜索下拉（归档会话候选）────────────────────────────────── */
.qbot-idPicker { position: relative; min-width: 0; }
/* 菜单挂到 body 并用 fixed 定位，避免被卡片 / 滚动表单裁切；坐标由组件按输入框位置计算 */
.qbot-idPickerMenu { position: fixed; z-index: 10020; box-sizing: border-box; max-height: 240px; overflow-y: auto; padding: 4px; border: 1px solid var(--dsw-alias-border-l2, #e5e6eb); border-radius: 8px; background: var(--dsw-alias-bg-layer-1, #fff); box-shadow: var(--q-shadow-2); }
.qbot-idPickerItem { width: 100%; display: flex; flex-direction: column; gap: 2px; padding: 8px 8px; border: 0; border-radius: 8px; background: transparent; font: inherit; text-align: left; cursor: pointer; }
.qbot-idPickerItem:hover { background: var(--dsw-alias-bg-module-platform, #f2f3f5); }
.qbot-idPickerItem.is-current { background: color-mix(in srgb, var(--q-business, #3370ff) 10%, transparent); }
.qbot-idPickerHead { min-width: 0; display: flex; align-items: center; gap: 8px; }
.qbot-idPickerName { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--dsw-alias-label-primary, #1f2329); font-size: 12px; font-weight: 600; line-height: 1.4; }
.qbot-idPickerId { color: var(--dsw-alias-label-tertiary, #8f959e); font: 500 12px/1.4 ui-monospace, SFMono-Regular, Menlo, monospace; word-break: break-all; }
.qbot-idPickerState { padding: 8px; color: var(--dsw-alias-label-tertiary, #8f959e); font-size: 12px; line-height: 1.5; text-align: center; }

/* ── 响应式 ───────────────────────────────────────────────────────────── */
@media (max-width: 760px) {
  .qbot-emptyView { grid-template-columns: 1fr; }
  .qbot-emptyBrand { display: none; }
.qbot-credentialForm { grid-template-columns: 1fr; }
  .qbot-settingRow, .qbot-workspaceCardHead { grid-template-columns: minmax(0, 1fr); }
  .qbot-settingControl { width: 100%; justify-content: flex-start; min-width: 0; }
  .qbot-settingSelect { max-width: none; }
}
@media (pointer: coarse) {
.qbot-segTabs button { min-height: 44px; }
}

/* ── 定时任务「查看」：执行逻辑流程图 ── */
.qbot-schedDetail { display: flex; flex-direction: column; height: 100%; min-height: 0; box-sizing: border-box; }
.qbot-schedDetailHead { display: flex; align-items: center; gap: 12px; padding: 12px 16px; border-bottom: 1px solid var(--dsw-alias-border-l1, #eef0f3); flex: none; }
.qbot-schedDetailHead h3 { margin: 0; font-size: 16px; font-weight: 600; color: var(--dsw-alias-label-primary, #1f2329); }
.qbot-schedDetailHead p { margin: 2px 0 0; font-size: 12px; color: var(--dsw-alias-label-secondary, #646a73); }
.qbot-schedDetailBody { flex: 1 1 auto; min-height: 0; overflow-y: auto; overscroll-behavior: contain; padding: 16px 16px 20px; }
.qbot-flow { display: flex; flex-direction: column; align-items: stretch; }
.qbot-flowNode { position: relative; border: 1px solid var(--dsw-alias-border-l2, #e5e6eb); border-left: 3px solid var(--dsw-alias-border-l2, #dfe1e5); border-radius: 8px; background: var(--dsw-alias-bg-layer-1, #fff); padding: 12px 12px; }
.qbot-flowTitle { display: flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 600; color: var(--dsw-alias-label-primary, #1f2329); }
.qbot-flowDetail { margin-top: 8px; font-size: 12px; line-height: 1.6; color: var(--dsw-alias-label-secondary, #646a73); overflow-wrap: anywhere; white-space: pre-wrap; }
.qbot-flowDetail .qbot-mono, .qbot-flowDetail code { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; }
.qbot-flowConn { width: 2px; height: 16px; margin: 0 auto; background: var(--dsw-alias-border-l2, #dfe1e5); position: relative; }
.qbot-flowConn::after { content: ""; position: absolute; left: 50%; bottom: -1px; transform: translateX(-50%); border-left: 4px solid transparent; border-right: 4px solid transparent; border-top: 5px solid var(--dsw-alias-border-l2, #dfe1e5); }
.qbot-flowDecision { display: flex; align-items: center; gap: 12px; padding: 8px 12px; border: 1px solid color-mix(in srgb, var(--dsw-alias-state-warn-primary, var(--dsw-alias-state-warn-label, var(--dsw-alias-state-warn-label, #b26a00))) 40%, transparent); border-radius: 8px; background: color-mix(in srgb, var(--dsw-alias-state-warn-primary, var(--dsw-alias-state-warn-label, var(--dsw-alias-state-warn-label, #b26a00))) 8%, var(--dsw-alias-bg-layer-1, #fff)); }
.qbot-flowQ { flex: none; width: 20px; height: 20px; display: grid; place-items: center; border-radius: 50%; color: var(--dsw-alias-state-warn-primary, var(--dsw-alias-state-warn-label, var(--dsw-alias-state-warn-label, #b26a00))); background: color-mix(in srgb, var(--dsw-alias-state-warn-primary, var(--dsw-alias-state-warn-label, var(--dsw-alias-state-warn-label, #b26a00))) 16%, transparent); font-weight: 700; font-size: 12px; }
.qbot-flowDecisionBody { min-width: 0; flex: 1 1 auto; }
.qbot-flowDecisionQ { font-size: 12px; font-weight: 600; color: var(--dsw-alias-label-primary, #1f2329); }
.qbot-flowAnswer { display: inline-flex; align-items: center; margin-top: 4px; padding: 2px 8px; border-radius: 999px; font-size: 12px; font-weight: 600; color: var(--dsw-alias-state-success-primary, #20a162); background: color-mix(in srgb, var(--dsw-alias-state-success-primary, #20a162) 12%, transparent); }
.qbot-flowAnswer.is-no { color: var(--dsw-alias-state-error-primary, #d54941); background: color-mix(in srgb, var(--dsw-alias-state-error-primary, #d54941) 12%, transparent); }
.qbot-flowAnswer.is-warn { color: var(--dsw-alias-state-warn-primary, var(--dsw-alias-state-warn-label, var(--dsw-alias-state-warn-label, #b26a00))); background: color-mix(in srgb, var(--dsw-alias-state-warn-primary, var(--dsw-alias-state-warn-label, var(--dsw-alias-state-warn-label, #b26a00))) 12%, transparent); }

/* ── 宽度自适应（容器查询）─────────────────────────────────────────────────
   右侧面板宽度由用户拖拽决定，视口级 @media 不会随面板变化而触发，
   因此改用容器查询，按「实际可用宽度」响应：
     · qbotpanel  —— 由面板根节点 .qbot-schedPanel 声明，负责面板级留白与字号收敛；
     · schedgroup —— 由分组容器 .qbot-schedGroup 声明，负责单张任务卡内部是并排还是堆叠。
   设置页弹窗（.qbot-modal，固定宽度）未声明容器，保持基础流体布局，
   改用 --qbot-gutter 统一水平留白，因此两种载体下表单与列表的外边缘都对齐。 */
.qbot-schedPanel { container-type: inline-size; container-name: qbotpanel; width: 100%; min-width: 0; }
/* 右侧面板 tab chip 的 QQ 机器人图标：跟随品牌色（已在 :root 定义），深浅色自适应 */

/* 面板收窄：间距同步收敛，工具条与主操作整行铺满 */
@container qbotpanel (max-width: 460px) {
  .qbot-schedRoot { --qbot-gutter: 10px; }
  .qbot-schedToolbar { padding: 8px 12px; }
  .qbot-fieldInline { flex: 1 1 100%; }
  .qbot-schedToolbar .qbot-settingSelect { flex: 1 1 auto; max-width: none; }
  .qbot-schedRefresh { flex: 1 1 auto; }
  .qbot-schedAdd { flex: 1 1 100%; margin-left: 0; }
  .qbot-schedSection { padding: 12px 12px; border-radius: 8px; }
  .qbot-schedGroup { padding-left: 8px; padding-right: 8px; }
  .qbot-schedMeta { gap: 8px 12px; }
  .qbot-schedDetailHead { flex-wrap: wrap; }
  .qbot-schedDetailBody { padding: 12px 12px 16px; }
  .qbot-flowNode, .qbot-flowDecision { padding: 8px 12px; }
  .qbot-schedPresets { gap: 4px; }
  .qbot-ptMutedOpsTop { flex-wrap: wrap; }
  .qbot-ptMutedOpsSpacer { display: none; }
  .qbot-ptJaEmptyOpts { grid-template-columns: minmax(0, 1fr); }
}
@container qbotpanel (max-width: 320px) {
  .qbot-schedSectionDesc { font-size: 12px; }
  .qbot-schedOps { gap: 4px; }
  .qbot-schedOps .qbot-btn { padding: 4px 8px; }
  .qbot-schedMeta { font-size: 12px; }
  .qbot-chip { padding: 2px 8px; font-size: 12px; }
}

/* 面板拉宽：内距与行距同步放大，避免卡片被拉长后内边距反而显得局促。
   表单字段不限宽（max-width:100%）——面板多宽字段就铺多宽，与列表容器左右对齐；
   仅流程图保留 720px 上限（流程图是节点串联，超宽后连线过长反而难读）。
   列表保持单列——任务卡是「内容 + 操作」结构，多列会把操作列压回窄缝。 */
@container qbotpanel (min-width: 640px) {
  .qbot-editRow { max-width: 100%; }
  .qbot-flow { max-width: 720px; }
  .qbot-schedGroup { padding: 12px 16px 8px; }
  .qbot-schedRow { padding: 12px 0; gap: 16px; }
  .qbot-schedMeta { gap: 8px 16px; }
  .qbot-schedSection { padding: 16px clamp(16px, 3%, 20px); }
  .qbot-schedSectionBody { gap: 16px; }
}
@container qbotpanel (min-width: 900px) {
  .qbot-editRow { max-width: 100%; }
}

/* 任务卡自身宽度：正文与操作列并排约需 560px，低于此值改为上下堆叠，
   避免正文被 5 个操作按钮挤成一条窄缝。
   放在面板级查询之后，两种条件同时命中时以「堆叠」为准（更安全的形态）。 */
@container schedgroup (max-width: 560px) {
  .qbot-schedRow { flex-direction: column; align-items: stretch; gap: 8px; }
  .qbot-schedOps { width: 100%; margin-left: 0; justify-content: flex-start; align-self: auto; }
}

/* ── 配置清单（JSON 编辑器弹窗）────────────────────────────────────────── */
.qbot-cmModal { position: relative; width: min(1080px, 100%); height: min(86vh, 820px); }
.qbot-cmBody { flex: 1 1 auto; min-width: 0; min-height: 0; display: grid; grid-template-columns: minmax(0, 1fr) minmax(280px, 34%); gap: 16px; padding: 0 clamp(12px, 2.4%, 20px) 4px; }
.qbot-cmEditorPane, .qbot-cmHelpPane { min-width: 0; min-height: 0; display: flex; flex-direction: column; }
.qbot-cmPaneHead { flex: none; display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 28px; flex-wrap: wrap; }
.qbot-cmPaneHead strong { color: var(--dsw-alias-label-primary, #1f2329); font-size: 13px; font-weight: 700; }
.qbot-cmPaneHeadRight { display: flex; align-items: center; gap: 8px; min-width: 0; flex-wrap: wrap; }
.qbot-cmOkHint { color: var(--dsw-alias-state-success-primary, #2ea121); font-size: 12px; white-space: nowrap; }
.qbot-cmStatus { font-size: 12px; font-weight: 600; padding: 2px 8px; border-radius: 999px; white-space: nowrap; }
.qbot-cmStatus.is-ok { color: var(--dsw-alias-state-success-primary, #2ea121); background: color-mix(in srgb, var(--dsw-alias-state-success-primary, #2ea121) 12%, transparent); }
.qbot-cmStatus.is-error { color: var(--dsw-alias-state-error-primary, #d54941); background: var(--dsw-alias-state-error-bg, #fee9e7); }
.qbot-cmHelpCount { color: var(--dsw-alias-label-tertiary, #8f959e); font-size: 12px; }

/* 编辑器：行号槽 + 等宽文本域，二者行高严格一致（20px）。 */
.qbot-cmCodeWrap { flex: 1 1 auto; min-height: 160px; display: flex; margin-top: 8px; border: 1px solid var(--dsw-alias-border-l2, #e5e6eb); border-radius: 8px; overflow: hidden; background: var(--dsw-alias-bg-layer-1, #fff); }
.qbot-cmGutter { flex: none; width: 46px; padding: 12px 8px 12px 0; overflow: hidden; text-align: right; background: var(--dsw-alias-bg-module-platform, #f7f8fa); border-right: 1px solid var(--dsw-alias-border-l1, #eef0f3); user-select: none; }
.qbot-cmGutter div { height: 20px; line-height: 20px; font: 12px/20px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: var(--dsw-alias-label-tertiary, #8f959e); }
.qbot-cmGutter div.is-err { color: var(--dsw-alias-state-error-primary, #d54941); font-weight: 700; }
.qbot-cmGutter div.is-hit { background: color-mix(in srgb, var(--q-business) 14%, transparent); color: var(--q-business); font-weight: 700; }
.qbot-cmCode { flex: 1 1 auto; min-width: 0; min-height: 0; resize: none; border: 0; outline: 0; padding: 12px 12px; background: transparent; color: var(--dsw-alias-label-primary, #1f2329); font: 12px/20px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; tab-size: 2; white-space: pre; overflow: auto; }
.qbot-cmCode:focus { outline: 0; }

/* 校验结果列表：贴着编辑器下方，最多 4 行高度，超出滚动。 */
.qbot-cmIssues { flex: none; max-height: 104px; margin-top: 8px; display: flex; flex-direction: column; gap: 4px; overflow-y: auto; padding-right: 2px; scrollbar-gutter: stable; }
.qbot-cmIssue { flex: none; display: flex; align-items: baseline; gap: 8px; width: 100%; text-align: left; padding: 4px 8px; border: 1px solid var(--dsw-alias-border-l1, #eef0f3); border-radius: 8px; background: var(--dsw-alias-state-error-bg, #fee9e7); cursor: pointer; }
.qbot-cmIssue:hover { border-color: var(--dsw-alias-state-error-primary, #d54941); }
.qbot-cmIssuePath { flex: none; max-width: 45%; color: var(--dsw-alias-state-error-primary, #d54941); font: 12px/1.5 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-weight: 700; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.qbot-cmIssueMsg { min-width: 0; color: var(--dsw-alias-label-secondary, #646a73); font-size: 12px; line-height: 1.5; overflow-wrap: anywhere; }

/* 右侧帮助面板：搜索框 + 可折叠分组。 */
.qbot-cmSearch { flex: none; width: 100%; height: 32px; margin-top: 8px; }
.qbot-cmHelpScroll { flex: 1 1 auto; min-height: 0; margin-top: 8px; overflow-y: auto; overscroll-behavior: contain; padding-right: 4px; display: flex; flex-direction: column; gap: 8px; scrollbar-gutter: stable; }
/* flex:none 是关键：若允许收缩，分组卡会被压扁且滚动容器永远不出现滚动条。 */
.qbot-cmHelpGroup { flex: none; min-width: 0; border: 1px solid var(--dsw-alias-border-l1, #eef0f3); border-radius: 8px; background: var(--dsw-alias-bg-module-platform, #f7f8fa); overflow: hidden; }
.qbot-cmHelpGroupHead { display: flex; align-items: center; gap: 8px; width: 100%; padding: 8px 12px; border: 0; background: transparent; cursor: pointer; text-align: left; }
.qbot-cmHelpGroupHead strong { min-width: 0; color: var(--dsw-alias-label-primary, #1f2329); font-size: 12px; font-weight: 700; }
.qbot-cmHelpChevron { flex: none; color: var(--q-business); font-size: 12px; }
.qbot-cmHelpGroupCount { margin-left: auto; color: var(--dsw-alias-label-tertiary, #8f959e); font-size: 12px; }
.qbot-cmHelpGroupDesc { margin: 0 12px 4px; color: var(--dsw-alias-label-tertiary, #8f959e); font-size: 12px; line-height: 1.5; }
.qbot-cmHelpFields { display: flex; flex-direction: column; gap: 2px; padding: 0 8px 8px; }
.qbot-cmHelpField { flex: none; min-width: 0; padding: 8px 8px; border-radius: 8px; background: var(--dsw-alias-bg-layer-1, #fff); }
/* 字段帮助条目 = 按钮：点一下在左侧 JSON 里定位并选中该字段 */
.qbot-cmHelpFieldBtn { display: block; width: 100%; border: 0; text-align: left; font: inherit; cursor: pointer; }
.qbot-cmHelpFieldBtn:hover { background: color-mix(in srgb, var(--q-business) 6%, var(--dsw-alias-bg-layer-1, #fff)); }
.qbot-cmHelpFieldBtn:focus-visible { outline: 2px solid color-mix(in srgb, var(--q-business) 45%, transparent); outline-offset: 1px; }
.qbot-cmHelpFieldTop { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.qbot-cmHelpKey { min-width: 0; color: var(--q-business); font: 600 12px/1.5 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.qbot-cmHelpType { flex: none; color: var(--dsw-alias-label-secondary, #646a73); background: var(--dsw-alias-bg-module-platform, #f7f8fa); border: 1px solid var(--dsw-alias-border-l1, #eef0f3); border-radius: 8px; padding: 0 4px; font: 12px/1.6 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; }
.qbot-cmHelpText { margin: 4px 0 0; color: var(--dsw-alias-label-secondary, #646a73); font-size: 12px; line-height: 1.6; overflow-wrap: anywhere; }
/* 字段帮助：限制 / 示例 / 配错后果，逐行对齐，标签定宽不抖动。 */
.qbot-cmHelpLine { display: flex; align-items: baseline; gap: 8px; margin-top: 4px; min-width: 0; }
.qbot-cmHelpTag { flex: none; padding: 2px 8px; border-radius: 8px; font-size: 12px; line-height: 1.6; font-weight: 600; white-space: nowrap; }
.qbot-cmHelpTagRange { color: var(--q-business); background: color-mix(in srgb, var(--q-business) 10%, transparent); }
.qbot-cmHelpTagExample { color: var(--dsw-alias-label-secondary, #646a73); background: var(--dsw-alias-bg-module-platform, #f7f8fa); }
.qbot-cmHelpValue { min-width: 0; color: var(--dsw-alias-label-primary, #1f2329); font: 12px/1.6 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; overflow-wrap: anywhere; }
.qbot-cmHelpNote { display: flex; align-items: baseline; gap: 8px; margin-top: 4px; min-width: 0; }
.qbot-cmHelpNoteTag { flex: none; padding: 2px 8px; border-radius: 8px; color: var(--dsw-alias-state-warning-primary, #d98c00); background: color-mix(in srgb, var(--dsw-alias-state-warning-primary, #ffb400) 12%, transparent); font-size: 12px; line-height: 1.6; font-weight: 600; white-space: nowrap; }
.qbot-cmHelpNoteText { min-width: 0; color: var(--dsw-alias-label-tertiary, #8f959e); font-size: 12px; line-height: 1.6; overflow-wrap: anywhere; }

.qbot-cmFoot { border-top: 1px solid var(--dsw-alias-border-l1, #eef0f3); }
.qbot-cmFootLeft { flex: 1 1 auto; min-width: 0; }
.qbot-footOk { margin: 0; color: var(--dsw-alias-state-success-primary, #2ea121); font-size: 12px; line-height: 1.6; overflow-wrap: anywhere; }
.qbot-cmLoadErr { position: absolute; inset: 0; z-index: 2; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; padding: 24px; text-align: center; color: var(--dsw-alias-state-error-primary, #d54941); background: var(--dsw-alias-bg-layer-1, #fff); font-size: 13px; }
.qbot-cmLoadErr p { margin: 0; overflow-wrap: anywhere; }

/* 窄屏：帮助面板移到编辑器下方，各占约一半高度。 */
@media (max-width: 780px) {
  .qbot-cmBody { grid-template-columns: minmax(0, 1fr); grid-template-rows: minmax(200px, 1fr) minmax(180px, 1fr); }
}

/* ── 频道管理弹窗：与平台能力同一外壳，内部竖向 Tab ─────────────────── */
.qbot-gvModal { width: min(980px, 100%); height: min(84vh, 800px); }
.qbot-gvBody { flex: 1 1 auto; min-width: 0; min-height: 0; overflow: hidden; display: flex; }
.qbot-gvLayout { flex: 1 1 auto; min-width: 0; min-height: 0; display: flex; }
.qbot-gvNav { flex: none; width: 150px; display: flex; flex-direction: column; gap: 4px; padding: 16px 12px; border-right: 1px solid var(--dsw-alias-border-l1, #eef0f3); background: var(--dsw-alias-bg-module-platform, #f7f8fa); overflow-y: auto; overscroll-behavior: contain; }
.qbot-gvNavItem { flex: none; min-width: 0; display: flex; align-items: center; gap: 8px; padding: 8px 12px; border: 1px solid transparent; border-radius: 8px; color: var(--dsw-alias-label-secondary, #646a73); background: transparent; font: inherit; font-size: 12px; text-align: left; cursor: pointer; }
.qbot-gvNavItem:hover { background: var(--dsw-alias-interactive-bg-hover, #eef0f3); }
.qbot-gvNavItem.is-active { border-color: color-mix(in srgb, var(--q-business, #3370ff) 32%, transparent); background: var(--dsw-alias-bg-layer-1, #fff); color: var(--q-business, #3370ff); font-weight: 600; }
.qbot-gvNavIcon { flex: none; width: 18px; text-align: center; font-size: 13px; }
.qbot-gvContent { flex: 1 1 auto; min-width: 0; min-height: 0; padding: 16px 20px 20px; overflow-x: hidden; overflow-y: auto; overscroll-behavior: contain; }
.qbot-gvScope { position: sticky; top: -16px; z-index: 3; display: flex; align-items: center; gap: 8px; min-width: 0; margin: -16px -20px 16px; padding: 8px 20px; border-bottom: 1px solid var(--dsw-alias-border-l1, #eef0f3); background: var(--dsw-alias-bg-layer-1, #fff); }
.qbot-gvScopeDot { flex: none; width: 7px; height: 7px; border-radius: 50%; background: var(--q-business, #3370ff); }
.qbot-gvScopeName { min-width: 0; max-width: 220px; font-size: 12px; font-weight: 600; color: var(--dsw-alias-label-primary, #1f2329); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.qbot-gvScopeId { min-width: 0; color: var(--dsw-alias-label-tertiary, #8f959e); font-size: 12px; overflow-wrap: anywhere; }
.qbot-gvPane { display: flex; flex-direction: column; gap: 12px; min-width: 0; }
.qbot-gvPaneHead strong { display: block; color: var(--dsw-alias-label-primary, #1f2329); font-size: 13px; font-weight: 600; }
.qbot-gvPaneHead p { margin: 4px 0 0; color: var(--dsw-alias-label-secondary, #646a73); font-size: 12px; line-height: 1.6; overflow-wrap: anywhere; }
.qbot-gvPaneActions { display: flex; align-items: center; gap: 12px; min-width: 0; flex-wrap: wrap; }
.qbot-gvCount { flex: 1 1 auto; min-width: 0; color: var(--dsw-alias-label-secondary, #646a73); font-size: 12px; font-variant-numeric: tabular-nums; }
.qbot-gvSearch { flex: 1 1 220px; min-width: 0; max-width: 320px; }
.qbot-gvGuildGrid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 230px), 1fr)); gap: 12px; }
.qbot-gvGuildCard { min-width: 0; display: flex; align-items: center; gap: 12px; padding: 12px; border: 1px solid var(--dsw-alias-border-l2, #e5e6eb); border-radius: 12px; background: var(--dsw-alias-bg-layer-1, #fff); text-align: left; cursor: pointer; transition: border-color .16s ease, background .16s ease; }
.qbot-gvGuildCard:hover { border-color: color-mix(in srgb, var(--q-business, #3370ff) 45%, var(--dsw-alias-border-l2, #e5e6eb)); }
.qbot-gvGuildCard.is-on { border-color: var(--q-business, #3370ff); background: color-mix(in srgb, var(--q-business, #3370ff) 6%, var(--dsw-alias-bg-layer-1, #fff)); }
.qbot-gvGuildAvatar { flex: none; width: 36px; height: 36px; display: grid; place-items: center; border-radius: 8px; background: color-mix(in srgb, var(--q-business, #3370ff) 14%, transparent); color: var(--q-business, #3370ff); font-size: 16px; font-weight: 700; }
.qbot-gvGuildMain { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: 4px; }
.qbot-gvGuildMain strong { min-width: 0; color: var(--dsw-alias-label-primary, #1f2329); font-size: 13px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.qbot-gvGuildMain small { color: var(--dsw-alias-label-secondary, #646a73); font-size: 12px; }
.qbot-gvBadge { flex: none; padding: 2px 8px; border-radius: 999px; background: color-mix(in srgb, var(--q-business, #3370ff) 12%, transparent); color: var(--q-business, #3370ff); font-size: 12px; }
.qbot-gvEmpty { padding: 24px 12px; border: 1px dashed var(--dsw-alias-border-l2, #e5e6eb); border-radius: 8px; color: var(--dsw-alias-label-secondary, #646a73); font-size: 12px; line-height: 1.6; text-align: center; overflow-wrap: anywhere; }
/* 频道列表顶部引导：到开发者中心开启公开服务 / 扫码加入频道 */
.qbot-gvSetup { min-width: 0; display: flex; flex-direction: column; gap: 8px; padding: 12px 16px; border: 1px solid color-mix(in srgb, var(--q-business, #3370ff) 26%, transparent); border-radius: 8px; background: color-mix(in srgb, var(--q-business, #3370ff) 6%, var(--dsw-alias-bg-layer-1, #fff)); }
.qbot-gvSetupHead { display: flex; align-items: center; gap: 8px; }
.qbot-gvSetupIcon { flex: none; color: var(--q-business, #3370ff); font-size: 13px; line-height: 1; }
.qbot-gvSetupHead strong { color: var(--dsw-alias-label-primary, #1f2329); font-size: 13px; font-weight: 600; }
.qbot-gvSetupSteps { margin: 0; padding-left: 20px; display: flex; flex-direction: column; gap: 4px; }
.qbot-gvSetupSteps li { min-width: 0; color: var(--dsw-alias-label-secondary, #646a73); font-size: 12px; line-height: 1.6; overflow-wrap: anywhere; }
.qbot-gvSetupFoot { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px 12px; }
.qbot-gvSetupFoot > span { min-width: 0; color: var(--dsw-alias-label-tertiary, #8f959e); font-size: 12px; line-height: 1.6; overflow-wrap: anywhere; }
.qbot-gvSetupLink { flex: none; color: var(--q-business, #3370ff); font-size: 12px; font-weight: 600; text-decoration: none; white-space: nowrap; }
.qbot-gvSetupLink:hover { text-decoration: underline; }
.qbot-gvInfoGrid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 200px), 1fr)); gap: 12px; }
.qbot-gvInfoCell { min-width: 0; padding: 12px 12px; border: 1px solid var(--dsw-alias-border-l1, #eef0f3); border-radius: 8px; background: var(--dsw-alias-bg-layer-1, #fff); }
.qbot-gvInfoCell.is-wide { grid-column: 1 / -1; }
.qbot-gvInfoLabel { display: block; color: var(--dsw-alias-label-tertiary, #8f959e); font-size: 12px; }
.qbot-gvInfoValue { display: block; margin-top: 4px; color: var(--dsw-alias-label-primary, #1f2329); font-size: 12px; line-height: 1.5; overflow-wrap: anywhere; }
.qbot-gvList { min-width: 0; border: 1px solid var(--dsw-alias-border-l1, #eef0f3); border-radius: 8px; overflow: hidden; }
.qbot-gvListHead { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 8px 12px; border-bottom: 1px solid var(--dsw-alias-border-l1, #eef0f3); background: var(--dsw-alias-bg-module-platform, #f7f8fa); }
.qbot-gvListHead strong { color: var(--dsw-alias-label-primary, #1f2329); font-size: 12px; }
.qbot-gvRow { min-width: 0; display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 8px 12px; border-bottom: 1px solid var(--dsw-alias-border-l1, #eef0f3); }
.qbot-gvRow:last-child { border-bottom: 0; }
.qbot-gvRow.is-button { width: 100%; border-left: 0; border-right: 0; border-top: 0; background: transparent; font: inherit; text-align: left; cursor: pointer; }
.qbot-gvRow.is-button:hover { background: var(--dsw-alias-interactive-bg-hover, #eef0f3); }
.qbot-gvRowMain { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: 4px; }
.qbot-gvRowMain strong { min-width: 0; color: var(--dsw-alias-label-primary, #1f2329); font-size: 12px; overflow-wrap: anywhere; }
.qbot-gvRowMain small { min-width: 0; color: var(--dsw-alias-label-tertiary, #8f959e); font-size: 12px; overflow-wrap: anywhere; }
.qbot-gvRowOps { flex: none; display: flex; align-items: center; gap: 8px; }
.qbot-gvRowOps .qbot-btn { padding: 4px 8px; font-size: 12px; }
.qbot-btnDanger { color: var(--dsw-alias-state-error-primary, #d54941); }
.qbot-btnDanger:hover:not(:disabled) { border-color: var(--dsw-alias-state-error-primary, #d54941); }
.qbot-gvRowMore { flex: none; color: var(--q-business, #3370ff); font-size: 12px; }
.qbot-gvStack { min-width: 0; display: flex; flex-direction: column; gap: 12px; }
.qbot-gvFormRow { min-width: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 150px), 1fr)); gap: 12px; align-items: end; }
.qbot-gvForm { min-width: 0; display: flex; flex-direction: column; gap: 12px; padding: 12px; border: 1px solid var(--dsw-alias-border-l1, #eef0f3); border-radius: 8px; background: color-mix(in srgb, var(--dsw-alias-bg-module-platform, #f7f8fa) 55%, transparent); }
.qbot-gvKwCard { border-color: var(--q-business, #3370ff); border-left-width: 3px; }
.qbot-gvKwCard > .qbot-gvFormHead strong { color: var(--q-business, #3370ff); }
.qbot-gvFormHead strong { color: var(--dsw-alias-label-primary, #1f2329); font-size: 12px; }
.qbot-gvField { min-width: 0; display: flex; flex-direction: column; gap: 4px; }
.qbot-gvFieldLabel { color: var(--dsw-alias-label-secondary, #646a73); font-size: 12px; font-weight: 600; }
.qbot-gvFieldHint { color: var(--dsw-alias-label-tertiary, #8f959e); font-size: 12px; line-height: 1.5; }
.qbot-gvField .qbot-input, .qbot-gvField .qbot-settingSelect { width: 100%; min-width: 0; }
.qbot-gvInputShort { max-width: 220px; }
.qbot-gvCheck { min-width: 0; display: flex; align-items: center; gap: 8px; color: var(--dsw-alias-label-secondary, #646a73); font-size: 12px; }
.qbot-gvFormActions { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.qbot-gvAiLogs { min-width: 0; display: flex; flex-direction: column; gap: 8px; max-height: 320px; overflow-y: auto; }
.qbot-gvAiLog { flex: none; min-width: 0; display: flex; flex-direction: column; gap: 4px; padding: 12px; border: 1px solid var(--dsw-alias-border-l1, #eef0f3); border-radius: 8px; background: var(--dsw-alias-bg-layer-1, #fff); }
.qbot-gvAiLogHead { display: flex; align-items: center; gap: 8px; color: var(--dsw-alias-label-secondary, #646a73); font-size: 12px; }
.qbot-gvAiLevel { flex: none; padding: 2px 8px; border-radius: 8px; background: var(--dsw-alias-interactive-bg-hover, #f2f3f5); color: var(--dsw-alias-label-secondary, #646a73); font-size: 12px; font-weight: 600; }
.qbot-gvAiLevel.is-light { color: var(--dsw-alias-state-warn-label, #b26a00); background: color-mix(in srgb, var(--dsw-alias-state-warn-label, var(--dsw-alias-state-warn-label, #b26a00)) 15%, transparent); }
.qbot-gvAiLevel.is-medium { color: var(--q-business); background: color-mix(in srgb, var(--q-business) 12%, transparent); }
.qbot-gvAiLevel.is-severe { color: var(--q-err, #ec1313); background: color-mix(in srgb, var(--q-err, #ec1313) 12%, transparent); }
.qbot-gvAiLogBody { min-width: 0; color: var(--dsw-alias-label-primary, #1f2329); font-size: 12px; line-height: 1.5; overflow-wrap: anywhere; }
.qbot-gvAiLogMeta { min-width: 0; color: var(--dsw-alias-label-tertiary, #8f959e); font-size: 12px; line-height: 1.5; overflow-wrap: anywhere; }
.qbot-gvDetail { min-width: 0; padding: 12px; border: 1px solid color-mix(in srgb, var(--q-business, #3370ff) 32%, transparent); border-radius: 8px; background: color-mix(in srgb, var(--q-business, #3370ff) 5%, var(--dsw-alias-bg-layer-1, #fff)); }
.qbot-gvDetailHead { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 12px; }
.qbot-gvDetailHead strong { color: var(--dsw-alias-label-primary, #1f2329); font-size: 13px; }
.qbot-gvEventGrid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 240px), 1fr)); gap: 12px; }
.qbot-gvEventCard { min-width: 0; display: flex; flex-direction: column; gap: 8px; padding: 12px; border: 1px solid var(--dsw-alias-border-l1, #eef0f3); border-radius: 8px; background: var(--dsw-alias-bg-layer-1, #fff); }
.qbot-gvEventCard strong { color: var(--dsw-alias-label-primary, #1f2329); font-size: 12px; }
.qbot-gvEventCard code { color: var(--q-business, #3370ff); font-size: 12px; }
.qbot-gvEventFields { display: flex; align-items: center; gap: 4px; flex-wrap: wrap; }
.qbot-gvEventLabel { color: var(--dsw-alias-label-tertiary, #8f959e); font-size: 12px; }
.qbot-gvEventField { padding: 2px 8px; border-radius: 8px; background: var(--dsw-alias-bg-module-platform, #f7f8fa); color: var(--dsw-alias-label-secondary, #646a73); font-size: 12px; }
/* 事件说明页：频道 OpenAPI 全量速查（按用途分组，方法与路径同时展示） */
.qbot-gvDocIntro { min-width: 0; padding: 8px 12px; border: 1px solid color-mix(in srgb, var(--q-business, #3370ff) 24%, transparent); border-radius: 8px; background: color-mix(in srgb, var(--q-business, #3370ff) 5%, var(--dsw-alias-bg-layer-1, #fff)); color: var(--dsw-alias-label-secondary, #646a73); font-size: 12px; line-height: 1.6; overflow-wrap: anywhere; }
.qbot-gvDocGroups { display: flex; flex-direction: column; gap: 12px; min-width: 0; }
.qbot-gvDocGroup { min-width: 0; padding: 12px; border: 1px solid var(--dsw-alias-border-l1, #eef0f3); border-radius: 8px; background: var(--dsw-alias-bg-layer-1, #fff); }
.qbot-gvDocGroupHead { display: flex; align-items: center; gap: 8px; min-width: 0; margin-bottom: 12px; }
.qbot-gvDocGroupHead strong { min-width: 0; color: var(--dsw-alias-label-primary, #1f2329); font-size: 12px; font-weight: 600; }
.qbot-gvDocGroupHead span { flex: none; min-width: 20px; padding: 2px 8px; border-radius: 8px; background: var(--dsw-alias-bg-module-platform, #f7f8fa); color: var(--dsw-alias-label-tertiary, #8f959e); font-size: 12px; text-align: center; }
.qbot-gvDocGrid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 245px), 1fr)); gap: 8px; min-width: 0; }
.qbot-gvDocCard { min-width: 0; display: flex; flex-direction: column; gap: 8px; padding: 8px 12px; border: 1px solid var(--dsw-alias-border-l1, #eef0f3); border-radius: 8px; background: var(--dsw-alias-bg-module-platform, #f7f8fa); }
.qbot-gvDocCardTop { display: flex; align-items: flex-start; gap: 8px; min-width: 0; }
.qbot-gvDocMethod { flex: none; min-width: 45px; padding: 2px 4px; border-radius: 8px; font-size: 12px; font-weight: 700; line-height: 1.5; text-align: center; letter-spacing: .2px; }
.qbot-gvDocMethod.is-get { color: var(--q-business, #3370ff); background: color-mix(in srgb, var(--q-business, #3370ff) 12%, transparent); }
.qbot-gvDocMethod.is-post { color: var(--q-business); background: color-mix(in srgb, var(--q-business) 12%, transparent); }
.qbot-gvDocMethod.is-patch { color: var(--dsw-alias-state-warn-label, #b26a00); background: color-mix(in srgb, var(--dsw-alias-state-warn-label, var(--dsw-alias-state-warn-label, #b26a00)) 15%, transparent); }
.qbot-gvDocMethod.is-put { color: var(--q-business, #3370ff); background: color-mix(in srgb, var(--q-business, #3370ff) 12%, transparent); }
.qbot-gvDocMethod.is-delete { color: var(--q-err, #ec1313); background: color-mix(in srgb, var(--q-err, #ec1313) 12%, transparent); }
.qbot-gvDocPath { min-width: 0; color: var(--dsw-alias-label-primary, #1f2329); font-size: 12px; line-height: 1.5; overflow-wrap: anywhere; }
.qbot-gvDocDesc { min-width: 0; color: var(--dsw-alias-label-secondary, #646a73); font-size: 12px; line-height: 1.5; overflow-wrap: anywhere; }
.qbot-gvDocNotes { display: flex; align-items: center; gap: 4px; flex-wrap: wrap; min-width: 0; }
.qbot-gvDocNote { padding: 2px 4px; border: 1px solid var(--dsw-alias-border-l1, #eef0f3); border-radius: 8px; background: var(--dsw-alias-bg-layer-1, #fff); color: var(--dsw-alias-label-tertiary, #8f959e); font-size: 12px; line-height: 1.5; overflow-wrap: anywhere; }
.qbot-gvDocSectionTitle { min-width: 0; margin-top: 4px; color: var(--dsw-alias-label-primary, #1f2329); font-size: 12px; font-weight: 600; }
/* 接口权限：每个接口一行的表格式清单（auth_status=1 才是已授权）。 */
.qbot-gvPermBar { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; min-width: 0; color: var(--dsw-alias-label-secondary, #646a73); font-size: 12px; }
.qbot-gvPermTable { min-width: 0; border: 1px solid var(--dsw-alias-border-l1, #eef0f3); border-radius: 8px; overflow: hidden; background: var(--dsw-alias-bg-layer-1, #fff); }
.qbot-gvPermHead, .qbot-gvPermRow { display: grid; grid-template-columns: 58px minmax(0, 1.25fr) minmax(0, 1fr) 72px; align-items: center; gap: 12px; min-width: 0; padding: 8px 12px; }
.qbot-gvPermHead { background: var(--dsw-alias-bg-module-platform, #f7f8fa); color: var(--dsw-alias-label-tertiary, #8f959e); font-size: 12px; font-weight: 600; }
.qbot-gvPermRow + .qbot-gvPermRow { border-top: 1px solid var(--dsw-alias-border-l1, #eef0f3); }
.qbot-gvPermRow:hover { background: var(--dsw-alias-bg-module-platform, #f7f8fa); }
.qbot-gvPermPath { min-width: 0; color: var(--dsw-alias-label-primary, #1f2329); font-size: 12px; line-height: 1.5; overflow-wrap: anywhere; }
.qbot-gvPermDesc { min-width: 0; color: var(--dsw-alias-label-secondary, #646a73); font-size: 12px; line-height: 1.5; overflow-wrap: anywhere; }
.qbot-gvPermState { justify-self: start; flex: none; padding: 2px 8px; border-radius: 999px; font-size: 12px; line-height: 1.5; white-space: nowrap; }
.qbot-gvPermState.is-ok { color: var(--dsw-alias-state-success-color, #27855b); background: color-mix(in srgb, var(--dsw-alias-state-success-color, #27855b) 12%, transparent); }
.qbot-gvPermState.is-no { color: var(--dsw-alias-state-error-primary, #d54941); background: color-mix(in srgb, var(--dsw-alias-state-error-primary, #d54941) 10%, transparent); }
.qbot-gvPermRaw { min-width: 0; }
.qbot-gvPermRaw summary { cursor: pointer; color: var(--dsw-alias-label-tertiary, #8f959e); font-size: 12px; }
.qbot-gvPermRaw pre { max-height: 260px; margin: 8px 0 0; padding: 12px; overflow: auto; border: 1px solid var(--dsw-alias-border-l1, #eef0f3); border-radius: 8px; background: var(--dsw-alias-bg-module-platform, #f7f8fa); font-size: 12px; line-height: 1.5; }
@media (max-width: 560px) {
  .qbot-gvPermHead, .qbot-gvPermRow { grid-template-columns: 48px minmax(0, 1fr) 68px; }
  .qbot-gvPermHead span:nth-child(3), .qbot-gvPermDesc { display: none; }
}
/* 二级弹窗（子频道 / 身份组编辑）：盖在主弹窗内容之上 */
.qbot-gvSubOverlay { position: fixed; inset: 0; z-index: 10006; display: flex; align-items: center; justify-content: center; padding: 24px; background: color-mix(in srgb, var(--q-fg-1, #0f1115) 42%, transparent); }
.qbot-gvSubModal { width: min(520px, 100%); max-height: min(86vh, 720px); overflow-y: auto; overscroll-behavior: contain; border: 1px solid var(--dsw-alias-border-l2, #e5e6eb); border-radius: 12px; background: var(--dsw-alias-bg-layer-1, #fff); box-shadow: var(--q-shadow-3); }
.qbot-gvSubModal > .qbot-modalHead { position: sticky; top: 0; z-index: 2; background: var(--dsw-alias-bg-layer-1, #fff); }
/* 二级弹窗内的吸顶提示：盖在滚动内容之上，5 秒自动消失（由组件定时器控制）。 */
.qbot-gvSubModal > .qbot-gvForm { margin: 16px; }
/* 子 Tab（内容管理 / AI 接管） */
.qbot-gvSubTabs { display: flex; align-items: center; gap: 4px; flex-wrap: wrap; padding: 4px; border-radius: 8px; background: var(--dsw-alias-bg-module-platform, #f7f8fa); }
.qbot-gvSubTab { flex: none; padding: 8px 12px; border: 0; border-radius: 8px; background: transparent; color: var(--dsw-alias-label-secondary, #646a73); font: inherit; font-size: 12px; cursor: pointer; }
.qbot-gvSubTab:hover { background: var(--dsw-alias-interactive-bg-hover, #eef0f3); }
.qbot-gvSubTab.is-on { background: var(--dsw-alias-bg-layer-1, #fff); color: var(--q-business, #3370ff); font-weight: 600; box-shadow: var(--q-shadow-1); }
/* 颜色选择器 + 十进制 ARGB */
.qbot-gvColorRow { display: flex; align-items: center; gap: 8px; min-width: 0; }
.qbot-gvColorPick { flex: none; width: 44px; height: 34px; padding: 2px; border: 1px solid var(--dsw-alias-border-l2, #e5e6eb); border-radius: 8px; background: var(--dsw-alias-bg-layer-1, #fff); cursor: pointer; }
.qbot-gvColorNum { flex: 1 1 auto; min-width: 0; }
/* ID 输入框（datalist 下拉 + 手动粘贴） */
.qbot-gvIdInput { min-width: 0; display: flex; flex-direction: column; }
.qbot-gvIdInput .qbot-input { width: 100%; min-width: 0; }
/* 接口返回 JSON 展示框 */
.qbot-gvResult { min-width: 0; max-height: 260px; overflow: auto; overscroll-behavior: contain; border: 1px solid var(--dsw-alias-border-l1, #eef0f3); border-radius: 8px; background: var(--dsw-alias-bg-module-platform, #f7f8fa); }
.qbot-gvResult pre { margin: 0; padding: 12px; color: var(--dsw-alias-label-secondary, #646a73); font: 12px/1.6 ui-monospace, SFMono-Regular, Menlo, monospace; overflow-wrap: anywhere; }
/* 发消息回执 + 排查说明 */
.qbot-gvReceiptOk, .qbot-gvReceiptWarn { display: flex; flex-direction: column; gap: 4px; font-size: 12px; line-height: 1.6; overflow-wrap: anywhere; }
.qbot-gvReceiptOk code { color: var(--dsw-alias-label-primary, #1f2329); font: 12px/1.6 ui-monospace, SFMono-Regular, Menlo, monospace; }
.qbot-gvReceiptOk span { color: var(--dsw-alias-label-secondary, #646a73); }
.qbot-gvReceiptWarn { color: var(--dsw-alias-state-warning-primary, #d8961b); }
.qbot-gvRawDetails { min-width: 0; font-size: 12px; color: var(--dsw-alias-label-secondary, #646a73); }
.qbot-gvRawDetails summary { cursor: pointer; }
.qbot-gvRawDetails pre { margin: 8px 0 0; padding: 12px; border-radius: 8px; background: var(--dsw-alias-bg-module-platform, #f7f8fa); color: var(--dsw-alias-label-secondary, #646a73); font: 12px/1.6 ui-monospace, SFMono-Regular, Menlo, monospace; overflow: auto; overflow-wrap: anywhere; }
.qbot-gvTip { background: color-mix(in srgb, var(--dsw-alias-state-info-bg, #e8f3ff) 40%, transparent); }
.qbot-gvTip p { margin: 0; font-size: 12px; line-height: 1.6; color: var(--dsw-alias-label-secondary, #646a73); overflow-wrap: anywhere; }
@media (max-width: 640px) {
  .qbot-gvNav { width: 112px; padding: 12px 8px; }
  .qbot-gvContent { padding: 16px 12px 20px; }
  .qbot-gvScope { margin: -16px -12px 16px; padding: 8px 12px; }
  .qbot-ptNav { width: 130px; padding: 12px 8px; }
  .qbot-ptNavItem { padding: 8px 8px; font-size: 12px; }
  .qbot-ptContent { padding: 16px 12px 20px; }
  .qbot-ptItemGrid { grid-template-columns: minmax(0, 1fr); }
}

/* ── AI 执行记录（群聊管理 / 频道管理共用；触发在 agent 聊天里） ── */
/* 不设固定高度 / 不建嵌套滚动：整块跟着弹窗右侧内容一起滚，避免鼠标停在这里时滚轮被吞。 */
.qbot-aiPanel { display: flex; flex-direction: column; min-width: 0; gap: 12px; }
.qbot-aiHead { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; flex: none; }
.qbot-aiHead strong { display: block; font-size: 16px; color: var(--dsw-alias-label-primary, #1f2329); }
.qbot-aiSub { margin: 4px 0 0; color: var(--dsw-alias-label-secondary, #646a73); font-size: 12px; line-height: 1.5; }
.qbot-aiDisclaimer { flex: none; margin: 0; padding: 8px 12px; border: 1px solid var(--dsw-alias-border-l1, #eef0f3); border-radius: 8px; background: var(--dsw-alias-bg-module-platform, #f7f8fa); color: var(--dsw-alias-label-secondary, #646a73); font-size: 12px; line-height: 1.5; }
.qbot-aiBody { min-height: 120px; min-width: 0; padding: 16px; border: 1px solid var(--dsw-alias-border-l1, #eef0f3); border-radius: 12px; background: var(--dsw-alias-bg-module-platform, #f7f8fa); }
/* 时间轴：左列时间 → 中间轴线/状态节点 → 右列事件卡（空状态也占一行）。 */
.qbot-aiTimeline { min-width: 0; display: flex; flex-direction: column; gap: 12px; }
.qbot-aiTlRow { min-width: 0; display: grid; grid-template-columns: minmax(74px, 96px) 18px minmax(0, 1fr); align-items: stretch; }
.qbot-aiTlTime { padding-top: 12px; text-align: right; color: var(--dsw-alias-label-tertiary, #8f959e); font-size: 12px; line-height: 1.5; overflow-wrap: anywhere; }
.qbot-aiTlNode { position: relative; display: flex; justify-content: center; }
.qbot-aiTlNode::before { content: ""; position: relative; z-index: 1; width: 9px; height: 9px; margin-top: 16px; border-radius: 50%; background: var(--dsw-alias-state-success-primary, #27855b); box-shadow: 0 0 0 3px var(--dsw-alias-bg-module-platform, #f7f8fa); }
.qbot-aiTlNode::after { content: ""; position: absolute; top: 21px; bottom: -12px; left: 50%; width: 1px; transform: translateX(-50%); background: var(--dsw-alias-border-l2, #e5e6eb); }
.qbot-aiTlRow:last-child .qbot-aiTlNode::after { display: none; }
.qbot-aiTlRow.is-fail .qbot-aiTlNode::before { background: var(--dsw-alias-state-error-primary, #d54941); }
.qbot-aiTlRow.is-empty .qbot-aiTlNode::before { background: var(--dsw-alias-border-l2, #e5e6eb); }
.qbot-aiTlContent { min-width: 0; }
.qbot-aiEmpty { margin: 0; padding: 16px 16px; border: 1px dashed var(--dsw-alias-border-l2, #e5e6eb); border-radius: 8px; background: var(--dsw-alias-bg-layer-1, #fff); color: var(--dsw-alias-label-tertiary, #8f959e); font-size: 12px; line-height: 1.6; overflow-wrap: anywhere; }
.qbot-aiLog { min-width: 0; display: flex; flex-direction: column; gap: 8px; padding: 12px 12px; border: 1px solid var(--dsw-alias-border-l1, #eef0f3); border-left: 3px solid var(--dsw-alias-state-success-primary, #27855b); border-radius: 8px; background: var(--dsw-alias-bg-layer-1, #fff); }
.qbot-aiLog.is-fail { border-left-color: var(--dsw-alias-state-error-primary, #d54941); }
.qbot-aiLogHead { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.qbot-aiLogState { margin-left: auto; color: var(--dsw-alias-label-secondary, #646a73); font-size: 12px; font-weight: 600; }
.qbot-aiLog.is-fail .qbot-aiLogState { color: var(--dsw-alias-state-error-primary, #d54941); }
.qbot-aiSrc { padding: 2px 8px; border-radius: 8px; font-size: 12px; line-height: 1.5; color: var(--dsw-alias-label-secondary, #646a73); background: var(--dsw-alias-bg-module-platform, #f7f8fa); }
.qbot-aiSrc.is-local { color: var(--dsw-alias-state-success-color, #27855b); }
.qbot-aiSrc.is-llm { color: var(--q-business, #3370ff); }
.qbot-aiSrc.is-cache { color: var(--dsw-alias-state-warn-label, #b26a00); }
.qbot-aiLogAction { color: var(--dsw-alias-label-primary, #1f2329); font-size: 12px; font-weight: 600; }
.qbot-aiLogText { color: var(--dsw-alias-label-secondary, #646a73); font-size: 12px; line-height: 1.5; overflow-wrap: anywhere; white-space: pre-wrap; }
.qbot-aiBubble { min-width: 0; padding: 8px 12px; border-radius: 8px; background: var(--dsw-alias-bg-module-platform, #f7f8fa); color: var(--dsw-alias-label-primary, #1f2329); font-size: 12px; line-height: 1.6; overflow-wrap: anywhere; white-space: pre-wrap; }
.qbot-aiLogTarget { color: var(--dsw-alias-label-tertiary, #8f959e); font-size: 12px; overflow-wrap: anywhere; }
.qbot-aiUsage { display: flex; align-items: baseline; gap: 8px; flex: none; padding-top: 8px; border-top: 1px solid var(--dsw-alias-border-l1, #eef0f3); color: var(--dsw-alias-label-tertiary, #8f959e); font-size: 12px; }
.qbot-aiUsage > span:first-child { font-weight: 600; }
@media (max-width: 640px) {
  .qbot-aiLogHead { gap: 8px; }
  .qbot-aiTlRow { grid-template-columns: minmax(56px, 72px) 14px minmax(0, 1fr); }
  .qbot-aiTlTime { font-size: 12px; }
}

/* ═══ 机器人管理控制台弹窗（左菜单 + 右内容 + 运营大屏） ═══════════════════ */
/* 弹窗宽高联动缩放：以 1120:860（≈1.3:1）为基准比例，窗口任一维变小时宽高一起等比收小，大屏则封顶不再放大。 */
/* 顶部悬浮提示：绝对定位、脱离文档流，出现/消失不挤压内容，避免抖动；层级高于内容区与内部弹窗。 */
/* 一级：分区标题——小号灰字、字距拉开、左侧色条 */
/* 二级：能力项——正常字号、带图标、缩进一级 */
/* 运营总览：单屏自适应，压缩留白让所有区块一屏放得下，不出现外层滚动条。 */
/* 归档/配置清单：内容区切换为定高 flex 列，让内嵌弹窗跟随外框高度、内部自行滚动。 */
/* 右侧顶部横向子 tab：替代原来左侧竖排的子菜单，定高 flex 列的直接子元素需 flex:none。 */
.qbot-consoleMetricGrid { flex: none; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; margin-bottom: 12px; }
/* 概览 KPI：四个数字靠列间距 + 字号分区，无卡片、无边框、无彩色竖条 */
.qbot-consoleMetric { min-width: 0; min-height: 92px; display: flex; flex-direction: column; gap: 4px; padding: 12px 0 8px; }
.qbot-consoleMetricLabel { min-width: 0; color: var(--dsw-alias-label-secondary, #646a73); font-size: 12px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.qbot-consoleMetricValue { color: var(--dsw-alias-label-primary, #1f2329); font-size: 24px; line-height: 1.4; font-weight: 700; font-variant-numeric: tabular-nums; letter-spacing: -.01em; }
.qbot-consoleMetricSub { min-height: 13px; color: var(--dsw-alias-label-tertiary, #8f959e); font-size: 12px; line-height: 1.4; }
.qbot-consoleChart { min-width: 0; padding: 12px 16px; border: 1px solid var(--dsw-alias-border-l1, #eef0f3); border-radius: 12px; background: var(--dsw-alias-bg-layer-1, #fff); }
/* 运营总览：状态横幅 + 带刻度的趋势 + 构成环 + 运行信息，纯查看无操作按钮。 */
.qbot-ovChartHead { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; margin-bottom: 12px; }
.qbot-ovChartHead > div { min-width: 0; display: flex; flex-direction: column; gap: 4px; }
.qbot-ovChartHead strong { color: var(--dsw-alias-label-primary, #1f2329); font-size: 13px; font-weight: 600; }
.qbot-ovChartHead > div span { color: var(--dsw-alias-label-tertiary, #8f959e); font-size: 12px; }
/* 运营总览：消息归档分类 / 来源 / 月份分布 */
/* 配置分区平铺：去掉卡片外壳，表单直接清单显示。 */
/* 控制台内嵌的独立弹窗类组件：剥掉自己的遮罩与定高外壳，作为内容区面板留在弹窗内。 */
/* 内容区由左侧菜单切换，内嵌面板自带的关闭按钮一律不显示 */
/* 控制台内弹出的二级弹窗：脱离内容区滚动裁切，层级高于控制台本体 */
/* fill 模式：外框定高，内嵌弹窗铺满；隐藏自带头部(顶部描述重复)与归档底部按钮，
   让内部列表/编辑器各自滚动，样式与外框一致(去掉卡片边框与圆角)。 */
/* 单一滚动：内容区是唯一滚动容器，内层不再各建滚动区吞掉滚轮。 */
/* 非 fill 视图：内层任何滚动区都允许滚动链，滚轮滚到边界后交给内容区，避免被 contain 吞掉。 */
/* 带 max-height 的内部小滚动区（成员/禁言名单、结果区、日志）改为可滚动链，滚轮滚到边界后交给内容区。 */
/* fill 模式例外：归档/配置清单在定高容器内自行滚动，恢复其内层的 overflow 与滚动链隔离。 */
/* 内嵌模式下，导航由控制台左侧树接管，隐藏组件自带导航。
   群聊的入群审批 / 群规审核沿用各自组件内部的 subNav（与旧版弹窗一致），故不隐藏 qbot-ptSubNav。 */
@container qbotpanel (max-width: 720px) {
  .qbot-consoleMetricGrid { grid-template-columns: repeat(2, minmax(0, 1fr)); justify-content: stretch; }
}
/* ═══════════════════════════════════════════════════════════════════════════
 * 左右分栏骨架（设置页主体）：左栏导航 + 右栏内容。
 * 这里是整个设置界面的地基，改之前确认所有子界面都是"右栏里的一个视图"，
 * 不再有遮罩弹窗。
 * ═══════════════════════════════════════════════════════════════════════════ */
.qbot-split { display: flex; align-items: flex-start; gap: 20px; min-width: 0; }

/* ── 左栏 ── */
.qbot-side { flex: 0 0 216px; min-width: 0; display: flex; flex-direction: column; gap: 16px; padding-right: 16px; border-right: 1px solid var(--dsw-alias-border-l1, #eef0f3); }
.qbot-sideGroup { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.qbot-sideHead { padding: 4px 8px 4px; color: var(--dsw-alias-label-tertiary, #8f959e); font-size: 12px; font-weight: 600; letter-spacing: .06em; }
.qbot-sideRow { display: flex; align-items: center; gap: 8px; width: 100%; min-width: 0; padding: 8px 8px; border: 0; border-radius: 8px; background: transparent; color: var(--dsw-alias-label-primary, #1f2329); font: inherit; font-size: 13px; line-height: 20px; text-align: left; cursor: pointer; }
.qbot-sideRow:hover { background: var(--dsw-alias-interactive-bg-hover, #f2f3f5); }
.qbot-sideRow:focus-visible { outline: 2px solid var(--q-business, #3370ff); outline-offset: -2px; }
.qbot-sideRow.is-active { background: color-mix(in srgb, var(--q-business, #3370ff) 10%, transparent); color: var(--q-business, #3370ff); font-weight: 600; }
.qbot-sideDot { flex: none; display: inline-grid; place-items: center; width: 8px; height: 8px; border-radius: 50%; background: var(--dsw-alias-label-tertiary, #8f959e); font-size: 12px; line-height: 1; }
.qbot-sideLabel { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.qbot-sideChip { flex: none; margin-left: auto; padding: 0 8px; border: 1px solid var(--dsw-alias-border-l2, #e5e6eb); border-radius: 999px; color: var(--dsw-alias-label-tertiary, #8f959e); font-size: 12px; line-height: 16px; font-weight: 500; }
.qbot-sideRowAdd { color: var(--dsw-alias-label-secondary, #646a73); }
.qbot-sideRowAdd .qbot-sideDot { width: 16px; height: 16px; border-radius: 8px; background: var(--dsw-alias-bg-module-platform, #f2f3f5); color: var(--dsw-alias-label-secondary, #646a73); font-size: 12px; }

/* ── 配置页：常用（常驻）+ 更多（分组，常驻展开）+ 两张卡片 ── */
.qbot-configPage { display: flex; flex-direction: column; gap: 16px; min-width: 0; }
/* 「更多」的四组原来是 <details> 折叠：不点开就看不见，等于把半页配置藏起来。
   现在一律展开，标题只当分组标签——所以没有指针、悬停和三角，别暗示能点。 */
.qbot-moreGroups { display: flex; flex-direction: column; min-width: 0; }
.qbot-moreGroup { min-width: 0; padding: 8px 0 0; border-top: .5px solid var(--q-line-2); }
.qbot-moreGroupHead { display: flex; align-items: baseline; gap: 8px; padding: 8px 0 4px; }
.qbot-moreGroupHead strong { font: var(--q-fs-13); font-weight: 500; color: var(--q-fg-1); }
.qbot-moreGroupHead span { font: var(--q-fs-12); color: var(--q-fg-3); }
.qbot-inlineActions { display: flex; align-items: center; gap: 8px; min-width: 0; }
.qbot-emptyHint { padding: 12px 8px; color: var(--dsw-alias-label-tertiary, #8f959e); font-size: 12px; }

/* ── 右栏 ── */
/* 功能菜单：右栏顶部一排横向标签（左栏只留机器人列表）。
   定高 34 + 下方 1px 线（页头之外唯一的横向容器线）；选中 = 品牌色文字 + 2px 下划线。 */
.qbot-tabs { display: flex; align-items: stretch; gap: 2px; min-width: 0; min-height: 34px; flex-wrap: nowrap; overflow-x: auto; overscroll-behavior-x: contain; padding: 0; border-bottom: 1px solid var(--dsw-alias-border-l1, #eef0f3); margin-bottom: 0; scrollbar-width: none; }
.qbot-tabs::-webkit-scrollbar { display: none; }
.qbot-tab { flex: none; position: relative; display: inline-flex; align-items: center; padding: 8px 12px; border: 0; background: transparent; color: var(--dsw-alias-label-secondary, #646a73); font: inherit; font-size: 13px; line-height: 18px; white-space: nowrap; cursor: pointer; }
.qbot-tab:hover { color: var(--dsw-alias-label-primary, #1f2329); }
.qbot-tab:focus-visible { outline: 2px solid var(--q-business, #3370ff); outline-offset: -2px; }
.qbot-tab.is-active { color: var(--q-business, #3370ff); background: transparent; font-weight: 600; }
.qbot-tab.is-active::after { content: ""; position: absolute; left: 6px; right: 6px; bottom: -1px; height: 2px; background: var(--q-business, #3370ff); }

.qbot-main { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: 12px; }
.qbot-mainBody { min-width: 0; display: flex; flex-direction: column; gap: 12px; }
.qbot-pane { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.qbot-paneBody { min-width: 0; }

/* 内嵌面板：原本的弹窗组件放进右栏后，去掉遮罩与浮层外观，只留内容本体 */
.qbot-embedShell { display: flex; min-width: 0; }
.qbot-modal.is-embedded { position: static; inset: auto; width: 100%; max-width: none; max-height: none; box-shadow: none; transform: none; border: 0; }

/* 设置导航图标（settings.section.icon 槽位内容） */
.qbot-navGlyph { width: 18px; height: 18px; color: currentColor; }

/* ── 概览 ── */
/* 节奏统一：KPI 组 → 趋势卡 → 事实行 之间恒为 16px；事实行固定 5 列，不再 auto-fit 换行。 */
.qbot-ovPane { display: flex; flex-direction: column; gap: 16px; min-width: 0; }
.qbot-ovTrendCard { min-width: 0; }
.qbot-ovFactsRow { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 12px 20px; min-width: 0; }
.qbot-ovFact { min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.qbot-ovFact span { color: var(--dsw-alias-label-tertiary, #8f959e); font-size: 12px; }
.qbot-ovFact strong { min-width: 0; overflow: hidden; color: var(--dsw-alias-label-primary, #1f2329); font-size: 13px; font-weight: 600; text-overflow: ellipsis; white-space: nowrap; }
/* 重点事实高亮：状态类取值带颜色 + 小圆点（连接 / 启用 / 错误 / 最近错误），扫一眼就能找到异常 */
.qbot-ovFact[data-tone="success"] strong { color: var(--q-ok); }
.qbot-ovFact[data-tone="warning"] strong { color: var(--q-warn); }
.qbot-ovFact[data-tone="error"] strong { color: var(--q-err); }
.qbot-ovFact[data-tone="success"] strong::before,
.qbot-ovFact[data-tone="warning"] strong::before,
.qbot-ovFact[data-tone="error"] strong::before {
  content: ""; display: inline-block; width: 6px; height: 6px; margin-right: 8px; border-radius: 50%;
  background: currentColor; vertical-align: 1px;
}
@container qbotpanel (max-width: 900px) { .qbot-ovFactsRow { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
@container qbotpanel (max-width: 560px) { .qbot-ovFactsRow { grid-template-columns: repeat(2, minmax(0, 1fr)); } }

/* 概览 v2：8 个指标卡 → 趋势卡（含汇总条）→ 运行/配置双卡 → 群缓冲明细。
   指标卡与普通卡片同规格（细边框 + 12 圆角），不再是一排裸数字。 */
.qbot-ovPane .qbot-consoleMetricGrid { grid-template-columns: repeat(4, minmax(0, 1fr)); }
.qbot-ovPane .qbot-consoleMetric { padding: 16px; border: 1px solid var(--dsw-alias-border-l1, #eef0f3); border-radius: 12px; background: var(--dsw-alias-bg-layer-1, #fff); }
.qbot-consoleMetric[data-tone="success"] .qbot-consoleMetricValue { color: var(--q-ok); }
.qbot-consoleMetric[data-tone="warning"] .qbot-consoleMetricValue { color: var(--q-warn); }
.qbot-consoleMetric[data-tone="error"] .qbot-consoleMetricValue { color: var(--q-err); }
.qbot-ovChartStats { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px 16px; margin-top: 10px; padding-top: 10px; border-top: 1px solid var(--dsw-alias-border-l1, #eef0f3); }
.qbot-ovCards { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 12px; min-width: 0; }
.qbot-ovCard { min-width: 0; display: flex; flex-direction: column; gap: 10px; padding: 12px 16px; border: 1px solid var(--dsw-alias-border-l1, #eef0f3); border-radius: 12px; background: var(--dsw-alias-bg-layer-1, #fff); }
.qbot-ovCardHead strong { color: var(--dsw-alias-label-primary, #1f2329); font-size: 13px; font-weight: 700; }
.qbot-ovCardFacts { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 10px 16px; }
.qbot-ovHint { margin: 0; color: var(--dsw-alias-label-tertiary, #8f959e); font-size: 12px; line-height: 1.6; }
/* 群活跃排行：主行（序号 + 名称 + 范围标签 + 计数）+ 副行（三类拆分 + 最近活跃） */
.qbot-ovRank { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 10px; }
.qbot-ovRankRow { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.qbot-ovRankMain { display: flex; align-items: center; gap: 8px; min-width: 0; }
.qbot-ovRankNo { flex: none; width: 20px; height: 20px; display: inline-flex; align-items: center; justify-content: center; border-radius: 6px; background: var(--dsw-alias-bg-l2, #f2f3f5); color: var(--dsw-alias-label-secondary, #646a73); font-size: 11px; font-weight: 700; }
.qbot-ovRankRow:first-child .qbot-ovRankNo { background: var(--qbot-blue, #3370ff); color: #fff; }
.qbot-ovRankName { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--dsw-alias-label-primary, #1f2329); font-size: 12px; }
.qbot-ovRankTag { flex: none; color: var(--dsw-alias-label-tertiary, #8f959e); font-size: 11px; }
.qbot-ovRankCount { flex: none; color: var(--dsw-alias-label-primary, #1f2329); font-size: 13px; font-variant-numeric: tabular-nums; }
.qbot-ovRankMeta { padding-left: 28px; color: var(--dsw-alias-label-tertiary, #8f959e); font-size: 11px; line-height: 1.4; overflow-wrap: anywhere; }
.qbot-ovEmpty { padding: 8px 0; color: var(--dsw-alias-label-tertiary, #8f959e); font-size: 12px; }
.qbot-ovCardHead { align-items: baseline; gap: 8px; }
.qbot-ovCardHead span { color: var(--dsw-alias-label-tertiary, #8f959e); font-size: 11px; font-weight: 400; }
.qbot-ovCompose { display: flex; flex-direction: column; gap: 12px; }
.qbot-ovStackBlock { display: flex; flex-direction: column; gap: 6px; }
.qbot-ovStackTitle { color: var(--dsw-alias-label-tertiary, #8f959e); font-size: 11px; }
.qbot-ovStack { display: flex; flex-direction: column; gap: 8px; }
.qbot-ovStack > .qbot-ovStackSeg { display: block; height: 8px; border-radius: 4px; }
.qbot-ovStackSeg[data-kind="inbound"] { background: var(--qbot-blue, #3370ff); }
.qbot-ovStackSeg[data-kind="reply"] { background: var(--q-ok, #20a162); }
.qbot-ovStackSeg[data-kind="proactive"] { background: var(--q-warn, #d99000); }
.qbot-ovStackSeg[data-kind="group"] { background: var(--qbot-blue, #3370ff); }
.qbot-ovStackSeg[data-kind="dm"] { background: #8b7cf6; }
.qbot-ovStackEmpty { display: block; height: 8px; border-radius: 4px; background: var(--dsw-alias-bg-l2, #f2f3f5); }
.qbot-ovStackLegend { display: flex; flex-wrap: wrap; gap: 6px 14px; }
.qbot-ovStackItem { display: inline-flex; align-items: center; gap: 5px; color: var(--dsw-alias-label-secondary, #646a73); font-size: 11px; }
.qbot-ovStackItem em { font-style: normal; }
.qbot-ovStackItem strong { color: var(--dsw-alias-label-primary, #1f2329); font-size: 12px; font-variant-numeric: tabular-nums; }
.qbot-ovStackDot { width: 8px; height: 8px; border-radius: 2px; background: var(--qbot-blue, #3370ff); }
.qbot-ovStackDot[data-kind="reply"] { background: var(--q-ok, #20a162); }
.qbot-ovStackDot[data-kind="proactive"] { background: var(--q-warn, #d99000); }
.qbot-ovStackDot[data-kind="dm"] { background: #8b7cf6; }
.qbot-ovMonths { display: flex; flex-wrap: wrap; gap: 6px; }
.qbot-ovMonth { display: inline-flex; align-items: baseline; gap: 4px; padding: 3px 8px; border-radius: 6px; background: var(--dsw-alias-bg-l2, #f2f3f5); }
.qbot-ovMonth em { color: var(--dsw-alias-label-tertiary, #8f959e); font-size: 11px; font-style: normal; }
.qbot-ovMonth strong { color: var(--dsw-alias-label-primary, #1f2329); font-size: 12px; font-variant-numeric: tabular-nums; }
/* Token 用量：时段切换 + 类型/范围细分 + 会话明细（整行展示） */
.qbot-ovTokenRow { min-width: 0; }
.qbot-ovToken { display: flex; flex-direction: column; gap: 14px; min-width: 0; }
.qbot-ovTokenRange { align-self: flex-start; }
.qbot-ovTokenFacts { display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 10px 16px; }
.qbot-ovTokenChats { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 8px; }
.qbot-ovTokenChat { display: flex; align-items: center; gap: 8px; min-width: 0; }
.qbot-ovTokenChatName { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--dsw-alias-label-primary, #1f2329); font-size: 12px; }
.qbot-ovTokenChatVal { flex: none; color: var(--dsw-alias-label-primary, #1f2329); font-size: 13px; font-weight: 600; font-variant-numeric: tabular-nums; }
/* 记忆管理：左会话列表 + 右条目详情 */
/* 高度占满：外壳 flex 吃掉右栏剩余高度（与归档 embedShell 同款），内层两栏随高拉伸、各自内滚。
   不写死像素高度——宿主给高度就撑满，宿主不给时 mainBody 自带 max-height 兜底。 */
.qbot-memWrap { flex: 1 1 auto; min-height: 0; display: flex; flex-direction: column; }
.qbot-memPane { display: flex; flex-direction: column; gap: 14px; min-width: 0; flex: 1 1 auto; min-height: 0; }
.qbot-memHead h3 { margin: 0 0 2px; color: var(--dsw-alias-label-primary, #1f2329); font-size: 16px; font-weight: 700; }
.qbot-memHead p { margin: 0 0 10px; }
.qbot-memSearch input { width: 100%; max-width: 320px; }
.qbot-memBody { display: grid; grid-template-columns: minmax(180px, 260px) minmax(0, 1fr); gap: 12px; flex: 1 1 auto; min-height: 240px; }
.qbot-memList, .qbot-memDetail { min-width: 0; min-height: 0; border: 1px solid var(--dsw-alias-border-l1, #eef0f3); border-radius: 12px; background: var(--dsw-alias-bg-layer-1, #fff); padding: 10px; }
.qbot-memList { display: flex; flex-direction: column; gap: 4px; overflow-y: auto; }
.qbot-memSections { display: flex; flex-direction: column; gap: 10px; flex: none; }
.qbot-memSection { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.qbot-memSectionHead { display: flex; align-items: center; gap: 6px; padding: 2px 10px; font-size: 11px; font-weight: 600; color: var(--dsw-alias-label-tertiary, #8f959e); }
.qbot-memSectionCount { font-variant-numeric: tabular-nums; opacity: 0.75; }
.qbot-memScopeTag { flex: none; padding: 1px 6px; border-radius: 4px; background: var(--qbot-blue-a10, rgba(51, 112, 255, 0.1)); color: var(--qbot-blue, #3370ff); font-size: 10px; line-height: 1.6; white-space: nowrap; }
.qbot-memChatRow { display: flex; align-items: center; gap: 4px; width: 100%; padding: 2px 4px 2px 0; border-radius: 8px; color: var(--dsw-alias-label-primary, #1f2329); }
.qbot-memChatRow:hover { background: var(--dsw-alias-bg-l2, #f2f3f5); }
.qbot-memChatRow.is-active { background: var(--qbot-blue-a10, rgba(51, 112, 255, 0.1)); color: var(--qbot-blue, #3370ff); }
.qbot-memChatMain { display: flex; align-items: center; gap: 8px; flex: 1 1 auto; min-width: 0; padding: 6px 6px; border: 0; border-radius: 8px; background: transparent; cursor: pointer; text-align: left; color: inherit; font: inherit; }
.qbot-memChatRename { flex: none; width: 22px; height: 22px; border: 0; border-radius: 6px; background: transparent; color: var(--dsw-alias-label-tertiary, #8f959e); font-size: 13px; line-height: 1; cursor: pointer; opacity: 0; }
.qbot-memChatRow:hover .qbot-memChatRename, .qbot-memChatRow.is-active .qbot-memChatRename { opacity: 1; }
.qbot-memChatRename:hover { background: var(--dsw-alias-bg-l2, #f2f3f5); color: var(--qbot-blue, #3370ff); }
.qbot-memChatRow.is-renaming { gap: 4px; padding: 4px; }
.qbot-memRenameInput { flex: 1 1 auto; min-width: 0; font-size: 12px; }
.qbot-memRenameBtn { flex: none; padding: 3px 8px; font-size: 11px; }
.qbot-memChatName { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 12px; }
.qbot-memChatCount { flex: none; font-size: 11px; color: var(--dsw-alias-label-tertiary, #8f959e); font-variant-numeric: tabular-nums; }
.qbot-memDetail { display: flex; flex-direction: column; }
.qbot-memDetailInner { display: flex; flex-direction: column; gap: 10px; flex: 1 1 auto; min-height: 0; }
.qbot-memDetailHead { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; flex: none; }
.qbot-memDetailHead strong { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 13px; }
.qbot-memDetailOps { margin-left: auto; display: flex; align-items: center; gap: 6px; flex: none; }
.qbot-memDetailBody { display: flex; flex-direction: column; gap: 8px; flex: 1 1 auto; min-height: 0; }
.qbot-memEntries { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px; flex: 1 1 auto; min-height: 0; overflow-y: auto; }
.qbot-memEntry { flex: none; display: flex; align-items: flex-start; gap: 8px; padding: 8px 10px; border: 1px solid var(--dsw-alias-border-l1, #eef0f3); border-radius: 8px; }
.qbot-memEntry.is-editing { display: block; border-color: var(--qbot-blue, #3370ff); }
.qbot-memEntryText { flex: 1 1 auto; min-width: 0; font-size: 12px; line-height: 1.6; color: var(--dsw-alias-label-primary, #1f2329); overflow-wrap: anywhere; }
.qbot-memEntryOps { flex: none; display: flex; gap: 2px; }
.qbot-memEntryEdit { flex: none; width: 22px; height: 22px; border: 0; border-radius: 6px; background: transparent; color: var(--dsw-alias-label-tertiary, #8f959e); font-size: 14px; line-height: 1; cursor: pointer; }
.qbot-memEntryEdit:hover { background: var(--qbot-blue-a10, rgba(51, 112, 255, 0.1)); color: var(--qbot-blue, #3370ff); }
.qbot-memEntryDel { flex: none; width: 22px; height: 22px; border: 0; border-radius: 6px; background: transparent; color: var(--dsw-alias-label-tertiary, #8f959e); font-size: 18px; line-height: 1; cursor: pointer; }
.qbot-memEntryDel:hover { background: var(--q-err-a10, rgba(245, 63, 63, 0.1)); color: var(--q-err, #f53f3f); }
.qbot-memEditor { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
.qbot-memEditor textarea { width: 100%; resize: vertical; font-size: 12px; }
.qbot-memEditorFoot { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.qbot-memEditorFoot .qbot-ovHint { flex: 1 1 auto; min-width: 0; font-size: 11px; }
.qbot-memEditorFoot .qbot-btnPrimary { margin-left: auto; }
@container qbotpanel (max-width: 720px) {
  .qbot-memBody { grid-template-columns: minmax(0, 1fr); }
}
/* 关键词自动回复（按群）：Hero + 触发→回复卡片 */
.qbot-arPane { display: flex; flex-direction: column; gap: 14px; min-width: 0; }
.qbot-arHero { display: flex; align-items: flex-start; gap: 12px; padding: 14px 16px; border: 1px solid var(--dsw-alias-border-l1, #eef0f3); border-radius: 12px; background: var(--dsw-alias-bg-layer-1, #fff); }
.qbot-arHero.is-on { border-color: color-mix(in srgb, var(--qbot-blue, #3370ff) 40%, transparent); }
.qbot-arHeroIcon { flex: none; width: 30px; height: 30px; display: inline-grid; place-items: center; border-radius: 9px; background: color-mix(in srgb, var(--qbot-blue, #3370ff) 12%, transparent); color: var(--qbot-blue, #3370ff); font-size: 16px; font-weight: 700; }
.qbot-arHeroMain { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: 4px; }
.qbot-arHeroTitle { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; min-width: 0; }
.qbot-arHeroTitle h3 { margin: 0; color: var(--dsw-alias-label-primary, #1f2329); font-size: 15px; font-weight: 700; }
.qbot-arHeroStat { padding: 2px 9px; border-radius: 999px; font-size: 12px; font-weight: 600; color: var(--qbot-blue, #3370ff); background: color-mix(in srgb, var(--qbot-blue, #3370ff) 10%, transparent); white-space: nowrap; }
.qbot-arHero p { margin: 0; }
.qbot-arScopeHint { font-size: 12px; color: var(--dsw-alias-label-secondary, #646a73); overflow-wrap: anywhere; }
.qbot-arList { display: flex; flex-direction: column; gap: 10px; }
.qbot-arCard { border: 1px solid var(--dsw-alias-border-l1, #eef0f3); border-radius: 12px; background: var(--dsw-alias-bg-layer-1, #fff); padding: 12px 16px; }
.qbot-arListCard { display: flex; flex-direction: column; gap: 8px; }
.qbot-arListCard .qbot-arOps { align-self: center; }
.qbot-arCard.is-editing { border-color: color-mix(in srgb, var(--qbot-blue, #3370ff) 45%, transparent); }
.qbot-arTextBtn { flex: none; height: 26px; padding: 0 9px; border: 1px solid var(--dsw-alias-border-l1, #eef0f3); border-radius: 6px; background: transparent; color: var(--dsw-alias-label-secondary, #646a73); font-size: 12px; cursor: pointer; }
.qbot-arTextBtn:hover { background: var(--dsw-alias-bg-l2, #f2f3f5); color: var(--qbot-blue, #3370ff); }
.qbot-arViewLines { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.qbot-arCardHead { display: flex; align-items: center; gap: 8px; margin-bottom: 12px; }
.qbot-arCardHead strong { color: var(--dsw-alias-label-primary, #1f2329); font-size: 13px; }
.qbot-arOrder { flex: none; min-width: 24px; height: 22px; padding: 0 5px; display: inline-flex; align-items: center; justify-content: center; border-radius: 6px; background: var(--qbot-blue, #3370ff); color: #fff; font-size: 11px; font-weight: 700; font-variant-numeric: tabular-nums; }
.qbot-arMatchChip { flex: none; padding: 2px 8px; border-radius: 999px; background: var(--dsw-alias-bg-module-platform, #f7f8fa); color: var(--dsw-alias-label-secondary, #646a73); font-size: 11px; }
.qbot-arOps { margin-left: auto; display: flex; gap: 4px; }
.qbot-arIconBtn { width: 26px; height: 26px; border: 1px solid var(--dsw-alias-border-l1, #eef0f3); border-radius: 6px; background: transparent; color: var(--dsw-alias-label-secondary, #646a73); font-size: 14px; cursor: pointer; }
.qbot-arIconBtn:hover:not(:disabled) { background: var(--dsw-alias-bg-l2, #f2f3f5); }
.qbot-arIconBtn:disabled { opacity: 0.4; cursor: not-allowed; }
.qbot-arIconBtn.qbot-arDel:hover { background: var(--q-err-a10, rgba(245, 63, 63, 0.1)); color: var(--q-err, #f53f3f); }
.qbot-arFlow { display: grid; grid-template-columns: minmax(0, 1fr) 20px minmax(0, 1fr); align-items: start; gap: 8px; }
.qbot-arStep { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.qbot-arStepTag { align-self: flex-start; padding: 2px 8px; border-radius: 999px; background: color-mix(in srgb, var(--qbot-blue, #3370ff) 10%, transparent); color: var(--qbot-blue, #3370ff); font-size: 11px; font-weight: 600; }
.qbot-arStepThen .qbot-arStepTag { background: var(--dsw-alias-bg-module-platform, #f7f8fa); color: var(--dsw-alias-label-secondary, #646a73); }
.qbot-arStepFields { display: grid; grid-template-columns: minmax(0, 1fr) 108px; gap: 8px; min-width: 0; }
.qbot-arArrow { align-self: center; text-align: center; color: var(--dsw-alias-label-tertiary, #8f959e); font-size: 16px; }
.qbot-arField { display: flex; flex-direction: column; gap: 5px; min-width: 0; }
.qbot-arField > span { color: var(--dsw-alias-label-secondary, #646a73); font-size: 12px; }
.qbot-arEmpty { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 28px 16px; border: 1px dashed var(--dsw-alias-border-l2, #e5e6eb); border-radius: 12px; color: var(--dsw-alias-label-tertiary, #8f959e); font-size: 12px; text-align: center; }
.qbot-arEmptyIcon { width: 34px; height: 34px; display: grid; place-items: center; border-radius: 10px; background: color-mix(in srgb, var(--qbot-blue, #3370ff) 10%, transparent); color: var(--qbot-blue, #3370ff); font-size: 18px; }
.qbot-arEmpty strong { color: var(--dsw-alias-label-secondary, #646a73); font-weight: 500; }
.qbot-arFooter { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
.qbot-arAddIcon { margin-right: 4px; font-size: 15px; line-height: 1; }
.qbot-arFooter .qbot-btnPrimary { margin-left: auto; }
/* 新增 / 编辑规则弹窗：内容自适应高度，字段纵向排列；弹窗内各部分统一 16px 内边距。 */
.qbot-arDialog { width: min(440px, 100%); height: auto; max-height: min(80vh, 560px); }
.qbot-arDialog.qbot-modal > .qbot-modalHead { padding: 16px; }
.qbot-arDialog.qbot-modal > .qbot-modalList { margin: 0; padding: 16px; overflow-y: auto; }
.qbot-arDialog.qbot-modal > .qbot-modalFoot { padding: 16px; justify-content: flex-end; }
.qbot-arDialog.qbot-modal > .qbot-modalFoot .qbot-viewActions { margin-left: auto; }
.qbot-arDialogForm { display: flex; flex-direction: column; gap: 12px; padding: 0; }

/* ── 关键词回复：与处罚记录同款 3D 轮播卡片 ──
   复用 qbot-ptModStage / StageTrack / Card / Arrow 的定位与拖拽机制，
   这里只覆盖规则卡专属的尺寸、编辑态高亮与内容排版。 */
.qbot-arStage { margin-top: 4px; }
.qbot-arStageCard { padding: 14px; gap: 12px; }
.qbot-arStageCard.qbot-ptModCard.is-editing {
  border-color: color-mix(in srgb, var(--qbot-blue, #3370ff) 50%, transparent);
  background: color-mix(in srgb, var(--qbot-blue, #3370ff) 3%, var(--dsw-alias-bg-layer-1, #fff));
}
.qbot-arStageCard .qbot-arOps { align-self: center; }
/* 卡片窄（312px）：编辑表单改单列纵向堆叠，读态内容行留出呼吸感。 */
.qbot-arStageCard .qbot-arFlow,
.qbot-arStageCard .qbot-arStepFields { grid-template-columns: minmax(0, 1fr); }
.qbot-arStageCard .qbot-arArrow { display: none; }
.qbot-arStageCard .qbot-arFlow { gap: 12px; }
.qbot-arStageCard .qbot-arViewLines { gap: 10px; margin-top: 2px; }
@container qbotpanel (max-width: 560px) {
  .qbot-arFlow { grid-template-columns: minmax(0, 1fr); }
  .qbot-arArrow { display: none; }
  .qbot-arStepFields { grid-template-columns: minmax(0, 1fr); }
}
@container qbotpanel (max-width: 900px) {
  .qbot-ovPane .qbot-consoleMetricGrid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .qbot-ovChartStats { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@container qbotpanel (max-width: 560px) {
  .qbot-ovPane .qbot-consoleMetricGrid { grid-template-columns: minmax(0, 1fr); }
  .qbot-ovCards { grid-template-columns: minmax(0, 1fr); }
}

/* 窄容器（宿主设置面板本来就窄）：左栏收成顶部一段，不再左右挤 */
@container qbotpanel (max-width: 720px) {
.qbot-split { flex-direction: column; align-items: stretch; gap: 16px; }
.qbot-side { flex: none; width: 100%; padding-right: 0; border-right: 0; border-bottom: 1px solid var(--dsw-alias-border-l1, #eef0f3); padding-bottom: 12px; }
.qbot-sideGroup { flex-direction: row; flex-wrap: wrap; align-items: center; }
.qbot-sideHead { width: 100%; }
.qbot-sideRow { width: auto; min-width: 216px; flex: 0 1 auto; }
}


/*
 * ══════════════════════════════════════════════════════════════════════════
 * dsh-QQbot · DSH 原生视觉覆盖层（v2）
 *
 * 用法（唯一需要做的操作）：
 *   把本文件全部内容粘到 src/client/styles.ts 的 CSS_TEXT 模板字面量末尾，
 *   即 CSS_TEXT 模板字面量的最后一个反引号之前。放在最后 → 级联顺序天然生效，
 *   不需要删除或修改任何一条既有规则。
 *
 * 依据：DSH 本体
 *   - 颜色/深浅两套：dsh-client-ui-theme/src/styles/design-platform.css
 *   - 字号/圆角/阴影：dsh-client-ui-theme/src/client/index.ts（--dsw-font-* / --dsw-radius-*）
 *   - 组件规格：dsh-client-ui-settings-plugins/PluginsSettingsSection.module.css
 *               dsh-client-ui-settings-general/SettingsRoot.module.css
 *
 * 三条铁律：
 *   1) DSH 品牌色是「近黑」（浅色 rgb(15,17,21) / 深色近白），不是蓝色。
 *   2) 所有线宽 0.5px，颜色用 --dsw-alias-border-l1..l4（带透明度），不用实心灰。
 *   3) 卡片无边框无阴影；只有弹窗/浮层用 elevation-prominent。
 * ══════════════════════════════════════════════════════════════════════════
 */

/* ── 0. 令牌层：全部取宿主令牌，插件不再自己定义颜色 ───────────────────── */
/* 挂在 body（不是 :root）：宿主的浅/深主题令牌定义在 body[data-ds-dark-theme] 上，
   :root（html）看不到 body 的变量，var() 会在 html 层提前落成浅色回退值。
   挂在 body 后，设置分区、左侧栏、以及挂到 body 下的弹窗/右上角浮层都能继承，
   且引用的是同一元素上的宿主令牌，深浅色自动跟随。 */
body {
  /* 旧版 --dsw-alias-* 兼容映射：宿主现行主题未定义这些名字，若直接留原样会退回
     硬编码浅色（#f2f3f5/#fee9e7/...），导致深色模式下出现白底行/白底标签。
     统一映射到当前宿主已定义的浅/深自适应令牌。 */
  --dsw-alias-bg-l2: var(--dsw-alias-interactive-bg-hover, rgba(127, 127, 127, .1));
  --dsw-alias-bg-active: var(--dsw-alias-interactive-bg-active, rgba(127, 127, 127, .14));
  --dsw-alias-fill-secondary: var(--dsw-alias-interactive-bg-hover, rgba(127, 127, 127, .1));
  --dsw-alias-label-quaternary: var(--dsw-alias-label-caption, #adb2b8);
  --dsw-alias-state-error-bg: var(--dsw-alias-interactive-bg-hover-danger, rgba(236, 19, 19, .08));
  --dsw-alias-state-error-tertiary: var(--dsw-alias-interactive-bg-hover-danger, rgba(236, 19, 19, .08));
  --dsw-alias-state-info-bg: var(--dsw-alias-state-business-tertiary, transparent);
  --dsw-alias-state-info-primary: var(--dsw-alias-state-business-primary, #4176e6);
  --dsw-alias-state-success-color: var(--dsw-alias-state-success-primary, #27855b);
  --dsw-alias-state-warning-primary: var(--dsw-alias-state-warn-primary, #d99000);
  --dsw-alias-fg-primary: var(--dsw-alias-label-primary, #0f1115);
  --dsw-alias-fg-secondary: var(--dsw-alias-label-secondary, #61666b);
  --dsw-alias-font-mono: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  /* 品牌强调色（运营总览/记忆管理等旧视图使用）：跟宿主业务色，不再写死浅蓝 */
  --qbot-blue: var(--dsw-alias-state-business-primary, #4176e6);
  --qbot-blue-a10: color-mix(in srgb, var(--qbot-blue) 12%, transparent);
  --q-err-a10: color-mix(in srgb, var(--dsw-alias-state-error-primary, #ec1313) 12%, transparent);

  --q-shadow-1: 0 1px 2px rgb(15 17 21 / 8%);
  --q-shadow-2: var(--dsw-elevation-panel, 0 3px 8px rgba(0, 0, 0, .031));
  --q-shadow-3: var(--dsw-elevation-prominent, 0 3px 8px rgba(0, 0, 0, .039), 0 0 20px rgba(0, 0, 0, .051));
  /* 主机器人高亮色（金色描边）。唯一允许的「非状态色」令牌，只给主机器人用 */
  --q-gold: #d4a017;

  --q-fs-11: var(--dsw-font-xxxs-11, 11px/14px var(--dsw-font-family));
  --q-fs-12: var(--dsw-font-xxs-12, 12px/18px var(--dsw-font-family));
  --q-fs-13: var(--dsw-font-xs-13, 13px/20px var(--dsw-font-family));
  --q-fs-14: var(--dsw-font-s-14, 14px/22px var(--dsw-font-family));
  --q-fs-16: var(--dsw-font-base-16, 16px/24px var(--dsw-font-family));
  --q-fs-24: var(--dsw-font-xl-24, 600 24px/32px var(--dsw-font-family));

  --q-r-xs: var(--dsw-radius-xs, 4px);
  --q-r-sm: var(--dsw-radius-sm, 8px);
  --q-r-md: var(--dsw-radius-md, 12px);
  --q-r-lg: var(--dsw-radius-lg, 16px);
  --q-r-panel: var(--dsw-radius-panel, 28px);

  --q-line-1: var(--dsw-alias-border-l1, rgba(0, 0, 0, 0.04));
  --q-line-2: var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.10));
  --q-line-3: var(--dsw-alias-border-l3, rgba(0, 0, 0, 0.12));
  --q-line-4: var(--dsw-alias-border-l4, rgba(0, 0, 0, 0.16));

  --q-fg-1: var(--dsw-alias-label-primary, #0f1115);
  --q-fg-2: var(--dsw-alias-label-secondary, #61666b);
  --q-fg-3: var(--dsw-alias-label-tertiary, #81858c);
  --q-fg-4: var(--dsw-alias-label-caption, #adb2b8);
  --q-dimmed: var(--dsw-alias-label-dimmed, #e1e5ee);

  --q-bg-1: var(--dsw-alias-bg-layer-1, #fff);
  --q-bg-2: var(--dsw-alias-bg-layer-2, #fff);
  --q-bg-3: var(--dsw-alias-bg-layer-3, #fff);
  --q-bg-subtle: var(--dsw-alias-bg-module-platform, #f5f6f7);
  --q-card: var(--dsw-alias-card-fill, #fafafa);
  --q-card-hover: var(--dsw-alias-card-fill-hover, #f5f5f5);
  --q-hover: var(--dsw-alias-interactive-bg-hover, rgba(38, 49, 72, 0.06));
  --q-active: var(--dsw-alias-interactive-bg-active, rgba(38, 49, 72, 0.10));

  --q-brand: var(--dsw-alias-label-primary, #0f1115);
  --q-brand-hover: var(--dsw-alias-button-primary-hover, #43454a);
  --q-business: var(--dsw-alias-state-business-primary, #4176e6);
  --q-ok: var(--dsw-alias-state-success-primary, #22c55e);
  --q-warn: var(--dsw-alias-state-warn-primary, #d99000);
  --q-err: var(--dsw-alias-state-error-primary, #ec1313);

  /* 二维码框恒为白底（扫码必须白底），框内文字不能用主题令牌——深色主题下
     label-primary 是近白，压在白底上等于没写。这组只给「白底上的墨色」用。 */
  --q-ink-onlight-1: #1f2329;
  --q-ink-onlight-2: #646a73;
  --q-ink-onlight-3: #8f959e;
}

/* 工作台壳的自有布局：只有左侧栏面板需要（固定高度、自己滚、自带背景）。
   设置分区不能再套一层 padding/滚动，否则面板里出现双层滚动条。 */
.qbot-page {
  padding: 0 24px;
  /* 宿主主区把面板当固定高度容器：内容自己滚动，否则长页面被裁掉滚不动 */
  height: 100%;
  overflow-y: auto;
  overscroll-behavior: contain;
  background: var(--dsw-alias-bg-base, #fff);
  color: var(--q-fg-1);
  font-family: var(--dsw-font-family, system-ui, sans-serif);
  font-size: 14px;
  line-height: 22px;
}

/* DSH 的焦点环：全站统一，不用自定义描边色 */
.qbot-page :focus-visible,
.qbot-sec :focus-visible {
  outline: 2px solid var(--q-business);
  outline-offset: 2px;
}

/* 组合输入框（外层画边框、内层 input 无边框）不能再给 input 画焦点环：
   input 没有圆角，环会贴着外层圆角框里套出一个直角小框，还比外框上下多出 1px。
   这类框的焦点态由外层 :focus-within 的边框色表达（见 .qbot-archSearchBox）。
   特异性 0,3,0 > 上面那条 0,2,0，所以能压住。 */
.qbot-archSearchBox .qbot-archSearchInput:focus-visible {
  outline: none;
}

/* ── 1. 页头：18/600 标题 + 13 灰说明，去掉品牌大字/版本徽标/页脚 ──────── */
.qbot-title {
  position: static;
  display: flex;
  align-items: center;
  gap: 16px;
  margin: 0;
  padding: 8px 0 12px;
  background: transparent;
  border: 0;
}
.qbot-brand { margin: 0; padding: 0; gap: 0; }
.qbot-brandGlyph { display: none; }               /* 主区面板不需要再放一个 logo */
.qbot-brandName {
  font: var(--q-fs-16);
  font-weight: 600;
  letter-spacing: 0;
  color: var(--q-fg-1);
}
.qbot-brandVersion {
  font: var(--q-fs-12);
  color: var(--q-fg-3);
  padding-left: 8px;
}
.qbot-title p,
.qbot-title .qbot-brandText > p {
  margin: 4px 0 0;
  font: var(--q-fs-13);
  color: var(--q-fg-3);
  white-space: normal;
}
.qbot-updateBtn {
  height: 32px;
  min-height: 32px;
  padding: 0 16px;
  border: .5px solid var(--q-line-4);
  border-radius: var(--q-r-md);
  background: transparent;
  font: var(--q-fs-13);
  font-weight: 400;
  color: var(--q-fg-1);
}
.qbot-updateBtn.is-done { color: var(--q-ok); border-color: var(--q-line-4); }

/* 页脚整体不显示（版本信息已在页头） */
.qbot-pageFoot { display: none; }

/* ── 2. 一级 tab：13px / gap 22 / 0.5px 底边 / 2px 近黑下划线 ──────────── */
.qbot-tabs {
  gap: 24px;
  align-items: flex-end;
  padding: 16px 0 0;
  border-bottom: .5px solid var(--q-line-2);
  overflow-x: auto;
}
.qbot-tab {
  height: auto;
  padding: 8px 2px 8px;
  border-radius: 0;
  background: transparent;
  font: var(--q-fs-13);
  color: var(--q-fg-3);
}
.qbot-tab:hover { background: transparent; color: var(--q-fg-1); }
.qbot-tab.is-active {
  position: relative;
  background: transparent;
  color: var(--q-fg-1);
  font-weight: 400;
}
.qbot-tab.is-active::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  height: 2px;
  border-radius: 4px 4px 0 0;
  background: var(--q-brand);
}
.qbot-tabsSep { display: none; }                  /* 分组靠 22px 间距，不用竖线 */

/* ── 3. 主体：单一滚动区，内容 760 上限 ──────────────────────────────── */
.qbot-split { gap: 0; align-items: stretch; }
.qbot-main { gap: 0; padding-bottom: 24px; }
.qbot-mainBody { padding-top: 16px; width: 100%; min-width: 0; }

/* ── 4. 左栏：机器人卡片列表（对齐官方 BotsPage 的行卡片 + 开关） ── */
.qbot-side {
  flex: 0 0 236px;
  gap: 4px;
  padding: 16px 12px 0 0;
  border-right: .5px solid var(--q-line-2);
}
.qbot-sideGroup { gap: 6px; }
.qbot-sideHead {
  padding: 0 12px 4px;
  font: var(--q-fs-12);
  font-weight: 500;
  letter-spacing: 0;
  color: var(--q-fg-3);
}
.qbot-sideRow {
  display: flex;
  align-items: center;
  gap: 6px;
  min-height: 56px;
  padding: 8px;
  border: .5px solid transparent;
  border-radius: var(--q-r-md);
  background: var(--q-card);
  font: var(--q-fs-14);
  color: var(--q-fg-1);
}
.qbot-sideRow:hover { background: var(--q-card-hover); }
.qbot-sideRow.is-active {
  background: var(--q-bg-3);
  border-color: var(--q-line-2);
  color: var(--q-fg-1);
  font-weight: 500;
}
.qbot-sideRow.is-disabled .qbot-sideText { opacity: .6; }
.qbot-sideChip {
  border: 0;
  border-radius: var(--q-r-xs);
  padding: 2px 8px;
  font: var(--q-fs-11);
  background: var(--q-bg-subtle);
  color: var(--q-fg-2);
}
.qbot-sideRowAdd {
  min-height: 40px;
  gap: 8px;
  padding: 8px 12px;
  border: .5px dashed var(--q-line-3);
  background: transparent;
  color: var(--q-fg-2);
}
.qbot-sideRowAdd:hover { border-color: var(--q-line-4); background: var(--q-hover); }
.qbot-sideRowAdd .qbot-sideDot {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: var(--q-bg-subtle);
  color: var(--q-fg-2);
  font-size: 12px;
}

/* ── 5. 设置行：从「卡片」变成「字段行」（DSH .field 规格） ───────────── */
.qbot-settingList { gap: 0; }
.qbot-settingRow {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 220px;
  align-items: start;
  column-gap: 16px;
  row-gap: 4px;
  padding: 12px 0;
  border: 0;
  border-top: .5px solid var(--q-line-2);
  border-radius: 0;
  background: transparent;
}
.qbot-settingRow:first-child { border-top: 0; }
.qbot-settingRow:hover { border-color: var(--q-line-2); }
.qbot-settingTitle { font: var(--q-fs-13); font-weight: 500; color: var(--q-fg-1); }
.qbot-settingDesc { font: var(--q-fs-12); color: var(--q-fg-3); line-height: 1.5; }
.qbot-settingControl { justify-content: flex-end; min-width: 0; }
.qbot-settingRow.is-wide { grid-template-columns: minmax(0, 1fr); }
.qbot-settingControl.is-wide { justify-content: stretch; }

/* ── 6. 控件：34px / radius 12 / 0.5px l4 / layer-3 底 ─────────────────── */
.qbot-settingSelect,
.qbot-input,
select.qbot-input {
  height: 34px;
  max-width: none;
  padding: 0 12px;
  border: .5px solid var(--q-line-4);
  border-radius: var(--q-r-md);
  background: var(--q-bg-3);
  font: var(--q-fs-13);
  color: var(--q-fg-1);
}
.qbot-settingSelect:focus,
.qbot-input:focus {
  border-color: var(--q-business);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--q-business) 22%, transparent);
}
.qbot-textarea {
  min-height: 72px;
  padding: 8px 12px;
  border: .5px solid var(--q-line-4);
  border-radius: var(--q-r-md);
  background: var(--q-bg-3);
  font: var(--q-fs-13);
  line-height: 20px;
  color: var(--q-fg-1);
}
.qbot-textarea:focus {
  border-color: var(--q-business);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--q-business) 22%, transparent);
}

/* 开关：36×20，开 = 近黑/近白（DSH 用 brand-primary，不是蓝色） */
.qbot-switch {
  width: 36px;
  height: 20px;
  border: 0;
  border-radius: 999px;
  background: var(--q-line-4);
}
.qbot-switch::before {
  width: 16px;
  height: 16px;
  margin: 2px;
  background: var(--dsw-alias-switch-thumb, #fff);
  box-shadow: var(--q-shadow-1);
}
.qbot-switch:checked { background: var(--q-brand); border-color: transparent; }
.qbot-switch:checked::before { transform: translateX(16px); background: var(--q-bg-3); }

/* ── 7. 按钮：32px / radius 12；主按钮近黑底、深色模式自动近白 ────────── */
.qbot-btn {
  min-height: 32px;
  height: 32px;
  padding: 0 16px;
  border: .5px solid var(--q-line-4);
  border-radius: var(--q-r-md);
  background: transparent;
  font: var(--q-fs-13);
  font-weight: 400;
  color: var(--q-fg-1);
}
.qbot-btn:hover:not(:disabled) {
  border-color: var(--q-line-4);
  background: var(--q-hover);
}
.qbot-btnPrimary,
.qbot-btnPrimary:hover:not(:disabled) {
  border-color: transparent;
  background: var(--q-brand);
  color: var(--q-bg-3);
  font-weight: 500;
}
.qbot-btnPrimary:hover:not(:disabled) { background: var(--q-brand-hover); }
.qbot-btnDanger { color: var(--q-err); border-color: color-mix(in srgb, var(--q-err) 30%, transparent); }
.qbot-btnDanger:hover:not(:disabled) { background: color-mix(in srgb, var(--q-err) 6%, transparent); }
.qbot-btn.qbot-updateBtn { min-height: 32px; }

/* ── 8. 卡片：card-fill 底、radius 16、无边框无阴影（一屏 ≤2 张） ──────── */
.qbot-surfaceCard,
.qbot-workspaceCard,
.qbot-ptBlock,
.qbot-schedSection,
.qbot-gvForm,
.qbot-ptModStep,
.qbot-aiBody {
  border: 0;
  border-radius: var(--q-r-lg);
  background: var(--q-card);
  box-shadow: none;
  padding: 16px 20px;
}

/* ── 9. 列表行：48px / 0.5px 分隔 / hover 底色 / 无左边彩条无阴影 ─────── */
.qbot-schedRow {
  border: 0;
  border-bottom: .5px solid var(--q-line-2);
  border-radius: var(--q-r-sm);
  background: transparent;
  box-shadow: none;
  padding: 8px 8px;
  min-height: 48px;
}
.qbot-schedRow::before { display: none; }          /* 左侧 3px 品牌色条，删 */
.qbot-schedRow:hover { background: var(--q-hover); box-shadow: none; }
.qbot-schedRow.is-failed { background: transparent; }
.qbot-schedRow.is-disabled { border-style: solid; background: transparent; }
.qbot-schedRow.is-disabled .qbot-schedMain { opacity: 1; color: var(--q-fg-3); }

/* ── 10. 去掉渐变 / 彩条 / 彩色图标底 / 整卡染色 ──────────────────────── */
.qbot-schedSectionHead {
  border-bottom: .5px solid var(--q-line-2);
  border-radius: var(--q-r-lg) var(--q-r-lg) 0 0;
  background: transparent;
}
.qbot-schedSectionHead::before {
  background: var(--q-bg-subtle);
  color: var(--q-fg-2);
  box-shadow: none;
  border-radius: var(--q-r-sm);
}
.qbot-consoleMetric { border-left: 0; border: 0; background: transparent; min-height: 0; padding: 0; gap: 4px; }
.qbot-consoleMetricIcon { display: none; }          /* ◉↩↗◷ 字形，删 */
.qbot-consoleMetricLabel { font: var(--q-fs-12); color: var(--q-fg-3); }
.qbot-consoleMetricValue { font: var(--q-fs-24); font-weight: 600; color: var(--q-fg-1); }
.qbot-consoleMetricSub { font: var(--q-fs-12); color: var(--q-fg-3); }
/* KPI 四列不拉伸：固定上限 168px、左对齐，宁可右边留白也不把四个数字摊得满屏都是 */
.qbot-consoleMetricGrid { grid-template-columns: repeat(4, minmax(0, 168px)); justify-content: start; gap: 16px; margin-bottom: 0; }
.qbot-consoleChart,
.qbot-ovTrendCard { border: 0; border-radius: var(--q-r-lg); background: var(--q-card); box-shadow: none; padding: 16px 20px; }

/* 徽标全部收成中性小标签（去掉 18 种彩色胶囊） */
.qbot-chip,
.qbot-chipOff,
.qbot-chipInfo,
.qbot-chipError,
.qbot-noticeCount,
.qbot-schedCount,
.qbot-convGroupCount,
.qbot-gvBadge,
.qbot-ptAdminBadge,
.qbot-ptStepTag,
.qbot-cmStatus,
.qbot-ptModLevel,
.qbot-ptJaR,
.qbot-ptModStatus,
.qbot-ptJaRecordAct {
  border: 0;
  border-radius: var(--q-r-xs);
  padding: 2px 8px;
  font: var(--q-fs-11);
  font-weight: 500;
  background: var(--q-bg-subtle);
  color: var(--q-fg-2);
}
.qbot-chip.is-active,
.qbot-chipInfo,
.qbot-schedToggle.is-off {
  background: color-mix(in srgb, var(--q-business) 10%, transparent);
  color: var(--q-business);
  border: 0;
}
.qbot-chipError,
.qbot-ptJaR.is-fail { background: color-mix(in srgb, var(--q-err) 10%, transparent); color: var(--q-err); }
.qbot-chipOff { background: color-mix(in srgb, var(--q-warn) 12%, transparent); color: var(--dsw-alias-state-warn-label, var(--dsw-alias-state-warn-label, #b26a00)); }

/* ── 11. 内联 indicator（状态三级底 + 状态字 + 20% 描边；操作结果走右上角浮层） ──── */
.qbot-updateNotice,
.qbot-schedNotice,
.qbot-statusNotice {
  position: static;
  margin: 0 0 12px;
  padding: 8px 12px;
  border: 1px solid color-mix(in srgb, var(--dsw-alias-state-warn-label, var(--dsw-alias-state-warn-label, #b26a00)) 20%, transparent);
  border-radius: var(--q-r-sm);
  background: var(--dsw-alias-state-warn-tertiary, #fef5e7);
  color: var(--dsw-alias-state-warn-label, var(--dsw-alias-state-warn-label, #b26a00));
  font: var(--q-fs-12);
  font-weight: 500;
  box-shadow: none;
  animation: none;
}
.qbot-schedNotice:not(.is-error) {
  border-color: color-mix(in srgb, var(--q-ok) 20%, transparent);
  background: var(--dsw-alias-state-success-tertiary, #e6faed);
  color: var(--q-ok);
}
.qbot-schedNotice.is-error {
  border-color: color-mix(in srgb, var(--q-err) 20%, transparent);
  background: var(--dsw-alias-state-error-tertiary, #fef2f2);
  color: var(--q-err);
}

/* ── 12. 弹窗/浮层：radius 28 + elevation-prominent + 24% 遮罩，无 blur ── */
.qbot-modalOverlay,
.qbot-confirmOverlay {
  background: var(--dsw-alias-bg-mask-1, rgba(0, 0, 0, 0.24));
  backdrop-filter: none;
}
.qbot-modal,
.qbot-confirmBox,
.qbot-cmModal,
.qbot-gvModal,
.qbot-gvSubModal {
  border: 0;
  border-radius: var(--q-r-panel);
  background: var(--q-bg-2);
  box-shadow: var(--dsw-elevation-prominent, 0 3px 8px rgba(0, 0, 0, .039), 0 0 20px rgba(0, 0, 0, .051));
}
.qbot-modalHead { padding: 24px 16px 12px 24px; }
.qbot-modalHead strong { font: var(--q-fs-16); font-weight: 500; }
.qbot-modalHead p { font: var(--q-fs-12); color: var(--q-fg-3); }
.qbot-modalClose {
  width: 28px;
  height: 28px;
  border-radius: var(--q-r-sm);
  color: var(--q-fg-2);
}
.qbot-modalClose:hover { background: var(--q-hover); color: var(--q-fg-1); }
.qbot-modalList,
.qbot-archSplit,
.qbot-cmCodeWrap {
  margin: 12px 24px 0;
  border: .5px solid var(--q-line-2);
  border-radius: var(--q-r-md);
}
.qbot-modalFoot { padding: 16px 24px 24px; }

/* ── 13. 空态：去掉 110px 品牌色方块 + 大投影 ─────────────────────────── */
.qbot-emptyView { min-height: 160px; gap: 16px; }
.qbot-emptyBrand { display: none; }
.qbot-emptyCopy h3 { font: var(--q-fs-16); font-weight: 600; }
.qbot-emptyCopy > p { font: var(--q-fs-13); color: var(--q-fg-3); }

/* ── 14. 归档/消息气泡统一到 DSH 色阶 ─────────────────────────────────── */
.qbot-archSide { background: var(--dsw-specific-sidebar-fill, #f9fafb); border-right: .5px solid var(--q-line-2); }
.qbot-archChatHead,
.qbot-archSearchBar,
.qbot-archFoot { border-color: var(--q-line-2); border-width: .5px; }
.qbot-msgBody {
  border: 0;
  border-radius: var(--q-r-md);
  background: var(--q-bg-3);
  box-shadow: 0 0 0 .5px var(--q-line-2);
}
.qbot-msgCard.is-bot .qbot-msgBody {
  border: 0;
  background: var(--dsw-alias-state-business-tertiary, #e4edfd);
  box-shadow: none;
}
.qbot-msgName { font: var(--q-fs-13); font-weight: 500; }
.qbot-msgCard.is-bot .qbot-msgName { color: var(--q-fg-1); }
.qbot-msgText { font: var(--q-fs-13); line-height: 20px; color: var(--q-fg-1); }
.qbot-msgTime { font: var(--q-fs-11); color: var(--q-fg-3); }

/* ── 15. 清掉残留的实心灰线与 1px 描边（覆盖层兜底） ─────────────────── */
.qbot-pageFoot,
.qbot-emptyBrand,
.qbot-brandGlyph { display: none; }
.qbot-page .qbot-paneHead h3 { font: var(--q-fs-16); font-weight: 600; }
.qbot-page .qbot-paneHead p { font: var(--q-fs-13); color: var(--q-fg-3); }
.qbot-page .qbot-hint { font: var(--q-fs-12); color: var(--q-fg-3); }

/* ── 16. 页头状态行 + 机器人卡片列表（重构后新增结构） ─────────────────── */
/* ── 页头：标题 + 版本 + 一句说明（连接状态交给左栏，这里不再重复一遍） ──── */
.qbot-titleMain { min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.qbot-pageIntro { margin: 0; font: var(--q-fs-13); color: var(--q-fg-3); }
.qbot-titleActions { align-items: flex-start; }

.qbot-bots { max-width: 760px; }
.qbot-botCards { display: flex; flex-direction: column; gap: 12px; }
.qbot-botCard { display: flex; align-items: center; gap: 12px; width: 100%; padding: 16px 16px; border: 0; border-radius: var(--q-r-lg); background: var(--q-card); color: var(--q-fg-1); font: inherit; text-align: left; cursor: pointer; }
.qbot-botCard:hover { background: var(--q-card-hover); }
.qbot-botCard:focus-visible { outline: 2px solid var(--q-business); outline-offset: 2px; }
.qbot-botCard.is-current { background: var(--q-bg-3); box-shadow: 0 0 0 .5px var(--q-line-3); }
.qbot-botAvatar { flex: none; width: 32px; height: 32px; display: grid; place-items: center; border-radius: var(--q-r-sm); background: var(--q-bg-subtle); color: var(--q-fg-2); }
.qbot-botGlyph { width: 17px; height: 17px; }
.qbot-botMain { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.qbot-botNameRow { display: flex; align-items: center; gap: 8px; min-width: 0; }
.qbot-botName { font: var(--q-fs-14); font-weight: 500; font-variant-numeric: tabular-nums; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.qbot-botMeta { font: var(--q-fs-12); color: var(--q-fg-3); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.qbot-botState { flex: none; display: inline-flex; align-items: center; gap: 8px; font: var(--q-fs-12); color: var(--q-fg-3); white-space: nowrap; }
.qbot-botMenu { position: relative; flex: none; }
.qbot-botMenuBtn { display: inline-flex; align-items: center; justify-content: center; width: 28px; height: 28px; border-radius: var(--q-r-sm); color: var(--q-fg-2); cursor: pointer; list-style: none; font-size: 16px; line-height: 1; }
.qbot-botMenuBtn::-webkit-details-marker { display: none; }
.qbot-botMenuBtn:hover { background: var(--q-hover); color: var(--q-fg-1); }
.qbot-botMenuList { position: absolute; right: 0; top: calc(100% + 6px); z-index: 60; min-width: 150px; display: flex; flex-direction: column; padding: 4px; border: .5px solid var(--q-line-2); border-radius: var(--q-r-md); background: var(--q-bg-2); box-shadow: var(--dsw-elevation-panel, 0 3px 8px rgba(0, 0, 0, .031)); }
.qbot-menuItem { width: 100%; padding: 8px 12px; border: 0; border-radius: var(--q-r-sm); background: transparent; color: var(--q-fg-1); font: var(--q-fs-13); text-align: left; cursor: pointer; white-space: nowrap; }
.qbot-menuItem:hover { background: var(--q-hover); }
.qbot-menuItem.is-danger { color: var(--q-err); }
.qbot-menuItem:disabled { opacity: .45; cursor: default; }
.qbot-addCard { display: flex; align-items: center; justify-content: center; gap: 8px; width: 100%; min-height: 56px; border: .5px dashed var(--q-line-4); border-radius: var(--q-r-lg); background: transparent; color: var(--q-fg-2); font: var(--q-fs-13); cursor: pointer; }
.qbot-addCard:hover { background: var(--q-hover); color: var(--q-fg-1); }
.qbot-addCard:focus-visible { outline: 2px solid var(--q-business); outline-offset: 2px; }
.qbot-addCardPlus { font-size: 14px; line-height: 1; }

/* ── 13. 连接示意：DeepSeek ⇄ QQ 机器人 ──────────────────────────────────
   扫码接入页顶部一行：左端本机 DeepSeek（运行时已就绪，绿点常亮），右端 QQ 机器人
   （未接入灰点，接通后绿点），中间一条虚线 + 状态字——一眼看清这页在接什么。 */
.qbot-connectFlow { display: flex; align-items: flex-start; gap: 12px; }
.qbot-connectEnd { flex: none; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.qbot-connectEnd.is-end { align-items: flex-end; }
.qbot-connectHead { display: inline-flex; align-items: center; gap: 8px; min-width: 0; }
.qbot-connectDot { flex: none; width: 6px; height: 6px; border-radius: 50%; background: var(--q-fg-4); }
.qbot-connectDot[data-tone="success"] { background: var(--q-ok); }
.qbot-connectName { font: var(--q-fs-13); font-weight: 600; color: var(--q-fg-1); white-space: nowrap; }
.qbot-connectSub { font: var(--q-fs-11); color: var(--q-fg-3); white-space: nowrap; }
.qbot-connectEnd > .qbot-connectSub { padding-left: 12px; }
.qbot-connectEnd.is-end > .qbot-connectSub { padding-left: 0; padding-right: 12px; }
.qbot-connectBridge { flex: 1 1 auto; min-width: 44px; display: flex; align-items: center; gap: 8px; margin-top: 4px; color: var(--q-line-4); }
.qbot-connectLine { flex: 1 1 auto; height: 0; border-top: 1px dashed currentColor; }
.qbot-connectBadge { flex: none; font: var(--q-fs-11); color: var(--q-fg-3); white-space: nowrap; }
.qbot-connectBadge[data-tone="success"] { color: var(--q-ok); }

/* 左栏机器人行：整行是容器（含开关与 ⋯ 菜单），主体是内部按钮 —— button 里不能再嵌交互控件。 */
.qbot-sidePick {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 10px;
  height: auto;
  padding: 0;
  border: 0;
  border-radius: inherit;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.qbot-sidePick:focus-visible { outline: 2px solid var(--q-brand); outline-offset: -2px; }
/* 机器人头像（GET /users/@me）+ 右下角连接状态点；头像缺失时回退线性机器人图标。 */
.qbot-sideAvatar { position: relative; flex: none; width: 30px; height: 30px; display: grid; place-items: center; border-radius: var(--q-r-sm); background: var(--q-bg-subtle); color: var(--q-fg-2); }
.qbot-sideAvatarImg { width: 100%; height: 100%; border-radius: inherit; object-fit: cover; display: block; }
.qbot-sideAvatarGlyph { width: 18px; height: 18px; }
.qbot-sideText { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.qbot-sideLabel { display: block; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font: var(--q-fs-13); font-weight: 500; color: var(--q-fg-1); }
.qbot-sideState { display: inline-flex; align-items: center; gap: 5px; font: var(--q-fs-11); color: var(--q-fg-3); }
.qbot-sideState::before { content: ""; flex: none; width: 5px; height: 5px; border-radius: 50%; background: var(--q-fg-4); }
.qbot-sideState[data-tone="success"]::before { background: var(--q-ok); }
.qbot-sideState[data-tone="warning"]::before { background: var(--q-warn); }
.qbot-sideState[data-tone="error"]::before { background: var(--q-err); }
.qbot-sideState.is-busy::before { box-sizing: border-box; width: 9px; height: 9px; background: transparent; border: 2px solid color-mix(in srgb, var(--q-warn, #f59e0b) 28%, transparent); border-top-color: var(--q-warn, #f59e0b); animation: qbot-spin .75s linear infinite; }
.qbot-sideEnd { flex: none; display: inline-flex; align-items: center; gap: 2px; }
.qbot-sideRenameInput { flex: 1 1 auto; min-width: 0; height: 26px; padding: 0 6px; border: 1px solid var(--q-brand); border-radius: var(--q-r-xs); background: var(--q-bg-1); color: var(--q-fg-1); font: var(--q-fs-13); outline: none; }
.qbot-sideRow .qbot-botMenu { margin-left: 0; }
.qbot-sideRow .qbot-botMenuBtn { width: 22px; height: 22px; font-size: 14px; opacity: .5; }
.qbot-sideRow:hover .qbot-botMenuBtn,
.qbot-sideRow:focus-within .qbot-botMenuBtn,
.qbot-sideRow .qbot-botMenu[open] .qbot-botMenuBtn { opacity: 1; }
@container qbotpanel (max-width: 360px) {
  .qbot-connectSub { display: none; }
  .qbot-connectBridge { margin-top: 0; }
}

/* ── 14. 概览趋势：面积折线 + 抽稀刻度 + 悬停列（24 小时 / 7 天 / 30 天） ── */
.qbot-ovChartHead { align-items: center; }
.qbot-ovChartHead > .qbot-ovRange { flex: none; display: inline-flex; flex-direction: row; align-items: center; gap: 2px; padding: 2px; border-radius: var(--q-r-sm); background: var(--q-bg-subtle); }
.qbot-ovRangeBtn { min-height: 24px; padding: 0 8px; border: 0; border-radius: 4px; background: transparent; color: var(--q-fg-3); font: var(--q-fs-11); font-weight: 500; white-space: nowrap; cursor: pointer; transition: color .15s ease, background .15s ease; }
.qbot-ovRangeBtn:hover { color: var(--q-fg-1); }
.qbot-ovRangeBtn.is-active { background: var(--q-bg-1); color: var(--q-fg-1); box-shadow: var(--q-shadow-1); }
.qbot-ovPlot { position: relative; height: 148px; }
.qbot-ovPlot::before { content: ""; position: absolute; inset: 0; pointer-events: none; background: repeating-linear-gradient(to top, var(--q-line-1) 0 1px, transparent 1px 25%); }
.qbot-ovArea { position: absolute; inset: 0; width: 100%; height: 100%; display: block; overflow: visible; }
.qbot-ovAreaFill { fill: color-mix(in srgb, var(--q-business) 12%, transparent); }
.qbot-ovAreaLine { fill: none; stroke: var(--q-business); stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }
.qbot-ovPeakDot { position: absolute; width: 6px; height: 6px; margin: -4px 0 0 -4px; border-radius: 50%; background: var(--q-business); box-shadow: 0 0 0 2px var(--q-card); }
/* 悬停：竖线 + 数值气泡（替代原生 title，信息更直接） */
.qbot-ovCaret { position: absolute; top: 0; bottom: 0; width: 1px; margin-left: -.5px; background: var(--dsw-alias-border-l2, #dfe1e5); pointer-events: none; }
.qbot-ovHit.is-on { background: color-mix(in srgb, var(--q-business) 8%, transparent); }
.qbot-ovTip {
  position: absolute; top: 4px; z-index: 2; display: flex; align-items: baseline; gap: 4px;
  padding: 4px 8px; border: 1px solid var(--dsw-alias-border-l1, #eef0f3); border-radius: 8px;
  background: var(--q-bg-1); box-shadow: var(--q-shadow-2);
  transform: translateX(-50%); pointer-events: none; white-space: nowrap;
}
.qbot-ovTipLabel { color: var(--q-fg-3); font-size: 12px; }
.qbot-ovTipValue { color: var(--q-fg-1); font-size: 13px; font-weight: 700; font-variant-numeric: tabular-nums; }
.qbot-ovTipUnit { color: var(--q-fg-3); font-size: 12px; }
.qbot-ovHits { position: absolute; inset: 0; display: flex; }
.qbot-ovHit { flex: 1 1 0; min-width: 0; border-radius: 4px; }
.qbot-ovHit:hover { background: color-mix(in srgb, var(--q-fg-1) 5%, transparent); }
.qbot-ovAxis { display: flex; margin-top: 8px; }
.qbot-ovAxisLabel { flex: 1 1 0; min-width: 0; overflow: hidden; color: var(--q-fg-3); font: var(--q-fs-11); text-align: center; white-space: nowrap; }
.qbot-ovFact[data-tone="error"] strong { color: var(--q-err); }

/* ── 15. 右栏视图的横向基线：tab 条 / 卡片 / 按钮落在同一条左基线上 ──────
   卡片原来带 24px 横向 margin，比 tab 条缩进一截，看着像没对齐；右栏里统一贴齐。 */
.qbot-mainBody .qbot-modalList,
.qbot-mainBody .qbot-archSplit,
.qbot-mainBody .qbot-cmCodeWrap { margin: 12px 0 0; }
/* 卡片贴齐后，卡片外的脚注/按钮也跟着贴齐，否则文字又缩进 24px */
.qbot-mainBody .qbot-modalFoot { padding: 12px 0 8px; }
/* tab 条：加大点击区 + 悬停给底色，选中态仍是 2px 下划线 */
/* tab 条：标签四周统一 10px（间距 10、标签内边距 10、与下方内容的间距 10） */
.qbot-tabs { gap: 10px; }
.qbot-tab { padding: 10px; border-radius: var(--q-r-sm) var(--q-r-sm) 0 0; }
.qbot-tab:hover { background: var(--q-hover); }
.qbot-tab.is-active { font-weight: 500; }
/* 定时任务分组标题行：「新建」贴在组标题右端同一行，不再单占一行空白 */
.qbot-schedGroupHead { display: flex; align-items: center; gap: 8px; min-width: 0; }
.qbot-schedGroupHead .qbot-schedGroupTitle { flex: 1 1 auto; width: auto; min-width: 0; }
.qbot-schedGroupHead .qbot-schedAdd { flex: none; margin-left: 0; }
/* ── 16. 滚动模型：外壳钉住，只有内容区自己滚 ─────────────────────────────
   要求：页头 / 左栏 / tab 条不动，右栏内容（.qbot-mainBody）内部滚动，
   不再整页跟着滚。两条路兜底：
   - 宿主给插件面板确定高度 → .qbot-page 撑满，mainBody 用 flex 吃掉剩余高度；
   - 宿主不给高度（height:100% 解析成 auto）→ 退回按视口封顶，照样内滚。 */
.qbot-page { height: 100%; min-height: 0; display: flex; flex-direction: column; overflow: hidden; }
.qbot-split { flex: 1 1 auto; min-height: 0; align-items: stretch; }
.qbot-side { min-height: 0; overflow-y: auto; overscroll-behavior: contain; scrollbar-gutter: stable; }
.qbot-main { min-height: 0; }
.qbot-mainBody {
  flex: 1 1 auto;
  min-height: 0;
  max-height: calc(100vh - 200px);
  /* 横向 20px：内容首列（KPI / 卡片 / 事实行）和 tab 文字落在同一条竖线上，
     顺带跟左栏之间留出呼吸（截图里 tab 文字在 186、内容在 171，差 15px 就是这么来的）；
     顶部 10px 与 tab 条「四周 10px」的节奏对齐 */
  padding: 10px 20px 8px;
  overflow-y: auto;
  overflow-x: hidden;
  overscroll-behavior: contain;
  scrollbar-gutter: stable;
}
/* 编辑/新增表单的顶部返回条（返回 + 当前在编什么），比滚到底找取消快 */
.qbot-editHead { flex: none; display: flex; align-items: center; gap: 12px; padding: 0 0 12px; }
.qbot-editHead .qbot-btn { flex: none; }
.qbot-editHead strong { min-width: 0; font: var(--q-fs-14); font-weight: 500; color: var(--q-fg-1); }

/* ── 17. 配置页：行距放开，别再挤成一坨 ──────────────────────────────── */
.qbot-configPage { gap: 24px; }
.qbot-settingRow { padding: 16px 0; column-gap: 24px; row-gap: 8px; }
.qbot-settingCopy { gap: 8px; }
.qbot-settingDesc { line-height: 1.6; }
.qbot-settingControl { gap: 8px; }

/* 配置页横向留白：分组标题顶格，配置项相对标题往右缩进 2 个汉字（约 26px），形成层级。
   行分隔线仍是整行贯通的（border-top 在 padding 之外照旧）。 */
.qbot-moreGroup .qbot-moreGroupHead { padding: 12px 0 4px; gap: 10px; }
.qbot-moreGroup .qbot-settingRow { padding: 16px 0 16px 26px; }
.qbot-moreGroup .qbot-settingRow:first-child { padding-top: 8px; }
/* 分组标题加粗高亮：比下面的说明高一档（14 / 600 / 主文字色），别和说明糊在一起 */
.qbot-moreGroupHead strong {
  font: var(--q-fs-14);
  font-weight: 600;
  color: var(--q-fg-1);
}

/* ── 18. 主机器人：头像左上角一枚金色皇冠（不占行内空间，也不挡开关） ── */
.qbot-sideRow,
.qbot-botCard,
.qbot-botAvatar { position: relative; }
.qbot-primaryMark {
  position: absolute;
  top: -6px;
  left: -5px;
  width: 16px;
  height: 16px;
  color: var(--q-gold, #f5c542);
  filter: drop-shadow(0 1px 1px rgba(0, 0, 0, .32));
  pointer-events: none;
}
.qbot-botAvatar .qbot-primaryMark {
  top: -6px;
  left: -6px;
  width: 17px;
  height: 17px;
}

/* ── 19. 顶部 chrome：页头一行 + 右栏自己的 tab 条 ───────────────────────
   布局约定：左右两列，左列是机器人列表（顶到页头下沿），右列顶部才是 tab 条。
   页头只放「标题 + 检查更新」，不再横跨 tab 行；tab 条留在右栏，跟着内容走。 */
.qbot-title {
  position: sticky;
  top: 0;
  z-index: 40;
  display: block;
  margin: -2px 0 0;
  padding: 8px 16px;
  border-bottom: .5px solid var(--q-line-2);
  background: var(--q-bg-1);
}
.qbot-titleRow { display: flex; align-items: center; justify-content: space-between; gap: 16px; min-width: 0; }
/* 右栏顶部 tab 条：贴页头下沿留一口气，只有右列有它；高度写死，避免切换时抖。
   左侧 10px + 标签自身 10px 内边距 = 20px，正好和下面内容区（mainBody 左右各 20px）对齐；
   标签内边距留足 10px，鼠标悬停时那块高亮才不会把文字勒在边上。 */
.qbot-main > .qbot-tabs {
  flex: none;
  height: 44px;
  min-height: 44px;
  max-height: 44px;
  align-items: stretch;
  gap: 8px;
  padding: 4px 0 0 10px;
  overflow-y: hidden;
  background: var(--q-bg-1);
}
.qbot-main > .qbot-tabs > .qbot-tab {
  flex: none;
  display: inline-flex;
  align-items: center;
  padding: 0 10px;
  border-radius: var(--q-r-sm);
  line-height: 20px;
  white-space: nowrap;
}
.qbot-main { overflow: hidden; }
.qbot-mainBody { max-height: 100%; }

/* ── 20. 消息归档：从「贴进页面的弹窗」变成页面的一部分 ──────────────────
   历史包袱：归档是整块弹窗原样搬进右栏的——固定高度、圆角白卡、单独一条
   底栏（一枚刷新按钮孤零零吊在页面底部），下面还空出一大片；机器人回复又是
   一大块淡蓝。整块看着像外挂窗口，跟 DSH 的灰阶页面是两回事。
   改法：拆掉边框卡、双栏吃掉右栏剩余高度、刷新并进标题行、颜色回灰阶。 */

/* 1) 内嵌形态：吃掉剩余高度，固定高度 / 入场动画 / 白卡底一律取消 */
.qbot-mainBody > .qbot-embedShell { flex: 1 1 auto; min-height: 0; }
.qbot-modal.is-embedded { height: auto; animation: none; background: transparent; }
.qbot-modal.is-embedded > .qbot-modalHead { padding: 16px 0 12px; }
/* 说明文字别在刷新按钮底下铺满整行 */
.qbot-modal.is-embedded > .qbot-modalHead p { max-width: 820px; }

/* 2) 双栏：去掉边框与圆角，只留 0.5px 中线 + 页头下一条分界 */
.qbot-modal.is-embedded .qbot-archSplit {
  margin: 0;
  min-height: 280px;
  border: 0;
  border-top: .5px solid var(--q-line-2);
  border-radius: 0;
  background: transparent;
}
.qbot-modal.is-embedded .qbot-archSide {
  width: 268px;
  padding: 8px 8px 8px 0;
  border-right: .5px solid var(--q-line-2);
  background: transparent;
}
/* 展开的会话组原来靠左栏灰底托着，页面变白后整块灰会浮成一堆灰卡 */
.qbot-modal.is-embedded .qbot-convGroup.is-open { background: transparent; }

/* 3) 选中月份 / 计数徽章 / 头像：宿主是近黑灰阶，这儿别再抢蓝色 */
.qbot-convMonth.is-active { background: var(--q-active); }
.qbot-convMonth.is-active .qbot-convMonthName { color: var(--q-fg-1); }
.qbot-convGroupMembers { background: var(--q-hover); color: var(--q-fg-2); }
.qbot-convGroupCount { border: 0; background: var(--q-hover); color: var(--q-fg-2); }
.qbot-avatar { color: var(--q-fg-3); }

/* 4) 消息：机器人回复不再套淡蓝卡片，直接铺正文（同宿主聊天区）；
      用户消息留一枚淡灰气泡，左右一白一灰，扫读时分得清 */
.qbot-msgBody { border-radius: var(--q-r-md); background: var(--q-bg-subtle); box-shadow: none; }
.qbot-msgCard.is-bot .qbot-msgBody { padding: 0; border-radius: 0; background: transparent; }
.qbot-msgQuote { border-left: 3px solid var(--q-line-2); background: var(--q-bg-subtle); }

/* ── 20. 右栏里的定时消息：只留一个滚动容器（.qbot-mainBody） ─────────────
   内层 .qbot-modalBody / .qbot-editForm / .qbot-modalListScroll 自带 overflow + contain，
   面板形态下会把滚轮吃掉（滚到内层边界就不动了），这里全部放开，统一交给外层滚；
   「保存/取消」条改成 sticky 沉底，滚到哪都能点。 */
.qbot-schedRoot.is-pane { flex: 0 0 auto; }
.qbot-schedRoot.is-pane .qbot-modalBody,
.qbot-schedRoot.is-pane .qbot-editForm,
.qbot-schedRoot.is-pane .qbot-modalListScroll,
.qbot-schedRoot.is-pane .qbot-schedDetail,
.qbot-schedRoot.is-pane .qbot-schedDetailBody { height: auto; overflow: visible; overscroll-behavior: auto; }
.qbot-schedRoot.is-pane .qbot-schedEditFoot {
  position: sticky;
  bottom: 0;
  z-index: 2;
  background: var(--q-bg-1);
  border-top: .5px solid var(--q-line-2);
}

/* ── 21. 定时编辑：主表单只留三件事，细节收起来 ─────────────────────────
   说明文字从每行底下收进 title（hover 才出）——一行一个字段，视觉密度直接干到一半；
   时区 / 星期过滤这类「九成场景不用碰」的项折进「高级选项」，默认收起。 */
.qbot-schedForm .qbot-editHint { display: none; }
.qbot-schedAdvanced {
  border: .5px dashed var(--q-line-3);
  border-radius: var(--q-r-md);
  padding: 12px;
}
.qbot-schedAdvanced > summary {
  display: flex;
  align-items: center;
  gap: 8px;
  list-style: none;
  color: var(--q-fg-2);
  font: var(--q-fs-13);
  font-weight: 500;
  cursor: pointer;
}
.qbot-schedAdvanced > summary::-webkit-details-marker { display: none; }
.qbot-schedAdvanced > summary::before { content: "＋"; color: var(--q-fg-3); font-size: 12px; }
.qbot-schedAdvanced[open] > summary::before { content: "－"; }
.qbot-schedAdvancedBody { display: flex; flex-direction: column; gap: 12px; padding-top: 12px; }

/* ── 设置菜单分区（settings.section id=qqbot）：扫码接入 + 连接状态 ────────
   渲染在宿主设置面板的滚动容器里（.options 自带 24px 内边距），所以这里
   不设 padding/高度/自己的滚动，只排内容；卡片沿用工作台那套「card-fill 底、
   radius 16、无边框无阴影」，一个分区两张卡，超过 3 张就该拆页了。 */
.qbot-sec {
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
  padding: 8px 0 0;
  background: transparent;
  color: var(--q-fg-1);
  font-family: var(--dsw-font-family, system-ui, sans-serif);
  font-size: 14px;
  line-height: 22px;
}

.qbot-secHead { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; min-width: 0; }
.qbot-secHeadText { min-width: 0; display: flex; flex-direction: column; gap: 4px; }
.qbot-secHead h2 { margin: 0; font: var(--q-fs-16); font-weight: 600; color: var(--q-fg-1); }
.qbot-secHead p { margin: 0; font: var(--q-fs-13); color: var(--q-fg-3); }
.qbot-secHead > .qbot-btn { flex: none; }

/* 机器人卡片网格：两个机器人并排；设置页分区只有 564px 宽，列宽须小于 276px */
.qbot-secBots { min-width: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 12px; }
.qbot-secBot {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px;
  border-radius: var(--q-r-lg);
  background: var(--q-card);
}
.qbot-secBot.is-disabled { opacity: .75; }
/* 资料头：平台头像 + 显示名称 / 状态 */
.qbot-secBotProfile { display: flex; align-items: center; gap: 12px; min-width: 0; }
.qbot-secAvatar {
  position: relative; flex: none; display: inline-flex; align-items: center; justify-content: center;
  width: 44px; height: 44px; border-radius: 12px;
  color: var(--q-business, #3370ff);
  background: color-mix(in srgb, var(--q-business, #3370ff) 10%, var(--q-bg-2, transparent));
}
.qbot-secAvatarImg { width: 100%; height: 100%; border-radius: inherit; object-fit: cover; }
.qbot-secAvatarGlyph { width: 24px; height: 24px; }
.qbot-secAvatar .qbot-primaryMark { top: -7px; left: -7px; width: 20px; height: 20px; }
.qbot-secBotIdentity { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.qbot-secBotNameRow { display: flex; align-items: center; gap: 8px; min-width: 0; }
.qbot-secBotName {
  min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis;
  font: var(--q-fs-14); font-weight: 600; color: var(--q-fg-1);
}
.qbot-secBotSub { display: flex; align-items: center; gap: 8px; min-width: 0; font: var(--q-fs-12); color: var(--q-fg-3); }
.qbot-secBotNick { min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.qbot-secBotProfile > .qbot-switch { flex: none; }
/* 主机器人标记：金色文字（--q-gold 只定义在工作台壳上，这里走回退值） */
.qbot-secBotRole { flex: none; font: var(--q-fs-12); color: var(--q-gold, #d4a017); }
/* 卡片内事实自适应两列：窄到装不下时落单列，时间戳不被挤成省略号 */
.qbot-secBot .qbot-secFacts { grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 10px 12px; }
.qbot-secBotFoot { display: flex; align-items: center; justify-content: flex-end; gap: 8px; flex-wrap: wrap; }
.qbot-secBotFoot .qbot-btn { height: 28px; min-height: 28px; padding: 0 12px; font-size: 12px; }

/* 手动填写：卡片只有 500 多宽，两列会把 AppSecret 挤成一条缝，强制单列 */
.qbot-secManual { min-width: 0; display: flex; flex-direction: column; gap: 12px; }
.qbot-secForm { grid-template-columns: minmax(0, 1fr); }

.qbot-secCard {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px 20px;
  border-radius: var(--q-r-lg);
  background: var(--q-card);
}
.qbot-secCardHead { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-width: 0; }
.qbot-secCardHead > strong { min-width: 0; font: var(--q-fs-13); font-weight: 600; color: var(--q-fg-1); }
.qbot-secCardBody { min-width: 0; display: flex; flex-direction: column; gap: 12px; }

/* 状态事实：两列网格，值单行省略（完整值挂 title） */
.qbot-secFacts { min-width: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px 16px; }
.qbot-secFact { min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.qbot-secFact > span { font: var(--q-fs-12); color: var(--q-fg-3); }
.qbot-secFact > strong {
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  font: var(--q-fs-13);
  font-weight: 600;
  color: var(--q-fg-1);
}
.qbot-secFact[data-tone="success"] > strong { color: var(--q-ok); }
.qbot-secFact[data-tone="error"] > strong { color: var(--q-err); }

.qbot-secError { margin: 0; font: var(--q-fs-12); color: var(--q-err); overflow-wrap: anywhere; }
.qbot-secLinked { margin: 0; font: var(--q-fs-12); font-weight: 600; color: var(--q-ok); overflow-wrap: anywhere; }

/* ── 22. 脚本生成进度：不确定进度条（后台生成没百分比，脉动式表达「在跑」） ── */
.qbot-schedGen.is-pending { display: flex; flex-direction: column; gap: 8px; }
.qbot-schedGenBar {
  position: relative;
  height: 6px;
  border-radius: 999px;
  background: var(--q-bg-subtle);
  overflow: hidden;
}
.qbot-schedGenBar > span {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: 40%;
  border-radius: 999px;
  background: var(--q-business);
  animation: qbotGenSlide 1.4s ease-in-out infinite;
}
.qbot-schedGenBar.is-row { height: 3px; margin-top: 8px; }
@keyframes qbotGenSlide {
  0% { left: -40%; }
  100% { left: 100%; }
}
@media (prefers-reduced-motion: reduce) {
  .qbot-schedGenBar > span { animation: none; left: 30%; }
}

/* 生成中的行外提示带：和错误条同一条视觉通道（都在清单行下方单独一条） */
.qbot-schedGenNotice {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 8px;
  padding: 8px 12px;
  border-radius: var(--q-r-sm);
  background: color-mix(in srgb, var(--q-business) 8%, transparent);
  color: var(--q-fg-2);
  font: var(--q-fs-12);
}
.qbot-schedGenNotice .qbot-schedGenBar { flex: 1 1 auto; min-width: 80px; }
.qbot-schedGenNotice > span { flex: none; }

/* ══════════════════════════════════════════════════════════════════════════
   定时消息 · 按群分组重排版（2026-12-21）
   概览条 + 搜索/视图切换 + 按会话分组的任务卡 + 跨群复制弹窗。
   宽度响应走 schedgroup 容器查询（面板宽度变化才触发，视口 @media 不触发）。
   ══════════════════════════════════════════════════════════════════════════ */

/* 列表主体：概览 / 工具栏吸顶，仅卡片区随整页滚动。
   注意：父级 .qbot-modalListScroll 是定高 flex 列 + overflow:auto，直接子元素必须 flex:none，
   否则会被压扁、滚动条出不来（项目已知坑）。 */
.qbot-schedListBody { flex: none; min-width: 0; display: flex; flex-direction: column; gap: 16px; padding-top: 12px; }

/* 概览统计：四个数字卡。auto-fit 让它按实际宽度自然折行，不依赖容器查询祖先。 */
.qbot-schedOverview { min-width: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(96px, 1fr)); gap: 10px; }
.qbot-schedStat {
  position: relative; overflow: hidden; box-sizing: border-box;
  min-width: 0; display: flex; flex-direction: column; gap: 8px;
  padding: 14px 14px 13px; border: 1px solid var(--q-line-1); border-radius: var(--q-r-md);
  background: var(--q-bg-1); box-shadow: var(--q-shadow-1);
}
/* 顶部状态色条：总数中性、启用绿、今日蓝、需关注红，给四张卡一点色彩层次。 */
.qbot-schedStat::before {
  content: ""; position: absolute; left: 0; right: 0; top: 0; height: 3px;
  background: var(--q-line-3);
}
.qbot-schedStat.is-ok::before { background: var(--q-ok); }
.qbot-schedStat.is-info::before { background: var(--q-business); }
.qbot-schedStat.is-warn::before { background: var(--q-err); }
.qbot-schedStatLabel { min-width: 0; color: var(--q-fg-3); font: var(--q-fs-12); overflow-wrap: anywhere; }
.qbot-schedStatValue { min-width: 0; color: var(--q-fg-1); font: var(--q-fs-24); font-variant-numeric: tabular-nums; line-height: 1.1; }
.qbot-schedStat.is-ok .qbot-schedStatValue { color: var(--q-ok); }
.qbot-schedStat.is-info .qbot-schedStatValue { color: var(--q-business); }
.qbot-schedStat.is-warn .qbot-schedStatValue { color: var(--q-err); }

/* 搜索 + 视图切换：独立浅底圆角条，不再复用面板工具栏的 sticky 灰底。 */
.qbot-schedFilterBar {
  min-width: 0; display: flex; align-items: center; gap: 10px; box-sizing: border-box;
  padding: 8px 10px; border: 1px solid var(--q-line-1); border-radius: var(--q-r-md);
  background: var(--q-bg-subtle);
}
.qbot-schedSearch {
  flex: 1 1 auto; min-width: 0; box-sizing: border-box;
  height: 34px; padding: 0 12px;
  border: 1px solid var(--q-line-2); border-radius: var(--q-r-sm);
  background: var(--q-bg-1); color: var(--q-fg-1); font: var(--q-fs-13);
}
.qbot-schedSearch::placeholder { color: var(--q-fg-4); }
.qbot-schedSearch:focus { outline: none; border-color: var(--q-business); box-shadow: 0 0 0 3px color-mix(in srgb, var(--q-business) 12%, transparent); }
.qbot-schedViewSeg { flex: none; display: inline-flex; align-items: center; padding: 2px; border-radius: var(--q-r-sm); background: var(--q-hover); }
.qbot-schedViewSeg .qbot-segBtn { flex: none; }

/* 分组头：群头像 + 群名 + 条数徽标。沿用 .qbot-schedGroupTitle::after 的右侧分隔线。 */
.qbot-schedGroupAvatar {
  flex: none; display: inline-grid; place-items: center; width: 20px; height: 20px;
  border-radius: 6px; font-size: 11px; font-weight: 600; letter-spacing: 0;
  color: var(--q-business); background: color-mix(in srgb, var(--q-business) 14%, transparent);
}
.qbot-schedGroupAvatar[data-scope="c2c"] { color: var(--q-fg-2); background: var(--q-hover); }
.qbot-schedGroupName { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
/* 任务卡墙：CSS Grid 自适应列，宽屏 2 列、窄屏 1 列，列宽下限 250px。
   auto-fill 按容器实际宽度折行，不依赖视口断点（面板内可靠）。 */
.qbot-schedCards {
  min-width: 0; display: grid; gap: 12px; padding: 4px 8px 2px;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
}

/* 单张任务卡：纵向三区——顶部(head) / 内容(main) / 底部(ops)。
   内容区 flex:1 撑开，让同排卡片等高；整卡有浅底 + 细边 + 圆角，弱化按钮描边。 */
.qbot-schedCard {
  min-width: 0; display: flex; flex-direction: column; align-items: stretch; gap: 10px;
  box-sizing: border-box; padding: 14px; border: 1px solid var(--q-line-2); border-radius: 10px;
  background: var(--q-bg-1); transition: background .14s ease, border-color .14s ease;
}
.qbot-schedCard:hover { background: var(--q-card-hover); border-color: var(--q-line-3); }
.qbot-schedCard.is-disabled { opacity: .6; }
.qbot-schedCard.is-failed { border-color: color-mix(in srgb, var(--q-err) 45%, var(--q-line-2)); }
.qbot-schedCard.is-failed:hover { border-color: var(--q-err); }

/* 顶部：触发时刻 + 类型徽标（左），状态徽标（右）。 */
.qbot-schedCardHead { min-width: 0; display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.qbot-schedWhen { min-width: 0; display: flex; flex-direction: row; align-items: center; gap: 8px; flex-wrap: wrap; }
.qbot-schedWhenBig {
  flex: none; color: var(--q-fg-1); font: var(--q-fs-16); font-weight: 600;
  font-variant-numeric: tabular-nums; line-height: 1.1;
}
.qbot-schedWhenKind {
  flex: none; max-width: 100%; padding: 1px 8px; border-radius: 999px;
  color: var(--q-business); background: color-mix(in srgb, var(--q-business) 12%, transparent);
  font: var(--q-fs-11); line-height: 16px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.qbot-schedWhenKind[data-type="at"] { color: var(--q-warn); background: color-mix(in srgb, var(--q-warn) 14%, transparent); }
.qbot-schedWhenKind[data-type="interval"] { color: var(--q-ok); background: color-mix(in srgb, var(--q-ok) 14%, transparent); }
.qbot-schedCardHead .qbot-schedTop { flex: none; justify-content: flex-end; min-height: 0; }

/* 中部：内容 + 元信息，flex:1 撑开卡片高度。 */
.qbot-schedCardMain { flex: 1 1 auto; min-width: 0; min-height: 0; display: flex; flex-direction: column; gap: 8px; }
.qbot-schedCardMain .qbot-schedContent { font: var(--q-fs-13); font-weight: 500; }
.qbot-schedCardMain .qbot-schedMeta { gap: 4px 12px; margin-top: auto; padding-top: 8px; border-top: .5px solid var(--q-line-1); }
/* 元信息高亮：群归属用蓝、来源用琥珀，两个字段一眼区分。 */
.qbot-schedMetaChat,
.qbot-schedMetaSource {
  display: inline-flex; align-items: center; flex: none;
  padding: 1px 7px; border-radius: var(--q-r-xs);
  font: var(--q-fs-11); font-weight: 500; line-height: 16px;
}
.qbot-schedMetaChat {
  color: var(--q-business); background: color-mix(in srgb, var(--q-business) 10%, transparent);
}
.qbot-schedMetaSource {
  color: var(--dsw-alias-state-warn-label, #b26a00); background: color-mix(in srgb, var(--q-warn) 12%, transparent);
}
.qbot-schedCopy { color: var(--q-business); }
.qbot-schedCard .qbot-schedDivider { display: none; }

/* 底部：操作区整行铺开、左对齐、可换行；按钮弱化描边。 */
.qbot-schedCard .qbot-schedOps {
  width: 100%; margin-left: 0; justify-content: flex-start; align-self: auto;
  padding-top: 10px; border-top: .5px solid var(--q-line-1); gap: 6px;
}
.qbot-schedCard .qbot-schedOps .qbot-btn {
  min-height: 26px; padding: 4px 10px; border-color: transparent;
  background: var(--q-bg-subtle); border-radius: 6px;
}
.qbot-schedCard .qbot-schedOps .qbot-btn:hover { border-color: var(--q-line-3); }
.qbot-schedCard .qbot-schedOps .qbot-btnDanger { color: var(--q-err); background: color-mix(in srgb, var(--q-err) 8%, transparent); }
.qbot-schedCard .qbot-schedOps .qbot-btnDanger:hover { border-color: color-mix(in srgb, var(--q-err) 40%, transparent); }
/* 三点「更多操作」按钮：推到操作区最右，与外露的查看/编辑分隔感。 */
.qbot-schedMoreBtn { flex: none; margin-left: auto; min-width: 30px; height: 26px; display: inline-flex; align-items: center; justify-content: center; border: 1px solid transparent; border-radius: 6px; background: var(--q-bg-subtle); color: var(--dsw-alias-label-secondary, #646a73); font-size: 16px; line-height: 1; cursor: pointer; }
.qbot-schedMoreBtn:hover, .qbot-schedMoreBtn.is-on { background: var(--q-hover); color: var(--q-business); border-color: var(--q-line-3); }
/* 三点菜单：fixed 挂到 body，右对齐按钮，避免被卡片 overflow 裁切。 */
.qbot-schedOpsMenu { position: fixed; z-index: 200; min-width: 132px; display: flex; flex-direction: column; gap: 2px; padding: 5px; border: 1px solid var(--q-line-2, var(--dsw-alias-border-l2, #e5e6eb)); border-radius: 10px; background: var(--dsw-alias-bg-layer-1, #fff); box-shadow: var(--q-shadow-2, 0 6px 20px rgba(0, 0, 0, .14)); transform: translateX(-100%); }
.qbot-schedOpsItem { min-width: 0; padding: 7px 12px; border: 0; border-radius: 6px; background: transparent; color: var(--dsw-alias-label-primary, #1f2329); font: inherit; font-size: 12px; text-align: left; white-space: nowrap; cursor: pointer; }
.qbot-schedOpsItem:hover { background: var(--q-hover, var(--dsw-alias-interactive-bg-hover, #eef0f3)); }
.qbot-schedOpsItem.is-danger { color: var(--q-err, #d54941); }
.qbot-schedOpsItem.is-danger:hover { background: color-mix(in srgb, var(--q-err, #d54941) 8%, transparent); }
.qbot-schedOpsSep { height: 1px; margin: 3px 4px; background: var(--q-line-1, var(--dsw-alias-border-l1, #eef0f3)); }

/* 内容折叠：默认 4 行，点击整块或「展开全文」切换。
   max-height 兜底老内核不认 line-clamp 的情况；pre-wrap 保留任务指令里的换行。 */
.qbot-schedContent.is-clamped {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 4;
  line-clamp: 4;
  overflow: hidden;
  max-height: 84px;
}
.qbot-schedContent.is-toggleable { cursor: pointer; border-radius: 4px; transition: color .14s ease; }
.qbot-schedContent.is-toggleable:hover { color: var(--q-business); }
.qbot-schedContentToggle {
  align-self: flex-start; flex: none;
  padding: 0; border: 0; background: none;
  color: var(--q-business); font: var(--q-fs-12); cursor: pointer;
}
.qbot-schedContentToggle:hover { text-decoration: underline; }
.qbot-schedContentToggle:focus-visible { outline: 2px solid color-mix(in srgb, var(--q-business) 55%, transparent); outline-offset: 2px; }

/* cron 表达式较长：中等字号 + 允许换行，避免撑宽顶部行。 */
.qbot-schedWhenBig[data-type="cron"] {
  font: var(--q-fs-14); line-height: 1.2; overflow-wrap: anywhere; max-width: 100%;
}

/* ── 任务内容全文弹窗（点「展开全文」打开） ── */
.qbot-schedContentDialog { width: min(620px, 100%); height: min(72vh, 600px); }
.qbot-schedContentDialogBody {
  gap: 12px; padding: 16px 20px;
  overflow-y: auto; overflow-x: hidden; overscroll-behavior: contain;
}
.qbot-schedContentFull {
  min-width: 0; box-sizing: border-box;
  padding: 14px 16px; border: 1px solid var(--q-line-1); border-radius: var(--q-r-sm);
  background: var(--q-bg-subtle); color: var(--q-fg-1); font: var(--q-fs-14); line-height: 1.7;
  white-space: pre-wrap; overflow-wrap: anywhere; user-select: text;
}
/* footer 与内容区左右对齐（20px），顶部加分隔线，底部间距收小。 */
.qbot-schedContentDialog .qbot-modalFoot {
  padding: 12px 20px 16px; border-top: .5px solid var(--q-line-1);
}

/* ── 跨群复制弹窗 ── */
.qbot-schedCopyDialog { width: min(560px, 100%); height: min(76vh, 640px); }
/* 弹窗 body 必须可滚动：否则源任务超长内容会把目标群区域挤出可视区（本项目已知坑）。 */
.qbot-schedCopyBody {
  gap: 14px; padding: 4px 20px 12px;
  overflow-y: auto; overflow-x: hidden; overscroll-behavior: contain;
}
.qbot-schedCopySource { min-width: 0; flex: none; display: flex; flex-direction: column; gap: 8px; }
.qbot-schedCopySectionLabel { color: var(--q-fg-3); font: var(--q-fs-12); }
.qbot-schedCopySourceCard {
  min-width: 0; display: flex; align-items: flex-start; gap: 12px;
  padding: 10px 12px; border: 1px solid var(--q-line-1); border-radius: var(--q-r-sm);
  background: var(--q-bg-subtle);
}
.qbot-schedCopySourceCard .qbot-schedWhenBig { flex: none; width: 60px; text-align: center; font-size: 15px; }
.qbot-schedCopySourceCard .qbot-schedContent.is-clamped { -webkit-line-clamp: 3; line-clamp: 3; max-height: 63px; }
.qbot-schedCopySourceInfo { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: 6px; }
.qbot-schedCopySummary { flex: none; }
.qbot-schedCopyTargets { min-width: 0; flex: 1 1 auto; min-height: 160px; display: flex; flex-direction: column; gap: 8px; }
.qbot-schedCopyTargetsHead { flex: none; display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.qbot-schedCopyTargetsHead strong { color: var(--q-fg-1); font: var(--q-fs-13); font-weight: 600; }
.qbot-schedCopyTargetActions { flex: none; display: flex; gap: 6px; }
.qbot-schedCopyTargets > .qbot-schedSearch { flex: none; }
.qbot-schedCopyList { flex: 1 1 auto; min-height: 120px; max-height: 260px; gap: 6px; overflow-y: auto; overscroll-behavior: contain; }
.qbot-schedCopyRow {
  flex: none; min-width: 0; display: flex; align-items: center; gap: 10px; box-sizing: border-box;
  padding: 8px 10px; border: 1px solid var(--q-line-2); border-radius: var(--q-r-sm);
  background: var(--q-bg-1); color: var(--q-fg-1); font: inherit; text-align: left; cursor: pointer;
}
.qbot-schedCopyRow:hover:not(:disabled) { background: var(--q-hover); }
.qbot-schedCopyRow.is-checked { border-color: var(--q-business); background: color-mix(in srgb, var(--q-business) 8%, var(--q-bg-1)); }
.qbot-schedCopyRow.is-source { opacity: .55; cursor: default; }
.qbot-schedCopyCheck { flex: none; width: 16px; height: 16px; display: grid; place-items: center; border: 1px solid var(--q-line-3); border-radius: 4px; font-size: 11px; color: #fff; }
.qbot-schedCopyRow.is-checked .qbot-schedCopyCheck { border-color: var(--q-business); background: var(--q-business); }
.qbot-schedCopyRowName { flex: 1 1 auto; min-width: 0; font: var(--q-fs-13); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.qbot-schedCopyTag { flex: none; padding: 1px 8px; border-radius: 999px; background: var(--q-bg-subtle); color: var(--q-fg-3); font: var(--q-fs-11); line-height: 16px; }

/* ── 新增/编辑表单：三张卡片居中 + 左侧竖向步骤条 ──
   覆盖全局把 .qbot-schedSection 扁平化的规则（1922 行的 border:0 / shadow:none）。 */
.qbot-schedForm { gap: 16px; width: 100%; max-width: 680px; margin-inline: auto; }
.qbot-schedStep { min-width: 0; display: flex; align-items: stretch; gap: 14px; }

/* 竖向步骤条：编号圆点 + 连接线（圆点用 counter 自动编号，中英文顺序一致）。 */
.qbot-schedStepRail { flex: none; position: relative; width: 28px; }
.qbot-schedStepRail::before {
  counter-increment: qbot-schedStep; content: counter(qbot-schedStep);
  position: absolute; top: 12px; left: 2px; z-index: 1;
  width: 24px; height: 24px; border-radius: 50%;
  display: grid; place-items: center; box-sizing: border-box;
  background: var(--q-business); color: #fff;
  font-size: 13px; font-weight: 700; line-height: 1; font-variant-numeric: tabular-nums;
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--q-business) 12%, transparent);
}
.qbot-schedStep:not(:last-child) .qbot-schedStepRail::after {
  content: ""; position: absolute; left: 13px; top: 40px; bottom: -28px;
  width: 2px; border-radius: 2px;
  background: color-mix(in srgb, var(--q-business) 30%, var(--q-line-2));
}

.qbot-schedForm .qbot-schedSection {
  flex: 1 1 auto; min-width: 0;
  border: 1px solid var(--q-line-2); border-radius: var(--q-r-md);
  background: var(--q-bg-1); box-shadow: var(--q-shadow-1);
  padding: 0; overflow: hidden;
  transition: border-color .16s ease, box-shadow .16s ease;
}
.qbot-schedForm .qbot-schedSection:focus-within {
  border-color: color-mix(in srgb, var(--q-business) 42%, var(--q-line-2));
  box-shadow: var(--q-shadow-2);
}
.qbot-schedForm .qbot-schedSectionHead {
  align-items: center; gap: 10px; flex-wrap: wrap;
  padding: 12px 16px; border-bottom: .5px solid var(--q-line-1); border-radius: 0;
  background: linear-gradient(100deg, color-mix(in srgb, var(--q-business) 8%, var(--q-bg-1)), var(--q-bg-1) 76%);
}
.qbot-schedForm .qbot-schedSectionTitle { font: var(--q-fs-14); font-weight: 600; color: var(--q-fg-1); }
.qbot-schedForm .qbot-schedSectionDesc { flex: 1 1 100%; margin: 0; padding-left: 0; font: var(--q-fs-12); color: var(--q-fg-3); }
.qbot-schedForm .qbot-schedSectionBody { padding: 16px; gap: 14px; }

/* ── 编辑/新增表单底部操作栏贴底 ──
   工作台面板 / 设置页两种形态下，操作栏都贴滚动容器底部并收紧底部留白，
   消除按钮行下方的空隙（全局 .qbot-modalFoot 的 padding-bottom:24px 是空隙来源）。 */
.qbot-schedRoot .qbot-schedEditFoot {
  position: sticky; bottom: 0; z-index: 3;
  padding: 12px var(--qbot-gutter, 20px);
  background: var(--q-bg-1);
  border-top: .5px solid var(--q-line-2);
}

/* ── 按群配置：Hero 概览 + 群覆盖卡片墙 ── */
.qbot-overridePage { min-width: 0; display: flex; flex-direction: column; gap: 16px; }
.qbot-overrideHero { min-width: 0; display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap; padding: 16px; border: 1px solid var(--dsw-alias-border-l1, #eef0f3); border-radius: 12px; background: var(--dsw-alias-bg-layer-1, #fff); box-shadow: var(--q-shadow-2); }
.qbot-overrideHero.is-on { border-color: color-mix(in srgb, var(--q-business) 32%, transparent); background: linear-gradient(120deg, color-mix(in srgb, var(--q-business) 8%, var(--dsw-alias-bg-layer-1, #fff)), var(--dsw-alias-bg-layer-1, #fff) 72%); }
.qbot-overrideHeroMain { min-width: 0; display: flex; flex-direction: column; gap: 8px; }
.qbot-overrideHeroTitle { min-width: 0; display: flex; align-items: center; gap: 8px; }
.qbot-overrideHeroTitle > strong { font-size: 13px; font-weight: 700; color: var(--dsw-alias-label-primary, #1f2329); }
.qbot-overrideHeroIcon { flex: none; width: 28px; height: 28px; display: inline-grid; place-items: center; border-radius: 8px; background: var(--dsw-alias-interactive-bg-hover, #f2f3f5); color: var(--dsw-alias-label-secondary, #646a73); font-size: 16px; font-weight: 700; }
.qbot-overrideHero.is-on .qbot-overrideHeroIcon { background: var(--q-business); color: #fff; }
.qbot-overrideHeroDesc { min-width: 0; font-size: 12px; line-height: 1.5; color: var(--dsw-alias-label-secondary, #646a73); overflow-wrap: anywhere; }
.qbot-overrideHeroSide { min-width: 0; display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
.qbot-overrideHeroStat { display: inline-flex; padding: 5px 10px; border-radius: 999px; font-size: 12px; font-weight: 600; color: var(--q-business); background: color-mix(in srgb, var(--q-business) 10%, transparent); font-variant-numeric: tabular-nums; white-space: nowrap; }
.qbot-overrideAddIcon { margin-right: 4px; font-size: 14px; line-height: 1; font-weight: 700; }
.qbot-overrideGrid { min-width: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 12px; }
.qbot-overrideCard { min-width: 0; display: flex; flex-direction: column; gap: 12px; padding: 14px; border: 1px solid var(--dsw-alias-border-l1, #eef0f3); border-radius: 12px; background: var(--dsw-alias-bg-layer-1, #fff); transition: border-color .15s ease, box-shadow .15s ease; }
.qbot-overrideCard:hover { border-color: color-mix(in srgb, var(--q-business) 40%, var(--dsw-alias-border-l2, #dfe1e5)); box-shadow: var(--q-shadow-1); }
.qbot-overrideCardTop { min-width: 0; display: flex; align-items: center; gap: 8px; padding-bottom: 12px; border-bottom: 1px solid var(--dsw-alias-border-l1, #eef0f3); }
.qbot-overrideCardIcon { flex: none; width: 26px; height: 26px; display: inline-grid; place-items: center; border-radius: 8px; background: color-mix(in srgb, var(--q-business) 14%, transparent); color: var(--q-business); font-size: 13px; font-weight: 700; }
.qbot-overrideCardWho { min-width: 0; flex: 1 1 auto; display: flex; flex-direction: column; gap: 2px; }
.qbot-overrideCardName { min-width: 0; font-size: 13px; font-weight: 600; color: var(--dsw-alias-label-primary, #1f2329); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.qbot-overrideCardId { min-width: 0; font-size: 11px; font-weight: 400; color: var(--dsw-alias-label-tertiary, #8f959e); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.qbot-overrideCardOps { flex: none; display: flex; align-items: center; gap: 6px; }
.qbot-btn.qbot-overrideCardBtn { min-width: 0; height: 28px; padding: 0 10px; font-size: 12px; }
.qbot-overrideCardChips { min-width: 0; display: flex; flex-wrap: wrap; gap: 6px; }
.qbot-overrideChip { display: inline-flex; padding: 3px 8px; border: 1px solid color-mix(in srgb, var(--q-business) 22%, transparent); border-radius: 6px; font-size: 12px; line-height: 1.4; color: var(--q-business); background: color-mix(in srgb, var(--q-business) 7%, transparent); }
.qbot-overrideChip.is-none { color: var(--dsw-alias-label-tertiary, #8f959e); border-color: var(--dsw-alias-border-l1, #eef0f3); background: var(--dsw-alias-bg-layer-2, #f7f8fa); }
.qbot-overrideEmpty { min-width: 0; display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 36px 16px; border: 1px dashed var(--dsw-alias-border-l2, #e5e6eb); border-radius: 12px; text-align: center; }
.qbot-overrideEmptyIcon { width: 44px; height: 44px; display: grid; place-items: center; border-radius: 12px; color: var(--q-business); background: color-mix(in srgb, var(--q-business) 10%, transparent); font-size: 18px; font-weight: 700; }
.qbot-overrideEmpty strong { font-size: 12px; font-weight: 400; line-height: 1.5; color: var(--dsw-alias-label-tertiary, #8f959e); }
.qbot-overrideFoot { min-width: 0; }

/* ── 消息归档：顶部统计 Hero + 分组计数 + 语义色操作按钮 + 空态 ── */
.qbot-archHeadMain { min-width: 0; display: flex; flex-direction: column; gap: 4px; }
.qbot-archHeadTitle { min-width: 0; display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.qbot-archHeadIcon { flex: none; width: 26px; height: 26px; display: inline-grid; place-items: center; border-radius: 8px; background: color-mix(in srgb, var(--q-business) 14%, transparent); color: var(--q-business); font-size: 15px; font-weight: 700; }
.qbot-archHeadStats { min-width: 0; display: inline-flex; align-items: center; gap: 6px; flex-wrap: wrap; margin-left: 4px; }
.qbot-archHeadStats > span { display: inline-flex; padding: 3px 9px; border-radius: 999px; font-size: 12px; font-weight: 600; color: var(--dsw-alias-label-secondary, #646a73); background: var(--dsw-alias-bg-module-platform, #f7f8fa); font-variant-numeric: tabular-nums; white-space: nowrap; }
.qbot-archHeadStats > span:first-child { color: var(--q-business); background: color-mix(in srgb, var(--q-business) 10%, transparent); }
.qbot-convSectionTitle { gap: 6px; align-items: center; }
.qbot-convSectionIcon { flex: none; width: 18px; height: 18px; display: inline-grid; place-items: center; border-radius: 5px; background: color-mix(in srgb, var(--q-business) 12%, transparent); color: var(--q-business); font-size: 11px; }
.qbot-convSectionCount { flex: none; min-width: 18px; height: 16px; padding: 0 6px; display: inline-flex; align-items: center; justify-content: center; border-radius: 999px; background: var(--dsw-alias-bg-module-platform, #f7f8fa); color: var(--dsw-alias-label-tertiary, #8f959e); font-size: 11px; font-weight: 600; font-variant-numeric: tabular-nums; }
.qbot-btn.qbot-archActBtn { height: 30px; min-width: 0; padding: 0 10px; display: inline-flex; align-items: center; gap: 6px; font-size: 12px; }
.qbot-btn.qbot-archActBtn.qbot-btnDanger { background: color-mix(in srgb, var(--q-err, #d54941) 7%, transparent); }
.qbot-archPickEmpty { min-width: 0; max-width: 360px; display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 32px 28px; border: 1px dashed var(--dsw-alias-border-l2, #e5e6eb); border-radius: 14px; text-align: center; }
.qbot-archPickEmptyIcon { width: 48px; height: 48px; display: grid; place-items: center; border-radius: 13px; background: color-mix(in srgb, var(--q-business) 10%, transparent); color: var(--q-business); font-size: 22px; }
.qbot-archPickEmpty strong { font-size: 14px; font-weight: 700; color: var(--dsw-alias-label-primary, #1f2329); }
.qbot-archPickEmpty > span:last-child { font-size: 12px; line-height: 1.6; color: var(--dsw-alias-label-tertiary, #8f959e); overflow-wrap: anywhere; }

/* ── 群规审核：左群列表 + 右内容 两列布局（嵌入控制台） ── */
.qbot-ptContent.is-twoCol { padding: 0; display: flex; overflow: hidden; min-height: 0; margin-top: -10px; }
.qbot-ptModTwoCol { flex: 1 1 auto; min-width: 0; min-height: 0; display: flex; }
.qbot-ptModRail { flex: none; width: 216px; min-height: 0; display: flex; flex-direction: column; gap: 8px; padding: 14px 10px; border-right: 1px solid var(--dsw-alias-border-l1, #eef0f3); background: transparent; overflow: hidden; }
.qbot-ptModRailHead { flex: none; display: flex; align-items: center; gap: 6px; padding: 2px 4px; }
.qbot-ptModRailIcon { flex: none; font-size: 14px; color: var(--q-business); }
.qbot-ptModRailHead strong { flex: 1; min-width: 0; font-size: 13px; font-weight: 700; color: var(--dsw-alias-label-primary, #1f2329); }
.qbot-ptModRailCount { flex: none; min-width: 18px; height: 16px; padding: 0 6px; display: inline-flex; align-items: center; justify-content: center; border-radius: 999px; background: var(--dsw-alias-bg-layer-1, #fff); color: var(--dsw-alias-label-tertiary, #8f959e); font-size: 11px; font-weight: 600; font-variant-numeric: tabular-nums; }
.qbot-ptModRailSearch { flex: none; width: 100%; min-width: 0; box-sizing: border-box; }
.qbot-ptModRailList { flex: 1 1 auto; min-height: 0; display: flex; flex-direction: column; gap: 4px; overflow-y: auto; overscroll-behavior: contain; padding: 2px; }
.qbot-ptModRailItem { flex: none; min-width: 0; display: flex; align-items: center; gap: 8px; padding: 8px; border: 1px solid transparent; border-radius: 9px; background: transparent; color: inherit; font: inherit; text-align: left; cursor: pointer; transition: background .15s ease, border-color .15s ease; }
.qbot-ptModRailItem:hover { background: var(--dsw-alias-interactive-bg-hover, #eef0f3); }
.qbot-ptModRailItem.is-on { border-color: color-mix(in srgb, var(--q-business) 40%, transparent); background: var(--dsw-alias-bg-layer-1, #fff); }
.qbot-ptModRailAvatar { flex: none; width: 30px; height: 30px; display: inline-flex; align-items: center; justify-content: center; border-radius: 9px; background: var(--dsw-alias-bg-module-platform, #eef0f3); color: var(--dsw-alias-label-secondary, #646a73); font-size: 13px; font-weight: 700; }
.qbot-ptModRailItem.is-on .qbot-ptModRailAvatar { background: var(--q-business); color: #fff; }
.qbot-ptModRailText { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.qbot-ptModRailName { font-size: 12px; font-weight: 600; color: var(--dsw-alias-label-primary, #1f2329); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.qbot-ptModRailItem.is-on .qbot-ptModRailName { color: var(--q-business); }
.qbot-ptModRailId { font-size: 10px; color: var(--dsw-alias-label-tertiary, #8f959e); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.qbot-ptModRailEmpty { padding: 20px 8px; font-size: 12px; color: var(--dsw-alias-label-tertiary, #8f959e); text-align: center; }
.qbot-ptModMain { flex: 1 1 auto; min-width: 0; min-height: 0; display: flex; flex-direction: column; gap: 12px; padding: 0 20px 20px; overflow-y: auto; overscroll-behavior: contain; }
/* 权限条 + tab 栏吸顶：容器不再留顶部 padding，sticky 从最顶部开始、自身补足留白，
   彻底消除容器顶部那段盖不住的裸露区（滚动内容曾从那里透出）。左右用负 margin 铺满贴边。 */
.qbot-ptModSticky {
  position: sticky; top: 0; z-index: 6; flex: none;
  display: flex; flex-direction: column; gap: 12px;
  margin: 0 -20px; padding: 6px 20px 8px;
  background: var(--q-bg-1);
  box-shadow: 0 2px 6px color-mix(in srgb, var(--q-fg-1) 6%, transparent);
}

/* ── 群规审核配置：与定时消息编辑表单同款「竖向步骤条 + 卡片」 ──
   复用 qbot-schedForm / qbot-schedStep / qbot-schedSection 全套结构，
   这里只做审核页专属的铺满、控件铺满与沉底保存栏。 */
.qbot-ptModCfg > .qbot-schedForm { width: 100%; min-width: 0; max-width: none; margin-inline: 0; padding: 0; gap: 16px; }
.qbot-ptModCfg > .qbot-schedForm .qbot-schedSectionBody { padding: 16px; gap: 16px; }
/* 卡片内的审核控件一律铺满当前列，右边缘对齐 */
.qbot-ptModCfg .qbot-schedSectionBody .qbot-settingInput,
.qbot-ptModCfg .qbot-schedSectionBody .qbot-textarea,
.qbot-ptModCfg .qbot-schedSectionBody .qbot-settingSelect { width: 100%; min-width: 0; max-width: 100%; box-sizing: border-box; }
.qbot-ptModCfg .qbot-schedSectionBody .qbot-ptDurRange { width: 100%; }
.qbot-ptModCfg .qbot-schedSectionBody .qbot-ptGrid { gap: 12px; }
/* 保存栏沉底：滚到哪都能点，与定时消息编辑表单的操作条一致 */
.qbot-ptModFormFoot {
  position: sticky; bottom: 0; z-index: 3;
  display: flex; justify-content: flex-end;
  width: 100%; min-width: 0; box-sizing: border-box;
  padding: 12px 0 0; margin-top: 2px;
  background: var(--q-bg-1);
}
/* 审核总开关卡：原独立 Hero 融入步骤序列，作为第 1 张卡片竖排。
   卡片头沿用 schedSectionHead 编号圆牌，开关靠右；开启时整卡高亮。 */
.qbot-ptModHeroCard { transition: border-color .16s ease, box-shadow .16s ease; }
.qbot-ptModHeroCard.is-on {
  border-color: color-mix(in srgb, var(--q-business) 42%, var(--q-line-2));
  background: linear-gradient(120deg, color-mix(in srgb, var(--q-business) 7%, var(--q-bg-1)), var(--q-bg-1) 76%);
}
.qbot-ptModHeroHead { gap: 10px; }
.qbot-ptModHeroHead .qbot-schedSectionTitle { flex: 0 0 auto; }
.qbot-ptModHeroSwitch { flex: 0 0 auto; margin-left: auto; min-width: 180px; }
.qbot-ptModHeroBody { gap: 10px; }
.qbot-ptModHeroCard.is-on .qbot-ptModHeroIcon { background: var(--q-business); color: #fff; }
@media (max-width: 560px) { .qbot-ptModHeroSwitch { flex: 1 1 100%; margin-left: 0; } }

/* ── 步骤编号统一：左侧步骤条独占计数器显示 1/2/3…，右侧卡片头不再显示数字 ──
   此前卡片头 ::before 与左侧圆点 ::before 共用一个 counter，DOM 里交替出现，
   导致左侧 1/3/5、右侧 2/4/6 交错。这里让卡片头圆牌不渲染、不计数，编号只走左侧。 */
.qbot-schedSectionHead::before { content: none; display: none; counter-increment: none; }

/* 功能块被插件管理关闭时的右栏提示 */
.qbot-disabledFeature {
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  gap: 10px; text-align: center; padding: 40px 24px;
}
.qbot-disabledFeature h3 { margin: 0; font-size: 16px; font-weight: 600; color: var(--dsw-alias-label-primary); }
.qbot-disabledFeature p { margin: 0; font-size: 13px; color: var(--dsw-alias-label-secondary); }

/* ── 右上角统一浮层提示：手动关闭 + 自动倒计时 + 灰色边框高亮进度条 ──
   脱离页面布局挂到 document.body，避免面板 overflow/层级裁切。
   配色只用宿主已定义的 --dsw-alias-* 令牌，深浅色都保证前景/背景对比度；
   边框由 SVG 绘制：中性灰底轨 + 随剩余时间收缩的高亮色进度弧（无跑马灯）。 */
.qbot-toastFloat {
  --qbot-toast-fg: var(--dsw-alias-state-success-primary, #2ea121);
  --qbot-toast-border: var(--dsw-alias-border-l2, #b8bcc4);
  --qbot-toast-bg: var(--dsw-alias-bg-layer-1, #fff);
  position: fixed;
  top: var(--dsh-frame-overlay-top, 16px);
  right: 16px;
  z-index: 2147483000;
  -webkit-app-region: no-drag;
  display: flex;
  align-items: flex-start;
  gap: 8px;
  box-sizing: border-box;
  min-width: 200px;
  max-width: min(420px, calc(100vw - 32px));
  padding: 10px 12px;
  border: 1px solid var(--qbot-toast-border);
  border-radius: 10px;
  background: color-mix(in srgb, var(--qbot-toast-fg) 10%, var(--qbot-toast-bg));
  color: var(--qbot-toast-fg);
  font: var(--q-fs-13);
  font-weight: 500;
  line-height: 1.5;
  user-select: none;
  cursor: default;
  box-shadow: 0 6px 24px color-mix(in srgb, var(--q-fg-1, #0f1115) 14%, transparent);
  animation: qbotToastIn .2s ease-out;
}
.qbot-toastFloat.is-error { --qbot-toast-fg: var(--dsw-alias-state-error-primary, #d54941); }
/* 更新进行中：文字与边框进度弧统一用蓝色信息色（不出现绿色） */
.qbot-toastFloat.is-busy { --qbot-toast-fg: var(--dsw-alias-state-info-primary, #3370ff); }
/* dsh 桌面端无边框标题栏适配：避开 Windows 标题栏 / macOS 红绿灯区，全屏时回落顶部 16px */
html[data-windows-titlebar] .qbot-toastFloat {
  top: var(--dsh-frame-overlay-top, calc(var(--dsh-windows-titlebar-height, 36px) + 16px));
}
html[data-windows-titlebar][data-fullscreen] .qbot-toastFloat {
  top: var(--dsh-frame-overlay-top, 16px);
}
html[data-platform="darwin"] .qbot-toastFloat {
  top: var(--dsh-frame-overlay-top, 68px);
}
html[data-platform="darwin"][data-fullscreen] .qbot-toastFloat {
  top: var(--dsh-frame-overlay-top, 16px);
}
/* dsh 桌面端无边框标题栏适配：避开 Windows 标题栏 / macOS 红绿灯区，全屏时回落顶部 16px */
html[data-windows-titlebar] .qbot-toastFloat {
  top: var(--dsh-frame-overlay-top, calc(var(--dsh-windows-titlebar-height, 36px) + 16px));
}
html[data-windows-titlebar][data-fullscreen] .qbot-toastFloat {
  top: var(--dsh-frame-overlay-top, 16px);
}
html[data-platform="darwin"] .qbot-toastFloat {
  top: var(--dsh-frame-overlay-top, 68px);
}
html[data-platform="darwin"][data-fullscreen] .qbot-toastFloat {
  top: var(--dsh-frame-overlay-top, 16px);
}
.qbot-toastFloat:hover {
  background: color-mix(in srgb, var(--qbot-toast-fg) 10%, var(--qbot-toast-bg));
  color: var(--qbot-toast-fg);
}
.qbot-toastBorder {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  pointer-events: none;
}
.qbot-toastBorder rect { fill: none; }
.qbot-toastBorderTrack { stroke: var(--qbot-toast-border); stroke-width: 2.5; }
.qbot-toastBorderProgress {
  stroke: var(--qbot-toast-fg);
  stroke-width: 3;
  stroke-linecap: round;
  filter: drop-shadow(0 0 3px color-mix(in srgb, var(--qbot-toast-fg) 65%, transparent));
  transition: stroke-dashoffset .95s linear;
}
@keyframes qbotToastIn { from { opacity: 0; transform: translateY(-8px) scale(.98); } to { opacity: 1; transform: none; } }
.qbot-toastFloat .qbot-noticeText { flex: 1 1 auto; min-width: 0; overflow-wrap: anywhere; }
.qbot-toastFloat .qbot-noticeCount {
  margin-left: 0; align-self: center;
  background: color-mix(in srgb, var(--qbot-toast-fg) 14%, transparent);
  border-color: color-mix(in srgb, var(--qbot-toast-fg) 30%, transparent);
  color: inherit;
}
.qbot-toastFloat .qbot-updateKeepOpen { margin-left: 0; color: inherit; font-size: 12px; }
.qbot-toastClose {
  flex: none; display: inline-grid; place-items: center;
  width: 20px; height: 20px; padding: 0; margin: -2px -4px 0 0;
  border: 0; border-radius: 6px; background: transparent;
  color: inherit; font: 16px/1 sans-serif; cursor: pointer; opacity: .7;
}
.qbot-toastClose:hover { background: color-mix(in srgb, var(--qbot-toast-fg) 14%, transparent); opacity: 1; }
`;
