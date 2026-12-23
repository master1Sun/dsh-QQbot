window.__ModuleLoader__.load({
	id: "@sunjuntao/dsh-qqbot",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name2 in all)
    __defProp(target, name2, { get: all[name2], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client/index.tsx
var client_exports = {};
__export(client_exports, {
  QqbotSettingsTab: () => QqbotSettingsTab,
  apply: () => apply,
  inject: () => inject,
  name: () => name
});
module.exports = __toCommonJS(client_exports);
var React23 = __toESM(require("react"), 1);

// src/client/i18n/index.ts
var React = __toESM(require("react"), 1);

// src/client/i18n/dict-core.ts
var zh = Object.freeze({
  "common.unknownError": "未知错误",
  "common.statusReadFailed": "状态读取失败",
  "common.rpcFailed": "RPC 调用失败",
  "common.unlimited": "不限制",
  "common.close": "关闭",
  "common.cancel": "取消",
  "common.ok": "确定",
  "common.confirmTitle": "确认操作",
  "common.confirmDelete": "确认删除",
  "common.confirmDisable": "确认禁用",
  "common.refresh": "刷新",
  "common.refreshing": "刷新中…",
  "common.loading": "加载中…",
  "common.langProbe": "简体中文",
  "common.note": "说明",
  "common.saving": "保存中…",
  "common.edit": "编辑",
  "common.create": "创建",
  "common.delete": "删除",
  "common.saveFailed": "保存失败，请稍后重试",
  "common.save": "保存",
  "common.test": "测试",
  "common.testing": "测试中…",
  "common.runFailed": "执行失败",
  "notice.setPrimary": "已设为主机器人",
  "notice.botEnabled": "机器人已启用",
  "notice.botDisabled": "机器人已停用",
  "notice.botRemoved": "机器人已删除",
  "notice.reconnectStarted": "已重新发起连接，请稍候查看状态",
  "notice.qrLinked": "扫码成功，AppID {0} 已启用",
  "notice.credentialsSaved": "凭据已保存，AppID {0} 已启用",
  "notice.saveFailedPrefix": "保存失败：{0}",
  "notice.operationFailedPrefix": "操作失败：{0}",
  "notice.removeFailedPrefix": "删除失败：{0}",
  "notice.retryFailedPrefix": "重试失败：{0}",
  "notice.checkFailedPrefix": "检查失败：{0}",
  "notice.updateFailedPrefix": "更新失败：{0}",
  "notice.workspaceSavedPrefix": "工作区已保存：{0}（对新建会话生效）",
  "notice.groupOverrideSaved": "群 {0} 的覆盖配置已保存（立即生效）",
  "notice.groupOverrideSaveNoEffect": "保存未生效：群 {0} 的覆盖未写入配置，请重试",
  "notice.archiveReadFailed": "归档读取失败：{0}（可直接粘贴 openid）",
  "notice.savedAtPrefix": "保存于 {0}",
  "notice.currentSuffix": "{0}（当前）",
  "notice.scriptGenerated": "已生成脚本：{0}。修改描述词并保存会重新生成。",
  "notice.lastGenFailedRetry": "上次生成失败：{0}。重新保存即重试。",
  "session.model": "模型",
  "session.followHostDefault": "跟随 Host 默认",
  "session.title": "会话与模型",
  "session.hint": "工作区、模型与预设。",
  "session.workspace": "工作区目录",
  "session.workspaceHint": "会话读写文件的目录，留空用默认工作区；只对新建会话生效。",
  "session.chatMode": "回复方式",
  "session.chatModeAgent": "Agent 会话（完整能力）",
  "session.chatModeDirect": "直连后台（不建会话）",
  "session.chooseDir": "选择目录",
  "session.defaultWorkspace": "默认工作区（~/.dsh/file）",
  "session.modelHint": "留空跟随宿主默认模型；切换后已有会话需重置。",
  "session.followDefaultModel": "跟随默认模型",
  "session.preset": "Agent 预设",
  "session.presetHint": "机器人的行事风格与可用工具。",
  "session.permission": "工作区权限",
  "session.permissionHint": "会话的沙箱与审批权限，每个机器人可单独设置；留空跟随宿主默认，只对新建会话生效。",
  "session.permissionReadOnly": "仅可查看",
  "session.permissionWorkspaceWrite": "工作区内修改",
  "session.permissionFullAccess": "完全权限",
  "session.permissionAuto": "自动审查",
  "session.presetStandard": "标准模式",
  "session.presetPtc": "PTC 模式",
  "session.presetMinimal": "极简模式",
  "session.presetCordis": "创造模式",
  "status.disabled": "已停用",
  "status.connected": "已连接",
  "status.connecting": "正在连接",
  "status.disconnected": "未连接",
  "status.primaryBot": "主机器人",
  "status.noBot": "未配置机器人",
  "status.notConfigured": "未配置",
  "status.idle": "空闲",
  "status.connectingShort": "连接中",
  "status.reconnecting": "重连中",
  "status.disconnectedShort": "已断开",
  "status.error": "异常",
  "runtime.disabled": "会话运行时未就绪：QQ 消息会被直接丢弃，不会创建会话，也不会回复。",
  "runtime.disabledHint": "插件内置了会话运行时，请重启 dsh web 后重试；后台也会自动重试。可在终端执行 curl http://127.0.0.1:3080/qqbot/status 查看 runtimeReady。",
  "runtime.recheck": "重新检查",
  "list.addBot": "＋ 添加机器人",
  "list.empty": "还没有配置成功的机器人",
  "list.emptyHint": "在左侧点「＋ 添加机器人」，用手机 QQ 扫码，或手动填写 AppID / AppSecret。",
  "nav.bots": "机器人",
  "nav.pickBot": "先在左侧选一个机器人",
  "nav.overviewHint": "这台机器人最近的收发情况与运行状态。",
  "nav.menu": "功能菜单",
  "nav.schedule": "定时消息",
  "cfg.tab": "配置",
  "cfg.groupScope": "会话与权限",
  "cfg.groupScopeDesc": "模型、预设、工作区、权限档位、回复语言",
  "cfg.groupReply": "消息与归档",
  "cfg.groupReplyDesc": "引用范围、媒体落盘、敏感词",
  "cfg.groupPacing": "节奏与冷却",
  "cfg.groupPacingDesc": "阈值、条数、冷却、配额",
  "cfg.groupSafety": "安全与按钮",
  "cfg.groupSafetyDesc": "回复范围、敏感词、回复语言、审批按钮、SSRF 防护",
  "qr.tabScan": "扫码连接",
  "qr.tabManual": "手动填写",
  "qr.linked": "接入成功",
  "qr.failed": "扫码失败",
  "qr.refreshing": "正在刷新二维码",
  "qr.waitingScan": "等待手机 QQ 扫码",
  "qr.notGenerated": "二维码未生成",
  "qr.alt": "用于把 QQ 机器人接到 DeepSeek 的一次性二维码",
  "qr.refreshingNow": "正在刷新二维码…",
  "qr.noQrYet": "还没有生成二维码",
  "qr.soonNewQr": "几秒后会自动出现新的一张",
  "qr.clickGenerate": "点击下方「生成二维码」开始",
  "qr.validFor": "二维码有效时间",
  "qr.regenerate": "重新生成二维码",
  "qr.generate": "生成二维码",
  "qr.cancelScan": "取消扫码",
  "qr.title": "扫码把 QQ 机器人接到 DeepSeek",
  "qr.intro": "把 QQ 机器人和本机 DeepSeek 接到一起：扫码后 QQ 会把机器人的 AppID / AppSecret 直接下发给本机 DeepSeek，不用手动复制；接通后机器人在 QQ 里收到的消息都由 DeepSeek 接手。",
  "qr.steps": "操作步骤",
  "qr.step1": "点击二维码下方的「生成二维码」，出现二维码后开始 3 分钟倒计时。",
  "qr.step2": "打开手机 QQ，从右上角「＋」菜单进入「扫一扫」，扫描这张二维码。",
  "qr.step3": "按 QQ 页面提示完成确认，把这个机器人授权给本机运行时（DeepSeek）。",
  "qr.step4": "本页每 2 秒检查一次结果，接通后自动进入机器人详情页。",
  "qr.note1": "二维码 3 分钟内有效；过期后会自动换一张新的，不需要手动刷新页面。",
  "qr.note2": "扫码期间请保持本设置页打开，关闭页面会中断等待。",
  "qr.note3": "凭据会写入 ~/.dsh/qqbot/credentials.json（仅当前用户可读），写入后立即生效，不需要重启 dsh。",
  "qr.stepTitleScan": "手机 QQ 扫一扫",
  "qr.stepTitleConfirm": "在 QQ 里确认授权",
  "qr.stepTitleRedirect": "等待自动跳转",
  "qr.flowDs": "DeepSeek",
  "qr.flowDsSub": "本机运行时",
  "qr.flowBot": "QQ 机器人",
  "qr.flowBotWait": "等待扫码授权",
  "qr.flowBotDone": "已接入",
  "qr.flowPending": "扫码连接",
  "qr.flowLinked": "已接通",
  "manual.title": "手动填写 AppID / AppSecret",
  "manual.intro": "适合已经在 QQ 开放平台创建过机器人的情况：先从开放平台把凭据复制出来，再回到这里填写保存。",
  "manual.step1Title": "第 1 步 · 在 QQ 开放平台取得凭据",
  "manual.openPlatform": "打开 QQ 开放平台",
  "manual.step1a": "浏览器访问 q.qq.com，用 QQ 登录。",
  "manual.pickBot": "选择机器人",
  "manual.step1b": "在机器人列表里点开要接入的机器人；还没有的话先创建一个。",
  "manual.copyCreds": "复制 AppID 与 AppSecret",
  "manual.step1c": "进入该机器人的「开发设置」页面，复制 AppID（机器人 ID）与 AppSecret（机器人密钥）。",
  "manual.step2Title": "第 2 步 · 填到这里并保存",
  "manual.appIdPlaceholder": "机器人 ID",
  "manual.appSecretPlaceholder": "开发设置里的机器人密钥",
  "manual.saveAndEnable": "保存并启用",
  "manual.note1": "保存后凭据写入 ~/.dsh/qqbot/credentials.json（权限 0600），立即生效，并自动设为当前使用的机器人。",
  "manual.note2": "这里不会校验凭据是否正确。保存后请到机器人详情看「连接状态」：显示「运行正常」才是接通；未就绪就点「重试连接」。",
  "manual.note3": "消息接收走 WebSocket 长连接，开放平台不需要填回调地址；但机器人回复要走 OpenAPI，需要把本机出口 IP 加进开放平台的 IP 白名单。",
  "manual.note4": "AppSecret 保存后不再回显；需要更换时重新填一次保存即可覆盖。",
  "add.backToList": "← 返回列表",
  "add.title": "添加机器人",
  "add.intro": "两种方式任选其一：扫码由 QQ 自动下发凭据，把 QQ 机器人接到本机 DeepSeek；手动填写需要你先去 QQ 开放平台复制 AppID / AppSecret。接通后凭据立即生效，并自动成为当前使用的机器人。",
  "app.title": "QQ 机器人",
  "app.settingsTitle": "QQ 机器人设置",
  "app.subtitle": "扫码把 QQ 机器人接到 DeepSeek，消息自动交给它处理",
  "sec.addBot": "添加机器人",
  "sec.collapseAdd": "收起",
  "sec.credsRequired": "AppID 与 AppSecret 都要填",
  "sec.lastError": "最近错误",
  "sec.emptyHint": "扫码成功后会自动创建并启用这个机器人；想手动填 AppID / AppSecret 请用左侧栏的完整工作台。",
  "stats.received": "收到消息",
  "stats.sessions": "创建会话",
  "stats.passive": "被动回复",
  "stats.proactive": "主动消息",
  "stats.pendingQueue": "待回复队列",
  "stats.errors": "错误",
  "console.grpRuntime": "运行",
  "console.grpConfig": "配置",
  "console.grpManage": "管理",
  "console.navOverview": "运营总览",
  "console.navArchive": "消息归档",
  "console.navSession": "会话与模型",
  "console.navPolicy": "回复策略",
  "console.navTune": "回复调优",
  "console.navOverride": "按群覆盖",
  "console.navManifest": "配置清单",
  "console.navPlatform": "群聊管理",
  "console.navAutoMute": "群自动禁言",
  "console.navGuild": "频道管理",
  "console.barTip": "{0}：{1} 条",
  "console.ovToday": "今日 {0} 条",
  "console.ovGroups": "群聊",
  "console.ovShare": "占比 {0}",
  "console.ovConnect": "连接",
  "console.ovLastConnect": "上次连接",
  "console.ovNever": "尚未连接",
  "console.ovWaiting": "等待回复",
  "console.ovClear": "已清空",
  "ar.nav": "关键词回复",
  "ar.title": "关键词自动回复",
  "ar.hint": "群里有人说到关键词，机器人就按设定内容回复，不调用 AI、不消耗主动消息额度。排在上面的规则优先。",
  "ar.scopeHint": "只对「{0}」生效，其它群不受影响。",
  "ar.ifTag": "触发条件",
  "ar.thenTag": "回复内容",
  "ar.empty": "这个群还没有规则，点下方「添加规则」开始",
  "ar.add": "添加规则",
  "ar.ruleTitle": "规则 {0}",
  "ar.removeBtn": "删除规则",
  "ar.removeConfirm": "确定删除第 {0} 条规则？",
  "ar.keyword": "关键词",
  "ar.keywordPlaceholder": "如：价格",
  "ar.match": "匹配方式",
  "ar.matchContains": "包含",
  "ar.matchExact": "完全相同",
  "ar.reply": "回复内容",
  "ar.replyPlaceholder": "命中后机器人要发的内容",
  "ar.incomplete": "每条规则都要填好关键词和回复内容",
  "ar.saved": "已保存 {0} 条规则",
  "ar.editBtn": "编辑",
  "ar.doneBtn": "收起",
  "ar.count": "{0} 条有效规则",
  "common.copy": "复制",
  "panel.scope": "机器人",
  "panel.loading": "加载中…",
  "ai.titleGroup": "群聊执行记录",
  "ai.titleGuild": "频道执行记录",
  "ai.subtitleGroup": "只显示本群最近 30 条操作记录，独立保存。",
  "ai.subtitleGuild": "只显示本频道最近 30 条操作记录，独立保存。",
  "ai.refresh": "刷新",
  "ai.srcLocal": "本地识别",
  "ai.srcLlm": "AI 识别",
  "ai.srcCache": "缓存",
  "ai.srcNone": "未识别",
  "ai.usage": "用量",
  "ai.usageStat": "本地 {0} · 缓存 {1} · AI 调用 {2} · 已省约 {3} token",
  "ai.logEmpty": "还没有操作记录。在 agent 聊天里说一句「禁言张三 10 分钟」就能触发，记录会出现在这里。",
  "ai.logOk": "已执行",
  "ai.logFail": "未执行",
  "ai.logTarget": "目标：{0}",
  "ai.disclaimerGroup": "在 agent 聊天里说一句话就能管理群聊，操作立即生效；常见指令本地快速识别，复杂需求交给 AI 理解。执行记录自动留档，重启后依然可查阅。",
  "ai.disclaimerGuild": "在 agent 聊天里说一句话就能管理频道，操作立即生效；常见指令本地快速识别，复杂需求交给 AI 理解。执行记录自动留档，重启后依然可查阅。"
});
var en = Object.freeze({
  "common.unknownError": "Unknown error",
  "common.statusReadFailed": "Failed to read status",
  "common.rpcFailed": "RPC call failed",
  "common.unlimited": "No limit",
  "common.close": "Close",
  "common.cancel": "Cancel",
  "common.ok": "OK",
  "common.confirmTitle": "Confirm",
  "common.confirmDelete": "Delete",
  "common.confirmDisable": "Disable",
  "common.refresh": "Refresh",
  "common.refreshing": "Refreshing…",
  "common.loading": "Loading…",
  "common.langProbe": "English",
  "common.note": "Note",
  "common.saving": "Saving…",
  "common.edit": "Edit",
  "common.create": "Create",
  "common.delete": "Delete",
  "common.saveFailed": "Save failed; please retry later",
  "common.save": "Save",
  "common.test": "Test",
  "common.testing": "Testing…",
  "common.runFailed": "Run failed",
  "notice.setPrimary": "Set as primary bot",
  "notice.botEnabled": "Bot enabled",
  "notice.botDisabled": "Bot disabled",
  "notice.botRemoved": "Bot removed",
  "notice.reconnectStarted": "Reconnection started; check the status shortly",
  "notice.qrLinked": "QR link succeeded; AppID {0} is enabled",
  "notice.credentialsSaved": "Credentials saved; AppID {0} is enabled",
  "notice.saveFailedPrefix": "Save failed: {0}",
  "notice.operationFailedPrefix": "Operation failed: {0}",
  "notice.removeFailedPrefix": "Removal failed: {0}",
  "notice.retryFailedPrefix": "Retry failed: {0}",
  "notice.checkFailedPrefix": "Check failed: {0}",
  "notice.updateFailedPrefix": "Update failed: {0}",
  "notice.workspaceSavedPrefix": "Workspace saved: {0} (applies to new sessions)",
  "notice.groupOverrideSaved": "Override for group {0} saved (takes effect immediately)",
  "notice.groupOverrideSaveNoEffect": "Save did not take effect: the override for group {0} was not written; please retry",
  "notice.archiveReadFailed": "Archive read failed: {0} (you can paste an openid directly)",
  "notice.savedAtPrefix": "Saved at {0}",
  "notice.currentSuffix": "{0} (current)",
  "notice.scriptGenerated": "Generated script: {0}. Edit the prompt and save to regenerate.",
  "notice.lastGenFailedRetry": "Last generation failed: {0}. Save again to retry.",
  "session.model": "Model",
  "session.followHostDefault": "Follow host default",
  "session.title": "Session & model",
  "session.hint": "Workspace, model, and preset.",
  "session.workspace": "Workspace directory",
  "session.workspaceHint": "Where sessions read and write files; empty = default workspace, applies to new sessions only.",
  "session.chatMode": "Reply engine",
  "session.chatModeAgent": "Agent session (full features)",
  "session.chatModeDirect": "Direct background (no session)",
  "session.chooseDir": "Choose directory",
  "session.defaultWorkspace": "Default workspace (~/.dsh/file)",
  "session.modelHint": "Empty follows the host default model; existing sessions need a reset.",
  "session.followDefaultModel": "Follow default model",
  "session.preset": "Agent preset",
  "session.presetHint": "Behavior style and available tools.",
  "session.permission": "Workspace permission",
  "session.permissionHint": "Sandbox and approval rights for this bot's sessions; empty follows the host default and applies to new sessions only.",
  "session.permissionReadOnly": "View only",
  "session.permissionWorkspaceWrite": "Write in workspace",
  "session.permissionFullAccess": "Full access",
  "session.permissionAuto": "Auto review",
  "session.presetStandard": "Standard mode",
  "session.presetPtc": "PTC mode",
  "session.presetMinimal": "Minimal mode",
  "session.presetCordis": "Creator mode",
  "status.disabled": "Disabled",
  "status.connected": "Connected",
  "status.connecting": "Connecting",
  "status.disconnected": "Not connected",
  "status.primaryBot": "Primary bot",
  "status.noBot": "No bots configured",
  "status.notConfigured": "Not configured",
  "status.idle": "Idle",
  "status.connectingShort": "Connecting",
  "status.reconnecting": "Reconnecting",
  "status.disconnectedShort": "Disconnected",
  "status.error": "Error",
  "runtime.disabled": "Session runtime unavailable: incoming QQ messages are dropped — no sessions and no replies.",
  "runtime.disabledHint": "This plugin includes the session runtime. Restart dsh web and try again; it also retries in the background. Check runtimeReady via curl http://127.0.0.1:3080/qqbot/status.",
  "runtime.recheck": "Recheck",
  "list.addBot": "+ Add bot",
  "list.empty": "No bot configured yet",
  "list.emptyHint": "Click “+ Add bot” on the left, scan the QR code with the mobile QQ app, or enter the AppID / AppSecret manually.",
  "nav.bots": "Bots",
  "nav.pickBot": "Pick a bot on the left",
  "nav.overviewHint": "Recent traffic and runtime state for this bot.",
  "nav.menu": "Sections",
  "nav.schedule": "Scheduled",
  "cfg.tab": "Settings",
  "cfg.groupScope": "Session & access",
  "cfg.groupScopeDesc": "Model, preset, workspace, permission preset, reply language",
  "cfg.groupReply": "Messages & archive",
  "cfg.groupReplyDesc": "Quote scope, media archive, banned words",
  "cfg.groupPacing": "Pacing & cooldowns",
  "cfg.groupPacingDesc": "Threshold, cap, cooldowns, quota",
  "cfg.groupSafety": "Safety & buttons",
  "cfg.groupSafetyDesc": "Reply scope, banned words, reply locale, approval buttons, SSRF guard",
  "qr.tabScan": "Scan to connect",
  "qr.tabManual": "Manual entry",
  "qr.linked": "Connected",
  "qr.failed": "QR scan failed",
  "qr.refreshing": "Refreshing QR code",
  "qr.waitingScan": "Waiting for mobile QQ to scan",
  "qr.notGenerated": "QR code not generated",
  "qr.alt": "One-time QR code that links the QQ bot to DeepSeek",
  "qr.refreshingNow": "Refreshing QR code…",
  "qr.noQrYet": "No QR code yet",
  "qr.soonNewQr": "A new one will appear in a few seconds",
  "qr.clickGenerate": "Click “Generate QR code” below to start",
  "qr.validFor": "QR code valid for",
  "qr.regenerate": "Regenerate QR code",
  "qr.generate": "Generate QR code",
  "qr.cancelScan": "Cancel scanning",
  "qr.title": "Scan to link the QQ bot to DeepSeek",
  "qr.intro": "This links a QQ bot to the local DeepSeek: scanning delivers the bot’s AppID and AppSecret straight to DeepSeek — nothing to copy by hand — and once linked, every message the bot receives in QQ is handled by DeepSeek.",
  "qr.steps": "Steps",
  "qr.step1": "Click “Generate QR code” below the QR area; a 3-minute countdown starts once it appears.",
  "qr.step2": "Open mobile QQ, tap “+” in the top-right corner, choose “Scan”, and scan this code.",
  "qr.step3": "Follow the QQ prompts to confirm and authorize this bot for the local runtime (DeepSeek).",
  "qr.step4": "This page checks the result every 2 seconds and opens the bot details automatically once linked.",
  "qr.note1": "The QR code is valid for 3 minutes; a new one is generated automatically when it expires — no need to refresh the page.",
  "qr.note2": "Keep this settings page open while scanning; closing it interrupts the wait.",
  "qr.note3": "Credentials are written to ~/.dsh/qqbot/credentials.json (readable by the current user only), take effect immediately, and require no dsh restart.",
  "qr.stepTitleScan": "Scan with mobile QQ",
  "qr.stepTitleConfirm": "Confirm in QQ",
  "qr.stepTitleRedirect": "Wait for auto-redirect",
  "qr.flowDs": "DeepSeek",
  "qr.flowDsSub": "Local runtime",
  "qr.flowBot": "QQ bot",
  "qr.flowBotWait": "Waiting for scan",
  "qr.flowBotDone": "Linked",
  "qr.flowPending": "Scan to link",
  "qr.flowLinked": "Connected",
  "manual.title": "Enter AppID / AppSecret manually",
  "manual.intro": "For bots already created on the QQ Open Platform: copy the credentials there first, then come back here to save them.",
  "manual.step1Title": "Step 1 · Get the credentials from the QQ Open Platform",
  "manual.openPlatform": "Open the QQ Open Platform",
  "manual.step1a": "Visit q.qq.com in a browser and sign in with QQ.",
  "manual.pickBot": "Pick the bot",
  "manual.step1b": "Open the bot you want to connect from the bot list; create one first if none exists.",
  "manual.copyCreds": "Copy the AppID and AppSecret",
  "manual.step1c": "Open the bot’s “Developer settings” page and copy the AppID (bot ID) and the AppSecret (bot key).",
  "manual.step2Title": "Step 2 · Fill them in here and save",
  "manual.appIdPlaceholder": "Bot ID",
  "manual.appSecretPlaceholder": "The bot key from Developer settings",
  "manual.saveAndEnable": "Save and enable",
  "manual.note1": "After saving, the credentials are written to ~/.dsh/qqbot/credentials.json (mode 0600), take effect immediately, and the bot becomes the primary one automatically.",
  "manual.note2": "Credentials are not validated here. After saving, check “Connection status” in the bot details: “Running” means connected; if not ready, click “Retry connection”.",
  "manual.note3": "Messages are received over a WebSocket long connection, so no callback URL is needed on the Open Platform; but replies go through the OpenAPI, which requires adding this machine’s outbound IP to the platform’s IP allowlist.",
  "manual.note4": "The AppSecret is never shown again after saving; to change it, simply fill it in and save again to overwrite.",
  "add.backToList": "← Back to list",
  "add.title": "Add bot",
  "add.intro": "Choose either way: scanning lets QQ deliver the credentials automatically and links the bot to the local DeepSeek; manual entry requires copying the AppID / AppSecret from the QQ Open Platform first. Once linked, the credentials take effect immediately and the bot becomes the primary one.",
  "app.title": "QQ Bot",
  "app.settingsTitle": "QQ Bot settings",
  "app.subtitle": "Scan once to link a QQ bot — DeepSeek takes over its messages",
  "sec.addBot": "Add bot",
  "sec.collapseAdd": "Hide",
  "sec.credsRequired": "Both AppID and AppSecret are required",
  "sec.lastError": "Last error",
  "sec.emptyHint": "Scanning creates and enables the bot automatically; to enter an AppID / AppSecret by hand, use the full workbench in the sidebar.",
  "stats.received": "Messages received",
  "stats.sessions": "Sessions created",
  "stats.passive": "Passive replies",
  "stats.proactive": "Proactive messages",
  "stats.pendingQueue": "Reply queue",
  "stats.errors": "Errors",
  "console.grpRuntime": "Runtime",
  "console.grpConfig": "Configuration",
  "console.grpManage": "Management",
  "console.navOverview": "Operations overview",
  "console.navArchive": "Message archive",
  "console.navSession": "Session & model",
  "console.navPolicy": "Reply policy",
  "console.navTune": "Reply tuning",
  "console.navOverride": "Per-group overrides",
  "console.navManifest": "Configuration JSON",
  "console.navPlatform": "Group management",
  "console.navAutoMute": "Group auto-mute",
  "console.navGuild": "Guild management",
  "console.barTip": "{0}: {1} messages",
  "console.ovToday": "{0} today",
  "console.ovGroups": "Groups",
  "console.ovShare": "Share {0}",
  "console.ovConnect": "Connection",
  "console.ovLastConnect": "Last connected",
  "console.ovNever": "Not connected yet",
  "console.ovWaiting": "Awaiting reply",
  "console.ovClear": "All clear",
  "ar.nav": "Auto-reply",
  "ar.title": "Keyword auto-reply",
  "ar.hint": "When someone in the group mentions a keyword, the bot sends the preset text — no AI, no proactive quota. Rules higher in the list take priority.",
  "ar.scopeHint": "Applies only to {0}; other groups are unaffected.",
  "ar.ifTag": "When",
  "ar.thenTag": "Reply",
  "ar.empty": 'No rules for this group yet. Click "Add rule" to start.',
  "ar.add": "Add rule",
  "ar.ruleTitle": "Rule {0}",
  "ar.removeBtn": "Delete rule",
  "ar.removeConfirm": "Delete rule #{0}?",
  "ar.keyword": "Keyword",
  "ar.keywordPlaceholder": "e.g. price",
  "ar.match": "Match mode",
  "ar.matchContains": "Contains",
  "ar.matchExact": "Exact",
  "ar.reply": "Reply text",
  "ar.replyPlaceholder": "What the bot sends on a match",
  "ar.incomplete": "Each rule needs both a keyword and a reply",
  "ar.saved": "Saved {0} rule(s)",
  "ar.editBtn": "Edit",
  "ar.doneBtn": "Collapse",
  "ar.count": "{0} valid rule(s)",
  "common.copy": "Copy",
  "panel.scope": "Bot",
  "panel.loading": "Loading…",
  "ai.titleGroup": "Group activity log",
  "ai.titleGuild": "Guild activity log",
  "ai.subtitleGroup": "Only the 30 most recent actions for this group; records are stored independently.",
  "ai.subtitleGuild": "Only the 30 most recent actions for this guild; records are stored independently.",
  "ai.refresh": "Refresh",
  "ai.srcLocal": "Local",
  "ai.srcLlm": "AI",
  "ai.srcCache": "Cache",
  "ai.srcNone": "Unrecognized",
  "ai.usage": "Usage",
  "ai.usageStat": "Local {0} · Cache {1} · AI calls {2} · ~{3} tokens saved",
  "ai.logEmpty": 'No actions yet. Say "mute Jack for 10 minutes" in the agent chat and the record will appear here.',
  "ai.logOk": "Done",
  "ai.logFail": "Not done",
  "ai.logTarget": "Target: {0}",
  "ai.disclaimerGroup": "Manage this group just by saying it in the agent chat — actions take effect immediately. Common commands are handled locally, while more complex requests are understood by AI. Every action is logged automatically and stays available after a restart.",
  "ai.disclaimerGuild": "Manage this guild just by saying it in the agent chat — actions take effect immediately. Common commands are handled locally, while more complex requests are understood by AI. Every action is logged automatically and stays available after a restart."
});

// src/client/i18n/dict-settings.ts
var zh2 = Object.freeze({
  "policy.title": "消息与回复策略",
  "policy.hint": "听哪些消息、怎么回。",
  "policy.fullGroupReply": "群全量消息回复",
  "policy.fullGroupReplyHint": "开启后群里非 @ 消息也参与评分，达阈值才回复；@ 消息始终回复。",
  "policy.respondBots": "响应机器人消息",
  "policy.respondBotsHint": "开启后其他机器人的消息也触发回复；默认关闭以防互相触发刷屏。",
  "policy.markdown": "Markdown 回复",
  "policy.quote": "回复引用原话",
  "policy.quoteHint": "回复以 QQ 原生引用卡片定位到原消息，仅群聊生效：off=不引用，at=仅群 @（推荐），all=全部；失败自动降级普通回复。",
  "policy.quoteScope": "回复引用原话范围",
  "policy.quoteScopeOff": "off（不引用）",
  "policy.quoteScopeAt": "at（仅群 @，推荐）",
  "policy.quoteScopeAll": "all（群聊全部回复）",
  "policy.quoteLimit": "引用字数上限",
  "policy.quoteLimitHint": "文本引用最多显示的字数，超出省略号结尾。",
  "quota.daily": "主动消息日配额",
  "quota.dailyHint": "单日主动消息上限（定时、欢迎语、补发、发图均计入），0 不限；平台配额极少，建议默认 50。",
  "quota.unlimitedZero": "0（不限）",
  "feature.buttonApproval": "按钮审批",
  "feature.buttonApprovalHint": "敏感操作前发送「✅允许 / ❌拒绝」按钮，点击即回传；超时视为拒绝。",
  "feature.bannedWords": "敏感词列表",
  "feature.bannedWordsHint": "逗号分隔；群消息命中任意一词即撤回并跳过回复。",
  "feature.bannedWordsPlaceholder": "词1, 词2（留空不启用）",
  "feature.archiveMedia": "归档媒体保存",
  "feature.archiveMediaHint": "归档时是否把聊天里的图片 / 视频 / 文件下载到本地保存（~/.dsh/qqbot/archive/images|videos|files/）。平台给的附件地址很快就会失效，不保存就只能看到文件名、看不到内容。默认「不保存」：只留文字，不落任何媒体文件。",
  "feature.archiveMediaOff": "不保存（仅文字）",
  "feature.archiveMediaImage": "仅图片",
  "feature.archiveMediaImageVideo": "图片 + 视频",
  "feature.archiveMediaAll": "图片 + 视频 + 文件",
  "feature.ssrfGuard": "媒体链接安全校验（SSRF 防护）",
  "feature.ssrfGuardHint": "发图 / 发文件前校验 URL 不指向内网，防被诱导探测内网服务。",
  "tune.title": "回复调优",
  "tune.hint": "回复频率与分片长度。",
  "tune.allZero": "0（完全不设限）",
  "tune.offZero": "0（关闭）",
  "tune.groupValueThreshold": "群消息价值阈值",
  "tune.atContext": "AT 上下文条数",
  "tune.aiJudge": "AI 判断群消息",
  "tune.aiJudgeHint": "开启后由 AI 判断群消息是否值得回复（并启用防刷屏冷却）；关闭则群消息全部回复。@ 与命令始终回复。",
  "tune.atContextSwitch": "AT 上下文",
  "tune.atContextSwitchHint": "开启后 @ 机器人时附带最近 2 条群消息作上下文；关闭则只处理被 @ 的那条。",
  "tune.minGroupInterval": "群回复最小间隔",
  "tune.sameSenderInterval": "同人回复间隔",
  "tune.chunkChars": "分片字符数",
  "tune.maxReplies": "每条消息最大回复",
  "tune.groupValueThresholdHint": "0–10 分：达标才回复，越高越安静；@ 消息不受限。0 = 完全不设限，每条群消息都回复，且忽略下面两个间隔。",
  "tune.atContextHint": "@ 时附带群里最近 N 条消息作上下文，0 只发被 @ 的那条。",
  "tune.minGroupIntervalHint": "同群两次非 @ 回复的最小间隔，防刷屏；@ 回复不受限。阈值设 0 时此间隔不生效。",
  "tune.sameSenderIntervalHint": "同一人在此间隔内不会被回复第二次。阈值设 0 时此间隔不生效。",
  "tune.chunkCharsHint": "超长回复按此字数切分依次发送，自动选句读边界。",
  "tune.maxRepliesHint": "单条消息最多触发的回复数。群默认上限 5 次，机器人为该群群主/管理员时 50 次；单聊每条消息固定 4 次。群内设为 ≥10 且机器人为群主/管理员时会边生成边分段发送。",
  "conn.title": "连接与移除",
  "conn.hint": "启用、主机器人、重连与移除。",
  "conn.disableBot": "停用此机器人",
  "conn.enableBot": "启用此机器人",
  "conn.disableHint": "停用后不连 QQ、不收发消息。",
  "conn.disable": "停用",
  "conn.enable": "启用",
  "conn.primaryHint": "未指定机器人时（定时消息等）默认用它。",
  "conn.check": "检查连接",
  "conn.retry": "重试连接",
  "conn.retryHint": "按当前凭据重新建立 QQ WebSocket 长连接。收不到消息时先点它排查。",
  "conn.checking": "检查中…",
  "conn.remove": "移除接入",
  "conn.removeHint": "删除凭据与配置，立即停止且不可恢复。",
  "conn.setPrimary": "设为主机器人",
  "conn.removeConfirm": "确定删除机器人 {0}？删除后该机器人停止接收消息。",
  "picker.title": "选择工作区目录",
  "picker.subtitle": "逐级浏览并选定机器人读取文件的文件夹",
  "picker.loading": "正在读取目录…",
  "picker.upOneLevel": "上一级",
  "picker.rowHint": "单击选中，双击进入",
  "picker.emptyDirs": "该目录下没有子文件夹",
  "picker.footerHint": "单击选中、双击下钻；没选具体文件夹时，确认的是当前所在目录",
  "picker.confirm": "确认",
  "picker.computer": "此电脑（选择磁盘）",
  "idpick.user": "用户",
  "idpick.bot": "机器人",
  "idpick.title": "归档会话候选",
  "idpick.loading": "正在读取归档会话…",
  "idpick.empty": "归档里还没有该类型的会话记录，可直接粘贴 openid",
  "idpick.noMatch": "没有匹配的候选，可直接粘贴 openid",
  "idpick.candidates": "共 {0} 个候选，输入关键词继续过滤",
  "idpick.groupRecentSpeaker": "群聊 · 最近发言成员：{0}",
  "idpick.groupIdLabel": "群 id：{0}",
  "idpick.userIdLabel": "用户 id：{0}",
  "idpick.memberSuffix": "{0}（成员 {1}）",
  "update.hint": "从 GitHub 检查新版本；发现新版本会自动下载并更新，重启 DSH 后生效",
  "update.updated": "已更新 ✓",
  "update.check": "检查更新",
  "update.checking": "正在检查更新…",
  "update.noNewVersion": "暂无新版本（当前 v{0} 已是最新）",
  "update.found": "发现新版本 v{0}，正在自动更新…",
  "update.updatedTo": "已自动更新到 v{0}（备份于安装目录 .update-backup/），重启 DSH 后生效",
  "update.keepOpen": "更新尚未执行完，请勿关闭本面板",
  "replyLocale.label": "回复语言（replyLocale）",
  "replyLocale.labelShort": "回复语言",
  "replyLocale.hint": "机器人系统文案（/help、定时消息用法等）的语言，不影响 AI 对话内容。",
  "replyLocale.zh": "中文（默认）",
  "manifest.title": "配置清单 · JSON 编辑",
  "manifest.hint": "以 JSON 查看并直接修改当前机器人的全部可配置字段，保存后立即生效。",
  "manifest.editorTitle": "配置 JSON",
  "manifest.helpTitle": "字段帮助",
  "manifest.issueCount": "发现 {0} 处问题，请修正后再保存",
  "manifest.validCount": "格式正确 · 共 {0} 个字段",
  "manifest.jsonRoot": "JSON 顶层",
  "manifest.noIssue": "✓ 格式与取值均正确，可以保存",
  "manifest.locateHint": "点击定位到出错字段",
  "manifest.searchPlaceholder": "搜索字段名或说明…",
  "manifest.fieldTotal": "共 {0} 个字段",
  "manifest.noHelpMatch": "没有匹配的字段",
  "manifest.issue.syntax": "JSON 语法错误：{0}",
  "manifest.issue.notObject": "顶层必须是一个 JSON 对象 { ... }",
  "manifest.issue.unknown": '未知字段 "{0}"：该字段不可配置或拼写有误',
  "manifest.issue.type": '字段 "{0}" 类型错误，应为 {1}',
  "manifest.issue.enum": '字段 "{0}" 取值无效，允许值：{1}',
  "manifest.issue.range": '字段 "{0}" 超出范围，允许区间：{1}',
  "manifest.issue.override": '按群覆盖 "{0}" 结构错误，应为 {1}',
  "manifest.reload": "重新载入",
  "manifest.reloadConfirm": "当前修改尚未保存，重新载入将丢弃这些修改。确定继续吗？",
  "manifest.validateBeforeSave": "请先修正校验发现的问题，再保存",
  "manifest.saveHint": "保存后立即对该机器人热生效，无需重启。",
  "manifest.unsavedHint": "有未保存的修改（保存前会再次校验）。",
  "manifest.savedNotice": "配置清单已保存并热生效。",
  "manifest.loadFailed": "读取配置失败：{0}",
  "tz.shanghai": "中国标准时间 · Asia/Shanghai（UTC+8）",
  "tz.hongkong": "中国香港 · Asia/Hong_Kong（UTC+8）",
  "tz.taipei": "中国台湾 · Asia/Taipei（UTC+8）",
  "tz.singapore": "新加坡 · Asia/Singapore（UTC+8）",
  "tz.tokyo": "日本 · Asia/Tokyo（UTC+9）",
  "tz.seoul": "韩国 · Asia/Seoul（UTC+9）",
  "tz.kolkata": "印度 · Asia/Kolkata（UTC+5:30）",
  "tz.dubai": "阿联酋 · Asia/Dubai（UTC+4）",
  "tz.moscow": "俄罗斯 · Europe/Moscow（UTC+3）",
  "tz.berlin": "中欧 · Europe/Berlin（UTC+1/+2）",
  "tz.london": "英国 · Europe/London（UTC+0/+1）",
  "tz.saopaulo": "巴西 · America/Sao_Paulo（UTC-3）",
  "tz.newyork": "美国东部 · America/New_York（UTC-5/-4）",
  "tz.chicago": "美国中部 · America/Chicago（UTC-6/-5）",
  "tz.denver": "美国山地 · America/Denver（UTC-7/-6）",
  "tz.losangeles": "美国西部 · America/Los_Angeles（UTC-8/-7）",
  "tz.sydney": "澳大利亚 · Australia/Sydney（UTC+10/+11）",
  "tz.auckland": "新西兰 · Pacific/Auckland（UTC+12/+13）",
  "tz.utc": "协调世界时 · UTC（UTC+0）",
  "weekday.mon": "一",
  "weekday.tue": "二",
  "weekday.wed": "三",
  "weekday.thu": "四",
  "weekday.fri": "五",
  "weekday.sat": "六",
  "weekday.sun": "日",
  "override.scoreOption": "{0} 分",
  "override.countOption": "{0} 条",
  "override.charsOption": "{0} 字",
  "override.perDayOption": "{0} 条/天",
  "unit.minutes": "{0} 分钟",
  "unit.seconds": "{0} 秒"
});
var en2 = Object.freeze({
  "policy.title": "Message & reply policy",
  "policy.hint": "What to handle and how to reply.",
  "policy.fullGroupReply": "Reply to all group messages",
  "policy.fullGroupReplyHint": "When on, non-@ group messages are also scored and replied above the threshold; @-mentions always get replies.",
  "policy.respondBots": "Respond to bot messages",
  "policy.respondBotsHint": "When on, messages from other bots also trigger replies; off by default to prevent bots triggering each other.",
  "policy.markdown": "Markdown replies",
  "policy.quote": "Quote the user's message",
  "policy.quoteHint": "Reply quotes the original message via QQ's native quote card; group chats only: off = no quote, at = group @-mentions only (recommended), all = every group reply. Falls back to a plain reply on failure.",
  "policy.quoteScope": "Quote reply scope",
  "policy.quoteScopeOff": "off (no quote)",
  "policy.quoteScopeAt": "at (group @-mentions only, recommended)",
  "policy.quoteScopeAll": "all (every group reply)",
  "policy.quoteLimit": "Quote preview length",
  "policy.quoteLimitHint": "Max characters shown in a text quote; extra is ellipsized.",
  "quota.daily": "Daily proactive quota",
  "quota.dailyHint": "Daily cap of proactive messages (schedules, welcome, redelivery, images all count); 0 = unlimited, but the platform quota is tiny — keep the default 50.",
  "quota.unlimitedZero": "0 (unlimited)",
  "feature.buttonApproval": "Button approvals",
  "feature.buttonApprovalHint": "Sensitive operations send an “✅ Allow / ❌ Deny” button message; timeout counts as denial.",
  "feature.bannedWords": "Banned words",
  "feature.bannedWordsHint": "Comma-separated; a hit recalls the message and skips the reply.",
  "feature.bannedWordsPlaceholder": "word1, word2 (leave empty to disable)",
  "feature.archiveMedia": "Archive media files",
  "feature.archiveMediaHint": `Whether images / videos / files from chats are downloaded and kept locally (~/.dsh/qqbot/archive/images|videos|files/). The platform's attachment URLs expire quickly, so without saving you only see the file name, not the content. Defaults to "Don't save" (text only, no media files on disk).`,
  "feature.archiveMediaOff": "Don't save (text only)",
  "feature.archiveMediaImage": "Images only",
  "feature.archiveMediaImageVideo": "Images + videos",
  "feature.archiveMediaAll": "Images + videos + files",
  "feature.ssrfGuard": "Media URL safety check (SSRF guard)",
  "feature.ssrfGuardHint": "Media URLs are checked against intranet addresses before sending, guarding against probing.",
  "tune.title": "Reply tuning",
  "tune.hint": "Reply rate and chunk sizes.",
  "tune.allZero": "0 (no limits at all)",
  "tune.offZero": "0 (off)",
  "tune.groupValueThreshold": "Group message value threshold",
  "tune.atContext": "AT context messages",
  "tune.aiJudge": "AI message judgment",
  "tune.aiJudgeHint": "When on, AI judges whether a group message is worth replying (with anti-spam cooldowns); when off, all group messages are replied to. @ mentions and commands always get a reply.",
  "tune.atContextSwitch": "AT context",
  "tune.atContextSwitchHint": "When on, attach the 2 most recent group messages as context on @ mention; when off, only the @ message is used.",
  "tune.minGroupInterval": "Min group reply interval",
  "tune.sameSenderInterval": "Same-sender reply interval",
  "tune.chunkChars": "Chunk size (chars)",
  "tune.maxReplies": "Max replies per message",
  "tune.groupValueThresholdHint": "0–10: reply only above the score; higher = quieter; @-mentions exempt. 0 = no limits at all: every group message gets a reply and both intervals below are ignored.",
  "tune.atContextHint": "Attach the latest N group messages for context when @-mentioned; 0 = only the mention.",
  "tune.minGroupIntervalHint": "Min interval between non-@ replies in one group; @-replies exempt. Ignored when the threshold is 0.",
  "tune.sameSenderIntervalHint": "The same sender won't get a second reply within this interval. Ignored when the threshold is 0.",
  "tune.chunkCharsHint": "Long replies are split into chunks of this size and sent in order.",
  "tune.maxRepliesHint": "Max replies triggered by one message. Groups default to 5, or 50 when the bot is the group owner/admin; direct chats are fixed at 4. In groups, a value ≥ 10 also sends each finished section as it is written.",
  "conn.title": "Connection & removal",
  "conn.hint": "Enable, primary, reconnect, remove.",
  "conn.disableBot": "Disable this bot",
  "conn.enableBot": "Enable this bot",
  "conn.disableHint": "Disabled bots stay offline and handle no messages.",
  "conn.disable": "Disable",
  "conn.enable": "Enable",
  "conn.primaryHint": "Default bot when none is specified (scheduled tasks, etc.).",
  "conn.check": "Check connection",
  "conn.retry": "Retry connection",
  "conn.retryHint": "Rebuilds the QQ WebSocket long connection with the current credentials. Click this first when messages stop arriving.",
  "conn.checking": "Checking…",
  "conn.remove": "Remove integration",
  "conn.removeHint": "Deletes credentials and config; stops immediately, cannot be undone.",
  "conn.setPrimary": "Set as primary bot",
  "conn.removeConfirm": "Remove bot {0}? It will stop receiving messages after removal.",
  "picker.title": "Choose workspace directory",
  "picker.subtitle": "Browse level by level and pick the folder the bot may read files from",
  "picker.loading": "Reading directory…",
  "picker.upOneLevel": "Up one level",
  "picker.rowHint": "Click to select, double-click to enter",
  "picker.emptyDirs": "No subfolders in this directory",
  "picker.footerHint": "Click to select, double-click to go in; with nothing selected, Confirm takes the current directory",
  "picker.confirm": "Confirm",
  "picker.computer": "This PC (choose a drive)",
  "idpick.user": "User",
  "idpick.bot": "Bot",
  "idpick.title": "Archived chat candidates",
  "idpick.loading": "Loading archived chats…",
  "idpick.empty": "No chats of this type in the archive yet — you can paste an openid directly",
  "idpick.noMatch": "No matching candidates — you can paste an openid directly",
  "idpick.candidates": "{0} candidates — type to filter more",
  "idpick.groupRecentSpeaker": "Group · recent speaker: {0}",
  "idpick.groupIdLabel": "Group id: {0}",
  "idpick.userIdLabel": "User id: {0}",
  "idpick.memberSuffix": "{0} (member: {1})",
  "update.hint": "Check GitHub for a new version; if found it is downloaded and applied automatically. Restart DSH to take effect.",
  "update.updated": "Updated ✓",
  "update.check": "Check for updates",
  "update.checking": "Checking for updates…",
  "update.noNewVersion": "No new version (v{0} is the latest)",
  "update.found": "New version v{0} found; updating automatically…",
  "update.updatedTo": "Updated to v{0} (old files backed up in .update-backup/ inside the install directory). Restart DSH to take effect.",
  "update.keepOpen": "Update still running — do not close this panel",
  "replyLocale.label": "Reply language (replyLocale)",
  "replyLocale.labelShort": "Reply language",
  "replyLocale.hint": "Language for system texts (/help, schedule usage, etc.); AI replies unaffected.",
  "replyLocale.zh": "Chinese (default)",
  "manifest.title": "Config manifest · JSON editor",
  "manifest.hint": "View and edit all configurable fields of the current bot as JSON. Changes take effect immediately after saving.",
  "manifest.editorTitle": "Config JSON",
  "manifest.helpTitle": "Field help",
  "manifest.issueCount": "{0} issue(s) found — fix them before saving",
  "manifest.validCount": "Valid JSON · {0} fields",
  "manifest.jsonRoot": "JSON root",
  "manifest.noIssue": "✓ Format and values are valid — ready to save",
  "manifest.locateHint": "Click to locate the offending field",
  "manifest.searchPlaceholder": "Search field name or help…",
  "manifest.fieldTotal": "{0} fields",
  "manifest.noHelpMatch": "No matching field",
  "manifest.issue.syntax": "JSON syntax error: {0}",
  "manifest.issue.notObject": "The top level must be a JSON object { ... }",
  "manifest.issue.unknown": 'Unknown field "{0}": not configurable or misspelled',
  "manifest.issue.type": 'Field "{0}" has the wrong type; expected {1}',
  "manifest.issue.enum": 'Field "{0}" has an invalid value; allowed: {1}',
  "manifest.issue.range": 'Field "{0}" is out of range; allowed: {1}',
  "manifest.issue.override": 'Per-group override "{0}" has an invalid structure; expected {1}',
  "manifest.reload": "Reload",
  "manifest.reloadConfirm": "You have unsaved changes. Reloading will discard them. Continue?",
  "manifest.validateBeforeSave": "Fix the validation issues before saving",
  "manifest.saveHint": "Saving applies changes to this bot immediately — no restart needed.",
  "manifest.unsavedHint": "You have unsaved changes (validated again on save).",
  "manifest.savedNotice": "Config manifest saved and applied.",
  "manifest.loadFailed": "Failed to load config: {0}",
  "tz.shanghai": "China Standard Time · Asia/Shanghai (UTC+8)",
  "tz.hongkong": "Hong Kong, China · Asia/Hong_Kong (UTC+8)",
  "tz.taipei": "Taiwan, China · Asia/Taipei (UTC+8)",
  "tz.singapore": "Singapore · Asia/Singapore (UTC+8)",
  "tz.tokyo": "Japan · Asia/Tokyo (UTC+9)",
  "tz.seoul": "Korea · Asia/Seoul (UTC+9)",
  "tz.kolkata": "India · Asia/Kolkata (UTC+5:30)",
  "tz.dubai": "UAE · Asia/Dubai (UTC+4)",
  "tz.moscow": "Russia · Europe/Moscow (UTC+3)",
  "tz.berlin": "Central Europe · Europe/Berlin (UTC+1/+2)",
  "tz.london": "United Kingdom · Europe/London (UTC+0/+1)",
  "tz.saopaulo": "Brazil · America/Sao_Paulo (UTC-3)",
  "tz.newyork": "US Eastern · America/New_York (UTC-5/-4)",
  "tz.chicago": "US Central · America/Chicago (UTC-6/-5)",
  "tz.denver": "US Mountain · America/Denver (UTC-7/-6)",
  "tz.losangeles": "US Pacific · America/Los_Angeles (UTC-8/-7)",
  "tz.sydney": "Australia · Australia/Sydney (UTC+10/+11)",
  "tz.auckland": "New Zealand · Pacific/Auckland (UTC+12/+13)",
  "tz.utc": "Coordinated Universal Time · UTC (UTC+0)",
  "weekday.mon": "Mon",
  "weekday.tue": "Tue",
  "weekday.wed": "Wed",
  "weekday.thu": "Thu",
  "weekday.fri": "Fri",
  "weekday.sat": "Sat",
  "weekday.sun": "Sun",
  "override.scoreOption": "{0} pt",
  "override.countOption": "{0} msgs",
  "override.charsOption": "{0} chars",
  "override.perDayOption": "{0}/day",
  "unit.minutes": "{0} min",
  "unit.seconds": "{0} s"
});

// src/client/i18n/dict-schedule.ts
var zh3 = Object.freeze({
  "sched.scopeCurrentBot": "当前机器人",
  "sched.scopeCurrent": "当前",
  "sched.scopeAllBots": "所有机器人",
  "sched.groupTasks": "群聊任务",
  "sched.dmTasks": "单聊任务",
  "sched.collapseGroup": "收起该分组",
  "sched.expandGroup": "展开该分组",
  "sched.overviewTotal": "任务总数",
  "sched.overviewEnabled": "启用中",
  "sched.overviewToday": "今日待发",
  "sched.overviewAttention": "需关注",
  "sched.searchTasks": "搜索任务内容或群名称",
  "sched.viewGrouped": "按群分组",
  "sched.viewTimeline": "按时间",
  "sched.copyTask": "复制",
  "sched.copyTitle": "复制到其他群",
  "sched.copySubtitle": "同一条任务可一次复制到多个群",
  "sched.copySource": "源任务",
  "sched.copySummary": "带上触发规则、内容和执行方式；下次运行时间会重新计算。",
  "sched.copySelectTargets": "选择目标群",
  "sched.copySearch": "搜索群名称",
  "sched.copyAll": "全选",
  "sched.copyNone": "清空",
  "sched.copySelected": "已选 {0} 个群",
  "sched.copyConfirm": "确认复制",
  "sched.copySourceTag": "源群",
  "sched.copyDone": "已复制到 {0} 个群",
  "sched.copyPartial": "已复制 {0} 个群，{1} 个失败",
  "sched.copyNoTarget": "请先选择目标群",
  "sched.copying": "复制中…",
  "sched.copyNoGroups": "没有可复制的目标群",
  "sched.copyFailed": "复制失败",
  "sched.contentToggle": "点击查看完整内容",
  "sched.expandContent": "展开全文",
  "sched.collapseContent": "收起",
  "sched.contentDetailTitle": "任务内容",
  "sched.contentDetailSubtitle": "完整内容如下，可滚动查看",
  "sched.form.scope": "发送范围",
  "sched.form.scopeGroup": "群聊",
  "sched.form.scopeDm": "单聊",
  "sched.form.recipient": "接收方 openid",
  "sched.form.recipientPlaceholder": "群或用户的 openid",
  "sched.form.dailyTime": "每天发送时间",
  "sched.form.intervalMinutes": "间隔分钟",
  "sched.form.text": "直接发送文本",
  "sched.form.aiTask": "AI 智能任务（自主取数并决定发不发）",
  "sched.form.aiTaskShort": "AI 智能任务",
  "sched.form.content": "内容",
  "sched.form.aiTaskContentHint": "给 AI 的任务指令（如「总结昨天群聊的重点」「价格低于 100 再提醒我」）。到点 AI 会自己调用工具取数、加工，再决定发什么；若判断无事可报会自动静默——不打扰大家，也不占主动消息配额。",
  "sched.form.textContentHint": "到点直接发送的文本，上限 2000 字。",
  "sched.form.aiTaskPlaceholder": "例如：总结昨天群聊的重点；没有重点就别发",
  "sched.saveChanges": "保存修改",
  "sched.addNew": "＋ 新增",
  "sched.sourceSettings": "来自设置页",
  "sched.sourceAi": "来自 AI",
  "sched.sourceCommand": "来自聊天命令",
  "sched.removing": "删除中…",
  "sched.disable": "禁用",
  "sched.disabled": "已禁用",
  "sched.disabling": "禁用中…",
  "sched.enabling": "启用中…",
  "sched.disabledNoRun": "已禁用，不会执行",
  "sched.disableConfirm": "确定禁用这条定时任务？禁用后不再执行，可随时重新启用。",
  "sched.enabledToast": "已启用，下次运行 {0}",
  "sched.enabledNoNext": "已启用，但算不出下次运行时间，请检查触发配置",
  "sched.disabledToast": "已禁用，不再执行",
  "sched.bg.create": "新建定时消息",
  "sched.bg.update": "修改定时消息",
  "sched.bg.remove": "删除定时消息",
  "sched.bg.enable": "启用定时消息",
  "sched.bg.disable": "禁用定时消息",
  "sched.bg.runOnce": "测试执行定时消息",
  "sched.bg.send": "定时消息发送",
  "sched.bg.sent": "已发送",
  "sched.bg.skipped": "已跳过发送",
  "sched.bg.done": "操作成功",
  "sched.noNextRun": "算不出下次运行，请检查触发配置",
  "sched.commandSource": "命令来源",
  "sched.commandManual": "手写命令",
  "sched.commandAiScript": "AI 生成脚本",
  "sched.aiScriptPrompt": "AI 脚本描述词",
  "sched.scriptGenerating": "脚本生成中…",
  "sched.scriptFailed": "脚本生成失败",
  "sched.scriptReadyHint": "生成完成后开始执行；已过的触发时刻不补跑",
  "sched.scriptGeneratingHint": "脚本生成中…完成后自动回填命令并按计划执行。",
  "sched.commandSourceHint": "手写命令=自己写完整命令行；AI 生成脚本=只写任务描述，保存后由 AI 后台生成脚本并自动回填命令。",
  "sched.aiScriptPromptHint": "描述这个定时任务要做的事（如「抓取某网页今日价格并输出一行文本」）。保存后 AI 后台生成脚本：生成期间任务不执行；完成后自动按计划执行（已过的触发时刻不补跑）。",
  "sched.pending": "待补算",
  "sched.newTask": "新增定时任务",
  "sched.editTitle": "编辑定时任务",
  "sched.loadingTasks": "正在读取定时任务…",
  "sched.emptyTasks": "还没有定时任务。可在聊天里发 /定时 每天 09:00 内容、让 AI 帮你设置，或点上方「＋ 新增」。",
  "sched.removeTaskConfirm": "确定删除这条定时任务？删除后立即停止发送。",
  "sched.saveHint": "保存后立即生效并重新计算下次触发时间",
  "sched.form.stepRecipient": "发送给谁",
  "sched.form.stepRecipientHint": "决定这条任务往哪个群或哪个用户发。",
  "sched.form.scopeHint2": "群聊或单聊；改动范围后请确认下方 openid 与之匹配。",
  "sched.form.atEveryone": "@全体成员",
  "sched.form.atEveryoneHint": "发送时 @ 该群全体成员。需要机器人是群管理员，且每个群每天只能 @ 全体 1 次。",
  "sched.form.atEveryoneOn": "发送时将 @全体成员",
  "sched.form.atEveryoneOff": "不 @ 全体成员",
  "sched.form.stepTrigger": "什么时候触发",
  "sched.form.stepTriggerHint": "选择触发条件并填写对应参数。",
  "sched.form.trigger": "触发条件",
  "sched.form.triggerHint": "每天=指定时刻；间隔=按分钟循环；cron=标准表达式（可带时区）；一次性 at=绝对时间，到点后自动删除。",
  "sched.form.dailyShort": "每天",
  "sched.form.interval": "间隔",
  "sched.form.at": "一次性 at",
  "sched.form.timeHint": "按所选时区解释；点击输入框可用时间选择器。",
  "sched.form.timezone": "时区",
  "sched.form.tzDailyHint": "daily 默认按中国标准时间发送；如需按其他时区，请改用 cron。",
  "sched.form.tzCronHint": "cron 表达式按该时区解释。",
  "sched.form.tzAtHint": "at 时间按该时区解释。",
  "sched.form.intervalHint": "两次发送之间的间隔，最小 5 分钟。间隔越小消耗的主动消息配额越多。",
  "sched.form.minutesUnit": "分钟",
  "sched.form.quick": "快捷",
  "sched.form.quick5m": "5 分",
  "sched.form.quick10m": "10 分",
  "sched.form.quick15m": "15 分",
  "sched.form.quick30m": "30 分",
  "sched.form.quick1h": "1 小时",
  "sched.form.quick2h": "2 小时",
  "sched.form.quick6h": "6 小时",
  "sched.form.quick12h": "12 小时",
  "sched.form.quick24h": "24 小时",
  "sched.form.cron": "cron 表达式",
  "sched.form.cronHint": "标准 5 段：分 时 日 月 周（如 0 9 * * 1-5 = 工作日 9 点）。支持 */步长、范围、列表、月份与星期英文名。",
  "sched.cron.menuTitle": "语法速查与常用示例",
  "sched.cron.menuHint": "点一下填入，也可直接输入",
  "sched.cron.fieldMinute": "分",
  "sched.cron.fieldHour": "时",
  "sched.cron.fieldDay": "日",
  "sched.cron.fieldMonth": "月",
  "sched.cron.fieldWeek": "周",
  "sched.cron.any": "任意",
  "sched.cron.step": "步长",
  "sched.cron.range": "范围",
  "sched.cron.list": "列表",
  "sched.cron.presets": "常用示例",
  "sched.cron.every5": "每 5 分钟",
  "sched.cron.hourly": "每小时整点",
  "sched.cron.daily9": "每天 09:00",
  "sched.cron.weekdays9": "工作日 09:00",
  "sched.cron.monday9": "每周一 09:00",
  "sched.cron.monthly1": "每月 1 日 09:00",
  "sched.cron.workHours": "工作日 9–18 点每小时",
  "sched.cron.noMatch": "没有匹配的示例，可直接输入表达式",
  "sched.form.atTime": "at 时间",
  "sched.form.atHint": "一次性触发时间，到点执行一次后自动删除。",
  "sched.form.weekdayFilter": "星期过滤（可选）",
  "sched.form.weekdayHint": "仅在这些星期触发；不选 = 每天。0=周日。",
  "sched.form.weekdayFilterShort": "星期过滤",
  "sched.form.weekdays": "工作日",
  "sched.form.weekend": "周末",
  "sched.form.cronNoMatch": "未来 5 年内无匹配，请检查表达式",
  "sched.form.cronIncomplete": "表达式还不完整或非法（应为 5 段：分 时 日 月 周）",
  "sched.form.stepAction": "到点做什么",
  "sched.form.advanced": "高级选项（星期过滤）",
  "sched.form.advancedMore": "更多参数（目录、超时、环境变量、结果过滤）",
  "sched.form.stepActionHint": "选择执行方式；除「直接发送文本」外，都能在「执行」与「发送」之间插入加工与判断。",
  "sched.form.action": "执行方式",
  "sched.form.actionHint": "文本=到点原样发送；AI 智能任务=把内容当任务指令，到点 AI 自己取数、加工、决定发不发；执行命令=确定性跑一条命令，再按加工指令与发送门控推送给用户。",
  "sched.form.tool": "执行命令并推送结果",
  "sched.form.command": "要执行的命令",
  "sched.form.commandHint": "到点由服务端执行这条命令行，捕获 stdout/stderr 与退出码后推送给用户。支持 python / powershell -File / .bat / node / vbs(cscript //Nologo) / perl / php / ruby 等。",
  "sched.form.templates": "模板",
  "sched.form.templateBat": "bat 批处理",
  "sched.form.cwd": "工作目录（可选）",
  "sched.form.cwdHint": "命令的工作目录；留空则使用插件进程目录。脚本里用相对路径时建议填写。",
  "sched.form.cwdPlaceholder": "例如 C:/scripts",
  "sched.form.cwdShort": "工作目录",
  "sched.form.timeout": "执行超时（秒）",
  "sched.form.timeoutHint": "命令最长执行时间，超时会被强制终止。默认 120 秒；报表、爬取等慢脚本可调大到 600 秒。",
  "sched.form.env": "环境变量（可选）",
  "sched.form.envHint": "每行一条 KEY=VALUE，注入到命令进程；脚本可用 os.environ / process.env 读取。适合传密钥，避免写进命令行（命令行会出现在日志里）。",
  "sched.form.envShort": "环境变量",
  "sched.form.resultMode": "结果处理",
  "sched.form.resultModeHint": "raw = 直接把命令输出推送给用户；ai = 先按「数据加工指令」把输出整理后推送（输出很长或含噪音时推荐）。",
  "sched.form.resultRaw": "raw：直接推送原始输出",
  "sched.form.resultAi": "ai：交给 AI 加工后推送",
  "sched.form.dataInstruction": "数据加工指令（可选）",
  "sched.form.dataInstructionHint": "规定把命令输出处理成什么样再发：筛选、排序、限行、固定格式都写在这里。留空则用内置的「整理成一段简洁播报」要求。",
  "sched.form.dataInstructionPlaceholder": "例如：只保留今天新增的订单，按金额从高到低排列，最多 5 条；没有新增就什么都别发",
  "sched.form.dataInstructionShort": "数据加工指令",
  "sched.form.goal": "任务目标（可选）",
  "sched.form.goalHint": "一句话说明这条任务服务于什么判断，供 AI 分诊时理解意图。",
  "sched.form.goalPlaceholder": "例如：盯住竞品价格波动",
  "sched.form.goalShort": "任务目标",
  "sched.form.notifyWhen": "通知条件（可选）",
  "sched.form.notifyWhenHint": "用自然语言写明「什么时候才值得打扰大家」。不满足时本次静默不发，也不占主动消息配额。",
  "sched.form.notifyWhenPlaceholder": "例如：只有涨幅超过 5%、或出现异常时才提醒",
  "sched.form.notifyWhenShort": "通知条件",
  "sched.form.selfCheck": "发送前自校验",
  "sched.form.selfCheckHint": "开启后，投递前再复核一次草稿是否满足上面的目标与通知条件，不达标就不发。tool 模式为独立模型二次复核，ai 模式为强化自查。",
  "sched.form.checkOff": "关闭校验",
  "sched.form.checkOn": "开启校验",
  "sched.form.conditional": "条件触发",
  "sched.form.gate": "发送门控",
  "sched.form.gateHint": "投递到 QQ 前的最后一道判断：changed 适合「有变化才播报」，nonempty 适合「有异常才报警」。被拦下时不投递，也不消耗主动消息配额。",
  "sched.form.gateAlways": "always：每次都发（默认）",
  "sched.form.gateNonempty": "nonempty：没有实质输出就跳过",
  "sched.form.gateChanged": "changed：与上次内容相同就跳过",
  "sched.gateEmpty": "门控：无输出不发",
  "sched.gateUnchanged": "门控：无变化不发",
  "sched.lastSkipped": "上次已跳过发送",
  "sched.lastSkippedPrefix": "上次跳过（",
  "sched.nothingToSend": "本次无需发送",
  "sched.form.legacyPlaceholder2": "例如：记得喝水",
  "sched.content": "定时任务内容",
  "sched.form.summaryCommandToAiProcess": "命令 → AI 加工",
  "sched.form.summaryCommandToRaw": "命令 → 原始输出",
  "sched.form.recipientRequired": "请填写接收方 openid（群或用户）",
  "sched.form.timeInvalid": "时间格式应为 HH:mm（如 09:30）",
  "sched.form.intervalTooSmall": "间隔不能小于 5 分钟",
  "sched.form.cronInvalid": "cron 表达式非法（标准 5 段，如 0 9 * * 1-5）",
  "sched.form.atInvalid": "请选择有效的 at 时间",
  "sched.form.atMustBeFuture": "at 时间必须晚于当前时间",
  "sched.form.tzInvalid": "时区格式不正确（应为 IANA 时区，如 Asia/Shanghai）",
  "sched.form.commandRequired": "请填写要执行的命令（如 python C:/scripts/report.py）",
  "sched.form.contentRequired": "内容不能为空",
  "sched.form.recipientHintPicker": "接收消息的群或用户 openid。点击输入框可从消息归档下拉选择：群聊候选显示群名称，单聊候选显示用户昵称；也可直接粘贴。",
  "sched.form.onShort": "开",
  "sched.form.offShort": "关",
  "sched.testSent": "已测试发送一次",
  "sched.testSendHint": "测试发送一次（不计入主动消息配额）",
  "sched.aiScriptRequired": "请填写 AI 脚本描述词（如：抓取某网页今日价格并输出）",
  "sched.aiScriptPlaceholder": "例如：访问 https://example.com/price 抓取今日价格，输出一行「今日价格：xx 元」",
  "sched.aiGenerating": "（AI 生成中）{0}",
  "sched.ownerBot": "该任务归属机器人 {0}",
  "sched.nextRun": "下次运行：{0}",
  "sched.next": "下次 {0}",
  "sched.current": "当前：{0}",
  "sched.totalCount": "共 {0} 条",
  "sched.totalCountPerChatMax": "共 {0} 条（每个群/单聊最多 {1} 条）",
  "sched.allBotsTotalCount": "所有机器人共 {0} 条",
  "sched.allBotsCountPerChatMax": "所有机器人共 {0} 条（每个群/单聊最多 {1} 条）",
  "sched.form.dailyAt": "每天 {0}",
  "sched.form.everyMinutes": "每 {0} 分钟",
  "sched.form.everyHours": "每 {0} 小时",
  "sched.form.onceAt": "一次性 {0}",
  "sched.form.every24h": "每 24 小时",
  "sched.form.weekdayPrefix": "周{0}",
  "sched.form.localTz": "本机时区 · {0}",
  "sched.view": "查看",
  "sched.moreActions": "更多操作",
  "sched.back": "返回",
  "sched.detailTitle": "执行逻辑详情",
  "sched.detailSubtitle": "这条定时任务到点后的完整执行流程如下",
  "sched.flow.trigger": "定时触发",
  "sched.flow.enabled": "任务已启用",
  "sched.flow.disabled": "已禁用 · 本次不执行",
  "sched.flow.recipient": "接收对象",
  "sched.flow.gate": "门控检查",
  "sched.flow.gateAlways": "无条件执行",
  "sched.flow.gateNonempty": "输出非空才执行",
  "sched.flow.gateChanged": "输出变化才执行",
  "sched.flow.action": "执行内容",
  "sched.flow.modeText": "直接发送文本",
  "sched.flow.modeAi": "AI 生成回复",
  "sched.flow.modeTool": "运行命令",
  "sched.flow.resultMode": "结果处理",
  "sched.flow.resultRaw": "原样发送输出",
  "sched.flow.resultAi": "AI 整理后发送",
  "sched.flow.notify": "通知条件",
  "sched.flow.verify": "发送前自校验",
  "sched.flow.deliver": "推送消息",
  "sched.flow.end": "结束",
  "sched.flow.yes": "是",
  "sched.flow.no": "否",
  "sched.flow.skip": "跳过本次",
  "sched.flow.nextRun": "下次运行：{0}"
});
var en3 = Object.freeze({
  "sched.scopeCurrentBot": "Current bot",
  "sched.scopeCurrent": "Current",
  "sched.scopeAllBots": "All bots",
  "sched.groupTasks": "Group tasks",
  "sched.dmTasks": "Direct chats",
  "sched.collapseGroup": "Collapse this group",
  "sched.expandGroup": "Expand this group",
  "sched.overviewTotal": "Total tasks",
  "sched.overviewEnabled": "Enabled",
  "sched.overviewToday": "Due today",
  "sched.overviewAttention": "Needs attention",
  "sched.searchTasks": "Search content or group name",
  "sched.viewGrouped": "By group",
  "sched.viewTimeline": "By time",
  "sched.copyTask": "Copy",
  "sched.copyTitle": "Copy to other groups",
  "sched.copySubtitle": "Copy one task to multiple groups at once",
  "sched.copySource": "Source task",
  "sched.copySummary": "Keeps the schedule, content and action; next run time is recalculated.",
  "sched.copySelectTargets": "Select target groups",
  "sched.copySearch": "Search group name",
  "sched.copyAll": "Select all",
  "sched.copyNone": "Clear",
  "sched.copySelected": "{0} groups selected",
  "sched.copyConfirm": "Confirm copy",
  "sched.copySourceTag": "Source group",
  "sched.copyDone": "Copied to {0} groups",
  "sched.copyPartial": "Copied to {0} groups, {1} failed",
  "sched.copyNoTarget": "Select at least one target group",
  "sched.copying": "Copying…",
  "sched.copyNoGroups": "No target groups available",
  "sched.copyFailed": "Copy failed",
  "sched.contentToggle": "Click to view full content",
  "sched.expandContent": "Expand full text",
  "sched.collapseContent": "Collapse",
  "sched.contentDetailTitle": "Task content",
  "sched.contentDetailSubtitle": "Full content below, scroll to view",
  "sched.form.scope": "Target chat",
  "sched.form.scopeGroup": "Group",
  "sched.form.scopeDm": "Direct chat",
  "sched.form.recipient": "Recipient openid",
  "sched.form.recipientPlaceholder": "group or user openid",
  "sched.form.dailyTime": "Daily time",
  "sched.form.intervalMinutes": "Interval minutes",
  "sched.form.text": "Send text directly",
  "sched.form.aiTask": "AI smart task (fetch data and decide whether to send)",
  "sched.form.aiTaskShort": "AI smart task",
  "sched.form.content": "Content",
  "sched.form.aiTaskContentHint": `A task instruction for the AI (e.g. "summarize yesterday's chat highlights", "alert me only if the price drops below 100"). At send time the AI fetches data with tools, processes it, and decides what to send; if there is nothing worth reporting it stays silent — no noise, and no proactive-message quota consumed.`,
  "sched.form.textContentHint": "Text sent as-is at send time, up to 2000 characters.",
  "sched.form.aiTaskPlaceholder": "e.g. Summarize yesterday's chat highlights; say nothing if there are none",
  "sched.saveChanges": "Save changes",
  "sched.addNew": "+ New",
  "sched.sourceSettings": "From settings",
  "sched.sourceAi": "From AI",
  "sched.sourceCommand": "From chat command",
  "sched.removing": "Removing…",
  "sched.disable": "Disable",
  "sched.disabled": "Disabled",
  "sched.disabling": "Disabling…",
  "sched.enabling": "Enabling…",
  "sched.disabledNoRun": "Disabled — will not run",
  "sched.disableConfirm": "Disable this scheduled task? It stops running until you re-enable it.",
  "sched.enabledToast": "Enabled — next run {0}",
  "sched.enabledNoNext": "Enabled, but the next run time cannot be computed. Check the trigger settings.",
  "sched.disabledToast": "Disabled — will no longer run",
  "sched.bg.create": "Create scheduled message",
  "sched.bg.update": "Update scheduled message",
  "sched.bg.remove": "Delete scheduled message",
  "sched.bg.enable": "Enable scheduled message",
  "sched.bg.disable": "Disable scheduled message",
  "sched.bg.runOnce": "Test-run scheduled message",
  "sched.bg.send": "Scheduled message send",
  "sched.bg.sent": "Sent",
  "sched.bg.skipped": "Send skipped",
  "sched.bg.done": "Done",
  "sched.noNextRun": "Next run time cannot be computed — check the trigger settings",
  "sched.commandSource": "Command source",
  "sched.commandManual": "Manual command",
  "sched.commandAiScript": "AI-generate script",
  "sched.aiScriptPrompt": "AI script prompt",
  "sched.scriptGenerating": "Generating script…",
  "sched.scriptFailed": "Script generation failed",
  "sched.scriptReadyHint": "Runs once the script is ready; missed times are not replayed",
  "sched.scriptGeneratingHint": "Generating script… The command is filled in automatically when done, then the schedule resumes.",
  "sched.commandSourceHint": "Manual command = write the full command line yourself; AI-generate script = just describe the task, and AI writes the script in the background and fills in the command automatically.",
  "sched.aiScriptPromptHint": `Describe what this scheduled task should do (e.g. "fetch today's price from a page and print one line"). After saving, AI generates the script in the background: the task does not run until it is ready, then resumes on schedule (missed times are not replayed).`,
  "sched.pending": "TBD",
  "sched.newTask": "New scheduled task",
  "sched.editTitle": "Edit scheduled task",
  "sched.loadingTasks": "Loading scheduled tasks…",
  "sched.emptyTasks": "No scheduled tasks yet. Send /schedule daily 09:00 text in chat, ask the AI to set one up, or click “+ New” above.",
  "sched.removeTaskConfirm": "Delete this scheduled task? It stops firing immediately.",
  "sched.saveHint": "Takes effect immediately on save; the next run time is recomputed.",
  "sched.form.stepRecipient": "Recipient",
  "sched.form.stepRecipientHint": "Decides which group or user this task sends to.",
  "sched.form.scopeHint2": "Group or direct chat; after changing this, make sure the openid below matches.",
  "sched.form.atEveryone": "@ everyone",
  "sched.form.atEveryoneHint": "Mention everyone in the group when sending. The bot must be a group admin, and each group allows only one @-everyone per day.",
  "sched.form.atEveryoneOn": "Will @ everyone when sending",
  "sched.form.atEveryoneOff": "Will not @ everyone",
  "sched.form.stepTrigger": "When it fires",
  "sched.form.stepTriggerHint": "Pick a trigger and fill in its parameters.",
  "sched.form.trigger": "Trigger",
  "sched.form.triggerHint": "daily = at a set time; interval = every N minutes; cron = a standard expression (with time zone); one-time at = an absolute time, removed after it fires.",
  "sched.form.dailyShort": "Daily",
  "sched.form.interval": "Interval",
  "sched.form.at": "One-time at",
  "sched.form.timeHint": "Interpreted in the selected time zone; click the field to use the time picker.",
  "sched.form.timezone": "Time zone",
  "sched.form.tzDailyHint": "daily defaults to China Standard Time; switch to cron if you need another time zone.",
  "sched.form.tzCronHint": "The cron expression is interpreted in this time zone.",
  "sched.form.tzAtHint": "The one-time time is interpreted in this time zone.",
  "sched.form.intervalHint": "Gap between two sends, minimum 5 minutes. Shorter intervals consume more proactive-message quota.",
  "sched.form.minutesUnit": "min",
  "sched.form.quick": "Quick",
  "sched.form.quick5m": "5m",
  "sched.form.quick10m": "10m",
  "sched.form.quick15m": "15m",
  "sched.form.quick30m": "30m",
  "sched.form.quick1h": "1h",
  "sched.form.quick2h": "2h",
  "sched.form.quick6h": "6h",
  "sched.form.quick12h": "12h",
  "sched.form.quick24h": "24h",
  "sched.form.cron": "Cron expression",
  "sched.form.cronHint": "Standard 5 fields: minute hour day month weekday (e.g. 0 9 * * 1-5 = 9am on weekdays). Supports */step, ranges, lists, and month/weekday names.",
  "sched.cron.menuTitle": "Syntax & common examples",
  "sched.cron.menuHint": "Click to fill in, or type directly",
  "sched.cron.fieldMinute": "Minute",
  "sched.cron.fieldHour": "Hour",
  "sched.cron.fieldDay": "Day",
  "sched.cron.fieldMonth": "Month",
  "sched.cron.fieldWeek": "Weekday",
  "sched.cron.any": "Any",
  "sched.cron.step": "Step",
  "sched.cron.range": "Range",
  "sched.cron.list": "List",
  "sched.cron.presets": "Common examples",
  "sched.cron.every5": "Every 5 minutes",
  "sched.cron.hourly": "Every hour",
  "sched.cron.daily9": "Daily at 09:00",
  "sched.cron.weekdays9": "Weekdays at 09:00",
  "sched.cron.monday9": "Every Monday at 09:00",
  "sched.cron.monthly1": "On the 1st at 09:00",
  "sched.cron.workHours": "Hourly 09:00–18:00 on weekdays",
  "sched.cron.noMatch": "No matching example — type an expression directly",
  "sched.form.atTime": "One-time run at",
  "sched.form.atHint": "A one-off time — the task runs once and is then removed automatically.",
  "sched.form.weekdayFilter": "Weekday filter (optional)",
  "sched.form.weekdayHint": "Fires only on these weekdays; selecting none means every day. 0 = Sunday.",
  "sched.form.weekdayFilterShort": "Weekday filter",
  "sched.form.weekdays": "Weekdays",
  "sched.form.weekend": "Weekend",
  "sched.form.cronNoMatch": "No match within the next 5 years — check the expression",
  "sched.form.cronIncomplete": "Expression is incomplete or invalid (5 fields expected: minute hour day month weekday)",
  "sched.form.stepAction": "What it does",
  "sched.form.advanced": "Advanced (weekday filter)",
  "sched.form.advancedMore": "More options (cwd, timeout, env, filters)",
  "sched.form.stepActionHint": "Pick an action. Except for plain text sending, every action can insert processing and a decision between “run” and “send”.",
  "sched.form.action": "Action",
  "sched.form.actionHint": "text = send as-is; AI smart task = treat the content as a task instruction and let the AI fetch data, process it, and decide whether to send; run command = deterministically run a command, then push it through the processing instruction and send gate.",
  "sched.form.tool": "Run a command and push its output",
  "sched.form.command": "Command to run",
  "sched.form.commandHint": "The server runs this command line at the scheduled time, captures stdout/stderr plus the exit code, then pushes the result to the user. Supports python / powershell -File / .bat / node / vbs (cscript //Nologo) / perl / php / ruby and more.",
  "sched.form.templates": "Templates",
  "sched.form.templateBat": "Batch file (.bat)",
  "sched.form.cwd": "Working directory (optional)",
  "sched.form.cwdHint": "Working directory for the command; leave empty for the plugin process directory. Recommended when the script uses relative paths.",
  "sched.form.cwdPlaceholder": "e.g. C:/scripts",
  "sched.form.cwdShort": "Working directory",
  "sched.form.timeout": "Execution timeout (seconds)",
  "sched.form.timeoutHint": "Maximum run time for the command; it is killed when exceeded. Default 120 seconds; raise up to 600 for slow scripts such as reports or crawlers.",
  "sched.form.env": "Environment variables (optional)",
  "sched.form.envHint": "One KEY=VALUE per line, injected into the command process; scripts read them via os.environ / process.env. Good for secrets, so they stay out of the command line (which appears in logs).",
  "sched.form.envShort": "Environment variables",
  "sched.form.resultMode": "Result handling",
  "sched.form.resultModeHint": "raw = push the command output as-is; ai = process it according to the “data processing instruction” first (recommended when output is long or noisy).",
  "sched.form.resultRaw": "raw: push raw output",
  "sched.form.resultAi": "ai: process with AI, then push",
  "sched.form.dataInstruction": "Data processing instruction (optional)",
  "sched.form.dataInstructionHint": "Describe how the command output should be shaped before sending: filtering, sorting, row limits, fixed formats. Leave empty to use the built-in “condense into a short report” requirement.",
  "sched.form.dataInstructionPlaceholder": "e.g. Keep only orders created today, sorted by amount descending, at most 5; send nothing if there are none",
  "sched.form.dataInstructionShort": "Data processing instruction",
  "sched.form.goal": "Task goal (optional)",
  "sched.form.goalHint": "One line on what decision this task serves, so the AI understands intent when triaging.",
  "sched.form.goalPlaceholder": "e.g. watch a competitor's price moves",
  "sched.form.goalShort": "Task goal",
  "sched.form.notifyWhen": "Notify condition (optional)",
  "sched.form.notifyWhenHint": "State in plain language when it is worth interrupting people. When unmet, nothing is sent this round and no proactive-message quota is consumed.",
  "sched.form.notifyWhenPlaceholder": "e.g. notify only when the change exceeds 5% or an anomaly appears",
  "sched.form.notifyWhenShort": "Notify condition",
  "sched.form.selfCheck": "Self-check before sending",
  "sched.form.selfCheckHint": "When on, the draft is reviewed once more against the goal and notify condition before delivery; if it falls short, nothing is sent. For tool mode this is a second, independent model review; for ai mode it is a strengthened self-check.",
  "sched.form.checkOff": "Off",
  "sched.form.checkOn": "On",
  "sched.form.conditional": "Conditional",
  "sched.form.gate": "Send gate",
  "sched.form.gateHint": "The final check before delivering to QQ: changed suits “report only on change”, nonempty suits “alert only on output”. When blocked, nothing is delivered and no proactive-message quota is consumed.",
  "sched.form.gateAlways": "always: send every time (default)",
  "sched.form.gateNonempty": "nonempty: skip when there is no real output",
  "sched.form.gateChanged": "changed: skip when identical to the previous send",
  "sched.gateEmpty": "gate: skip if empty",
  "sched.gateUnchanged": "gate: skip if unchanged",
  "sched.lastSkipped": "last run skipped",
  "sched.lastSkippedPrefix": "Last skipped (",
  "sched.nothingToSend": "nothing to send",
  "sched.form.legacyPlaceholder2": "e.g. drink some water",
  "sched.content": "Scheduled task content",
  "sched.form.summaryCommandToAiProcess": "command → AI processing",
  "sched.form.summaryCommandToRaw": "command → raw output",
  "sched.form.recipientRequired": "Enter the recipient openid (group or user)",
  "sched.form.timeInvalid": "Time must look like HH:mm (e.g. 09:30)",
  "sched.form.intervalTooSmall": "Interval must be at least 5 minutes",
  "sched.form.cronInvalid": "Invalid cron expression (standard 5 fields, e.g. 0 9 * * 1-5)",
  "sched.form.atInvalid": "Pick a valid one-time date and time",
  "sched.form.atMustBeFuture": "The one-time time must be later than now",
  "sched.form.tzInvalid": "Invalid time zone (expected an IANA zone such as Asia/Shanghai)",
  "sched.form.commandRequired": "Enter the command to run (e.g. python C:/scripts/report.py)",
  "sched.form.contentRequired": "Content must not be empty",
  "sched.form.recipientHintPicker": "The openid of the group or user receiving messages. Click the field to pick from archived chats: group candidates show the group name, DM candidates show the user nickname; pasting one in works too.",
  "sched.form.onShort": "on",
  "sched.form.offShort": "off",
  "sched.testSent": "Test sent once",
  "sched.testSendHint": "Send a test once (not counted against the proactive-message quota)",
  "sched.aiScriptRequired": "Enter the AI script prompt (e.g. fetch today's price from a webpage and print it)",
  "sched.aiScriptPlaceholder": "e.g. fetch today's price from https://example.com/price and print one line like “Today's price: xx yuan”",
  "sched.aiGenerating": "(AI generating) {0}",
  "sched.ownerBot": "This task belongs to bot {0}",
  "sched.nextRun": "Next run: {0}",
  "sched.next": "Next: {0}",
  "sched.current": "Current: {0}",
  "sched.totalCount": "{0} in total",
  "sched.totalCountPerChatMax": "{0} in total (max {1} per chat)",
  "sched.allBotsTotalCount": "All bots: {0} in total",
  "sched.allBotsCountPerChatMax": "All bots: {0} in total (max {1} per chat)",
  "sched.form.dailyAt": "Daily at {0}",
  "sched.form.everyMinutes": "Every {0} min",
  "sched.form.everyHours": "Every {0} h",
  "sched.form.onceAt": "Once at {0}",
  "sched.form.every24h": "Every 24 h",
  "sched.form.weekdayPrefix": "Week {0}",
  "sched.form.localTz": "Local time zone · {0}",
  "sched.view": "View",
  "sched.moreActions": "More actions",
  "sched.back": "Back",
  "sched.detailTitle": "Execution details",
  "sched.detailSubtitle": "The full execution flow of this scheduled task when it fires",
  "sched.flow.trigger": "Scheduled trigger",
  "sched.flow.enabled": "Task enabled",
  "sched.flow.disabled": "Disabled · skipped this run",
  "sched.flow.recipient": "Recipient",
  "sched.flow.gate": "Gate check",
  "sched.flow.gateAlways": "Run unconditionally",
  "sched.flow.gateNonempty": "Run only if output non-empty",
  "sched.flow.gateChanged": "Run only if output changed",
  "sched.flow.action": "Action",
  "sched.flow.modeText": "Send text directly",
  "sched.flow.modeAi": "AI generates reply",
  "sched.flow.modeTool": "Run command",
  "sched.flow.resultMode": "Result handling",
  "sched.flow.resultRaw": "Send output as-is",
  "sched.flow.resultAi": "AI summarizes then sends",
  "sched.flow.notify": "Notify condition",
  "sched.flow.verify": "Self-check before send",
  "sched.flow.deliver": "Deliver message",
  "sched.flow.end": "End",
  "sched.flow.yes": "Yes",
  "sched.flow.no": "No",
  "sched.flow.skip": "Skip this run",
  "sched.flow.nextRun": "Next run: {0}"
});

// src/client/i18n/dict-chat.ts
var zh4 = Object.freeze({
  "ov.chartTitle": "收到消息趋势",
  "ov.range24h": "24 小时",
  "ov.range7d": "7 天",
  "ov.range30d": "30 天",
  "ov.rangeTotal": "近 {0} 合计 {1}",
  "ov.empty": "这段时间还没有收到消息",
  "ov.today": "今日收到",
  "ov.totalSub": "累计 {0}",
  "ov.sessionsActive": "活跃会话",
  "ov.sessionsSub": "累计创建 {0}",
  "ov.buffered": "缓冲消息",
  "ov.bufferGroups": "{0} 个群有缓冲",
  "ov.archiveTotal": "归档消息总数",
  "ov.archiveSub": "来自 {0} 个会话",
  "ov.scheduleTotal": "定时任务",
  "ov.scheduleSub": "{0} 个启用中",
  "ov.rankTitle": "群活跃排行",
  "ov.rankDesc": "按归档消息条数排序",
  "ov.rankMsgs": "{0} 条",
  "ov.rankBreakdown": "入站 {0} · 回复 {1} · 主动 {2} · 最近 {3}",
  "ov.unknownChat": "未命名会话",
  "ov.scopeGroup": "群聊",
  "ov.scopeDm": "私聊",
  "ov.tokenTitle": "Token 用量",
  "ov.tokenToday": "今日用量",
  "ov.tokenTotal": "总用量",
  "ov.tokenInput": "输入",
  "ov.tokenOutput": "输出",
  "ov.tokenCache": "其中缓存读取 {0}",
  "ov.tokenCacheRead": "缓存读取",
  "ov.tokenCacheWrite": "缓存写入",
  "ov.tokenReasoning": "推理",
  "ov.tokenCalls": "模型调用",
  "ov.tokenUnreported": "当前模型未上报用量，故无数据",
  "ov.tokenNotReady": "用量统计尚未就绪，请重启 dsh web 后再看",
  "ov.tokenEmpty": "这段时间还没有用量记录",
  "ov.tokenPeriodDay": "今日",
  "ov.tokenPeriodMonth": "本月",
  "ov.tokenPeriodAll": "累计",
  "ov.tokenByType": "按类型",
  "ov.tokenByScope": "按会话类型",
  "ov.tokenSysLabel": "系统",
  "ov.tokenSysSchedule": "定时任务",
  "ov.tokenSysLegacy": "历史数据",
  "ov.tokenDesc": "按模型报告的 token 统计；群聊、私聊、直连与定时任务均计入。",
  "mem.nav": "记忆管理",
  "mem.title": "记忆管理",
  "mem.hint": "查看机器人记住的长期事实，可新增、编辑、删除单条或清空整个会话。已加入的群即使没有记忆也会显示。",
  "mem.searchPlaceholder": "搜索会话",
  "mem.empty": "还没有记忆",
  "mem.pickChat": "从左侧选一个会话查看它的记忆",
  "mem.entryCount": "共 {0} 条",
  "mem.clearBtn": "清空",
  "mem.clearConfirm": "确定清空「{0}」的全部记忆（{1} 条）？此操作不可恢复。",
  "mem.cleared": "已清空 {0} 条记忆",
  "mem.removeBtn": "删除这条",
  "mem.removed": "已删除该条记忆",
  "mem.noEntries": "这个会话还没有记忆条目",
  "mem.groupSection": "群聊会话（{0}）",
  "mem.dmSection": "私聊会话（{0}）",
  "mem.addBtn": "新增记忆",
  "mem.editBtn": "编辑这条",
  "mem.editPlaceholder": "输入要记住的内容…",
  "mem.editHint": "每条最多 200 字，超长会自动截断",
  "mem.emptyText": "记忆内容不能为空",
  "mem.added": "已新增记忆",
  "mem.updated": "已更新该条记忆",
  "mem.setNameBtn": "备注会话名称",
  "mem.namePlaceholder": "输入备注名（留空则恢复默认）",
  "mem.nameSaved": "已保存会话备注名",
  "ov.avg": "日均",
  "ov.peak": "峰值",
  "ov.peakAt": "{0} · {1} 条",
  "ov.vsYesterday": "较昨日",
  "ov.msgsUnit": "条",
  "ov.up": "+{0}",
  "ov.down": "−{0}",
  "ov.flat": "持平",
  "ov.runtime": "运行状态",
  "ov.status": "启用状态",
  "ov.enabled": "已启用",
  "ov.disabled": "已停用",
  "ov.botRole": "机器人身份",
  "ov.primaryBot": "主机器人",
  "ov.secondaryBot": "附属机器人",
  "ov.appId": "应用 ID",
  "ov.lastError": "最近错误",
  "ov.none": "无",
  "ov.config": "配置摘要",
  "ov.bannedCount": "{0} 个敏感词",
  "ov.overrideCount": "{0} 个群单独配置",
  "ov.composeTitle": "消息构成",
  "ov.composeDesc": "消息收发占比与归档磁盘占用",
  "ov.composeByKind": "收发类型占比",
  "ov.composeByScope": "消息来源占比",
  "ov.composeByStorage": "磁盘占用占比",
  "ov.storageMessages": "消息记录",
  "ov.storageImages": "图片",
  "ov.storageVideos": "视频",
  "ov.storageFiles": "文件",
  "ov.kindInbound": "入站消息",
  "ov.kindReply": "机器人回复",
  "ov.kindProactive": "主动消息",
  "ov.scopeGroupMsgs": "群聊消息",
  "ov.scopeDmMsgs": "私聊消息",
  "ov.archiveBytes": "归档占用",
  "ov.archiveFiles": "归档文件",
  "archive.tab": "消息归档",
  "archive.subtitle2": "按会话和月份浏览聊天记录，删除只影响当前月份。",
  "archive.loading": "正在读取归档…",
  "archive.loadingChats": "正在读取会话列表…",
  "archive.chatsList": "归档会话",
  "archive.noChats": "暂无归档会话",
  "archive.pickMonth": "从左侧选择「会话 → 月份」查看归档记录",
  "archive.chatEmpty": "该会话暂无记录",
  "archive.noMonths": "暂无按月归档",
  "archive.showMoreMonths": "展开更多（还有 {0} 个月）",
  "archive.hideMonths": "收起月份",
  "archive.unknownMonth": "未知月份",
  "archive.monthCount": "本月 {0} 条",
  "archive.loadMore": "加载更多",
  "archive.showAll": "显示全部",
  "archive.shownOf": "已显示 {0} / 共 {1} 条",
  "archive.people": "个人",
  "archive.groups": "群聊",
  "archive.them": "对方",
  "archive.groupMemberNum": "群成员 {0} 人",
  "archive.groupMembersShort": "{0}人",
  "archive.groupClass": "分类 {0}",
  "archive.groupTags": "标签 {0}",
  "archive.groupMemo": "简介 {0}",
  "archive.monthCountTotal": "归档记录条数",
  "archive.statChats": "会话 {0}",
  "archive.statGroups": "群聊 {0}",
  "archive.statMessages": "记录 {0} 条",
  "archive.exportShort": "导出",
  "archive.deleteShort": "删除本月",
  "archive.member": "群成员",
  "archive.deleteMonthLabel": "删除 {0} 在 {1} 的归档",
  "archive.deleteMonthHint": "仅删除该会话当前月份的归档记录，其余月份保留",
  "archive.deleteMonthConfirm": "确定删除「{0}」在 {1} 的全部归档记录？此操作不可恢复，其余月份与该会话其他数据不受影响。",
  "archive.deleteMonthRequired": "未选择具体月份，已取消删除。请在左侧展开会话并选中要删除的月份。",
  "archive.searchPlaceholder": "搜索消息内容或发送者",
  "archive.memberFilter": "按群成员过滤",
  "archive.memberAll": "全部成员",
  "archive.dayFilter": "按日期过滤",
  "archive.clearFilters": "清除筛选",
  "archive.dateAll": "全部日期",
  "archive.dateClear": "清除",
  "archive.dateHint": "选择结束日期",
  "archive.dateMarkHint": "圆点 = 当天有消息",
  "archive.exportCsv": "导出 CSV",
  "archive.exportCsvHint": "按当前筛选条件导出本月全部记录（CSV）",
  "archive.colTime": "时间",
  "archive.colType": "类型",
  "archive.colSender": "发送者",
  "archive.colContent": "内容",
  "archive.colNote": "备注",
  "archive.kindInbound": "收到的消息",
  "archive.kindReply": "机器人回复",
  "archive.kindProactive": "主动消息",
  "archive.filterNoMatch": "没有符合筛选条件的记录",
  "archive.image": "图片",
  "archive.video": "视频",
  "archive.file": "文件",
  "archive.mediaLoading": "正在载入媒体…",
  "archive.mediaFailed": "媒体已失效或未能保存",
  "archive.sticker": "表情包",
  "archive.recalled": "已撤回",
  "archive.recalledNoContent": "消息已撤回，原文未保留",
  "archive.mediaSkippedItem": "「{0}」未保存：{1}",
  "group.title": "按群配置",
  "group.hint": "给单个群覆盖默认行为。",
  "group.configuredCount": "已配置 {0} 个群",
  "group.empty": "还没有按群覆盖配置，所有群都使用上方机器人默认配置。",
  "group.overrideHint": "未设置的字段跟随机器人默认。",
  "group.add": "添加群覆盖",
  "group.edit": "编辑群覆盖",
  "group.group": "群",
  "group.noOverrides": "无覆盖字段",
  "group.required": "请填写群 openid",
  "group.dialogHint": "留空/选择「跟随默认」的字段继续使用机器人级配置，仅此群生效",
  "group.secIdentity": "群标识",
  "group.secSession": "会话方式",
  "group.chatModeHint": "仅此群的回复方式：直连后台不建 dsh 会话、不可用工具/审批，但后台执行；留空跟随机器人默认。",
  "group.directHistoryMax": "直连历史轮数",
  "group.directHistoryMaxHint": "仅直连模式生效：每个聊天保留的最近历史轮数，0=不带历史；留空跟随默认（20）。",
  "group.secTrigger": "触发与阈值",
  "group.secPacing": "回复节奏",
  "group.secContent": "内容与过滤",
  "group.openid": "群 openid",
  "group.fullReply": "群全量回复",
  "group.fullReplyHint": "该群非 @ 消息是否参与价值评分并回复。",
  "group.followDefault": "跟随默认",
  "group.valueThreshold": "价值阈值",
  "group.valueThresholdHint": "仅群全量回复开启时有效：由 AI 给消息打 0-10 分，达到阈值才回复；0 = 完全不设限（每条都回，且忽略两个间隔）。",
  "group.atContext": "@ 上下文条数",
  "group.atContextHint": "@ 机器人时附带的本群最近消息条数。",
  "group.groupCooldown": "同群冷却",
  "group.groupCooldownHint": "该群两次全量回复的最小间隔（@ 回复不受限）。",
  "group.senderCooldown": "同人冷却",
  "group.senderCooldownHint": "同一人在该群两次被回复的最小间隔。",
  "group.chunkLength": "分片长度",
  "group.chunkLengthHint": "单条回复的最大字符数，超过会拆成多条发送。",
  "group.maxReplies": "每条消息回复上限",
  "group.maxRepliesHint": "该群每条用户消息最多被动回复几条。默认上限 5 次，机器人为该群群主/管理员时 50 次；该群机器人不是管理员时按 5 次生效。",
  "group.markdownHint": "该群回复是否用 QQ Markdown 发送（开启则全部用，关闭则全部纯文本）。",
  "group.bannedWordsHint": "仅该群生效的敏感词（逗号分隔），命中即撤回并跳过回复；与机器人级敏感词叠加。",
  "group.bannedWordsPlaceholder": "词1, 词2（留空跟随默认）",
  "group.saveHint": "保存后立即生效，无需重启",
  "group.overrideRequired": "请至少设置一个覆盖字段：全部「跟随默认」等同于不添加该群覆盖。",
  "group.openidHintPicker": "要单独配置的群 openid（o 开头的长串）。点击输入框可从消息归档下拉选择，候选显示群名称；也可直接粘贴。",
  "group.removeConfirm": "确定删除群 {0} 的覆盖配置？删除后该群恢复使用机器人默认配置。",
  "group.summaryFullReply": "全量回复 {0}",
  "group.summaryThreshold": "阈值 {0}",
  "group.summaryContext": "上下文 {0} 条",
  "group.summaryGroupCooldown": "群冷却 {0}",
  "group.summarySenderCooldown": "同人冷却 {0}",
  "group.summaryChunk": "分片 {0}",
  "group.summaryMaxReplies": "回复上限 {0}",
  "group.summaryMarkdown": "Markdown {0}",
  "group.summaryMemory": "记忆 {0}",
  "group.summaryBannedWords": "敏感词 {0} 个",
  "group.summaryAutoReplies": "关键词 {0} 条",
  "group.summaryDirectHistory": "直连历史 {0} 轮"
});
var en4 = Object.freeze({
  "ov.chartTitle": "Incoming messages",
  "ov.range24h": "24h",
  "ov.range7d": "7d",
  "ov.range30d": "30d",
  "ov.rangeTotal": "Last {0} · total {1}",
  "ov.empty": "No messages in this range",
  "ov.today": "Received today",
  "ov.totalSub": "{0} total",
  "ov.sessionsActive": "Active sessions",
  "ov.sessionsSub": "{0} created",
  "ov.buffered": "Buffered",
  "ov.bufferGroups": "{0} group(s)",
  "ov.archiveTotal": "Archived messages",
  "ov.archiveSub": "from {0} chat(s)",
  "ov.scheduleTotal": "Scheduled tasks",
  "ov.scheduleSub": "{0} active",
  "ov.rankTitle": "Most active chats",
  "ov.rankDesc": "Ranked by archived message count",
  "ov.rankMsgs": "{0} msgs",
  "ov.rankBreakdown": "In {0} · Out {1} · Auto {2} · Last {3}",
  "ov.unknownChat": "Unnamed chat",
  "ov.scopeGroup": "Group",
  "ov.scopeDm": "DM",
  "ov.tokenTitle": "Token usage",
  "ov.tokenToday": "Used today",
  "ov.tokenTotal": "Total",
  "ov.tokenInput": "Input",
  "ov.tokenOutput": "Output",
  "ov.tokenCache": "incl. {0} cache read",
  "ov.tokenCacheRead": "Cache read",
  "ov.tokenCacheWrite": "Cache write",
  "ov.tokenReasoning": "Reasoning",
  "ov.tokenCalls": "Model calls",
  "ov.tokenUnreported": "The current model does not report usage",
  "ov.tokenNotReady": "Usage stats are not ready yet — restart dsh web and try again",
  "ov.tokenEmpty": "No usage recorded in this range",
  "ov.tokenPeriodDay": "Today",
  "ov.tokenPeriodMonth": "This month",
  "ov.tokenPeriodAll": "All time",
  "ov.tokenByType": "By type",
  "ov.tokenByScope": "By chat type",
  "ov.tokenSysLabel": "System",
  "ov.tokenSysSchedule": "Scheduled tasks",
  "ov.tokenSysLegacy": "Historical data",
  "ov.tokenDesc": "Token counts as reported by the model; group, direct, direct-connect chats and scheduled tasks included.",
  "mem.nav": "Memory",
  "mem.title": "Memory manager",
  "mem.hint": "See the long-term facts your bot remembers. Add, edit, delete individual entries or clear a whole chat. Groups you have joined appear here even without memories.",
  "mem.searchPlaceholder": "Search chats",
  "mem.empty": "No memories yet",
  "mem.pickChat": "Pick a chat on the left to see its memories",
  "mem.entryCount": "{0} entries",
  "mem.clearBtn": "Clear all",
  "mem.clearConfirm": 'Clear all memories for "{0}" ({1} entries)? This cannot be undone.',
  "mem.cleared": "Cleared {0} memories",
  "mem.removeBtn": "Delete this entry",
  "mem.removed": "Entry deleted",
  "mem.noEntries": "This chat has no memory entries yet",
  "mem.groupSection": "Group chats ({0})",
  "mem.dmSection": "Direct chats ({0})",
  "mem.addBtn": "Add memory",
  "mem.editBtn": "Edit this entry",
  "mem.editPlaceholder": "Enter what to remember…",
  "mem.editHint": "Up to 200 chars per entry; longer text is truncated",
  "mem.emptyText": "Memory text cannot be empty",
  "mem.added": "Memory added",
  "mem.updated": "Entry updated",
  "mem.setNameBtn": "Rename this chat",
  "mem.namePlaceholder": "Enter a display name (clear to reset)",
  "mem.nameSaved": "Chat display name saved",
  "ov.avg": "Avg",
  "ov.peak": "Peak",
  "ov.peakAt": "{0} · {1}",
  "ov.vsYesterday": "vs yesterday",
  "ov.msgsUnit": "msgs",
  "ov.up": "+{0}",
  "ov.down": "−{0}",
  "ov.flat": "flat",
  "ov.runtime": "Runtime",
  "ov.status": "Status",
  "ov.enabled": "Enabled",
  "ov.disabled": "Disabled",
  "ov.botRole": "Role",
  "ov.primaryBot": "Primary",
  "ov.secondaryBot": "Secondary",
  "ov.appId": "App ID",
  "ov.lastError": "Last error",
  "ov.none": "None",
  "ov.config": "Configuration",
  "ov.bannedCount": "{0} banned word(s)",
  "ov.overrideCount": "{0} group override(s)",
  "ov.composeTitle": "Message breakdown",
  "ov.composeDesc": "Message traffic and archive disk usage",
  "ov.composeByKind": "By message type",
  "ov.composeByScope": "By source",
  "ov.composeByStorage": "Disk usage",
  "ov.storageMessages": "Messages",
  "ov.storageImages": "Images",
  "ov.storageVideos": "Videos",
  "ov.storageFiles": "Files",
  "ov.kindInbound": "Inbound",
  "ov.kindReply": "Bot replies",
  "ov.kindProactive": "Proactive",
  "ov.scopeGroupMsgs": "Group messages",
  "ov.scopeDmMsgs": "DM messages",
  "ov.archiveBytes": "Archive size",
  "ov.archiveFiles": "Archive files",
  "archive.tab": "Archive",
  "archive.subtitle2": "Browse chats by conversation and month. Deleting affects only the selected month.",
  "archive.loading": "Loading archive…",
  "archive.loadingChats": "Loading conversations…",
  "archive.chatsList": "Archived conversations",
  "archive.noChats": "No archived conversations",
  "archive.pickMonth": 'Pick a "conversation → month" on the left to view archived messages',
  "archive.chatEmpty": "No records in this conversation",
  "archive.noMonths": "No monthly archive",
  "archive.showMoreMonths": "Show more ({0} months)",
  "archive.hideMonths": "Collapse months",
  "archive.unknownMonth": "Unknown month",
  "archive.monthCount": "{0} this month",
  "archive.loadMore": "Load more",
  "archive.showAll": "Show all",
  "archive.shownOf": "Showing {0} / {1} records",
  "archive.people": "Direct",
  "archive.groups": "Groups",
  "archive.them": "Them",
  "archive.groupMemberNum": "{0} group members",
  "archive.groupMembersShort": "{0} members",
  "archive.groupClass": "Category {0}",
  "archive.groupTags": "Tags {0}",
  "archive.groupMemo": "About {0}",
  "archive.monthCountTotal": "Archived message count",
  "archive.statChats": "{0} chats",
  "archive.statGroups": "{0} groups",
  "archive.statMessages": "{0} records",
  "archive.exportShort": "Export",
  "archive.deleteShort": "Delete month",
  "archive.member": "Member",
  "archive.deleteMonthLabel": "Delete {0}'s archive for {1}",
  "archive.deleteMonthHint": "Delete only this conversation's archive for the current month; other months are kept",
  "archive.deleteMonthConfirm": 'Delete all archived messages of "{0}" for {1}? This cannot be undone; other months and other conversations are unaffected.',
  "archive.deleteMonthRequired": "No month selected, so nothing was deleted. Expand the conversation on the left and pick the month to delete.",
  "archive.searchPlaceholder": "Search content or sender",
  "archive.memberFilter": "Filter by member",
  "archive.memberAll": "All members",
  "archive.dayFilter": "Filter by date",
  "archive.clearFilters": "Clear filters",
  "archive.dateAll": "All dates",
  "archive.dateClear": "Clear",
  "archive.dateHint": "Pick the end date",
  "archive.dateMarkHint": "Dots mark days with messages",
  "archive.exportCsv": "Export CSV",
  "archive.exportCsvHint": "Export all records of this month with current filters (CSV)",
  "archive.colTime": "Time",
  "archive.colType": "Type",
  "archive.colSender": "Sender",
  "archive.colContent": "Content",
  "archive.colNote": "Note",
  "archive.kindInbound": "Incoming message",
  "archive.kindReply": "Bot reply",
  "archive.kindProactive": "Proactive message",
  "archive.filterNoMatch": "No records match the filters",
  "archive.image": "Image",
  "archive.video": "Video",
  "archive.file": "File",
  "archive.mediaLoading": "Loading media…",
  "archive.mediaFailed": "Media expired or could not be saved",
  "archive.sticker": "Sticker",
  "archive.recalled": "Recalled",
  "archive.recalledNoContent": "Message recalled, original content unavailable",
  "archive.mediaSkippedItem": '"{0}" not saved: {1}',
  "group.title": "Per-group config",
  "group.hint": "Override defaults for one group.",
  "group.configuredCount": "{0} group(s) configured",
  "group.empty": "No per-group overrides yet; every group uses the bot defaults above.",
  "group.overrideHint": "Unset fields follow the bot default.",
  "group.add": "Add group override",
  "group.edit": "Edit group override",
  "group.group": "Group",
  "group.noOverrides": "No overridden fields",
  "group.required": "Please enter the group openid",
  "group.dialogHint": 'Fields left empty or set to "Follow default" keep using the bot-level config; changes apply to this group only.',
  "group.secIdentity": "Group",
  "group.secSession": "Reply engine",
  "group.chatModeHint": "Reply engine for this group only: direct runs in the background with no dsh session and no tools/approvals; empty follows the bot default.",
  "group.directHistoryMax": "Direct history turns",
  "group.directHistoryMaxHint": "Direct mode only: recent turns kept per chat; 0 = no history. Empty follows default (20).",
  "group.secTrigger": "Triggers & threshold",
  "group.secPacing": "Reply pacing",
  "group.secContent": "Content & filters",
  "group.openid": "Group openid",
  "group.fullReply": "Full group reply",
  "group.fullReplyHint": "Whether non-@ messages in this group are value-scored and answered.",
  "group.followDefault": "Follow default",
  "group.valueThreshold": "Value threshold",
  "group.valueThresholdHint": "Only effective when full group reply is on: AI scores each message 0-10; the bot replies at or above the threshold. 0 = no limits at all (every message gets a reply, both intervals ignored).",
  "group.atContext": "@ context messages",
  "group.atContextHint": "How many recent group messages are attached when someone @-mentions the bot.",
  "group.groupCooldown": "Group cooldown",
  "group.groupCooldownHint": "Minimum interval between two full replies in this group (@ replies are not limited).",
  "group.senderCooldown": "Per-sender cooldown",
  "group.senderCooldownHint": "Minimum interval between replies to the same sender in this group.",
  "group.chunkLength": "Chunk length",
  "group.chunkLengthHint": "Max characters per reply; longer replies are split into multiple messages.",
  "group.maxReplies": "Replies per message",
  "group.maxRepliesHint": "Max passive replies per user message in this group. Default cap is 5, or 50 when the bot is the group owner/admin; otherwise 5 applies.",
  "group.markdownHint": "Whether replies in this group are sent as QQ Markdown (on = all Markdown, off = all plain text).",
  "group.bannedWordsHint": "Banned words that only apply to this group (comma-separated). A hit recalls the message and skips the reply; combined with bot-level banned words.",
  "group.bannedWordsPlaceholder": "word1, word2 (leave empty to follow default)",
  "group.saveHint": "Takes effect immediately after saving — no restart needed",
  "group.overrideRequired": 'Set at least one override field: leaving everything at "Follow default" is the same as not adding this group override.',
  "group.openidHintPicker": 'The openid of the group to configure (a long id starting with "o"). Click the field to pick from archived chats — candidates show the group name; pasting one in works too.',
  "group.removeConfirm": "Delete the override for group {0}? That group will fall back to the bot's default config.",
  "group.summaryFullReply": "Full reply {0}",
  "group.summaryThreshold": "Threshold {0}",
  "group.summaryContext": "Context {0} msgs",
  "group.summaryGroupCooldown": "Group cooldown {0}",
  "group.summarySenderCooldown": "Sender cooldown {0}",
  "group.summaryChunk": "Chunk {0}",
  "group.summaryMaxReplies": "Max {0} replies",
  "group.summaryMarkdown": "Markdown {0}",
  "group.summaryMemory": "Memory {0}",
  "group.summaryBannedWords": "{0} banned words",
  "group.summaryAutoReplies": "{0} keyword rules",
  "group.summaryDirectHistory": "Direct history {0} turns"
});

// src/client/i18n/dict-platform.ts
var zh5 = Object.freeze({
  "pt.tabTitle": "群聊管理",
  "pt.tabHint": "QQ 群资料 / 成员 / 黑名单 / 入群审批 / 群规审核，以及分享链接、菜单等通用能力。",
  "pt.tabSummary": "群管理 · 审批 · 群规审核",
  "pt.shareTitle": "好友分享链接",
  "pt.shareHint": "生成一条邀请链接，用户打开即可添加机器人为好友；可附带回传参数用于追踪来源。",
  "pt.shareGen": "生成链接",
  "pt.shareDone": "分享链接已生成，点击「复制」发给需要的人",
  "pt.selfTitle": "机器人信息",
  "pt.selfLoad": "查看",
  "pt.selfName": "昵称",
  "pt.selfId": "机器人 ID",
  "pt.selfBot": "是否机器人",
  "pt.selfBotYes": "是",
  "pt.selfBotNo": "否",
  "pt.selfWelcome": "入群欢迎语",
  "pt.menuTitle": "自定义菜单（单聊）",
  "pt.menuHint": "C2C 单聊底部菜单。可按指令清单一键生成，或直接编辑 JSON；保存后整份覆盖平台现有菜单。",
  "pt.menuGen": "按指令清单生成",
  "pt.menuSaved": "菜单已保存（version={0}），单聊界面可能需要重新打开才会刷新",
  "pt.menuLoaded": "已加载 {0} 个菜单项",
  "pt.menuEmpty": "当前没有配置菜单",
  "pt.menuBadJson": "菜单内容不是合法的 JSON 数组",
  "pt.menuPlaceholder": "点击「按指令清单生成」或「刷新」填充菜单 JSON，可手工编辑后保存",
  "pt.panelsTitle": "指令面板",
  "pt.panelsHint": "QQ 客户端里展示的指令面板（每机器人最多 20 个）。可在这里新建、修改、删除面板，并把具体面板关联到指定群。",
  "pt.panelsLoaded": "已加载指令面板",
  "pt.panelsCount": "共 {0} 个面板",
  "pt.panelsItems": "{0} 个元素",
  "pt.panelsEmpty": "该场景还没有指令面板，点「新建面板」开始。",
  "pt.panelNew": "新建面板",
  "pt.panelView": "查看",
  "pt.panelViewing": "查看面板（只读）",
  "pt.panelEditing": "修改面板（面板 ID 已存在，保存后覆盖其元素与备注）",
  "pt.panelCreating": "新建面板（填写元素与备注后保存）",
  "pt.panelRemark": "面板备注（选填，便于识别用途）",
  "pt.panelItems": "面板元素（每个元素是一个按钮，最多 20 个）",
  "pt.panelHelpTitle": "填写示例（点开看）",
  "pt.panelHelpExample": "命令按钮的作用：成员点一下，就把命令填进聊天输入框（不会自动发送），成员确认后再点发送，机器人才会执行。所以它省的是「记命令、打命令」的功夫，不是点一下就运行。\n\n示例：两个按钮\n\n1) 类型选「命令」，名称从下拉选「/help 帮助」，描述填「查看机器人用法」\n   → 成员点它，输入框填入 /help，再点发送，机器人回复帮助\n\n2) 类型选「链接」，名称填「帮助中心」，描述填「点我打开帮助」\n   链接填 https://example.com/help\n   → 成员点它，直接打开这个网页\n\n「仅管理员可见」勾上后普通成员看不到该按钮。",
  "pt.panelItemNo": "按钮 {0}",
  "pt.panelItemDel": "删除按钮",
  "pt.panelItemType": "类型",
  "pt.panelItemTypeCmd": "命令（点按后填入输入框）",
  "pt.panelItemTypeLink": "链接（点按后打开网页）",
  "pt.panelItemName": "显示名称",
  "pt.panelItemCmd": "命令（点按后填入输入框）",
  "pt.panelCmdInvalid": "无效命令（请以 / 开头）",
  "pt.panelCmdPick": "请选择命令",
  "pt.panelCmdNeedSelect": "命令按钮必须选择一个命令",
  "pt.panelAdminYes": "是",
  "pt.panelAdminNo": "否",
  "pt.panelItemNamePh": "如：帮助中心",
  "pt.cmdHelp": "帮助",
  "pt.cmdStatus": "运行状态",
  "pt.cmdNew": "新会话",
  "pt.cmdSession": "会话信息",
  "pt.cmdMemory": "长期记忆",
  "pt.cmdForget": "清空记忆",
  "pt.cmdRecall": "撤回消息",
  "pt.cmdBroadcast": "广播消息",
  "pt.cmdSchedule": "定时消息",
  "pt.cmdStop": "停止任务",
  "pt.cmdSteer": "补充指令",
  "pt.cmdPerm": "权限设置",
  "pt.panelItemDesc": "描述",
  "pt.panelItemDescPh": "如：每日签到",
  "pt.panelItemLink": "链接地址（须 https:// 开头）",
  "pt.panelItemAdmin": "仅管理员可见",
  "pt.panelItemAdd": "添加按钮",
  "pt.panelItemCount": "{0} / {1} 个",
  "pt.panelItemsEmpty": "还没有按钮，点「添加按钮」开始",
  "pt.panelNeedItem": "面板至少要有 1 个按钮",
  "pt.panelItemNeedName": "每个按钮都要填显示名称",
  "pt.panelItemBadLink": "链接按钮的地址必须以 https:// 开头",
  "pt.panelCreated": "面板已创建",
  "pt.panelUpdated": "面板已修改",
  "pt.panelDeleted": "面板已删除",
  "pt.materialTitle": "素材上传（Markdown 内嵌图）",
  "pt.materialHint": "把图片上传到 QQ 素材库，得到 qqbot-media:// 引用后可写进 Markdown 回复里图文混排（单机器人上限 100 张，90 天未被引用会过期）。",
  "pt.materialUpload": "上传",
  "pt.materialDone": "上传成功，引用已复制到剪贴板",
  "pt.materialCopied": "已复制，可粘贴进 Markdown 内容",
  "pt.cardTitle": "图文卡片发送",
  "pt.cardHint": "向群聊/单聊发送图文卡片（标题 1-50 字、描述 1-200 字、链接与封面图须 https）。适合公告、推广等排版场景。",
  "pt.cardScope": "目标类型",
  "pt.cardOpenid": "目标 openid",
  "pt.cardOpenidPlaceholder": "群或用户的 openid（可在归档弹窗查看）",
  "pt.cardTitleLabel": "标题",
  "pt.cardDesc": "描述",
  "pt.cardUrl": "跳转链接",
  "pt.cardPic": "封面图 URL",
  "pt.cardPicHint": "须为公网可直接打开的 https 图片直链（浏览器打开显示图片，非网页），不能有防盗链；素材上传得到的 qqbot-media:// 引用不能用作卡片封面。QQ 服务端会实时拉取转存，偶发失败可重试。",
  "pt.cardSend": "发送卡片",
  "pt.cardSent": "图文卡片已发送",
  "pt.errProactiveDenied": "主动消息无权限：机器人需在 QQ 开放平台申请「主动消息」能力，或改用下方「回复消息」在收到用户消息后 60 分钟内被动回复。",
  "pt.errImageTransfer": "封面图转存失败（40034141）：QQ 服务器拉取这张图片失败。请确认封面图是公网可直接访问、无防盗链的 https 图片直链（不是网页链接、也不是 qqbot-media:// 素材引用），可先重试；持续失败请换一个稳定图床的图片。",
  "pt.errHostRestart": "宿主插件尚未加载这个新接口。请重启 dsh web（关闭后重新运行 dsh web），再刷新设置页后重试。",
  "pt.cardReplyMsg": "回复消息（可选）",
  "pt.cardReplyNone": "不回复 · 主动发送（需主动消息权限）",
  "pt.cardReplyLoad": "刷新可回复消息",
  "pt.cardReplyEmpty": "最近 60 分钟内暂无可回复的消息（需先有人 @ 机器人或发消息）",
  "pt.cardReplyHint": "被动回复：选一条最近消息，60 分钟内有效，无需主动消息权限",
  "pt.cardRepliesLoaded": "已加载 {0} 条可回复消息",
  "pt.replyLeft": "剩 {0} 分",
  "pt.joinTitle": "入群审批",
  "pt.joinHint": "可让 AI 按你写的入群要求自动审核放行，也可手动通过/拒绝（机器人需为该群管理员）。",
  "pt.jaNeedAdmin": "此群机器人还不是管理员，无法使用入群审批。请先在 QQ 群设置里把机器人设为管理员。",
  "pt.jaTitle": "AI 自动审批",
  "pt.jaDesc": "写好入群要求，点「AI 自动审批」，符合要求的新申请会被自动放行；拿不准的保留给你人工处理。",
  "pt.jaSaved": "自动审批配置已保存",
  "pt.jaOn": "● 自动审批已开启",
  "pt.jaOff": "○ 自动审批已关闭",
  "pt.jaEnable": "开启自动审批",
  "pt.jaDisable": "关闭自动审批",
  "pt.jaEnableCheck": "启用 AI 自动审批",
  "pt.jaEnableCheckDesc": "勾选后才会自动放行；取消勾选只关闭执行，所有设置都会保留。",
  "pt.jaSecEnable": "① 是否启用",
  "pt.jaSecReq": "② 入群要求（符合就自动通过）",
  "pt.jaSecReqDesc": "用大白话写下什么样的介绍才算合格，每行一条，例如「说明来自哪个群」「写明真实姓名」。AI 会按这些要求判断，只有明确符合才放行。",
  "pt.jaReqPlaceholder": "每行一条要求，例如：\n介绍里说明加入原因\n不能是广告或营销号",
  "pt.jaAllowEmpty": "介绍为空也交给 AI 判断（默认：空介绍直接保留人工）",
  "pt.jaRun": "AI 自动审批",
  "pt.jaNeedEnable": "请先开启并保存自动审批配置",
  "pt.jaRunDone": "AI 审批完成：通过 {0} 人，保留人工 {1} 人，失败 {2} 人",
  "pt.jaResPass": "自动通过 {0}",
  "pt.jaResKeep": "保留人工 {0}",
  "pt.jaResFail": "失败 {0}",
  "pt.jaLogsLoaded": "审批记录已加载",
  "pt.jaTabAuto": "AI 自动审批",
  "pt.jaTabManual": "手动审批",
  "pt.jaSummaryReq": "{0} 条要求",
  "pt.jaSummaryWhite": "免审批 {0} 人",
  "pt.jaSummaryEmptyOn": "空介绍交 AI",
  "pt.jaSummaryEmptyOff": "空介绍转人工",
  "pt.jaGroupRules": "规则设置",
  "pt.jaGroupRulesDesc": "决定是否开启，以及什么样的入群介绍才算合格",
  "pt.jaSecEnableTip": "开启后才会自动放行；关闭时所有设置保留。",
  "pt.jaSecEmpty": "空介绍如何处理",
  "pt.jaSecEmptyDesc": "默认空介绍直接保留人工，勾选后也交给 AI 判断。",
  "pt.jaSecWhite": "免审批名单",
  "pt.jaSecWhiteDesc": "名单内的成员申请入群时直接通过，无需 AI 判断，也不会被要求填写介绍。填写成员昵称或 openid，每行一个。",
  "pt.jaWhitePlaceholder": "每行一个昵称或 openid，例如：\n张三\nbearer",
  "pt.jaGroupRun": "执行与记录",
  "pt.jaGroupRunDesc": "规则保存后点「AI 自动审批」执行，结果和记录都在这里",
  "pt.jaSecRun": "执行自动审批",
  "pt.jaSecRunDesc": "拉取待审申请，把明确符合要求的新申请自动放行，其余保留人工。",
  "pt.jaManualDesc": "拉取本群待处理申请，逐条手动通过或拒绝（机器人需为群管理员）。",
  "pt.joinEmpty": "暂无待处理申请",
  "pt.joinEmptyDesc": "点右上角「拉取申请」加载本群最近的入群申请。",
  "pt.jaManualTitle": "手动审批待处理申请",
  "pt.jaAct.pass": "已放行",
  "pt.jaAct.keep": "保留人工",
  "pt.jaAct.decline": "已拒绝",
  "pt.jaAct.error": "审批失败",
  "pt.jaViewRecords": "查看审批记录",
  "pt.jaGroupExec": "执行自动审批",
  "pt.jaGroupExecDesc": "规则保存后点「AI 自动审批」执行，结果在这里看，详细记录去「审批记录」Tab",
  "pt.jaGroupAuto": "自动运行",
  "pt.jaGroupAutoDesc": "启用后由系统定期执行，无需手动点击",
  "pt.jaSecAuto": "执行方式",
  "pt.jaSecAutoDesc": "保存配置后，系统每 5 分钟自动检查一次本群入群申请：符合条件的自动通过，其余保留人工；同一批申请不会重复审核。",
  "pt.jaAutoOn": "自动审批运行中：每 5 分钟检查一次，执行结果见「审批记录」Tab",
  "pt.jaAutoOff": "未启用：勾选「启用 AI 自动审批」并保存后即开始自动运行",
  "pt.jaEmptyKeep": "空介绍 → 保留人工（推荐）",
  "pt.jaEmptyKeepDesc": "信息不足时不放行，交给你人工判断，最稳妥。",
  "pt.jaEmptyAi": "空介绍 → 交给 AI 判断",
  "pt.jaEmptyAiDesc": "没有介绍也可能被自动放行，适合只按昵称等其它信息判断的场景。",
  "pt.jaTabRecords": "审批记录",
  "pt.jaStatTotal": "本次记录",
  "pt.jaStatPass": "自动通过",
  "pt.jaStatKeep": "保留人工",
  "pt.jaStatFail": "失败/拒绝",
  "pt.jaRecordsTitle": "自动审批记录",
  "pt.jaRecordsHint": "按时间倒序，只显示最近 30 条，包含 AI 判定理由与申请理由原文。",
  "pt.jaRecordsEmpty": "暂无审批记录",
  "pt.jaRecordsEmptyDesc": "执行一次「AI 自动审批」后，这里会显示每条申请的判定结果与申请理由。",
  "pt.jaRecordReason": "判定理由",
  "pt.jaRecordIntro": "申请理由",
  "pt.jaRecordIntroEmpty": "（申请人未填写介绍）",
  "pt.joinLoaded": "已加载入群申请",
  "pt.joinSelf": "主动申请",
  "pt.joinInvited": "受邀",
  "pt.joinApproveBtn": "通过",
  "pt.joinDeclineBtn": "拒绝",
  "pt.joinApproved": "已通过「{0}」的入群申请",
  "pt.joinDeclined": "已拒绝「{0}」的入群申请",
  "pt.joinDefaultReason": "管理员在设置页手动拒绝",
  "pt.strategiesLoad": "查策略",
  "pt.strategiesLoaded": "已加载自动审批策略",
  "pt.strategiesCount": "共 {0} 个策略",
  "pt.strategyCreate": "为本群创建策略",
  "pt.strategyCreated": "自动审批策略已创建（{0}）",
  "pt.strategyDeleted": "策略已删除",
  "pt.joinNeedGroup": "先在上方填写群 openid，再创建策略",
  "pt.admTitle": "群管理",
  "pt.admHint": "查看群成员并执行禁言 / 解除禁言 / 移除。需要机器人管理员身份、平台接口白名单权限，且群主开启对应权限开关。",
  "pt.roleOwner": "群主",
  "pt.roleAdmin": "管理员",
  "pt.muteDuration": "禁言时长",
  "pt.muteMinutes": "{0} 分钟",
  "pt.muteHours": "{0} 小时",
  "pt.muteDays": "{0} 天",
  "pt.muteBtn": "禁言",
  "pt.unmuteBtn": "解除禁言",
  "pt.removeBtn": "移除成员",
  "pt.muteDone": "已禁言 {0} 名成员",
  "pt.unmuteDone": "已解除 {0} 名成员的禁言",
  "pt.removeDone": "已移除 {0} 名成员",
  "pt.selectedCount": "已选 {0} 名成员",
  "pt.groupPlaceholder": "搜索或选择群（已配置 + 归档群）",
  "pt.comboEmpty": "无匹配项，可直接手动输入 openid",
  "pt.groupPickerTitle": "当前群",
  "pt.groupPickerHint": "从已配置群和消息归档里出现过的群中选择，或手动输入群 openid。选中后会检测机器人在该群的管理员权限。",
  "pt.groupNoSelect": "请先选择一个群",
  "pt.groupSourceConfig": "已配置",
  "pt.groupSourceArchive": "归档",
  "pt.groupArchiveHint": "最近发言 {0} · {1} 条记录",
  "pt.permChecking": "正在检测群权限…",
  "pt.permAdmin": "机器人是该群管理员，管理功能可用",
  "pt.permOwner": "机器人是该群群主，管理功能可用",
  "pt.permMember": "机器人只是该群普通成员，禁言 / 移除成员 / 入群审批 / 群黑名单等操作需要管理员权限，请在 QQ 群设置里把机器人设为管理员。",
  "pt.permUnknown": "无法获取群内状态：{0}",
  "pt.permNeedAdmin": "此操作需要机器人管理员权限",
  "pt.permDeniedTip": "当前群无管理员权限，相关按钮已禁用",
  "pt.permRefresh": "重新检测权限",
  "pt.infoTitle": "群资料",
  "pt.infoHint": "群名称、简介、分类、标签与成员数。群名为平台实时数据，归档里只记录 openid。",
  "pt.infoName": "群名称",
  "pt.infoMemo": "群简介",
  "pt.infoClass": "群分类",
  "pt.infoTags": "群标签",
  "pt.infoMembers": "成员数",
  "pt.infoUnion": "跨应用群标识",
  "pt.infoEmpty": "暂无",
  "pt.membersTitle": "群成员管理",
  "pt.membersSearch": "搜索成员昵称或 openid",
  "pt.membersTotal": "共 {0} 名成员",
  "pt.membersNoMore": "已加载全部成员",
  "pt.memberDetail": "成员详情",
  "pt.memberDetailLoaded": "成员资料：{0}",
  "pt.selectAll": "全选本页",
  "pt.clearSelect": "取消选择",
  "pt.needSelectMember": "请先在成员列表里勾选要操作的成员",
  "pt.blackTitle": "群黑名单",
  "pt.blackHint": "查询 / 添加 / 移出群黑名单。仅对不在群内的成员可加入黑名单（先在成员管理里移除）。",
  "pt.blackLoaded": "已加载 {0} 名黑名单成员",
  "pt.blackAdd": "加入黑名单",
  "pt.blackDel": "移出黑名单",
  "pt.blackAdded": "已加入黑名单（失败 {0} 人）",
  "pt.blackRemoved": "已移出黑名单（失败 {0} 人）",
  "pt.blackEmpty": "黑名单为空",
  "pt.blackPick": "选择要拉黑的成员 openid（可手输）",
  "pt.blackBannedAt": "拉黑时间",
  "pt.stStrategy": "策略",
  "pt.stEnable": "启用",
  "pt.stDisable": "停用",
  "pt.stExec": "执行扫描",
  "pt.stExecDone": "已触发全量扫描，约 10 分钟完成",
  "pt.stWhitelist": "白名单号码",
  "pt.stWhitelistAdd": "加白",
  "pt.stWhitelistDel": "删白",
  "pt.stWhitelistDone": "白名单操作完成，当前约 {0} 个号码",
  "pt.stWhitelistPlaceholder": "QQ 号码，多个用逗号/空格分隔",
  "pt.stGroupAdd": "加入当前群",
  "pt.stGroupDel": "移出当前群",
  "pt.stGroupDone": "关联群已更新",
  "pt.stRemark": "备注",
  "pt.stExpire": "过期时间",
  "pt.stSave": "保存修改",
  "pt.stSaved": "策略已更新",
  "pt.stSelectFirst": "请先加载策略列表并展开要编辑的策略",
  "pt.stGuideTitle": "自动审批策略（新人加群自动通过）",
  "pt.stGuideDesc": "开启后，新成员申请加群时机器人会按策略自动通过，不用你手动一个个点「通过」。按下面 1→5 的顺序设置即可，每一步都有说明。",
  "pt.stRefresh": "刷新列表",
  "pt.stCreate": "新建策略",
  "pt.stLoadFirst": "点上方「查看策略」加载你已创建的自动审批策略",
  "pt.stEmpty": "还没有策略。点「新建策略」创建一条，创建后默认对当前群生效",
  "pt.stCardTitle": "策略 {0}",
  "pt.stCardGroups": "生效群 {0} 个",
  "pt.stRunning": "运行中",
  "pt.stPaused": "已停用",
  "pt.stExpand": "展开设置",
  "pt.stSecSwitch": "是否开启自动通过",
  "pt.stSecSwitchDesc": "开启＝新成员加群申请自动通过；停用＝暂停自动通过，但设置都会保留，随时可再开启。",
  "pt.stSecGroups": "对哪些群生效",
  "pt.stSecGroupsDesc": "策略只对加入的群生效。{0}若还没加入，点「加入当前群」。",
  "pt.stIncluded": "当前群已加入 ✔",
  "pt.stNotIncluded": "当前群未加入",
  "pt.stSecWhite": "免审批名单（可选）",
  "pt.stSecWhiteDesc": "名单里的 QQ 号申请加群时直接通过，不受其他条件限制。适合给自己人或常用账号放行。",
  "pt.stSecScan": "立即处理已积压的申请",
  "pt.stSecScanDesc": "如果开启前有没处理的入群申请，点这里让机器人马上补处理一次（约 10 分钟）。日常新申请会自动处理，不用重复点。",
  "pt.stSecMore": "改名与删除",
  "pt.stDelete": "删除策略",
  "pt.stId": "策略编号",
  "pt.catGroup": "群聊管理",
  "pt.catGroupHint": "先选择群，下面所有功能都针对这个群",
  "pt.catGeneral": "通用能力",
  "pt.catGeneralHint": "不针对某个群，作用于机器人本身",
  "pt.stepPick": "第 1 步 · 选择群",
  "pt.groupEmpty": "请先在上方选择群，选群后即可使用下面的群管理功能",
  "pt.modGroupListTitle": "选择群",
  "pt.modGroupSearch": "搜索群名称或 openid",
  "pt.modGroupEmpty": "暂无可选群",
  "pt.modNoGroup": "请从左侧选择一个群",
  "pt.tabStrategy": "审批策略",
  "pt.navModeration": "群规审核",
  "pt.modGuideTitle": "AI 群规审核（自动禁言违规成员）",
  "pt.modGuideDesc": "机器人按你设的群规自动审核群消息，命中违规就按严重程度禁言不同时长。只有机器人是管理员的群才能启用（下方会自动检测）。拿不准的消息不会误判，可放心使用。",
  "pt.modNeedAdmin": "此群机器人还不是管理员，无法启用群规审核。请先在 QQ 群设置里把机器人设为管理员。",
  "pt.modSaved": "审核配置已保存",
  "pt.modOn": "● 审核已开启",
  "pt.modOff": "○ 审核已关闭",
  "pt.modEnable": "开启审核",
  "pt.modDisable": "关闭审核",
  "pt.modEnableCheck": "启用自动审核",
  "pt.modHeroTitle": "AI 群规审核",
  "pt.modHeroDesc": "机器人按群规自动审核消息，命中违规就禁言。开启后按下方规则执行。",
  "pt.modEnableRowDesc": "开启后机器人开始审核群消息，关闭即停止，所有设置都保留。",
  "pt.modHeroCats": "{0} 类违规",
  "pt.modHeroMute": "禁言 {0}–{1} 分",
  "pt.modHeroEsc": "叠加惩罚",
  "pt.modSecEnable": "是否开启自动审核",
  "pt.modSecEnableDesc": "开启后才会审核群消息；关闭即停止，所有设置都保留。",
  "pt.modSecCats": "要检查哪些违规类型",
  "pt.modSecCatsDesc": "勾选需要重点防范的类型，AI 只按勾选的类型和下面的群规判断，不会自己加戏。",
  "pt.modCat.illegal": "违法违规（诈骗/毒品/暴恐等）",
  "pt.modCat.porn_gamble": "色情赌博",
  "pt.modCat.abuse": "辱骂 / 人身攻击",
  "pt.modCat.ad_spam": "广告 / 垃圾引流",
  "pt.modCat.flood": "刷屏 / 骚扰",
  "pt.modCat.custom": "本群自定义群规",
  "pt.modCat.none": "未违规",
  "pt.modSecRules": "本群自定义规则（可选）",
  "pt.modSecRulesDesc": "用大白话写下这个群禁止什么、允许什么，每行一条。AI 会优先遵守你写的规则，例如「禁止发二维码」「可以讨论股票但不荐股」。只写一串数字或词（如「1」「+1」）也能识别为禁令，写完可用下方「规则自测」验证效果。",
  "pt.modRulesPlaceholder": "每行一条规则，例如：\n禁止发布二维码和 external 链接\n禁止辱骂新成员",
  "pt.modTestTitle": "规则自测（不真的禁言）",
  "pt.modTestPlaceholder": "输入一条测试消息，例如：1",
  "pt.modTestBtn": "测试",
  "pt.modTestEmpty": "请先输入测试内容",
  "pt.modTestNoReason": "模型未给出理由",
  "pt.modTestCat": "归类：{0}",
  "pt.modTestRule": "命中规则：{0}",
  "pt.modTestNoRule": "未命中具体规则",
  "pt.modTestDuration": "按此配置首犯将禁言 {0}（模拟，未执行）",
  "pt.modSecDuration": "违规了禁言多久",
  "pt.modDurLabel": "禁言时长（分钟）",
  "pt.modRangeFrom": "最短",
  "pt.modRangeTo": "最长",
  "pt.modLevel.light": "轻微",
  "pt.modLevel.medium": "中等",
  "pt.modLevel.severe": "严重",
  "pt.modLevel.none": "未违规",
  "pt.modSecEscalate": "违规叠加惩罚（连续违规逐次加重）",
  "pt.modSecEscalateDesc": "同一成员连续违规可以逐次加重，算法和时长都由你定。关掉后每次只按上面填的基础时长处理，不会因次数增加而变重。",
  "pt.modEscOn": "开启叠加",
  "pt.modEscOff": "关闭叠加",
  "pt.modEscEnableCheck": "启用叠加惩罚",
  "pt.modEscOptions": "叠加惩罚设置",
  "pt.modEscOffHint": "已关闭叠加惩罚：每次违规都只按对应等级的基础时长禁言，重复违规不会加重。",
  "pt.modEscMode": "叠加方式",
  "pt.modEscMode.linear": "线性递增：基础 ×（1 + 系数 ×（第N次−1））",
  "pt.modEscMode.geometric": "倍数递增：基础 × 系数 的（第N次−1）次方",
  "pt.modEscMode.custom": "自定义阶梯：按违规次数直接填每次分钟数",
  "pt.modEscFactor": "递增系数",
  "pt.modEscCap": "叠加上限（分钟）",
  "pt.modEscWindow": "清零窗口（天）",
  "pt.modEscSteps": "阶梯时长（分钟，第N次对应第N个数）",
  "pt.modEscStepsPlaceholder": "10, 60, 1440, 43200",
  "pt.modEscStepsHint": "填写前几次违规各自的分钟数，用逗号或换行分隔；次数超出最后一项就一直按最后一项处理。留空则按线性递增计算。",
  "pt.modEscPreview": "以范围中值 {0} 为例，效果预览：",
  "pt.modEscPrevItem": "第 {0} 次 {1}",
  "pt.modSecWhite": "免审名单（可选）",
  "pt.modSecWhiteDesc": "这些成员发的消息不审核、不处罚，每行一个 openid。适合信任的管理员或机器人自己。",
  "pt.modWhitePlaceholder": "每行一个成员 openid（可在群成员里查看）",
  "pt.modTabConfig": "审核配置",
  "pt.modTabLogs": "处罚记录",
  "pt.modTabMuted": "禁言成员",
  "pt.mutedTitle": "群内禁言成员",
  "pt.mutedHint": "查看本群正在禁言的成员，勾选后可批量续费、减轻或解除禁言（机器人需为管理员）。",
  "pt.mutedEmpty": "当前没有被禁言的成员",
  "pt.mutedEmptyDesc": "本群现在没有正在禁言的成员，列表中显示的是尚未到期的禁言。",
  "pt.muteAdjustDuration": "调整时长",
  "pt.mutedRenew": "续费禁言",
  "pt.mutedReduce": "减轻禁言",
  "pt.mutedRenewed": "已为 {0} 名成员续费禁言",
  "pt.mutedReduced": "已为 {0} 名成员减轻禁言",
  "pt.mutedUntil": "到期",
  "pt.muteTotalCount": "禁言中 {0} 人",
  "pt.muteRemain": "剩余 {0}",
  "pt.muteExpired": "已到期",
  "pt.modCfgTitle": "配置自动审核规则",
  "pt.modCfgDesc": "按下面 6 步设定好后保存，机器人就会自动执行。",
  "pt.modGroupDetect": "开关与检测范围",
  "pt.modGroupDetectDesc": "决定是否开启，以及检查哪些违规内容",
  "pt.modGroupPunish": "处罚规则与例外",
  "pt.modGroupPunishDesc": "违规后禁言多久，以及谁可以免检",
  "pt.modSummaryCats": "检测 {0} 类违规",
  "pt.modSummaryDur": "禁言 {0} 分",
  "pt.modLogsScope": "仅显示最近 30 条",
  "pt.modScrollPrev": "上一张",
  "pt.modScrollNext": "下一张",
  "pt.modStatTotal": "总记录",
  "pt.modStatMuted": "已禁言",
  "pt.modStatEsc": "累进加重",
  "pt.modStatFailed": "未执行",
  "pt.modReasonLabel": "判定理由",
  "pt.modDuration": "禁言 {0}",
  "pt.modSilent": "已静默记录",
  "pt.modLatest": "最新",
  "pt.modSourceBehavior": "刷屏检测",
  "pt.modSourceLlm": "AI 判定",
  "pt.modSourceLocal": "本地规则",
  "pt.modRecalled": "已撤回消息",
  "pt.modDurMin": "{0} 分钟",
  "pt.modDurHour": "{0} 小时",
  "pt.modDurDay": "{0} 天",
  "pt.modStrikeShort": "第 {0} 次违规",
  "pt.modFailed": "未执行",
  "pt.modLogsHint": "本群最近的处罚记录，按时间从新到旧。",
  "pt.modLogsEmpty": "还没有处罚记录",
  "pt.modLogsEmptyDesc": "成员违规被禁言后会显示在这里。",
  "pt.modLogsTitle": "处罚记录",
  "pt.modLogsLoaded": "处罚记录已加载",
  "pt.modErrAdminTarget": "命中了违规规则，但 QQ 不允许禁言群主 / 管理员 / 机器人本身（错误码 40103004）。",
  "pt.modNoticeFailed": "群内 @ 通知发送失败（不影响禁言）",
  "pt.modStrike": "第 {0} 次违规 · 基础 {1} 分钟 → 本次 {2} 分钟（累进加重）",
  "pt.navInfo": "群资料",
  "pt.navMembers": "群成员",
  "pt.navBlack": "黑名单",
  "pt.navJoin": "入群审批",
  "pt.navShare": "分享链接",
  "pt.navMenu": "菜单",
  "pt.navPanels": "面板",
  "pt.scopeC2c": "单聊",
  "pt.scopeGroup": "群聊",
  "pt.navMaterial": "素材",
  "pt.navCard": "图文卡片",
  "gv.title": "频道管理",
  "gv.hint": "QQ 频道 / 子频道 / 成员 / 消息 / 内容管理与 AI 接管；部分接口需管理员或私域权限。",
  "gv.summary": "频道 · 内容 · AI 接管",
  "gv.tab.guilds": "频道列表",
  "gv.tab.info": "频道详情",
  "gv.tab.channels": "子频道",
  "gv.tab.members": "频道成员",
  "gv.tab.roles": "身份组",
  "gv.tab.message": "发消息",
  "gv.tab.events": "事件说明",
  "gv.needGuild": "请先到「频道列表」加载并选择一个频道",
  "gv.needChannel": "请先选择一个子频道",
  "gv.noPermission": "接口无权限：请确认机器人已加入频道、具备管理员权限，且已开通对应接口（部分能力仅私域机器人）。",
  "gv.selected": "当前频道",
  "gv.guildsDesc": "机器人已加入的频道。点选一张卡片，其它 Tab 就操作这个频道。",
  "gv.guildsTotal": "共 {0} 个频道",
  "gv.guildsEmpty": "还没有加入任何频道。请先在 QQ 开放平台把机器人添加到频道。",
  "gv.setupTitle": "先让机器人加入频道",
  "gv.setupStep1": "① 打开 QQ 开发者中心 → 你的机器人 → 把「允许机器人被添加到任意频道使用（提供公开服务）」开关打开。",
  "gv.setupStep2": "② 开启后，让频道主 / 管理员用手机 QQ 扫机器人的二维码，把机器人加入频道。",
  "gv.setupFoot": "加入频道后回到这里点「刷新」，就能看到并管理频道能力了。",
  "gv.setupLink": "打开 QQ 开发者中心",
  "gv.guildMembers": "{0} 人",
  "gv.guildOwner": "创建者",
  "gv.infoDesc": "频道实时资料（GET /guilds/{guild_id}）。",
  "gv.infoName": "频道名称",
  "gv.infoId": "频道 ID",
  "gv.infoOwner": "创建者 ID",
  "gv.infoMember": "成员数",
  "gv.infoMax": "成员上限",
  "gv.infoIntro": "简介",
  "gv.infoJoined": "加入时间",
  "gv.infoEmpty": "暂无数据",
  "gv.chDesc": "创建 / 修改 / 删除子频道（需要管理员权限，部分接口仅私域机器人）。",
  "gv.chList": "子频道列表",
  "gv.chType": "类型",
  "gv.chType.0": "文字",
  "gv.chType.2": "语音",
  "gv.chType.4": "分组",
  "gv.chType.10005": "直播",
  "gv.chType.10006": "应用",
  "gv.chType.10007": "论坛",
  "gv.chCreate": "新建子频道",
  "gv.chEdit": "修改子频道",
  "gv.chDel": "删除子频道",
  "gv.chName": "名称",
  "gv.chSubType": "子类型（文字频道：0 闲聊 / 1 公告 / 2 攻略 / 3 开黑）",
  "gv.chPosition": "排序值（分组须 ≥2）",
  "gv.chParent": "所属分组 ID",
  "gv.chParentHint": "0 = 顶层，不属于任何分组",
  "gv.chSpeak": "发言权限（0 无效 / 1 所有人 / 2 管理员与指定成员）",
  "gv.chPrivate": "私密类型（0 公开 / 1 管理员可见 / 2 管理员与指定成员）",
  "gv.chCreated": "子频道已创建",
  "gv.chUpdated": "子频道已修改",
  "gv.chDeleted": "子频道已删除",
  "gv.memDesc": "频道成员列表与详情（仅私域机器人；开通后需把机器人移出频道再重新加入才会生效）。",
  "gv.memList": "成员列表",
  "gv.memSearch": "搜索昵称 / ID",
  "gv.memDetail": "查看成员详情",
  "gv.memMore": "加载更多",
  "gv.memTotal": "已加载 {0} 人",
  "gv.memRoles": "身份组",
  "gv.memJoined": "加入时间",
  "gv.memNick": "频道昵称",
  "gv.memBot": "机器人",
  "gv.memEmpty": "暂无成员数据（公域机器人不支持此接口）",
  "gv.roleDesc": "创建 / 修改 / 删除身份组，并给成员增删身份组（需管理员；身份组 5「子频道管理员」需指定子频道）。",
  "gv.roleList": "身份组列表",
  "gv.roleName": "名称",
  "gv.roleColor": "颜色（十进制 ARGB，如 4294927682）",
  "gv.roleHoist": "在成员列表中单独展示",
  "gv.roleCount": "{0} 人",
  "gv.roleDefault": "系统默认",
  "gv.roleCreate": "新建身份组",
  "gv.roleEdit": "修改身份组",
  "gv.roleDel": "删除身份组",
  "gv.roleCreated": "身份组已创建",
  "gv.roleUpdated": "身份组已修改",
  "gv.roleDeleted": "身份组已删除",
  "gv.roleAssign": "给成员分配身份组",
  "gv.roleUserId": "成员 ID",
  "gv.roleRoleId": "身份组 ID",
  "gv.roleAssignChannel": "子频道 ID（身份组 5 必填）",
  "gv.roleAdd": "添加",
  "gv.roleRemove": "移除",
  "gv.roleAssigned": "已添加成员身份组",
  "gv.roleUnassigned": "已移除成员身份组",
  "gv.msgDesc": "向子频道发送文本消息（需发言权限；主动消息默认每个子频道每天 20 条、每个频道每天最多 2 个子频道）。",
  "gv.msgChannel": "目标子频道",
  "gv.msgContent": "消息内容",
  "gv.msgPlaceholder": "输入要发送的文本…",
  "gv.msgSend": "发送消息",
  "gv.msgSent": "请求已提交",
  "gv.msgReceipt": "发送回执",
  "gv.msgId": "QQ 消息 ID",
  "gv.msgHasId": "QQ 已创建这条消息，请到对应子频道内查看。",
  "gv.msgNoId": "QQ 未返回消息 ID —— 主动消息可能已被限流或未真正投递，见下方排查。",
  "gv.msgTipTitle": "提示成功却看不到消息？按顺序排查",
  "gv.msgTip": "1) 机器人必须已加入该频道，且在该子频道有发言权限；2) 这里发的是主动消息（不带 msg_id 引用），默认每个子频道每天 20 条、每个频道每天最多 2 个子频道，超额会被 QQ 静默丢弃但接口仍返回成功；3) 请到 QQ 里对应的子频道内查看，不是私聊；4) 主动消息优先发给近 7 天与机器人有互动的频道，长期无互动的频道可能收不到。",
  "gv.msgRaw": "平台原始返回",
  "gv.evtDesc": "下面按用途汇总本插件已接入的频道 OpenAPI，并保留 WebSocket 基础事件速查。",
  "gv.evtGuildCreate": "频道创建",
  "gv.evtGuildUpdate": "频道更新",
  "gv.evtGuildDelete": "频道解散",
  "gv.evtChannelCreate": "子频道创建",
  "gv.evtChannelUpdate": "子频道更新",
  "gv.evtChannelDelete": "子频道删除",
  "gv.evtFields": "关键字段",
  "gv.evtFieldId": "频道 / 子频道 ID",
  "gv.evtFieldName": "名称",
  "gv.evtFieldOwner": "创建者 / 操作人",
  "gv.evtFieldCount": "成员数 / 上限",
  "gv.evtFieldTime": "加入时间",
  "gv.docTitle": "频道 OpenAPI 速查",
  "gv.docIntro": "方法 / 路径为 QQ 官方原样；路径里的 {guild_id}、{channel_id} 等占位符请替换为真实 ID。能否调用还取决于机器人身份、开发者中心授权与子频道类型，右侧提示列出常见限制。",
  "gv.docEventTitle": "WebSocket 基础事件",
  "gv.docGroup.guild": "频道与子频道",
  "gv.docGroup.member": "频道成员",
  "gv.docGroup.role": "身份组与子频道权限",
  "gv.docGroup.message": "消息与发言",
  "gv.docGroup.content": "内容管理",
  "gv.docGroup.permission": "接口权限",
  "gv.docNote.admin": "需频道管理员",
  "gv.docNote.private": "仅私域机器人；需在开发者中心开通权限，开通后把机器人移出频道再重新加入",
  "gv.docNote.privateShort": "仅私域机器人",
  "gv.docNote.quota": "主动消息默认每子频道每天 20 条；被动回复 5 分钟内有效，且不占主动额度",
  "gv.docNote.msgId": "必须用真实消息 ID，不能用子频道 ID 代替",
  "gv.docNote.noAnnounceList": "官方无公告列表接口（实测 405）；本插件不会调用，公告请用消息 ID 发布 / 删除",
  "gv.docNote.forum": "仅论坛子频道；现行接口只需 channel_id，不需要 forum_id",
  "gv.docNote.schedule": "需日程子频道；时间戳须为毫秒字符串，开始晚于当前、时长 ≤ 7 天",
  "gv.docNote.builtin": "内置身份组（1/2/4/5）不可删除",
  "gv.docNote.pin": "单个子频道最多 20 条精华",
  "gv.docNote.memberRole": "身份组 5（子频道管理员）需指定 channel.id",
  "gv.doc.guilds": "拉取机器人已加入的频道列表，用于选择「当前频道」。",
  "gv.doc.guildGet": "获取频道名称、头像、创建者、成员数 / 上限、简介等资料。",
  "gv.doc.channels": "获取频道下全部子频道（文字 / 语音 / 分组 / 直播 / 应用 / 论坛）。",
  "gv.doc.channelGet": "获取单个子频道的名称、类型、排序、私密类型与发言权限。",
  "gv.doc.channelCreate": "新建子频道，可指定名称、类型、排序、分组、私密类型与发言权限。",
  "gv.doc.channelPatch": "修改子频道的名称、位置、分组、私密类型或发言权限。",
  "gv.doc.channelDelete": "删除指定子频道，删除前请在界面二次确认。",
  "gv.doc.channelOnline": "查询指定子频道的在线成员数。",
  "gv.doc.memberList": "分页拉取频道成员，用于成员下拉、详情与身份组操作。",
  "gv.doc.memberGet": "获取单个频道成员的资料（昵称、加入时间等）。",
  "gv.doc.memberDelete": "把指定成员移出频道。",
  "gv.doc.memberRoles": "查询指定成员已拥有的身份组。",
  "gv.doc.memberRolePut": "给成员添加一个身份组。",
  "gv.doc.memberRoleDelete": "移除成员的某个身份组。",
  "gv.doc.roleMembers": "分页查询指定身份组下的成员。",
  "gv.doc.muteAll": "全员禁言 / 解除，也可传 user_ids 批量禁言或解除。",
  "gv.doc.muteMember": "禁言或解除禁言指定成员，时长单位为秒。",
  "gv.doc.roles": "获取身份组列表（1 全体成员 / 2 管理员 / 4 创建者 / 5 子频道管理员）。",
  "gv.doc.roleCreate": "新建自定义身份组，可设名称、颜色、是否单独展示与权限。",
  "gv.doc.rolePatch": "修改身份组的名称、颜色、展示方式或权限。",
  "gv.doc.roleDelete": "删除自定义身份组。",
  "gv.doc.channelRoleGet": "查询某身份组在指定子频道的权限位。",
  "gv.doc.channelRolePatch": "添加 / 移除某身份组在指定子频道的权限位。",
  "gv.doc.messageSend": "向子频道发送文本消息；带 msg_id / event_id 时是被动回复。",
  "gv.doc.messageList": "拉取子频道消息列表，主要用来复制真实消息 ID 供撤回 / 精华 / 公告使用。",
  "gv.doc.messageDelete": "撤回子频道消息，可用 hide_tip 控制是否隐藏「消息已撤回」小灰条。",
  "gv.doc.msgSettingGet": "查询机器人在该频道的消息频率设置。",
  "gv.doc.msgSettingPut": "修改机器人在该频道的消息频率设置。",
  "gv.doc.announceList": "官方没有公告查询列表接口；这里列出说明，避免误调用。",
  "gv.doc.announceCreate": "把子频道里的一条消息发布为频道公告。",
  "gv.doc.announceDelete": "删除一条公告；message_id 传 all 表示删除全部。",
  "gv.doc.pins": "获取子频道的精华消息列表。",
  "gv.doc.pinAdd": "把一条消息添加为精华消息。",
  "gv.doc.pinDelete": "移除一条精华消息。",
  "gv.doc.schedules": "获取子频道的日程列表。",
  "gv.doc.scheduleGet": "获取单个日程的详情。",
  "gv.doc.scheduleCreate": "在日程子频道创建新日程。",
  "gv.doc.schedulePatch": "修改已有日程的名称、起止时间或提醒方式。",
  "gv.doc.scheduleDelete": "删除指定日程。",
  "gv.doc.audio": "语音 / 直播子频道的音频控制（机器人上麦 / 下麦等）。",
  "gv.doc.threads": "获取论坛子频道的帖子列表（官方现行路径，无 forum_id）。",
  "gv.doc.threadGet": "获取单个帖子的详情。",
  "gv.doc.threadCreate": "在论坛子频道发表新帖子，内容按官方 JSON 格式填写。",
  "gv.doc.threadDelete": "删除指定帖子。",
  "gv.doc.channelPermGet": "查询子频道的权限设置。",
  "gv.doc.channelPermAll": "修改子频道的全员权限。",
  "gv.doc.apiPermGet": "查询该频道每个接口的授权状态。",
  "gv.doc.apiPermPost": "对未授权接口申请授权，官方会返回授权链接。",
  "gv.delConfirm": "确定删除「{0}」吗？此操作不可撤销。",
  "gv.tab.speak": "发言管理",
  "gv.tab.content": "内容管理",
  "gv.tab.ai": "AI 接管",
  "gv.speakDesc": "禁言成员或全员、解除禁言，以及机器人在频道内的消息频率设置。禁言类操作需要机器人是频道管理员。",
  "gv.st.all": "全员禁言",
  "gv.st.member": "指定成员",
  "gv.st.frequency": "消息频率",
  "gv.st.keyword": "违规字样",
  "gv.muteAllTitle": "全员禁言 / 解除",
  "gv.muteOneTitle": "禁言指定成员 / 解除",
  "gv.muteMinutes": "时长（分钟）",
  "gv.muteMinutesHint": "0 分钟 = 解除禁言；填 1–43200（30 天封顶）",
  "gv.muteUserId": "成员用户 ID",
  "gv.muteUserPlaceholder": "从「频道成员」复制用户 ID",
  "gv.muteAll": "全员禁言",
  "gv.unmuteAll": "解除全员",
  "gv.muteOne": "禁言该成员",
  "gv.unmuteOne": "解除该成员",
  "gv.muteNeedUser": "请先填写成员用户 ID",
  "gv.muteDone": "禁言已执行",
  "gv.muteUnmuted": "已解除禁言",
  "gv.settingTitle": "消息频率设置",
  "gv.settingHint": "官方字段：disable_create_dm / disable_push_msg / channel_ids / channel_push_max_num。修改后保存即写回频道。",
  "gv.settingSave": "保存设置",
  "gv.settingSaved": "消息频率设置已保存",
  "gv.settingInvalidJson": "JSON 格式错误，请检查后重试",
  "gv.kwSectionTitle": "违规字样自动处置（本地关键词，零 AI 调用）",
  "gv.kwSectionDesc": "新发帖 / 评论 / 频道发言命中违规词时，自动禁言违规者本人并删除该内容。纯本地子串匹配，不调用模型；机器人需为频道管理员才能禁言/删帖。",
  "gv.kwSubConfig": "处置配置",
  "gv.kwSubLogs": "处置记录",
  "gv.kwTitle": "总开关",
  "gv.kwEnable": "启用违规字样自动处置",
  "gv.kwEnableHint": "仅对本频道生效；关闭后不再自动检测和处置。",
  "gv.kwWordsTitle": "违规词表（每行一个）",
  "gv.kwWordsPlaceholder": "例如：赌博\n诈骗\n色情\n违禁品交易",
  "gv.kwWordsHint": "命中任意一个词（子串匹配、忽略大小写）即处置。留空或关闭开关时不生效。词表越短越精准，过短通用词可能误伤。",
  "gv.kwActionTitle": "命中后执行的动作",
  "gv.kwMuteMinutes": "禁言时长（分钟）",
  "gv.kwMuteMinutesHint": "命中后禁言违规者本人；0 = 不禁言只删除。上限 30 天（43200 分钟）。",
  "gv.kwDeleteContent": "删除违规内容（普通消息撤回 / 论坛帖子删除）",
  "gv.kwDeleteThreadOnReply": "评论/回复命中时也删除整个主题帖（谨慎）",
  "gv.kwActionHint": "官方没有「删单条评论」接口：普通发言可直接撤回，论坛新帖可删除整帖；评论/回复默认只禁言不删帖，开启上一项会删除其所在主题帖（含他人回复）。",
  "gv.kwScopeTitle": "生效范围",
  "gv.kwWhitelist": "免处置成员",
  "gv.kwWhitelistPlaceholder": "每行一个成员 user id",
  "gv.kwWhitelistHint": "名单内成员发的违规内容不处置。",
  "gv.kwChannels": "只在这些子频道生效",
  "gv.kwChannelsPlaceholder": "每行一个子频道 ID；留空 = 全部",
  "gv.kwChannelsHint": "留空表示对本频道下所有子频道生效。",
  "gv.kwSave": "保存违规词处置配置",
  "gv.kwSaved": "违规词处置配置已保存",
  "gv.kwNeedWords": "请先填写至少一个违规词",
  "gv.kwLogsTitle": "处置记录（最近 30 条）",
  "gv.kwLogsRefresh": "刷新",
  "gv.kwLogsEmpty": "还没有命中记录",
  "gv.kwMatched": "命中词",
  "gv.contentDesc": "撤回子频道内的消息。管理员可撤回普通成员消息，频道主可撤回所有人消息；发送超过时限的消息不可撤回。",
  "gv.recallMessageId": "消息 ID",
  "gv.recallMessagePlaceholder": "从频道消息事件或客户端复制链接获取",
  "gv.recallMessageHint": "机器人只能撤回自己发送的消息，或管理员/频道主撤回他人消息",
  "gv.recallHideTip": "隐藏撤回小灰条（hide_tip）",
  "gv.recallDo": "撤回消息",
  "gv.recallDone": "消息已撤回",
  "gv.aiDesc": "AI 审核频道消息（警告/撤回/禁言），并可为新帖与评论@自动回帖。需先在「设置 → 模型」配置 AI 模型；频道消息不会进入普通会话回复。",
  "gv.aiEnableTitle": "总开关",
  "gv.aiEnable": "启用频道 AI 接管",
  "gv.aiEnableHint": "仅对本频道生效；关闭后 AI 不审核本频道任何消息。",
  "gv.aiActionTitle": "命中违规后执行的动作（可多选）",
  "gv.aiActMute": "禁言违规成员（需管理员）",
  "gv.aiActRecall": "撤回违规消息（需管理员）",
  "gv.aiActWarn": "发警告消息（最稳妥）",
  "gv.aiActionHint": "动作失败不影响其他动作；失败原因会记在处罚日志里。建议至少开启「发警告」。",
  "gv.aiDurationTitle": "三级禁言时长（分钟）",
  "gv.aiDurLight": "轻微",
  "gv.aiDurMedium": "明显",
  "gv.aiDurSevere": "严重",
  "gv.aiDurationHint": "近 30 天多次违规会逐次加重，累计封顶 30 天；连续 30 天不违规自动清零。",
  "gv.aiRulesTitle": "自定义频道规则",
  "gv.aiRulesPlaceholder": "每行一条，例如：禁止发布外部二维码",
  "gv.aiRulesHint": "规则会注入 AI 判定提示；内置分类（违法/色情赌博/辱骂/广告/刷屏）始终可用。",
  "gv.aiScopeTitle": "生效范围与免审",
  "gv.aiWhitelist": "免审用户 ID",
  "gv.aiWhitelistPlaceholder": "每行一个用户 ID",
  "gv.aiWhitelistHint": "命中名单的成员消息直接跳过，不调用 AI。",
  "gv.aiChannels": "只审核这些子频道",
  "gv.aiChannelsPlaceholder": "每行一个子频道 ID；留空 = 全部",
  "gv.aiChannelsHint": "留空表示审核本频道下所有子频道。",
  "gv.aiSave": "保存 AI 接管配置",
  "gv.aiSaved": "AI 接管配置已保存",
  "gv.aiLogsTitle": "处罚记录（最近 30 条）",
  "gv.aiLogsEmpty": "暂无 AI 处置记录",
  "gv.aiLogMinutes": "禁言",
  "gv.aiLogStrike": "第 N 次",
  "gv.errApiPermission": "应用无接口访问权限：该能力需在 QQ 开发者中心为机器人单独开通，且多数仅私域机器人可用；开通后需把机器人移出频道再重新加入才生效。",
  "gv.roleNamePlaceholder": "新身份组",
  "gv.roleColorArgb": "颜色（十进制 ARGB）",
  "gv.roleColorHint": "上方取色器选颜色，或直接填十进制 ARGB（QQ 官方格式，高 8 位为透明度）。",
  "gv.idPasteHint": "可手动粘贴，或点输入框从下拉候选里选",
  "gv.userIdPlaceholder": "用户 ID",
  "gv.tab.apiPerm": "接口权限",
  "gv.apiPermDesc": "查看该频道的接口授权状态，或申请开通未授权的接口权限。",
  "gv.apiPermHint": "成员列表、帖子等接口需在开发者中心开通；查询后会列出每个接口的授权状态，未开通的可申请授权链接。",
  "gv.apiPermGet": "查询接口权限",
  "gv.apiPermCount": "共 {0} 个接口 · 已授权 {1} · 未授权 {2}",
  "gv.apiPermOnlyUnauth": "只看未授权",
  "gv.apiPermColMethod": "方法",
  "gv.apiPermColPath": "接口",
  "gv.apiPermColDesc": "说明",
  "gv.apiPermColState": "状态",
  "gv.apiPermStateOk": "已授权",
  "gv.apiPermStateNo": "未授权",
  "gv.apiPermEmpty": "没有符合条件的接口。",
  "gv.apiPermRaw": "查看原始 JSON",
  "gv.ct.recall": "撤回消息",
  "gv.ct.announce": "频道公告",
  "gv.ct.pin": "精华消息",
  "gv.ct.schedule": "日程",
  "gv.ct.audio": "音频控制",
  "gv.ct.forum": "帖子",
  "gv.announceChannel": "目标子频道",
  "gv.announceType": "公告类型",
  "gv.announceTypeWelcome": "欢迎公告",
  "gv.announceTypeMember": "成员公告",
  "gv.annList": "获取公告列表",
  "gv.annCreate": "发布公告",
  "gv.annCreated": "公告已发布",
  "gv.annDelete": "删除公告",
  "gv.annDeleted": "公告已删除",
  "gv.annHintTitle": "公告怎么用（官方无列表接口）",
  "gv.annHint": "QQ 官方不提供「公告列表」查询接口（GET 会报 405 请求方法非法），所以无法拉取已有公告。公告的本质是「把子频道里的一条消息设为公告」：先在目标子频道发一条消息，复制它的消息 ID 粘贴到上面，再点「发布公告」；删除时同样填该消息 ID。需机器人是该频道管理员。",
  "gv.pinMessageId": "消息 ID",
  "gv.pinHint": "从「加载消息」的下拉里选真实消息 ID，或粘贴消息 ID；不能用子频道 ID。单子频道最多 20 条精华，只有可见消息可设为精华。",
  "gv.pinTip": "消息 ID 不是子频道 ID。先点「加载本频道消息」拉取最近消息，再从「消息 ID」下拉里选一条；只有真实消息 ID 才能设为精华（填子频道 ID 会报 501009 格式错误）。也可先用「发消息」发送一条，从发送回执里复制消息 ID。",
  "gv.pinMsgPlaceholder": "先加载消息再选择，或粘贴真实消息 ID",
  "gv.pinLoad": "加载本频道消息",
  "gv.pinLoaded": "已加载 {0} 条消息，请从「消息 ID」下拉选择",
  "gv.pinLoadEmpty": "没拉到消息：可能该子频道暂不可见或机器人无权限，可改用「发消息」的回执 ID。",
  "gv.errBadMsgId": "消息 ID 格式不对：这里要填真实的消息 ID，不是子频道 ID。请先点「加载本频道消息」从下拉里选择一条。",
  "gv.pinList": "获取精华列表",
  "gv.pinAdd": "添加精华",
  "gv.pinAdded": "已添加精华消息",
  "gv.pinDelete": "删除精华",
  "gv.pinDeleted": "已删除精华消息",
  "gv.scheduleId": "日程 ID",
  "gv.scheduleIdPlaceholder": "修改 / 删除时填写",
  "gv.scheduleBody": "日程内容（JSON）",
  "gv.scheduleHint": "毫秒时间戳字符串：开始须晚于当前、结束晚于开始、时长≤7 天，remind_type 取 0-5（0 不提醒 / 1 开始提醒 / 2 前 5 分 / 3 前 15 分 / 4 前 30 分 / 5 前 60 分）。模板已填好未来 1 小时的可用时间，改个名字就能创建。日程须建在「日程」类型子频道，机器人需是该频道管理员。",
  "gv.schReset": "重置模板",
  "gv.schResetDone": "已重置为可用模板（1 小时后开始、持续 1 小时）",
  "gv.schErrName": "日程名称（name）不能为空",
  "gv.schErrStart": "开始时间（start_timestamp）须是毫秒时间戳字符串，如 1735000000000",
  "gv.schErrEnd": "结束时间（end_timestamp）须是毫秒时间戳字符串",
  "gv.schErrPast": "开始时间须晚于当前时间（官方 302015）",
  "gv.schErrEndBeforeStart": "结束时间须晚于开始时间（官方 302016）",
  "gv.schErrTooLong": "日程持续时间不能超过 7 天（官方 302014）",
  "gv.schErrRemind": "remind_type 只能是 0-5 的字符串",
  "gv.schErrEmpty": "日程对象为空或字段无效，请检查 JSON（官方 302017）",
  "gv.schErrType": "参数类型转换失败，时间戳须是不带小数的毫秒字符串（官方 302018）",
  "gv.schErr302013": "创建日程触发安全打击，请稍后重试或修改内容（官方 302013）",
  "gv.schErr302019": "平台下游异常，请稍后重试（官方 302019）",
  "gv.schErr302020": "日程内容或账号违规，请修改内容（官方 302020）",
  "gv.schErr302021": "该频道当日新增日程已达上限，请明天再试（官方 302021）",
  "gv.schErr302022": "跳转子频道须属于当前频道（官方 302022）",
  "gv.schErr302023": "开始时跳转不能绑定日程子频道本身（官方 302023）",
  "gv.schErr302024": "绑定的跳转子频道不存在，请检查 ID（官方 302024）",
  "gv.schList": "获取日程列表",
  "gv.schGet": "获取日程详情",
  "gv.schCreate": "创建日程",
  "gv.schCreated": "日程已创建",
  "gv.schPatch": "修改日程",
  "gv.schPatched": "日程已修改",
  "gv.schDelete": "删除日程",
  "gv.schDeleted": "日程已删除",
  "gv.audioBody": "音频控制参数（JSON）",
  "gv.audioHint": "官方 POST /channels/{id}/audio；选语音 / 直播子频道，参数按官方约定填写（如 audio_url、text）。机器人上麦 / 下麦也走此接口。",
  "gv.audioDo": "执行音频控制",
  "gv.audioDone": "音频控制已执行",
  "gv.forumId": "论坛子频道 ID（forum_id）",
  "gv.forumIdPlaceholder": "论坛子频道 ID",
  "gv.forumThreadId": "帖子 ID（thread_id）",
  "gv.forumThreadIdPlaceholder": "查看 / 删除时填写",
  "gv.forumBody": "帖子内容（JSON）",
  "gv.forumTip": "只需选论坛子频道，不用再填 forum_id：官方现行接口只用子频道 ID。帖子内容按官方格式填 JSON（title 标题 + content 富文本），仅私域机器人可用，开通后需把机器人移出频道再重新加入。",
  "gv.forumList": "获取帖子列表",
  "gv.forumGet": "获取帖子详情",
  "gv.forumCreate": "发表帖子",
  "gv.forumCreated": "帖子已发表",
  "gv.forumDelete": "删除帖子",
  "gv.forumDeleted": "帖子已删除",
  "gv.invalidJson": "JSON 格式错误，请检查后重试",
  "gv.memMoreTitle": "更多成员能力",
  "gv.memOnlineChannel": "在线数子频道",
  "gv.memOnline": "查在线人数",
  "gv.memRoleId": "身份组 ID",
  "gv.memRoleIdPlaceholder": "用于查身份组成员",
  "gv.memRoleList": "查身份组成员",
  "gv.memKick": "移出频道",
  "gv.memKicked": "成员已移出频道",
  "gv.memKickConfirm": "确定把成员 {0} 移出频道吗？此操作不可撤销。",
  "gv.aiSubConfig": "接管配置",
  "gv.aiSubLogs": "处罚记录",
  "gv.aiSubReply": "自动回帖",
  "gv.replyEnableTitle": "自动回帖总开关",
  "gv.replyEnable": "开启频道 AI 自动回帖",
  "gv.replyEnableHint": "按频道独立配置；关闭后该频道不再产生任何自动回帖。",
  "gv.replyTriggers": "回帖触发",
  "gv.replyOnPost": "新主题 / 新帖子自动回一次",
  "gv.replyOnMention": "评论 / 消息 @机器人时回复",
  "gv.replyOnce": "同一主题 / 帖子只回一次",
  "gv.replyTriggerHint": "「只回一次」在重启后依然有效（30 天内），@回复按单条评论分别计数。",
  "gv.replyPrompt": "自定义回帖要求",
  "gv.replyPromptPlaceholder": "例如：用简短友好的语气回答，回答不了就请对方补充信息",
  "gv.replyPromptHint": "追加到模型提示词；模型判断内容无意义或纯广告时会保持静默。",
  "gv.replyScopeTitle": "生效范围与免回帖",
  "gv.replyWhitelist": "免回帖成员 ID",
  "gv.replyWhitelistPlaceholder": "每行一个成员 ID",
  "gv.replyChannels": "生效子频道 ID",
  "gv.replyChannelsPlaceholder": "每行一个子频道 ID；留空 = 该频道全部",
  "gv.replyScopeHint": "只会在这几类事件触发：论坛新主题/新帖、论坛评论、私域频道普通消息、@机器人消息。",
  "gv.replyIntents": "事件订阅（私域权限）",
  "gv.replyGuildMessages": "订阅频道全量消息 MESSAGE_CREATE",
  "gv.replyForumEvents": "订阅论坛事件 FORUM_*",
  "gv.replyIntentsHint": "仅私域机器人可申请；无权限却开启会导致 WebSocket 连接失败。开关保存后会自动重连。",
  "gv.replyIntentsLink": "前往 QQ 开放平台开通权限",
  "gv.replySave": "保存回帖配置",
  "gv.replySaved": "自动回帖配置已保存",
  "gv.replyLogsTitle": "回帖记录",
  "gv.replyLogsEmpty": "还没有回帖记录",
  "gv.replyLogOk": "已回复",
  "gv.replyLogFail": "失败",
  "gv.tab.assistant": "执行记录"
});
var en5 = Object.freeze({
  "pt.tabTitle": "Group management",
  "pt.tabHint": "QQ group profile, members, blacklist, join approvals and group rule review, plus share links, menus and more.",
  "pt.tabSummary": "Group · Approval · Rule Review",
  "pt.shareTitle": "Friend share link",
  "pt.shareHint": "Generate an invite link so users can add the bot as a friend; an optional callback payload tracks the source.",
  "pt.shareGen": "Generate link",
  "pt.shareDone": "Share link generated — press Copy to share it",
  "pt.selfTitle": "Bot info",
  "pt.selfLoad": "View",
  "pt.selfName": "Nickname",
  "pt.selfId": "Bot ID",
  "pt.selfBot": "Is bot",
  "pt.selfBotYes": "Yes",
  "pt.selfBotNo": "No",
  "pt.selfWelcome": "Join welcome",
  "pt.menuTitle": "Custom menu (C2C)",
  "pt.menuHint": "Bottom menu in direct chats. Generate from the command list or edit the JSON directly; saving replaces the whole menu.",
  "pt.menuGen": "Generate from commands",
  "pt.menuSaved": "Menu saved (version={0}); reopen a chat to see the update",
  "pt.menuLoaded": "Loaded {0} menu items",
  "pt.menuEmpty": "No menu configured yet",
  "pt.menuBadJson": "Menu content is not a valid JSON array",
  "pt.menuPlaceholder": 'Fill via "Generate from commands" or Refresh, then edit and save',
  "pt.panelsTitle": "Command panels",
  "pt.panelsHint": "Command panels shown in the QQ client (max 20 per bot). Create, edit and delete panels here, and link specific panels to chosen groups.",
  "pt.panelsLoaded": "Command panels loaded",
  "pt.panelsCount": "{0} panels in total",
  "pt.panelsItems": "{0} items",
  "pt.panelsEmpty": 'No command panels for this scope yet. Click "New panel" to start.',
  "pt.panelNew": "New panel",
  "pt.panelView": "View",
  "pt.panelViewing": "View panel (read-only)",
  "pt.panelEditing": "Edit panel (existing ID; saving overwrites its items and remark)",
  "pt.panelCreating": "New panel (fill in items and remark, then save)",
  "pt.panelRemark": "Panel remark (optional, for your own reference)",
  "pt.panelItems": "Panel buttons (one button per item, max 20)",
  "pt.panelHelpTitle": "Example (expand to view)",
  "pt.panelHelpExample": 'What a command button does: tapping it fills the command into the chat input box (it does NOT auto-send). The member then taps send, and only then does the bot execute it. So it saves typing/remembering the command — it is not a one-tap run.\n\nExample: two buttons\n\n1) Type Command, pick "/help Help" from the name dropdown, description "See bot usage"\n   → tapping it fills /help into the input box; after the member taps send, the bot replies with help\n\n2) Type Link, name "Help center", description "Open help"\n   Link: https://example.com/help\n   → tapping it opens that page directly\n\nTick "Admins only" to hide a button from regular members.',
  "pt.panelItemNo": "Button {0}",
  "pt.panelItemDel": "Remove button",
  "pt.panelItemType": "Type",
  "pt.panelItemTypeCmd": "Command (fills the input box on tap)",
  "pt.panelItemTypeLink": "Link (opens a web page on tap)",
  "pt.panelItemName": "Display name",
  "pt.panelItemCmd": "Command (fills the input box on tap)",
  "pt.panelCmdInvalid": "Invalid command (must start with /)",
  "pt.panelCmdPick": "Select a command",
  "pt.panelCmdNeedSelect": "Command buttons must have a command selected",
  "pt.panelAdminYes": "Yes",
  "pt.panelAdminNo": "No",
  "pt.panelItemNamePh": "e.g. Help center",
  "pt.cmdHelp": "Help",
  "pt.cmdStatus": "Status",
  "pt.cmdNew": "New session",
  "pt.cmdSession": "Session info",
  "pt.cmdMemory": "Long-term memory",
  "pt.cmdForget": "Clear memory",
  "pt.cmdRecall": "Recall message",
  "pt.cmdBroadcast": "Broadcast",
  "pt.cmdSchedule": "Scheduled messages",
  "pt.cmdStop": "Stop task",
  "pt.cmdSteer": "Add instruction",
  "pt.cmdPerm": "Permissions",
  "pt.panelItemDesc": "Description",
  "pt.panelItemDescPh": "e.g. Daily check-in",
  "pt.panelItemLink": "Link URL (must start with https://)",
  "pt.panelItemAdmin": "Admins only",
  "pt.panelItemAdd": "Add button",
  "pt.panelItemCount": "{0} / {1}",
  "pt.panelItemsEmpty": 'No buttons yet — click "Add button" to start',
  "pt.panelNeedItem": "A panel needs at least 1 button",
  "pt.panelItemNeedName": "Every button needs a display name",
  "pt.panelItemBadLink": "A link button's URL must start with https://",
  "pt.panelCreated": "Panel created",
  "pt.panelUpdated": "Panel updated",
  "pt.panelDeleted": "Panel deleted",
  "pt.materialTitle": "Material upload (Markdown inline image)",
  "pt.materialHint": "Upload an image to QQ's material library and get a qqbot-media:// reference for Markdown messages (max 100 images per bot; unused for 90 days expires).",
  "pt.materialUpload": "Upload",
  "pt.materialDone": "Uploaded — reference copied to clipboard",
  "pt.materialCopied": "Copied; paste it into Markdown content",
  "pt.cardTitle": "Picture card",
  "pt.cardHint": "Send a picture card to groups/direct chats (title 1-50 chars, description 1-200 chars, https links only).",
  "pt.cardScope": "Target type",
  "pt.cardOpenid": "Target openid",
  "pt.cardOpenidPlaceholder": "Group or user openid (see the archive dialog)",
  "pt.cardTitleLabel": "Title",
  "pt.cardDesc": "Description",
  "pt.cardUrl": "Jump link",
  "pt.cardPic": "Cover image URL",
  "pt.cardPicHint": "Must be a public https image URL that opens directly in a browser (an image, not a web page), with no hotlink protection; the qqbot-media:// reference from material upload cannot be used as a card cover. QQ servers fetch and re-host it in real time, so a retry may fix occasional failures.",
  "pt.cardSend": "Send card",
  "pt.cardSent": "Picture card sent",
  "pt.errProactiveDenied": 'Proactive messages denied: apply for the "proactive message" capability on the QQ Open Platform, or pick a recent message below to reply within the 60-minute passive window.',
  "pt.errImageTransfer": "Cover image re-host failed (40034141): QQ servers could not fetch this image. Make sure the cover is a public, hotlink-free https image URL (not a web page link, and not a qqbot-media:// material reference); try again, and if it keeps failing use an image from a stable host.",
  "pt.errHostRestart": "The host plugin has not loaded this new endpoint yet. Restart dsh web, then refresh the settings page and try again.",
  "pt.cardReplyMsg": "Reply to (optional)",
  "pt.cardReplyNone": "No reply · proactive (needs permission)",
  "pt.cardReplyLoad": "Refresh replyable messages",
  "pt.cardReplyEmpty": "No replyable messages in the last 60 minutes (someone must @ the bot or send a message first)",
  "pt.cardReplyHint": "Passive reply: pick a recent message, valid for 60 minutes, no proactive permission needed",
  "pt.cardRepliesLoaded": "Loaded {0} replyable messages",
  "pt.replyLeft": "{0} min left",
  "pt.joinTitle": "Join approvals",
  "pt.joinHint": "Let AI auto-approve by your rules, or approve/decline manually (bot must be group admin).",
  "pt.jaNeedAdmin": "The bot is not an admin in this group, so join approvals are unavailable. Please make the bot an admin in QQ group settings first.",
  "pt.jaTitle": "AI auto-approval",
  "pt.jaDesc": 'Write your entry requirements, then click "AI auto-approve". Requests that clearly match are approved; uncertain ones are left for manual review.',
  "pt.jaSaved": "Auto-approval config saved",
  "pt.jaOn": "● Auto-approval on",
  "pt.jaOff": "○ Auto-approval off",
  "pt.jaEnable": "Turn on",
  "pt.jaDisable": "Turn off",
  "pt.jaEnableCheck": "Enable AI auto-approval",
  "pt.jaEnableCheckDesc": "Only when ticked can requests be auto-approved; unticking only pauses execution and keeps all settings.",
  "pt.jaSecEnable": "① Enable or not",
  "pt.jaSecReq": "② Entry requirements (match = auto-approve)",
  "pt.jaSecReqDesc": 'Write in plain language what a good intro looks like, one per line, e.g. "says which group they came from" or "gives real name". AI approves only when clearly matching.',
  "pt.jaReqPlaceholder": "One requirement per line, e.g.:\nIntro explains the reason to join\nNot an ad or marketing account",
  "pt.jaAllowEmpty": "Let AI judge empty intros too (default: keep empty intros for manual review)",
  "pt.jaRun": "AI auto-approve",
  "pt.jaNeedEnable": "Turn on and save the config first",
  "pt.jaRunDone": "AI review done: {0} approved, {1} kept for manual, {2} failed",
  "pt.jaResPass": "Approved {0}",
  "pt.jaResKeep": "Manual {0}",
  "pt.jaResFail": "Failed {0}",
  "pt.jaLogsLoaded": "Approval history loaded",
  "pt.jaTabAuto": "AI auto-approval",
  "pt.jaTabManual": "Manual review",
  "pt.jaSummaryReq": "{0} requirement(s)",
  "pt.jaSummaryWhite": "{0} on allowlist",
  "pt.jaSummaryEmptyOn": "Empty intros → AI",
  "pt.jaSummaryEmptyOff": "Empty intros → manual",
  "pt.jaGroupRules": "Rules setup",
  "pt.jaGroupRulesDesc": "Turn it on and define what counts as a valid introduction",
  "pt.jaSecEnableTip": "Auto-approval only runs when enabled; all settings are kept when off.",
  "pt.jaSecEmpty": "How to handle empty intros",
  "pt.jaSecEmptyDesc": "By default empty intros go straight to manual review; tick to let AI judge them too.",
  "pt.jaSecWhite": "Allowlist (auto-approve)",
  "pt.jaSecWhiteDesc": "Members on this list are approved automatically without AI judging or needing an intro. Enter member nicknames or openids, one per line.",
  "pt.jaWhitePlaceholder": "One nickname or openid per line, e.g.:\nAlice\nbearer",
  "pt.jaGroupRun": "Run & history",
  "pt.jaGroupRunDesc": 'After saving rules, click "AI auto-approve"; results and history show here',
  "pt.jaSecRun": "Run auto-approval",
  "pt.jaSecRunDesc": "Fetch pending requests, auto-approve those that clearly match, and keep the rest for manual review.",
  "pt.jaManualDesc": "Fetch this group's pending requests and approve or decline them one by one (bot must be group admin).",
  "pt.joinEmpty": "No pending requests",
  "pt.joinEmptyDesc": `Click "Load requests" above to fetch this group's recent join requests.`,
  "pt.jaManualTitle": "Pending requests (manual)",
  "pt.jaAct.pass": "Approved",
  "pt.jaAct.keep": "Kept for manual",
  "pt.jaAct.decline": "Declined",
  "pt.jaAct.error": "Failed",
  "pt.jaViewRecords": "View approval history",
  "pt.jaGroupExec": "Run auto-approval",
  "pt.jaGroupExecDesc": 'After saving rules, click "AI auto-approve"; see results here and details in the Approval history tab',
  "pt.jaGroupAuto": "Automatic run",
  "pt.jaGroupAutoDesc": "Runs on a schedule once enabled - no manual click needed",
  "pt.jaSecAuto": "How it runs",
  "pt.jaSecAutoDesc": "After saving, the system checks this group's join requests every 5 minutes: matching requests are approved, the rest stay for manual review, and the same request is never reviewed twice.",
  "pt.jaAutoOn": "Auto-approval active: checks every 5 minutes; see results in the Approval history tab",
  "pt.jaAutoOff": 'Not enabled: tick "Enable AI auto-approval" and save to start automatic runs',
  "pt.jaEmptyKeep": "Empty intro → manual review (recommended)",
  "pt.jaEmptyKeepDesc": "With too little info the request is left to you — the safest option.",
  "pt.jaEmptyAi": "Empty intro → let AI judge",
  "pt.jaEmptyAiDesc": "Requests without an intro may still be auto-approved, useful when judging by other signals such as nickname.",
  "pt.jaTabRecords": "Approval history",
  "pt.jaStatTotal": "Records",
  "pt.jaStatPass": "Auto-approved",
  "pt.jaStatKeep": "Manual",
  "pt.jaStatFail": "Failed / declined",
  "pt.jaRecordsTitle": "Auto-approval history",
  "pt.jaRecordsHint": "Newest first, latest 30 only, including the AI verdict and the applicant's original reason.",
  "pt.jaRecordsEmpty": "No approval records yet",
  "pt.jaRecordsEmptyDesc": 'Run "AI auto-approve" once and each verdict with its application reason will appear here.',
  "pt.jaRecordReason": "AI verdict",
  "pt.jaRecordIntro": "Application reason",
  "pt.jaRecordIntroEmpty": "(No introduction provided)",
  "pt.joinLoaded": "Join requests loaded",
  "pt.joinSelf": "Self applied",
  "pt.joinInvited": "Invited",
  "pt.joinApproveBtn": "Approve",
  "pt.joinDeclineBtn": "Decline",
  "pt.joinApproved": 'Approved join request of "{0}"',
  "pt.joinDeclined": 'Declined join request of "{0}"',
  "pt.joinDefaultReason": "Declined manually from the settings page",
  "pt.strategiesLoad": "Strategies",
  "pt.strategiesLoaded": "Approval strategies loaded",
  "pt.strategiesCount": "{0} strategies in total",
  "pt.strategyCreate": "Create for this group",
  "pt.strategyCreated": "Approval strategy created ({0})",
  "pt.strategyDeleted": "Strategy deleted",
  "pt.joinNeedGroup": "Fill in the group openid above before creating a strategy",
  "pt.admTitle": "Group management",
  "pt.admHint": "View group members, then mute / unmute / remove them. Requires bot admin rights, API whitelist access and the owner's permission switches.",
  "pt.roleOwner": "Owner",
  "pt.roleAdmin": "Admin",
  "pt.muteDuration": "Mute duration",
  "pt.muteMinutes": "{0} min",
  "pt.muteHours": "{0} h",
  "pt.muteDays": "{0} d",
  "pt.muteBtn": "Mute",
  "pt.unmuteBtn": "Unmute",
  "pt.removeBtn": "Remove",
  "pt.muteDone": "Muted {0} members",
  "pt.unmuteDone": "Unmuted {0} members",
  "pt.removeDone": "Removed {0} members",
  "pt.selectedCount": "{0} members selected",
  "pt.groupPlaceholder": "Search or pick a group (configured + archived)",
  "pt.comboEmpty": "No match — type an openid manually",
  "pt.groupPickerTitle": "Current group",
  "pt.groupPickerHint": "Pick from configured groups and groups seen in the message archive, or type a group openid. Admin rights are checked after selection.",
  "pt.groupNoSelect": "Pick a group first",
  "pt.groupSourceConfig": "Configured",
  "pt.groupSourceArchive": "Archive",
  "pt.groupArchiveHint": "Last message {0} · {1} records",
  "pt.permChecking": "Checking group permissions…",
  "pt.permAdmin": "Bot is an admin of this group — management features are available",
  "pt.permOwner": "Bot is the owner of this group — management features are available",
  "pt.permMember": "Bot is only a regular member here. Mute / remove / join approvals / blacklist require admin rights — promote the bot in QQ group settings.",
  "pt.permUnknown": "Could not read group state: {0}",
  "pt.permNeedAdmin": "This action requires bot admin rights",
  "pt.permDeniedTip": "No admin rights on this group — related buttons are disabled",
  "pt.permRefresh": "Recheck permissions",
  "pt.infoTitle": "Group profile",
  "pt.infoHint": "Group name, memo, class, tags and member count. The name comes from the platform; the archive only stores openids.",
  "pt.infoName": "Name",
  "pt.infoMemo": "Memo",
  "pt.infoClass": "Class",
  "pt.infoTags": "Tags",
  "pt.infoMembers": "Members",
  "pt.infoUnion": "Union group ID",
  "pt.infoEmpty": "None",
  "pt.membersTitle": "Group members",
  "pt.membersSearch": "Search member name or openid",
  "pt.membersTotal": "{0} members in total",
  "pt.membersNoMore": "All members loaded",
  "pt.memberDetail": "Member details",
  "pt.memberDetailLoaded": "Member profile: {0}",
  "pt.selectAll": "Select this page",
  "pt.clearSelect": "Clear selection",
  "pt.needSelectMember": "Select members from the list first",
  "pt.blackTitle": "Group blacklist",
  "pt.blackHint": "Query / add / remove blacklist entries. A user can only be blacklisted when not in the group (remove them via member management first).",
  "pt.blackLoaded": "Loaded {0} blacklisted members",
  "pt.blackAdd": "Add to blacklist",
  "pt.blackDel": "Remove from blacklist",
  "pt.blackAdded": "Blacklisted ({0} failed)",
  "pt.blackRemoved": "Removed from blacklist ({0} failed)",
  "pt.blackEmpty": "Blacklist is empty",
  "pt.blackPick": "Pick member openid to blacklist (or type manually)",
  "pt.blackBannedAt": "Banned at",
  "pt.stStrategy": "Strategy",
  "pt.stEnable": "Enable",
  "pt.stDisable": "Disable",
  "pt.stExec": "Run scan",
  "pt.stExecDone": "Full scan started; takes about 10 minutes",
  "pt.stWhitelist": "Whitelist numbers",
  "pt.stWhitelistAdd": "Add",
  "pt.stWhitelistDel": "Remove",
  "pt.stWhitelistDone": "Whitelist updated; about {0} numbers now",
  "pt.stWhitelistPlaceholder": "QQ numbers, separated by commas or spaces",
  "pt.stGroupAdd": "Add current group",
  "pt.stGroupDel": "Remove current group",
  "pt.stGroupDone": "Linked groups updated",
  "pt.stRemark": "Remark",
  "pt.stExpire": "Expires at",
  "pt.stSave": "Save changes",
  "pt.stSaved": "Strategy updated",
  "pt.stSelectFirst": "Load the strategy list and expand a strategy first",
  "pt.stGuideTitle": "Auto-approval strategy (auto-accept new members)",
  "pt.stGuideDesc": "Once on, the bot auto-accepts join requests by rule — no need to tap Accept one by one. Follow steps 1→5 below; each has its own explanation.",
  "pt.stRefresh": "Refresh list",
  "pt.stCreate": "New strategy",
  "pt.stLoadFirst": 'Tap "View strategies" above to load the auto-approval strategies you already created',
  "pt.stEmpty": 'No strategies yet. Tap "New strategy" to create one — it applies to the current group by default',
  "pt.stCardTitle": "Strategy {0}",
  "pt.stCardGroups": "{0} group(s)",
  "pt.stRunning": "Running",
  "pt.stPaused": "Paused",
  "pt.stExpand": "Expand settings",
  "pt.stSecSwitch": "Turn auto-accept on/off",
  "pt.stSecSwitchDesc": "On = join requests are auto-accepted; Off = auto-accept paused but all settings are kept and can be resumed anytime.",
  "pt.stSecGroups": "Which groups it applies to",
  "pt.stSecGroupsDesc": 'The strategy only affects groups added here. {0} If not added yet, tap "Add current group".',
  "pt.stIncluded": "Current group added ✔",
  "pt.stNotIncluded": "Current group not added",
  "pt.stSecWhite": "No-approval list (optional)",
  "pt.stSecWhiteDesc": "QQ numbers on this list are accepted directly, regardless of other conditions. Handy for people you trust.",
  "pt.stSecScan": "Process pending requests now",
  "pt.stSecScanDesc": "If requests piled up before you turned the strategy on, tap here to process them once (about 10 min). New requests are handled automatically — no need to tap again.",
  "pt.stSecMore": "Rename & delete",
  "pt.stDelete": "Delete strategy",
  "pt.stId": "Strategy ID",
  "pt.catGroup": "Group management",
  "pt.catGroupHint": "Pick a group first — everything below applies to that group",
  "pt.catGeneral": "General features",
  "pt.catGeneralHint": "Not tied to any group — apply to the bot itself",
  "pt.stepPick": "Step 1 · Pick a group",
  "pt.groupEmpty": "Select a group above to unlock the group management features",
  "pt.modGroupListTitle": "Select a group",
  "pt.modGroupSearch": "Search group name or openid",
  "pt.modGroupEmpty": "No groups available",
  "pt.modNoGroup": "Pick a group on the left",
  "pt.tabStrategy": "Approval strategies",
  "pt.navModeration": "Group Rule Review",
  "pt.modGuideTitle": "AI group moderation (auto-mute violators)",
  "pt.modGuideDesc": "The bot reviews group messages by your rules and mutes violators for a duration based on severity. Only groups where the bot is admin can enable it (detected below). Ambiguous messages are never flagged — safe to use.",
  "pt.modNeedAdmin": "The bot is not an admin in this group, so group rule review cannot be enabled. Please make the bot an admin in QQ group settings first.",
  "pt.modSaved": "Moderation config saved",
  "pt.modOn": "● Moderation on",
  "pt.modOff": "○ Moderation off",
  "pt.modEnable": "Turn on",
  "pt.modDisable": "Turn off",
  "pt.modEnableCheck": "Enable auto-moderation",
  "pt.modHeroTitle": "AI group moderation",
  "pt.modHeroDesc": "The bot reviews messages by your rules and mutes violators. Once on, the rules below take effect.",
  "pt.modEnableRowDesc": "Turn on to start reviewing messages; turn off to stop. All settings are kept.",
  "pt.modHeroCats": "{0} violation types",
  "pt.modHeroMute": "Mute {0}–{1} min",
  "pt.modHeroEsc": "Escalating",
  "pt.modSecEnable": "Turn auto-moderation on/off",
  "pt.modSecEnableDesc": "Messages are only reviewed when on; turning off stops reviewing but keeps all settings.",
  "pt.modSecCats": "Which violation types to check",
  "pt.modSecCatsDesc": "Pick the types you want to guard against. The AI only judges by the checked types and your rules below — nothing else.",
  "pt.modCat.illegal": "Illegal activity (scams/drugs/violence, etc.)",
  "pt.modCat.porn_gamble": "Pornography / gambling",
  "pt.modCat.abuse": "Insults / personal attacks",
  "pt.modCat.ad_spam": "Ads / spam links",
  "pt.modCat.flood": "Flooding / harassment",
  "pt.modCat.custom": "Custom group rules",
  "pt.modCat.none": "No violation",
  "pt.modSecRules": "Custom group rules (optional)",
  "pt.modSecRulesDesc": 'Write in plain language what is banned or allowed in this group, one rule per line. The AI follows your rules first, e.g. "No QR codes" or "Stock talk OK but no stock tips". Short rules like "1" or "+1" also count as bans; use Rule test below to check the result.',
  "pt.modRulesPlaceholder": "One rule per line, e.g.:\nNo QR codes or external links\nDon't insult new members",
  "pt.modTestTitle": "Rule test (no real mute)",
  "pt.modTestPlaceholder": "Enter a test message, e.g. 1",
  "pt.modTestBtn": "Test",
  "pt.modTestEmpty": "Enter test content first",
  "pt.modTestNoReason": "No reason from the model",
  "pt.modTestCat": "Category: {0}",
  "pt.modTestRule": "Matched rule: {0}",
  "pt.modTestNoRule": "No specific rule matched",
  "pt.modTestDuration": "Would mute a first offense {0} with this config (simulated, not executed)",
  "pt.modSecDuration": "Mute duration by severity",
  "pt.modDurLabel": "Mute duration (minutes)",
  "pt.modRangeFrom": "Min",
  "pt.modRangeTo": "Max",
  "pt.modLevel.light": "Light",
  "pt.modLevel.medium": "Medium",
  "pt.modLevel.severe": "Severe",
  "pt.modLevel.none": "No violation",
  "pt.modSecEscalate": "Escalating penalties (harsher for repeat offenses)",
  "pt.modSecEscalateDesc": "Repeat offenses by the same member can get harsher, with the method and durations fully up to you. Turn it off to always use the base duration above, no matter how many times they offend.",
  "pt.modEscOn": "Escalation on",
  "pt.modEscOff": "Escalation off",
  "pt.modEscEnableCheck": "Enable escalating penalties",
  "pt.modEscOptions": "Escalation settings",
  "pt.modEscOffHint": "Escalation is off: every offense uses the base duration for its severity, with no increase for repeat offenses.",
  "pt.modEscMode": "Escalation method",
  "pt.modEscMode.linear": "Linear: base × (1 + factor × (offense − 1))",
  "pt.modEscMode.geometric": "Geometric: base × factor ^ (offense − 1)",
  "pt.modEscMode.custom": "Custom steps: set minutes for each offense number",
  "pt.modEscFactor": "Increase factor",
  "pt.modEscCap": "Escalation cap (minutes)",
  "pt.modEscWindow": "Reset window (days)",
  "pt.modEscSteps": "Step durations (minutes, one per offense number)",
  "pt.modEscStepsPlaceholder": "10, 60, 1440, 43200",
  "pt.modEscStepsHint": "Enter the minutes for the first few offenses, separated by commas or line breaks. Past the last value, that last value keeps applying. Leave empty to use linear escalation.",
  "pt.modEscPreview": "Preview with the range midpoint {0}:",
  "pt.modEscPrevItem": "Offense #{0}: {1}",
  "pt.modSecWhite": "Exempt list (optional)",
  "pt.modSecWhiteDesc": "Messages from these members are never reviewed or muted, one openid per line. Good for trusted admins or bots.",
  "pt.modWhitePlaceholder": "One member openid per line (see group members)",
  "pt.modTabConfig": "Configuration",
  "pt.modTabLogs": "History",
  "pt.modTabMuted": "Muted members",
  "pt.mutedTitle": "Muted members in this group",
  "pt.mutedHint": "See who is currently muted here; select members to extend, shorten, or lift their mute in bulk (bot must be admin).",
  "pt.mutedEmpty": "No muted members right now",
  "pt.mutedEmptyDesc": "No one is currently muted; this list only shows mutes that have not expired yet.",
  "pt.muteAdjustDuration": "Adjust by",
  "pt.mutedRenew": "Extend mute",
  "pt.mutedReduce": "Shorten mute",
  "pt.mutedRenewed": "Extended mute for {0} member(s)",
  "pt.mutedReduced": "Shortened mute for {0} member(s)",
  "pt.mutedUntil": "Until",
  "pt.muteTotalCount": "{0} muted",
  "pt.muteRemain": "{0} left",
  "pt.muteExpired": "Expired",
  "pt.modCfgTitle": "Configure auto-moderation",
  "pt.modCfgDesc": "Set up the 6 steps below and save; the bot will take care of the rest.",
  "pt.modGroupDetect": "Switch & detection scope",
  "pt.modGroupDetectDesc": "Decide whether to turn it on and what to check",
  "pt.modGroupPunish": "Rules & exceptions",
  "pt.modGroupPunishDesc": "How long to mute, and who is exempt",
  "pt.modSummaryCats": "{0} violation types",
  "pt.modSummaryDur": "Mute {0}m",
  "pt.modLogsScope": "Latest 30 only",
  "pt.modScrollPrev": "Previous",
  "pt.modScrollNext": "Next",
  "pt.modStatTotal": "Total",
  "pt.modStatMuted": "Muted",
  "pt.modStatEsc": "Escalated",
  "pt.modStatFailed": "Not applied",
  "pt.modReasonLabel": "Reason",
  "pt.modDuration": "Muted {0}",
  "pt.modSilent": "Recorded silently",
  "pt.modLatest": "Newest",
  "pt.modSourceBehavior": "Flood detection",
  "pt.modSourceLlm": "AI verdict",
  "pt.modSourceLocal": "Local rule",
  "pt.modRecalled": "Message recalled",
  "pt.modDurMin": "{0} min",
  "pt.modDurHour": "{0} h",
  "pt.modDurDay": "{0} d",
  "pt.modStrikeShort": "Offense #{0}",
  "pt.modFailed": "Not applied",
  "pt.modLogsHint": "Recent moderation actions for this group, newest first.",
  "pt.modLogsEmpty": "No moderation history yet",
  "pt.modLogsEmptyDesc": "Actions appear here when a member is muted for a violation.",
  "pt.modLogsTitle": "Moderation history",
  "pt.modLogsLoaded": "Moderation history loaded",
  "pt.modErrAdminTarget": "A rule was matched, but QQ does not allow muting the group owner, an admin, or the bot itself (error 40103004).",
  "pt.modNoticeFailed": "Failed to send the in-group @ notice (mute still applies)",
  "pt.modStrike": "Offense #{0} · base {1} min → this {2} min (escalating)",
  "pt.navInfo": "Profile",
  "pt.navMembers": "Members",
  "pt.navBlack": "Blacklist",
  "pt.navJoin": "Join approval",
  "pt.navShare": "Share link",
  "pt.navMenu": "Menu",
  "pt.navPanels": "Panels",
  "pt.scopeC2c": "C2C",
  "pt.scopeGroup": "Group",
  "pt.navMaterial": "Material",
  "pt.navCard": "Picture card",
  "gv.title": "Guild Manager",
  "gv.hint": "QQ guilds, channels, members, messages, content management and AI moderation; some endpoints need admin or a private bot.",
  "gv.summary": "Guilds · Content · AI",
  "gv.tab.guilds": "Guilds",
  "gv.tab.info": "Guild Info",
  "gv.tab.channels": "Channels",
  "gv.tab.members": "Members",
  "gv.tab.roles": "Roles",
  "gv.tab.message": "Send Message",
  "gv.tab.events": "Events",
  "gv.needGuild": "Load and pick a guild in the Guilds tab first",
  "gv.needChannel": "Pick a channel first",
  "gv.noPermission": "No access: make sure the bot joined the guild, has administrator rights, and the endpoint is enabled (some features are private-bot only).",
  "gv.selected": "Current",
  "gv.guildsDesc": "Guilds the bot has joined. Pick a card and the other tabs operate on that guild.",
  "gv.guildsTotal": "{0} guilds",
  "gv.guildsEmpty": "No guilds yet. Add the bot to a guild on the QQ Open Platform first.",
  "gv.setupTitle": "Add the bot to a guild first",
  "gv.setupStep1": '① Open the QQ Developer Center → your bot → turn ON "Allow the bot to be added to any guild (public service)".',
  "gv.setupStep2": "② Once enabled, have the guild owner / admin scan the bot's QR code in mobile QQ to add it to the guild.",
  "gv.setupFoot": "After joining, come back and hit Refresh to see and manage guild features.",
  "gv.setupLink": "Open QQ Developer Center",
  "gv.guildMembers": "{0} members",
  "gv.guildOwner": "Owner",
  "gv.infoDesc": "Live guild profile (GET /guilds/{guild_id}).",
  "gv.infoName": "Name",
  "gv.infoId": "Guild ID",
  "gv.infoOwner": "Owner ID",
  "gv.infoMember": "Members",
  "gv.infoMax": "Member limit",
  "gv.infoIntro": "Description",
  "gv.infoJoined": "Joined at",
  "gv.infoEmpty": "No data",
  "gv.chDesc": "Create / edit / delete channels (administrator; some endpoints are private-bot only).",
  "gv.chList": "Channels",
  "gv.chType": "Type",
  "gv.chType.0": "Text",
  "gv.chType.2": "Voice",
  "gv.chType.4": "Category",
  "gv.chType.10005": "Live",
  "gv.chType.10006": "App",
  "gv.chType.10007": "Forum",
  "gv.chCreate": "Create channel",
  "gv.chEdit": "Edit channel",
  "gv.chDel": "Delete channel",
  "gv.chName": "Name",
  "gv.chSubType": "Sub-type (text: 0 chat / 1 announcement / 2 guide / 3 gaming)",
  "gv.chPosition": "Position (category must be >= 2)",
  "gv.chParent": "Parent category ID",
  "gv.chParentHint": "0 = top level, no parent",
  "gv.chSpeak": "Speak permission (0 none / 1 everyone / 2 admins and selected)",
  "gv.chPrivate": "Privacy (0 public / 1 admins only / 2 admins and selected)",
  "gv.chCreated": "Channel created",
  "gv.chUpdated": "Channel updated",
  "gv.chDeleted": "Channel deleted",
  "gv.memDesc": "Guild members and details (private bots only; after enabling, remove and re-add the bot to apply).",
  "gv.memList": "Members",
  "gv.memSearch": "Search nickname / ID",
  "gv.memDetail": "Member details",
  "gv.memMore": "Load more",
  "gv.memTotal": "{0} loaded",
  "gv.memRoles": "Roles",
  "gv.memJoined": "Joined at",
  "gv.memNick": "Nickname",
  "gv.memBot": "Bot",
  "gv.memEmpty": "No members (public bots cannot use this endpoint)",
  "gv.roleDesc": "Create / edit / delete roles and assign them to members (administrator; role 5 needs a channel ID).",
  "gv.roleList": "Roles",
  "gv.roleName": "Name",
  "gv.roleColor": "Color (decimal ARGB, e.g. 4294927682)",
  "gv.roleHoist": "Show separately in member list",
  "gv.roleCount": "{0} members",
  "gv.roleDefault": "Built-in",
  "gv.roleCreate": "Create role",
  "gv.roleEdit": "Edit role",
  "gv.roleDel": "Delete role",
  "gv.roleCreated": "Role created",
  "gv.roleUpdated": "Role updated",
  "gv.roleDeleted": "Role deleted",
  "gv.roleAssign": "Assign a role to a member",
  "gv.roleUserId": "Member ID",
  "gv.roleRoleId": "Role ID",
  "gv.roleAssignChannel": "Channel ID (required for role 5)",
  "gv.roleAdd": "Add",
  "gv.roleRemove": "Remove",
  "gv.roleAssigned": "Role added to member",
  "gv.roleUnassigned": "Role removed from member",
  "gv.msgDesc": "Send text to a channel (needs speak permission; proactive messages default to 20/day per channel and 2 channels/day per guild).",
  "gv.msgChannel": "Target channel",
  "gv.msgContent": "Message",
  "gv.msgPlaceholder": "Type the text to send…",
  "gv.msgSend": "Send",
  "gv.msgSent": "Request submitted",
  "gv.msgReceipt": "Delivery receipt",
  "gv.msgId": "QQ message ID",
  "gv.msgHasId": "QQ created this message — check the matching channel in QQ.",
  "gv.msgNoId": "QQ returned no message ID — the proactive message may have been throttled or not delivered. See checklist below.",
  "gv.msgTipTitle": "Says sent but not visible? Check in order",
  "gv.msgTip": "1) The bot must have joined the guild and have speak permission in that channel; 2) This sends a proactive message (no msg_id reference) — default cap is 20/day per channel and 2 channels/day per guild; over the cap QQ may silently drop it while still returning success; 3) Look inside the matching channel in QQ, not in a DM; 4) Proactive messages favor channels with recent (7-day) bot interaction — long-idle channels may receive nothing.",
  "gv.msgRaw": "Raw platform response",
  "gv.evtDesc": "Below is a grouped reference of the guild OpenAPI endpoints supported by this plugin, plus a quick WebSocket event guide.",
  "gv.evtGuildCreate": "Guild created",
  "gv.evtGuildUpdate": "Guild updated",
  "gv.evtGuildDelete": "Guild deleted",
  "gv.evtChannelCreate": "Channel created",
  "gv.evtChannelUpdate": "Channel updated",
  "gv.evtChannelDelete": "Channel deleted",
  "gv.evtFields": "Key fields",
  "gv.evtFieldId": "Guild / channel ID",
  "gv.evtFieldName": "Name",
  "gv.evtFieldOwner": "Owner / operator",
  "gv.evtFieldCount": "Members / limit",
  "gv.evtFieldTime": "Joined at",
  "gv.docTitle": "Guild OpenAPI reference",
  "gv.docIntro": "Methods and paths match QQ's official docs; replace placeholders such as {guild_id} and {channel_id} with real IDs. Availability also depends on the bot's role, Developer Center authorization, and channel type. Common limits are shown on the right.",
  "gv.docEventTitle": "Basic WebSocket events",
  "gv.docGroup.guild": "Guild & channels",
  "gv.docGroup.member": "Guild members",
  "gv.docGroup.role": "Roles & channel permissions",
  "gv.docGroup.message": "Messages & speaking",
  "gv.docGroup.content": "Content management",
  "gv.docGroup.permission": "API permissions",
  "gv.docNote.admin": "Requires guild administrator",
  "gv.docNote.private": "Private-domain bots only; enable in Developer Center, then remove and re-add the bot to the guild",
  "gv.docNote.privateShort": "Private-domain bots only",
  "gv.docNote.quota": "Proactive messages: 20 per channel per day by default; passive replies are valid for 5 minutes and do not use the quota",
  "gv.docNote.msgId": "Use a real message ID, not a channel ID",
  "gv.docNote.noAnnounceList": "No official announce-list API (HTTP 405); this plugin never calls it. Publish/delete announcements by message ID",
  "gv.docNote.forum": "Forum channels only; the current API needs only channel_id, not forum_id",
  "gv.docNote.schedule": "Schedule channels only; timestamps must be millisecond strings, start in the future and last at most 7 days",
  "gv.docNote.builtin": "Built-in roles (1/2/4/5) cannot be deleted",
  "gv.docNote.pin": "Up to 20 pins per channel",
  "gv.docNote.memberRole": "Role 5 (channel administrator) requires channel.id",
  "gv.doc.guilds": "List guilds the bot has joined; used to pick the current guild.",
  "gv.doc.guildGet": "Get guild name, icon, owner, member count / limit, description, and similar details.",
  "gv.doc.channels": "List all channels in a guild (text / voice / category / live / app / forum).",
  "gv.doc.channelGet": "Get a channel's name, type, position, privacy type, and speaking permission.",
  "gv.doc.channelCreate": "Create a channel with name, type, position, parent, privacy, and speaking permission.",
  "gv.doc.channelPatch": "Change a channel's name, position, parent, privacy type, or speaking permission.",
  "gv.doc.channelDelete": "Delete a channel; the UI asks for confirmation first.",
  "gv.doc.channelOnline": "Get the number of online members in a channel.",
  "gv.doc.memberList": "List guild members page by page for member pickers, details, and role actions.",
  "gv.doc.memberGet": "Get one guild member's profile (nickname, joined time, etc.).",
  "gv.doc.memberDelete": "Remove a member from the guild.",
  "gv.doc.memberRoles": "List the roles a member currently has.",
  "gv.doc.memberRolePut": "Add a role to a member.",
  "gv.doc.memberRoleDelete": "Remove a role from a member.",
  "gv.doc.roleMembers": "List members who have a given role, page by page.",
  "gv.doc.muteAll": "Mute or unmute everyone, or pass user_ids to mute/unmute several members.",
  "gv.doc.muteMember": "Mute or unmute one member; duration is in seconds.",
  "gv.doc.roles": "List roles (1 all members / 2 administrator / 4 owner / 5 channel administrator).",
  "gv.doc.roleCreate": "Create a custom role with name, color, hoist flag, and permissions.",
  "gv.doc.rolePatch": "Change a role's name, color, hoist flag, or permissions.",
  "gv.doc.roleDelete": "Delete a custom role.",
  "gv.doc.channelRoleGet": "Get a role's permission bits in one channel.",
  "gv.doc.channelRolePatch": "Add or remove a role's permission bits in one channel.",
  "gv.doc.messageSend": "Send a text message to a channel; including msg_id / event_id makes it a passive reply.",
  "gv.doc.messageList": "List channel messages, mainly to copy real message IDs for recall, pins, and announcements.",
  "gv.doc.messageDelete": "Recall a channel message; hide_tip controls whether the 'message recalled' notice is hidden.",
  "gv.doc.msgSettingGet": "Get the bot's message frequency settings in this guild.",
  "gv.doc.msgSettingPut": "Change the bot's message frequency settings in this guild.",
  "gv.doc.announceList": "QQ has no announce-list API; listed here only as guidance to avoid a failed call.",
  "gv.doc.announceCreate": "Promote a channel message to a guild announcement.",
  "gv.doc.announceDelete": "Delete an announcement; use message_id=all to remove all.",
  "gv.doc.pins": "List pinned messages in a channel.",
  "gv.doc.pinAdd": "Pin a message in a channel.",
  "gv.doc.pinDelete": "Unpin a message.",
  "gv.doc.schedules": "List schedules in a channel.",
  "gv.doc.scheduleGet": "Get details of one schedule.",
  "gv.doc.scheduleCreate": "Create a schedule in a schedule channel.",
  "gv.doc.schedulePatch": "Change a schedule's name, time range, or reminder.",
  "gv.doc.scheduleDelete": "Delete a schedule.",
  "gv.doc.audio": "Audio control for voice / live channels (bot mic on/off, etc.).",
  "gv.doc.threads": "List threads in a forum channel (current official path, no forum_id).",
  "gv.doc.threadGet": "Get details of one thread.",
  "gv.doc.threadCreate": "Publish a thread in a forum channel using the official JSON format.",
  "gv.doc.threadDelete": "Delete a thread.",
  "gv.doc.channelPermGet": "Get channel permissions.",
  "gv.doc.channelPermAll": "Change a channel's permissions for everyone.",
  "gv.doc.apiPermGet": "Check authorization status for each API in this guild.",
  "gv.doc.apiPermPost": "Request authorization for an unauthorized API; QQ returns an authorization link.",
  "gv.delConfirm": 'Delete "{0}"? This cannot be undone.',
  "gv.tab.speak": "Speaking",
  "gv.tab.content": "Content",
  "gv.tab.ai": "AI Moderation",
  "gv.speakDesc": "Mute all or a specific member, lift mutes, and configure the bot's message frequency in the guild. Muting requires the bot to be a guild administrator.",
  "gv.st.all": "Mute all",
  "gv.st.member": "Members",
  "gv.st.frequency": "Frequency",
  "gv.st.keyword": "Keywords",
  "gv.muteAllTitle": "Mute all / unmute",
  "gv.muteOneTitle": "Mute a member / unmute",
  "gv.muteMinutes": "Duration (minutes)",
  "gv.muteMinutesHint": "0 minutes = unmute; 1-43200 (30-day cap)",
  "gv.muteUserId": "Member user ID",
  "gv.muteUserPlaceholder": "Copy the user ID from Guild Members",
  "gv.muteAll": "Mute all",
  "gv.unmuteAll": "Unmute all",
  "gv.muteOne": "Mute member",
  "gv.unmuteOne": "Unmute member",
  "gv.muteNeedUser": "Enter a member user ID first",
  "gv.muteDone": "Mute applied",
  "gv.muteUnmuted": "Mute lifted",
  "gv.settingTitle": "Message frequency",
  "gv.settingHint": "Official fields: disable_create_dm / disable_push_msg / channel_ids / channel_push_max_num. Saving writes back to the guild.",
  "gv.settingSave": "Save settings",
  "gv.settingSaved": "Message frequency saved",
  "gv.settingInvalidJson": "Invalid JSON, please check and retry",
  "gv.kwSectionTitle": "Illegal-keyword auto action (local, zero AI calls)",
  "gv.kwSectionDesc": "When a new post, comment, or channel message matches a banned keyword, auto-mute the sender and delete the content. Pure local substring match, no model calls; the bot must be a guild administrator to mute/delete.",
  "gv.kwSubConfig": "Configuration",
  "gv.kwSubLogs": "Action log",
  "gv.kwTitle": "Master switch",
  "gv.kwEnable": "Enable keyword auto action",
  "gv.kwEnableHint": "Applies to this guild only; when off, no detection or action runs.",
  "gv.kwWordsTitle": "Banned keywords (one per line)",
  "gv.kwWordsPlaceholder": "e.g. gambling\nscam\nporn\ncontraband",
  "gv.kwWordsHint": "Matching any word (substring, case-insensitive) triggers the action. Empty list or disabled switch = inactive. Shorter, specific words are safer—overly generic words may cause false positives.",
  "gv.kwActionTitle": "Actions on match",
  "gv.kwMuteMinutes": "Mute duration (minutes)",
  "gv.kwMuteMinutesHint": "Mute the sender on match; 0 = delete only, no mute. Max 30 days (43200 minutes).",
  "gv.kwDeleteContent": "Delete offending content (recall message / delete forum thread)",
  "gv.kwDeleteThreadOnReply": "Also delete the whole thread when a comment/reply matches (caution)",
  "gv.kwActionHint": "QQ has no API to delete a single comment: regular messages can be recalled, new forum threads can be deleted. Comments/replies only mute by default; enabling the option above deletes the whole thread (including others' replies).",
  "gv.kwScopeTitle": "Scope",
  "gv.kwWhitelist": "Exempt members",
  "gv.kwWhitelistPlaceholder": "One member user ID per line",
  "gv.kwWhitelistHint": "Content from members on this list is not actioned.",
  "gv.kwChannels": "Only these channels",
  "gv.kwChannelsPlaceholder": "One channel ID per line; empty = all",
  "gv.kwChannelsHint": "Empty applies to all channels in this guild.",
  "gv.kwSave": "Save keyword action config",
  "gv.kwSaved": "Keyword action config saved",
  "gv.kwNeedWords": "Enter at least one banned keyword first",
  "gv.kwLogsTitle": "Action log (latest 30)",
  "gv.kwLogsRefresh": "Refresh",
  "gv.kwLogsEmpty": "No matches yet",
  "gv.kwMatched": "Matched",
  "gv.contentDesc": "Delete messages in a channel. Administrators can delete regular members' messages; owners can delete anyone's. Messages older than the time limit cannot be deleted.",
  "gv.recallMessageId": "Message ID",
  "gv.recallMessagePlaceholder": "Get it from channel message events or client copy link",
  "gv.recallMessageHint": "The bot can delete its own messages, or others' if it is an administrator/owner",
  "gv.recallHideTip": "Hide the deletion notice (hide_tip)",
  "gv.recallDo": "Delete message",
  "gv.recallDone": "Message deleted",
  "gv.aiDesc": "Let AI review channel messages (warn / delete / mute) and auto-reply to new posts or @mentions. Configure an AI model in Settings first; channel messages do not enter normal chat replies.",
  "gv.aiEnableTitle": "Master switch",
  "gv.aiEnable": "Enable AI moderation for this guild",
  "gv.aiEnableHint": "Only applies to this guild; when off, AI reviews nothing here.",
  "gv.aiActionTitle": "Actions on violation (multiple)",
  "gv.aiActMute": "Mute the offender (admin required)",
  "gv.aiActRecall": "Delete the message (admin required)",
  "gv.aiActWarn": "Post a warning (most reliable)",
  "gv.aiActionHint": "A failing action does not block others; reasons are logged. Keep at least 'Post a warning' on.",
  "gv.aiDurationTitle": "Mute duration by level (minutes)",
  "gv.aiDurLight": "Light",
  "gv.aiDurMedium": "Medium",
  "gv.aiDurSevere": "Severe",
  "gv.aiDurationHint": "Repeat violations within 30 days escalate, capped at 30 days; 30 days without violations resets the count.",
  "gv.aiRulesTitle": "Custom guild rules",
  "gv.aiRulesPlaceholder": "One per line, e.g. No external QR codes",
  "gv.aiRulesHint": "Rules are injected into AI judgment; built-in categories (illegal/porn-gamble/abuse/ad/spam/flood) always apply.",
  "gv.aiScopeTitle": "Scope and exemptions",
  "gv.aiWhitelist": "Exempt user IDs",
  "gv.aiWhitelistPlaceholder": "One user ID per line",
  "gv.aiWhitelistHint": "Messages from listed users skip AI entirely.",
  "gv.aiChannels": "Only review these channels",
  "gv.aiChannelsPlaceholder": "One channel ID per line; empty = all",
  "gv.aiChannelsHint": "Empty means review all channels in this guild.",
  "gv.aiSave": "Save AI moderation config",
  "gv.aiSaved": "AI moderation config saved",
  "gv.aiLogsTitle": "Moderation log (latest 30)",
  "gv.aiLogsEmpty": "No AI moderation records yet",
  "gv.aiLogMinutes": "Mute",
  "gv.aiLogStrike": "Strike",
  "gv.errApiPermission": "The app has no access to this API: enable it for the bot in the QQ Developer Center. Most such endpoints are private-bot only; after enabling, remove and re-add the bot to the guild.",
  "gv.roleNamePlaceholder": "New role",
  "gv.roleColorArgb": "Color (decimal ARGB)",
  "gv.roleColorHint": "Pick a color above, or enter the decimal ARGB value (QQ format, top 8 bits = alpha).",
  "gv.idPasteHint": "Paste manually, or click the field to pick from the dropdown",
  "gv.userIdPlaceholder": "User ID",
  "gv.tab.apiPerm": "API Access",
  "gv.apiPermDesc": "View API authorization status for this guild, or request access to unauthorized endpoints.",
  "gv.apiPermHint": "Member lists, forums and others must be enabled in the Developer Center; the query lists each endpoint's status with links to request access.",
  "gv.apiPermGet": "Query API access",
  "gv.apiPermCount": "{0} APIs · {1} granted · {2} not granted",
  "gv.apiPermOnlyUnauth": "Only show unauthorized",
  "gv.apiPermColMethod": "Method",
  "gv.apiPermColPath": "Endpoint",
  "gv.apiPermColDesc": "Description",
  "gv.apiPermColState": "Status",
  "gv.apiPermStateOk": "Granted",
  "gv.apiPermStateNo": "Not granted",
  "gv.apiPermEmpty": "No API matches this filter.",
  "gv.apiPermRaw": "View raw JSON",
  "gv.ct.recall": "Recall",
  "gv.ct.announce": "Announcements",
  "gv.ct.pin": "Pinned",
  "gv.ct.schedule": "Schedules",
  "gv.ct.audio": "Audio",
  "gv.ct.forum": "Forums",
  "gv.announceChannel": "Target channel",
  "gv.announceType": "Announcement type",
  "gv.announceTypeWelcome": "Welcome",
  "gv.announceTypeMember": "Member",
  "gv.annList": "Get announcements",
  "gv.annCreate": "Publish",
  "gv.annCreated": "Announcement published",
  "gv.annDelete": "Delete",
  "gv.annDeleted": "Announcement deleted",
  "gv.annHintTitle": "How announcements work (no official list API)",
  "gv.annHint": 'QQ has no "list announcements" API (GET returns 405 Method Not Allowed), so existing announcements cannot be listed. An announcement is simply "promoting a message in a channel": first send a message in the target channel, copy its message ID into the field above, then click Publish. To delete, use the same message ID. The bot must be a guild admin.',
  "gv.pinMessageId": "Message ID",
  "gv.pinHint": 'Pick a real message from the "Load messages" dropdown, or paste a message ID — never the channel ID. Up to 20 pins per channel; only visible messages can be pinned.',
  "gv.pinTip": 'The message ID is NOT the channel ID. First click "Load channel messages" to fetch recent messages, then pick one from the "Message ID" dropdown; only a real message ID can be pinned (using the channel ID causes a 501009 format error). You can also send a message via "Send message" and copy its ID from the delivery receipt.',
  "gv.pinMsgPlaceholder": "Load messages then pick, or paste a real message ID",
  "gv.pinLoad": "Load channel messages",
  "gv.pinLoaded": 'Loaded {0} messages — pick one from the "Message ID" dropdown',
  "gv.pinLoadEmpty": 'No messages found: the channel may not be visible or the bot lacks permission — try the ID from a "Send message" receipt instead.',
  "gv.errBadMsgId": 'Invalid message ID: this field needs a real message ID, not the channel ID. Click "Load channel messages" first and pick one from the dropdown.',
  "gv.pinList": "Get pins",
  "gv.pinAdd": "Add pin",
  "gv.pinAdded": "Message pinned",
  "gv.pinDelete": "Remove pin",
  "gv.pinDeleted": "Pin removed",
  "gv.scheduleId": "Schedule ID",
  "gv.scheduleIdPlaceholder": "For edit / delete",
  "gv.scheduleBody": "Schedule (JSON)",
  "gv.scheduleHint": 'Millisecond timestamp strings: start must be in the future, end after start, duration ≤ 7 days, remind_type 0-5 (0 none / 1 at start / 2 5m before / 3 15m before / 4 30m before / 5 60m before). The template is pre-filled with a valid time 1 hour out — just change the name. Schedules must be created in a "Schedule" type channel and the bot must be an admin.',
  "gv.schReset": "Reset template",
  "gv.schResetDone": "Reset to a valid template (starts in 1 hour, lasts 1 hour)",
  "gv.schErrName": "Schedule name cannot be empty",
  "gv.schErrStart": "start_timestamp must be a millisecond timestamp string, e.g. 1735000000000",
  "gv.schErrEnd": "end_timestamp must be a millisecond timestamp string",
  "gv.schErrPast": "Start time must be in the future (official 302015)",
  "gv.schErrEndBeforeStart": "End time must be after start time (official 302016)",
  "gv.schErrTooLong": "Schedule duration cannot exceed 7 days (official 302014)",
  "gv.schErrRemind": "remind_type must be a string from 0-5",
  "gv.schErrEmpty": "Schedule object is empty or fields are invalid, check the JSON (official 302017)",
  "gv.schErrType": "Parameter type conversion failed; timestamps must be integer millisecond strings (official 302018)",
  "gv.schErr302013": "Schedule creation triggered a security check; retry later or edit the content (official 302013)",
  "gv.schErr302019": "Platform downstream error, please retry later (official 302019)",
  "gv.schErr302020": "Schedule content or account violated rules, please edit (official 302020)",
  "gv.schErr302021": "Daily schedule limit reached for this channel, try again tomorrow (official 302021)",
  "gv.schErr302022": "The jump channel must belong to the current guild (official 302022)",
  "gv.schErr302023": "Start-time jump cannot target the schedule channel itself (official 302023)",
  "gv.schErr302024": "Jump channel not found, check the ID (official 302024)",
  "gv.schList": "Get schedules",
  "gv.schGet": "Get detail",
  "gv.schCreate": "Create",
  "gv.schCreated": "Schedule created",
  "gv.schPatch": "Modify",
  "gv.schPatched": "Schedule modified",
  "gv.schDelete": "Delete",
  "gv.schDeleted": "Schedule deleted",
  "gv.audioBody": "Audio params (JSON)",
  "gv.audioHint": "Official POST /channels/{id}/audio; pick a voice / live channel and fill params as documented (e.g. audio_url, text). Bot mic on/off also uses this endpoint.",
  "gv.audioDo": "Run audio control",
  "gv.audioDone": "Audio control executed",
  "gv.forumId": "Forum channel ID (forum_id)",
  "gv.forumIdPlaceholder": "Forum channel ID",
  "gv.forumThreadId": "Thread ID",
  "gv.forumThreadIdPlaceholder": "For view / delete",
  "gv.forumBody": "Thread content (JSON)",
  "gv.forumTip": "Just pick the forum channel — no forum_id needed: the current official API uses only the channel ID. Fill the content as JSON in the official format (title + RichText content). Requires a private-domain bot; after enabling, remove and re-add the bot to the guild.",
  "gv.forumList": "Get threads",
  "gv.forumGet": "Get detail",
  "gv.forumCreate": "Publish thread",
  "gv.forumCreated": "Thread published",
  "gv.forumDelete": "Delete thread",
  "gv.forumDeleted": "Thread deleted",
  "gv.invalidJson": "Invalid JSON, please check and retry",
  "gv.memMoreTitle": "More member tools",
  "gv.memOnlineChannel": "Channel for online count",
  "gv.memOnline": "Get online count",
  "gv.memRoleId": "Role ID",
  "gv.memRoleIdPlaceholder": "To list role members",
  "gv.memRoleList": "List role members",
  "gv.memKick": "Remove member",
  "gv.memKicked": "Member removed",
  "gv.memKickConfirm": "Remove member {0} from the guild? This cannot be undone.",
  "gv.aiSubConfig": "Config",
  "gv.aiSubLogs": "Records",
  "gv.aiSubReply": "Auto replies",
  "gv.replyEnableTitle": "Auto-reply master switch",
  "gv.replyEnable": "Enable AI auto-replies for this guild",
  "gv.replyEnableHint": "Configured per guild. Turning it off stops all auto-replies in that guild.",
  "gv.replyTriggers": "Reply triggers",
  "gv.replyOnPost": "Reply once to new threads / posts",
  "gv.replyOnMention": "Reply when a comment / message mentions the bot",
  "gv.replyOnce": "Reply only once per thread / post",
  "gv.replyTriggerHint": "The once-per-post rule survives restarts for 30 days; @mentions are counted per comment.",
  "gv.replyPrompt": "Custom reply instructions",
  "gv.replyPromptPlaceholder": "e.g. keep it short and friendly; ask for details if you cannot answer",
  "gv.replyPromptHint": "Appended to the model prompt. The model stays silent for meaningless content or pure ads.",
  "gv.replyScopeTitle": "Scope and exclusions",
  "gv.replyWhitelist": "Excluded member IDs",
  "gv.replyWhitelistPlaceholder": "One member ID per line",
  "gv.replyChannels": "Allowed channel IDs",
  "gv.replyChannelsPlaceholder": "One channel ID per line; empty = all channels",
  "gv.replyScopeHint": "Triggers: forum thread / post creation, forum replies, private-channel messages and @bot messages.",
  "gv.replyIntents": "Event subscription (private domain)",
  "gv.replyGuildMessages": "Subscribe to MESSAGE_CREATE",
  "gv.replyForumEvents": "Subscribe to FORUM_* events",
  "gv.replyIntentsHint": "Private-domain bots only. Enabling without permission breaks the WebSocket connection. Saving reconnects automatically.",
  "gv.replyIntentsLink": "Open QQ Open Platform to grant permissions",
  "gv.replySave": "Save auto-reply config",
  "gv.replySaved": "Auto-reply config saved",
  "gv.replyLogsTitle": "Reply records",
  "gv.replyLogsEmpty": "No replies yet",
  "gv.replyLogOk": "Replied",
  "gv.replyLogFail": "Failed",
  "gv.tab.assistant": "Activity log"
});

// src/client/i18n/dict.ts
var cn = Object.freeze({
  ...zh,
  ...zh2,
  ...zh3,
  ...zh4,
  ...zh5
});
var en6 = Object.freeze({
  ...en,
  ...en2,
  ...en3,
  ...en4,
  ...en5
});

// src/client/i18n/index.ts
var QQBOT_LOCALE_NAMESPACE = "dsh-qqbot";
function hostLocaleToOurs(locale) {
  const normalized = locale.trim().toLowerCase().replace(/_/g, "-");
  if (normalized.startsWith("en")) return "en";
  if (normalized.startsWith("zh") || normalized === "cn") return "cn";
  return "cn";
}
var currentLocale = "cn";
var lookup;
var listeners = /* @__PURE__ */ new Set();
var hostBound = false;
function setTranslator(next) {
  lookup = typeof next === "function" ? next : void 0;
  hostBound = typeof next === "function";
  syncLocaleFromTranslator();
  emit();
}
function probeLocale() {
  if (!hostBound || !lookup) return null;
  const probe = lookup("common.langProbe");
  if (typeof probe !== "string" || !probe) return null;
  return probe === cn["common.langProbe"] ? "cn" : "en";
}
function syncLocaleFromTranslator() {
  const mapped = probeLocale();
  if (mapped) currentLocale = mapped;
}
function setLocale(locale) {
  const mapped = probeLocale() ?? hostLocaleToOurs(locale);
  if (mapped === currentLocale) return;
  currentLocale = mapped;
  emit();
}
function getLocale() {
  return currentLocale;
}
function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
function useLocale() {
  const [loc, setLoc] = React.useState(getLocale());
  React.useEffect(() => subscribe(() => setLoc(getLocale())), []);
  return loc;
}
function emit() {
  for (const fn of listeners) fn();
}
function isEnglish() {
  return currentLocale === "en";
}
function t(key) {
  if (!key) return key;
  if (hostBound && lookup) {
    const hit = lookup(key);
    if (typeof hit === "string" && hit) return hit;
  }
  const table = currentLocale === "en" ? en6 : cn;
  return table[key] ?? key;
}
function fmt(key, ...args) {
  const template = t(key);
  if (!args.length) return template;
  return template.replace(/\{(\d+)\}/g, (whole, idx) => {
    const i = Number(idx);
    return i < args.length ? String(args[i]) : whole;
  });
}
var ZH_TO_KEY = Object.freeze(
  Object.fromEntries(Object.entries(cn).map(([key, zh6]) => [zh6, key]))
);
function localizeText(value) {
  if (typeof value !== "string" || !value) return value;
  if (keyExists(value)) return t(value);
  const key = ZH_TO_KEY[value];
  if (key) return t(key);
  return value;
}
function keyExists(key) {
  return Object.prototype.hasOwnProperty.call(cn, key);
}
var LOCALIZED_PROPS = Object.freeze([
  "aria-label",
  "alt",
  "placeholder",
  "title",
  "label"
]);
function localizeChild(child) {
  if (typeof child === "string") return localizeText(child);
  if (Array.isArray(child)) return child.map(localizeChild);
  return child;
}
function h(type, props = {}, ...children) {
  let localizedProps = props;
  if (props) {
    for (const key of LOCALIZED_PROPS) {
      if (typeof props[key] === "string") {
        if (localizedProps === props) localizedProps = { ...props };
        localizedProps[key] = localizeText(props[key]);
      }
    }
  }
  return React.createElement(type, localizedProps, ...children.map(localizeChild));
}
var hostDictionaries = Object.freeze({ zh: cn, en: en6 });
var HOST_LOCALES = Object.freeze(["zh", "en"]);

// src/client/types.ts
var EMPTY_CATALOGS = {
  models: [],
  agentPresets: [],
  permissionPresets: [],
  permissionDefaultPreset: ""
};

// src/shared/passive-reply.ts
var PASSIVE_REPLY_WINDOW_MS = Object.freeze({
  c2c: 60 * 60 * 1e3,
  /** 20261117 起由 5 分钟延长为 60 分钟。 */
  group: 60 * 60 * 1e3
});
var PASSIVE_REPLY_LIMIT = Object.freeze({
  c2c: 4,
  group: 5
});
var PASSIVE_REPLY_LIMIT_GROUP_ADMIN = 50;
var MAX_REPLIES_DEFAULT = PASSIVE_REPLY_LIMIT.group;
var MAX_REPLIES_CAP = PASSIVE_REPLY_LIMIT_GROUP_ADMIN;
var GROUP_ADMIN_ROLES = Object.freeze(["owner", "admin"]);

// src/shared/config-schema.ts
var CONFIG_GROUPS = [
  { id: "session", label: ["会话与模型", "Session & model"], desc: ["工作区、模型路由与权限预设", "Workspace, model routing & permission preset"] },
  { id: "access", label: ["接入与范围", "Access & scope"], desc: ["允许哪些群 / 用户、是否响应机器人", "Which groups / users are allowed, bot-to-bot replies"] },
  { id: "reply", label: ["消息与回复", "Messages & replies"], desc: ["回复格式、引用、上下文与全量回复策略", "Reply format, quoting, context & full-group policy"] },
  { id: "pacing", label: ["节奏与调优", "Pacing & tuning"], desc: ["冷却、分块、阈值与频次", "Cooldowns, chunking, thresholds & frequency"] },
  { id: "archive", label: ["归档", "Archive"], desc: ["消息与媒体落盘", "Message & media persistence"] },
  { id: "voice", label: ["语音与文件", "Voice & files"], desc: ["ASR / TTS、入站图片与文件内容识别", "ASR / TTS, inbound images & file ingestion"] },
  { id: "features", label: ["功能开关", "Feature toggles"], desc: ["欢迎语、审批按钮、记忆、撤回等", "Welcome, approval buttons, memory, recall & more"] },
  { id: "security", label: ["安全与权限", "Security & permissions"], desc: ["净化、SSRF、路径白名单、管理员", "Sanitization, SSRF, path whitelist, admins"] },
  { id: "advanced", label: ["高级 / 传输", "Advanced / transport"], desc: ["接口地址、体积上限等，通常无需修改", "API endpoints, size caps — normally leave as-is"] }
];
var ENUM_ARCHIVE_MEDIA = ["off", "image", "imageVideo", "all"];
var ENUM_QUOTE = ["off", "at", "all"];
var ENUM_VOICE = ["off", "note", "download", "asr", "stt"];
var ENUM_LOCALE = ["zh", "en"];
var ENUM_CHAT_MODE = ["agent", "direct"];
var CONFIG_FIELDS = [
  // ── 会话与模型 ──────────────────────────────────────────────────────────
  {
    key: "workspacePath",
    group: "session",
    type: "string",
    labelKey: "session.workspace",
    help: ["Agent 工作区绝对路径，留空使用宿主默认工作区。设置页有目录选择器可直接挑。", "Absolute path to the agent workspace; empty = host default. Use the directory picker in settings."],
    example: ["D:\\projects\\mybot（Windows）或 /home/me/agent（Linux）", "D:\\projects\\mybot (Windows) or /home/me/agent (Linux)"],
    notes: ["路径必须真实存在且可读写；填了不存在的目录会导致会话启动失败。留空最省心。", "The path must exist and be readable/writable; a bad path prevents the session from starting. Leave empty to be safe."]
  },
  {
    key: "chatMode",
    group: "session",
    type: "enum",
    options: ENUM_CHAT_MODE,
    labelKey: "session.chatMode",
    groupOnly: true,
    help: ["回复生成方式：agent=走 dsh Agent 会话（可用工具/审批/提问）；direct=直连模型、不建 dsh 会话，后台执行。仅按群配置可设。", "Reply engine: agent = dsh Agent session (tools, approvals, questions); direct = direct LLM call with no dsh session. Group-level only."],
    example: ['"agent"（默认）', '"agent" (default)'],
    notes: ["direct 模式下 dsh 工具、技能、审批按钮、提问转 QQ 不可用；上下文由插件自己保存，见 directHistoryMax。", "In direct mode dsh tools, skills, approval buttons and question bridging are unavailable. Context is stored by the plugin; see directHistoryMax."]
  },
  {
    key: "directHistoryMax",
    group: "session",
    type: "number",
    min: 0,
    max: 100,
    groupOnly: true,
    help: ["直连模式每个聊天保留的历史轮数。仅按群配置可设。", "How many past turns to keep per chat in direct mode. Group-level only."],
    example: ["20（默认）", "20 (default)"],
    notes: ["0=不带历史；调大增加 token 消耗。仅 chatMode=direct 生效。", "0 = no history. Larger values cost more tokens. Only used when chatMode=direct."]
  },
  {
    key: "hideInDshChat",
    group: "session",
    type: "boolean",
    help: ["QQ 会话回合结束后自动归档，不在 dsh 聊天列表里显示，下一条消息前自动恢复。", "Archive QQ sessions after each turn so they stay out of the dsh chat list; restored before the next message."],
    example: ["false（默认，正常显示）", "false (default, visible)"],
    notes: ["只影响 dsh 聊天列表的可见性，不影响 QQ 收发、上下文与记忆；改完即生效。开启后手动点开的历史会话仍可查看。", "Affects only dsh chat-list visibility, not QQ delivery, context or memory. Takes effect immediately; manually opened sessions remain readable."]
  },
  {
    key: "agentPreset",
    group: "session",
    type: "string",
    labelKey: "session.preset",
    help: ["Agent 预设 id，留空跟随宿主默认。可选值见设置页下拉。", "Agent preset id; empty = host default. See the dropdown in settings."],
    example: ["留空（默认）", "empty (default)"],
    notes: ["手填了下拉里没有的 id，会被宿主忽略或导致该会话加载失败，建议用下拉选。", "An id not in the dropdown is ignored or may break the session; prefer the dropdown."]
  },
  {
    key: "permissionPreset",
    group: "session",
    type: "string",
    help: ["工作区权限：会话的沙箱 + 审批权限预设 id，每个机器人独立。留空跟随宿主默认权限。设置页有下拉可直接选。", "Workspace permission: the sandbox + approval preset id for this bot's sessions. Empty = host default. Use the dropdown in settings."],
    example: ["workspace-write（默认，仅可在工作区内修改）", "workspace-write (default, write inside the workspace only)"],
    notes: ["常用取值：read-only=仅可查看；workspace-write=工作区内修改；danger-full-access=完全权限（不做审批）；auto=自动审查（实验性）。填了宿主不存在的 id 会让权限注入被跳过并回落到宿主默认。改完只对新建会话生效。", "Common values: read-only; workspace-write; danger-full-access (no approval prompts); auto (experimental review). An id the host does not know is skipped and falls back to the host default. Applies to new sessions only."]
  },
  {
    key: "model",
    group: "session",
    type: "string",
    labelKey: "session.model",
    help: ['显式模型路由，格式 "provider/model[:输出token上限]"，留空跟随默认模型。', 'Explicit model route, format "provider/model[:maxTokens]"; empty = default model.'],
    example: ["openai/gpt-4o:4096", "openai/gpt-4o:4096"],
    notes: ['缺少 "/" 或模型名写错会导致所有回复失败；冒号后是单次输出 token 上限，省略则用模型默认。', 'Missing "/" or a bad model name breaks all replies. The part after ":" is the max output tokens; omit to use the model default.']
  },
  {
    key: "secretEnv",
    group: "session",
    type: "string",
    help: ["环境变量名，运行时从该环境变量读取 AppSecret。一般留空（凭据已存 credentials.json）。", "Env var name to read AppSecret at runtime. Usually empty (credentials live in credentials.json)."],
    example: ["QQBOT_SECRET", "QQBOT_SECRET"],
    notes: ["填了变量名但系统里没有该环境变量，会导致启动时读不到密钥、连接失败。", "Naming a variable that does not exist makes startup fail to read the secret."]
  },
  // ── 接入与范围 ──────────────────────────────────────────────────────────
  {
    key: "allowC2c",
    group: "access",
    type: "boolean",
    help: ["是否处理单聊（私聊）消息。", "Whether to handle one-to-one (direct) messages."],
    example: ["true（默认，处理私聊）", "true (default, handle direct messages)"],
    notes: ["关闭后私聊消息被全部忽略，但群聊不受影响。", "Off ignores all direct messages; group chats are unaffected."]
  },
  {
    key: "allowGroups",
    group: "access",
    type: "string[]",
    help: ["允许响应的群 openid 列表。", "Group openids allowed to trigger replies."],
    example: ['["*"]（默认，所有群）或 ["<群openid>"]', '["*"] (default, all groups) or ["<group openid>"]'],
    notes: ['数组元素必须是字符串；["*"] 放行所有群，填错 openid 会让对应群静默不回复。', 'Elements must be strings. ["*"] allows all groups; a wrong openid silently silences that group.']
  },
  {
    key: "allowUsers",
    group: "access",
    type: "string[]",
    help: ["允许响应的用户 openid 列表。", "User openids allowed to trigger replies."],
    example: ['["*"]（默认，所有用户）', '["*"] (default, all users)'],
    notes: ["与 allowGroups 同时生效：两个列表都放行才会回复；openid 填错会导致该用户消息被忽略。", "Applied together with allowGroups: both must allow a message. A wrong openid silences that user."]
  },
  {
    key: "respondToBots",
    group: "access",
    type: "boolean",
    help: ["是否响应其它机器人发出的消息。默认关闭。", "Whether to reply to messages sent by other bots. Off by default."],
    example: ["false（默认，不响应机器人）", "false (default, ignore bots)"],
    notes: ["开启后其它机器人的消息也会触发回复，可能造成机器人之间互相刷屏、用量暴涨。", "On makes bots reply to each other, risking reply loops and a spike in usage."]
  },
  // ── 消息与回复 ──────────────────────────────────────────────────────────
  {
    key: "markdownReply",
    group: "reply",
    type: "boolean",
    help: ["回复是否用 QQ Markdown（msg_type=2）发送。开启则所有回复都用 Markdown，关闭则全部走纯文本。", "Whether replies are sent as QQ Markdown (msg_type=2). On sends every reply as Markdown; off sends everything as plain text."],
    example: ["true（默认，全部用 Markdown）", "true (default, all replies as Markdown)"],
    notes: ["被平台拒绝时自动降级纯文本，无需手动关闭。", "Rejected Markdown falls back to plain text automatically."]
  },
  {
    key: "streamReply",
    group: "reply",
    type: "boolean",
    help: ["单聊流式回复：模型边写边把正文推给 QQ，同一条气泡原地变长（打字机效果），写完自动收尾。", "Streaming replies in direct chat: the bot pushes text as the model writes, so one bubble grows in place like a typewriter, then finishes automatically."],
    example: ["true（默认，单聊流式）", "true (default, stream in direct chat)"],
    notes: ["平台只对单聊开放流式接口，群聊仍是一次性分片发送；超出单条上限（replyChunkChars）的部分会正常续发。一帧都没发成、平台未开通该能力、或入站消息超过 5 分钟时自动回退普通发送，内容不丢；连续失败两次会暂停 10 分钟再试。开启语音回复（ttsReply）时流式让位给语音。", "Only direct chat has the streaming API; groups still get one-shot chunks. Text beyond replyChunkChars continues as normal messages. If no frame lands, the capability is missing, or the inbound message is older than 5 minutes, it falls back to normal sending without losing content; two failures in a row pause streaming for 10 minutes. Streaming yields to a voice reply when ttsReply is on."]
  },
  {
    key: "quoteReply",
    group: "reply",
    type: "enum",
    options: ENUM_QUOTE,
    help: ["出站引用范围（仅群聊）。", "Outbound quote scope (groups only)."],
    example: ['"at"（默认，仅 @ 回复引用）', '"at" (default, quote @ replies only)'],
    notes: ["off=不引用；at=仅 @ 回复引用；all=每条回复都引用，视觉更啰嗦。填其它值会保存失败。", "off=none; at=@ replies only; all=quote every reply (more verbose). Other values fail validation."]
  },
  {
    key: "quoteMaxChars",
    group: "reply",
    type: "number",
    min: 20,
    max: 1e3,
    labelKey: "policy.quoteLimit",
    hintKey: "policy.quoteLimitHint",
    help: ["入站引用注入模型的被引用原文字数上限，超长截断。", "Max chars of quoted original text injected into the model; truncated if longer."],
    example: ["120（默认）", "120 (default)"],
    notes: ["调太小引用被截得看不懂，调太大增加 token 消耗；必须是 20–1000 的整数。", "Too small truncates quotes unintelligibly; too large costs more tokens. Must be an integer in 20–1000."]
  },
  {
    key: "groupFullReply",
    group: "reply",
    type: "boolean",
    help: ["群全量消息价值回复总开关：关闭后群内只响应 @ 与命令。", "Master switch for value-based replies to all group messages. Off = only @ mentions and commands."],
    example: ["true（默认，全量回复）", "true (default, reply to all)"],
    notes: ["这是控制 token 用量的关键开关；关闭后群里不 @ 机器人就不会收到回复。", "Key switch for token usage. When off, the bot stays silent unless @ mentioned or given a command."]
  },
  {
    key: "proactiveFallback",
    group: "reply",
    type: "boolean",
    help: ["当被动回复凭证失效时，是否降级为主动消息重发。", "Whether to fall back to a proactive message if the passive-reply credential expires."],
    example: ["false（默认，不降级）", "false (default, no fallback)"],
    notes: ["降级依赖主动消息额度，额度不足时同样会失败；开启前请确认配额充足。", "Fallback uses the proactive quota; it still fails when the quota is exhausted."]
  },
  {
    key: "typingIndicator",
    group: "reply",
    type: "boolean",
    help: ["单聊处理期间发送「正在输入」状态，回复发出后停止。", "Show a typing indicator during direct-chat processing."],
    example: ["true（默认，单聊显示）", "true (default, shown in direct chat)"],
    notes: ["平台只支持单聊的「正在输入」状态，在群聊里开启也无效。", "The platform only supports this in direct chat; enabling it in groups has no effect."]
  },
  {
    key: "sanitizeReplies",
    group: "reply",
    type: "boolean",
    help: ["剥离模型输出中的 system-reminder、<think> 等隐藏标签块，防内部内容泄漏。", "Strip hidden tags such as system-reminder / <think> from model output to prevent leaks."],
    example: ["true（默认，剥离）", "true (default, strip)"],
    notes: ["关闭后可能把内部提示词 / 标签原样发到群里；除非调试，建议保持开启。", "Off may leak internal prompts/tags into the group; keep on unless debugging."]
  },
  {
    key: "replyLocale",
    group: "reply",
    type: "enum",
    options: ENUM_LOCALE,
    help: ["发给 QQ 用户的回复文案语言。", "Language of reply text sent to QQ users."],
    example: ['"zh"（默认，中文）', '"zh" (default, Chinese)'],
    notes: ["只影响发给用户的回复语言，不影响设置页界面语言；填其它值会保存失败。", "Affects only replies to users, not the settings UI language. Other values fail validation."]
  },
  {
    key: "atContextMessages",
    group: "reply",
    type: "number",
    min: 0,
    max: 50,
    labelKey: "tune.atContext",
    hintKey: "tune.atContextHint",
    help: ["群内 @ 机器人时附带的最近消息条数。", "How many recent group messages to attach on @ mention."],
    example: ["2（默认）", "2 (default)"],
    notes: ["0=不附带历史；调太大每次 @ 都带一堆消息，显著增加 token，必须是 0–50 的整数。", "0=no history. Too large drags in many messages per @ and costs more tokens. Integer 0–50."]
  },
  {
    key: "groupBufferMax",
    group: "reply",
    type: "number",
    min: 0,
    max: 200,
    help: ["每个群的上下文缓冲最大条数。", "Max buffered context messages per group."],
    example: ["50（默认）", "50 (default)"],
    notes: ["调太大长群的内存占用与 token 都会上升；0=不缓存上下文。必须是 0–200 的整数。", "Too large raises memory and token cost in busy groups. 0=no context. Integer 0–200."]
  },
  // ── 节奏与调优 ──────────────────────────────────────────────────────────
  {
    key: "valueThreshold",
    group: "pacing",
    type: "number",
    min: 0,
    max: 10,
    labelKey: "tune.groupValueThreshold",
    hintKey: "tune.groupValueThresholdHint",
    help: ["全量回复的价值评分阈值：达到才回复。", "Value-score threshold for full-group replies."],
    example: ["5（默认）", "5 (default)"],
    notes: ["调高回复更少、更省 token；设 0 则几乎每条都回、用量激增。必须是 0–10 的整数。", "Higher = fewer replies and less token; 0 replies to nearly everything. Integer 0–10."]
  },
  {
    key: "groupCooldownMs",
    group: "pacing",
    type: "number",
    min: 0,
    max: 18e5,
    labelKey: "tune.minGroupInterval",
    hintKey: "tune.minGroupIntervalHint",
    help: ["同群两次全量回复的最小间隔（毫秒），@ 回复不受此限。", "Min interval between two full-group replies in ms; @ replies exempt."],
    example: ["60000（默认，1 分钟）", "60000 (default, 1 minute)"],
    notes: ["单位是毫秒（60000=1 分钟，上限 1800000=30 分钟）；调太小群内回复过于频繁，容易被平台限流。", "Unit is ms (60000=1 min, max 1800000=30 min). Too small spams replies and may hit rate limits."]
  },
  {
    key: "senderCooldownMs",
    group: "pacing",
    type: "number",
    min: 0,
    max: 18e5,
    labelKey: "tune.sameSenderInterval",
    hintKey: "tune.sameSenderIntervalHint",
    help: ["同一发送者两次被全量回复的最小间隔（毫秒）。", "Min interval between full-group replies to the same sender in ms."],
    example: ["30000（默认，30 秒）", "30000 (default, 30 seconds)"],
    notes: ["专门防单人刷屏；0=不限制同一人。单位毫秒，上限 1800000（30 分钟）。", "Prevents one person from spamming. 0=no limit. Unit ms, max 1800000 (30 min)."]
  },
  {
    key: "replyChunkChars",
    group: "pacing",
    type: "number",
    min: 200,
    max: 4e3,
    labelKey: "tune.chunkChars",
    hintKey: "tune.chunkCharsHint",
    help: ["单条回复的最大字符数，超长自动分条发送。", "Max chars per reply message; longer replies are split."],
    example: ["1000（默认）", "1000 (default)"],
    notes: ["太小会把回复拆成很多条刷屏，太大可能超过 QQ 单条消息长度上限被拒。必须是 200–4000 的整数。", "Too small splits replies into many messages; too large may exceed QQ's per-message limit. Integer 200–4000."]
  },
  {
    key: "maxRepliesPerMessage",
    group: "pacing",
    type: "number",
    min: 1,
    max: MAX_REPLIES_CAP,
    labelKey: "tune.maxReplies",
    hintKey: "tune.maxRepliesHint",
    help: ["单条用户消息最多触发几条回复。", "Max replies per user message."],
    example: ["5（默认）", "5 (default)"],
    notes: ["群默认上限 5 次；机器人为该群群主/管理员时平台放宽到 50 次（官方 20261117）；单聊每条消息固定 4 次。群内设为 ≥10 且机器人为该群群主/管理员时，助手会「边生成边发」分段提前发送（每段占 1 次）。填超过 50 会被校验拦下；调小可减少刷屏和用量。", "Groups default to 5; the platform raises the cap to 50 when the bot is the group owner/admin (official 2026-11-17 change). Direct chats are fixed at 4. In groups, a value ≥ 10 lets the bot send each finished section as it is written (when it is the group owner/admin), one reply slot per section. Values above 50 fail validation; lower values reduce spam and usage."]
  },
  {
    key: "quotaPerDay",
    group: "pacing",
    type: "number",
    min: 0,
    max: 1e5,
    labelKey: "quota.daily",
    hintKey: "quota.dailyHint",
    help: ["主动消息每日配额，超出后停止主动发送并告警。", "Daily proactive-message quota; stops sending with an alert when exceeded."],
    example: ["50（默认）", "50 (default)"],
    notes: ["只限制主动消息，被动回复不受影响；0=不限制（可能产生额外费用）。", "Limits proactive messages only; passive replies are unaffected. 0=unlimited (may cost more)."]
  },
  // ── 归档 ────────────────────────────────────────────────────────────────
  {
    key: "archiveEnabled",
    group: "archive",
    type: "boolean",
    help: ["是否开启消息本地归档（审计轨迹），写入 ~/.dsh/qqbot/archive/。", "Enable local message archiving (audit trail) under ~/.dsh/qqbot/archive/."],
    example: ["true（默认，开启）", "true (default, on)"],
    notes: ["关闭后不再写本地归档，历史消息无法追溯；开启会占用磁盘空间。", "Off stops archiving and loses the audit trail; on uses disk space."]
  },
  {
    key: "archiveMedia",
    group: "archive",
    type: "enum",
    options: ENUM_ARCHIVE_MEDIA,
    help: ["媒体保存级别。", "Media persistence level."],
    example: ['"off"（默认，仅文本）', '"off" (default, text only)'],
    notes: ["off=仅文本；image=含图片；imageVideo=含图片视频；all=全部文件（最占磁盘）。填其它值会保存失败。", "off=text only; image; imageVideo; all=every file (most disk). Other values fail validation."]
  },
  {
    key: "archiveRetentionMonths",
    group: "archive",
    type: "number",
    min: 0,
    max: 120,
    help: ["归档保留月数，0=永久保留。", "Archive retention in months; 0 = keep forever."],
    example: ["0（默认，永久保留）", "0 (default, keep forever)"],
    notes: ["设为 N 时只保留当前月及此前 N-1 个月，更早的归档在重启后自动清理且不可恢复；当月数据绝不会被删。", "Set to N to keep only the current month and N-1 prior months; older archives are pruned on restart and cannot be recovered. Current-month data is never deleted."]
  },
  // ── 语音与文件 ──────────────────────────────────────────────────────────
  {
    key: "multimodalInbound",
    group: "voice",
    type: "boolean",
    help: ["是否把入站图片 / 文件转发进会话，让模型「看」到内容。", "Forward inbound images / files into the session so the model can see them."],
    example: ["true（默认，转发）", "true (default, forward)"],
    notes: ["关闭后模型看不到图片 / 文件内容；开启会增加 token 消耗并依赖模型的多模态能力。", "Off hides image/file content from the model; on costs more tokens and needs model vision support."]
  },
  {
    key: "voiceTranscription",
    group: "voice",
    type: "enum",
    options: ENUM_VOICE,
    help: ["语音处理方式。", "Voice handling mode."],
    example: ['"note"（默认，注入说明占位）', '"note" (default, placeholder)'],
    notes: ["off=忽略；note=占位说明；download=下载注入 URL；asr=外部 ASR；stt=OpenAI 兼容 STT。选 asr/stt 须先配好对应服务，否则语音转写失败。", "off=ignore; note=placeholder; download=URL; asr=external; stt=OpenAI-compatible STT. asr/stt need their service configured first."]
  },
  {
    key: "asrEndpoint",
    group: "voice",
    type: "string",
    help: ["外部 ASR 服务地址（POST {url} → {text}），voiceTranscription=asr 时使用。", "External ASR endpoint (POST {url} → {text}), used when voiceTranscription=asr."],
    example: ["https://asr.example.com/transcribe", "https://asr.example.com/transcribe"],
    notes: ["地址不可达或返回格式不符会导致语音处理失败；仅 asr 模式生效，其它模式可留空。", "An unreachable endpoint or bad response breaks voice processing. Only used in asr mode."]
  },
  {
    key: "sttBaseUrl",
    group: "voice",
    type: "string",
    help: ["STT 服务 Base URL（OpenAI 兼容），voiceTranscription=stt 时使用。", "STT service base URL (OpenAI-compatible), used when voiceTranscription=stt."],
    example: ["https://api.openai.com/v1", "https://api.openai.com/v1"],
    notes: ["须为 OpenAI 兼容的 /audio/transcriptions 服务根地址；填错会导致转写鉴权或连接失败。", "Must be an OpenAI-compatible /audio/transcriptions base; a wrong URL breaks transcription."]
  },
  {
    key: "sttApiKey",
    group: "voice",
    type: "string",
    help: ["STT 服务 API Key（Bearer），voiceTranscription=stt 时使用。", "STT service API key (Bearer), used when voiceTranscription=stt."],
    example: ["sk-xxxxxxxx", "sk-xxxxxxxx"],
    notes: ["密钥错误会鉴权失败、语音转不出文字；本地 STT 服务若无需密钥可留空。", "A wrong key fails auth and yields no transcript; leave empty for keyless local STT."]
  },
  {
    key: "sttModel",
    group: "voice",
    type: "string",
    help: ["STT 模型名。", "STT model name."],
    example: ["whisper-1（默认）", "whisper-1 (default)"],
    notes: ["模型名在服务里不存在会导致转写失败；仅 stt 模式生效。", "A model name missing from the service breaks transcription. Only used in stt mode."]
  },
  {
    key: "ttsReply",
    group: "voice",
    type: "boolean",
    help: ["单聊回复自动转语音（文字→TTS→语音气泡）；合成失败回退文字。", "Convert direct-chat replies to speech; falls back to text on synthesis failure."],
    example: ["false（默认，不转语音）", "false (default, text only)"],
    notes: ["只对单聊生效；语音服务未配置时合成失败，会自动回退成文字，不影响正常回复。", "Direct chat only. If TTS is unconfigured, synthesis fails and falls back to text."]
  },
  {
    key: "ttsBaseUrl",
    group: "voice",
    type: "string",
    help: ["TTS 服务 Base URL（OpenAI 兼容 /audio/speech）。", "TTS service base URL (OpenAI-compatible /audio/speech)."],
    example: ["https://api.openai.com/v1", "https://api.openai.com/v1"],
    notes: ["须为 OpenAI 兼容的服务根地址；填错会导致语音合成失败并回退文字。ttsReply=true 时需配置。", "Must be an OpenAI-compatible base; a wrong URL breaks synthesis and falls back to text. Needed when ttsReply=true."]
  },
  {
    key: "ttsApiKey",
    group: "voice",
    type: "string",
    help: ["TTS 服务 API Key（Bearer）。", "TTS service API key (Bearer)."],
    example: ["sk-xxxxxxxx", "sk-xxxxxxxx"],
    notes: ["密钥错误会合成失败并回退文字；本地无需密钥的服务可留空。", "A wrong key breaks synthesis and falls back to text; leave empty for keyless services."]
  },
  {
    key: "ttsModel",
    group: "voice",
    type: "string",
    help: ["TTS 模型名。", "TTS model name."],
    example: ["tts-1（默认）", "tts-1 (default)"],
    notes: ["模型名在服务里不存在会合成失败并回退文字。", "A model name missing from the service breaks synthesis and falls back to text."]
  },
  {
    key: "ttsVoice",
    group: "voice",
    type: "string",
    help: ["TTS 发音人（voice 参数）。", "TTS voice parameter."],
    example: ["alloy（默认）", "alloy (default)"],
    notes: ["发音人不存在通常会回退默认音色；可选值取决于所使用的 TTS 服务。", "An unknown voice usually falls back to the default timbre; options depend on the TTS service."]
  },
  {
    key: "fileIngestion",
    group: "voice",
    type: "boolean",
    help: ["收到文本类文件（txt/md/json/csv/代码等）时下载并截取内容注入模型。", "Download and inject text files (txt/md/json/csv/code) into the model context."],
    example: ["true（默认，读取文本）", "true (default, read text)"],
    notes: ["只处理文本类文件，二进制文件会被跳过；读取大文件会截取片段并增加 token。", "Only text files are read; binaries are skipped. Large files are truncated and cost tokens."]
  },
  {
    key: "forceVerifyImage",
    group: "voice",
    type: "boolean",
    help: ["发图时强制先走平台的图片校验再发送，用于图片被平台判违规而拒发的场景。", "Verify images with the platform before sending, for cases where QQ rejects an image as non-compliant."],
    example: ["false（默认，直接发）", "false (default, send directly)"],
    notes: ["开启后每张图多一次校验请求，发送会略慢；只在图片经常被判违规时才需要。", "On adds one verification request per image (slightly slower); only needed when images are often rejected."]
  },
  // ── 功能开关 ────────────────────────────────────────────────────────────
  {
    key: "approvalButtons",
    group: "features",
    type: "boolean",
    help: ["AI 请求敏感操作时发送「允许 / 拒绝」按钮消息，点击回调回传决定。", "Send Allow/Deny button messages when the AI requests a sensitive action."],
    example: ["true（默认，发按钮）", "true (default, send buttons)"],
    notes: ["关闭后敏感操作不再发确认按钮；保持开启可避免 AI 误操作未经你确认。", "Off stops confirmation buttons for sensitive actions; keep on to avoid unconfirmed AI actions."]
  },
  {
    key: "welcomeEnabled",
    group: "features",
    type: "boolean",
    help: ["入群 / 加好友欢迎语开关。", "Enable welcome messages on group join / friend add."],
    example: ["true（默认，开启）", "true (default, on)"],
    notes: ["关闭后新成员入群 / 加好友不再发欢迎语；欢迎语内容见 welcomeMessage。", "Off stops welcome messages. The text is set by welcomeMessage."]
  },
  {
    key: "welcomeMessage",
    group: "features",
    type: "string",
    help: ["欢迎语模板，{nick} 会替换为新成员昵称。", "Welcome message template; {nick} is replaced with the nickname."],
    example: ["欢迎 {nick} 加入群聊！", "Welcome {nick} to the group!"],
    notes: ["留空则不发送；{nick} 之外的占位符不会替换，会原样显示。需 welcomeEnabled=true 才生效。", "Empty sends nothing. Placeholders other than {nick} stay literal. Needs welcomeEnabled=true."]
  },
  {
    key: "reactionRecall",
    group: "features",
    type: "boolean",
    help: ["用户用 🗑️ 表情回应机器人消息时撤回它。", "Recall a bot message when a user reacts to it with 🗑️."],
    example: ["true（默认，开启）", "true (default, on)"],
    notes: ["只能撤回机器人自己发的消息；机器人对该消息无撤回权限时操作会失败。", "Only the bot's own messages can be recalled; it fails without recall permission."]
  },
  {
    key: "bannedWords",
    group: "features",
    type: "string[]",
    help: ["群消息命中这些词时撤回并跳过回复（敏感词过滤）。", "Recall the message and skip replying when it contains any of these words."],
    example: ['["广告", "刷单"]（默认空数组 []）', '["spam", "scam"] (default empty [])'],
    notes: ["按子串匹配，命中即撤回且不调用 AI；词太短可能误伤正常消息，词表默认 []。", "Substring match: a hit is recalled with no AI call. Too-short words cause false positives. Default []."]
  },
  {
    key: "memoryEnabled",
    group: "features",
    type: "boolean",
    help: ["每聊天开启长期记忆（跨 /new 保留上下文）。", "Enable per-chat long-term memory (context survives /new)."],
    example: ["true（默认，开启）", "true (default, on)"],
    notes: ["关闭后每次 /new 都丢失上下文；开启会增加每轮记忆读取的 token。", "Off loses context on every /new; on adds memory-reading tokens each turn."]
  },
  {
    key: "guildMessageEvents",
    group: "features",
    type: "boolean",
    help: ["订阅频道私域全量消息事件 MESSAGE_CREATE。", "Subscribe to private-domain channel MESSAGE_CREATE events."],
    example: ["false（默认，关闭）", "false (default, off)"],
    notes: ["需私域权限；无权限却开启会导致 WebSocket 鉴权失败掉线，改动此值会强制重连。非私域机器人务必保持关闭。", "Requires private-domain permission. Enabling without it breaks the WebSocket auth and forces a reconnect. Keep off for public bots."]
  },
  {
    key: "forumEvents",
    group: "features",
    type: "boolean",
    help: ["订阅频道论坛事件 FORUM_*（用于新帖自动回帖与评论 @ 回复）。", "Subscribe to channel FORUM_* events (powers auto-reply to new posts and @mentions)."],
    example: ["false（默认，关闭）", "false (default, off)"],
    notes: ["需私域权限并开通论坛；无权限开启会掉线，改动此值会强制重连。非私域机器人务必保持关闭。", "Requires private-domain permission and forum access. Enabling without them breaks the connection and forces a reconnect."]
  },
  // ── 安全与权限 ──────────────────────────────────────────────────────────
  {
    key: "ssrfGuard",
    group: "security",
    type: "boolean",
    help: ["媒体 URL SSRF 防护：拒绝请求内网 / 保留地址。", "SSRF guard for media URLs: reject private / reserved addresses."],
    example: ["true（默认，开启防护）", "true (default, guard on)"],
    notes: ["关闭后媒体 URL 可能请求到内网地址，有 SSRF 安全风险；建议始终开启。", "Off lets media URLs reach internal addresses (SSRF risk). Keep it on."]
  },
  {
    key: "localPathWhitelist",
    group: "security",
    type: "boolean",
    help: ["本地路径白名单：qqbot_send_* 工具只能发送工作区 / 数据目录内的文件。", "Restrict qqbot_send_* tools to files inside the workspace / data directory."],
    example: ["false（默认，不限制）", "false (default, unrestricted)"],
    notes: ["开启后发送工作区外的文件会被拒绝；若 AI 总报「路径不在白名单」，可关闭或把文件移进工作区。", "On rejects files outside the workspace. If AI reports 'path not whitelisted', turn it off or move the file in."]
  },
  {
    key: "permissionInjection",
    group: "security",
    type: "boolean",
    help: ["「对话权限」注入：把 _default.md 包成指令块注入 prompt 顶部。", "Inject the conversation-permission block (_default.md) at the top of the prompt."],
    example: ["true（默认，注入）", "true (default, inject)"],
    notes: ["关闭后不再注入权限指令，AI 行为约束减弱；一般保持开启。", "Off skips the permission block and weakens AI constraints. Keep it on."]
  },
  {
    key: "permissionAdmins",
    group: "security",
    type: "string[]",
    help: ["权限管理员 openid 白名单。", "Permission-admin openid whitelist."],
    example: ['[]（默认，不设限）或 ["<用户openid>"]', '[] (default, no restriction) or ["<user openid>"]'],
    notes: ['空数组=不设限；["*"]=所有人都是管理员；填入具体 openid 则仅这些人拥有管理员权限。', 'Empty = no restriction; ["*"] = everyone is an admin; specific openids restrict admin rights to those users.']
  },
  // ── 高级 ───────────────────────────────────────────────────────────────
  {
    key: "archiveMediaMaxImageMB",
    group: "advanced",
    type: "number",
    min: 1,
    max: 512,
    help: ["归档单张图片体积上限 MB。需重启生效。", "Max archived image size in MB. Requires restart."],
    example: ["8（默认）", "8 (default)"],
    notes: ["超过上限的图片不归档，只保留记录；必须是 1–512 的整数。改完需重启宿主才生效。", "Oversized images are not archived (record only). Integer 1–512. Restart the host to apply."]
  },
  {
    key: "archiveMediaMaxVideoMB",
    group: "advanced",
    type: "number",
    min: 1,
    max: 2048,
    help: ["归档单个视频体积上限 MB。需重启生效。", "Max archived video size in MB. Requires restart."],
    example: ["64（默认）", "64 (default)"],
    notes: ["超过上限的视频不归档，只保留记录；必须是 1–2048 的整数。改完需重启宿主才生效。", "Oversized videos are not archived (record only). Integer 1–2048. Restart the host to apply."]
  },
  {
    key: "archiveMediaMaxFileMB",
    group: "advanced",
    type: "number",
    min: 1,
    max: 1024,
    help: ["归档其它文件体积上限 MB。需重启生效。", "Max archived file size in MB. Requires restart."],
    example: ["32（默认）", "32 (default)"],
    notes: ["超过上限的文件不归档，只保留记录；必须是 1–1024 的整数。改完需重启宿主才生效。", "Oversized files are not archived (record only). Integer 1–1024. Restart the host to apply."]
  },
  {
    key: "scheduleMaxPerChat",
    group: "advanced",
    type: "number",
    min: 0,
    max: 500,
    help: ["每个群 / 单聊允许的定时消息条数上限。", "Max scheduled messages per chat."],
    example: ["15（默认）", "15 (default)"],
    notes: ["达到上限后无法再新建定时任务；0=不限。必须是 0–500 的整数。", "No new schedules once the cap is hit; 0=unlimited. Integer 0–500."]
  },
  {
    key: "groupOverrides",
    group: "advanced",
    type: "object",
    help: ["按群覆盖配置：群 openid → 覆盖字段对象。仅允许聊天行为子集，缺省键跟随机器人默认。", "Per-group overrides: group openid → override object. Only a subset of chat fields; unset keys follow bot defaults."],
    example: ['{"123456": {"groupFullReply": false, "valueThreshold": 8}}', '{"123456": {"groupFullReply": false, "valueThreshold": 8}}'],
    notes: ["只可写允许的聊天字段（如 groupFullReply / valueThreshold / bannedWords 等），写其它字段会校验报错；openid 填错则该群不生效。", "Only approved chat fields are allowed (e.g. groupFullReply / valueThreshold / bannedWords); other fields fail validation, and a wrong openid has no effect."]
  }
];
var GROUP_OVERRIDE_FIELDS = [
  "chatMode",
  "directHistoryMax",
  "groupFullReply",
  "valueThreshold",
  "groupCooldownMs",
  "senderCooldownMs",
  "atContextMessages",
  "replyChunkChars",
  "maxRepliesPerMessage",
  "markdownReply",
  "memoryEnabled",
  "bannedWords"
];
var isPlainObject = (v) => typeof v === "object" && v !== null && !Array.isArray(v);
function syntaxDetail(text, error) {
  const message = error instanceof Error ? error.message : String(error);
  const posMatch = /position\s+(\d+)/i.exec(message);
  if (posMatch) {
    const pos = Math.min(Number(posMatch[1]), text.length);
    const before = text.slice(0, pos);
    const line = before.split("\n").length;
    const col = pos - before.lastIndexOf("\n");
    return `line ${line}, column ${col}: ${message}`;
  }
  return message;
}
function checkType(value, meta) {
  switch (meta.type) {
    case "string":
      return typeof value === "string" ? null : "type";
    case "number":
      if (typeof value !== "number" || !Number.isSafeInteger(value)) return "type";
      if (meta.min !== void 0 && value < meta.min || meta.max !== void 0 && value > meta.max) return "range";
      return null;
    case "boolean":
      return typeof value === "boolean" ? null : "type";
    case "string[]":
      return Array.isArray(value) && value.every((v) => typeof v === "string") ? null : "type";
    case "enum":
      return typeof value === "string" && meta.options?.includes(value) ? null : "enum";
    case "object":
      return isPlainObject(value) ? null : "type";
    case "object[]":
      return Array.isArray(value) && value.every(isPlainObject) ? null : "type";
  }
}
function expectText(meta, lang) {
  const zh6 = meta.type === "string[]" ? "字符串数组" : meta.type === "boolean" ? "布尔值 true/false" : meta.type === "number" ? "整数" : meta.type === "object" ? "对象" : meta.type === "object[]" ? "对象数组" : meta.type === "enum" ? "枚举值" : "字符串";
  const en7 = meta.type === "string[]" ? "array of strings" : meta.type === "boolean" ? "boolean true/false" : meta.type === "number" ? "integer" : meta.type === "object" ? "object" : meta.type === "object[]" ? "array of objects" : meta.type === "enum" ? "enum value" : "string";
  return lang === 0 ? zh6 : en7;
}
function checkOverrides(value, issues) {
  for (const [openid, raw] of Object.entries(value)) {
    if (!isPlainObject(raw)) {
      issues.push({ code: "override", path: `groupOverrides.${openid}`, detail: "object" });
      continue;
    }
    for (const [field2, val2] of Object.entries(raw)) {
      if (!GROUP_OVERRIDE_FIELDS.includes(field2)) {
        issues.push({ code: "unknown", path: `groupOverrides.${openid}.${field2}` });
        continue;
      }
      const meta = CONFIG_FIELDS.find((m) => m.key === field2);
      if (!meta) continue;
      const code = checkType(val2, meta);
      if (code) issues.push({ code, path: `groupOverrides.${openid}.${field2}` });
    }
  }
}
function parseAndValidate(text) {
  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch (error) {
    return { ok: false, value: void 0, issues: [{ code: "syntax", path: "", detail: syntaxDetail(text, error) }] };
  }
  if (!isPlainObject(parsed)) {
    return { ok: false, value: void 0, issues: [{ code: "notObject", path: "" }] };
  }
  const value = parsed;
  const issues = [];
  const known = new Set(CONFIG_FIELDS.filter((m) => !m.groupOnly).map((m) => m.key));
  for (const key of Object.keys(value)) {
    if (!known.has(key)) issues.push({ code: "unknown", path: key });
  }
  for (const meta of CONFIG_FIELDS) {
    if (meta.groupOnly || !(meta.key in value)) continue;
    const code = checkType(value[meta.key], meta);
    if (code) issues.push({ code, path: meta.key, detail: typeDetail(meta) });
  }
  if (isPlainObject(value.groupOverrides)) checkOverrides(value.groupOverrides, issues);
  return { ok: true, value, issues };
}
function typeDetail(meta) {
  if (meta.type === "enum") return meta.options?.join(" | ") ?? "";
  if (meta.type === "number") return `[${meta.min ?? "-∞"}, ${meta.max ?? "∞"}]`;
  return "";
}
var CONFIG_FIELD_KEYS = CONFIG_FIELDS.filter((f) => !f.groupOnly).map((f) => f.key);

// src/client/meta.ts
function fieldLabels() {
  const out = {};
  for (const f of CONFIG_FIELDS) if (f.labelKey) out[f.key] = t(f.labelKey);
  return out;
}
function fieldHelp() {
  const out = {};
  for (const f of CONFIG_FIELDS) if (f.hintKey) out[f.key] = t(f.hintKey);
  return out;
}
function switchDefs() {
  return [
    {
      key: "groupFullReply",
      label: t("policy.fullGroupReply"),
      desc: t("policy.fullGroupReplyHint"),
      def: true
    },
    {
      key: "respondToBots",
      label: t("policy.respondBots"),
      desc: t("policy.respondBotsHint"),
      def: false
    },
    // archiveEnabled / memoryEnabled / fileIngestion 已从界面移除（默认常开，仅 bots.json 可配）——
    // 见本文件顶部注释；配置解析与默认值仍在 shared/config.ts 与 store-file.ts 中保留。
    {
      key: "approvalButtons",
      label: t("feature.buttonApproval"),
      desc: t("feature.buttonApprovalHint"),
      def: true
    },
    {
      key: "ssrfGuard",
      label: t("feature.ssrfGuard"),
      desc: t("feature.ssrfGuardHint"),
      def: true
    }
    // forceVerifyImage（发图前先让平台做一次违规校验）同样只保留在 bots.json：
    // 它是"图片老被平台拒发"时的应急开关，日常没人需要，放界面上只会让人犹豫该不该开。
  ];
}
var COOLDOWN_OPTIONS = [0, 1e4, 3e4, 6e4, 12e4, 3e5, 6e5, 18e5];
function cooldownLabel(ms) {
  if (ms === 0) return t("common.unlimited");
  if (ms % 6e4 === 0 && ms >= 6e4) return fmt("unit.minutes", ms / 6e4);
  return fmt("unit.seconds", ms / 1e3);
}

// src/client/glyphs.tsx
function QqLogoGlyph() {
  return h(
    "svg",
    { viewBox: "0 0 24 24", focusable: "false", "aria-hidden": "true" },
    h("path", {
      fill: "currentColor",
      d: "M21.395 15.035a40 40 0 0 0-.803-2.264l-1.079-2.695c.001-.032.014-.562.014-.836C19.526 4.632 17.351 0 12 0S4.474 4.632 4.474 9.241c0 .274.013.804.014.836l-1.08 2.695a39 39 0 0 0-.802 2.264c-1.021 3.283-.69 4.643-.438 4.673.54.065 2.103-2.472 2.103-2.472 0 1.469.756 3.387 2.394 4.771-.612.188-1.363.479-1.845.835-.434.32-.379.646-.301.778.343.578 5.883.369 7.482.189 1.6.18 7.14.389 7.483-.189.078-.132.132-.458-.301-.778-.483-.356-1.233-.646-1.846-.836 1.637-1.384 2.393-3.302 2.393-4.771 0 0 1.563 2.537 2.103 2.472.251-.03.581-1.39-.438-4.673"
    })
  );
}
function FolderGlyph() {
  return h(
    "svg",
    { viewBox: "0 0 24 24", focusable: "false", "aria-hidden": "true" },
    h("path", {
      fill: "currentColor",
      d: "M3 6.5A1.5 1.5 0 0 1 4.5 5h4.1c.47 0 .91.22 1.2.6L11 7h8.5A1.5 1.5 0 0 1 21 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5v-11Z"
    })
  );
}
function FolderUpGlyph() {
  return h(
    "svg",
    { viewBox: "0 0 24 24", focusable: "false", "aria-hidden": "true" },
    h("path", {
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      d: "M11 19l-7-7 7-7M4 12h16"
    })
  );
}
function QqBotGlyph(props) {
  const dim = typeof props.size === "number" ? `${props.size}px` : "1em";
  return h(
    "svg",
    {
      viewBox: "0 0 24 24",
      width: dim,
      height: dim,
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 1.7,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      focusable: "false",
      "aria-hidden": "true",
      className: props.className
    },
    h("circle", { cx: 12, cy: 2.9, r: 1.1, fill: "currentColor", stroke: "none" }),
    h("line", { x1: 12, y1: 4, x2: 12, y2: 6.2 }),
    h("rect", { x: 4.5, y: 6, width: 15, height: 13, rx: 4.5 }),
    h("circle", { cx: 9.5, cy: 12.2, r: 1.5, fill: "currentColor", stroke: "none" }),
    h("circle", { cx: 14.5, cy: 12.2, r: 1.5, fill: "currentColor", stroke: "none" }),
    h("path", { d: "M9.4 15.2 Q12 17.2 14.6 15.2", strokeWidth: 1.5 })
  );
}

// src/client/ui.tsx
var React2 = __toESM(require("react"), 1);

// src/shared/time.ts
var SHANGHAI_TZ = "Asia/Shanghai";
var SHANGHAI_OFFSET_MS = 8 * 60 * 60 * 1e3;

// src/client/ui.tsx
function StateLabel(props) {
  return h(
    "span",
    { className: "qbot-stateLabel" },
    h("span", { className: "qbot-stateDot", "data-tone": props.tone }),
    props.text
  );
}
function Field(props, children) {
  return h(
    "label",
    { className: "qbot-field" },
    h("span", { className: "qbot-fieldLabel" }, props.label),
    children
  );
}
function TextInput(props) {
  return h("input", { className: "qbot-input", ...props });
}
function TextArea(props) {
  return h("textarea", { className: "qbot-textarea", ...props });
}
function SettingRow(props) {
  return h(
    "div",
    { className: `qbot-settingRow${props.wide ? " is-wide" : ""}`, key: props.rowKey },
    h(
      "div",
      { className: "qbot-settingCopy" },
      h("span", { className: "qbot-settingTitle" }, props.label),
      // 说明可省略：一行自解释的配置不该再占一行废话（审核配置页就是这么用的）。
      props.desc ? h("span", { className: "qbot-settingDesc" }, props.desc) : null
    ),
    h("div", { className: `qbot-settingControl${props.wide ? " is-wide" : ""}` }, props.control)
  );
}
function useCountdown(activeKey, seconds, onExpire) {
  const [left, setLeft] = React2.useState(0);
  React2.useEffect(() => {
    if (!activeKey) {
      setLeft(0);
      return;
    }
    let remain = seconds;
    setLeft(remain);
    const id = setInterval(() => {
      remain -= 1;
      if (remain <= 0) {
        clearInterval(id);
        setLeft(0);
        onExpire();
        return;
      }
      setLeft(remain);
    }, 1e3);
    return () => clearInterval(id);
  }, [activeKey, seconds]);
  return left;
}
function countdownBadge(left) {
  return h("span", { className: "qbot-noticeCount", key: "countdown" }, `${left}s`);
}
function errText(err) {
  if (err == null) return t("common.unknownError");
  if (typeof err === "string") return err;
  if (typeof err === "object") {
    const envelope = err;
    if (envelope.ok === false && envelope.error != null && envelope.error !== err) {
      return errText(envelope.error);
    }
    const e = err;
    if (typeof e.message === "string" && e.message) return e.message;
    if (typeof e.code === "string" && e.code) return e.code;
    try {
      const json = JSON.stringify(err);
      if (json && json !== "{}") return json;
    } catch {
    }
  }
  return String(err);
}
var val = (res) => res && typeof res === "object" ? res.value ?? res.data : void 0;
function formatTime(raw) {
  let ts;
  if (typeof raw === "number") ts = raw;
  else if (typeof raw === "string" && raw) ts = Date.parse(raw);
  else return "—";
  if (Number.isNaN(ts)) return typeof raw === "string" ? raw : "—";
  return new Date(ts).toLocaleString(void 0, { timeZone: SHANGHAI_TZ });
}
function formatRemaining(ms) {
  const total = Math.max(0, Math.ceil(ms / 1e3));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}
var BUILT_IN_PRESET_LABELS = {
  standard: "session.presetStandard",
  ptc: "session.presetPtc",
  minimal: "session.presetMinimal",
  cordis: "session.presetCordis"
};
var presetOptions = (list) => [
  { value: "", label: t("session.followHostDefault") },
  ...list.filter((p) => p && typeof p.id === "string" && p.id).map((p) => {
    const label = typeof p.label === "string" && p.label ? p.label : p.id;
    const key = BUILT_IN_PRESET_LABELS[p.id];
    return { value: p.id, label: key && label === p.id ? t(key) : label };
  })
];
var BUILT_IN_PERMISSION_LABELS = {
  "read-only": "session.permissionReadOnly",
  "workspace-write": "session.permissionWorkspaceWrite",
  "danger-full-access": "session.permissionFullAccess",
  auto: "session.permissionAuto"
};
var permissionOptions = (list, defaultPreset) => {
  const source = list && list.length > 0 ? list : [
    { id: "read-only", label: "read-only" },
    { id: "workspace-write", label: "workspace-write" },
    { id: "danger-full-access", label: "danger-full-access" }
  ];
  const resolved = source.filter((p) => p && typeof p.id === "string" && p.id);
  const labelOf = (p) => {
    const label = typeof p.label === "string" && p.label ? p.label : p.id;
    const key = BUILT_IN_PERMISSION_LABELS[p.id];
    return key && label === p.id ? t(key) : label;
  };
  const current = resolved.find((p) => p.id === defaultPreset);
  const followLabel = current ? `${t("session.followHostDefault")}（${labelOf(current)}）` : t("session.followHostDefault");
  return [
    { value: "", label: followLabel },
    ...resolved.map((p) => ({ value: p.id, label: labelOf(p) }))
  ];
};
function editRow(label, hint, control) {
  return h(
    "div",
    { className: "qbot-editRow", title: hint || void 0 },
    h("span", { className: "qbot-editLabel" }, label),
    control,
    h("span", { className: "qbot-editHint" }, hint)
  );
}
var confirmDispatcher = null;
function confirmDlg(opts) {
  if (typeof confirmDispatcher !== "function") {
    return Promise.resolve(window.confirm(opts.message));
  }
  return new Promise((resolve) => confirmDispatcher({ ...opts, resolve }));
}
function ConfirmHost() {
  const [pending, setPending] = React2.useState(null);
  React2.useEffect(() => {
    confirmDispatcher = (opts) => setPending(opts);
    return () => {
      confirmDispatcher = null;
    };
  }, []);
  React2.useEffect(() => {
    if (!pending) return;
    const onKey = (ev) => {
      if (ev.key !== "Escape") return;
      ev.stopPropagation();
      setPending((cur) => {
        cur?.resolve(false);
        return null;
      });
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [pending !== null]);
  if (!pending) return null;
  const done = (ok) => {
    setPending(null);
    pending.resolve(ok);
  };
  return h(
    "div",
    { className: "qbot-confirmOverlay", role: "alertdialog", "aria-modal": "true", "aria-label": t("common.confirmTitle") },
    h(
      "div",
      { className: "qbot-confirmBox" },
      h("div", { className: "qbot-confirmMsg" }, pending.message),
      h(
        "div",
        { className: "qbot-confirmFoot" },
        h(
          "button",
          { type: "button", className: "qbot-btn", onClick: () => done(false) },
          pending.cancelLabel ?? t("common.cancel")
        ),
        h("button", {
          type: "button",
          autoFocus: true,
          className: `qbot-btn ${pending.danger ? "qbot-btnDanger" : "qbot-btnPrimary"}`,
          onClick: () => done(true)
        }, pending.confirmLabel ?? t(pending.danger ? "common.confirmDelete" : "common.ok"))
      )
    )
  );
}

// src/client/group-info.ts
var React3 = __toESM(require("react"), 1);
var GROUP_INFO_CACHE = /* @__PURE__ */ new Map();
var groupInfoCacheKey = (appId, openid) => `${appId}:${openid}`;
function useGroupInfos(rpcCall, appId, ids, limit = 30) {
  const [map, setMap] = React3.useState({});
  const idsKey = ids.join("\0");
  React3.useEffect(() => {
    let alive = true;
    const collect = () => {
      const next = {};
      for (const id of ids) {
        const info = GROUP_INFO_CACHE.get(groupInfoCacheKey(appId, id));
        if (info) next[id] = info;
      }
      if (alive) setMap(next);
    };
    const missing = ids.filter((id) => !GROUP_INFO_CACHE.has(groupInfoCacheKey(appId, id)));
    if (!missing.length) {
      if (ids.length) collect();
      else setMap({});
      return;
    }
    void Promise.all(missing.slice(0, limit).map(async (id) => {
      const key = groupInfoCacheKey(appId, id);
      try {
        const res = await rpcCall("platform.group.info", { ...appId ? { appId } : {}, groupOpenid: id });
        if (res.ok) GROUP_INFO_CACHE.set(key, val(res) ?? {});
      } catch {
      }
      if (!GROUP_INFO_CACHE.has(key)) GROUP_INFO_CACHE.set(key, {});
    })).then(collect);
    return () => {
      alive = false;
    };
  }, [idsKey, rpcCall, appId, limit]);
  return map;
}

// src/client/add-bot-view.tsx
var React4 = __toESM(require("react"), 1);
function AddBotView(props) {
  const { rpcCall, setNotice, onBotReady, onBack } = props;
  const [addTab, setAddTab] = React4.useState("qr");
  const [qr, setQr] = React4.useState(null);
  const [manual, setManual] = React4.useState({ appId: "", appSecret: "" });
  const [now, setNow] = React4.useState(Date.now());
  const pollRef = React4.useRef(null);
  React4.useEffect(() => {
    if (qr?.status !== "pending") return void 0;
    const timer = setInterval(() => setNow(Date.now()), 1e3);
    return () => clearInterval(timer);
  }, [qr?.status, qr?.expiresAt]);
  React4.useEffect(() => () => {
    if (pollRef.current) clearInterval(pollRef.current);
  }, []);
  const startQr = async () => {
    setNotice("");
    const res = await rpcCall("qr.start");
    const snap = res.ok ? val(res) : { status: "failure", error: errText(res.error) };
    setQr(snap);
    if (snap.status === "pending" || snap.status === "success") {
      if (pollRef.current) clearInterval(pollRef.current);
      pollRef.current = setInterval(async () => {
        const state = await rpcCall("qr.state");
        const current = state.ok ? val(state) : { status: "failure" };
        setQr(current);
        if (current.status === "success" || current.status === "failure" || current.status === "idle") {
          if (pollRef.current) clearInterval(pollRef.current);
          pollRef.current = null;
          if (current.status === "success") {
            setNotice(fmt("notice.qrLinked", current.appId ?? ""));
            await onBotReady(current.appId ?? "");
          }
        }
      }, 2e3);
    }
  };
  const cancelQr = async () => {
    if (pollRef.current) clearInterval(pollRef.current);
    pollRef.current = null;
    const res = await rpcCall("qr.cancel");
    setQr(res.ok ? val(res) : null);
  };
  const saveManual = async () => {
    setNotice("");
    const res = await rpcCall("credentials.save", manual);
    if (res.ok) {
      const appId = val(res)?.appId || manual.appId;
      setManual({ appId: "", appSecret: "" });
      setNotice(fmt("notice.credentialsSaved", appId));
      await onBotReady(appId);
    } else {
      setNotice(fmt("notice.saveFailedPrefix", errText(res.error)));
    }
  };
  const QR_DURATION_MS = 3 * 6e4;
  const qrRemaining = qr?.status === "pending" && qr?.expiresAt ? Math.max(0, qr.expiresAt - now) : 0;
  const qrProgress = Math.round(Math.min(1, qrRemaining / QR_DURATION_MS) * 100);
  const qrPending = qr?.status === "pending";
  const qrRefreshing = qrPending && !qr?.qrCodeDataUrl;
  const guideBlock = (title, steps) => h(
    "div",
    { className: "qbot-guideBlock" },
    h("span", { className: "qbot-guideTitle" }, title),
    h(
      "ol",
      { className: "qbot-steps is-rich" },
      steps.map((s) => h(
        "li",
        { key: s.title },
        h("strong", null, s.title),
        h("span", null, s.desc)
      ))
    )
  );
  const noteList = (notes) => h(
    "div",
    { className: "qbot-noteList" },
    h("span", { className: "qbot-noteTitle" }, t("common.note")),
    h("ul", null, notes.map((n, i) => h("li", { key: i }, n)))
  );
  const qrStatusText = qr?.status === "success" ? t("qr.linked") : qr?.status === "failure" ? t("qr.failed") : qrRefreshing ? t("qr.refreshing") : qrPending ? t("qr.waitingScan") : t("qr.notGenerated");
  const qrStatusTone = qr?.status === "success" ? "success" : qr?.status === "failure" ? "error" : qrPending ? "warning" : "neutral";
  const qrLinked = qr?.status === "success";
  const connectFlow = h(
    "div",
    { className: "qbot-connectFlow" },
    h(
      "div",
      { className: "qbot-connectEnd" },
      h(
        "span",
        { className: "qbot-connectHead" },
        h("span", { className: "qbot-connectDot", "data-tone": "success", "aria-hidden": "true" }),
        h("strong", { className: "qbot-connectName" }, t("qr.flowDs"))
      ),
      h("span", { className: "qbot-connectSub" }, t("qr.flowDsSub"))
    ),
    h(
      "div",
      { className: "qbot-connectBridge" },
      h("span", { className: "qbot-connectLine", "aria-hidden": "true" }),
      h(
        "span",
        { className: "qbot-connectBadge", "data-tone": qrLinked ? "success" : "idle" },
        qrLinked ? t("qr.flowLinked") : t("qr.flowPending")
      ),
      h("span", { className: "qbot-connectLine", "aria-hidden": "true" })
    ),
    h(
      "div",
      { className: "qbot-connectEnd is-end" },
      h(
        "span",
        { className: "qbot-connectHead" },
        h("strong", { className: "qbot-connectName" }, t("qr.flowBot")),
        h("span", { className: "qbot-connectDot", "data-tone": qrLinked ? "success" : "idle", "aria-hidden": "true" })
      ),
      h("span", { className: "qbot-connectSub" }, qrLinked ? t("qr.flowBotDone") : t("qr.flowBotWait"))
    )
  );
  const qrPane = h(
    "section",
    { className: "qbot-surfaceCard" },
    h(
      "div",
      { className: "qbot-surfaceBody" },
      connectFlow,
      h(
        "div",
        { className: "qbot-qrLayout" },
        h(
          "div",
          { className: "qbot-qrColumn" },
          h(
            "div",
            { className: "qbot-qrFrame" },
            qr?.qrCodeDataUrl ? h("img", { src: qr.qrCodeDataUrl, alt: t("qr.alt") }) : h(
              "div",
              { className: "qbot-qrPlaceholder" },
              h("span", { className: "qbot-qrPlaceholderIcon", "aria-hidden": "true" }, h(QqLogoGlyph)),
              h("strong", null, qrRefreshing ? t("qr.refreshingNow") : t("qr.noQrYet")),
              h(
                "span",
                { className: "qbot-qrPlaceholderHint" },
                qrRefreshing ? t("qr.soonNewQr") : t("qr.clickGenerate")
              )
            )
          ),
          h(
            "div",
            { className: "qbot-countdown" },
            h(
              "div",
              { className: "qbot-countdownTop" },
              h("span", null, t("qr.validFor")),
              h("strong", null, qrPending && qr?.qrCodeDataUrl ? formatRemaining(qrRemaining) : "--:--")
            ),
            h("div", { className: "qbot-progress", style: { "--qbot-progress": `${qrProgress}%` } }, h("span"))
          ),
          h(
            "div",
            { className: "qbot-qrActions" },
            h(
              "button",
              { className: "qbot-btn qbot-btnPrimary", type: "button", onClick: startQr },
              qrPending ? t("qr.regenerate") : t("qr.generate")
            ),
            qrPending ? h("button", { className: "qbot-btn", type: "button", onClick: cancelQr }, t("qr.cancelScan")) : null
          )
        ),
        h(
          "div",
          { className: "qbot-qrCopy" },
          StateLabel({ tone: qrStatusTone, text: qrStatusText }),
          h("h3", null, t("qr.title")),
          h(
            "p",
            { className: "qbot-qrLead" },
            t("qr.intro")
          ),
          guideBlock(t("qr.steps"), [
            { title: t("qr.generate"), desc: t("qr.step1") },
            { title: t("qr.stepTitleScan"), desc: t("qr.step2") },
            { title: t("qr.stepTitleConfirm"), desc: t("qr.step3") },
            { title: t("qr.stepTitleRedirect"), desc: t("qr.step4") }
          ]),
          qr?.status === "failure" ? h("p", { className: "qbot-qrError" }, qr.error ?? t("qr.failed")) : null,
          noteList([
            t("qr.note1"),
            t("qr.note2"),
            t("qr.note3")
          ])
        )
      )
    )
  );
  const manualPane = h(
    "section",
    { className: "qbot-surfaceCard" },
    h(
      "div",
      { className: "qbot-surfaceBody qbot-manualPanel" },
      h(
        "div",
        { className: "qbot-copyHead" },
        h("h3", null, t("manual.title")),
        h("p", null, t("manual.intro"))
      ),
      guideBlock(t("manual.step1Title"), [
        { title: t("manual.openPlatform"), desc: t("manual.step1a") },
        { title: t("manual.pickBot"), desc: t("manual.step1b") },
        { title: t("manual.copyCreds"), desc: t("manual.step1c") }
      ]),
      h(
        "div",
        { className: "qbot-guideBlock" },
        h("span", { className: "qbot-guideTitle" }, t("manual.step2Title")),
        h(
          "div",
          { className: "qbot-credentialForm" },
          Field(
            { label: "AppID" },
            TextInput({
              value: manual.appId,
              placeholder: t("manual.appIdPlaceholder"),
              onChange: (e) => setManual({ ...manual, appId: e.target.value })
            })
          ),
          Field(
            { label: "AppSecret" },
            TextInput({
              type: "password",
              value: manual.appSecret,
              placeholder: t("manual.appSecretPlaceholder"),
              onChange: (e) => setManual({ ...manual, appSecret: e.target.value })
            })
          )
        ),
        h(
          "div",
          { className: "qbot-credentialActions" },
          h("button", { className: "qbot-btn qbot-btnPrimary", type: "button", onClick: saveManual }, t("manual.saveAndEnable"))
        )
      ),
      noteList([
        t("manual.note1"),
        t("manual.note2"),
        t("manual.note3"),
        t("manual.note4")
      ])
    )
  );
  const addView = h(
    "div",
    { className: "qbot-channelPage qbot-addView" },
    // 提示统一由设置页顶部的吸顶 toast 展示（父组件持有 notice），这里不再并排渲染第二条。
    h(
      "div",
      { className: "qbot-addNav" },
      h("button", { className: "qbot-btn", type: "button", onClick: onBack }, t("add.backToList"))
    ),
    h(
      "header",
      { className: "qbot-addHead" },
      h("h2", null, t("add.title")),
      h(
        "p",
        null,
        t("add.intro")
      )
    ),
    h(
      "div",
      { className: "qbot-segTabs", role: "tablist" },
      h("button", {
        type: "button",
        role: "tab",
        "aria-selected": addTab === "qr",
        onClick: () => setAddTab("qr")
      }, t("qr.tabScan")),
      h("button", {
        type: "button",
        role: "tab",
        "aria-selected": addTab === "manual",
        onClick: () => setAddTab("manual")
      }, t("qr.tabManual"))
    ),
    addTab === "qr" ? qrPane : manualPane
  );
  return addView;
}

// src/client/dialogs/archive-dialog.tsx
var React6 = __toESM(require("react"), 1);

// src/client/md.ts
var escapeHtml = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
function inline(text) {
  let out = text;
  const codes = [];
  out = out.replace(/`([^`\n]+)`/g, (_m, c) => {
    codes.push(c);
    return `\0${codes.length - 1}\0`;
  });
  out = out.replace(/\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\)/g, (_m, label, url) => `<a href="${url}" target="_blank" rel="noreferrer noopener">${label}</a>`);
  out = out.replace(/\*\*([^*\n][^*\n]*?)\*\*/g, "<strong>$1</strong>");
  out = out.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g, "$1<em>$2</em>");
  out = out.replace(/~~([^~\n]+)~~/g, "<del>$1</del>");
  out = out.replace(/\u0000(\d+)\u0000/g, (_m, i) => `<code>${codes[Number(i)]}</code>`);
  return out;
}
function para(lines) {
  return `<p>${lines.map(inline).join("<br>")}</p>`;
}
function renderMarkdown(src) {
  const rawLines = String(src ?? "").replace(/\r\n?/g, "\n").split("\n");
  const out = [];
  let i = 0;
  while (i < rawLines.length) {
    const line = rawLines[i];
    const trimmed = line.trim();
    if (/^```/.test(trimmed)) {
      const body2 = [];
      i += 1;
      while (i < rawLines.length && !/^```/.test(rawLines[i].trim())) {
        body2.push(rawLines[i]);
        i += 1;
      }
      i += 1;
      out.push(`<pre><code>${escapeHtml(body2.join("\n"))}</code></pre>`);
      continue;
    }
    if (!trimmed) {
      i += 1;
      continue;
    }
    const heading = /^(#{1,6})\s+(.+)$/.exec(trimmed);
    if (heading) {
      const level = Math.min(heading[1].length + 2, 6);
      out.push(`<h${level}>${inline(escapeHtml(heading[2]))}</h${level}>`);
      i += 1;
      continue;
    }
    if (/^&gt;|^>/.test(trimmed)) {
      const body2 = [];
      while (i < rawLines.length && /^\s*&gt;?\s?|^\s*>\s?/.test(rawLines[i]) && rawLines[i].trim()) {
        body2.push(rawLines[i].replace(/^\s*&gt;\s?|^\s*>\s?/, ""));
        i += 1;
      }
      out.push(`<blockquote>${para(body2)}</blockquote>`);
      continue;
    }
    const bullet = /^[-*]\s+(.+)$/;
    const ordered = /^\d+[.)]\s+(.+)$/;
    if (bullet.test(trimmed) || ordered.test(trimmed)) {
      const isOrdered = ordered.test(trimmed);
      const items = [];
      while (i < rawLines.length) {
        const cur = rawLines[i].trim();
        const m = isOrdered ? ordered.exec(cur) : bullet.exec(cur);
        if (!m) break;
        items.push(`<li>${inline(escapeHtml(m[1]))}</li>`);
        i += 1;
      }
      out.push(isOrdered ? `<ol>${items.join("")}</ol>` : `<ul>${items.join("")}</ul>`);
      continue;
    }
    const paraLines = [];
    while (i < rawLines.length) {
      const cur = rawLines[i];
      const t2 = cur.trim();
      if (!t2 || /^```/.test(t2) || /^(#{1,6})\s/.test(t2) || /^[-*]\s/.test(t2) || /^\d+[.)]\s/.test(t2) || /^>\s?/.test(t2)) break;
      paraLines.push(escapeHtml(cur));
      i += 1;
    }
    if (paraLines.length) out.push(para(paraLines));
  }
  return out.join("");
}
function looksLikeMarkdown(src) {
  return /```|^#{1,6}\s|\*\*[^*\n]+\*\*|~~[^~\n]+~~|\[[^\]\n]+\]\(https?:\/\/|^\s*[-*]\s+\S|^\s*\d+[.)]\s+\S/m.test(String(src ?? ""));
}

// src/client/dialogs/archive-media.tsx
var React5 = __toESM(require("react"), 1);
var mediaCache = /* @__PURE__ */ new Map();
function cacheKey(kind, file) {
  return `${kind}:${file}`;
}
function humanSize(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}
function ArchivedMediaView(props) {
  const { rpcCall, item, expanded, onToggle } = props;
  const kind = item.kind === "video" || item.kind === "file" ? item.kind : "image";
  const file = String(item.file ?? "");
  const key = cacheKey(kind, file);
  const [src, setSrc] = React5.useState(() => mediaCache.get(key) ?? "");
  const [failed, setFailed] = React5.useState(false);
  const [loading, setLoading] = React5.useState(false);
  const holderRef = React5.useRef(null);
  const load = React5.useCallback(async () => {
    if (!file || loading) return "";
    if (mediaCache.has(key)) {
      const cached = mediaCache.get(key) ?? "";
      setSrc(cached);
      return cached;
    }
    setLoading(true);
    try {
      const res = await rpcCall("archive.media", { kind, file });
      if (!res.ok) {
        setFailed(true);
        return "";
      }
      const data = res.value ?? res.data ?? {};
      const mime = String(data.mime ?? "application/octet-stream");
      const base64 = String(data.base64 ?? "");
      if (!base64) {
        setFailed(true);
        return "";
      }
      const url = `data:${mime};base64,${base64}`;
      mediaCache.set(key, url);
      setSrc(url);
      return url;
    } catch {
      setFailed(true);
      return "";
    } finally {
      setLoading(false);
    }
  }, [file, kind, key, loading, rpcCall]);
  React5.useEffect(() => {
    if (src || failed || !file || kind !== "image") return void 0;
    const node = holderRef.current;
    if (!node) return void 0;
    if (typeof IntersectionObserver !== "function") {
      void load();
      return void 0;
    }
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        observer.disconnect();
        void load();
      }
    }, { rootMargin: "200px" });
    observer.observe(node);
    return () => observer.disconnect();
  }, [file, kind, src, failed]);
  if (!file) return null;
  const label = item.name || (kind === "image" ? t("archive.image") : kind === "video" ? t("archive.video") : t("archive.file"));
  const sizeText = humanSize(Number(item.size ?? 0));
  const downloadFile = async () => {
    const url = src || await load();
    if (!url) return;
    const a = document.createElement("a");
    a.href = url;
    a.download = label;
    a.click();
  };
  if (kind === "file") {
    return h(
      "div",
      { className: "qbot-archMedia is-file", ref: holderRef },
      h(
        "button",
        {
          type: "button",
          className: "qbot-archMediaBtn is-file",
          onClick: () => void downloadFile(),
          title: label,
          "aria-label": label
        },
        h("span", { className: "qbot-archMediaIcon", "aria-hidden": "true" }, "⭳"),
        h("span", { className: "qbot-archMediaName" }, label),
        sizeText ? h("span", { className: "qbot-archMediaSize" }, sizeText) : null
      ),
      failed ? h("span", { className: "qbot-archMediaErr" }, t("archive.mediaFailed")) : null
    );
  }
  if (kind === "video") {
    return h(
      "div",
      { className: "qbot-archMedia is-video", ref: holderRef },
      expanded ? h("video", {
        className: "qbot-archMediaVideo",
        src: src || void 0,
        controls: true,
        preload: "metadata",
        poster: void 0
      }) : h(
        "button",
        {
          type: "button",
          className: "qbot-archMediaBtn is-video",
          onClick: () => {
            onToggle();
            if (!src) void load();
          },
          title: label,
          "aria-label": label
        },
        h("span", { className: "qbot-archMediaIcon", "aria-hidden": "true" }, "▶"),
        h("span", { className: "qbot-archMediaName" }, label),
        sizeText ? h("span", { className: "qbot-archMediaSize" }, sizeText) : null
      ),
      failed ? h("span", { className: "qbot-archMediaErr" }, t("archive.mediaFailed")) : null
    );
  }
  return h(
    "div",
    { className: "qbot-archMedia", ref: holderRef },
    h(
      "button",
      {
        type: "button",
        className: `qbot-archMediaBtn${expanded ? " is-expanded" : ""}`,
        onClick: onToggle,
        title: label,
        "aria-label": label
      },
      src ? h("img", { className: "qbot-archMediaImg", src, alt: label, loading: "lazy" }) : h(
        "span",
        { className: "qbot-archMediaPlaceholder" },
        failed ? t("archive.mediaFailed") : loading ? t("archive.mediaLoading") : t("archive.image")
      ),
      h("span", { className: "qbot-archMediaName" }, label)
    )
  );
}

// src/client/dialogs/archive-dialog.tsx
function chatKey(scope, openid) {
  return `${scope}:${openid}`;
}
function fmtMonth(month) {
  const [y, m] = month.split("-");
  if (y && m) return `${y}年${Number(m)}月`;
  return month;
}
function chatTitle(c, info) {
  const tail = String(c.openid ?? "").slice(-6);
  if (c.scope === "c2c") return c.name || `用户 ${tail}`;
  if (info?.group_name) return info.group_name;
  return c.lastSenderName ? `群 · ${c.lastSenderName}` : `群 ${tail}`;
}
var FACE_TAG_RE = /<faceType=[^>]*>/g;
function faceSegments(content) {
  const out = [];
  let last = 0;
  for (const m of content.matchAll(FACE_TAG_RE)) {
    const idx = m.index ?? 0;
    if (idx > last) out.push({ face: false, text: content.slice(last, idx) });
    out.push({ face: true, text: "" });
    last = idx + m[0].length;
  }
  if (last < content.length) out.push({ face: false, text: content.slice(last) });
  return out;
}
function faceClean(content, label) {
  return content.replace(FACE_TAG_RE, label);
}
function Avatar(p) {
  const s = p.size ?? 40;
  const common = { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" };
  let glyph;
  if (p.kind === "bot") {
    glyph = h(
      "g",
      null,
      h("rect", { x: 5, y: 7, width: 14, height: 11, rx: 3 }),
      h("path", { d: "M12 4v3" }),
      h("circle", { cx: 12, cy: 3, r: 0.9, fill: "currentColor", stroke: "none" }),
      h("circle", { cx: 9.3, cy: 12.5, r: 1, fill: "currentColor", stroke: "none" }),
      h("circle", { cx: 14.7, cy: 12.5, r: 1, fill: "currentColor", stroke: "none" })
    );
  } else if (p.kind === "group") {
    glyph = h(
      "g",
      null,
      h("circle", { cx: 9, cy: 9, r: 3 }),
      h("circle", { cx: 17, cy: 10, r: 2.3 }),
      h("path", { d: "M3.5 19c0-3 2.5-5 5.5-5s5.5 2 5.5 5" }),
      h("path", { d: "M14.5 19c0-2.2 1.4-3.7 3.2-3.9" })
    );
  } else {
    glyph = h(
      "g",
      null,
      h("circle", { cx: 12, cy: 8.5, r: 3.4 }),
      h("path", { d: "M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6" })
    );
  }
  return h(
    "span",
    { className: `qbot-avatar qbot-avatar-${p.kind}` },
    h("svg", { ...common, "aria-hidden": "true" }, glyph)
  );
}
function miniAvatar(kind) {
  return h(
    "span",
    { className: `qbot-avatar qbot-avatar-${kind} qbot-avatarXs` },
    h(
      "svg",
      { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" },
      kind === "group" ? h("g", null, h("circle", { cx: 9, cy: 9, r: 3 }), h("circle", { cx: 17, cy: 10, r: 2.3 }), h("path", { d: "M3.5 19c0-3 2.5-5 5.5-5s5.5 2 5.5 5" }), h("path", { d: "M14.5 19c0-2.2 1.4-3.7 3.2-3.9" })) : h("g", null, h("circle", { cx: 12, cy: 8.5, r: 3.4 }), h("path", { d: "M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6" }))
    )
  );
}
var pad2 = (n) => String(n).padStart(2, "0");
var RECORDS_PAGE = 300;
var isoOf = (d) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
var dispDate = (iso) => iso.replaceAll("-", "/");
var DATE_WD = {
  cn: ["一", "二", "三", "四", "五", "六", "日"],
  en: ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"]
};
var DATE_MON = {
  cn: ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"],
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
};
function DateRangePicker(props) {
  const { from, to, marked, defaultMonth, onChange, label } = props;
  const locale = useLocale();
  const [open, setOpen] = React6.useState(false);
  const [view, setView] = React6.useState(() => {
    const now = /* @__PURE__ */ new Date();
    return { y: now.getFullYear(), m: now.getMonth() + 1 };
  });
  const rootRef = React6.useRef(null);
  React6.useEffect(() => {
    if (!open) return;
    const base = (from || defaultMonth || "").slice(0, 7);
    const parts = base.split("-").map(Number);
    if (parts.length === 2 && parts.every((n) => Number.isFinite(n))) setView({ y: parts[0], m: parts[1] });
    const onDoc = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDoc, true);
    return () => document.removeEventListener("pointerdown", onDoc, true);
  }, [open, from, defaultMonth]);
  const shiftMonth = (delta) => {
    setView((v) => {
      const d = new Date(v.y, v.m - 1 + delta, 1);
      return { y: d.getFullYear(), m: d.getMonth() + 1 };
    });
  };
  const pick = (iso) => {
    if (!from || from && to) {
      onChange(iso, "");
      return;
    }
    if (iso < from) onChange(iso, from);
    else onChange(from, iso);
  };
  const active = Boolean(from || to);
  const btnLabel = from && to ? `${dispDate(from)} ~ ${dispDate(to)}` : from ? `${dispDate(from)} ~ …` : t("archive.dateAll");
  const lead = (new Date(view.y, view.m - 1, 1).getDay() + 6) % 7;
  const daysIn = new Date(view.y, view.m, 0).getDate();
  const cells = [];
  for (let i = lead; i >= 1; i -= 1) {
    const d = new Date(view.y, view.m - 1, 1 - i);
    cells.push({ iso: isoOf(d), day: d.getDate(), out: true });
  }
  for (let d = 1; d <= daysIn; d += 1) cells.push({ iso: `${view.y}-${pad2(view.m)}-${pad2(d)}`, day: d, out: false });
  {
    const tail = (7 - cells.length % 7) % 7;
    for (let i = 1; i <= tail; i += 1) {
      const d = new Date(view.y, view.m, i);
      cells.push({ iso: isoOf(d), day: d.getDate(), out: true });
    }
  }
  return h(
    "div",
    { className: "qbot-archDateWrap", ref: rootRef },
    h(
      "button",
      {
        type: "button",
        className: `qbot-archDateBtn${active ? " is-on" : ""}`,
        onClick: () => setOpen((v) => !v),
        "aria-label": label,
        "aria-expanded": open,
        title: label
      },
      h(
        "svg",
        { width: 14, height: 14, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" },
        h("rect", { x: 3.5, y: 5, width: 17, height: 15.5, rx: 3 }),
        h("path", { d: "M3.5 9.5h17" }),
        h("path", { d: "M8 3v3M16 3v3" })
      ),
      h("span", { className: "qbot-archDateBtnText" }, btnLabel)
    ),
    open ? h(
      "div",
      { className: "qbot-archDatePanel", role: "dialog", "aria-label": label },
      h(
        "div",
        { className: "qbot-archDateHead" },
        h("button", { type: "button", className: "qbot-archDateNav", "aria-label": "‹", onClick: () => shiftMonth(-1) }, "‹"),
        h("span", { className: "qbot-archDateTitle" }, locale === "en" ? `${DATE_MON[locale][view.m - 1]} ${view.y}` : `${view.y}年${DATE_MON[locale][view.m - 1]}`),
        h("button", { type: "button", className: "qbot-archDateNav", "aria-label": "›", onClick: () => shiftMonth(1) }, "›")
      ),
      h(
        "div",
        { className: "qbot-archDateGrid" },
        DATE_WD[locale].map((w) => h("span", { key: `wd-${w}`, className: "qbot-archDateWd" }, w)),
        cells.map((c) => {
          const cls = [
            "qbot-archDateCell",
            c.out ? "is-out" : "",
            marked.has(c.iso) ? "is-marked" : "",
            c.iso === from || c.iso === to ? "is-edge" : "",
            from && to && c.iso > from && c.iso < to ? "is-inrange" : ""
          ].filter(Boolean).join(" ");
          return h("button", {
            key: c.iso,
            type: "button",
            className: cls,
            disabled: c.out,
            onClick: () => pick(c.iso)
          }, String(c.day));
        })
      ),
      h(
        "div",
        { className: "qbot-archDateFoot" },
        h("button", {
          type: "button",
          className: "qbot-archDateClear",
          onClick: () => {
            onChange("", "");
          }
        }, t("archive.dateClear")),
        h("span", { className: "qbot-archDateHint" }, from && !to ? t("archive.dateHint") : t("archive.dateMarkHint"))
      )
    ) : null
  );
}
function MemberPicker(props) {
  const { value, options, onChange, label, allText } = props;
  const [open, setOpen] = React6.useState(false);
  const rootRef = React6.useRef(null);
  React6.useEffect(() => {
    if (!open) return;
    const onDoc = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDoc, true);
    return () => document.removeEventListener("pointerdown", onDoc, true);
  }, [open]);
  const pick = (v) => {
    onChange(v);
    setOpen(false);
  };
  const current = options.find((o) => o.value === value);
  return h(
    "div",
    { className: "qbot-archMemberWrap", ref: rootRef },
    h(
      "button",
      {
        type: "button",
        className: `qbot-archMemberBtn${value ? " is-on" : ""}`,
        onClick: () => setOpen((v) => !v),
        "aria-label": label,
        "aria-expanded": open,
        title: value ? current?.label ?? value : label
      },
      h("span", { className: "qbot-archMemberBtnText" }, value ? current?.label ?? value : allText),
      h(
        "svg",
        { className: "qbot-archMemberCaret", width: 12, height: 12, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" },
        h("path", { d: "M6 9l6 6 6-6" })
      )
    ),
    open ? h(
      "div",
      { className: "qbot-archMemberPanel", role: "listbox", "aria-label": label },
      h("button", {
        type: "button",
        role: "option",
        "aria-selected": !value,
        className: `qbot-archMemberItem${!value ? " is-on" : ""}`,
        title: allText,
        onClick: () => pick("")
      }, allText),
      options.map((o) => h("button", {
        key: o.value,
        type: "button",
        role: "option",
        "aria-selected": o.value === value,
        className: `qbot-archMemberItem${o.value === value ? " is-on" : ""}`,
        title: o.label,
        onClick: () => pick(o.value)
      }, o.label))
    ) : null
  );
}
function ArchiveDialog(props) {
  const { rpcCall, detailAppId, onClose } = props;
  const [loadingChats, setLoadingChats] = React6.useState(true);
  const [error, setError] = React6.useState("");
  const [chats, setChats] = React6.useState([]);
  const [expanded, setExpanded] = React6.useState(/* @__PURE__ */ new Set());
  const [monthsExpanded, setMonthsExpanded] = React6.useState(/* @__PURE__ */ new Set());
  const [active, setActive] = React6.useState(null);
  const [loadingRecords, setLoadingRecords] = React6.useState(false);
  const [records, setRecords] = React6.useState([]);
  const [visibleCount, setVisibleCount] = React6.useState(RECORDS_PAGE);
  const [search, setSearch] = React6.useState("");
  const [member, setMember] = React6.useState("");
  const [rangeFrom, setRangeFrom] = React6.useState("");
  const [rangeTo, setRangeTo] = React6.useState("");
  const [expandedMedia, setExpandedMedia] = React6.useState("");
  const [profiles, setProfiles] = React6.useState({});
  const [selfInfo, setSelfInfo] = React6.useState({});
  React6.useEffect(() => {
    let alive = true;
    void Promise.resolve(rpcCall("platform.selfInfo", detailAppId ? { appId: detailAppId } : {})).then((res) => {
      if (!alive || !res.ok) return;
      const data = val(res) ?? {};
      if (data.username || data.avatar) setSelfInfo({ name: data.username, avatar: data.avatar });
    }).catch(() => void 0);
    return () => {
      alive = false;
    };
  }, [rpcCall, detailAppId]);
  const groupInfoMap = useGroupInfos(
    rpcCall,
    detailAppId ?? "",
    [...new Set(chats.filter((c) => c.scope === "group").map((c) => c.openid))]
  );
  React6.useEffect(() => {
    const openids = [.../* @__PURE__ */ new Set([
      ...chats.filter((c) => c.scope === "c2c" && c.openid).map((c) => c.openid),
      ...records.filter((r) => r.kind === "inbound" && typeof r.sender === "string" && r.sender).map((r) => String(r.sender))
    ])].slice(0, 30);
    const missing = openids.filter((o) => !profiles[o]);
    if (!missing.length) return;
    let alive = true;
    rpcCall("platform.userInfo", { ...detailAppId ? { appId: detailAppId } : {}, openids: missing }).then((res) => {
      if (!alive || !res.ok) return;
      const users = val(res)?.users ?? {};
      if (Object.keys(users).length) {
        setProfiles((prev) => ({ ...prev, ...users }));
      } else {
        setProfiles((prev) => ({ ...prev, ...Object.fromEntries(missing.map((o) => [o, {}])) }));
      }
    }).catch(() => void 0);
    return () => {
      alive = false;
    };
  }, [chats, records, rpcCall, detailAppId]);
  const loadChats = React6.useCallback(async (preferKey = "", preferMonth = "") => {
    setLoadingChats(true);
    setError("");
    try {
      const res = await rpcCall("archive.chats", detailAppId ? { appId: detailAppId } : {});
      if (!res.ok) {
        setError(errText(res.error));
        return;
      }
      const v = val(res) ?? {};
      const list = Array.isArray(v.chats) ? v.chats : [];
      setChats(list);
      const pick = list.find((c) => chatKey(c.scope, c.openid) === preferKey) ?? list[0] ?? null;
      if (pick) {
        const key = chatKey(pick.scope, pick.openid);
        const month = preferKey && preferMonth ? preferMonth : pick.months?.[0]?.month ?? "";
        setExpanded((prev) => new Set(prev).add(key));
        await selectChat({ scope: pick.scope, openid: pick.openid, key, title: chatTitle(pick), month });
      } else {
        setActive(null);
        setRecords([]);
      }
    } catch (error2) {
      setError(errText(error2));
    } finally {
      setLoadingChats(false);
    }
  }, [rpcCall, detailAppId]);
  const loadRecords = React6.useCallback(async (chat) => {
    setLoadingRecords(true);
    setError("");
    try {
      const res = await rpcCall("archive.chat", {
        chat: chat.key,
        month: chat.month,
        ...detailAppId ? { appId: detailAppId } : {},
        limit: 1e5,
        offset: 0,
        order: "desc"
      });
      if (!res.ok) {
        setError(errText(res.error));
        return;
      }
      const v = val(res) ?? {};
      setRecords(Array.isArray(v.records) ? v.records : []);
    } catch (error2) {
      setError(errText(error2));
    } finally {
      setLoadingRecords(false);
    }
  }, [rpcCall, detailAppId]);
  const selectChat = React6.useCallback(async (chat) => {
    setActive(chat);
    setSearch("");
    setMember("");
    setRangeFrom("");
    setRangeTo("");
    setVisibleCount(RECORDS_PAGE);
    setExpanded((prev) => new Set(prev).add(chat.key));
    await loadRecords(chat);
  }, [loadRecords]);
  const removeChat = async (chat) => {
    const month = chat.month || "";
    if (!month) {
      setError(t("archive.deleteMonthRequired"));
      return;
    }
    if (!await confirmDlg({ message: fmt("archive.deleteMonthConfirm", chat.title, fmtMonth(month)), danger: true })) return;
    setError("");
    const res = await rpcCall("archive.removeChat", { chat: chat.key, month, ...detailAppId ? { appId: detailAppId } : {} });
    if (!res.ok) {
      setError(errText(res.error));
      return;
    }
    setRecords([]);
    setVisibleCount(RECORDS_PAGE);
    await loadChats(chat.key, "");
  };
  const toggleGroup = React6.useCallback((key) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  }, []);
  const toggleMonthsExpand = React6.useCallback((key) => {
    setMonthsExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  }, []);
  React6.useEffect(() => {
    void loadChats("", "");
  }, [loadChats]);
  const c2cList = chats.filter((c) => c.scope === "c2c");
  const groupList = chats.filter((c) => c.scope === "group");
  const activeGroupInfo = active?.scope === "group" ? groupInfoMap[active.openid] : void 0;
  const activeTitle = active ? activeGroupInfo?.group_name || active.title : "";
  const groupMeta = activeGroupInfo && (activeGroupInfo.group_member_num || activeGroupInfo.group_class_text || (activeGroupInfo.group_tags?.length ?? 0) > 0 || activeGroupInfo.group_finger_memo) ? h(
    "div",
    { className: "qbot-archGroupMeta" },
    activeGroupInfo.group_member_num ? h("span", null, fmt("archive.groupMemberNum", String(activeGroupInfo.group_member_num))) : null,
    activeGroupInfo.group_class_text ? h("span", null, fmt("archive.groupClass", activeGroupInfo.group_class_text)) : null,
    (activeGroupInfo.group_tags?.length ?? 0) > 0 ? h("span", null, fmt("archive.groupTags", (activeGroupInfo.group_tags ?? []).join("、"))) : null,
    activeGroupInfo.group_finger_memo ? h("span", { title: activeGroupInfo.group_finger_memo }, fmt("archive.groupMemo", activeGroupInfo.group_finger_memo)) : null
  ) : null;
  const kw = search.trim().toLowerCase();
  const filtersActive = Boolean(kw || member || rangeFrom || rangeTo);
  const matchRecord = React6.useCallback((r) => {
    const sender = String(r.senderName || r.sender || "");
    if (member && sender !== member) return false;
    if (rangeFrom || rangeTo) {
      const d = String(r.ts ?? "").slice(0, 10);
      if (rangeFrom && d < rangeFrom) return false;
      if (rangeTo && d > rangeTo) return false;
    }
    if (kw) {
      const recalledTag = r.recalled === true ? `
${t("archive.recalled")}` : "";
      const hay = `${sender}
${faceClean(String(r.content ?? ""), t("archive.sticker"))}
${String(r.note ?? "")}${recalledTag}`.toLowerCase();
      if (!hay.includes(kw)) return false;
    }
    return true;
  }, [member, rangeFrom, rangeTo, kw]);
  const matched = filtersActive ? records.filter(matchRecord) : records;
  const visible = matched.slice(0, visibleCount);
  const exportCsv = (chat) => {
    try {
      const all = filtersActive ? records.filter(matchRecord) : records;
      const rows = [...all].reverse();
      const esc = (s) => `"${s.replaceAll('"', '""')}"`;
      const lines = [
        [t("archive.colTime"), t("archive.colType"), t("archive.colSender"), t("archive.colContent"), t("archive.colNote")].map(esc).join(",")
      ];
      for (const r of rows) {
        const isBot = r.kind === "reply" || r.kind === "proactive";
        const kindLabel = r.kind === "reply" ? t("archive.kindReply") : r.kind === "proactive" ? t("archive.kindProactive") : t("archive.kindInbound");
        const name2 = isBot ? t("idpick.bot") : String(r.senderName || r.sender || "") || (chat.scope === "group" ? t("archive.member") : t("archive.them"));
        const noteParts = [String(r.note ?? "")];
        if (r.recalled === true) noteParts.unshift(t("archive.recalled"));
        lines.push([
          String(r.ts ?? ""),
          kindLabel,
          name2,
          String(r.content ?? ""),
          noteParts.filter(Boolean).join(" · ")
        ].map(esc).join(","));
      }
      const blob = new Blob(["\uFEFF" + lines.join("\r\n")], { type: "text/csv;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${chat.title}-${chat.month}.csv`.replace(/[\\/:*?"<>|]/g, "_");
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch (error2) {
      setError(errText(error2));
    }
  };
  const markedDays = React6.useMemo(() => {
    const s = /* @__PURE__ */ new Set();
    for (const r of records) {
      const d = String(r.ts ?? "").slice(0, 10);
      if (/^\d{4}-\d{2}-\d{2}$/.test(d)) s.add(d);
    }
    return s;
  }, [records]);
  const memberOptions = [];
  if (active?.scope === "group") {
    const seen = /* @__PURE__ */ new Set();
    for (const r of records) {
      const name2 = String(r.senderName || r.sender || "").trim();
      if (!name2 || seen.has(name2)) continue;
      seen.add(name2);
      memberOptions.push({ value: name2, label: name2 });
    }
    memberOptions.sort((a, b) => a.label.localeCompare(b.label));
  }
  const quoteByIndex = new Array(visible.length).fill(null);
  {
    let lastInbound = null;
    for (let i = visible.length - 1; i >= 0; i -= 1) {
      const r = visible[i];
      const isBot = r.kind === "reply" || r.kind === "proactive";
      const name2 = isBot ? t("idpick.bot") : r.senderName || r.sender || (active?.scope === "group" ? t("archive.member") : t("archive.them"));
      if (r.kind === "reply") quoteByIndex[i] = lastInbound;
      if (r.kind === "inbound") lastInbound = { name: name2, content: faceClean(String(r.content ?? ""), t("archive.sticker")) };
    }
  }
  const monthGroups = [];
  for (const r of visible) {
    const m = (r.ts || "").slice(0, 7);
    const g = monthGroups[monthGroups.length - 1];
    if (g && g.month === m) g.items.push(r);
    else monthGroups.push({ month: m, items: [r] });
  }
  return h(
    "div",
    { className: props.embedded ? "qbot-embedShell" : "qbot-modalOverlay" },
    h(
      "div",
      {
        ...props.embedded ? { className: "qbot-modal qbot-modalWide is-embedded", role: "dialog", "aria-label": t("archive.tab") } : { className: "qbot-modal qbot-modalWide", role: "dialog", "aria-modal": "true", "aria-label": t("archive.tab") }
      },
      h(
        "div",
        { className: "qbot-modalHead qbot-archHead" },
        h(
          "div",
          { className: "qbot-archHeadMain" },
          h(
            "div",
            { className: "qbot-archHeadTitle" },
            h("strong", null, t("archive.tab")),
            h(
              "div",
              { className: "qbot-archHeadStats" },
              h("span", null, fmt("archive.statChats", String(chats.length))),
              h("span", null, fmt("archive.statGroups", String(groupList.length))),
              h("span", null, fmt("archive.statMessages", String(chats.reduce((n, c) => n + (Number(c.count) || 0), 0))))
            )
          ),
          h("p", null, t("archive.subtitle2"))
        ),
        // 内嵌成右栏视图后没有「关闭」可言：换顶部 tab 就离开，× 只在真正弹窗形态下渲染；
        // 刷新原本吊在底栏（页面底部一片白里就它一个按钮），这里挪到标题行右侧，
        // 底栏随之整个不再渲染——归档才像页面的一部分，而不是贴进来的弹窗。
        props.embedded ? h("button", {
          className: "qbot-btn",
          type: "button",
          disabled: loadingChats || loadingRecords,
          onClick: () => void loadChats(active?.key ?? "", active?.month ?? "")
        }, t("common.refresh")) : h("button", { className: "qbot-modalClose", type: "button", "aria-label": t("common.close"), onClick: onClose }, "×")
      ),
      error ? h("div", { className: "qbot-modalAlert", role: "alert" }, error) : null,
      h(
        "div",
        { className: `qbot-archSplit${loadingRecords ? " is-refreshing" : ""}` },
        // 左栏：会话 → 月份 两级折叠树
        h(
          "div",
          { className: "qbot-archSide", "aria-label": t("archive.chatsList") },
          loadingChats ? h("div", { className: "qbot-modalState qbot-modalStateInline" }, h("span", { className: "qbot-spinner", "aria-hidden": "true" }), t("archive.loadingChats")) : chats.length === 0 ? h("div", { className: "qbot-archSideEmpty" }, t("archive.noChats")) : h(
            "div",
            { className: "qbot-archChats" },
            c2cList.length > 0 ? h(
              "div",
              { className: "qbot-convSection" },
              h(
                "div",
                { className: "qbot-convSectionTitle" },
                h("span", null, t("archive.people")),
                h("span", { className: "qbot-convSectionCount" }, String(c2cList.length))
              ),
              c2cList.map((c) => renderConvGroup(c, active, expanded, monthsExpanded, selectChat, toggleGroup, toggleMonthsExpand, groupInfoMap, profiles))
            ) : null,
            groupList.length > 0 ? h(
              "div",
              { className: "qbot-convSection" },
              h(
                "div",
                { className: "qbot-convSectionTitle" },
                h("span", null, t("archive.groups")),
                h("span", { className: "qbot-convSectionCount" }, String(groupList.length))
              ),
              groupList.map((c) => renderConvGroup(c, active, expanded, monthsExpanded, selectChat, toggleGroup, toggleMonthsExpand, groupInfoMap, profiles))
            ) : null
          )
        ),
        // 右栏：选中会话+月份的记录（倒序、按月分组、可翻页）
        h(
          "div",
          { className: "qbot-archMain" },
          !active ? h(
            "div",
            { className: "qbot-archState" },
            h(
              "div",
              { className: "qbot-archPickEmpty" },
              h("span", { className: "qbot-archPickEmptyIcon", "aria-hidden": "true" }, "▤"),
              h("strong", null, t("archive.tab")),
              h("span", null, t("archive.pickMonth"))
            )
          ) : h(
            "div",
            { className: "qbot-archChatHead" },
            h(
              "div",
              { className: "qbot-archChatTitleWrap" },
              h(
                "div",
                { className: "qbot-archChatTitle" },
                active.scope === "c2c" && profiles[active.openid]?.avatar ? h("img", { className: "qbot-avatarImg qbot-convMonthAvatarImg", src: profiles[active.openid].avatar, alt: "", loading: "lazy", referrerPolicy: "no-referrer" }) : h(
                  "span",
                  { className: `qbot-avatar qbot-avatar-${active.scope === "group" ? "group" : "person"} qbot-avatarSm` },
                  h(
                    "svg",
                    { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" },
                    active.scope === "group" ? h("g", null, h("circle", { cx: 9, cy: 9, r: 3 }), h("circle", { cx: 17, cy: 10, r: 2.3 }), h("path", { d: "M3.5 19c0-3 2.5-5 5.5-5s5.5 2 5.5 5" }), h("path", { d: "M14.5 19c0-2.2 1.4-3.7 3.2-3.9" })) : h("g", null, h("circle", { cx: 12, cy: 8.5, r: 3.4 }), h("path", { d: "M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6" }))
                  )
                ),
                h("span", null, `${activeTitle} · ${fmtMonth(active.month)}`)
              ),
              groupMeta
            ),
            h(
              "div",
              { className: "qbot-archChatActions" },
              h(
                "button",
                {
                  type: "button",
                  className: "qbot-btn qbot-archActBtn",
                  "aria-label": t("archive.exportCsv"),
                  title: t("archive.exportCsvHint"),
                  disabled: false,
                  onClick: () => void exportCsv(active)
                },
                h(
                  "svg",
                  { width: 15, height: 15, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" },
                  h("path", { d: "M12 4v11" }),
                  h("path", { d: "M7.5 11.5 12 16l4.5-4.5" }),
                  h("path", { d: "M4.5 19.5h15" })
                ),
                h("span", null, t("archive.exportShort"))
              ),
              h(
                "button",
                {
                  type: "button",
                  className: "qbot-btn qbot-btnDanger qbot-archActBtn",
                  "aria-label": fmt("archive.deleteMonthLabel", active.title, fmtMonth(active.month)),
                  title: t("archive.deleteMonthHint"),
                  onClick: () => void removeChat(active)
                },
                h(
                  "svg",
                  { width: 15, height: 15, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" },
                  h("path", { d: "M4 7h16" }),
                  h("path", { d: "M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" }),
                  h("path", { d: "M6 7l1 13a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-13" }),
                  h("path", { d: "M10 11v6M14 11v6" })
                ),
                h("span", null, t("archive.deleteShort"))
              )
            )
          ),
          // 筛选栏（仿聊天记录搜索）：关键词 / 群成员（仅群聊且有候选）/ 日期，客户端过滤已加载记录。
          // 筛选栏（仿聊天记录搜索）：关键词 / 群成员（仅群聊且有候选）/ 日期，客户端过滤已加载记录。
          active ? h(
            "div",
            { className: "qbot-archSearchBar" },
            h(
              "div",
              { className: "qbot-archSearchBox" },
              h(
                "svg",
                { className: "qbot-archSearchIcon", width: 15, height: 15, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" },
                h("circle", { cx: 11, cy: 11, r: 7 }),
                h("path", { d: "M20 20l-3.5-3.5" })
              ),
              h("input", {
                type: "text",
                className: "qbot-archSearchInput",
                placeholder: t("archive.searchPlaceholder"),
                value: search,
                onChange: (ev) => setSearch(ev.target.value),
                "aria-label": t("archive.searchPlaceholder")
              }),
              // ×常驻占位（visibility 切换）：有无文字都不增减节点，避免布局抖动。
              h("button", {
                type: "button",
                className: "qbot-archSearchX",
                "aria-label": t("archive.clearFilters"),
                style: { visibility: search ? "visible" : "hidden" },
                tabIndex: search ? 0 : -1,
                disabled: !search,
                onClick: () => setSearch("")
              }, "×")
            ),
            active.scope === "group" && memberOptions.length > 0 ? h(MemberPicker, {
              value: member,
              options: memberOptions,
              onChange: (v) => setMember(v),
              label: t("archive.memberFilter"),
              allText: t("archive.memberAll")
            }) : null,
            h(DateRangePicker, {
              from: rangeFrom,
              to: rangeTo,
              marked: markedDays,
              defaultMonth: active?.month || "",
              onChange: (f, tt) => {
                setRangeFrom(f);
                setRangeTo(tt);
              },
              label: t("archive.dayFilter")
            })
          ) : null,
          h(
            "div",
            { className: "qbot-msgList" },
            loadingRecords && records.length === 0 ? h("div", { className: "qbot-modalState" }, h("span", { className: "qbot-spinner", "aria-hidden": "true" }), t("archive.loading")) : matched.length === 0 ? h("div", { className: "qbot-modalState" }, filtersActive ? t("archive.filterNoMatch") : t("archive.chatEmpty")) : monthGroups.map((group) => h(
              "div",
              { className: "qbot-monthGroup", key: group.month },
              h(
                "div",
                { className: "qbot-monthDivider" },
                h("span", { className: "qbot-monthDividerLabel" }, group.month ? fmtMonth(group.month) : t("archive.unknownMonth")),
                h("span", { className: "qbot-monthDividerCount" }, fmt("archive.monthCount", group.items.length))
              ),
              group.items.map((r, i) => {
                const isBot = r.kind === "reply" || r.kind === "proactive";
                const isRecalled = r.recalled === true;
                const profile = !isBot && typeof r.sender === "string" ? profiles[r.sender] : void 0;
                const name2 = isBot ? selfInfo.name || t("idpick.bot") : r.senderName || profile?.name || r.sender || (active?.scope === "group" ? t("archive.member") : t("archive.them"));
                const avatarKind = isBot ? "bot" : active?.scope === "group" ? "group" : "person";
                const avatarUrl = isBot ? selfInfo.avatar : profile?.avatar;
                const quote = r.kind === "reply" ? quoteByIndex[i] : null;
                const content = String(r.content ?? "");
                const useMd = isBot || looksLikeMarkdown(content);
                const faceSegs = faceSegments(content);
                const hasFace = faceSegs.some((s) => s.face);
                const media = Array.isArray(r.media) ? r.media : [];
                const mediaSkipped = Array.isArray(r.mediaSkipped) ? r.mediaSkipped : [];
                return h(
                  "div",
                  { key: `${r.ts ?? ""}-${i}`, className: `qbot-msgCard ${isBot ? "is-bot" : "is-user"}` },
                  h(
                    "div",
                    { className: "qbot-msgAvatar" },
                    avatarUrl ? h("img", { className: "qbot-avatarImg", src: avatarUrl, alt: "", loading: "lazy", referrerPolicy: "no-referrer" }) : h(Avatar, { kind: avatarKind })
                  ),
                  h(
                    "div",
                    { className: "qbot-msgBody" },
                    h(
                      "div",
                      { className: "qbot-msgHead" },
                      h("span", { className: "qbot-msgName" }, name2),
                      isRecalled ? h("span", { className: "qbot-msgRecalled" }, t("archive.recalled")) : null,
                      h("span", { className: "qbot-msgTime" }, formatTime(r.ts))
                    ),
                    quote ? h(
                      "div",
                      { className: "qbot-msgQuote" },
                      h("div", { className: "qbot-msgQuoteName" }, quote.name),
                      h("div", { className: "qbot-msgQuoteText" }, quote.content)
                    ) : null,
                    isRecalled && !content && media.length === 0 ? h("div", { className: "qbot-msgText qbot-msgRecalledHint" }, t("archive.recalledNoContent")) : hasFace ? h(
                      "div",
                      { className: "qbot-msgText" },
                      faceSegs.map((s, si) => s.face ? h("span", { className: "qbot-msgFace", key: `f${si}` }, t("archive.sticker")) : s.text ? h("span", { key: `t${si}` }, s.text) : null)
                    ) : useMd ? h("div", {
                      className: "qbot-msgText qbot-md",
                      dangerouslySetInnerHTML: { __html: renderMarkdown(content) }
                    }) : h("div", { className: "qbot-msgText" }, content),
                    media.length > 0 ? h(
                      "div",
                      { className: "qbot-archMediaList" },
                      media.map((m, mi) => h(ArchivedMediaView, {
                        key: `${String(m.file ?? "")}-${mi}`,
                        rpcCall,
                        item: m,
                        expanded: expandedMedia === `${i}:${mi}`,
                        onToggle: () => setExpandedMedia((prev) => prev === `${i}:${mi}` ? "" : `${i}:${mi}`)
                      }))
                    ) : null,
                    mediaSkipped.length > 0 ? h(
                      "div",
                      { className: "qbot-msgNote" },
                      mediaSkipped.map((s, si) => h(
                        "div",
                        { key: `s${si}` },
                        fmt("archive.mediaSkippedItem", String(s?.name ?? "(未命名)"), String(s?.reason ?? "未知原因"))
                      ))
                    ) : null,
                    r.note && r.kind !== "reply" ? h("div", { className: "qbot-msgNote" }, String(r.note)) : null
                  )
                );
              })
            ))
          ),
          // 底栏：统计 + 分页动作（分页基于筛选后的结果；数据已是全量，无需提示加载限制）。
          active && records.length > 0 ? h(
            "div",
            { className: "qbot-archFoot" },
            h("span", { className: "qbot-archFootInfo" }, fmt("archive.shownOf", visible.length, matched.length)),
            visibleCount < matched.length ? h(
              "div",
              { className: "qbot-archFootMore" },
              h("button", { type: "button", className: "qbot-archFootLink", disabled: loadingRecords, onClick: () => setVisibleCount(visibleCount + RECORDS_PAGE) }, t("archive.loadMore")),
              h("span", { className: "qbot-archFootSep" }, "·"),
              h("button", { type: "button", className: "qbot-archFootLink", disabled: loadingRecords, onClick: () => setVisibleCount(matched.length) }, t("archive.showAll"))
            ) : null
          ) : null
        )
      ),
      // 底栏只在弹窗形态下出现（刷新已经并进标题行，内嵌形态没有底栏）
      props.embedded ? null : h(
        "div",
        { className: "qbot-modalFoot" },
        h("span", { className: "qbot-hint" }, ""),
        h(
          "div",
          { className: "qbot-viewActions" },
          h("button", { className: "qbot-btn", type: "button", disabled: loadingChats || loadingRecords, onClick: () => void loadChats(active?.key ?? "", active?.month ?? "") }, t("common.refresh")),
          h("button", { className: "qbot-btn qbot-btnPrimary", type: "button", onClick: onClose }, t("common.close"))
        )
      )
    )
  );
}
var MONTH_COLLAPSE_AT = 6;
function renderConvGroup(c, active, expanded, monthsExpanded, selectChat, toggleGroup, toggleMonthsExpand, groupInfoMap, profiles) {
  const key = chatKey(c.scope, c.openid);
  const isOpen = expanded.has(key);
  const info = c.scope === "group" ? groupInfoMap[c.openid] : void 0;
  const title = chatTitle(c, info);
  const memberNum = info?.group_member_num;
  const allMonths = c.months ?? [];
  const monthsAllShown = monthsExpanded.has(key);
  const collapsible = allMonths.length > MONTH_COLLAPSE_AT;
  const shownMonths = collapsible && !monthsAllShown ? (() => {
    const head = allMonths.slice(0, MONTH_COLLAPSE_AT);
    const activeIdx = active?.key === key ? allMonths.findIndex((m) => m.month === active.month) : -1;
    if (activeIdx >= MONTH_COLLAPSE_AT) head.push(allMonths[activeIdx]);
    return head;
  })() : allMonths;
  const hiddenMonths = allMonths.length - shownMonths.length;
  const personAvatar = c.scope === "c2c" ? profiles[c.openid]?.avatar : void 0;
  return h(
    "div",
    { key, className: `qbot-convGroup${isOpen ? " is-open" : ""}` },
    h(
      "div",
      { className: "qbot-convGroupHeadRow" },
      h(
        "button",
        {
          type: "button",
          className: "qbot-convGroupHead",
          onClick: () => toggleGroup(key),
          "aria-expanded": isOpen
        },
        personAvatar ? h("img", { className: "qbot-avatarImg qbot-convAvatarImg", src: personAvatar, alt: "", loading: "lazy", referrerPolicy: "no-referrer" }) : h(Avatar, { kind: c.scope === "group" ? "group" : "person", size: 34 }),
        h("span", { className: "qbot-convGroupName" }, title),
        memberNum && memberNum > 0 ? h("span", { className: "qbot-convGroupMembers" }, fmt("archive.groupMembersShort", String(memberNum))) : null,
        h("span", { className: "qbot-convGroupCount" }, `${c.count}`),
        h(
          "svg",
          { className: "qbot-chevron", width: 14, height: 14, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" },
          h("path", { d: "M9 6l6 6-6 6" })
        )
      )
    ),
    isOpen ? h(
      "div",
      { className: "qbot-convMonths" },
      allMonths.length > 0 ? [
        ...shownMonths.map((m) => {
          const isActive = active?.key === key && active.month === m.month;
          return h(
            "button",
            {
              type: "button",
              key: m.month,
              className: `qbot-convMonth${isActive ? " is-active" : ""}`,
              onClick: () => void selectChat({ scope: c.scope, openid: c.openid, key, title, month: m.month })
            },
            personAvatar ? h("img", { className: "qbot-avatarImg qbot-convMonthAvatarImg", src: personAvatar, alt: "", loading: "lazy", referrerPolicy: "no-referrer" }) : miniAvatar(c.scope === "group" ? "group" : "person"),
            h(
              "span",
              { className: "qbot-convMonthMeta" },
              h("span", { className: "qbot-convMonthName" }, fmtMonth(m.month)),
              h("span", { className: "qbot-convMonthSub" }, m.lastContent || title)
            ),
            h("span", { className: "qbot-convMonthCount" }, `${m.count}`)
          );
        }),
        collapsible ? h(
          "button",
          {
            type: "button",
            key: "__toggle",
            className: "qbot-convMonthsToggle",
            onClick: () => toggleMonthsExpand(key),
            "aria-expanded": monthsAllShown
          },
          h("span", null, monthsAllShown ? t("archive.hideMonths") : fmt("archive.showMoreMonths", hiddenMonths)),
          h(
            "svg",
            {
              className: `qbot-convMonthsChevron${monthsAllShown ? " is-up" : ""}`,
              width: 14,
              height: 14,
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              strokeWidth: 2,
              strokeLinecap: "round",
              strokeLinejoin: "round",
              "aria-hidden": "true"
            },
            h("path", { d: "M6 9l6 6 6-6" })
          )
        ) : null
      ] : h("div", { className: "qbot-convMonthEmpty" }, t("archive.noMonths"))
    ) : null
  );
}

// src/client/dialogs/config-manifest-dialog.tsx
var React7 = __toESM(require("react"), 1);
function issueText(issue, lang) {
  switch (issue.code) {
    case "syntax":
      return fmt("manifest.issue.syntax", issue.detail ?? "");
    case "notObject":
      return t("manifest.issue.notObject");
    case "unknown":
      return fmt("manifest.issue.unknown", issue.path);
    case "enum":
      return fmt("manifest.issue.enum", issue.path, issue.detail ?? "");
    case "range":
      return fmt("manifest.issue.range", issue.path, issue.detail ?? "");
    case "override":
      return fmt("manifest.issue.override", issue.path, issue.detail ?? "");
    case "type": {
      const key = issue.path.split(".")[0];
      const meta = CONFIG_FIELDS.find((m) => m.key === key);
      return fmt("manifest.issue.type", issue.path, meta ? expectText(meta, lang) : "");
    }
  }
}
function typeBadge(meta, lang) {
  switch (meta.type) {
    case "string":
      return lang === 0 ? "字符串" : "string";
    case "number":
      return lang === 0 ? "整数" : "integer";
    case "boolean":
      return "boolean";
    case "string[]":
      return "string[]";
    case "enum":
      return lang === 0 ? "枚举" : "enum";
    case "object":
      return lang === 0 ? "对象" : "object";
    case "object[]":
      return lang === 0 ? "对象数组" : "object[]";
  }
}
function limitValue(meta) {
  if (meta.type === "number" && (meta.min !== void 0 || meta.max !== void 0)) {
    return `[${meta.min ?? "−∞"}, ${meta.max ?? "∞"}]`;
  }
  if (meta.type === "enum" && meta.options?.length) {
    return meta.options.map((o) => `"${o}"`).join(" / ");
  }
  return "";
}
var HELP_LABELS = {
  range: ["范围", "Range"],
  values: ["可选", "Values"],
  example: ["示例", "Example"],
  note: ["配错会", "If wrong"]
};
function ConfigManifestDialog(props) {
  const { appId, rpcCall, onClose, onSaved } = props;
  useLocale();
  const lang = t("common.langProbe") === "简体中文" ? 0 : 1;
  const [text, setText] = React7.useState("");
  const [baseline, setBaseline] = React7.useState("");
  const [loading, setLoading] = React7.useState(true);
  const [loadErr, setLoadErr] = React7.useState("");
  const [saving, setSaving] = React7.useState(false);
  const [notice, setNotice] = React7.useState(null);
  const [query, setQuery] = React7.useState("");
  const [collapsed, setCollapsed] = React7.useState({});
  const [hitLine, setHitLine] = React7.useState(0);
  const textareaRef = React7.useRef(null);
  const gutterRef = React7.useRef(null);
  const load = React7.useCallback(async () => {
    setLoading(true);
    setLoadErr("");
    setNotice(null);
    try {
      const res = await rpcCall("config.get", { appId });
      if (!res.ok) {
        setLoadErr(errText(res.error));
        return;
      }
      const config = val(res)?.config ?? {};
      const pretty = JSON.stringify(config, null, 2);
      setText(pretty);
      setBaseline(pretty);
    } catch (e) {
      setLoadErr(e instanceof Error ? e.message : String(e));
    } finally {
      setLoading(false);
    }
  }, [appId, rpcCall]);
  React7.useEffect(() => {
    void load();
  }, [load]);
  const result = React7.useMemo(() => parseAndValidate(text), [text]);
  const issues = result.issues;
  const dirty = text !== baseline;
  const errorLines = React7.useMemo(() => {
    const lines = /* @__PURE__ */ new Set();
    const source = text.split("\n");
    for (const issue of issues) {
      if (issue.code === "syntax") {
        const line = /line\s+(\d+)/i.exec(issue.detail ?? "");
        if (line) lines.add(Number(line[1]));
        continue;
      }
      if (!issue.path) continue;
      const leaf = issue.path.split(".").pop() ?? "";
      const idx = source.findIndex((l) => l.includes(`"${leaf}"`));
      if (idx >= 0) lines.add(idx + 1);
    }
    return lines;
  }, [text, issues]);
  React7.useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 6e3);
    return () => window.clearTimeout(timer);
  }, [notice]);
  React7.useEffect(() => {
    if (!hitLine) return;
    const timer = window.setTimeout(() => setHitLine(0), 1800);
    return () => window.clearTimeout(timer);
  }, [hitLine]);
  const locateKey = (key) => {
    const ta = textareaRef.current;
    if (!ta) return;
    const lines = text.split("\n");
    const quoted = `"${key}"`;
    let line = lines.findIndex((l) => l.startsWith(`  ${quoted}:`));
    if (line < 0) line = lines.findIndex((l) => l.includes(quoted));
    if (line < 0) return;
    let offset = 0;
    for (let i = 0; i < line; i++) offset += lines[i].length + 1;
    const col = Math.max(0, lines[line].indexOf(quoted));
    ta.focus();
    ta.setSelectionRange(offset + col, offset + col + quoted.length);
    const cs = window.getComputedStyle(ta);
    const lineHeight = Number.parseFloat(cs.lineHeight) || 20;
    const padTop = Number.parseFloat(cs.paddingTop) || 0;
    ta.scrollTop = Math.max(0, padTop + line * lineHeight - ta.clientHeight / 3);
    if (gutterRef.current) gutterRef.current.scrollTop = ta.scrollTop;
    setHitLine(line + 1);
  };
  const locateIssue = (issue) => {
    const ta = textareaRef.current;
    if (!ta) return;
    if (issue.code === "syntax") {
      const line = /line\s+(\d+)/i.exec(issue.detail ?? "");
      if (!line) return;
      const lines = text.split("\n");
      let offset = 0;
      for (let i = 0; i < Number(line[1]) - 1 && i < lines.length; i++) offset += lines[i].length + 1;
      ta.focus();
      ta.setSelectionRange(offset, offset + Math.min(lines[Number(line[1]) - 1]?.length ?? 0, 40));
      return;
    }
    const leaf = issue.path.split(".").pop() ?? "";
    const idx = text.indexOf(`"${leaf}"`);
    if (idx < 0) return;
    ta.focus();
    ta.setSelectionRange(idx, idx + leaf.length + 2);
  };
  const reload = async () => {
    if (dirty && !await confirmDlg({ message: t("manifest.reloadConfirm") })) return;
    void load();
  };
  const save = async () => {
    if (!result.ok || issues.length > 0) {
      setNotice({ tone: "error", text: t("manifest.validateBeforeSave") });
      return;
    }
    setSaving(true);
    setNotice(null);
    try {
      const res = await rpcCall("config.save", { appId, ...result.value ?? {} });
      if (!res.ok) {
        setNotice({ tone: "error", text: errText(res.error) });
        return;
      }
      setBaseline(text);
      onSaved();
      onClose();
    } catch (e) {
      setNotice({ tone: "error", text: e instanceof Error ? e.message : String(e) });
    } finally {
      setSaving(false);
    }
  };
  const q = query.trim().toLowerCase();
  const helpGroups = CONFIG_GROUPS.map((group) => {
    const fields = CONFIG_FIELDS.filter((m) => {
      if (m.groupOnly) return false;
      if (m.group !== group.id) return false;
      if (!q) return true;
      return m.key.toLowerCase().includes(q) || m.help[0].toLowerCase().includes(q) || m.help[1].toLowerCase().includes(q) || (m.example?.[0].toLowerCase().includes(q) ?? false) || (m.example?.[1].toLowerCase().includes(q) ?? false) || (m.notes?.[0].toLowerCase().includes(q) ?? false) || (m.notes?.[1].toLowerCase().includes(q) ?? false);
    });
    return { group, fields };
  }).filter((g) => g.fields.length > 0);
  const lineCount = text.split("\n").length;
  const shownCount = helpGroups.reduce((n, g) => n + g.fields.length, 0);
  const helpGroupNode = ({ group, fields }) => {
    const isCollapsed = Boolean(collapsed[group.id]);
    return h(
      "div",
      { className: "qbot-cmHelpGroup", key: group.id },
      h(
        "button",
        {
          type: "button",
          className: "qbot-cmHelpGroupHead",
          onClick: () => setCollapsed((c) => ({ ...c, [group.id]: !c[group.id] }))
        },
        h("span", { className: "qbot-cmHelpChevron" }, isCollapsed ? "▸" : "▾"),
        h("strong", null, group.label[lang]),
        h("span", { className: "qbot-cmHelpGroupCount" }, String(fields.length))
      ),
      !isCollapsed ? h("div", { className: "qbot-cmHelpGroupDesc" }, group.desc[lang]) : null,
      !isCollapsed ? h(
        "div",
        { className: "qbot-cmHelpFields" },
        fields.map((m) => {
          const limit = limitValue(m);
          return h(
            "button",
            {
              type: "button",
              key: m.key,
              className: "qbot-cmHelpField qbot-cmHelpFieldBtn",
              title: t("manifest.locateHint"),
              onClick: () => locateKey(m.key)
            },
            h(
              "div",
              { className: "qbot-cmHelpFieldTop" },
              h("code", { className: "qbot-cmHelpKey", title: m.key }, m.key),
              h("span", { className: "qbot-cmHelpType" }, typeBadge(m, lang))
            ),
            h("p", { className: "qbot-cmHelpText" }, m.help[lang]),
            limit ? h(
              "div",
              { className: "qbot-cmHelpLine" },
              h(
                "span",
                { className: "qbot-cmHelpTag qbot-cmHelpTagRange" },
                (m.type === "enum" ? HELP_LABELS.values : HELP_LABELS.range)[lang]
              ),
              h("code", { className: "qbot-cmHelpValue" }, limit)
            ) : null,
            m.example ? h(
              "div",
              { className: "qbot-cmHelpLine" },
              h("span", { className: "qbot-cmHelpTag qbot-cmHelpTagExample" }, HELP_LABELS.example[lang]),
              h("code", { className: "qbot-cmHelpValue" }, m.example[lang])
            ) : null,
            m.notes ? h(
              "div",
              { className: "qbot-cmHelpNote" },
              h("span", { className: "qbot-cmHelpNoteTag" }, HELP_LABELS.note[lang]),
              h("span", { className: "qbot-cmHelpNoteText" }, m.notes[lang])
            ) : null
          );
        })
      ) : null
    );
  };
  return h(
    "div",
    { className: props.embedded ? "qbot-embedShell" : "qbot-modalOverlay" },
    h(
      "div",
      {
        ...props.embedded ? { className: "qbot-modal qbot-cmModal is-embedded", role: "dialog", "aria-label": t("manifest.title") } : { className: "qbot-modal qbot-cmModal", role: "dialog", "aria-modal": "true", "aria-label": t("manifest.title") }
      },
      // ── 头部 ──
      h(
        "div",
        { className: "qbot-modalHead" },
        h(
          "div",
          null,
          h("strong", null, t("manifest.title")),
          h("p", null, t("manifest.hint"))
        ),
        // 内嵌成 tab 之后没有「关闭」可言：切 tab 就走，× 只在弹窗形态下渲染。
        props.embedded ? null : h("button", {
          className: "qbot-modalClose",
          type: "button",
          "aria-label": t("common.close"),
          onClick: onClose
        }, "×")
      ),
      // ── 主体：左编辑器 / 右帮助 ──
      h(
        "div",
        { className: "qbot-cmBody" },
        h(
          "section",
          { className: "qbot-cmEditorPane" },
          h(
            "div",
            { className: "qbot-cmPaneHead" },
            h("strong", null, t("manifest.editorTitle")),
            h(
              "span",
              { className: `qbot-cmStatus${issues.length ? " is-error" : " is-ok"}` },
              issues.length ? fmt("manifest.issueCount", String(issues.length)) : fmt("manifest.validCount", String(Object.keys(result.value ?? {}).length))
            )
          ),
          h(
            "div",
            { className: "qbot-cmCodeWrap" },
            h(
              "div",
              { className: "qbot-cmGutter", ref: gutterRef },
              Array.from({ length: lineCount }, (_, i) => h("div", {
                key: i,
                className: [errorLines.has(i + 1) ? "is-err" : "", hitLine === i + 1 ? "is-hit" : ""].filter(Boolean).join(" ")
              }, String(i + 1)))
            ),
            h("textarea", {
              ref: textareaRef,
              className: "qbot-cmCode",
              value: text,
              spellCheck: false,
              "aria-label": t("manifest.editorTitle"),
              onChange: (e) => setText(e.target.value),
              onScroll: (e) => {
                if (gutterRef.current) gutterRef.current.scrollTop = e.target.scrollTop;
              }
            })
          ),
          // 校验结果列表
          issues.length ? h(
            "div",
            { className: "qbot-cmIssues", role: "alert" },
            issues.map((issue, i) => h(
              "button",
              {
                key: `${issue.code}-${issue.path}-${i}`,
                type: "button",
                className: "qbot-cmIssue",
                title: t("manifest.locateHint"),
                onClick: () => locateIssue(issue)
              },
              h("span", { className: "qbot-cmIssuePath" }, issue.path || t("manifest.jsonRoot")),
              h("span", { className: "qbot-cmIssueMsg" }, issueText(issue, lang))
            ))
          ) : h("div", { className: "qbot-cmIssues is-empty" }, t("manifest.noIssue"))
        ),
        h(
          "section",
          { className: "qbot-cmHelpPane" },
          h(
            "div",
            { className: "qbot-cmPaneHead" },
            h("strong", null, t("manifest.helpTitle")),
            h("span", { className: "qbot-cmHelpCount" }, fmt("manifest.fieldTotal", String(shownCount)))
          ),
          h("input", {
            className: "qbot-input qbot-cmSearch",
            type: "search",
            value: query,
            placeholder: t("manifest.searchPlaceholder"),
            "aria-label": t("manifest.searchPlaceholder"),
            onChange: (e) => setQuery(e.target.value)
          }),
          h(
            "div",
            { className: "qbot-cmHelpScroll" },
            helpGroups.map((g) => helpGroupNode(g)),
            shownCount === 0 ? h("div", { className: "qbot-modalState" }, t("manifest.noHelpMatch")) : null
          )
        )
      ),
      // ── 底部 ──
      h(
        "div",
        { className: "qbot-modalFoot qbot-cmFoot" },
        h(
          "div",
          { className: "qbot-cmFootLeft" },
          notice ? h("p", { className: notice.tone === "error" ? "qbot-footError" : "qbot-footOk", role: "alert" }, notice.text) : h("span", { className: "qbot-hint" }, dirty ? t("manifest.unsavedHint") : t("manifest.saveHint"))
        ),
        h(
          "div",
          { className: "qbot-viewActions" },
          h("button", {
            className: "qbot-btn",
            type: "button",
            disabled: loading || saving,
            onClick: () => void reload()
          }, t("manifest.reload")),
          // 「取消」= 关掉弹窗；内嵌成 tab 后无窗可关，藏掉（要丢弃改动就点「重新加载」）。
          props.embedded ? null : h("button", {
            className: "qbot-btn",
            type: "button",
            disabled: saving,
            onClick: onClose
          }, t("common.cancel")),
          h("button", {
            className: "qbot-btn qbot-btnPrimary",
            type: "button",
            disabled: loading || saving || issues.length > 0,
            title: issues.length ? t("manifest.validateBeforeSave") : void 0,
            onClick: () => void save()
          }, saving ? t("common.saving") : t("common.save"))
        )
      ),
      // 加载错误覆盖层
      loadErr ? h(
        "div",
        { className: "qbot-cmLoadErr", role: "alert" },
        h("p", null, fmt("manifest.loadFailed", loadErr)),
        h("button", { className: "qbot-btn", type: "button", onClick: () => void load() }, t("common.refresh"))
      ) : null
    )
  );
}

// src/client/dialogs/override-dialog.tsx
var React9 = __toESM(require("react"), 1);

// src/client/id-picker.tsx
var React8 = __toESM(require("react"), 1);
var import_react_dom = require("react-dom");
var NOOP_RPC = async () => ({ ok: false, error: "" });
function useArchiveChats(rpcCall, appId) {
  const [chats, setChats] = React8.useState([]);
  const [loading, setLoading] = React8.useState(true);
  const [error, setError] = React8.useState("");
  const reload = React8.useCallback(async () => {
    setLoading(true);
    const res = await rpcCall("archive.chats", appId ? { appId } : {});
    if (res.ok) {
      const v = val(res) ?? {};
      setChats(Array.isArray(v.chats) ? v.chats.filter((c) => c && typeof c.openid === "string") : []);
      setError("");
    } else {
      setChats([]);
      setError(errText(res.error));
    }
    setLoading(false);
  }, [rpcCall, appId]);
  React8.useEffect(() => {
    void reload();
  }, [reload]);
  return { chats, loading, error, reload };
}
var MAX_RENDER = 50;
var MENU_MAX = 240;
var MENU_GAP = 4;
function OpenIdPicker(props) {
  const { chats, scope, value, onChange, readOnly, loading, error, placeholder, ariaLabel, rpcCall, appId } = props;
  const [open, setOpen] = React8.useState(false);
  const [editing, setEditing] = React8.useState(false);
  const inputRef = React8.useRef(null);
  const menuRef = React8.useRef(null);
  const [pos, setPos] = React8.useState({
    left: 0,
    top: 0,
    width: 0,
    placement: "bottom"
  });
  const placeMenu = React8.useCallback(() => {
    const input = inputRef.current;
    if (!input) return;
    const r = input.getBoundingClientRect();
    const spaceBelow = window.innerHeight - r.bottom;
    const placement = spaceBelow < Math.min(MENU_MAX, 180) + MENU_GAP && r.top > spaceBelow ? "top" : "bottom";
    setPos({
      left: r.left,
      top: placement === "bottom" ? r.bottom + MENU_GAP : r.top - MENU_GAP,
      width: r.width,
      placement
    });
  }, []);
  const openMenu = React8.useCallback(() => {
    placeMenu();
    setOpen(true);
  }, [placeMenu]);
  React8.useEffect(() => {
    if (!open || readOnly) return;
    placeMenu();
    const onDoc = (e) => {
      const target = e.target;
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
  const pool = React8.useMemo(() => chats.filter((c) => c.scope === scope), [chats, scope]);
  const groupInfoMap = useGroupInfos(rpcCall ?? NOOP_RPC, appId ?? "", rpcCall ? pool.map((c) => c.openid) : []);
  const selected = pool.find((c) => c.openid === value);
  const selectedName = selected ? scope === "group" ? groupInfoMap[selected.openid]?.group_name ? String(groupInfoMap[selected.openid].group_name) : "" : selected.name : "";
  const showingName = Boolean(selectedName);
  const displayText = showingName ? selectedName : value;
  const fieldValue = editing && !readOnly ? value : displayText;
  const q = value.trim().toLowerCase();
  const list = q ? pool.filter(
    (c) => c.openid.toLowerCase().includes(q) || (c.name || "").toLowerCase().includes(q) || (c.lastSenderName || "").toLowerCase().includes(q) || (groupInfoMap[c.openid]?.group_name || "").toLowerCase().includes(q)
  ) : pool;
  const shown = list.slice(0, MAX_RENDER);
  const itemTitle = (c) => scope === "c2c" ? c.name || t("idpick.user") : groupInfoMap[c.openid]?.group_name ? String(groupInfoMap[c.openid].group_name) : c.lastSenderName ? fmt("idpick.groupRecentSpeaker", c.lastSenderName) : t("sched.form.scopeGroup");
  const memberNum = (c) => {
    const n = groupInfoMap[c.openid]?.group_member_num;
    return typeof n === "number" && n > 0 ? n : 0;
  };
  const menuStyle = {
    left: pos.left,
    width: pos.width,
    maxHeight: MENU_MAX,
    ...pos.placement === "bottom" ? { top: pos.top } : { bottom: window.innerHeight - pos.top }
  };
  return h(
    "div",
    { className: "qbot-idPicker", "data-open": open ? "true" : void 0 },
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
      onKeyDown: (ev) => {
        if (ev.key === "Escape") {
          setOpen(false);
          inputRef.current?.blur();
        }
      },
      onChange: (ev) => {
        openMenu();
        onChange(ev.target.value);
      },
      "aria-label": ariaLabel ?? t("sched.form.recipient")
    }),
    open && !readOnly ? (0, import_react_dom.createPortal)(
      h(
        "div",
        {
          ref: menuRef,
          className: `qbot-idPickerMenu is-${pos.placement}`,
          role: "listbox",
          "aria-label": t("idpick.title"),
          style: menuStyle,
          // 菜单整体保住输入框焦点：点候选项 / 滚动条都不触发 blur 关闭。
          onMouseDown: (ev) => ev.preventDefault()
        },
        loading ? h("div", { className: "qbot-idPickerState" }, t("idpick.loading")) : error ? h("div", { className: "qbot-idPickerState" }, fmt("notice.archiveReadFailed", error)) : shown.length === 0 ? h(
          "div",
          { className: "qbot-idPickerState" },
          pool.length === 0 ? t("idpick.empty") : t("idpick.noMatch")
        ) : [
          ...shown.map(
            (c) => h(
              "button",
              {
                key: `${c.scope}:${c.openid}`,
                type: "button",
                role: "option",
                "aria-selected": c.openid === value,
                className: `qbot-idPickerItem${c.openid === value ? " is-current" : ""}`,
                // 阻止 mousedown 默认行为保住输入框焦点，避免 blur 先于 click 关闭菜单。
                onMouseDown: (ev) => ev.preventDefault(),
                onClick: () => {
                  onChange(c.openid);
                  setEditing(false);
                  setOpen(false);
                  inputRef.current?.blur();
                }
              },
              h(
                "span",
                { className: "qbot-idPickerHead" },
                h("span", { className: "qbot-idPickerName" }, itemTitle(c)),
                scope === "group" && memberNum(c) > 0 ? h(
                  "span",
                  { className: "qbot-convGroupMembers", title: fmt("archive.groupMemberNum", String(memberNum(c))) },
                  fmt("archive.groupMembersShort", String(memberNum(c)))
                ) : null
              ),
              h(
                "span",
                { className: "qbot-idPickerId" },
                fmt(scope === "group" ? "idpick.groupIdLabel" : "idpick.userIdLabel", c.openid)
              )
            )
          ),
          list.length > shown.length ? h("div", { className: "qbot-idPickerState" }, fmt("idpick.candidates", list.length)) : null
        ]
      ),
      document.body
    ) : null
  );
}

// src/client/dialogs/override-dialog.tsx
function buildDraft(overrides, openid) {
  const ov = openid ? overrides[openid] ?? {} : {};
  const tri = (v) => v === void 0 || v === null ? "" : v ? "on" : "off";
  const num2 = (v) => v === void 0 || v === null ? "" : String(v);
  return {
    openid,
    chatMode: ov.chatMode === "agent" || ov.chatMode === "direct" ? ov.chatMode : "",
    directHistoryMax: num2(ov.directHistoryMax),
    groupFullReply: tri(ov.groupFullReply),
    valueThreshold: num2(ov.valueThreshold),
    atContextMessages: num2(ov.atContextMessages),
    groupCooldownMs: num2(ov.groupCooldownMs),
    senderCooldownMs: num2(ov.senderCooldownMs),
    markdownReply: tri(ov.markdownReply),
    memoryEnabled: tri(ov.memoryEnabled),
    replyChunkChars: num2(ov.replyChunkChars),
    maxRepliesPerMessage: num2(ov.maxRepliesPerMessage),
    bannedWords: Array.isArray(ov.bannedWords) ? ov.bannedWords.join(", ") : ""
  };
}
function OverrideDialog(props) {
  const { overrides, editOpenid, rpcCall, appId, onClose, onSave } = props;
  const [draft, setDraft] = React9.useState(() => buildDraft(overrides, editOpenid));
  const [error, setError] = React9.useState("");
  const [saving, setSaving] = React9.useState(false);
  const archiveChats = useArchiveChats(rpcCall, appId);
  React9.useEffect(() => {
    if (!error) return;
    const timer = setTimeout(() => setError(""), 8e3);
    return () => clearTimeout(timer);
  }, [error]);
  const setOverrideField = (key, value) => {
    setError("");
    setDraft((prev) => ({ ...prev, [key]: value }));
  };
  const saveOverride = async () => {
    const d = draft;
    const openid = d.openid.trim();
    if (!openid) {
      setError(t("group.required"));
      return;
    }
    const ov = {};
    if (d.chatMode === "agent" || d.chatMode === "direct") ov.chatMode = d.chatMode;
    if (d.directHistoryMax !== "") ov.directHistoryMax = Number(d.directHistoryMax);
    if (d.groupFullReply) ov.groupFullReply = d.groupFullReply === "on";
    if (d.valueThreshold !== "") ov.valueThreshold = Number(d.valueThreshold);
    if (d.atContextMessages !== "") ov.atContextMessages = Number(d.atContextMessages);
    if (d.groupCooldownMs !== "") ov.groupCooldownMs = Number(d.groupCooldownMs);
    if (d.senderCooldownMs !== "") ov.senderCooldownMs = Number(d.senderCooldownMs);
    if (d.markdownReply) ov.markdownReply = d.markdownReply === "on";
    if (d.memoryEnabled) ov.memoryEnabled = d.memoryEnabled === "on";
    if (d.replyChunkChars !== "") ov.replyChunkChars = Number(d.replyChunkChars);
    if (d.maxRepliesPerMessage !== "") ov.maxRepliesPerMessage = Number(d.maxRepliesPerMessage);
    if (d.bannedWords.trim()) {
      ov.bannedWords = d.bannedWords.split(/[,，]/).map((w) => w.trim()).filter(Boolean);
    }
    const next = { ...overrides };
    if (Object.keys(ov).length === 0) {
      if (!editOpenid) {
        setError(t("group.overrideRequired"));
        return;
      }
      delete next[openid];
    } else {
      next[openid] = ov;
    }
    setSaving(true);
    try {
      const r = await onSave(next, openid);
      if (r && r.ok === false) {
        setError(r.error || t("common.saveFailed"));
        return;
      }
      onClose();
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setSaving(false);
    }
  };
  const ovGroup = (groupKey, index, title, fields) => h(
    "section",
    { className: "qbot-ovGroup", key: groupKey },
    h(
      "header",
      { className: "qbot-ovGroupHead" },
      h("span", { className: "qbot-ovGroupIndex", "aria-hidden": "true" }, String(index).padStart(2, "0")),
      h("h3", null, title),
      h("span", { className: "qbot-ovGroupLine", "aria-hidden": "true" })
    ),
    h("div", { className: "qbot-ovGrid" }, ...fields)
  );
  const ovField = (label, hint, control, opts) => h(
    "div",
    {
      className: "qbot-ovField",
      key: label,
      style: { "--ov-span": String(opts?.wide ? 12 : opts?.span ?? 4) }
    },
    h("span", { className: "qbot-ovLabel" }, label),
    h("div", { className: "qbot-ovControl" }, control),
    hint ? h("span", { className: "qbot-ovHint" }, hint) : null
  );
  const ovSelect = (field2, ariaLabel, options) => h("select", {
    className: "qbot-settingSelect",
    value: String(draft[field2] ?? ""),
    onChange: (ev) => setOverrideField(String(field2), ev.target.value),
    "aria-label": ariaLabel
  }, ...options);
  const triOptions = () => [
    h("option", { key: "", value: "" }, t("group.followDefault")),
    h("option", { key: "on", value: "on" }, t("conn.enable")),
    h("option", { key: "off", value: "off" }, t("conn.disable"))
  ];
  const numOptions = (candidates, labelFn) => [
    h("option", { key: "", value: "" }, t("group.followDefault")),
    ...candidates.map((n) => h("option", { key: n, value: String(n) }, labelFn(n)))
  ];
  const form = h(
    "div",
    { className: "qbot-ovForm" },
    ovGroup("identity", 1, t("group.secIdentity"), [
      ovField(
        t("group.openid"),
        t("group.openidHintPicker"),
        h(OpenIdPicker, {
          chats: archiveChats.chats,
          rpcCall,
          appId,
          scope: "group",
          value: String(draft.openid ?? ""),
          readOnly: Boolean(editOpenid),
          loading: archiveChats.loading,
          error: archiveChats.error,
          placeholder: t("group.openid"),
          onChange: (v) => setOverrideField("openid", v),
          ariaLabel: t("group.openid")
        }),
        { wide: true }
      )
    ]),
    ovGroup("session", 2, t("group.secSession"), [
      ovField(
        t("session.chatMode"),
        t("group.chatModeHint"),
        ovSelect("chatMode", t("session.chatMode"), [
          h("option", { key: "", value: "" }, t("group.followDefault")),
          h("option", { key: "agent", value: "agent" }, t("session.chatModeAgent")),
          h("option", { key: "direct", value: "direct" }, t("session.chatModeDirect"))
        ]),
        { span: 6 }
      ),
      ovField(
        t("group.directHistoryMax"),
        t("group.directHistoryMaxHint"),
        ovSelect("directHistoryMax", t("group.directHistoryMax"), numOptions(
          [0, 5, 10, 20, 30, 50, 100],
          (n) => n === 0 ? t("tune.offZero") : fmt("override.countOption", n)
        )),
        { span: 6 }
      )
    ]),
    ovGroup("trigger", 3, t("group.secTrigger"), [
      ovField(
        t("group.fullReply"),
        t("group.fullReplyHint"),
        ovSelect("groupFullReply", t("group.fullReply"), triOptions())
      ),
      ovField(
        t("group.valueThreshold"),
        t("group.valueThresholdHint"),
        ovSelect("valueThreshold", t("group.valueThreshold"), numOptions(
          [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
          // 0 = 完全不设限（与机器人级同一语义）；早先从 1 起，群级关不掉阈值。
          (n) => n === 0 ? t("tune.allZero") : fmt("override.scoreOption", n)
        ))
      ),
      ovField(
        t("group.atContext"),
        t("group.atContextHint"),
        ovSelect("atContextMessages", t("group.atContext"), numOptions(
          [0, 2, 4, 6, 8, 10, 15, 20, 30, 50],
          (n) => n === 0 ? t("tune.offZero") : fmt("override.countOption", n)
        ))
      )
    ]),
    ovGroup("pacing", 4, t("group.secPacing"), [
      ovField(
        t("group.groupCooldown"),
        t("group.groupCooldownHint"),
        ovSelect("groupCooldownMs", t("group.groupCooldown"), numOptions(COOLDOWN_OPTIONS, cooldownLabel)),
        { span: 3 }
      ),
      ovField(
        t("group.senderCooldown"),
        t("group.senderCooldownHint"),
        ovSelect("senderCooldownMs", t("group.senderCooldown"), numOptions(COOLDOWN_OPTIONS, cooldownLabel)),
        { span: 3 }
      ),
      ovField(
        t("group.chunkLength"),
        t("group.chunkLengthHint"),
        ovSelect("replyChunkChars", t("group.chunkLength"), numOptions(
          [200, 300, 500, 800, 1e3, 1500, 2e3, 3e3, 4e3],
          (n) => String(n)
        )),
        { span: 3 }
      ),
      ovField(
        t("group.maxReplies"),
        t("group.maxRepliesHint"),
        ovSelect("maxRepliesPerMessage", t("group.maxReplies"), numOptions(
          [1, 2, 3, 4, 5, 10, 20, 50],
          (n) => fmt("override.countOption", n)
        )),
        { span: 3 }
      )
    ]),
    ovGroup("content", 5, t("group.secContent"), [
      ovField(
        t("policy.markdown"),
        t("group.markdownHint"),
        ovSelect("markdownReply", t("policy.markdown"), triOptions()),
        { span: 6 }
      ),
      // 长期记忆（memoryEnabled）已从界面移除（默认常开，仅 bots.json 可配）；
      // 草稿仍读取/回写该字段，避免保存时丢掉配置文件里已设置的值。
      ovField(
        t("feature.bannedWords"),
        t("group.bannedWordsHint"),
        TextArea({
          rows: 2,
          value: String(draft.bannedWords ?? ""),
          placeholder: t("group.bannedWordsPlaceholder"),
          onChange: (ev) => setOverrideField("bannedWords", ev.target.value),
          "aria-label": t("feature.bannedWords")
        }),
        { span: 6 }
      )
    ])
  );
  return h(
    "div",
    { className: props.embedded ? "qbot-embedShell" : "qbot-modalOverlay" },
    h(
      "div",
      {
        ...props.embedded ? { className: "qbot-modal qbot-modalWide qbot-ovModal is-embedded", role: "dialog", "aria-label": t("group.title") } : { className: "qbot-modal qbot-modalWide qbot-ovModal", role: "dialog", "aria-modal": "true", "aria-label": t("group.title") }
      },
      h(
        "div",
        { className: "qbot-modalHead" },
        h(
          "div",
          null,
          h("strong", null, editOpenid ? t("group.edit") : t("group.add")),
          h("p", null, t("group.dialogHint"))
        ),
        h("button", { className: "qbot-modalClose", type: "button", "aria-label": t("common.close"), onClick: onClose }, "×")
      ),
      h("div", { className: "qbot-modalList" }, form),
      h(
        "div",
        { className: "qbot-modalFoot" },
        error ? h("p", { className: "qbot-footError", role: "alert" }, error) : h("span", { className: "qbot-hint" }, t("group.saveHint")),
        h(
          "div",
          { className: "qbot-viewActions" },
          h("button", { className: "qbot-btn", type: "button", disabled: saving, onClick: onClose }, t("common.cancel")),
          h("button", {
            className: "qbot-btn qbot-btnPrimary",
            type: "button",
            disabled: saving,
            onClick: () => void saveOverride()
          }, saving ? t("common.saving") : t("common.save"))
        )
      )
    )
  );
}

// src/client/dialogs/platform-tools.tsx
var React13 = __toESM(require("react"), 1);

// src/shared/moderation-escalation.ts
var DEFAULT_ESCALATION = {
  escalateEnabled: true,
  escalateMode: "linear",
  escalateFactor: 1,
  escalateSteps: [],
  escalateCap: 43200
};
var MUTE_MAX_MINUTES = 43200;
var clamp = (value, min, max, fallback) => {
  const n = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
};
function normalizeEscalateSteps(raw) {
  if (!Array.isArray(raw)) return [];
  return raw.map((v) => Number(v)).filter((v) => Number.isFinite(v) && v >= 1).map((v) => Math.min(MUTE_MAX_MINUTES, Math.round(v))).slice(0, 20);
}
function escalateDuration(baseMinutes, settings, offense) {
  const base = Math.max(0, Math.floor(Number(baseMinutes) || 0));
  if (base <= 0) return 0;
  const n = Math.max(1, Math.floor(Number(offense) || 1));
  if (!settings.escalateEnabled) return base;
  const cap = Math.round(clamp(settings.escalateCap, 1, MUTE_MAX_MINUTES, MUTE_MAX_MINUTES));
  const factor = clamp(settings.escalateFactor, 0.1, 10, 1);
  let minutes;
  if (settings.escalateMode === "custom") {
    const steps = normalizeEscalateSteps(settings.escalateSteps);
    minutes = steps.length ? steps[Math.min(n, steps.length) - 1] : base * n;
  } else if (settings.escalateMode === "geometric") {
    minutes = base * Math.pow(factor, n - 1);
  } else {
    minutes = base * (1 + factor * (n - 1));
  }
  return Math.max(1, Math.min(cap, Math.round(minutes)));
}

// src/client/dialogs/ai-chat-panel.tsx
var React10 = __toESM(require("react"), 1);
function AiOpsLogPanel(props) {
  const { rpcCall, appId, scope, groupOpenid, guildId } = props;
  useLocale();
  const [logs, setLogs] = React10.useState([]);
  const [loading, setLoading] = React10.useState(false);
  const [usage, setUsage] = React10.useState({ local: 0, cache: 0, llm: 0, savedTokens: 0 });
  const load = React10.useCallback(async () => {
    setLoading(true);
    try {
      const [logRes, statRes] = await Promise.all([
        rpcCall("ai.logs", { appId, scope, groupOpenid, guildId, limit: 30 }),
        rpcCall("ai.stats", { scope })
      ]);
      if (logRes.ok) {
        const rows = val(logRes)?.logs;
        setLogs(Array.isArray(rows) ? rows.slice(0, 30) : []);
      }
      if (statRes.ok) {
        const s = val(statRes)?.stats ?? {};
        setUsage({
          local: Number(s.local) || 0,
          cache: Number(s.cache) || 0,
          llm: Number(s.llm) || 0,
          savedTokens: Number(s.savedTokens) || 0
        });
      }
    } catch {
    } finally {
      setLoading(false);
    }
  }, [rpcCall, appId, scope, groupOpenid, guildId]);
  React10.useEffect(() => {
    let alive = true;
    void load();
    const timer = setInterval(() => {
      if (alive) void load();
    }, 15e3);
    return () => {
      alive = false;
      clearInterval(timer);
    };
  }, [load]);
  const sourceLabel = (s) => s === "local" ? t("ai.srcLocal") : s === "llm" ? t("ai.srcLlm") : s === "cache" ? t("ai.srcCache") : s === "none" ? t("ai.srcNone") : "";
  const targetOf = (row) => {
    if (row.scope === "group") return row.groupOpenid;
    return row.channelId || row.guildId;
  };
  return h(
    "div",
    { className: "qbot-aiPanel" },
    h(
      "div",
      { className: "qbot-aiHead" },
      h(
        "div",
        null,
        h("strong", null, t(scope === "guild" ? "ai.titleGuild" : "ai.titleGroup")),
        h("p", { className: "qbot-aiSub" }, t(scope === "guild" ? "ai.subtitleGuild" : "ai.subtitleGroup"))
      ),
      h("button", {
        className: "qbot-btn",
        type: "button",
        disabled: loading,
        onClick: () => void load()
      }, loading ? t("common.refreshing") : t("ai.refresh"))
    ),
    h("p", { className: "qbot-aiDisclaimer" }, t(scope === "guild" ? "ai.disclaimerGuild" : "ai.disclaimerGroup")),
    h(
      "div",
      { className: "qbot-aiBody" },
      h(
        "div",
        { className: "qbot-aiTimeline" },
        logs.length === 0 ? h(
          "div",
          { className: "qbot-aiTlRow is-empty" },
          h("div", { className: "qbot-aiTlTime" }, "—"),
          h("div", { className: "qbot-aiTlNode" }),
          h(
            "div",
            { className: "qbot-aiTlContent" },
            h("div", { className: "qbot-aiEmpty" }, t("ai.logEmpty"))
          )
        ) : logs.map((row) => {
          const target = targetOf(row);
          return h(
            "div",
            {
              key: row.id,
              className: `qbot-aiTlRow is-${row.ok ? "ok" : "fail"}`
            },
            h("div", { className: "qbot-aiTlTime" }, formatTime(row.at)),
            h("div", { className: "qbot-aiTlNode" }),
            h(
              "div",
              { className: "qbot-aiTlContent" },
              h(
                "div",
                {
                  className: `qbot-aiLog is-${row.ok ? "ok" : "fail"}`
                },
                h(
                  "div",
                  { className: "qbot-aiLogHead" },
                  row.source ? h("span", { className: `qbot-aiSrc is-${row.source}` }, sourceLabel(row.source)) : null,
                  h("span", { className: "qbot-aiLogState" }, row.ok ? t("ai.logOk") : t("ai.logFail"))
                ),
                h("div", { className: "qbot-aiLogAction" }, row.actionLabel || row.action || "—"),
                h("div", { className: "qbot-aiLogText" }, row.text),
                h("div", { className: "qbot-aiBubble" }, row.reply || row.error || ""),
                target ? h("div", { className: "qbot-aiLogTarget" }, fmt("ai.logTarget", target)) : null
              )
            )
          );
        })
      )
    ),
    h(
      "div",
      { className: "qbot-aiUsage" },
      h("span", null, t("ai.usage")),
      h("span", null, fmt("ai.usageStat", usage.local, usage.cache, usage.llm, usage.savedTokens))
    )
  );
}
var AiChatPanel = AiOpsLogPanel;

// src/client/views/auto-reply-manager.tsx
var React11 = __toESM(require("react"), 1);
function AutoReplyManager(props) {
  const { rules, groupName, onSave, onNotify } = props;
  const [draft, setDraft] = React11.useState(() => rules.map((r) => ({ ...r })));
  const [saving, setSaving] = React11.useState(false);
  const [active, setActive] = React11.useState(0);
  const [dragDx, setDragDx] = React11.useState(0);
  const [dragging, setDragging] = React11.useState(false);
  const dragRef = React11.useRef(null);
  const movedRef = React11.useRef(false);
  const [dialog, setDialog] = React11.useState(null);
  const [dlgKeyword, setDlgKeyword] = React11.useState("");
  const [dlgMatch, setDlgMatch] = React11.useState("contains");
  const [dlgReply, setDlgReply] = React11.useState("");
  const [dlgError, setDlgError] = React11.useState("");
  const rulesKey = JSON.stringify(rules);
  React11.useEffect(() => {
    setDraft(rules.map((r) => ({ ...r })));
    setActive((cur) => rules.length ? Math.min(cur, rules.length - 1) : 0);
    setDialog(null);
    setDlgError("");
  }, [rulesKey]);
  const dirty = JSON.stringify(draft) !== rulesKey;
  const persist = async (next) => {
    setSaving(true);
    try {
      const res = await onSave(next);
      if (!res.ok) {
        const message = String(res.error ?? t("common.operationFailed"));
        onNotify(message, "error");
        return { ok: false, error: message };
      }
      setDraft(next);
      onNotify(fmt("ar.saved", String(next.length)));
      return { ok: true };
    } finally {
      setSaving(false);
    }
  };
  const add = () => {
    setDialog({ mode: "add" });
    setDlgKeyword("");
    setDlgMatch("contains");
    setDlgReply("");
    setDlgError("");
  };
  const startEdit = (i) => {
    const rule = draft[i];
    if (!rule) return;
    setDialog({ mode: "edit", index: i });
    setDlgKeyword(rule.keyword);
    setDlgMatch(rule.match === "exact" ? "exact" : "contains");
    setDlgReply(rule.reply);
    setDlgError("");
  };
  const closeDialog = () => {
    setDialog(null);
    setDlgError("");
  };
  const submitDialog = async () => {
    if (!dialog) return;
    const keyword = dlgKeyword.trim();
    const reply = dlgReply.trim();
    if (!keyword || !reply) {
      setDlgError(t("ar.incomplete"));
      return;
    }
    const rule = { keyword, reply, match: dlgMatch === "exact" ? "exact" : "contains" };
    const next = dialog.mode === "add" ? [...draft, rule] : draft.map((r2, i) => i === dialog.index ? rule : r2);
    const idx = dialog.mode === "add" ? draft.length : dialog.index;
    setActive(idx);
    const r = await persist(next);
    if (!r.ok) {
      setDlgError(r.error ?? t("common.operationFailed"));
      return;
    }
    closeDialog();
  };
  const remove = async (index) => {
    const ok = await confirmDlg({ message: fmt("ar.removeConfirm", String(index + 1)), danger: true });
    if (!ok) return;
    const next = draft.filter((_, i) => i !== index);
    setActive((cur) => {
      if (index < cur) return cur - 1;
      if (index === cur) return Math.max(0, Math.min(next.length - 1, cur));
      return cur;
    });
    await persist(next);
  };
  const save = async () => {
    const clean = draft.map((r) => ({ keyword: r.keyword.trim(), reply: r.reply.trim(), match: r.match })).filter((r) => r.keyword && r.reply);
    if (clean.length !== draft.length) {
      onNotify(t("ar.incomplete"), "error");
      return;
    }
    await persist(clean);
  };
  const step = (dir) => setActive((cur) => {
    const n = draft.length;
    if (n <= 2) return Math.max(0, Math.min(n - 1, cur + dir));
    return (cur + dir + n) % n;
  });
  const validCount = draft.filter((r) => r.keyword.trim() && r.reply.trim()).length;
  const ruleCard = (r, i) => {
    const n = draft.length;
    const rawOff = i - active;
    const off = n > 2 ? (rawOff % n + n) % n > n / 2 ? (rawOff % n + n) % n - n : (rawOff % n + n) % n : rawOff;
    const abs = Math.abs(off);
    const isActive = off === 0;
    const stop = (e) => e.stopPropagation();
    return h(
      "article",
      {
        key: i,
        className: `qbot-ptModCard qbot-arStageCard${isActive ? " is-active" : ""}`,
        role: "button",
        tabIndex: isActive ? 0 : -1,
        "aria-current": isActive ? "true" : void 0,
        style: {
          transform: `translateX(${off * 178 + dragDx}px) rotateY(${off * -18}deg) translateZ(${-Math.min(abs, 3) * 85}px) scale(${1 - Math.min(abs, 3) * 0.05})`,
          zIndex: String(20 - Math.min(abs, 6)),
          opacity: abs > 3 ? 0 : Math.max(0.35, 1 - Math.max(0, abs - 1) * 0.3),
          pointerEvents: abs > 3 ? "none" : "auto",
          visibility: abs > 4 ? "hidden" : "visible"
        },
        onClick: () => {
          if (!isActive && !movedRef.current) setActive(i);
        },
        onKeyDown: (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setActive(i);
          }
        }
      },
      h(
        "div",
        { className: "qbot-ptModCardTop" },
        h("span", { className: "qbot-ptModRecAvatar", "aria-hidden": "true" }, String(i + 1)),
        h("span", { className: "qbot-ptModRecWho" }, fmt("ar.ruleTitle", String(i + 1))),
        h(
          "span",
          { className: `qbot-ptModLevel${r.match === "exact" ? " is-medium" : ""}` },
          r.match === "exact" ? t("ar.matchExact") : t("ar.matchContains")
        ),
        h(
          "div",
          { className: "qbot-arOps" },
          h("button", {
            className: "qbot-arTextBtn",
            type: "button",
            title: t("ar.editBtn"),
            onClick: (e) => {
              stop(e);
              startEdit(i);
            }
          }, t("ar.editBtn")),
          h("button", {
            className: "qbot-arIconBtn qbot-arDel",
            type: "button",
            title: t("ar.removeBtn"),
            onClick: (e) => {
              stop(e);
              void remove(i);
            }
          }, "×")
        )
      ),
      h(
        "div",
        { className: "qbot-arViewLines" },
        h(
          "div",
          { className: "qbot-ptModRecReason" },
          h("span", { className: "qbot-ptModRecReasonTag" }, t("ar.ifTag")),
          h("span", null, r.keyword.trim() || "—")
        ),
        h(
          "div",
          { className: "qbot-ptModRecReason" },
          h("span", { className: "qbot-ptModRecReasonTag" }, t("ar.thenTag")),
          h("span", null, r.reply.trim() || "—")
        )
      )
    );
  };
  const dialogView = dialog ? h(
    "div",
    { className: "qbot-modalOverlay", role: "presentation" },
    h(
      "div",
      {
        className: "qbot-modal qbot-arDialog",
        role: "dialog",
        "aria-modal": "true",
        "aria-label": dialog.mode === "add" ? t("ar.add") : t("ar.editBtn")
      },
      h(
        "div",
        { className: "qbot-modalHead" },
        h(
          "div",
          null,
          h("strong", null, dialog.mode === "add" ? t("ar.add") : fmt("ar.ruleTitle", String(dialog.index + 1))),
          h("p", null, t("ar.hint"))
        ),
        h("button", {
          className: "qbot-modalClose",
          type: "button",
          "aria-label": t("common.close"),
          onClick: closeDialog
        }, "×")
      ),
      h(
        "div",
        { className: "qbot-modalList" },
        h(
          "div",
          { className: "qbot-arDialogForm" },
          h(
            "label",
            { className: "qbot-arField" },
            h("span", null, t("ar.keyword")),
            h("input", {
              className: "qbot-settingInput",
              value: dlgKeyword,
              placeholder: t("ar.keywordPlaceholder"),
              onChange: (e) => {
                setDlgError("");
                setDlgKeyword(String(e?.target?.value ?? ""));
              }
            })
          ),
          h(
            "label",
            { className: "qbot-arField" },
            h("span", null, t("ar.match")),
            h(
              "select",
              {
                className: "qbot-settingSelect",
                value: dlgMatch,
                onChange: (e) => setDlgMatch(e.target.value === "exact" ? "exact" : "contains")
              },
              h("option", { value: "contains" }, t("ar.matchContains")),
              h("option", { value: "exact" }, t("ar.matchExact"))
            )
          ),
          h(
            "label",
            { className: "qbot-arField" },
            h("span", null, t("ar.reply")),
            h("textarea", {
              className: "qbot-textarea",
              rows: 3,
              value: dlgReply,
              placeholder: t("ar.replyPlaceholder"),
              onChange: (e) => {
                setDlgError("");
                setDlgReply(String(e?.target?.value ?? ""));
              }
            })
          )
        )
      ),
      h(
        "div",
        { className: "qbot-modalFoot" },
        dlgError ? h("p", { className: "qbot-footError", role: "alert" }, dlgError) : h("span", { className: "qbot-hint" }, groupName ? fmt("ar.scopeHint", groupName) : t("ar.hint")),
        h(
          "div",
          { className: "qbot-viewActions" },
          h("button", { className: "qbot-btn", type: "button", onClick: closeDialog }, t("common.cancel")),
          h("button", {
            className: "qbot-btn qbot-btnPrimary",
            type: "button",
            disabled: saving,
            onClick: () => void submitDialog()
          }, saving ? t("common.saving") : t("common.save"))
        )
      )
    )
  ) : null;
  return h(
    "div",
    { className: "qbot-arPane" },
    h(
      "div",
      { className: `qbot-arHero${validCount ? " is-on" : ""}` },
      h("div", { className: "qbot-arHeroIcon", "aria-hidden": "true" }, "✦"),
      h(
        "div",
        { className: "qbot-arHeroMain" },
        h(
          "div",
          { className: "qbot-arHeroTitle" },
          h("h3", null, t("ar.title")),
          h("span", { className: "qbot-arHeroStat" }, fmt("ar.count", String(validCount)))
        ),
        h("p", { className: "qbot-ovHint" }, t("ar.hint")),
        groupName ? h("p", { className: "qbot-arScopeHint" }, fmt("ar.scopeHint", groupName)) : null
      )
    ),
    draft.length ? h(
      "div",
      {
        className: `qbot-ptModStage qbot-arStage${dragging ? " is-dragging" : ""}`,
        onPointerDown: (e) => {
          if (e.pointerType === "mouse" && e.button !== 0) return;
          if (e.target?.closest?.("input, textarea, select, button")) return;
          dragRef.current = { x: e.clientX, dx: 0 };
          movedRef.current = false;
          setDragging(true);
        },
        onPointerMove: (e) => {
          const drag = dragRef.current;
          if (!drag) return;
          const dx = e.clientX - drag.x;
          drag.dx = dx;
          if (Math.abs(dx) > 4) movedRef.current = true;
          if (movedRef.current) setDragDx(dx);
        },
        onPointerUp: (e) => {
          const drag = dragRef.current;
          dragRef.current = null;
          setDragging(false);
          if (!drag) return;
          const dx = e.clientX - drag.x;
          setDragDx(0);
          if (Math.abs(dx) >= 60) {
            if (dx < 0) step(1);
            else step(-1);
          }
        },
        onPointerCancel: () => {
          dragRef.current = null;
          setDragging(false);
          setDragDx(0);
        },
        onPointerLeave: () => {
          const drag = dragRef.current;
          dragRef.current = null;
          setDragging(false);
          if (!drag) return;
          setDragDx(0);
          if (Math.abs(drag.dx) >= 60) {
            if (drag.dx < 0) step(1);
            else step(-1);
          }
        }
      },
      h("div", { className: "qbot-ptModStageTrack" }, draft.map((r, i) => ruleCard(r, i))),
      draft.length > 1 ? h("button", {
        type: "button",
        className: "qbot-ptModArrow is-prev",
        "aria-label": t("pt.modScrollPrev"),
        disabled: draft.length <= 2 && active <= 0,
        onClick: () => step(-1)
      }, "‹") : null,
      draft.length > 1 ? h("button", {
        type: "button",
        className: "qbot-ptModArrow is-next",
        "aria-label": t("pt.modScrollNext"),
        disabled: draft.length <= 2 && active >= draft.length - 1,
        onClick: () => step(1)
      }, "›") : null
    ) : h(
      "div",
      { className: "qbot-arEmpty" },
      h("span", { className: "qbot-arEmptyIcon", "aria-hidden": "true" }, "✦"),
      h("strong", null, t("ar.empty"))
    ),
    h(
      "div",
      { className: "qbot-arFooter" },
      h(
        "button",
        { className: "qbot-btn", type: "button", onClick: add },
        h("span", { className: "qbot-arAddIcon", "aria-hidden": "true" }, "＋"),
        t("ar.add")
      ),
      h("span", { className: "qbot-ovHint" }, fmt("ar.count", String(validCount))),
      h("button", {
        className: "qbot-btn qbot-btnPrimary",
        type: "button",
        onClick: () => void save(),
        disabled: saving || !dirty
      }, saving ? t("common.saving") : t("common.save"))
    ),
    dialogView
  );
}

// src/client/dialogs/platform-tools-shared.ts
function friendlyError(message) {
  if (/40034105|主动消息失败|proactive message.*denied/i.test(message)) return t("pt.errProactiveDenied");
  if (/40034141|40034004|图片转存失败|富媒体信息转存失败/i.test(message)) return t("pt.errImageTransfer");
  if (/unknown endpoint/i.test(message)) return t("pt.errHostRestart");
  return message;
}
function modErrorText(error) {
  if (!error) return "";
  if (/40103004|不允许被禁言/.test(error)) return t("pt.modErrAdminTarget");
  return error;
}
function fmtExpire(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
}
var ADMIN_ROLES = /* @__PURE__ */ new Set(["admin", "owner"]);
var COMMAND_MENU_ITEMS = [
  { cmd: "/help", name: "帮助" },
  { cmd: "/status", name: "运行状态" },
  { cmd: "/new", name: "新会话" },
  { cmd: "/session", name: "会话信息" },
  { cmd: "/schedule", name: "定时消息" },
  { cmd: "/memory", name: "长期记忆" }
];
var PANEL_CMD_LABELS = {
  "/help": "pt.cmdHelp",
  "/status": "pt.cmdStatus",
  "/new": "pt.cmdNew",
  "/session": "pt.cmdSession",
  "/memory": "pt.cmdMemory",
  "/forget": "pt.cmdForget",
  "/recall": "pt.cmdRecall",
  "/broadcast": "pt.cmdBroadcast",
  "/schedule": "pt.cmdSchedule",
  "/stop": "pt.cmdStop",
  "/steer": "pt.cmdSteer",
  "/perm": "pt.cmdPerm"
};
var PANEL_COMMANDS = Object.keys(PANEL_CMD_LABELS);
function normalizePanelCmd(raw) {
  const name2 = typeof raw === "string" ? raw.trim() : "";
  if (PANEL_COMMANDS.includes(name2)) return name2;
  const withSlash = name2.startsWith("/") ? name2 : `/${name2}`;
  return PANEL_COMMANDS.includes(withSlash) ? withSlash : name2;
}

// src/client/dialogs/platform-tools-picker.tsx
var React12 = __toESM(require("react"), 1);
var import_react_dom2 = require("react-dom");
function infoCell(label, content) {
  return h(
    "div",
    { className: "qbot-ptInfoCell" },
    h("span", { className: "qbot-ptInfoLabel" }, label),
    h("span", { className: "qbot-ptInfoValue" }, content || t("pt.infoEmpty"))
  );
}
function GroupPicker(props) {
  const { value, options, onChange, placeholder, label } = props;
  const [open, setOpen] = React12.useState(false);
  const [query, setQuery] = React12.useState("");
  const btnRef = React12.useRef(null);
  const panelRef = React12.useRef(null);
  const [pos, setPos] = React12.useState({
    left: 0,
    top: 0,
    width: 0,
    placement: "bottom"
  });
  const PANEL_MAX = 300;
  const GAP = 4;
  const reposition = React12.useCallback(() => {
    const btn = btnRef.current;
    if (!btn) return;
    const r = btn.getBoundingClientRect();
    const spaceBelow = window.innerHeight - r.bottom;
    const placement = spaceBelow < Math.min(PANEL_MAX, 180) + GAP && r.top > spaceBelow ? "top" : "bottom";
    setPos({
      left: r.left,
      top: placement === "bottom" ? r.bottom + GAP : r.top - GAP,
      width: r.width,
      placement
    });
  }, []);
  React12.useEffect(() => {
    if (!open) return;
    reposition();
    const onDoc = (e) => {
      const target = e.target;
      if (btnRef.current?.contains(target) || panelRef.current?.contains(target)) return;
      setOpen(false);
    };
    document.addEventListener("pointerdown", onDoc, true);
    window.addEventListener("scroll", reposition, true);
    window.addEventListener("resize", reposition);
    return () => {
      document.removeEventListener("pointerdown", onDoc, true);
      window.removeEventListener("scroll", reposition, true);
      window.removeEventListener("resize", reposition);
    };
  }, [open, reposition]);
  const q = query.trim().toLowerCase();
  const filtered = q ? options.filter((o) => o.value.toLowerCase().includes(q) || o.label.toLowerCase().includes(q)) : options;
  const current = options.find((o) => o.value === value);
  const panelStyle = {
    left: pos.left,
    width: pos.width,
    maxHeight: PANEL_MAX,
    ...pos.placement === "bottom" ? { top: pos.top } : { bottom: window.innerHeight - pos.top }
  };
  return h(
    React12.Fragment,
    null,
    h(
      "div",
      { className: "qbot-ptCombo" },
      h(
        "button",
        {
          ref: btnRef,
          type: "button",
          className: `qbot-ptComboBtn${value ? " is-on" : ""}`,
          onClick: () => setOpen((v) => !v),
          "aria-label": label,
          "aria-expanded": open,
          title: value ? current?.label ?? value : placeholder
        },
        h("span", { className: "qbot-ptComboBtnText" }, value ? current?.label ?? value : placeholder),
        current?.memberNum ? h(
          "span",
          { className: "qbot-convGroupMembers", title: fmt("archive.groupMemberNum", String(current.memberNum)) },
          fmt("archive.groupMembersShort", String(current.memberNum))
        ) : null,
        h(
          "svg",
          {
            className: "qbot-archMemberCaret",
            width: 12,
            height: 12,
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: 2,
            strokeLinecap: "round",
            strokeLinejoin: "round",
            "aria-hidden": "true"
          },
          h("path", { d: "M6 9l6 6 6-6" })
        )
      )
    ),
    open ? (0, import_react_dom2.createPortal)(
      h(
        "div",
        { ref: panelRef, className: `qbot-ptComboPanel is-${pos.placement}`, role: "listbox", "aria-label": label, style: panelStyle },
        h("input", {
          className: "qbot-settingInput qbot-ptComboSearch",
          value: query,
          placeholder: t("pt.membersSearch"),
          onChange: (e) => setQuery(e.target.value),
          "aria-label": t("pt.membersSearch"),
          autoFocus: true
        }),
        h(
          "div",
          { className: "qbot-ptComboList" },
          filtered.length ? filtered.slice(0, 80).map((o) => h(
            "button",
            {
              key: o.value,
              type: "button",
              role: "option",
              "aria-selected": o.value === value,
              className: `qbot-ptComboItem${o.value === value ? " is-on" : ""}`,
              title: o.value,
              onClick: () => {
                onChange(o.value);
                setQuery("");
                setOpen(false);
              }
            },
            h("span", { className: "qbot-ptComboItemLabel" }, o.label),
            o.memberNum ? h(
              "span",
              { className: "qbot-convGroupMembers", title: fmt("archive.groupMemberNum", String(o.memberNum)) },
              fmt("archive.groupMembersShort", String(o.memberNum))
            ) : null,
            h(
              "span",
              { className: `qbot-ptComboSource is-${o.source}` },
              o.source === "config" ? t("pt.groupSourceConfig") : t("pt.groupSourceArchive")
            ),
            o.hint ? h("span", { className: "qbot-ptComboItemHint" }, o.hint) : null
          )) : h("div", { className: "qbot-ptComboEmpty" }, t("pt.comboEmpty"))
        ),
        query.trim() ? h(
          "button",
          {
            type: "button",
            className: "qbot-ptComboManual",
            onClick: () => {
              onChange(query.trim());
              setQuery("");
              setOpen(false);
            }
          },
          `${t("pt.comboEmpty")} → ${query.trim()}`
        ) : null
      ),
      document.body
    ) : null
  );
}

// src/client/dialogs/platform-tools.tsx
function PlatformTools({ rpcCall, appId, groups, onNotify, focus, embedded, group: groupProp, onGroupChange, groupOverrides, autoReplies, onSaveAutoReplies }) {
  useLocale();
  const [busy, setBusy] = React13.useState("");
  const run = React13.useCallback(async (key, fn) => {
    if (!appId) return;
    setBusy(key);
    try {
      const ok = await fn();
      if (typeof ok === "string" && ok) onNotify?.(ok, "success");
    } catch (e) {
      onNotify?.(friendlyError(errText(e)), "error");
    } finally {
      setBusy("");
    }
  }, [appId, onNotify]);
  const btn = (key, label, onClick, primary = false, extra = {}) => h("button", {
    className: `qbot-btn${primary ? " qbot-btnPrimary" : ""}`,
    type: "button",
    disabled: busy === key || extra.disabled === true,
    onClick,
    ...extra
  }, busy === key ? t("common.loading") : label);
  const [groupOptions, setGroupOptions] = React13.useState([]);
  const groupsKey = groups.join("\0");
  const overrideIdsKey = Object.keys(groupOverrides ?? {}).join("\0");
  const autoReplyIdsKey = Object.keys(autoReplies ?? {}).join("\0");
  React13.useEffect(() => {
    let alive = true;
    const ids = [.../* @__PURE__ */ new Set([...groups, ...Object.keys(groupOverrides ?? {}), ...Object.keys(autoReplies ?? {})])];
    const opts = ids.filter((g) => g && g.trim() !== "*").map((g) => ({ value: g, label: g, source: "config" }));
    setGroupOptions(opts);
    if (appId) {
      void rpcCall("platform.archiveChats", { appId }).then((res) => {
        if (!alive || !res.ok) return;
        const chats = val(res)?.chats ?? [];
        const extras = [];
        const seen = new Set(opts.map((o) => o.value));
        for (const c of chats) {
          if (c.scope !== "group" || !c.openid || seen.has(c.openid)) continue;
          seen.add(c.openid);
          const when = c.lastTs ? formatTime(c.lastTs) : "";
          extras.push({
            value: c.openid,
            label: c.lastSenderName ? `${c.lastSenderName} · ${c.openid.slice(0, 12)}…` : c.openid,
            source: "archive",
            hint: fmt("pt.groupArchiveHint", when || "—", String(c.count ?? 0))
          });
        }
        setGroupOptions([...opts, ...extras]);
      }).catch(() => void 0);
    }
    return () => {
      alive = false;
    };
  }, [rpcCall, appId, groupsKey, overrideIdsKey, autoReplyIdsKey]);
  const groupInfoMap = useGroupInfos(rpcCall, appId, groupOptions.map((o) => o.value));
  const displayOptions = React13.useMemo(() => groupOptions.map((o) => {
    const info = groupInfoMap[o.value];
    return {
      ...o,
      label: info?.group_name || o.label,
      memberNum: info?.group_member_num && info.group_member_num > 0 ? info.group_member_num : void 0
    };
  }), [groupOptions, groupInfoMap]);
  const [groupLocal, setGroupLocal] = React13.useState("");
  const group = groupProp !== void 0 ? groupProp : groupLocal;
  const setGroup = React13.useCallback((g) => {
    setGroupLocal(g);
    onGroupChange?.(g);
  }, [onGroupChange]);
  const [perm, setPerm] = React13.useState("idle");
  const [permMsg, setPermMsg] = React13.useState("");
  const canAdmin = perm === "admin";
  const checkPerm = React13.useCallback((g) => {
    if (!g) {
      setPerm("idle");
      setPermMsg("");
      return;
    }
    setPerm("checking");
    setPermMsg("");
    void rpcCall("platform.bot.state", { appId, groupOpenid: g }).then((res) => {
      if (!res.ok) {
        setPerm("error");
        setPermMsg(errText(res.error));
        return;
      }
      const role = String(val(res)?.member_role ?? "member");
      if (role === "owner") {
        setPerm("admin");
        setPermMsg(t("pt.permOwner"));
      } else if (ADMIN_ROLES.has(role)) {
        setPerm("admin");
        setPermMsg(t("pt.permAdmin"));
      } else {
        setPerm("member");
        setPermMsg(t("pt.permMember"));
      }
    }).catch((e) => {
      setPerm("error");
      setPermMsg(errText(e));
    });
  }, [rpcCall, appId]);
  const MOD_CATS = ["illegal", "porn_gamble", "abuse", "ad_spam", "flood"];
  const DEFAULT_DURATION = { min: 10, max: 43200 };
  const clampDur = (v, fallback) => {
    const n = Number(v);
    return Number.isFinite(n) && n >= 1 ? Math.min(43200, Math.round(n)) : fallback;
  };
  const oneDurRange = (raw, fallback) => {
    if (typeof raw === "number" || typeof raw === "string" && raw.trim()) {
      const n = clampDur(raw, fallback.min);
      return { min: n, max: n };
    }
    const o = raw && typeof raw === "object" ? raw : {};
    const min = clampDur(o.min, fallback.min);
    const max = clampDur(o.max, fallback.max);
    return min <= max ? { min, max } : { min: max, max: min };
  };
  const normalizeDuration = (raw) => {
    if (raw && typeof raw === "object" && (raw.min !== void 0 || raw.max !== void 0)) {
      return oneDurRange(raw, DEFAULT_DURATION);
    }
    const legacy = raw && typeof raw === "object" ? ["light", "medium", "severe"].map((lv) => raw[lv]).filter((v) => v !== void 0) : [];
    if (legacy.length) {
      const ranges = legacy.map((v) => oneDurRange(v, DEFAULT_DURATION));
      return {
        min: Math.min(...ranges.map((r) => r.min)),
        max: Math.max(...ranges.map((r) => r.max))
      };
    }
    return oneDurRange(raw, DEFAULT_DURATION);
  };
  const rangeMid = (r) => Math.round((r.min + r.max) / 2);
  const emptyModConfig = () => ({
    enabled: false,
    categories: [...MOD_CATS],
    rules: [],
    durations: DEFAULT_DURATION,
    whitelist: [],
    ...DEFAULT_ESCALATION,
    escalateSteps: [],
    strikeWindowDays: 30,
    strictness: "lenient"
  });
  const stepsText = (steps) => (steps ?? []).join(", ");
  const [modCfg, setModCfg] = React13.useState(emptyModConfig());
  const [modCfgLoaded, setModCfgLoaded] = React13.useState(false);
  const [modRulesText, setModRulesText] = React13.useState("");
  const [modWhiteText, setModWhiteText] = React13.useState("");
  const [modStepsText, setModStepsText] = React13.useState("");
  const [modTestText, setModTestText] = React13.useState("");
  const [modTestResult, setModTestResult] = React13.useState(null);
  const [modLogs, setModLogs] = React13.useState([]);
  const [modLogsLoaded, setModLogsLoaded] = React13.useState(false);
  const [activeLog, setActiveLog] = React13.useState(0);
  const [dragDx, setDragDx] = React13.useState(0);
  const [dragging, setDragging] = React13.useState(false);
  const dragRef = React13.useRef(null);
  const movedRef = React13.useRef(false);
  const [modInnerTab, setModInnerTab] = React13.useState(focus?.modTab ?? "config");
  const loadModeration = () => void run("mod.get", async () => {
    if (!group) throw new Error(t("pt.groupNoSelect"));
    const res = await rpcCall("moderation.config.get", { appId, groupOpenid: group });
    if (!res.ok) throw new Error(errText(res));
    const cfg = { ...emptyModConfig(), ...val(res)?.config ?? {} };
    cfg.durations = normalizeDuration(cfg.durations);
    cfg.strictness = "lenient";
    setModCfg(cfg);
    setModRulesText((cfg.rules ?? []).join("\n"));
    setModWhiteText((cfg.whitelist ?? []).join("\n"));
    setModStepsText(stepsText(cfg.escalateSteps));
    setModCfgLoaded(true);
  });
  const modDraft = () => ({
    enabled: modCfg.enabled,
    categories: modCfg.categories,
    // 规则按行拆（占位符写明「每行一条」）；按逗号拆会把「禁止发广告，违者踢出」这类复合规则割裂。
    rules: modRulesText.split(/\r?\n/).map((s) => s.trim()).filter(Boolean),
    whitelist: modWhiteText.split(/[\n，,\s]+/).map((s) => s.trim()).filter(Boolean),
    durations: normalizeDuration(modCfg.durations),
    escalateEnabled: modCfg.escalateEnabled,
    escalateMode: modCfg.escalateMode,
    escalateFactor: Math.max(0.1, Math.min(10, Number(modCfg.escalateFactor) || 1)),
    escalateSteps: modStepsText.split(/[\n，,、\s]+/).map((s) => Number(s.trim())).filter((n) => Number.isFinite(n) && n >= 1).map((n) => Math.min(43200, Math.round(n))).slice(0, 20),
    escalateCap: Math.max(1, Math.min(43200, Math.round(Number(modCfg.escalateCap) || 43200))),
    strikeWindowDays: Math.max(1, Math.min(3650, Math.round(Number(modCfg.strikeWindowDays) || 30))),
    strictness: "lenient"
  });
  const saveModeration = () => void run("mod.save", async () => {
    if (!group) throw new Error(t("pt.groupNoSelect"));
    const draft = modDraft();
    const res = await rpcCall("moderation.config.save", { appId, groupOpenid: group, config: draft });
    if (!res.ok) throw new Error(errText(res));
    const saved = val(res)?.config ?? draft;
    setModCfg(saved);
    setModStepsText(stepsText(saved.escalateSteps));
    return t("pt.modSaved");
  });
  const testModeration = () => void run("mod.test", async () => {
    if (!group) throw new Error(t("pt.groupNoSelect"));
    if (!modTestText.trim()) throw new Error(t("pt.modTestEmpty"));
    const res = await rpcCall("moderation.test", {
      appId,
      groupOpenid: group,
      content: modTestText,
      config: modDraft()
    });
    if (!res.ok) throw new Error(errText(res));
    setModTestResult(val(res));
  });
  const loadModLogs = () => void run("mod.logs", async () => {
    const res = await rpcCall("moderation.logs", { appId, groupOpenid: group, limit: 100 });
    if (!res.ok) throw new Error(errText(res));
    setModLogs(Array.isArray(val(res)?.logs) ? val(res).logs : []);
    setModLogsLoaded(true);
  });
  const resetModDraft = () => {
    setModCfg(emptyModConfig());
    setModRulesText("");
    setModWhiteText("");
    setModStepsText("");
    setModTestText("");
    setModTestResult(null);
    setModCfgLoaded(false);
    setModLogs([]);
    setModLogsLoaded(false);
  };
  const fmtDuration = (mins) => {
    const m = Math.max(0, Math.round(Number(mins) || 0));
    if (m < 60) return fmt("pt.modDurMin", String(m));
    if (m < 1440) return fmt("pt.modDurHour", String(Math.round(m / 60 * 10) / 10));
    return fmt("pt.modDurDay", String(Math.round(m / 1440 * 10) / 10));
  };
  const [muted, setMuted] = React13.useState([]);
  const [mutedLoaded, setMutedLoaded] = React13.useState(false);
  const [mutedChecked, setMutedChecked] = React13.useState(/* @__PURE__ */ new Set());
  const [muteAdjustMinutes, setMuteAdjustMinutes] = React13.useState(30);
  const fetchMuted = async () => {
    if (!group) throw new Error(t("pt.groupNoSelect"));
    const res = await rpcCall("platform.mute.get", { appId, groupOpenid: group });
    if (!res.ok) throw new Error(errText(res));
    const list = val(res)?.members ?? [];
    setMuted(list);
    setMutedLoaded(true);
    setMutedChecked(/* @__PURE__ */ new Set());
    return list.length;
  };
  const loadMuted = () => void run("mod.muted", async () => {
    await fetchMuted();
  });
  const toggleMutedCheck = (openid) => setMutedChecked((prev) => {
    const next = new Set(prev);
    if (next.has(openid)) next.delete(openid);
    else next.add(openid);
    return next;
  });
  const adjustMuted = (deltaMinutes) => void run("mod.muteAdj", async () => {
    const ids = [...mutedChecked];
    if (!ids.length) throw new Error(t("pt.needSelectMember"));
    const res = await rpcCall("platform.mute.adjust", { appId, groupOpenid: group, memberOpenids: ids, deltaMinutes });
    if (!res.ok) throw new Error(errText(res));
    const verb = deltaMinutes > 0 ? t("pt.mutedRenewed") : t("pt.mutedReduced");
    await fetchMuted().catch(() => void 0);
    return `${fmt(verb, String(ids.length))} · ${fmtDuration(Math.abs(deltaMinutes))}`;
  });
  const unmuteMuted = () => void run("mod.muteUn", async () => {
    const ids = [...mutedChecked];
    if (!ids.length) throw new Error(t("pt.needSelectMember"));
    const res = await rpcCall("platform.mute.set", { appId, groupOpenid: group, memberOpenids: ids, minutes: 0 });
    if (!res.ok) throw new Error(errText(res));
    setMuted((prev) => prev.filter((m) => !mutedChecked.has(m.member_openid)));
    setMutedChecked(/* @__PURE__ */ new Set());
    return fmt("pt.unmuteDone", String(ids.length));
  });
  const pickGroup = (g) => {
    setGroup(g);
    setProfile(null);
    setMembers([]);
    setMemberDetail(null);
    setBlacklist([]);
    setRequests([]);
    setChecked(/* @__PURE__ */ new Set());
    resetModDraft();
    setModLogs([]);
    setModLogsLoaded(false);
    setJaCfg(defaultJaCfg());
    setJaReqText("");
    setJaWhiteText("");
    setJaCfgLoaded(false);
    setJaLogs([]);
    setJaLogsLoaded(false);
    setMuted([]);
    setMutedLoaded(false);
    setMutedChecked(/* @__PURE__ */ new Set());
  };
  const [profile, setProfile] = React13.useState(null);
  const loadProfile = () => void run("info", async () => {
    if (!group) throw new Error(t("pt.groupNoSelect"));
    const res = await rpcCall("platform.group.info", { appId, groupOpenid: group });
    if (!res.ok) throw new Error(errText(res));
    setProfile(val(res) ?? {});
  });
  const [members, setMembers] = React13.useState([]);
  const [memberCursor, setMemberCursor] = React13.useState("");
  const [memberDetail, setMemberDetail] = React13.useState(null);
  const [checked, setChecked] = React13.useState(/* @__PURE__ */ new Set());
  const [memberSearch, setMemberSearch] = React13.useState("");
  const [muteMinutes, setMuteMinutes] = React13.useState(10);
  const loadMembers = (nextCursor = "") => void run("adm.members", async () => {
    if (!group) throw new Error(t("pt.groupNoSelect"));
    const res = await rpcCall("platform.group.members", { appId, groupOpenid: group, cursor: nextCursor });
    if (!res.ok) throw new Error(errText(res));
    const list = val(res)?.members ?? [];
    setMemberCursor(String(val(res)?.nextCursor ?? ""));
    setMembers((prev) => nextCursor ? [...prev, ...list] : list);
    if (!nextCursor) {
      setChecked(/* @__PURE__ */ new Set());
      setMemberDetail(null);
    }
  });
  const toggleCheck = (openid) => setChecked((prev) => {
    const next = new Set(prev);
    if (next.has(openid)) next.delete(openid);
    else next.add(openid);
    return next;
  });
  const shownMembers = members.filter((m) => {
    const q = memberSearch.trim().toLowerCase();
    return !q || (m.username || "").toLowerCase().includes(q) || m.member_openid.toLowerCase().includes(q);
  });
  const checkedList = [...checked];
  const muteSelected = (minutes) => void run("adm.mute", async () => {
    if (!checkedList.length) throw new Error(t("pt.needSelectMember"));
    const res = await rpcCall("platform.mute.set", { appId, groupOpenid: group, memberOpenids: checkedList, minutes });
    if (!res.ok) throw new Error(errText(res));
    return minutes > 0 ? fmt("pt.muteDone", checkedList.length) : fmt("pt.unmuteDone", checkedList.length);
  });
  const removeSelected = () => void run("adm.remove", async () => {
    const res = await rpcCall("platform.group.removeMembers", { appId, groupOpenid: group, memberOpenids: checkedList });
    if (!res.ok) throw new Error(errText(res));
    setMembers((prev) => prev.filter((m) => !checked.has(m.member_openid)));
    setChecked(/* @__PURE__ */ new Set());
    return fmt("pt.removeDone", checkedList.length);
  });
  const showMemberDetail = (m) => void run(`adm.detail:${m.member_openid}`, async () => {
    const res = await rpcCall("platform.group.member", { appId, groupOpenid: group, memberOpenid: m.member_openid });
    if (!res.ok) throw new Error(errText(res));
    const info = val(res) ?? {};
    setMemberDetail({
      member_openid: m.member_openid,
      username: info.username ?? m.username,
      member_role: info.member_role ?? m.member_role,
      ...info
    });
  });
  const [blacklist, setBlacklist] = React13.useState([]);
  const [blackPick, setBlackPick] = React13.useState("");
  const loadBlacklist = () => void run("black.list", async () => {
    if (!group) throw new Error(t("pt.groupNoSelect"));
    const res = await rpcCall("platform.blacklist.list", { appId, groupOpenid: group, limit: 100 });
    if (!res.ok) throw new Error(errText(res));
    const list = val(res)?.users ?? [];
    setBlacklist(list);
  });
  const changeBlacklist = (op, openids) => void run(`black.${op}`, async () => {
    if (!openids.length) throw new Error(t("pt.groupNoSelect"));
    const res = await rpcCall("platform.blacklist.set", { appId, groupOpenid: group, op, memberOpenids: openids });
    if (!res.ok) throw new Error(errText(res));
    const fail = val(res)?.failOpenids ?? [];
    if (op === "add") {
      setBlacklist((prev) => [...prev, ...openids.filter((o) => !fail.includes(o)).map((o) => ({
        member_openid: o,
        username: o,
        banned_at: ""
      }))]);
      setBlackPick("");
      return fmt("pt.blackAdded", fail.length);
    }
    setBlacklist((prev) => prev.filter((b) => !openids.includes(b.member_openid)));
    return fmt("pt.blackRemoved", fail.length);
  });
  const blackCandidates = members.filter((m) => !blacklist.some((b) => b.member_openid === m.member_openid)).map((m) => ({ value: m.member_openid, label: `${m.username || m.member_openid.slice(0, 10)} · ${m.member_openid.slice(0, 10)}…`, source: "archive" }));
  const [requests, setRequests] = React13.useState([]);
  const loadRequests = () => void run("join.list", async () => {
    if (!group) throw new Error(t("pt.groupNoSelect"));
    const res = await rpcCall("platform.join.requests", { appId, groupOpenid: group, limit: 50 });
    if (!res.ok) throw new Error(errText(res));
    setRequests(val(res)?.list ?? []);
  });
  const approveJoin = (row, approve) => void run(
    `join.${approve ? "ok" : "no"}:${row.member_openid}`,
    async () => {
      const res = await rpcCall("platform.join.approve", {
        appId,
        groupOpenid: group,
        memberOpenid: row.member_openid,
        approve,
        joinRequestId: row.join_request_id,
        rejectReason: approve ? "" : t("pt.joinDefaultReason")
      });
      if (!res.ok) throw new Error(errText(res));
      setRequests((prev) => prev.filter((r) => r.member_openid !== row.member_openid));
      return approve ? fmt("pt.joinApproved", row.username) : fmt("pt.joinDeclined", row.username);
    }
  );
  const defaultJaCfg = () => ({ enabled: false, requirements: [], allowEmpty: false, whitelist: [] });
  const [jaCfg, setJaCfg] = React13.useState(defaultJaCfg());
  const [jaCfgLoaded, setJaCfgLoaded] = React13.useState(false);
  const [jaReqText, setJaReqText] = React13.useState("");
  const [jaWhiteText, setJaWhiteText] = React13.useState("");
  const [jaLogs, setJaLogs] = React13.useState([]);
  const [jaLogsLoaded, setJaLogsLoaded] = React13.useState(false);
  const [jaInnerTab, setJaInnerTab] = React13.useState(focus?.joinTab ?? "auto");
  const loadJoinAuto = () => void run("ja.get", async () => {
    if (!group) throw new Error(t("pt.groupNoSelect"));
    const res = await rpcCall("join.auto.config.get", { appId, groupOpenid: group });
    if (!res.ok) throw new Error(errText(res));
    const cfg = val(res)?.config ?? defaultJaCfg();
    setJaCfg(cfg);
    setJaReqText((cfg.requirements ?? []).join("\n"));
    setJaWhiteText((cfg.whitelist ?? []).join("\n"));
    setJaCfgLoaded(true);
  });
  const saveJoinAuto = () => void run("ja.save", async () => {
    if (!group) throw new Error(t("pt.groupNoSelect"));
    const draft = {
      enabled: jaCfg.enabled,
      allowEmpty: jaCfg.allowEmpty,
      requirements: jaReqText.split(/[\n，,]+/).map((s) => s.trim()).filter(Boolean),
      whitelist: jaWhiteText.split(/[\n，,]+/).map((s) => s.trim()).filter(Boolean)
    };
    const res = await rpcCall("join.auto.config.save", { appId, groupOpenid: group, config: draft });
    if (!res.ok) throw new Error(errText(res));
    setJaCfg(val(res)?.config ?? draft);
    return t("pt.jaSaved");
  });
  const loadJoinAutoLogs = () => void run("ja.logs", async () => {
    const res = await rpcCall("join.auto.logs", { appId, groupOpenid: group, limit: 30 });
    if (!res.ok) throw new Error(errText(res));
    setJaLogs(Array.isArray(val(res)?.logs) ? val(res).logs : []);
    setJaLogsLoaded(true);
  });
  const pickJoinTab = (k) => setJaInnerTab(k);
  const [shareUrl, setShareUrl] = React13.useState("");
  const genShareLink = () => void run("share", async () => {
    const res = await rpcCall("platform.shareLink", { appId });
    if (!res.ok) throw new Error(errText(res));
    setShareUrl(String(val(res)?.url ?? ""));
    return t("pt.shareDone");
  });
  const [selfInfo, setSelfInfo] = React13.useState(null);
  const loadSelfInfo = () => void run("self", async () => {
    const res = await rpcCall("platform.selfInfo", { appId });
    if (!res.ok) throw new Error(errText(res));
    setSelfInfo(val(res) ?? {});
  });
  const [menuJson, setMenuJson] = React13.useState("");
  const [menuDirty, setMenuDirty] = React13.useState(false);
  const loadMenu = () => void run("menu.load", async () => {
    const res = await rpcCall("platform.menu.get", { appId });
    if (!res.ok) throw new Error(errText(res));
    const items = Array.isArray(val(res)?.items) ? val(res).items : [];
    setMenuJson(JSON.stringify(items, null, 2));
    setMenuDirty(false);
  });
  const saveMenu = () => void run("menu.save", async () => {
    let items;
    try {
      items = JSON.parse(menuJson);
    } catch {
      throw new Error(t("pt.menuBadJson"));
    }
    if (!Array.isArray(items)) throw new Error(t("pt.menuBadJson"));
    const res = await rpcCall("platform.menu.put", { appId, items });
    if (!res.ok) throw new Error(errText(res));
    setMenuDirty(false);
    return fmt("pt.menuSaved", String(val(res)?.version ?? "?"));
  });
  const genMenu = () => {
    setMenuJson(JSON.stringify(COMMAND_MENU_ITEMS.map((c) => ({
      type: "send_message",
      name: c.name,
      send_message: c.cmd
    })), null, 2));
    setMenuDirty(true);
  };
  const PANEL_ITEM_MAX = 20;
  const emptyPanelItem = () => ({ type: "command", name: "/help", desc: "", only_admin: false, link: "" });
  const normalizePanelItems = (raw) => {
    const rows = Array.isArray(raw) ? raw : [];
    return rows.slice(0, PANEL_ITEM_MAX).map((r) => {
      const type = r?.type === "link" ? "link" : "command";
      return {
        type,
        // 命令按钮回显时补回丢失的前导 /（如 status -> /status），查看/编辑都能正确还原。
        name: type === "command" ? normalizePanelCmd(r?.name) : String(r?.name ?? ""),
        desc: String(r?.desc ?? ""),
        only_admin: r?.only_admin === true,
        link: String(r?.link ?? "")
      };
    });
  };
  const [panels, setPanels] = React13.useState([]);
  const [panelsLoaded, setPanelsLoaded] = React13.useState(false);
  const [panelFormMode, setPanelFormMode] = React13.useState("");
  const [panelEditId, setPanelEditId] = React13.useState("");
  const [panelItems, setPanelItems] = React13.useState([]);
  const [panelRemark, setPanelRemark] = React13.useState("");
  const panelReadonly = panelFormMode === "view";
  const panelCmdChoices = () => PANEL_COMMANDS.map((cmd) => ({ cmd, labelKey: PANEL_CMD_LABELS[cmd] }));
  const panelCmdCmds = PANEL_COMMANDS;
  const loadPanels = () => void run("panels.load", async () => {
    const res = await rpcCall("platform.panels.list", { appId, scope: "group" });
    if (!res.ok) throw new Error(errText(res));
    const list = Array.isArray(val(res)?.panels) ? val(res).panels : [];
    setPanels(list);
    setPanelsLoaded(true);
    setPanelFormMode("");
  });
  const startNewPanel = () => {
    setPanelFormMode("create");
    setPanelEditId("");
    setPanelItems([{ type: "command", name: "/help", desc: "", only_admin: false, link: "" }]);
    setPanelRemark("");
  };
  const openPanel = (p, mode) => {
    setPanelFormMode(mode);
    setPanelEditId(p.panel_id ?? "");
    setPanelItems(normalizePanelItems(p.panel?.items));
    setPanelRemark(p.panel?.remark ?? "");
  };
  const closePanelForm = () => {
    setPanelFormMode("");
    setPanelEditId("");
  };
  const updatePanelItem = (idx, patch) => setPanelItems((prev) => prev.map((it, i) => i === idx ? { ...it, ...patch } : it));
  const addPanelItem = () => setPanelItems((prev) => prev.length >= PANEL_ITEM_MAX ? prev : [...prev, emptyPanelItem()]);
  const removePanelItem = (idx) => setPanelItems((prev) => prev.filter((_, i) => i !== idx));
  const savePanel = () => void run("panels.save", async () => {
    if (!panelItems.length) throw new Error(t("pt.panelNeedItem"));
    if (panelItems.some((it) => !it.name.trim())) throw new Error(t("pt.panelItemNeedName"));
    if (panelItems.some((it) => it.type === "command" && !panelCmdCmds.includes(normalizePanelCmd(it.name)))) {
      throw new Error(t("pt.panelCmdNeedSelect"));
    }
    if (panelItems.some((it) => it.type === "link" && !/^https:\/\//i.test(it.link.trim()))) throw new Error(t("pt.panelItemBadLink"));
    const items = panelItems.map((it) => ({
      type: it.type,
      name: it.type === "command" ? normalizePanelCmd(it.name) : it.name.trim(),
      desc: it.desc.trim(),
      ...it.only_admin ? { only_admin: true } : {},
      ...it.type === "link" ? { link: it.link.trim() } : {}
    }));
    const panel = { items, ...panelRemark.trim() ? { remark: panelRemark.trim().slice(0, 255) } : {} };
    if (panelEditId) {
      const res2 = await rpcCall("platform.panel.update", { appId, panelId: panelEditId, panel });
      if (!res2.ok) throw new Error(errText(res2));
      closePanelForm();
      loadPanels();
      return t("pt.panelUpdated");
    }
    const body2 = { scope: "group", target_type: "all", panel };
    const res = await rpcCall("platform.panel.create", { appId, body: body2 });
    if (!res.ok) throw new Error(errText(res));
    closePanelForm();
    loadPanels();
    return t("pt.panelCreated");
  });
  const deletePanel = (panelId) => void run(`panels.del:${panelId}`, async () => {
    const res = await rpcCall("platform.panel.delete", { appId, panelId });
    if (!res.ok) throw new Error(errText(res));
    setPanels((prev) => prev.filter((p) => p.panel_id !== panelId));
    if (panelEditId === panelId) closePanelForm();
    return t("pt.panelDeleted");
  });
  const [materialUrl, setMaterialUrl] = React13.useState("");
  const [materialRef, setMaterialRef] = React13.useState("");
  const uploadMaterial = () => void run("material", async () => {
    const res = await rpcCall("platform.uploadMaterial", { appId, url: materialUrl.trim() });
    if (!res.ok) throw new Error(errText(res));
    const ref = String(val(res)?.url ?? "");
    setMaterialRef(ref);
    if (ref) void navigator.clipboard?.writeText(ref).catch(() => void 0);
    return t("pt.materialDone");
  });
  const [cardScope, setCardScope] = React13.useState("group");
  const [cardOpenid, setCardOpenid] = React13.useState("");
  const [cardTitle, setCardTitle] = React13.useState("");
  const [cardDesc, setCardDesc] = React13.useState("");
  const [cardUrl, setCardUrl] = React13.useState("");
  const [cardPic, setCardPic] = React13.useState("");
  const [replyMsgs, setReplyMsgs] = React13.useState([]);
  const [replyMsgId, setReplyMsgId] = React13.useState("");
  const loadReplyMsgs = () => void run("card.replies", async () => {
    if (!cardOpenid.trim()) throw new Error(t("pt.cardOpenidPlaceholder"));
    const res = await rpcCall("platform.recentMessages", {
      appId,
      scope: cardScope,
      openid: cardOpenid.trim()
    });
    if (!res.ok) throw new Error(errText(res));
    const list = val(res)?.messages ?? [];
    setReplyMsgs(list);
    setReplyMsgId(list.length ? list[0].msgId : "");
  });
  const pickCardScope = (v) => {
    setCardScope(v);
    setReplyMsgs([]);
    setReplyMsgId("");
  };
  const pickCardOpenid = (v) => {
    setCardOpenid(v);
    setReplyMsgs([]);
    setReplyMsgId("");
  };
  const sendCard = () => void run("card", async () => {
    const res = await rpcCall("platform.sendCard", {
      appId,
      scope: cardScope,
      openid: cardOpenid.trim(),
      msgId: replyMsgId || void 0,
      title: cardTitle,
      description: cardDesc,
      url: cardUrl,
      picUrl: cardPic
    });
    if (!res.ok) throw new Error(errText(res));
    return t("pt.cardSent");
  });
  const block = (title, hint, ...children) => h(
    "section",
    { className: "qbot-ptBlock" },
    h(
      "div",
      { className: "qbot-ptBlockHead" },
      h("span", { className: "qbot-ptBlockTitle" }, title),
      h("span", { className: "qbot-ptBlockDesc" }, hint)
    ),
    ...children
  );
  const adminBtn = (key, label, onClick, primary = false) => btn(key, label, onClick, primary, { disabled: !canAdmin, title: canAdmin ? void 0 : t("pt.permNeedAdmin") });
  const permBanner = group ? h(
    "div",
    { className: `qbot-ptPerm is-${perm}`, role: "status" },
    perm === "checking" ? h("span", { className: "qbot-ptPermText" }, t("pt.permChecking")) : h(
      React13.Fragment,
      null,
      h(
        "span",
        { className: "qbot-ptPermBadge" },
        perm === "admin" ? t("pt.roleAdmin") : perm === "member" ? t("archive.member") : "!"
      ),
      h(
        "span",
        { className: "qbot-ptPermText" },
        perm === "error" ? fmt("pt.permUnknown", permMsg) : permMsg
      ),
      h("button", {
        type: "button",
        className: "qbot-btn qbot-ptPermRetry",
        onClick: () => checkPerm(group)
      }, t("pt.permRefresh"))
    )
  ) : null;
  const [navKey, setNavKey] = React13.useState(focus?.nav ?? "g:info");
  const [modGroupQuery, setModGroupQuery] = React13.useState("");
  const subNav = (tabs, active, onPick) => h(
    "div",
    { className: "qbot-ptSubNav", role: "tablist" },
    tabs.map((tab) => h("button", {
      key: tab.key,
      type: "button",
      role: "tab",
      "aria-selected": active === tab.key,
      className: `qbot-ptSubTab${active === tab.key ? " is-active" : ""}`,
      onClick: () => onPick(tab.key)
    }, tab.label))
  );
  const modSection = (title, desc, ...content) => h(
    "div",
    { className: "qbot-schedStep" },
    h("span", { className: "qbot-schedStepRail", "aria-hidden": "true" }),
    h(
      "section",
      { className: "qbot-schedSection" },
      h(
        "header",
        { className: "qbot-schedSectionHead" },
        h("span", { className: "qbot-schedSectionTitle" }, title),
        desc ? h("span", { className: "qbot-schedSectionDesc" }, desc) : null
      ),
      h("div", { className: "qbot-schedSectionBody" }, ...content)
    )
  );
  const modGroupHead = (title, desc) => h(
    "div",
    { className: "qbot-ptModGroupHead" },
    h("span", { className: "qbot-ptModGroupBar", "aria-hidden": "true" }),
    h(
      "div",
      { className: "qbot-ptModGroupText" },
      h("strong", null, title),
      h("span", null, desc)
    )
  );
  const modStep = (no, title, desc, ...content) => h(
    "div",
    { className: "qbot-ptModStep" },
    h(
      "div",
      { className: "qbot-ptModStepHead" },
      h("span", { className: "qbot-ptModStepNo" }, no),
      h(
        "div",
        { className: "qbot-ptModStepText" },
        h("strong", null, title),
        desc ? h("span", null, desc) : null
      )
    ),
    h("div", { className: "qbot-ptModStepBody" }, ...content)
  );
  const modEscPreview = () => {
    const draft = modDraft();
    const base = rangeMid(draft.durations);
    return [1, 2, 3].map((n) => fmt("pt.modEscPrevItem", String(n), fmtDuration(escalateDuration(base, draft, n)))).join("  ·  ");
  };
  const modConfigPane = !modCfgLoaded ? h("div", { className: "qbot-settingDesc" }, t("common.loading")) : h(
    "div",
    { className: "qbot-ptModCfg" },
    h(
      "div",
      { className: "qbot-editForm qbot-schedForm" },
      // 卡片 1：审核总开关（原独立 Hero 卡融入步骤序列，与下面卡片竖着顺序排列）
      h(
        "div",
        { className: "qbot-schedStep" },
        h("span", { className: "qbot-schedStepRail", "aria-hidden": "true" }),
        h(
          "section",
          { className: `qbot-schedSection qbot-ptModHeroCard${modCfg.enabled ? " is-on" : ""}` },
          h(
            "header",
            { className: "qbot-schedSectionHead qbot-ptModHeroHead" },
            h("span", { className: "qbot-ptModHeroIcon", "aria-hidden": "true" }, modCfg.enabled ? "✓" : "◎"),
            h("span", { className: "qbot-schedSectionTitle" }, t("pt.modHeroTitle")),
            h(
              "span",
              { className: `qbot-ptModStatus${modCfg.enabled ? " is-on" : " is-off"}` },
              h("span", { className: "qbot-ptModStatusDot" }),
              modCfg.enabled ? t("pt.modOn") : t("pt.modOff")
            ),
            h(
              "label",
              { className: `qbot-ptJaEnableCheck qbot-ptModHeroSwitch${modCfg.enabled ? " is-on" : ""}` },
              h("input", {
                type: "checkbox",
                className: "qbot-checkbox",
                checked: modCfg.enabled,
                disabled: !canAdmin,
                onChange: (e) => setModCfg((c) => ({ ...c, enabled: e.target.checked })),
                "aria-label": t("pt.modEnableCheck")
              }),
              h(
                "span",
                { className: "qbot-ptJaEnableText" },
                h("strong", null, t("pt.modEnableCheck")),
                h("span", null, t("pt.modEnableRowDesc"))
              )
            )
          ),
          h(
            "div",
            { className: "qbot-schedSectionBody qbot-ptModHeroBody" },
            h("div", { className: "qbot-ptModHeroDesc" }, t("pt.modHeroDesc")),
            h(
              "div",
              { className: "qbot-ptModHeroSummary" },
              h("span", null, fmt("pt.modHeroCats", String(modCfg.categories.length))),
              h("span", null, fmt("pt.modHeroMute", String(normalizeDuration(modCfg.durations).min), String(normalizeDuration(modCfg.durations).max))),
              modCfg.escalateEnabled ? h("span", null, t("pt.modHeroEsc")) : null
            )
          )
        )
      ),
      // 卡片 1：违规类型
      modSection(
        t("pt.modSecCats"),
        t("pt.modSecCatsDesc"),
        h(
          "div",
          { className: "qbot-ptModCats" },
          MOD_CATS.map((cat) => {
            const on = modCfg.categories.includes(cat);
            return h(
              "label",
              { key: cat, className: "qbot-ptModCat" },
              h("input", {
                type: "checkbox",
                className: "qbot-checkbox",
                checked: on,
                disabled: !canAdmin,
                onChange: () => setModCfg((c) => ({
                  ...c,
                  categories: on ? c.categories.filter((x) => x !== cat) : [...c.categories, cat]
                }))
              }),
              h("span", null, t(`pt.modCat.${cat}`))
            );
          })
        )
      ),
      // 卡片 2：自定义规则 + 规则自测
      modSection(
        t("pt.modSecRules"),
        t("pt.modSecRulesDesc"),
        h(
          "div",
          { className: "qbot-settingStack" },
          h("textarea", {
            className: "qbot-textarea",
            rows: 3,
            value: modRulesText,
            placeholder: t("pt.modRulesPlaceholder"),
            disabled: !canAdmin,
            onChange: (e) => setModRulesText(e.target.value)
          }),
          h(
            "div",
            { className: "qbot-ptModTestRow" },
            h("input", {
              className: "qbot-settingInput",
              value: modTestText,
              placeholder: t("pt.modTestPlaceholder"),
              disabled: !canAdmin,
              onChange: (e) => setModTestText(e.target.value),
              "aria-label": t("pt.modTestTitle")
            }),
            adminBtn("mod.test", t("pt.modTestBtn"), testModeration)
          ),
          modTestResult ? h(
            "div",
            { className: "qbot-settingDesc" },
            `${t(`pt.modLevel.${modTestResult.level}`)} · ${modTestResult.reason || t("pt.modTestNoReason")} · ${fmtDuration(modTestResult.minutes)}`
          ) : null
        )
      ),
      // 卡片 3：禁言时长
      modSection(
        t("pt.modSecDuration"),
        "",
        editRow(
          t("pt.modDurLabel"),
          "",
          h(
            "div",
            { className: "qbot-ptDurRange" },
            h("input", {
              className: "qbot-settingInput",
              type: "number",
              min: 1,
              max: 43200,
              value: modCfg.durations.min,
              disabled: !canAdmin,
              onChange: (e) => setModCfg((c) => ({ ...c, durations: { ...c.durations, min: e.target.value } })),
              "aria-label": t("pt.modRangeFrom")
            }),
            h("span", { className: "qbot-ptDurSep", "aria-hidden": "true" }, "~"),
            h("input", {
              className: "qbot-settingInput",
              type: "number",
              min: 1,
              max: 43200,
              value: modCfg.durations.max,
              disabled: !canAdmin,
              onChange: (e) => setModCfg((c) => ({ ...c, durations: { ...c.durations, max: e.target.value } })),
              "aria-label": t("pt.modRangeTo")
            })
          )
        )
      ),
      // 卡片 4：叠加惩罚
      modSection(
        t("pt.modSecEscalate"),
        t("pt.modSecEscalateDesc"),
        editRow(
          t("pt.modEscEnableCheck"),
          "",
          h("input", {
            type: "checkbox",
            className: "qbot-switch",
            checked: modCfg.escalateEnabled,
            disabled: !canAdmin,
            onChange: (e) => setModCfg((c) => ({ ...c, escalateEnabled: e.target.checked })),
            "aria-label": t("pt.modEscEnableCheck")
          })
        ),
        modCfg.escalateEnabled ? h(
          "div",
          { className: "qbot-settingStack" },
          h(
            "div",
            { className: "qbot-ptGrid" },
            h(
              "label",
              { className: "qbot-ptField qbot-ptFieldWide" },
              h("span", null, t("pt.modEscMode")),
              h(
                "select",
                {
                  className: "qbot-settingSelect",
                  value: modCfg.escalateMode,
                  disabled: !canAdmin,
                  onChange: (e) => setModCfg((c) => ({ ...c, escalateMode: e.target.value })),
                  "aria-label": t("pt.modEscMode")
                },
                ["linear", "geometric", "custom"].map((m) => h("option", { key: m, value: m }, t(`pt.modEscMode.${m}`)))
              )
            ),
            modCfg.escalateMode === "custom" ? null : h(
              "label",
              { className: "qbot-ptField" },
              h("span", null, t("pt.modEscFactor")),
              h("input", {
                className: "qbot-settingInput",
                type: "number",
                min: 0.1,
                max: 10,
                step: 0.1,
                value: modCfg.escalateFactor,
                disabled: !canAdmin,
                onChange: (e) => setModCfg((c) => ({ ...c, escalateFactor: e.target.value })),
                "aria-label": t("pt.modEscFactor")
              })
            ),
            h(
              "label",
              { className: "qbot-ptField" },
              h("span", null, t("pt.modEscCap")),
              h("input", {
                className: "qbot-settingInput",
                type: "number",
                min: 1,
                max: 43200,
                value: modCfg.escalateCap,
                disabled: !canAdmin,
                onChange: (e) => setModCfg((c) => ({ ...c, escalateCap: e.target.value })),
                "aria-label": t("pt.modEscCap")
              })
            ),
            h(
              "label",
              { className: "qbot-ptField" },
              h("span", null, t("pt.modEscWindow")),
              h("input", {
                className: "qbot-settingInput",
                type: "number",
                min: 1,
                max: 3650,
                value: modCfg.strikeWindowDays,
                disabled: !canAdmin,
                onChange: (e) => setModCfg((c) => ({ ...c, strikeWindowDays: e.target.value })),
                "aria-label": t("pt.modEscWindow")
              })
            )
          ),
          modCfg.escalateMode === "custom" ? h("textarea", {
            className: "qbot-textarea",
            rows: 2,
            value: modStepsText,
            placeholder: t("pt.modEscStepsPlaceholder"),
            disabled: !canAdmin,
            onChange: (e) => setModStepsText(e.target.value),
            "aria-label": t("pt.modEscSteps")
          }) : null,
          h(
            "div",
            { className: "qbot-settingDesc" },
            `${fmt("pt.modEscPreview", fmtDuration(rangeMid(modCfg.durations)))} ${modEscPreview()}`
          )
        ) : null
      ),
      // 卡片 5：免审名单
      modSection(
        t("pt.modSecWhite"),
        t("pt.modSecWhiteDesc"),
        h("textarea", {
          className: "qbot-textarea",
          rows: 2,
          value: modWhiteText,
          placeholder: t("pt.modWhitePlaceholder"),
          disabled: !canAdmin,
          onChange: (e) => setModWhiteText(e.target.value)
        })
      )
    ),
    h(
      "div",
      { className: "qbot-ptModFormFoot" },
      adminBtn("mod.save", t("common.save"), saveModeration, true)
    )
  );
  const recentLogs = modLogs.slice(0, 30);
  const latestLogIndex = (() => {
    let best = 0;
    let bestAt = -Infinity;
    recentLogs.forEach((log, i) => {
      const t2 = Date.parse(log.at);
      if (!Number.isNaN(t2) && t2 > bestAt) {
        bestAt = t2;
        best = i;
      }
    });
    return best;
  })();
  const modLogStats = h(
    "div",
    { className: "qbot-ptModStats" },
    h(
      "div",
      { className: "qbot-ptModStat" },
      h("strong", null, String(recentLogs.length)),
      h("span", null, t("pt.modStatTotal"))
    ),
    h(
      "div",
      { className: "qbot-ptModStat is-ok" },
      h("strong", null, String(recentLogs.filter((l) => !l.error && !l.privileged && l.minutes > 0).length)),
      h("span", null, t("pt.modStatMuted"))
    ),
    h(
      "div",
      { className: "qbot-ptModStat is-esc" },
      h("strong", null, String(recentLogs.filter((l) => (l.strikeCount ?? 0) > 1).length)),
      h("span", null, t("pt.modStatEsc"))
    ),
    h(
      "div",
      { className: "qbot-ptModStat is-fail" },
      h("strong", null, String(recentLogs.filter((l) => !!l.error).length)),
      h("span", null, t("pt.modStatFailed"))
    )
  );
  const stepLog = (dir) => setActiveLog((cur) => {
    const n = recentLogs.length;
    if (n <= 2) return Math.max(0, Math.min(n - 1, cur + dir));
    return (cur + dir + n) % n;
  });
  const modLogCard = (log, i) => {
    const who = log.senderName || log.sender || "?";
    const n = recentLogs.length;
    const rawOff = i - activeLog;
    const off = n > 2 ? (rawOff % n + n) % n > n / 2 ? (rawOff % n + n) % n - n : (rawOff % n + n) % n : rawOff;
    const abs = Math.abs(off);
    const active = off === 0;
    return h(
      "article",
      {
        key: i,
        className: `qbot-ptModCard${active ? " is-active" : ""}${i === latestLogIndex ? " is-latest" : ""}`,
        role: "button",
        tabIndex: active ? 0 : -1,
        "aria-current": active ? "true" : void 0,
        title: `${who} · ${formatTime(log.at)}`,
        style: {
          transform: `translateX(${off * 178 + dragDx}px) rotateY(${off * -18}deg) translateZ(${-Math.min(abs, 3) * 85}px) scale(${1 - Math.min(abs, 3) * 0.05})`,
          zIndex: String(20 - Math.min(abs, 6)),
          opacity: abs > 3 ? 0 : Math.max(0.35, 1 - Math.max(0, abs - 1) * 0.3),
          pointerEvents: abs > 3 ? "none" : "auto",
          visibility: abs > 4 ? "hidden" : "visible"
        },
        onClick: () => {
          if (!active && !movedRef.current) setActiveLog(i);
        },
        onKeyDown: (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setActiveLog(i);
          }
        }
      },
      h(
        "div",
        { className: "qbot-ptModCardTop" },
        h("span", { className: "qbot-ptModRecAvatar", "aria-hidden": "true" }, who.slice(0, 1).toUpperCase()),
        h("span", { className: "qbot-ptModRecWho", title: who }, who),
        h("time", { className: "qbot-ptModCardDate", title: formatTime(log.at) }, formatTime(log.at).slice(5)),
        h("span", { className: `qbot-ptModLevel is-${log.level}` }, t(`pt.modLevel.${log.level}`))
      ),
      h("p", { className: "qbot-ptModCardMsg", title: log.content || "" }, log.content || "—"),
      h(
        "div",
        { className: "qbot-ptModCardMeta" },
        i === latestLogIndex ? h("span", { className: "qbot-ptModChip is-latest" }, t("pt.modLatest")) : null,
        log.privileged ? h("span", { className: "qbot-ptModChip is-meta" }, t("pt.modSilent")) : h("span", { className: "qbot-ptModChip" }, fmt("pt.modDuration", fmtDuration(log.minutes))),
        typeof log.strikeCount === "number" ? h("span", { className: "qbot-ptModChip is-strike" }, fmt("pt.modStrikeShort", String(log.strikeCount))) : null,
        log.error ? h("span", { className: "qbot-ptModChip is-error" }, t("pt.modFailed")) : null
      ),
      h(
        "div",
        { className: "qbot-ptModRecReason" },
        h("span", { className: "qbot-ptModRecReasonTag" }, t("pt.modReasonLabel")),
        h("span", null, log.reason || log.category)
      ),
      h(
        "div",
        { className: "qbot-ptModCardMeta" },
        log.source ? h(
          "span",
          { className: "qbot-ptModChip is-meta" },
          t(log.source === "behavior" ? "pt.modSourceBehavior" : log.source === "local" ? "pt.modSourceLocal" : "pt.modSourceLlm")
        ) : null,
        log.recalled ? h("span", { className: "qbot-ptModChip is-ok" }, t("pt.modRecalled")) : null,
        log.escalated && typeof log.strikeCount === "number" ? h(
          "span",
          { className: "qbot-ptModChip is-meta" },
          fmt("pt.modStrike", String(log.strikeCount), String(log.baseMinutes ?? 0), String(log.minutes))
        ) : null
      ),
      log.error ? h("div", { className: "qbot-ptModRecErr" }, modErrorText(log.error)) : null,
      log.noticeError ? h("div", { className: "qbot-ptModRecErr is-warn" }, `${t("pt.modNoticeFailed")}：${log.noticeError}`) : null
    );
  };
  const modLogsPane = h(
    "div",
    { className: "qbot-ptModCfg" },
    h(
      "div",
      { className: "qbot-ptModLogHead" },
      h(
        "div",
        { className: "qbot-ptModLogHeadText" },
        h("strong", null, t("pt.modLogsTitle")),
        h("span", null, `${t("pt.modLogsHint")} ${t("pt.modLogsScope")}`)
      )
    ),
    modLogsLoaded && recentLogs.length ? h(
      React13.Fragment,
      null,
      modLogStats,
      h(
        "div",
        {
          className: `qbot-ptModStage${dragging ? " is-dragging" : ""}`,
          onPointerDown: (e) => {
            if (e.pointerType === "mouse" && e.button !== 0) return;
            dragRef.current = { x: e.clientX, dx: 0 };
            movedRef.current = false;
            setDragging(true);
          },
          onPointerMove: (e) => {
            const drag = dragRef.current;
            if (!drag) return;
            const dx = e.clientX - drag.x;
            drag.dx = dx;
            if (Math.abs(dx) > 4) movedRef.current = true;
            if (movedRef.current) setDragDx(dx);
          },
          onPointerUp: (e) => {
            const drag = dragRef.current;
            dragRef.current = null;
            setDragging(false);
            if (!drag) return;
            const dx = e.clientX - drag.x;
            setDragDx(0);
            if (Math.abs(dx) >= 60) {
              if (dx < 0) stepLog(1);
              else stepLog(-1);
            }
          },
          onPointerCancel: () => {
            dragRef.current = null;
            setDragging(false);
            setDragDx(0);
          },
          onPointerLeave: () => {
            const drag = dragRef.current;
            dragRef.current = null;
            setDragging(false);
            if (!drag) return;
            setDragDx(0);
            if (Math.abs(drag.dx) >= 60) {
              if (drag.dx < 0) stepLog(1);
              else setActiveLog((cur) => Math.max(0, cur - 1));
            }
          }
        },
        h(
          "div",
          { className: "qbot-ptModStageTrack" },
          recentLogs.map((log, i) => modLogCard(log, i))
        ),
        recentLogs.length > 1 ? h("button", {
          type: "button",
          className: "qbot-ptModArrow is-prev",
          "aria-label": t("pt.modScrollPrev"),
          disabled: recentLogs.length <= 2 && activeLog <= 0,
          onClick: () => stepLog(-1)
        }, "‹") : null,
        recentLogs.length > 1 ? h("button", {
          type: "button",
          className: "qbot-ptModArrow is-next",
          "aria-label": t("pt.modScrollNext"),
          disabled: recentLogs.length <= 2 && activeLog >= recentLogs.length - 1,
          onClick: () => stepLog(1)
        }, "›") : null
      )
    ) : h(
      "div",
      { className: "qbot-ptModLogEmpty" },
      h("span", { className: "qbot-ptModLogEmptyIcon", "aria-hidden": "true" }, "◎"),
      h("strong", null, t("pt.modLogsEmpty")),
      h("span", null, t("pt.modLogsEmptyDesc"))
    )
  );
  const mutedActionBtn = (key, icon, label, variant, onClick) => h(
    "button",
    {
      type: "button",
      className: `qbot-btn qbot-ptMuteBtn${variant ? ` ${variant}` : ""}`,
      disabled: busy === key || !canAdmin || mutedChecked.size === 0,
      title: !canAdmin ? t("pt.permNeedAdmin") : !mutedChecked.size ? t("pt.needSelectMember") : void 0,
      onClick
    },
    h("span", { className: "qbot-ptMuteBtnIcon", "aria-hidden": "true" }, icon),
    h("span", null, busy === key ? t("common.loading") : label)
  );
  const muteRemain = (iso) => {
    if (!iso) return "";
    const ms = new Date(iso).getTime() - Date.now();
    if (!Number.isFinite(ms)) return "";
    if (ms <= 0) return t("pt.muteExpired");
    return fmt("pt.muteRemain", fmtDuration(Math.ceil(ms / 6e4)));
  };
  const mutedPane = h(
    "div",
    { className: "qbot-ptModCfg qbot-ptMutePane" },
    // Hero 概览：图标 + 标题 + 说明，右侧统计胶囊。
    h(
      "div",
      { className: `qbot-ptMuteHero${muted.length ? " is-on" : ""}` },
      h(
        "div",
        { className: "qbot-ptMuteHeroMain" },
        h(
          "div",
          { className: "qbot-ptMuteHeroTitle" },
          h("span", { className: "qbot-ptMuteHeroIcon", "aria-hidden": "true" }, "◷"),
          h("strong", null, t("pt.mutedTitle"))
        ),
        h("div", { className: "qbot-ptMuteHeroDesc" }, t("pt.mutedHint"))
      ),
      h(
        "div",
        { className: "qbot-ptMuteHeroStats" },
        h("span", null, fmt("pt.muteTotalCount", String(muted.length))),
        h("span", { className: mutedChecked.size ? "is-on" : "" }, fmt("pt.selectedCount", mutedChecked.size))
      )
    ),
    mutedLoaded && muted.length ? h(
      React13.Fragment,
      null,
      // 批量操作卡
      h(
        "div",
        { className: "qbot-ptMuteOps" },
        h(
          "div",
          { className: "qbot-ptMuteOpsTop" },
          h(
            "label",
            { className: "qbot-ptMutedCheck" },
            h("input", {
              type: "checkbox",
              className: "qbot-checkbox",
              checked: mutedChecked.size > 0 && muted.every((m) => mutedChecked.has(m.member_openid)),
              onChange: () => setMutedChecked((prev) => {
                const all = muted.every((m) => prev.has(m.member_openid));
                const next = new Set(prev);
                for (const m of muted) {
                  if (all) next.delete(m.member_openid);
                  else next.add(m.member_openid);
                }
                return next;
              })
            }),
            h("span", null, t("pt.selectAll"))
          ),
          h("span", { className: "qbot-ptMutedOpsSpacer" }),
          h(
            "label",
            { className: "qbot-ptMutedDuration" },
            h("span", null, t("pt.muteAdjustDuration")),
            h(
              "select",
              {
                className: "qbot-settingSelect",
                value: String(muteAdjustMinutes),
                onChange: (e) => setMuteAdjustMinutes(Number(e.target.value)),
                "aria-label": t("pt.muteAdjustDuration")
              },
              [10, 30, 60, 360, 1440, 43200].map((m) => h("option", { key: m, value: String(m) }, m < 60 ? fmt("pt.muteMinutes", m) : m < 1440 ? fmt("pt.muteHours", m / 60) : fmt("pt.muteDays", m / 1440)))
            )
          )
        ),
        h(
          "div",
          { className: "qbot-ptMuteOpsActions" },
          mutedActionBtn("mod.muteRenew", "＋", t("pt.mutedRenew"), "qbot-btnPrimary", () => adjustMuted(muteAdjustMinutes)),
          mutedActionBtn("mod.muteReduce", "−", t("pt.mutedReduce"), "qbot-btnWarn", () => adjustMuted(-muteAdjustMinutes)),
          mutedActionBtn("mod.muteUn", "✕", t("pt.unmuteBtn"), "qbot-btnDanger", unmuteMuted)
        )
      ),
      // 成员卡片墙
      h(
        "div",
        { className: "qbot-ptMuteGrid" },
        muted.map((m) => {
          const checked2 = mutedChecked.has(m.member_openid);
          const remain = muteRemain(m.mute_expire_at);
          return h(
            "label",
            { key: m.member_openid, className: `qbot-ptMuteCard${checked2 ? " is-on" : ""}` },
            h(
              "div",
              { className: "qbot-ptMuteCardTop" },
              h("input", {
                type: "checkbox",
                className: "qbot-checkbox",
                checked: checked2,
                onChange: () => toggleMutedCheck(m.member_openid)
              }),
              h(
                "span",
                { className: "qbot-ptMuteAvatar", "aria-hidden": "true" },
                (m.username || m.member_openid).slice(0, 1).toUpperCase()
              ),
              h(
                "span",
                { className: "qbot-ptMuteWho" },
                m.username || m.member_openid.slice(0, 10) + "…"
              )
            ),
            h(
              "div",
              { className: "qbot-ptMuteCardFoot" },
              h(
                "span",
                { className: "qbot-ptMuteExpire" },
                t("pt.mutedUntil"),
                " ",
                fmtExpire(m.mute_expire_at)
              ),
              remain ? h("span", { className: "qbot-ptMuteRemain" }, remain) : null
            )
          );
        })
      )
    ) : h(
      "div",
      { className: "qbot-ptModLogEmpty" },
      h("span", { className: "qbot-ptModLogEmptyIcon", "aria-hidden": "true" }, "◎"),
      h("strong", null, t("pt.mutedEmpty")),
      h("span", null, t("pt.mutedEmptyDesc"))
    )
  );
  const autoReplyPane = h(AutoReplyManager, {
    rules: Array.isArray(autoReplies?.[group]) ? autoReplies[group] : [],
    groupName: groupInfoMap[group]?.group_name || group,
    onSave: async (rules) => {
      if (!group) return { ok: false, error: t("pt.groupNoSelect") };
      if (!onSaveAutoReplies) return { ok: false, error: t("common.operationFailed") };
      return onSaveAutoReplies(group, rules);
    },
    onNotify: (text, tone) => onNotify?.(text, tone ?? "success")
  });
  const modTabs = [
    { key: "config", label: t("pt.modTabConfig") },
    { key: "logs", label: t("pt.modTabLogs") },
    { key: "muted", label: t("pt.modTabMuted") },
    { key: "autoReply", label: t("ar.nav") }
  ];
  const pickModTab = (k) => setModInnerTab(k);
  const moderationGate = !group ? h(
    "div",
    { className: "qbot-ptEmpty" },
    h("span", { className: "qbot-ptEmptyIcon" }, "⌁"),
    h("span", null, t("pt.groupNoSelect"))
  ) : modInnerTab === "autoReply" ? null : perm === "checking" || perm === "idle" ? h("div", { className: "qbot-ptPermTip" }, t("pt.permChecking")) : perm === "error" ? h("div", { className: "qbot-ptPermTip" }, fmt("pt.permUnknown", permMsg)) : perm !== "admin" ? h("div", { className: "qbot-ptPermTip" }, t("pt.modNeedAdmin")) : null;
  const moderationTabBar = subNav(modTabs, modInnerTab, pickModTab);
  const moderationPane = modInnerTab === "autoReply" ? autoReplyPane : h(
    "div",
    { className: "qbot-ptModPane" },
    modInnerTab === "config" ? modConfigPane : modInnerTab === "logs" ? modLogsPane : mutedPane
  );
  const moderationBody = moderationGate ?? h(React13.Fragment, null, moderationTabBar, moderationPane);
  const moderationBodyNoTabs = moderationGate ?? moderationPane;
  const joinAutoPane = h(
    React13.Fragment,
    null,
    h(
      "div",
      { className: `qbot-ptModHero${jaCfgLoaded && jaCfg.enabled ? " is-on" : ""}` },
      h(
        "div",
        { className: "qbot-ptModHeroMain" },
        h(
          "div",
          { className: "qbot-ptModHeroTitle" },
          h("span", { className: "qbot-ptModHeroIcon", "aria-hidden": "true" }, jaCfgLoaded && jaCfg.enabled ? "✓" : "◎"),
          h("strong", null, t("pt.jaTitle")),
          jaCfgLoaded ? h(
            "span",
            { className: `qbot-ptModStatus${jaCfg.enabled ? " is-on" : " is-off"}` },
            h("span", { className: "qbot-ptModStatusDot" }),
            jaCfg.enabled ? t("pt.jaOn") : t("pt.jaOff")
          ) : null
        ),
        h("div", { className: "qbot-ptModHeroDesc" }, t("pt.jaDesc")),
        jaCfgLoaded ? h(
          "div",
          { className: "qbot-ptModHeroSummary" },
          h("span", null, fmt("pt.jaSummaryReq", String(jaReqText.split(/[\n，,]+/).map((s) => s.trim()).filter(Boolean).length))),
          h("span", null, fmt("pt.jaSummaryWhite", String(jaWhiteText.split(/[\n，,]+/).map((s) => s.trim()).filter(Boolean).length))),
          h("span", null, jaCfg.allowEmpty ? t("pt.jaSummaryEmptyOn") : t("pt.jaSummaryEmptyOff"))
        ) : null
      )
    ),
    jaCfgLoaded ? h(
      React13.Fragment,
      null,
      // ── 分组一：规则设置 ──────────────────────────────────────────────
      modGroupHead(t("pt.jaGroupRules"), t("pt.jaGroupRulesDesc")),
      h(
        "div",
        { className: "qbot-ptModGroup" },
        modStep(
          "1",
          t("pt.jaSecEnable"),
          "",
          h(
            "label",
            { className: `qbot-ptJaEnableCheck${jaCfg.enabled ? " is-on" : ""}` },
            h("input", {
              type: "checkbox",
              className: "qbot-checkbox",
              checked: jaCfg.enabled,
              disabled: !canAdmin,
              onChange: (e) => setJaCfg((c) => ({ ...c, enabled: e.target.checked }))
            }),
            h(
              "span",
              { className: "qbot-ptJaEnableText" },
              h("strong", null, t("pt.jaEnableCheck")),
              h("span", null, t("pt.jaEnableCheckDesc"))
            )
          )
        ),
        modStep(
          "2",
          t("pt.jaSecReq"),
          "",
          h("textarea", {
            className: "qbot-ptTextarea",
            rows: 3,
            value: jaReqText,
            placeholder: t("pt.jaReqPlaceholder"),
            onChange: (e) => setJaReqText(e.target.value)
          })
        ),
        modStep(
          "3",
          t("pt.jaSecEmpty"),
          "",
          h(
            "div",
            { className: "qbot-ptJaEmptyOpts" },
            h(
              "button",
              {
                type: "button",
                className: `qbot-ptJaEmptyOpt${!jaCfg.allowEmpty ? " is-on" : ""}`,
                disabled: !canAdmin,
                onClick: () => setJaCfg((c) => ({ ...c, allowEmpty: false }))
              },
              h("span", { className: "qbot-ptJaEmptyIcon", "aria-hidden": "true" }, "◎"),
              h(
                "span",
                { className: "qbot-ptJaEmptyText" },
                h("strong", null, t("pt.jaEmptyKeep")),
                h("span", null, t("pt.jaEmptyKeepDesc"))
              ),
              h("span", { className: "qbot-ptJaEmptyCheck", "aria-hidden": "true" }, !jaCfg.allowEmpty ? "✓" : "")
            ),
            h(
              "button",
              {
                type: "button",
                className: `qbot-ptJaEmptyOpt${jaCfg.allowEmpty ? " is-on" : ""}`,
                disabled: !canAdmin,
                onClick: () => setJaCfg((c) => ({ ...c, allowEmpty: true }))
              },
              h("span", { className: "qbot-ptJaEmptyIcon", "aria-hidden": "true" }, "✦"),
              h(
                "span",
                { className: "qbot-ptJaEmptyText" },
                h("strong", null, t("pt.jaEmptyAi")),
                h("span", null, t("pt.jaEmptyAiDesc"))
              ),
              h("span", { className: "qbot-ptJaEmptyCheck", "aria-hidden": "true" }, jaCfg.allowEmpty ? "✓" : "")
            )
          )
        ),
        modStep(
          "4",
          t("pt.jaSecWhite"),
          "",
          h("textarea", {
            className: "qbot-ptTextarea",
            rows: 3,
            value: jaWhiteText,
            placeholder: t("pt.jaWhitePlaceholder"),
            disabled: !canAdmin,
            onChange: (e) => setJaWhiteText(e.target.value)
          })
        )
      ),
      // ── 分组二：自动运行（无需手动点击） ──────────────────────────────
      modGroupHead(t("pt.jaGroupAuto"), t("pt.jaGroupAutoDesc")),
      h(
        "div",
        { className: "qbot-ptModGroup" },
        modStep(
          "5",
          t("pt.jaSecAuto"),
          "",
          h(
            "div",
            { className: `qbot-ptJaAutoState ${jaCfg.enabled ? "is-on" : "is-off"}` },
            h("span", { className: "qbot-ptJaAutoDot", "aria-hidden": "true" }),
            h("span", null, jaCfg.enabled ? t("pt.jaAutoOn") : t("pt.jaAutoOff"))
          )
        )
      ),
      h(
        "div",
        { className: "qbot-ptModSaveBar" },
        adminBtn("ja.save", t("common.save"), saveJoinAuto, true)
      )
    ) : null
  );
  const recentJaLogs = jaLogs.slice(0, 30);
  const jaLogStats = h(
    "div",
    { className: "qbot-ptModStats" },
    h(
      "div",
      { className: "qbot-ptModStat" },
      h("strong", null, String(recentJaLogs.length)),
      h("span", null, t("pt.jaStatTotal"))
    ),
    h(
      "div",
      { className: "qbot-ptModStat is-ok" },
      h("strong", null, String(recentJaLogs.filter((l) => l.action === "pass").length)),
      h("span", null, t("pt.jaStatPass"))
    ),
    h(
      "div",
      { className: "qbot-ptModStat is-esc" },
      h("strong", null, String(recentJaLogs.filter((l) => l.action === "keep").length)),
      h("span", null, t("pt.jaStatKeep"))
    ),
    h(
      "div",
      { className: "qbot-ptModStat is-fail" },
      h("strong", null, String(recentJaLogs.filter((l) => l.action === "error" || l.action === "decline").length)),
      h("span", null, t("pt.jaStatFail"))
    )
  );
  const joinRecordsPane = h(
    React13.Fragment,
    null,
    h(
      "div",
      { className: "qbot-ptModLogHead" },
      h(
        "div",
        { className: "qbot-ptModLogHeadText" },
        h("strong", null, t("pt.jaRecordsTitle")),
        h("span", null, t("pt.jaRecordsHint"))
      )
    ),
    jaLogsLoaded && recentJaLogs.length ? h(
      React13.Fragment,
      null,
      jaLogStats,
      h("div", { className: "qbot-ptJaRecordList" }, recentJaLogs.map((log, i) => h(
        "div",
        { key: i, className: `qbot-ptJaRecord is-${log.action}` },
        h(
          "div",
          { className: "qbot-ptJaRecordHead" },
          h("span", { className: "qbot-ptJaRecordAvatar", "aria-hidden": "true" }, (log.username || "?").slice(0, 1).toUpperCase()),
          h("span", { className: "qbot-ptJaRecordWho" }, log.username || "—"),
          h("span", { className: `qbot-ptJaRecordAct is-${log.action}` }, t(`pt.jaAct.${log.action}`)),
          h("time", { className: "qbot-ptJaRecordTime" }, formatTime(log.at))
        ),
        h(
          "div",
          { className: "qbot-ptJaRecordRow" },
          h("span", { className: "qbot-ptJaRecordLabel" }, t("pt.jaRecordReason")),
          h("span", { className: "qbot-ptJaRecordValue" }, log.reason || "—")
        ),
        h(
          "div",
          { className: "qbot-ptJaRecordRow" },
          h("span", { className: "qbot-ptJaRecordLabel" }, t("pt.jaRecordIntro")),
          h("span", { className: "qbot-ptJaRecordIntro" }, log.intro || t("pt.jaRecordIntroEmpty"))
        ),
        log.error ? h("div", { className: "qbot-ptJaRecordErr" }, log.error) : null
      )))
    ) : h(
      "div",
      { className: "qbot-ptModLogEmpty" },
      h("span", { className: "qbot-ptModLogEmptyIcon", "aria-hidden": "true" }, "◎"),
      h("strong", null, t("pt.jaRecordsEmpty")),
      h("span", null, t("pt.jaRecordsEmptyDesc"))
    )
  );
  const joinManualPane = h(
    React13.Fragment,
    null,
    h(
      "div",
      { className: "qbot-ptModLogHead" },
      h(
        "div",
        { className: "qbot-ptModLogHeadText" },
        h("strong", null, t("pt.jaManualTitle")),
        h("span", null, t("pt.jaManualDesc"))
      )
    ),
    requests.length ? h(
      "div",
      { className: "qbot-ptList" },
      requests.map((r) => h(
        "div",
        { key: r.join_request_id, className: "qbot-ptReqRow" },
        h(
          "div",
          { className: "qbot-ptReqMain" },
          h("strong", null, r.username || r.member_openid.slice(0, 10) + "…"),
          h(
            "span",
            { className: "qbot-hint" },
            `${r.apply_at?.slice(0, 16).replace("T", " ") ?? ""} · ${r.apply_source === "invited" ? t("pt.joinInvited") : t("pt.joinSelf")}`
          ),
          r.verify_info?.verify_message ? h("span", { className: "qbot-ptReqVerify" }, `「${r.verify_info.verify_message}」`) : null,
          r.risk_tips ? h("span", { className: "qbot-ptReqRisk" }, r.risk_tips) : null
        ),
        h(
          "div",
          { className: "qbot-ptReqOps" },
          adminBtn(`join.ok:${r.member_openid}`, t("pt.joinApproveBtn"), () => approveJoin(r, true), true),
          adminBtn(`join.no:${r.member_openid}`, t("pt.joinDeclineBtn"), () => approveJoin(r, false))
        )
      ))
    ) : h(
      "div",
      { className: "qbot-ptModLogEmpty" },
      h("span", { className: "qbot-ptModLogEmptyIcon", "aria-hidden": "true" }, "◎"),
      h("strong", null, t("pt.joinEmpty")),
      h("span", null, t("pt.joinEmptyDesc"))
    )
  );
  const joinTabs = [
    { key: "auto", label: t("pt.jaTabAuto") },
    { key: "manual", label: t("pt.jaTabManual") },
    { key: "records", label: t("pt.jaTabRecords") }
  ];
  const groupPanes = [
    { key: "info", label: t("pt.navInfo"), body: block(
      t("pt.infoTitle"),
      t("pt.infoHint"),
      profile ? h(
        "div",
        { className: "qbot-ptInfoGrid" },
        infoCell(t("pt.infoName"), profile.group_name),
        infoCell(t("pt.infoMemo"), profile.group_finger_memo),
        infoCell(t("pt.infoClass"), profile.group_class_text),
        infoCell(t("pt.infoTags"), Array.isArray(profile.group_tags) && profile.group_tags.length ? h(
          "span",
          { className: "qbot-ptTags" },
          profile.group_tags.map((tag) => h("span", { key: tag, className: "qbot-chip" }, tag))
        ) : t("pt.infoEmpty")),
        infoCell(t("pt.infoMembers"), String(profile.group_member_num ?? 0)),
        infoCell(t("pt.infoUnion"), profile.union_group_openid || t("pt.infoEmpty")),
        infoCell("group_openid", profile.group_openid)
      ) : null
    ) },
    { key: "members", label: t("pt.navMembers"), body: block(
      t("pt.membersTitle"),
      t("pt.admHint"),
      memberCursor || members.length ? h(
        "div",
        { className: "qbot-ptRow" },
        memberCursor ? adminBtn("adm.more", t("archive.loadMore"), () => loadMembers(memberCursor)) : null,
        members.length ? h("span", { className: "qbot-hint" }, fmt("pt.membersTotal", members.length)) : null
      ) : null,
      members.length ? h(
        "div",
        { className: "qbot-ptRow" },
        h("input", {
          className: "qbot-settingInput qbot-ptSearch",
          value: memberSearch,
          placeholder: t("pt.membersSearch"),
          onChange: (e) => setMemberSearch(e.target.value),
          "aria-label": t("pt.membersSearch")
        }),
        h("button", { type: "button", className: "qbot-btn", onClick: () => {
          const page = new Set(shownMembers.map((m) => m.member_openid));
          setChecked((prev) => {
            const all = [...page].every((o) => prev.has(o));
            const next = new Set(prev);
            for (const o of page) {
              if (all) next.delete(o);
              else next.add(o);
            }
            return next;
          });
        } }, checked.size && shownMembers.length && shownMembers.every((m) => checked.has(m.member_openid)) ? t("pt.clearSelect") : t("pt.selectAll")),
        checked.size ? h("span", { className: "qbot-hint" }, fmt("pt.selectedCount", checked.size)) : null
      ) : null,
      shownMembers.length ? h(
        "div",
        { className: "qbot-ptMembers" },
        shownMembers.map((m) => h(
          "div",
          { key: m.member_openid, className: "qbot-ptMemberRow" },
          h(
            "label",
            { className: "qbot-ptMemberCheck" },
            h("input", {
              type: "checkbox",
              className: "qbot-checkbox",
              checked: checked.has(m.member_openid),
              onChange: () => toggleCheck(m.member_openid)
            }),
            h("span", { className: "qbot-ptMemberName" }, m.username || m.member_openid.slice(0, 10) + "…"),
            m.member_role && m.member_role !== "member" ? h("span", { className: "qbot-chip is-active" }, m.member_role === "owner" ? t("pt.roleOwner") : t("pt.roleAdmin")) : null,
            m.bot ? h("span", { className: "qbot-chip" }, "Bot") : null
          ),
          h("button", {
            type: "button",
            className: "qbot-btn qbot-ptMemberInfo",
            title: t("pt.memberDetail"),
            onClick: () => showMemberDetail(m)
          }, "ⓘ")
        ))
      ) : null,
      // 成员详情是查询结果，直接在列表下方内联展示，不用吸顶 toast。
      memberDetail ? h(
        "div",
        { className: "qbot-ptInfoGrid" },
        infoCell(t("pt.memberDetail"), h("code", { className: "qbot-mono" }, JSON.stringify(memberDetail, null, 2)))
      ) : null,
      members.length ? h(
        "div",
        { className: "qbot-ptRow qbot-ptOps" },
        h(
          "select",
          {
            className: "qbot-settingSelect",
            value: String(muteMinutes),
            onChange: (e) => setMuteMinutes(Number(e.target.value)),
            "aria-label": t("pt.muteDuration")
          },
          [10, 30, 60, 360, 1440, 43200].map((m) => h("option", { key: m, value: String(m) }, m < 60 ? fmt("pt.muteMinutes", m) : m < 1440 ? fmt("pt.muteHours", m / 60) : fmt("pt.muteDays", m / 1440)))
        ),
        adminBtn("adm.mute", t("pt.muteBtn"), () => muteSelected(muteMinutes), true),
        adminBtn("adm.unmute", t("pt.unmuteBtn"), () => muteSelected(0)),
        adminBtn("adm.remove", t("pt.removeBtn"), removeSelected)
      ) : null
    ) },
    { key: "black", label: t("pt.navBlack"), body: block(
      t("pt.blackTitle"),
      t("pt.blackHint"),
      blacklist.length ? h(
        "div",
        { className: "qbot-ptRow" },
        h("span", { className: "qbot-hint" }, fmt("pt.blackLoaded", blacklist.length))
      ) : null,
      h(
        "div",
        { className: "qbot-ptRow" },
        h(GroupPicker, {
          value: blackPick,
          options: blackCandidates,
          onChange: setBlackPick,
          placeholder: t("pt.blackPick"),
          label: t("pt.blackTitle")
        }),
        adminBtn("black.add", t("pt.blackAdd"), () => changeBlacklist("add", blackPick ? [blackPick.trim()] : [])),
        adminBtn("black.del", t("pt.blackDel"), () => changeBlacklist("del", blacklist.map((b) => b.member_openid)))
      ),
      blacklist.length ? h(
        "div",
        { className: "qbot-ptList" },
        blacklist.map((b) => h(
          "div",
          { key: b.member_openid, className: "qbot-ptPanelRow" },
          h("code", { className: "qbot-mono" }, b.member_openid),
          h("span", { className: "qbot-ptPanelRemark" }, b.username || "—"),
          b.banned_at ? h("span", { className: "qbot-hint" }, formatTime(b.banned_at)) : null,
          h("button", {
            type: "button",
            className: "qbot-btn qbot-btnDanger",
            disabled: !canAdmin,
            onClick: () => changeBlacklist("del", [b.member_openid])
          }, t("pt.blackDel"))
        ))
      ) : null
    ) },
    { key: "join", label: t("pt.navJoin"), body: block(
      t("pt.joinTitle"),
      t("pt.joinHint"),
      !group ? h(
        "div",
        { className: "qbot-ptEmpty" },
        h("span", { className: "qbot-ptEmptyIcon" }, "⌁"),
        h("span", null, t("pt.groupNoSelect"))
      ) : perm !== "admin" ? h("div", { className: "qbot-ptPermTip" }, t("pt.jaNeedAdmin")) : h(
        React13.Fragment,
        null,
        subNav(joinTabs, jaInnerTab, (k) => pickJoinTab(k)),
        h(
          "div",
          { className: "qbot-ptModPane" },
          jaInnerTab === "auto" ? joinAutoPane : jaInnerTab === "records" ? joinRecordsPane : joinManualPane
        )
      )
    ) },
    { key: "moderation", label: t("pt.navModeration"), body: moderationBody },
    { key: "panels", label: t("pt.panelsTitle"), body: block(
      t("pt.panelsTitle"),
      t("pt.panelsHint"),
      h(
        "div",
        { className: "qbot-ptRow" },
        btn("panels.new", t("pt.panelNew"), startNewPanel, false)
      ),
      panelsLoaded && panels.length ? h("div", { className: "qbot-ptRow qbot-hint" }, fmt("pt.panelsCount", panels.length)) : panelsLoaded ? h("div", { className: "qbot-ptEmpty" }, t("pt.panelsEmpty")) : null,
      ...panels.map((p) => h(
        "div",
        { key: p.panel_id, className: "qbot-ptPanelRow" },
        h(
          "div",
          { className: "qbot-ptPanelMeta" },
          h("code", { className: "qbot-mono" }, p.panel_id ?? "—"),
          h("span", { className: "qbot-hint" }, fmt("pt.panelsItems", p.panel?.items?.length ?? 0)),
          p.panel?.remark ? h("span", { className: "qbot-ptPanelRemark" }, p.panel.remark) : null
        ),
        h(
          "div",
          { className: "qbot-ptRow" },
          btn(`panels.view:${p.panel_id}`, t("pt.panelView"), () => openPanel(p, "view")),
          btn(`panels.edit:${p.panel_id}`, t("common.edit"), () => openPanel(p, "edit")),
          btn(`panels.del:${p.panel_id}`, t("common.delete"), () => deletePanel(p.panel_id ?? ""))
        )
      )),
      // 表单：仅点新增/编辑/查看后展开；查看模式全部禁用
      panelFormMode ? h(
        "div",
        { className: "qbot-ptPanelForm" },
        h(
          "div",
          { className: "qbot-ptFieldLabel" },
          panelFormMode === "create" ? t("pt.panelCreating") : panelFormMode === "edit" ? t("pt.panelEditing") : t("pt.panelViewing")
        ),
        h(
          "label",
          { className: "qbot-ptField qbot-ptFieldWide" },
          h("span", null, t("pt.panelRemark")),
          h("input", {
            className: "qbot-settingInput",
            value: panelRemark,
            maxLength: 255,
            placeholder: t("pt.panelRemark"),
            "aria-label": t("pt.panelRemark"),
            disabled: panelReadonly,
            onChange: (e) => setPanelRemark(e.target.value)
          })
        ),
        // 填写示例（折叠）
        h(
          "details",
          { className: "qbot-ptPanelHelp" },
          h("summary", null, t("pt.panelHelpTitle")),
          h("pre", { className: "qbot-ptPanelHelpCode" }, t("pt.panelHelpExample"))
        ),
        // 面板元素：结构化表单
        h("div", { className: "qbot-ptFieldLabel" }, t("pt.panelItems")),
        ...panelItems.map((it, idx) => h(
          "div",
          { key: idx, className: "qbot-ptItemCard" },
          h(
            "div",
            { className: "qbot-ptItemHead" },
            h("span", { className: "qbot-ptItemNo" }, fmt("pt.panelItemNo", idx + 1)),
            h(
              "div",
              { className: "qbot-ptItemHeadOps" },
              // 查看模式用明确的「是/否」文本回显，避免 disabled checkbox 被宿主样式渲染成看不出勾选态的灰块。
              panelReadonly ? h(
                "span",
                { className: `qbot-ptAdminBadge${it.only_admin ? " is-on" : ""}` },
                `${t("pt.panelItemAdmin")}：${it.only_admin ? t("pt.panelAdminYes") : t("pt.panelAdminNo")}`
              ) : h(
                "label",
                { className: "qbot-ptCheckRow" },
                h("input", {
                  type: "checkbox",
                  className: "qbot-checkbox",
                  checked: it.only_admin,
                  onChange: (e) => updatePanelItem(idx, { only_admin: e.target.checked })
                }),
                h("span", null, t("pt.panelItemAdmin"))
              ),
              panelReadonly ? null : btn(`panels.itemDel:${idx}`, t("pt.panelItemDel"), () => removePanelItem(idx), false, { className: "qbot-btn qbot-ptItemDel" })
            )
          ),
          h(
            "div",
            { className: "qbot-ptItemGrid" },
            h(
              "label",
              { className: "qbot-ptField qbot-ptItemType" },
              h("span", null, t("pt.panelItemType")),
              h(
                "select",
                {
                  className: "qbot-settingSelect",
                  value: it.type,
                  disabled: panelReadonly,
                  onChange: (e) => updatePanelItem(idx, { type: e.target.value, ...e.target.value === "link" ? { link: it.link || "https://" } : {} }),
                  "aria-label": t("pt.panelItemType")
                },
                h("option", { value: "command" }, t("pt.panelItemTypeCmd")),
                h("option", { value: "link" }, t("pt.panelItemTypeLink"))
              )
            ),
            h(
              "label",
              { className: "qbot-ptField qbot-ptItemName" },
              h("span", null, it.type === "command" ? t("pt.panelItemCmd") : t("pt.panelItemName")),
              it.type === "command" ? panelReadonly ? h(
                "div",
                { className: "qbot-ptCmdReadonly" },
                h("code", { className: "qbot-mono" }, it.name || "—"),
                !panelCmdCmds.includes(it.name) ? h("span", { className: "qbot-ptCmdWarn" }, t("pt.panelCmdInvalid")) : null
              ) : h(
                "select",
                {
                  className: "qbot-settingSelect",
                  value: panelCmdCmds.includes(it.name) ? it.name : "",
                  onChange: (e) => updatePanelItem(idx, { name: e.target.value }),
                  "aria-label": t("pt.panelItemCmd")
                },
                // 占位项：无合法命令被选中时显示；无效旧值不进下拉，保存前必须重选。
                h("option", { value: "" }, t("pt.panelCmdPick")),
                ...panelCmdChoices().map((c) => h("option", { key: c.cmd, value: c.cmd }, `${c.cmd} ${t(c.labelKey)}`))
              ) : h("input", {
                className: "qbot-settingInput",
                value: it.name,
                maxLength: 14,
                placeholder: t("pt.panelItemNamePh"),
                disabled: panelReadonly,
                onChange: (e) => updatePanelItem(idx, { name: e.target.value }),
                "aria-label": t("pt.panelItemName")
              })
            ),
            h(
              "label",
              { className: "qbot-ptField qbot-ptFieldWide" },
              h("span", null, t("pt.panelItemDesc")),
              h("input", {
                className: "qbot-settingInput",
                value: it.desc,
                maxLength: 80,
                placeholder: t("pt.panelItemDescPh"),
                disabled: panelReadonly,
                onChange: (e) => updatePanelItem(idx, { desc: e.target.value }),
                "aria-label": t("pt.panelItemDesc")
              })
            ),
            it.type === "link" ? h(
              "label",
              { className: "qbot-ptField qbot-ptFieldWide" },
              h("span", null, t("pt.panelItemLink")),
              h("input", {
                className: "qbot-settingInput",
                value: it.link,
                placeholder: "https://example.com",
                disabled: panelReadonly,
                onChange: (e) => updatePanelItem(idx, { link: e.target.value }),
                "aria-label": t("pt.panelItemLink")
              })
            ) : null
          )
        )),
        panelItems.length === 0 ? h("div", { className: "qbot-ptEmpty" }, t("pt.panelItemsEmpty")) : null,
        h(
          "div",
          { className: "qbot-ptPanelActions" },
          panelReadonly ? null : h(
            "div",
            { className: "qbot-ptRow" },
            btn(
              "panels.itemAdd",
              t("pt.panelItemAdd"),
              addPanelItem,
              false,
              { className: "qbot-btn qbot-ptAddBtn", disabled: panelItems.length >= PANEL_ITEM_MAX }
            ),
            h("span", { className: "qbot-hint" }, fmt("pt.panelItemCount", panelItems.length, PANEL_ITEM_MAX))
          ),
          h(
            "div",
            { className: "qbot-ptRow qbot-ptPanelActionsEnd" },
            panelReadonly ? null : btn("panels.save", t("common.save"), savePanel, true),
            btn("panels.cancel", panelReadonly ? t("common.close") : t("common.cancel"), closePanelForm)
          )
        )
      ) : null
    ) }
  ];
  const generalPanes = [
    { key: "share", label: t("pt.navShare"), body: block(
      t("pt.shareTitle"),
      t("pt.shareHint"),
      h(
        "div",
        { className: "qbot-ptRow" },
        btn("share", t("pt.shareGen"), genShareLink, true),
        shareUrl ? h("span", { className: "qbot-ptShareUrl", title: shareUrl }, shareUrl) : null,
        shareUrl ? h(
          "button",
          {
            type: "button",
            className: "qbot-btn",
            onClick: () => {
              if (shareUrl) void navigator.clipboard?.writeText(shareUrl).catch(() => void 0);
            }
          },
          t("common.copy")
        ) : null
      ),
      h(
        "div",
        { className: "qbot-ptSelf" },
        h(
          "div",
          { className: "qbot-ptRow" },
          h("span", { className: "qbot-ptFieldLabel" }, t("pt.selfTitle")),
          btn("self.load", t("pt.selfLoad"), loadSelfInfo)
        ),
        selfInfo ? h(
          "div",
          { className: "qbot-ptInfoGrid" },
          infoCell(t("pt.selfName"), selfInfo.username || "—"),
          infoCell(t("pt.selfId"), selfInfo.id || "—"),
          infoCell(t("pt.selfBot"), selfInfo.bot ? t("pt.selfBotYes") : t("pt.selfBotNo")),
          selfInfo.welcomeMsg ? infoCell(t("pt.selfWelcome"), selfInfo.welcomeMsg) : null
        ) : null
      )
    ) },
    { key: "menu", label: t("pt.navMenu"), body: block(
      t("pt.menuTitle"),
      t("pt.menuHint"),
      h(
        "div",
        { className: "qbot-ptRow" },
        btn("menu.gen", t("pt.menuGen"), genMenu),
        btn("menu.save", t("common.save"), saveMenu, menuDirty)
      ),
      h("textarea", {
        className: "qbot-ptTextarea",
        rows: 8,
        value: menuJson,
        placeholder: t("pt.menuPlaceholder"),
        onChange: (e) => {
          setMenuJson(e.target.value);
          setMenuDirty(true);
        },
        spellCheck: false,
        "aria-label": t("pt.menuTitle")
      })
    ) },
    { key: "material", label: t("pt.navMaterial"), body: block(
      t("pt.materialTitle"),
      t("pt.materialHint"),
      h(
        "div",
        { className: "qbot-ptRow" },
        h("input", {
          className: "qbot-settingInput qbot-ptGroupPick",
          value: materialUrl,
          placeholder: "https://…(png/jpeg/gif/webp ≤10MB)",
          onChange: (e) => setMaterialUrl(e.target.value),
          "aria-label": t("pt.materialTitle")
        }),
        btn("material", t("pt.materialUpload"), uploadMaterial)
      ),
      materialRef ? h(
        "div",
        { className: "qbot-ptRow" },
        h("code", { className: "qbot-ptShareUrl" }, materialRef),
        h("span", { className: "qbot-hint" }, t("pt.materialCopied"))
      ) : null
    ) },
    { key: "card", label: t("pt.navCard"), body: block(
      t("pt.cardTitle"),
      t("pt.cardHint"),
      h(
        "div",
        { className: "qbot-ptGrid" },
        h(
          "label",
          { className: "qbot-ptField" },
          h("span", null, t("pt.cardScope")),
          h(
            "select",
            { className: "qbot-settingSelect", value: cardScope, onChange: (e) => pickCardScope(e.target.value) },
            h("option", { value: "group" }, t("pt.scopeGroup")),
            h("option", { value: "c2c" }, t("pt.scopeC2c"))
          )
        ),
        h(
          "label",
          { className: "qbot-ptField" },
          h("span", null, t("pt.cardOpenid")),
          h(GroupPicker, {
            value: cardOpenid,
            options: cardScope === "group" ? displayOptions : [],
            onChange: pickCardOpenid,
            placeholder: t("pt.cardOpenidPlaceholder"),
            label: t("pt.cardOpenid")
          })
        )
      ),
      // 被动回复选择：绕开主动消息权限限制。
      h(
        "div",
        { className: "qbot-ptReply" },
        h(
          "div",
          { className: "qbot-ptRow" },
          h("span", { className: "qbot-ptFieldLabel" }, t("pt.cardReplyMsg")),
          btn("card.replies", t("pt.cardReplyLoad"), loadReplyMsgs)
        ),
        h("div", { className: "qbot-ptBlockDesc" }, t("pt.cardReplyHint")),
        replyMsgs.length ? h(
          "select",
          {
            className: "qbot-settingSelect qbot-ptReplySelect",
            value: replyMsgId,
            onChange: (e) => setReplyMsgId(e.target.value),
            "aria-label": t("pt.cardReplyMsg")
          },
          h("option", { value: "" }, t("pt.cardReplyNone")),
          ...replyMsgs.map((m) => h(
            "option",
            { key: m.msgId, value: m.msgId },
            `${m.senderName || m.sender || "?"}：${m.content.slice(0, 24)} · ${fmt("pt.replyLeft", Math.max(1, Math.ceil(m.leftSec / 60)))}`
          ))
        ) : null
      ),
      h(
        "div",
        { className: "qbot-ptGrid" },
        h(
          "label",
          { className: "qbot-ptField" },
          h("span", null, t("pt.cardTitleLabel")),
          h("input", { className: "qbot-settingInput", value: cardTitle, maxLength: 50, onChange: (e) => setCardTitle(e.target.value) })
        ),
        h(
          "label",
          { className: "qbot-ptField qbot-ptFieldWide" },
          h("span", null, t("pt.cardPic")),
          h("input", { className: "qbot-settingInput", value: cardPic, placeholder: "https://…/cover.jpg", onChange: (e) => setCardPic(e.target.value) }),
          h("span", { className: "qbot-ptFieldHint" }, t("pt.cardPicHint"))
        )
      ),
      h(
        "label",
        { className: "qbot-ptField qbot-ptFieldWide" },
        h("span", null, t("pt.cardDesc")),
        h("textarea", { className: "qbot-ptTextarea", rows: 2, maxLength: 200, value: cardDesc, onChange: (e) => setCardDesc(e.target.value) })
      ),
      h(
        "label",
        { className: "qbot-ptField qbot-ptFieldWide" },
        h("span", null, t("pt.cardUrl")),
        h("input", { className: "qbot-settingInput", value: cardUrl, placeholder: "https://…", onChange: (e) => setCardUrl(e.target.value) })
      ),
      h("div", { className: "qbot-ptRow" }, btn("card", t("pt.cardSend"), sendCard, true))
    ) }
  ];
  const GROUP_NAV_KEYS = ["info", "join", "moderation"];
  const NAV_GROUPS = [
    {
      title: t("pt.catGroup"),
      items: groupPanes.map((p, i) => ({ ...p, icon: ["◈", "♙", "⊘", "⌑", "✦", "▦"][i] ?? "•" })).filter((p) => GROUP_NAV_KEYS.includes(p.key)).map((p) => ({ key: `g:${p.key}`, label: p.label, icon: p.icon }))
    }
  ];
  const isGroupScope = navKey.startsWith("g:");
  const activeKey = navKey.slice(2);
  const activeGroupPane = groupPanes.find((p) => p.key === activeKey) ?? groupPanes[0];
  const activeGeneralPane = generalPanes.find((p) => p.key === activeKey) ?? generalPanes[0];
  React13.useEffect(() => {
    if (!focus) return;
    setNavKey(focus.nav);
    if (focus.joinTab) setJaInnerTab(focus.joinTab);
    if (focus.modTab) setModInnerTab(focus.modTab);
  }, [focus?.nav, focus?.joinTab, focus?.modTab]);
  const lastPermGroup = React13.useRef("");
  React13.useEffect(() => {
    if (group && group !== lastPermGroup.current) {
      lastPermGroup.current = group;
      checkPerm(group);
    }
    if (!group) lastPermGroup.current = "";
  }, [group, checkPerm]);
  React13.useEffect(() => {
    if (embedded && activeKey === "moderation" && !group && displayOptions.length > 0) {
      setGroup(displayOptions[0].value);
    }
  }, [embedded, activeKey, group, displayOptions, setGroup]);
  React13.useEffect(() => {
    if (!isGroupScope) {
      if (activeKey === "menu") loadMenu();
      return;
    }
    if (activeKey === "panels") {
      loadPanels();
      return;
    }
    if (!group) return;
    switch (activeKey) {
      case "info":
        loadProfile();
        break;
      case "black":
        loadBlacklist();
        break;
      case "members":
        if (canAdmin) loadMembers("");
        break;
      case "join":
        if (!canAdmin) break;
        if (jaInnerTab === "auto") loadJoinAuto();
        else if (jaInnerTab === "manual") loadRequests();
        else if (jaInnerTab === "records") loadJoinAutoLogs();
        break;
      case "moderation":
        if (!canAdmin) break;
        if (modInnerTab === "config") {
          if (!modCfgLoaded) loadModeration();
        } else if (modInnerTab === "logs") loadModLogs();
        else if (modInnerTab === "muted") loadMuted();
        break;
      default:
        break;
    }
  }, [activeKey, group, isGroupScope, canAdmin, jaInnerTab, modInnerTab]);
  const modGroupQ = modGroupQuery.trim().toLowerCase();
  const modGroupList = modGroupQ ? displayOptions.filter((o) => o.value.toLowerCase().includes(modGroupQ) || o.label.toLowerCase().includes(modGroupQ)) : displayOptions;
  const modGroupRail = h(
    "aside",
    { className: "qbot-ptModRail" },
    h(
      "div",
      { className: "qbot-ptModRailHead" },
      h("span", { className: "qbot-ptModRailIcon", "aria-hidden": "true" }, "▦"),
      h("strong", null, t("pt.modGroupListTitle")),
      h("span", { className: "qbot-ptModRailCount" }, String(displayOptions.length))
    ),
    h("input", {
      className: "qbot-settingInput qbot-ptModRailSearch",
      value: modGroupQuery,
      placeholder: t("pt.modGroupSearch"),
      "aria-label": t("pt.modGroupSearch"),
      onChange: (e) => setModGroupQuery(e.target.value)
    }),
    h(
      "div",
      { className: "qbot-ptModRailList" },
      modGroupList.length ? modGroupList.map((o) => h(
        "button",
        {
          key: o.value,
          type: "button",
          className: `qbot-ptModRailItem${o.value === group ? " is-on" : ""}`,
          onClick: () => pickGroup(o.value),
          title: o.value,
          "aria-current": o.value === group ? "true" : void 0
        },
        h("span", { className: "qbot-ptModRailAvatar", "aria-hidden": "true" }, (o.label || o.value).slice(0, 1).toUpperCase()),
        h(
          "span",
          { className: "qbot-ptModRailText" },
          h("span", { className: "qbot-ptModRailName" }, o.label),
          h("span", { className: "qbot-ptModRailId qbot-mono" }, o.value)
        ),
        o.memberNum ? h("span", { className: "qbot-convGroupMembers" }, fmt("archive.groupMembersShort", String(o.memberNum))) : null
      )) : h("div", { className: "qbot-ptModRailEmpty" }, t("pt.modGroupEmpty"))
    )
  );
  return h(
    "div",
    { className: `qbot-ptLayout${embedded ? " is-embedded" : ""}` },
    // ══ 左侧分组导航（群聊 / 通用 两大组，与频道管理同款） ════════════════════
    embedded ? null : h(
      "nav",
      { className: "qbot-ptNav", role: "tablist", "aria-label": t("pt.tabTitle") },
      NAV_GROUPS.map((group2) => h(
        "div",
        { className: "qbot-ptNavGroup", key: group2.title },
        h("div", { className: "qbot-ptNavGroupTitle" }, group2.title),
        ...group2.items.map((item) => h(
          "button",
          {
            key: item.key,
            type: "button",
            role: "tab",
            "aria-selected": navKey === item.key,
            className: `qbot-ptNavItem${navKey === item.key ? " is-active" : ""}`,
            onClick: () => setNavKey(item.key)
          },
          h("span", { className: "qbot-ptNavIcon", "aria-hidden": "true" }, item.icon),
          h("span", null, item.label)
        ))
      ))
    ),
    h(
      "div",
      { className: `qbot-ptContent${embedded && activeKey === "moderation" ? " is-twoCol" : ""}` },
      // 群规审核（嵌入控制台）：左栏群列表 + 右栏内容，默认选中第一个群。
      embedded && activeKey === "moderation" ? h(
        "div",
        { className: "qbot-ptModTwoCol" },
        modGroupRail,
        h(
          "div",
          { className: "qbot-ptModMain" },
          // 权限条 + tab 栏吸顶：滚动时固定在顶部；切换子 Tab 时权限条保持常驻，
          // 不随 modInnerTab 变化隐藏/出现，避免切换时这块跳动。
          h(
            "div",
            { className: "qbot-ptModSticky" },
            permBanner,
            !canAdmin && perm === "member" ? h("div", { className: "qbot-ptPermTip" }, t("pt.permDeniedTip")) : null,
            moderationTabBar
          ),
          h("div", { className: "qbot-ptSubPane" }, moderationBodyNoTabs)
        )
      ) : isGroupScope ? h(
        React13.Fragment,
        null,
        // 选群卡片：群聊组内细项共用（执行记录也按群过滤）；指令面板作用于全部群，无需选群。
        activeKey === "panels" ? null : h(
          "div",
          { className: "qbot-ptPickCard" },
          h("div", { className: "qbot-ptStepTag" }, t("pt.stepPick")),
          h(
            "div",
            { className: "qbot-ptRow" },
            h(GroupPicker, {
              value: group,
              options: displayOptions,
              onChange: pickGroup,
              placeholder: t("pt.groupPlaceholder"),
              label: t("pt.groupPickerTitle")
            }),
            group ? h("span", { className: "qbot-ptGroupId", title: group }, group) : null
          ),
          permBanner,
          canAdmin || perm !== "member" ? null : h("div", { className: "qbot-ptPermTip" }, t("pt.permDeniedTip"))
        ),
        activeKey === "assistant" ? h(AiChatPanel, {
          key: group || "nogroup",
          rpcCall,
          appId,
          scope: "group",
          groupOpenid: group || ""
        }) : activeKey === "panels" ? h("div", { className: "qbot-ptSubPane" }, activeGroupPane.body) : group ? h("div", { className: "qbot-ptSubPane" }, activeGroupPane.body) : h(
          "div",
          { className: "qbot-ptEmpty" },
          h("span", { className: "qbot-ptEmptyIcon" }, "⌁"),
          h("span", null, t("pt.groupEmpty"))
        )
      ) : h("div", { className: "qbot-ptSubPane" }, activeGeneralPane.body)
    )
  );
}

// src/client/dialogs/guild-manager-dialog.tsx
var React14 = __toESM(require("react"), 1);
var TEXT_KEYS = [
  { key: "guilds", icon: "◈" },
  { key: "info", icon: "ⓘ" },
  { key: "channels", icon: "☰" },
  { key: "members", icon: "♙" },
  { key: "roles", icon: "◆" },
  { key: "message", icon: "✎" },
  { key: "speak", icon: "◉" },
  { key: "content", icon: "⌫" },
  { key: "ai", icon: "✦" },
  { key: "assistant", icon: "✧" },
  { key: "apiPerm", icon: "⚿" },
  { key: "events", icon: "⌁" }
];
var CHANNEL_TYPES = [0, 2, 4, 10005, 10006, 10007];
var DEFAULT_ROLE_IDS = /* @__PURE__ */ new Set(["1", "2", "4", "5"]);
var str = (v) => typeof v === "string" ? v : typeof v === "number" ? String(v) : "";
var num = (v) => typeof v === "number" && Number.isFinite(v) ? v : 0;
var splitLines = (v) => v.split("\n").map((s) => s.trim()).filter(Boolean);
var intOf = (v, fallback = 0) => {
  const n = Number.parseInt(v, 10);
  return Number.isFinite(n) ? n : fallback;
};
var defaultScheduleBody = () => {
  const start = Date.now() + 60 * 60 * 1e3;
  const end = start + 60 * 60 * 1e3;
  return JSON.stringify({
    name: "新日程",
    start_timestamp: String(start),
    end_timestamp: String(end),
    remind_type: "1"
  }, null, 2);
};
var checkScheduleBody = (body2) => {
  if (!str(body2.name).trim()) return "gv.schErrName";
  const start = Number(body2.start_timestamp);
  const end = Number(body2.end_timestamp);
  if (!body2.start_timestamp || !Number.isFinite(start)) return "gv.schErrStart";
  if (!body2.end_timestamp || !Number.isFinite(end)) return "gv.schErrEnd";
  if (start <= Date.now()) return "gv.schErrPast";
  if (end <= start) return "gv.schErrEndBeforeStart";
  if (end - start > 7 * 24 * 60 * 60 * 1e3) return "gv.schErrTooLong";
  if (!["0", "1", "2", "3", "4", "5"].includes(str(body2.remind_type))) return "gv.schErrRemind";
  return "";
};
function friendlyError2(message) {
  if (/unknown endpoint|unknown rpc/i.test(message)) return t("pt.errHostRestart");
  if (/11253|40012010|应用无接口访问权限|api.*permission|no api.*access/i.test(message)) return t("gv.errApiPermission");
  if (/501009|unmarshal error|消息.*(格式|无效)|invalid.*message.?id/i.test(message)) return `${t("gv.errBadMsgId")}（${message}）`;
  const sch = {
    "302013": "gv.schErr302013",
    "302014": "gv.schErrTooLong",
    "302015": "gv.schErrPast",
    "302016": "gv.schErrEndBeforeStart",
    "302017": "gv.schErrEmpty",
    "302018": "gv.schErrType",
    "302019": "gv.schErr302019",
    "302020": "gv.schErr302020",
    "302021": "gv.schErr302021",
    "302022": "gv.schErr302022",
    "302023": "gv.schErr302023",
    "302024": "gv.schErr302024"
  };
  const schCode = /3020(1[3-9]|2[0-4])/.exec(message)?.[0];
  if (schCode) return `${t(sch[schCode])}（${schCode}）`;
  if (/403|401|no permission|权限不足|not admin|500013|500014/i.test(message)) return `${t("gv.noPermission")}（${message}）`;
  return message;
}
function argbToHex(v) {
  const n = Number(v);
  if (!Number.isFinite(n) || n < 0) return "#7b00cc";
  const rgb = n & 16777215;
  return `#${rgb.toString(16).padStart(6, "0")}`;
}
function hexToArgb(hex) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return 4294967295;
  return (4278190080 | parseInt(m[1], 16)) >>> 0;
}
function channelName(c) {
  return c.name || `子频道 ${str(c.id).slice(-6)}`;
}
function channelTypeLabel(c) {
  const key = `gv.chType.${c.type ?? 0}`;
  const label = t(key);
  return label === key ? t("gv.chType.0") : label;
}
function guildFrom(v) {
  const list = Array.isArray(v) ? v : [];
  return list.filter((g) => !!g && typeof g === "object").map((g) => ({
    id: str(g.id),
    name: str(g.name),
    icon: str(g.icon) || void 0,
    owner_id: str(g.owner_id) || void 0,
    owner: g.owner === true,
    member_count: num(g.member_count),
    max_members: num(g.max_members),
    description: str(g.description) || void 0,
    joined_at: str(g.joined_at) || void 0
  })).filter((g) => !!g.id);
}
function channelsFrom(v) {
  const list = Array.isArray(v) ? v : [];
  return list.filter((c) => !!c && typeof c === "object").map((c) => ({
    id: str(c.id),
    guild_id: str(c.guild_id) || void 0,
    name: str(c.name) || void 0,
    type: num(c.type),
    sub_type: num(c.sub_type),
    position: num(c.position),
    parent_id: str(c.parent_id) || void 0,
    private_type: num(c.private_type),
    speak_permission: num(c.speak_permission)
  })).filter((c) => !!c.id);
}
function rolesFrom(v) {
  const list = Array.isArray(v) ? v : [];
  return list.filter((r) => !!r && typeof r === "object").map((r) => ({
    id: str(r.id || r.role_id),
    name: str(r.name),
    color: num(r.color),
    hoist: num(r.hoist),
    number: num(r.number),
    member_limit: num(r.member_limit)
  }));
}
function paneHead(title, desc) {
  return h(
    "div",
    { className: "qbot-gvPaneHead" },
    h("strong", null, title),
    h("p", null, desc)
  );
}
function idInput(opts) {
  return h(
    "div",
    { className: "qbot-gvIdInput" },
    h("input", {
      className: "qbot-input qbot-mono",
      list: opts.listId,
      value: opts.value,
      placeholder: opts.placeholder ?? opts.label,
      "aria-label": opts.label,
      onChange: (e) => opts.onChange(e.target.value)
    }),
    h(
      "datalist",
      { id: opts.listId },
      opts.candidates.map((c) => h("option", { key: c.value, value: c.value }, c.label))
    )
  );
}
function infoCell2(label, content) {
  return h(
    "div",
    { className: "qbot-gvInfoCell" },
    h("span", { className: "qbot-gvInfoLabel" }, label),
    h("span", { className: "qbot-gvInfoValue" }, content || "—")
  );
}
function field(label, control, hint) {
  return h(
    "label",
    { className: "qbot-gvField" },
    h("span", { className: "qbot-gvFieldLabel" }, label),
    control,
    hint ? h("small", { className: "qbot-gvFieldHint" }, hint) : null
  );
}
function GuildManager(props) {
  const { rpcCall, appId, onNotify, initialTab, focus, embedded } = props;
  useLocale();
  const [active, setActive] = React14.useState(focus?.tab ?? initialTab ?? "guilds");
  const [busy, setBusy] = React14.useState("");
  const [guilds, setGuilds] = React14.useState([]);
  const [guild, setGuild] = React14.useState(null);
  const [info, setInfo] = React14.useState(null);
  const [channels, setChannels] = React14.useState([]);
  const [channelId, setChannelId] = React14.useState("");
  const [members, setMembers] = React14.useState([]);
  const [memberAfter, setMemberAfter] = React14.useState("");
  const [memberQuery, setMemberQuery] = React14.useState("");
  const [memberDetail, setMemberDetail] = React14.useState(null);
  const [roles, setRoles] = React14.useState([]);
  const [chEditId, setChEditId] = React14.useState("");
  const [chName, setChName] = React14.useState("");
  const [chType, setChType] = React14.useState("0");
  const [chSubType, setChSubType] = React14.useState("1");
  const [chPosition, setChPosition] = React14.useState("1");
  const [chParent, setChParent] = React14.useState("0");
  const [chPrivate, setChPrivate] = React14.useState("0");
  const [chSpeak, setChSpeak] = React14.useState("1");
  const [roleEditId, setRoleEditId] = React14.useState("");
  const [roleName, setRoleName] = React14.useState("");
  const [roleColor, setRoleColor] = React14.useState("4294967295");
  const [roleHoist, setRoleHoist] = React14.useState(false);
  const [assignUser, setAssignUser] = React14.useState("");
  const [assignRole, setAssignRole] = React14.useState("");
  const [assignChannel, setAssignChannel] = React14.useState("");
  const [messageChannel, setMessageChannel] = React14.useState("");
  const [messageText, setMessageText] = React14.useState("");
  const [messageResult, setMessageResult] = React14.useState(null);
  const [speakTab, setSpeakTab] = React14.useState(focus?.speakTab ?? "all");
  const [muteUserId, setMuteUserId] = React14.useState("");
  const [muteMinutes, setMuteMinutes] = React14.useState("10");
  const [msgSettingText, setMsgSettingText] = React14.useState("");
  const [kwEnabled, setKwEnabled] = React14.useState(false);
  const [kwWords, setKwWords] = React14.useState("");
  const [kwMuteMinutes, setKwMuteMinutes] = React14.useState("60");
  const [kwDeleteContent, setKwDeleteContent] = React14.useState(true);
  const [kwDeleteThreadOnReply, setKwDeleteThreadOnReply] = React14.useState(false);
  const [kwWhitelist, setKwWhitelist] = React14.useState("");
  const [kwChannels, setKwChannels] = React14.useState("");
  const [kwLogs, setKwLogs] = React14.useState([]);
  const [kwTab, setKwTab] = React14.useState(focus?.kwTab ?? "config");
  const [recallChannel, setRecallChannel] = React14.useState("");
  const [recallMessageId, setRecallMessageId] = React14.useState("");
  const [recallHideTip, setRecallHideTip] = React14.useState(true);
  const [chDialog, setChDialog] = React14.useState(false);
  const [roleDialog, setRoleDialog] = React14.useState(false);
  const [assignDialog, setAssignDialog] = React14.useState(false);
  const [contentTab, setContentTab] = React14.useState(focus?.contentTab ?? "recall");
  const [contentResult, setContentResult] = React14.useState(null);
  const [announceMsgId, setAnnounceMsgId] = React14.useState("");
  const [announceChannel, setAnnounceChannel] = React14.useState("");
  const [announceType, setAnnounceType] = React14.useState("1");
  const [pinMsgId, setPinMsgId] = React14.useState("");
  const [pinMessages, setPinMessages] = React14.useState([]);
  const [pinMessagesLoaded, setPinMessagesLoaded] = React14.useState(false);
  const [scheduleBody, setScheduleBody] = React14.useState(defaultScheduleBody());
  const [scheduleId, setScheduleId] = React14.useState("");
  const [audioBody, setAudioBody] = React14.useState('{\n  "audio_url": "",\n  "text": ""\n}');
  const [forumThreadId, setForumThreadId] = React14.useState("");
  const [forumBody, setForumBody] = React14.useState('{\n  "title": "",\n  "content": ""\n}');
  const [apiPermResult, setApiPermResult] = React14.useState(null);
  const [apiPermOnlyUnauth, setApiPermOnlyUnauth] = React14.useState(false);
  const [aiTab, setAiTab] = React14.useState(focus?.aiTab ?? "config");
  const [roleColorHex, setRoleColorHex] = React14.useState("#7b00cc");
  const [aiLogs, setAiLogs] = React14.useState([]);
  const [aiEnabled, setAiEnabled] = React14.useState(false);
  const [aiMute, setAiMute] = React14.useState(true);
  const [aiRecall, setAiRecall] = React14.useState(false);
  const [aiWarn, setAiWarn] = React14.useState(true);
  const [aiDurLight, setAiDurLight] = React14.useState("10");
  const [aiDurMedium, setAiDurMedium] = React14.useState("1440");
  const [aiDurSevere, setAiDurSevere] = React14.useState("43200");
  const [aiRules, setAiRules] = React14.useState("");
  const [aiWhitelist, setAiWhitelist] = React14.useState("");
  const [aiChannels, setAiChannels] = React14.useState("");
  const [replyLogs, setReplyLogs] = React14.useState([]);
  const [replyEnabled, setReplyEnabled] = React14.useState(false);
  const [replyOnPost, setReplyOnPost] = React14.useState(true);
  const [replyOnMention, setReplyOnMention] = React14.useState(true);
  const [replyOnce, setReplyOnce] = React14.useState(true);
  const [replyPrompt, setReplyPrompt] = React14.useState("");
  const [replyWhitelist, setReplyWhitelist] = React14.useState("");
  const [replyChannels, setReplyChannels] = React14.useState("");
  const [replyGuildMessages, setReplyGuildMessages] = React14.useState(false);
  const [replyForumEvents, setReplyForumEvents] = React14.useState(false);
  const [subNotice, setSubNotice] = React14.useState(null);
  React14.useEffect(() => {
    if (!subNotice) return;
    const id = window.setTimeout(() => setSubNotice(null), 5e3);
    return () => window.clearTimeout(id);
  }, [subNotice]);
  const notify = React14.useCallback((text, tone) => {
    onNotify(text, tone);
    setSubNotice({ text, tone });
  }, [onNotify]);
  const notifyError = React14.useCallback((text) => notify(text, "error"), [notify]);
  const notifySuccess = React14.useCallback((text) => notify(text, "success"), [notify]);
  const call = React14.useCallback(async (endpoint, payload = {}, successText = "") => {
    const res = await rpcCall(endpoint, { appId, ...payload });
    if (!res.ok) throw new Error(friendlyError2(errText(res.error)));
    const data = val(res);
    if (successText) onNotify(successText, "success");
    return data;
  }, [appId, rpcCall, onNotify]);
  const run = React14.useCallback(async (key, fn) => {
    setBusy(key);
    try {
      await fn();
    } catch (e) {
      notifyError(friendlyError2(e instanceof Error ? e.message : String(e)));
    } finally {
      setBusy("");
    }
  }, [notifyError]);
  const btn = (key, label, onClick, primary = false, disabled = false) => h("button", {
    className: `qbot-btn${primary ? " qbot-btnPrimary" : ""}`,
    type: "button",
    disabled: busy === key || disabled,
    onClick
  }, busy === key ? t("common.loading") : label);
  const loadGuilds = React14.useCallback(async () => {
    await run("guilds", async () => {
      setGuilds(guildFrom(await call("guild.list")));
    });
  }, [call, run]);
  React14.useEffect(() => {
    void loadGuilds();
  }, [loadGuilds]);
  const pickGuild = (g) => {
    if (guild?.id === g.id) return;
    setGuild(g);
    setInfo(null);
    setChannels([]);
    setChannelId("");
    setMessageChannel("");
    setMembers([]);
    setMemberAfter("");
    setMemberDetail(null);
    setRoles([]);
    setChEditId("");
    setRoleEditId("");
    setMsgSettingText("");
    setRecallChannel("");
    setRecallMessageId("");
    setPinMessages([]);
    setPinMessagesLoaded(false);
    setPinMsgId("");
    setAiLogs([]);
    setReplyLogs([]);
  };
  React14.useEffect(() => {
    if (!guild?.id) return;
    const id = guild.id;
    if (active === "info") {
      void run("info", async () => {
        setInfo(await call("guild.info", { guildId: id }) ?? {});
      });
    } else if (active === "channels") {
      void run("channels", async () => {
        const list = channelsFrom(await call("guild.channels", { guildId: id }));
        setChannels(list);
        setChannelId((prev) => prev && list.some((c) => c.id === prev) ? prev : list[0]?.id ?? "");
      });
    } else if (active === "members") {
      void run("members", async () => {
        const data = await call("guild.members", { guildId: id, after: "0", limit: 100 }) ?? {};
        setMembers(Array.isArray(data.members) ? data.members : []);
        setMemberAfter(str(data.next));
      });
    } else if (active === "roles") {
      void run("roles", async () => {
        setRoles(rolesFrom(await call("guild.roles", { guildId: id })));
      });
    } else if (active === "speak") {
      void run("speak", async () => {
        const setting = await call("guild.setting.get", { guildId: id }) ?? {};
        setMsgSettingText(JSON.stringify(setting, null, 2));
        const kc = await call("guild.keyword.config.get", { guildId: id }) ?? {};
        const kcfg = kc.config ?? {};
        setKwEnabled(kcfg.enabled === true);
        setKwWords(Array.isArray(kcfg.words) ? kcfg.words.join("\n") : "");
        setKwMuteMinutes(String(kcfg.muteMinutes ?? 60));
        setKwDeleteContent(kcfg.deleteContent !== false);
        setKwDeleteThreadOnReply(kcfg.deleteThreadOnReply === true);
        setKwWhitelist(Array.isArray(kcfg.whitelist) ? kcfg.whitelist.join("\n") : "");
        setKwChannels(Array.isArray(kcfg.channelIds) ? kcfg.channelIds.join("\n") : "");
        const kl = await call("guild.keyword.logs", { guildId: id, limit: 30 }) ?? {};
        setKwLogs(Array.isArray(kl.logs) ? kl.logs : []);
      });
    } else if (active === "ai") {
      void run("ai", async () => {
        const mc = await call("guild.mod.config.get", { guildId: id }) ?? {};
        const cfg = mc.config ?? {};
        setAiEnabled(cfg.enabled === true);
        setAiMute(cfg.actions?.mute !== false);
        setAiRecall(cfg.actions?.recall === true);
        setAiWarn(cfg.actions?.warn !== false);
        setAiDurLight(String(cfg.durations?.light ?? 10));
        setAiDurMedium(String(cfg.durations?.medium ?? 1440));
        setAiDurSevere(String(cfg.durations?.severe ?? 43200));
        setAiRules(Array.isArray(cfg.rules) ? cfg.rules.join("\n") : "");
        setAiWhitelist(Array.isArray(cfg.whitelist) ? cfg.whitelist.join("\n") : "");
        setAiChannels(Array.isArray(cfg.channelIds) ? cfg.channelIds.join("\n") : "");
        const logs = await call("guild.mod.logs", { guildId: id, limit: 30 }) ?? {};
        setAiLogs(Array.isArray(logs.logs) ? logs.logs : []);
        const rc = await call("guild.reply.config.get", { guildId: id }) ?? {};
        const rcfg = rc.config ?? {};
        setReplyEnabled(rcfg.enabled === true);
        setReplyOnPost(rcfg.onPost !== false);
        setReplyOnMention(rcfg.onMention !== false);
        setReplyOnce(rcfg.once !== false);
        setReplyPrompt(typeof rcfg.prompt === "string" ? rcfg.prompt : "");
        setReplyWhitelist(Array.isArray(rcfg.whitelist) ? rcfg.whitelist.join("\n") : "");
        setReplyChannels(Array.isArray(rcfg.channelIds) ? rcfg.channelIds.join("\n") : "");
        const rlogs = await call("guild.reply.logs", { guildId: id, limit: 30 }) ?? {};
        setReplyLogs(Array.isArray(rlogs.logs) ? rlogs.logs : []);
        const bc = await call("config.get") ?? {};
        const botCfg = bc.config ?? {};
        setReplyGuildMessages(botCfg.guildMessageEvents === true);
        setReplyForumEvents(botCfg.forumEvents === true);
      });
    }
  }, [active, guild?.id]);
  React14.useEffect(() => {
    if (!focus) return;
    setActive(focus.tab);
    if (focus.speakTab) setSpeakTab(focus.speakTab);
    if (focus.kwTab) setKwTab(focus.kwTab);
    if (focus.contentTab) setContentTab(focus.contentTab);
    if (focus.aiTab) setAiTab(focus.aiTab);
  }, [focus?.tab, focus?.speakTab, focus?.kwTab, focus?.contentTab, focus?.aiTab]);
  const needGuild = h("div", { className: "qbot-gvEmpty", role: "status" }, t("gv.needGuild"));
  const setupHint = h(
    "div",
    { className: "qbot-gvSetup", role: "note" },
    h(
      "div",
      { className: "qbot-gvSetupHead" },
      h("span", { className: "qbot-gvSetupIcon", "aria-hidden": "true" }, "ⓘ"),
      h("strong", null, t("gv.setupTitle"))
    ),
    h(
      "ol",
      { className: "qbot-gvSetupSteps" },
      h("li", null, t("gv.setupStep1")),
      h("li", null, t("gv.setupStep2"))
    ),
    h(
      "div",
      { className: "qbot-gvSetupFoot" },
      h("span", null, t("gv.setupFoot")),
      h("a", {
        className: "qbot-gvSetupLink",
        href: "https://bot.q.qq.com/",
        target: "_blank",
        rel: "noreferrer noopener"
      }, t("gv.setupLink"))
    )
  );
  const guildsPane = () => h(
    "div",
    { className: "qbot-gvPane" },
    paneHead(t("gv.tab.guilds"), t("gv.guildsDesc")),
    setupHint,
    h(
      "div",
      { className: "qbot-gvPaneActions" },
      h("span", { className: "qbot-gvCount" }, fmt("gv.guildsTotal", String(guilds.length))),
      btn("guilds", t("common.refresh"), () => void loadGuilds())
    ),
    guilds.length ? h("div", { className: "qbot-gvGuildGrid" }, guilds.map((g) => h(
      "button",
      {
        key: g.id,
        type: "button",
        className: `qbot-gvGuildCard${guild?.id === g.id ? " is-on" : ""}`,
        title: g.description || g.name,
        onClick: () => pickGuild(g)
      },
      h("span", { className: "qbot-gvGuildAvatar" }, (g.name || "?").slice(0, 1)),
      h(
        "span",
        { className: "qbot-gvGuildMain" },
        h("strong", null, g.name || t("gv.infoEmpty")),
        h("small", null, fmt("gv.guildMembers", String(g.member_count)))
      ),
      guild?.id === g.id ? h("span", { className: "qbot-gvBadge" }, t("gv.selected")) : null
    ))) : h("div", { className: "qbot-gvEmpty" }, t("gv.guildsEmpty"))
  );
  const infoPane = () => h(
    "div",
    { className: "qbot-gvPane" },
    paneHead(t("gv.tab.info"), t("gv.infoDesc")),
    !guild ? needGuild : info ? h(
      "div",
      { className: "qbot-gvInfoGrid" },
      infoCell2(t("gv.infoName"), str(info.name) || guild.name),
      infoCell2(t("gv.infoId"), guild.id),
      infoCell2(t("gv.infoOwner"), str(info.owner_id) || str(info.owner)),
      infoCell2(t("gv.infoMember"), num(info.member_count) || ""),
      infoCell2(t("gv.infoMax"), num(info.max_members) || ""),
      infoCell2(t("gv.infoJoined"), str(info.joined_at) ? formatTime(info.joined_at) : ""),
      h(
        "div",
        { className: "qbot-gvInfoCell is-wide" },
        h("span", { className: "qbot-gvInfoLabel" }, t("gv.infoIntro")),
        h("span", { className: "qbot-gvInfoValue" }, str(info.description) || "—")
      )
    ) : h("div", { className: "qbot-gvEmpty" }, t("gv.infoEmpty"))
  );
  const saveChannel = () => void run("chSave", async () => {
    if (!guild) return;
    const name2 = chName.trim();
    if (!name2) {
      notifyError(t("gv.chName"));
      return;
    }
    if (chEditId) {
      await call("guild.channel.patch", {
        channelId: chEditId,
        body: {
          name: name2,
          position: intOf(chPosition, 1),
          parent_id: chParent.trim() || "0",
          private_type: intOf(chPrivate),
          speak_permission: intOf(chSpeak, 1)
        }
      }, t("gv.chUpdated"));
    } else {
      await call("guild.channel.create", {
        guildId: guild.id,
        body: {
          name: name2,
          type: intOf(chType),
          sub_type: intOf(chSubType, 1),
          position: intOf(chPosition, 1),
          parent_id: chParent.trim() || "0",
          private_type: intOf(chPrivate),
          speak_permission: intOf(chSpeak, 1)
        }
      }, t("gv.chCreated"));
    }
    setChDialog(false);
    setChEditId("");
    setChName("");
    const list = channelsFrom(await call("guild.channels", { guildId: guild.id }));
    setChannels(list);
  });
  const openChannelDialog = (c) => {
    if (c) {
      setChEditId(c.id);
      setChName(c.name ?? "");
      setChType(String(c.type ?? 0));
      setChSubType(String(c.sub_type ?? 1));
      setChPosition(String(c.position ?? 1));
      setChParent(c.parent_id ?? "0");
      setChPrivate(String(c.private_type ?? 0));
      setChSpeak(String(c.speak_permission ?? 1));
    } else {
      setChEditId("");
      setChName("");
      setChType("0");
      setChSubType("1");
      setChPosition("1");
      setChParent("0");
      setChPrivate("0");
      setChSpeak("1");
    }
    setChDialog(true);
  };
  const channelForm = () => h(
    "div",
    { className: "qbot-gvForm" },
    h(
      "div",
      { className: "qbot-gvFormHead" },
      h("strong", null, chEditId ? t("gv.chEdit") : t("gv.chCreate"))
    ),
    field(t("gv.chName"), h("input", {
      className: "qbot-input",
      value: chName,
      placeholder: "公告区",
      onChange: (e) => setChName(e.target.value)
    })),
    field(t("gv.chType"), h("select", {
      className: "qbot-settingSelect",
      value: chType,
      disabled: !!chEditId,
      onChange: (e) => setChType(e.target.value)
    }, CHANNEL_TYPES.map((v) => h("option", { key: v, value: String(v) }, t(`gv.chType.${v}`))))),
    field(t("gv.chSubType"), h("input", {
      className: "qbot-input",
      type: "number",
      value: chSubType,
      disabled: !!chEditId,
      onChange: (e) => setChSubType(e.target.value)
    })),
    field(t("gv.chPosition"), h("input", {
      className: "qbot-input",
      type: "number",
      value: chPosition,
      onChange: (e) => setChPosition(e.target.value)
    })),
    field(t("gv.chParent"), h("input", {
      className: "qbot-input",
      value: chParent,
      placeholder: "0",
      onChange: (e) => setChParent(e.target.value)
    }), t("gv.chParentHint")),
    field(t("gv.chPrivate"), h("select", {
      className: "qbot-settingSelect",
      value: chPrivate,
      onChange: (e) => setChPrivate(e.target.value)
    }, ["0", "1", "2"].map((v) => h("option", { key: v, value: v }, v)))),
    field(t("gv.chSpeak"), h("select", {
      className: "qbot-settingSelect",
      value: chSpeak,
      onChange: (e) => setChSpeak(e.target.value)
    }, ["0", "1", "2"].map((v) => h("option", { key: v, value: v }, v)))),
    h(
      "div",
      { className: "qbot-gvFormActions" },
      btn("chSave", t("common.save"), saveChannel, true),
      h("button", { className: "qbot-btn", type: "button", onClick: () => {
        setChDialog(false);
        setChEditId("");
        setChName("");
      } }, t("common.cancel"))
    )
  );
  const channelsPane = () => h(
    "div",
    { className: "qbot-gvPane" },
    paneHead(t("gv.tab.channels"), t("gv.chDesc")),
    !guild ? needGuild : h(
      React14.Fragment,
      null,
      h(
        "div",
        { className: "qbot-gvList" },
        h(
          "div",
          { className: "qbot-gvListHead" },
          h("strong", null, t("gv.chList")),
          h(
            "div",
            { className: "qbot-gvRowOps" },
            h("button", { className: "qbot-btn qbot-btnPrimary", type: "button", onClick: () => openChannelDialog() }, t("gv.chCreate")),
            btn("channels", t("common.refresh"), () => void run("channels", async () => {
              const list = channelsFrom(await call("guild.channels", { guildId: guild.id }));
              setChannels(list);
            }))
          )
        ),
        channels.length ? channels.map((c) => h(
          "div",
          { key: c.id, className: "qbot-gvRow" },
          h(
            "div",
            { className: "qbot-gvRowMain" },
            h("strong", null, channelName(c)),
            h("small", null, `${channelTypeLabel(c)} · ${c.id}`)
          ),
          h(
            "div",
            { className: "qbot-gvRowOps" },
            h("button", {
              className: "qbot-btn",
              type: "button",
              onClick: () => openChannelDialog(c)
            }, t("common.edit")),
            h("button", {
              className: "qbot-btn qbot-btnDanger",
              type: "button",
              disabled: busy === `chDel:${c.id}`,
              onClick: () => void run(`chDel:${c.id}`, async () => {
                if (!await confirmDlg({ message: fmt("gv.delConfirm", channelName(c)) })) return;
                await call("guild.channel.delete", { channelId: c.id }, t("gv.chDeleted"));
                setChannels((prev) => prev.filter((x) => x.id !== c.id));
                if (channelId === c.id) setChannelId("");
                if (messageChannel === c.id) setMessageChannel("");
              })
            }, t("common.delete"))
          )
        )) : h("div", { className: "qbot-gvEmpty" }, t("gv.infoEmpty"))
      )
    )
  );
  const membersPane = () => {
    const q = memberQuery.trim().toLowerCase();
    const shown = q ? members.filter((m) => {
      const user = m.user && typeof m.user === "object" ? m.user : {};
      return str(user.id).toLowerCase().includes(q) || str(user.username).toLowerCase().includes(q) || str(m.nick).toLowerCase().includes(q);
    }) : members;
    return h(
      "div",
      { className: "qbot-gvPane" },
      paneHead(t("gv.tab.members"), t("gv.memDesc")),
      !guild ? needGuild : h(
        React14.Fragment,
        null,
        memberDetail ? h(
          "div",
          { className: "qbot-gvDetail" },
          h(
            "div",
            { className: "qbot-gvDetailHead" },
            h("strong", null, str(memberDetail.user?.username) || str(memberDetail.nick) || t("gv.memDetail")),
            h("button", { className: "qbot-modalClose", type: "button", "aria-label": t("common.close"), onClick: () => setMemberDetail(null) }, "×")
          ),
          h(
            "div",
            { className: "qbot-gvInfoGrid" },
            infoCell2(t("gv.infoId"), str(memberDetail.user?.id)),
            infoCell2(t("gv.memNick"), str(memberDetail.nick)),
            infoCell2(t("gv.memRoles"), Array.isArray(memberDetail.roles) ? memberDetail.roles.join(" / ") : ""),
            infoCell2(t("gv.memJoined"), str(memberDetail.joined_at) ? formatTime(memberDetail.joined_at) : ""),
            infoCell2(t("gv.memBot"), memberDetail.user && memberDetail.user.bot === true ? t("gv.memBot") : "")
          )
        ) : null,
        h(
          "div",
          { className: "qbot-gvPaneActions" },
          h("input", {
            className: "qbot-input qbot-gvSearch",
            type: "search",
            value: memberQuery,
            placeholder: t("gv.memSearch"),
            "aria-label": t("gv.memSearch"),
            onChange: (e) => setMemberQuery(e.target.value)
          }),
          h("span", { className: "qbot-gvCount" }, fmt("gv.memTotal", String(shown.length)))
        ),
        h(
          "div",
          { className: "qbot-gvList" },
          shown.length ? shown.map((m, i) => {
            const user = m.user && typeof m.user === "object" ? m.user : {};
            const uid = str(user.id);
            return h(
              "button",
              {
                key: `${uid}:${i}`,
                type: "button",
                className: "qbot-gvRow is-button",
                onClick: () => void run(`mem:${uid}`, async () => {
                  setMemberDetail(await call("guild.member", { guildId: guild.id, userId: uid }) ?? m);
                })
              },
              h(
                "div",
                { className: "qbot-gvRowMain" },
                h("strong", null, str(user.username) || str(m.nick) || uid),
                h("small", null, `${uid}${Array.isArray(m.roles) && m.roles.length ? ` · ${m.roles.join("/")}` : ""}`)
              ),
              h("span", { className: "qbot-gvRowMore" }, t("gv.memDetail"))
            );
          }) : h("div", { className: "qbot-gvEmpty" }, t("gv.memEmpty"))
        ),
        memberAfter ? h(
          "div",
          { className: "qbot-gvPaneActions" },
          btn("more", t("gv.memMore"), () => void run("more", async () => {
            const data = await call("guild.members", { guildId: guild.id, after: memberAfter, limit: 100 }) ?? {};
            const next = Array.isArray(data.members) ? data.members : [];
            setMembers((prev) => {
              const seen = new Set(prev.map((m) => str(m.user?.id)));
              return [...prev, ...next.filter((m) => !seen.has(str(m.user?.id)))];
            });
            setMemberAfter(str(data.next));
          }))
        ) : null,
        // 更多成员能力：在线数（按子频道）/ 身份组成员 / 删除成员
        h(
          "div",
          { className: "qbot-gvForm" },
          h("div", { className: "qbot-gvFormHead" }, h("strong", null, t("gv.memMoreTitle"))),
          h(
            "div",
            { className: "qbot-gvFormRow" },
            field(t("gv.memOnlineChannel"), h(
              "select",
              {
                className: "qbot-settingSelect",
                value: channelId,
                onChange: (e) => setChannelId(e.target.value)
              },
              h("option", { value: "" }, "—"),
              channels.map((c) => h("option", { key: c.id, value: c.id }, channelName(c)))
            )),
            field(t("gv.memRoleId"), h("input", {
              className: "qbot-input qbot-mono",
              value: assignRole,
              placeholder: t("gv.memRoleIdPlaceholder"),
              "aria-label": t("gv.memRoleId"),
              onChange: (e) => setAssignRole(e.target.value)
            }))
          ),
          h(
            "div",
            { className: "qbot-gvFormActions" },
            btn("memOnline", t("gv.memOnline"), () => void run("memOnline", async () => {
              if (!channelId) {
                notifyError(t("gv.needChannel"));
                return;
              }
              setContentResult(await call("guild.channel.online", { channelId }));
            })),
            btn("memRoleList", t("gv.memRoleList"), () => void run("memRoleList", async () => {
              if (!assignRole.trim()) {
                notifyError(t("gv.memRoleId"));
                return;
              }
              setContentResult(await call("guild.role.members", { guildId: guild.id, roleId: assignRole.trim() }));
            })),
            btn("memKick", t("gv.memKick"), () => void run("memKick", async () => {
              if (!assignUser.trim()) {
                notifyError(t("gv.roleUserId"));
                return;
              }
              if (!await confirmDlg({ message: fmt("gv.memKickConfirm", assignUser.trim()) })) return;
              setContentResult(await call("guild.member.delete", { guildId: guild.id, userId: assignUser.trim() }, t("gv.memKicked")));
              setMembers((prev) => prev.filter((m) => str(m.user?.id) !== assignUser.trim()));
            }))
          ),
          h(
            "div",
            { className: "qbot-gvResult" },
            contentResult === null ? null : h("pre", null, JSON.stringify(contentResult, null, 2))
          )
        )
      )
    );
  };
  const onRoleColorPick = (hex) => {
    setRoleColorHex(hex);
    setRoleColor(String(hexToArgb(hex)));
  };
  const onRoleColorNumber = (v) => {
    setRoleColor(v);
    setRoleColorHex(argbToHex(v));
  };
  const saveRole = () => void run("roleSave", async () => {
    if (!guild) return;
    const name2 = roleName.trim();
    if (!name2) {
      notifyError(t("gv.roleName"));
      return;
    }
    const color = intOf(roleColor, 4294967295) ?? 4294967295;
    const body2 = { name: name2, color, hoist: roleHoist ? 1 : 0 };
    if (roleEditId) {
      await call("guild.role.patch", { guildId: guild.id, roleId: roleEditId, body: body2 }, t("gv.roleUpdated"));
    } else {
      await call("guild.role.create", { guildId: guild.id, body: body2 }, t("gv.roleCreated"));
    }
    setRoleDialog(false);
    setRoleEditId("");
    setRoleName("");
    setRoles(rolesFrom(await call("guild.roles", { guildId: guild.id })));
  });
  const openRoleDialog = (r) => {
    if (r) {
      setRoleEditId(str(r.id));
      setRoleName(r.name ?? "");
      setRoleColor(String(r.color ?? 4294967295));
      setRoleColorHex(argbToHex(r.color));
      setRoleHoist(r.hoist === 1);
    } else {
      setRoleEditId("");
      setRoleName("");
      setRoleColor("4294967295");
      setRoleColorHex("#ffffff");
      setRoleHoist(false);
    }
    setRoleDialog(true);
  };
  const roleForm = () => h(
    "div",
    { className: "qbot-gvForm" },
    h(
      "div",
      { className: "qbot-gvFormHead" },
      h("strong", null, roleEditId ? t("gv.roleEdit") : t("gv.roleCreate"))
    ),
    field(t("gv.roleName"), h("input", {
      className: "qbot-input",
      value: roleName,
      placeholder: t("gv.roleNamePlaceholder"),
      onChange: (e) => setRoleName(e.target.value)
    })),
    field(t("gv.roleColor"), h(
      "div",
      { className: "qbot-gvColorRow" },
      h("input", {
        className: "qbot-gvColorPick",
        type: "color",
        value: roleColorHex,
        "aria-label": t("gv.roleColor"),
        onChange: (e) => onRoleColorPick(e.target.value)
      }),
      h("input", {
        className: "qbot-input qbot-gvColorNum",
        type: "number",
        value: roleColor,
        "aria-label": t("gv.roleColorArgb"),
        onChange: (e) => onRoleColorNumber(e.target.value)
      })
    ), t("gv.roleColorHint")),
    h(
      "label",
      { className: "qbot-gvCheck" },
      h("input", { type: "checkbox", checked: roleHoist, onChange: (e) => setRoleHoist(e.target.checked) }),
      h("span", null, t("gv.roleHoist"))
    ),
    h(
      "div",
      { className: "qbot-gvFormActions" },
      btn("roleSave", t("common.save"), saveRole, true),
      h("button", { className: "qbot-btn", type: "button", onClick: () => {
        setRoleDialog(false);
        setRoleEditId("");
        setRoleName("");
      } }, t("common.cancel"))
    )
  );
  const rolesPane = () => h(
    "div",
    { className: "qbot-gvPane" },
    paneHead(t("gv.tab.roles"), t("gv.roleDesc")),
    !guild ? needGuild : h(
      React14.Fragment,
      null,
      h(
        "div",
        { className: "qbot-gvList" },
        h(
          "div",
          { className: "qbot-gvListHead" },
          h("strong", null, t("gv.roleList")),
          h(
            "div",
            { className: "qbot-gvRowOps" },
            h("button", { className: "qbot-btn", type: "button", onClick: () => setAssignDialog(true) }, t("gv.roleAssign")),
            h("button", { className: "qbot-btn qbot-btnPrimary", type: "button", onClick: () => openRoleDialog() }, t("gv.roleCreate")),
            btn("roles", t("common.refresh"), () => void run("roles", async () => {
              setRoles(rolesFrom(await call("guild.roles", { guildId: guild.id })));
            }))
          )
        ),
        roles.length ? roles.map((r) => {
          const rid = str(r.id);
          const isDefault = DEFAULT_ROLE_IDS.has(rid);
          return h(
            "div",
            { key: rid, className: "qbot-gvRow" },
            h(
              "div",
              { className: "qbot-gvRowMain" },
              h("strong", null, r.name || rid),
              h("small", null, `${rid} · ${fmt("gv.roleCount", String(r.number))}${isDefault ? ` · ${t("gv.roleDefault")}` : ""}`)
            ),
            isDefault ? null : h(
              "div",
              { className: "qbot-gvRowOps" },
              h("button", {
                className: "qbot-btn",
                type: "button",
                onClick: () => openRoleDialog(r)
              }, t("common.edit")),
              h("button", {
                className: "qbot-btn qbot-btnDanger",
                type: "button",
                disabled: busy === `roleDel:${rid}`,
                onClick: () => void run(`roleDel:${rid}`, async () => {
                  if (!await confirmDlg({ message: fmt("gv.delConfirm", r.name || rid) })) return;
                  await call("guild.role.delete", { guildId: guild.id, roleId: rid }, t("gv.roleDeleted"));
                  setRoles((prev) => prev.filter((x) => str(x.id) !== rid));
                })
              }, t("common.delete"))
            )
          );
        }) : h("div", { className: "qbot-gvEmpty" }, t("gv.infoEmpty"))
      )
    )
  );
  const assignRoleMember = async (add) => {
    if (!guild) return;
    await run(add ? "roleAdd" : "roleRemove", async () => {
      if (!assignUser.trim() || !assignRole.trim()) {
        notifyError(`${t("gv.roleUserId")} / ${t("gv.roleRoleId")}`);
        return;
      }
      await call("guild.role.member", {
        guildId: guild.id,
        userId: assignUser.trim(),
        roleId: assignRole.trim(),
        add,
        channelId: assignChannel.trim()
      }, add ? t("gv.roleAssigned") : t("gv.roleUnassigned"));
      setAssignDialog(false);
    });
  };
  const assignRoleForm = () => h(
    "div",
    { className: "qbot-gvForm" },
    h("div", { className: "qbot-gvFormHead" }, h("strong", null, t("gv.roleAssign"))),
    field(t("gv.roleUserId"), idInput({
      value: assignUser,
      onChange: setAssignUser,
      placeholder: t("gv.userIdPlaceholder"),
      label: t("gv.roleUserId"),
      listId: "gv-assign-user-list",
      candidates: members.map((m) => {
        const u = m.user && typeof m.user === "object" ? m.user : {};
        return { value: str(u.id), label: str(u.username) || str(m.nick) || str(u.id) };
      }).filter((c) => !!c.value)
    }), t("gv.idPasteHint")),
    field(t("gv.roleRoleId"), h("input", {
      className: "qbot-input",
      value: assignRole,
      placeholder: "身份组 ID",
      onChange: (e) => setAssignRole(e.target.value)
    })),
    field(t("gv.roleAssignChannel"), h("input", {
      className: "qbot-input",
      value: assignChannel,
      placeholder: "仅身份组 5 需要",
      onChange: (e) => setAssignChannel(e.target.value)
    })),
    h(
      "div",
      { className: "qbot-gvFormActions" },
      btn("roleAdd", t("gv.roleAdd"), () => void assignRoleMember(true), true),
      btn("roleRemove", t("gv.roleRemove"), () => void assignRoleMember(false))
    )
  );
  const messagePane = () => h(
    "div",
    { className: "qbot-gvPane" },
    paneHead(t("gv.tab.message"), t("gv.msgDesc")),
    !guild ? needGuild : h(
      React14.Fragment,
      null,
      h(
        "div",
        { className: "qbot-gvForm" },
        field(t("gv.msgChannel"), h(
          "select",
          {
            className: "qbot-settingSelect",
            value: messageChannel || channelId,
            onChange: (e) => {
              setMessageChannel(e.target.value);
              setMessageResult(null);
            }
          },
          h("option", { value: "" }, "—"),
          channels.map((c) => h("option", { key: c.id, value: c.id }, channelName(c)))
        )),
        field(t("gv.msgContent"), h("textarea", {
          className: "qbot-ptTextarea",
          rows: 5,
          value: messageText,
          placeholder: t("gv.msgPlaceholder"),
          "aria-label": t("gv.msgContent"),
          onChange: (e) => setMessageText(e.target.value)
        })),
        h(
          "div",
          { className: "qbot-gvFormActions" },
          btn("msgSend", t("gv.msgSend"), () => void run("msgSend", async () => {
            const cid = messageChannel || channelId;
            if (!cid) {
              notifyError(t("gv.needChannel"));
              return;
            }
            if (!messageText.trim()) {
              notifyError(t("gv.msgContent"));
              return;
            }
            const res = await call("guild.message.send", { channelId: cid, content: messageText }, t("gv.msgSent"));
            setMessageResult(res ?? {});
            setMessageText("");
          }), true)
        )
      ),
      messageResult !== null ? (() => {
        const msgId = str(messageResult?.id);
        return h(
          "div",
          { className: "qbot-gvForm qbot-gvReceipt" },
          h("div", { className: "qbot-gvFormHead" }, h("strong", null, t("gv.msgReceipt"))),
          msgId ? h(
            "div",
            { className: "qbot-gvReceiptOk" },
            h("code", null, `${t("gv.msgId")}: ${msgId}`),
            h("span", null, t("gv.msgHasId"))
          ) : h("div", { className: "qbot-gvReceiptWarn" }, t("gv.msgNoId")),
          h(
            "details",
            { className: "qbot-gvRawDetails" },
            h("summary", null, t("gv.msgRaw")),
            h("pre", null, JSON.stringify(messageResult, null, 2))
          )
        );
      })() : null,
      h(
        "div",
        { className: "qbot-gvForm qbot-gvTip" },
        h("div", { className: "qbot-gvFormHead" }, h("strong", null, t("gv.msgTipTitle"))),
        h("p", null, t("gv.msgTip"))
      )
    )
  );
  const doMute = async (userId, minutes) => {
    if (!guild) return;
    await run("mute", async () => {
      if (!userId.trim()) {
        notifyError(t("gv.muteNeedUser"));
        return;
      }
      await call(
        userId === "*" ? "guild.mute.all" : "guild.mute.member",
        userId === "*" ? { guildId: guild.id, minutes } : { guildId: guild.id, userId: userId.trim(), minutes },
        minutes === 0 ? t("gv.muteUnmuted") : t("gv.muteDone")
      );
    });
  };
  const saveMsgSetting = async () => {
    if (!guild) return;
    await run("settingSave", async () => {
      let body2;
      try {
        body2 = JSON.parse(msgSettingText);
      } catch {
        notifyError(t("gv.settingInvalidJson"));
        return;
      }
      await call("guild.setting.put", { guildId: guild.id, body: body2 }, t("gv.settingSaved"));
    });
  };
  const saveKeywordConfig = async () => {
    if (!guild) return;
    if (kwEnabled && !splitLines(kwWords).length) {
      notifyError(t("gv.kwNeedWords"));
      return;
    }
    await run("kwSave", async () => {
      const config = {
        enabled: kwEnabled,
        words: splitLines(kwWords),
        muteMinutes: intOf(kwMuteMinutes, 60),
        deleteContent: kwDeleteContent,
        deleteThreadOnReply: kwDeleteThreadOnReply,
        whitelist: splitLines(kwWhitelist),
        channelIds: splitLines(kwChannels)
      };
      await call("guild.keyword.config.save", { guildId: guild.id, config }, t("gv.kwSaved"));
    });
  };
  const reloadKeywordLogs = async () => {
    if (!guild) return;
    await run("kwLogs", async () => {
      const kl = await call("guild.keyword.logs", { guildId: guild.id, limit: 30 }) ?? {};
      setKwLogs(Array.isArray(kl.logs) ? kl.logs : []);
    });
  };
  const keywordPane = () => h(
    "div",
    { className: "qbot-gvStack" },
    h(
      "div",
      { className: "qbot-gvSubTabs" },
      h("button", {
        type: "button",
        role: "tab",
        "aria-selected": kwTab === "config",
        className: `qbot-gvSubTab${kwTab === "config" ? " is-on" : ""}`,
        onClick: () => setKwTab("config")
      }, t("gv.kwSubConfig")),
      h("button", {
        type: "button",
        role: "tab",
        "aria-selected": kwTab === "logs",
        className: `qbot-gvSubTab${kwTab === "logs" ? " is-on" : ""}`,
        onClick: () => {
          setKwTab("logs");
          void reloadKeywordLogs();
        }
      }, t("gv.kwSubLogs"))
    ),
    kwTab === "config" ? h(
      "div",
      { className: "qbot-gvStack" },
      h(
        "div",
        { className: "qbot-gvForm" },
        h("div", { className: "qbot-gvFormHead" }, h("strong", null, t("gv.kwTitle"))),
        h(
          "label",
          { className: "qbot-gvCheck" },
          h("input", { type: "checkbox", checked: kwEnabled, onChange: (e) => setKwEnabled(e.target.checked) }),
          t("gv.kwEnable")
        ),
        h("small", { className: "qbot-gvFieldHint" }, t("gv.kwEnableHint"))
      ),
      h(
        "div",
        { className: "qbot-gvForm" },
        h("div", { className: "qbot-gvFormHead" }, h("strong", null, t("gv.kwWordsTitle"))),
        h("textarea", {
          className: "qbot-ptTextarea",
          rows: 6,
          value: kwWords,
          placeholder: t("gv.kwWordsPlaceholder"),
          "aria-label": t("gv.kwWordsTitle"),
          onChange: (e) => setKwWords(e.target.value)
        }),
        h("small", { className: "qbot-gvFieldHint" }, t("gv.kwWordsHint"))
      ),
      h(
        "div",
        { className: "qbot-gvForm" },
        h("div", { className: "qbot-gvFormHead" }, h("strong", null, t("gv.kwActionTitle"))),
        field(t("gv.kwMuteMinutes"), h("input", {
          className: "qbot-input qbot-gvInputShort",
          type: "number",
          min: "0",
          max: "43200",
          value: kwMuteMinutes,
          onChange: (e) => setKwMuteMinutes(e.target.value)
        }), t("gv.kwMuteMinutesHint")),
        h(
          "label",
          { className: "qbot-gvCheck" },
          h("input", { type: "checkbox", checked: kwDeleteContent, onChange: (e) => setKwDeleteContent(e.target.checked) }),
          t("gv.kwDeleteContent")
        ),
        h(
          "label",
          { className: "qbot-gvCheck" },
          h("input", { type: "checkbox", checked: kwDeleteThreadOnReply, onChange: (e) => setKwDeleteThreadOnReply(e.target.checked) }),
          t("gv.kwDeleteThreadOnReply")
        ),
        h("small", { className: "qbot-gvFieldHint" }, t("gv.kwActionHint"))
      ),
      h(
        "div",
        { className: "qbot-gvForm" },
        h("div", { className: "qbot-gvFormHead" }, h("strong", null, t("gv.kwScopeTitle"))),
        field(t("gv.kwWhitelist"), h("textarea", {
          className: "qbot-ptTextarea",
          rows: 3,
          value: kwWhitelist,
          placeholder: t("gv.kwWhitelistPlaceholder"),
          "aria-label": t("gv.kwWhitelist"),
          onChange: (e) => setKwWhitelist(e.target.value)
        }), t("gv.kwWhitelistHint")),
        field(t("gv.kwChannels"), h("textarea", {
          className: "qbot-ptTextarea",
          rows: 3,
          value: kwChannels,
          placeholder: t("gv.kwChannelsPlaceholder"),
          "aria-label": t("gv.kwChannels"),
          onChange: (e) => setKwChannels(e.target.value)
        }), t("gv.kwChannelsHint"))
      ),
      h(
        "div",
        { className: "qbot-gvFormActions" },
        btn("kwSave", t("gv.kwSave"), () => void saveKeywordConfig(), true)
      )
    ) : null,
    kwTab === "logs" ? h(
      "div",
      { className: "qbot-gvForm" },
      h(
        "div",
        { className: "qbot-gvFormHead" },
        h("strong", null, t("gv.kwLogsTitle")),
        btn("kwLogs", t("gv.kwLogsRefresh"), () => void reloadKeywordLogs())
      ),
      kwLogs.length ? h("div", { className: "qbot-gvAiLogs" }, kwLogs.map((l, i) => h(
        "div",
        { key: i, className: "qbot-gvAiLog" },
        h(
          "div",
          { className: "qbot-gvAiLogHead" },
          h("span", { className: "qbot-gvAiLevel is-severe" }, str(l.source)),
          h("span", null, `${str(l.senderName || str(l.sender).slice(0, 8))} · ${formatTime(str(l.at))}`)
        ),
        h("div", { className: "qbot-gvAiLogBody" }, str(l.content)),
        h(
          "div",
          { className: "qbot-gvAiLogMeta" },
          `${t("gv.kwMatched")}: ${(Array.isArray(l.matched) ? l.matched : []).join(",") || "—"} · ${t("gv.kwMuteMinutes")} ${num(l.muteMinutes)} [${(Array.isArray(l.actions) ? l.actions : []).join(",") || "—"}]` + (Array.isArray(l.errors) && l.errors.length ? ` · ${l.errors.join("; ")}` : "")
        )
      ))) : h("div", { className: "qbot-gvEmpty" }, t("gv.kwLogsEmpty"))
    ) : null
  );
  const speakPane = () => h(
    "div",
    { className: "qbot-gvPane" },
    paneHead(t("gv.tab.speak"), t("gv.speakDesc")),
    !guild ? needGuild : h(
      "div",
      { className: "qbot-gvStack" },
      h(
        "div",
        { className: "qbot-gvSubTabs", role: "tablist" },
        [
          { key: "all", label: t("gv.st.all") },
          { key: "member", label: t("gv.st.member") },
          { key: "frequency", label: t("gv.st.frequency") },
          { key: "keyword", label: t("gv.st.keyword") }
        ].map((x) => h("button", {
          key: x.key,
          type: "button",
          role: "tab",
          "aria-selected": speakTab === x.key,
          className: `qbot-gvSubTab${speakTab === x.key ? " is-on" : ""}`,
          onClick: () => setSpeakTab(x.key)
        }, x.label))
      ),
      speakTab === "all" ? h(
        "div",
        { className: "qbot-gvForm" },
        h("div", { className: "qbot-gvFormHead" }, h("strong", null, t("gv.muteAllTitle"))),
        field(t("gv.muteMinutes"), h("input", {
          className: "qbot-input qbot-gvInputShort",
          type: "number",
          min: "0",
          max: "43200",
          value: muteMinutes,
          onChange: (e) => setMuteMinutes(e.target.value)
        }), t("gv.muteMinutesHint")),
        h(
          "div",
          { className: "qbot-gvFormActions" },
          btn("muteAll", t("gv.muteAll"), () => void doMute("*", intOf(muteMinutes, 10))),
          btn("unmuteAll", t("gv.unmuteAll"), () => void doMute("*", 0))
        )
      ) : null,
      speakTab === "member" ? h(
        "div",
        { className: "qbot-gvForm" },
        h("div", { className: "qbot-gvFormHead" }, h("strong", null, t("gv.muteOneTitle"))),
        field(t("gv.muteUserId"), idInput({
          value: muteUserId,
          onChange: setMuteUserId,
          placeholder: t("gv.muteUserPlaceholder"),
          label: t("gv.muteUserId"),
          listId: "gv-mute-user-list",
          candidates: members.map((m) => {
            const u = m.user && typeof m.user === "object" ? m.user : {};
            return { value: str(u.id), label: str(u.username) || str(m.nick) || str(u.id) };
          }).filter((c) => !!c.value)
        }), t("gv.idPasteHint")),
        h(
          "div",
          { className: "qbot-gvFormActions" },
          btn("muteOne", t("gv.muteOne"), () => void doMute(muteUserId, intOf(muteMinutes, 10))),
          btn("unmuteOne", t("gv.unmuteOne"), () => void doMute(muteUserId, 0))
        )
      ) : null,
      speakTab === "frequency" ? h(
        "div",
        { className: "qbot-gvForm" },
        h("div", { className: "qbot-gvFormHead" }, h("strong", null, t("gv.settingTitle"))),
        h("small", { className: "qbot-gvFieldHint" }, t("gv.settingHint")),
        h("textarea", {
          className: "qbot-ptTextarea",
          rows: 8,
          value: msgSettingText,
          spellCheck: false,
          "aria-label": t("gv.settingTitle"),
          onChange: (e) => setMsgSettingText(e.target.value)
        }),
        h(
          "div",
          { className: "qbot-gvFormActions" },
          btn("settingSave", t("gv.settingSave"), () => void saveMsgSetting(), true)
        )
      ) : null,
      speakTab === "keyword" ? h(
        "div",
        { className: "qbot-gvForm qbot-gvKwCard" },
        h("div", { className: "qbot-gvFormHead" }, h("strong", null, t("gv.kwSectionTitle"))),
        h("small", { className: "qbot-gvFieldHint" }, t("gv.kwSectionDesc")),
        keywordPane()
      ) : null
    )
  );
  const CONTENT_TABS = [
    { key: "recall", label: t("gv.ct.recall") },
    { key: "announce", label: t("gv.ct.announce") },
    { key: "pin", label: t("gv.ct.pin") },
    { key: "schedule", label: t("gv.ct.schedule") },
    { key: "audio", label: t("gv.ct.audio") },
    { key: "forum", label: t("gv.ct.forum") }
  ];
  const subTabs = h(
    "div",
    { className: "qbot-gvSubTabs", role: "tablist" },
    CONTENT_TABS.map((x) => h("button", {
      key: x.key,
      type: "button",
      role: "tab",
      "aria-selected": contentTab === x.key,
      className: `qbot-gvSubTab${contentTab === x.key ? " is-on" : ""}`,
      onClick: () => {
        setContentTab(x.key);
        setContentResult(null);
      }
    }, x.label))
  );
  const jsonBox = h(
    "div",
    { className: "qbot-gvResult" },
    contentResult === null ? null : h("pre", null, JSON.stringify(contentResult, null, 2))
  );
  const recallForm = () => h(
    "div",
    { className: "qbot-gvForm" },
    field(t("gv.msgChannel"), h(
      "select",
      {
        className: "qbot-settingSelect",
        value: recallChannel || channelId,
        onChange: (e) => setRecallChannel(e.target.value)
      },
      h("option", { value: "" }, "—"),
      channels.map((c) => h("option", { key: c.id, value: c.id }, channelName(c)))
    )),
    field(t("gv.recallMessageId"), idInput({
      value: recallMessageId,
      onChange: setRecallMessageId,
      placeholder: t("gv.recallMessagePlaceholder"),
      label: t("gv.recallMessageId"),
      listId: "gv-recall-msg-list",
      candidates: []
    }), t("gv.recallMessageHint")),
    h(
      "label",
      { className: "qbot-gvCheck" },
      h("input", { type: "checkbox", checked: recallHideTip, onChange: (e) => setRecallHideTip(e.target.checked) }),
      t("gv.recallHideTip")
    ),
    h(
      "div",
      { className: "qbot-gvFormActions" },
      btn("recall", t("gv.recallDo"), () => void run("recall", async () => {
        const cid = recallChannel || channelId;
        if (!cid) {
          notifyError(t("gv.needChannel"));
          return;
        }
        if (!recallMessageId.trim()) {
          notifyError(t("gv.recallMessageId"));
          return;
        }
        await call("guild.message.delete", {
          channelId: cid,
          messageId: recallMessageId.trim(),
          hideTip: recallHideTip
        }, t("gv.recallDone"));
      }), true)
    )
  );
  const announceForm = () => h(
    "div",
    { className: "qbot-gvStack" },
    h(
      "div",
      { className: "qbot-gvForm qbot-gvTip" },
      h("div", { className: "qbot-gvFormHead" }, h("strong", null, t("gv.annHintTitle"))),
      h("p", null, t("gv.annHint"))
    ),
    h(
      "div",
      { className: "qbot-gvForm" },
      field(t("gv.announceChannel"), h(
        "select",
        {
          className: "qbot-settingSelect",
          value: announceChannel || channelId,
          onChange: (e) => setAnnounceChannel(e.target.value)
        },
        h("option", { value: "" }, "—"),
        channels.map((c) => h("option", { key: c.id, value: c.id }, channelName(c)))
      )),
      field(t("gv.recallMessageId"), h("input", {
        className: "qbot-input",
        value: announceMsgId,
        placeholder: t("gv.idPasteHint"),
        "aria-label": t("gv.recallMessageId"),
        onChange: (e) => setAnnounceMsgId(e.target.value)
      })),
      field(t("gv.announceType"), h(
        "select",
        {
          className: "qbot-settingSelect",
          value: announceType,
          onChange: (e) => setAnnounceType(e.target.value)
        },
        h("option", { value: "1" }, t("gv.announceTypeWelcome")),
        h("option", { value: "0" }, t("gv.announceTypeMember"))
      )),
      h(
        "div",
        { className: "qbot-gvFormActions" },
        btn("annCreate", t("gv.annCreate"), () => void run("annCreate", async () => {
          if (!announceMsgId.trim()) {
            notifyError(t("gv.recallMessageId"));
            return;
          }
          setContentResult(await call("guild.announce.create", {
            guildId: guild.id,
            body: { message_id: announceMsgId.trim(), channel_id: announceChannel || channelId, announces_type: intOf(announceType, 1) }
          }, t("gv.annCreated")));
        }), true),
        btn("annDel", t("gv.annDelete"), () => void run("annDel", async () => {
          if (!announceMsgId.trim()) {
            notifyError(t("gv.recallMessageId"));
            return;
          }
          setContentResult(await call("guild.announce.delete", { guildId: guild.id, messageId: announceMsgId.trim() }, t("gv.annDeleted")));
        }))
      )
    ),
    jsonBox
  );
  const pinCandidates = pinMessages.map((m) => ({
    value: m.id,
    label: `${String(m.content || "").replace(/\s+/g, " ").slice(0, 28) || "—"} · ${m.author || "—"} · ${m.id.slice(-8)}`
  }));
  const pinForm = () => h(
    "div",
    { className: "qbot-gvStack" },
    h("div", { className: "qbot-gvForm qbot-gvTip" }, h("p", null, t("gv.pinTip"))),
    h(
      "div",
      { className: "qbot-gvForm" },
      field(t("gv.msgChannel"), h(
        "select",
        {
          className: "qbot-settingSelect",
          value: channelId,
          onChange: (e) => {
            setChannelId(e.target.value);
            setPinMessages([]);
            setPinMessagesLoaded(false);
            setPinMsgId("");
          }
        },
        h("option", { value: "" }, "—"),
        channels.map((c) => h("option", { key: c.id, value: c.id }, channelName(c)))
      )),
      field(t("gv.pinMessageId"), idInput({
        value: pinMsgId,
        onChange: setPinMsgId,
        placeholder: t("gv.pinMsgPlaceholder"),
        label: t("gv.pinMessageId"),
        listId: "gv-pin-msg-list",
        candidates: pinCandidates
      }), t("gv.pinHint")),
      h(
        "div",
        { className: "qbot-gvFormActions" },
        btn("pinLoad", t("gv.pinLoad"), () => void run("pinLoad", async () => {
          if (!channelId) {
            notifyError(t("gv.needChannel"));
            return;
          }
          const list = await call("guild.message.list", { channelId, limit: 50 });
          const rows = (Array.isArray(list) ? list : []).filter((m) => m && typeof m === "object" && m.id);
          setPinMessages(rows);
          setPinMessagesLoaded(true);
        })),
        btn("pinList", t("gv.pinList"), () => void run("pinList", async () => {
          if (!channelId) {
            notifyError(t("gv.needChannel"));
            return;
          }
          setContentResult(await call("guild.pin.list", { channelId }));
        })),
        btn("pinAdd", t("gv.pinAdd"), () => void run("pinAdd", async () => {
          if (!channelId || !pinMsgId.trim()) {
            notifyError(t("gv.pinMessageId"));
            return;
          }
          if (pinMsgId.trim() === channelId) {
            notifyError(t("gv.errBadMsgId"));
            return;
          }
          setContentResult(await call("guild.pin.add", { channelId, messageId: pinMsgId.trim() }, t("gv.pinAdded")));
        }), true),
        btn("pinDel", t("gv.pinDelete"), () => void run("pinDel", async () => {
          if (!channelId || !pinMsgId.trim()) {
            notifyError(t("gv.pinMessageId"));
            return;
          }
          if (pinMsgId.trim() === channelId) {
            notifyError(t("gv.errBadMsgId"));
            return;
          }
          setContentResult(await call("guild.pin.delete", { channelId, messageId: pinMsgId.trim() }, t("gv.pinDeleted")));
        }))
      ),
      // 查询结果内联展示，不弹吸顶提示。
      pinMessagesLoaded ? h(
        "div",
        { className: "qbot-gvFieldHint" },
        pinMessages.length ? fmt("gv.pinLoaded", pinMessages.length) : t("gv.pinLoadEmpty")
      ) : null
    ),
    jsonBox
  );
  const scheduleForm = () => h(
    "div",
    { className: "qbot-gvStack" },
    h(
      "div",
      { className: "qbot-gvForm" },
      field(t("gv.msgChannel"), h(
        "select",
        {
          className: "qbot-settingSelect",
          value: channelId,
          onChange: (e) => setChannelId(e.target.value)
        },
        h("option", { value: "" }, "—"),
        channels.map((c) => h("option", { key: c.id, value: c.id }, channelName(c)))
      )),
      field(t("gv.scheduleId"), h("input", {
        className: "qbot-input qbot-mono",
        value: scheduleId,
        placeholder: t("gv.scheduleIdPlaceholder"),
        "aria-label": t("gv.scheduleId"),
        onChange: (e) => setScheduleId(e.target.value)
      })),
      field(t("gv.scheduleBody"), h("textarea", {
        className: "qbot-ptTextarea qbot-mono",
        rows: 8,
        value: scheduleBody,
        "aria-label": t("gv.scheduleBody"),
        onChange: (e) => setScheduleBody(e.target.value)
      }), t("gv.scheduleHint")),
      h(
        "div",
        { className: "qbot-gvFormActions" },
        btn("schReset", t("gv.schReset"), () => {
          setScheduleBody(defaultScheduleBody());
          notifySuccess(t("gv.schResetDone"));
        }),
        btn("schList", t("gv.schList"), () => void run("schList", async () => {
          if (!channelId) {
            notifyError(t("gv.needChannel"));
            return;
          }
          setContentResult(await call("guild.schedule.list", { channelId }));
        })),
        btn("schGet", t("gv.schGet"), () => void run("schGet", async () => {
          if (!channelId || !scheduleId.trim()) {
            notifyError(t("gv.scheduleId"));
            return;
          }
          setContentResult(await call("guild.schedule.get", { channelId, scheduleId: scheduleId.trim() }));
        })),
        btn("schCreate", t("gv.schCreate"), () => void run("schCreate", async () => {
          if (!channelId) {
            notifyError(t("gv.needChannel"));
            return;
          }
          let body2;
          try {
            body2 = JSON.parse(scheduleBody);
          } catch {
            notifyError(t("gv.invalidJson"));
            return;
          }
          const err = checkScheduleBody(body2);
          if (err) {
            notifyError(t(err));
            return;
          }
          setContentResult(await call("guild.schedule.create", { channelId, body: body2 }, t("gv.schCreated")));
        }), true),
        btn("schPatch", t("gv.schPatch"), () => void run("schPatch", async () => {
          if (!channelId || !scheduleId.trim()) {
            notifyError(t("gv.scheduleId"));
            return;
          }
          let body2;
          try {
            body2 = JSON.parse(scheduleBody);
          } catch {
            notifyError(t("gv.invalidJson"));
            return;
          }
          const err = checkScheduleBody(body2);
          if (err) {
            notifyError(t(err));
            return;
          }
          setContentResult(await call("guild.schedule.patch", { channelId, scheduleId: scheduleId.trim(), body: body2 }, t("gv.schPatched")));
        })),
        btn("schDel", t("gv.schDelete"), () => void run("schDel", async () => {
          if (!channelId || !scheduleId.trim()) {
            notifyError(t("gv.scheduleId"));
            return;
          }
          setContentResult(await call("guild.schedule.delete", { channelId, scheduleId: scheduleId.trim() }, t("gv.schDeleted")));
        }))
      )
    ),
    jsonBox
  );
  const audioForm = () => h(
    "div",
    { className: "qbot-gvStack" },
    h(
      "div",
      { className: "qbot-gvForm" },
      field(t("gv.msgChannel"), h(
        "select",
        {
          className: "qbot-settingSelect",
          value: channelId,
          onChange: (e) => setChannelId(e.target.value)
        },
        h("option", { value: "" }, "—"),
        channels.filter((c) => c.type === 2 || c.type === 10005).map((c) => h("option", { key: c.id, value: c.id }, channelName(c)))
      )),
      field(t("gv.audioBody"), h("textarea", {
        className: "qbot-ptTextarea",
        rows: 6,
        value: audioBody,
        "aria-label": t("gv.audioBody"),
        onChange: (e) => setAudioBody(e.target.value)
      }), t("gv.audioHint")),
      h(
        "div",
        { className: "qbot-gvFormActions" },
        btn("audioDo", t("gv.audioDo"), () => void run("audioDo", async () => {
          if (!channelId) {
            notifyError(t("gv.needChannel"));
            return;
          }
          let body2;
          try {
            body2 = JSON.parse(audioBody);
          } catch {
            notifyError(t("gv.invalidJson"));
            return;
          }
          setContentResult(await call("guild.audio", { channelId, body: body2 }, t("gv.audioDone")));
        }), true)
      )
    ),
    jsonBox
  );
  const forumForm = () => h(
    "div",
    { className: "qbot-gvStack" },
    h("div", { className: "qbot-gvForm qbot-gvTip" }, h("p", null, t("gv.forumTip"))),
    h(
      "div",
      { className: "qbot-gvForm" },
      field(t("gv.msgChannel"), h(
        "select",
        {
          className: "qbot-settingSelect",
          value: channelId,
          onChange: (e) => setChannelId(e.target.value)
        },
        h("option", { value: "" }, "—"),
        channels.filter((c) => c.type === 10007).map((c) => h("option", { key: c.id, value: c.id }, channelName(c)))
      )),
      field(t("gv.forumThreadId"), h("input", {
        className: "qbot-input qbot-mono",
        value: forumThreadId,
        placeholder: t("gv.forumThreadIdPlaceholder"),
        "aria-label": t("gv.forumThreadId"),
        onChange: (e) => setForumThreadId(e.target.value)
      })),
      field(t("gv.forumBody"), h("textarea", {
        className: "qbot-ptTextarea",
        rows: 6,
        value: forumBody,
        "aria-label": t("gv.forumBody"),
        onChange: (e) => setForumBody(e.target.value)
      })),
      h(
        "div",
        { className: "qbot-gvFormActions" },
        btn("forumList", t("gv.forumList"), () => void run("forumList", async () => {
          if (!channelId) {
            notifyError(t("gv.needChannel"));
            return;
          }
          setContentResult(await call("guild.forum.threads", { channelId }));
        })),
        btn("forumGet", t("gv.forumGet"), () => void run("forumGet", async () => {
          if (!channelId || !forumThreadId.trim()) {
            notifyError(t("gv.forumThreadId"));
            return;
          }
          setContentResult(await call("guild.forum.thread.get", { channelId, threadId: forumThreadId.trim() }));
        })),
        btn("forumCreate", t("gv.forumCreate"), () => void run("forumCreate", async () => {
          if (!channelId) {
            notifyError(t("gv.needChannel"));
            return;
          }
          let body2;
          try {
            body2 = JSON.parse(forumBody);
          } catch {
            notifyError(t("gv.invalidJson"));
            return;
          }
          setContentResult(await call("guild.forum.thread.create", { channelId, body: body2 }, t("gv.forumCreated")));
        }), true),
        btn("forumDel", t("gv.forumDelete"), () => void run("forumDel", async () => {
          if (!channelId || !forumThreadId.trim()) {
            notifyError(t("gv.forumThreadId"));
            return;
          }
          setContentResult(await call("guild.forum.thread.delete", { channelId, threadId: forumThreadId.trim() }, t("gv.forumDeleted")));
        }))
      )
    ),
    jsonBox
  );
  const contentPane = () => h(
    "div",
    { className: "qbot-gvPane" },
    paneHead(t("gv.tab.content"), t("gv.contentDesc")),
    !guild ? needGuild : h(
      React14.Fragment,
      null,
      subTabs,
      contentTab === "recall" ? recallForm() : null,
      contentTab === "announce" ? announceForm() : null,
      contentTab === "pin" ? pinForm() : null,
      contentTab === "schedule" ? scheduleForm() : null,
      contentTab === "audio" ? audioForm() : null,
      contentTab === "forum" ? forumForm() : null
    )
  );
  const lines = (v) => v.split("\n").map((s) => s.trim()).filter(Boolean);
  const saveAiConfig = async () => {
    if (!guild) return;
    await run("aiSave", async () => {
      const config = {
        enabled: aiEnabled,
        actions: { mute: aiMute, recall: aiRecall, warn: aiWarn },
        durations: { light: intOf(aiDurLight, 10), medium: intOf(aiDurMedium, 1440), severe: intOf(aiDurSevere, 43200) },
        rules: lines(aiRules),
        whitelist: lines(aiWhitelist),
        channelIds: lines(aiChannels)
      };
      await call("guild.mod.config.save", { guildId: guild.id, config }, t("gv.aiSaved"));
    });
  };
  const saveReplyConfig = async () => {
    if (!guild) return;
    await run("replySave", async () => {
      const config = {
        enabled: replyEnabled,
        onPost: replyOnPost,
        onMention: replyOnMention,
        once: replyOnce,
        prompt: replyPrompt,
        whitelist: lines(replyWhitelist),
        channelIds: lines(replyChannels)
      };
      await call("guild.reply.config.save", { guildId: guild.id, config }, t("gv.replySaved"));
      await call("config.save", { guildMessageEvents: replyGuildMessages, forumEvents: replyForumEvents });
    });
  };
  const aiPane = () => h(
    "div",
    { className: "qbot-gvPane" },
    paneHead(t("gv.tab.ai"), t("gv.aiDesc")),
    !guild ? needGuild : h(
      React14.Fragment,
      null,
      h(
        "div",
        { className: "qbot-gvSubTabs", role: "tablist" },
        h("button", {
          type: "button",
          role: "tab",
          "aria-selected": aiTab === "config",
          className: `qbot-gvSubTab${aiTab === "config" ? " is-on" : ""}`,
          onClick: () => setAiTab("config")
        }, t("gv.aiSubConfig")),
        h("button", {
          type: "button",
          role: "tab",
          "aria-selected": aiTab === "logs",
          className: `qbot-gvSubTab${aiTab === "logs" ? " is-on" : ""}`,
          onClick: () => setAiTab("logs")
        }, t("gv.aiSubLogs")),
        h("button", {
          type: "button",
          role: "tab",
          "aria-selected": aiTab === "reply",
          className: `qbot-gvSubTab${aiTab === "reply" ? " is-on" : ""}`,
          onClick: () => setAiTab("reply")
        }, t("gv.aiSubReply")),
        h("button", {
          type: "button",
          role: "tab",
          "aria-selected": aiTab === "replyLogs",
          className: `qbot-gvSubTab${aiTab === "replyLogs" ? " is-on" : ""}`,
          onClick: () => setAiTab("replyLogs")
        }, t("gv.replyLogsTitle"))
      ),
      aiTab === "config" ? h(
        "div",
        { className: "qbot-gvStack" },
        h(
          "div",
          { className: "qbot-gvForm" },
          h("div", { className: "qbot-gvFormHead" }, h("strong", null, t("gv.aiEnableTitle"))),
          h(
            "label",
            { className: "qbot-gvCheck" },
            h("input", { type: "checkbox", checked: aiEnabled, onChange: (e) => setAiEnabled(e.target.checked) }),
            t("gv.aiEnable")
          ),
          h("small", { className: "qbot-gvFieldHint" }, t("gv.aiEnableHint"))
        ),
        h(
          "div",
          { className: "qbot-gvForm" },
          h("div", { className: "qbot-gvFormHead" }, h("strong", null, t("gv.aiActionTitle"))),
          h(
            "label",
            { className: "qbot-gvCheck" },
            h("input", { type: "checkbox", checked: aiMute, onChange: (e) => setAiMute(e.target.checked) }),
            t("gv.aiActMute")
          ),
          h(
            "label",
            { className: "qbot-gvCheck" },
            h("input", { type: "checkbox", checked: aiRecall, onChange: (e) => setAiRecall(e.target.checked) }),
            t("gv.aiActRecall")
          ),
          h(
            "label",
            { className: "qbot-gvCheck" },
            h("input", { type: "checkbox", checked: aiWarn, onChange: (e) => setAiWarn(e.target.checked) }),
            t("gv.aiActWarn")
          ),
          h("small", { className: "qbot-gvFieldHint" }, t("gv.aiActionHint"))
        ),
        h(
          "div",
          { className: "qbot-gvForm" },
          h("div", { className: "qbot-gvFormHead" }, h("strong", null, t("gv.aiDurationTitle"))),
          h(
            "div",
            { className: "qbot-gvFormRow" },
            field(t("gv.aiDurLight"), h("input", { className: "qbot-input", type: "number", min: "1", max: "43200", value: aiDurLight, onChange: (e) => setAiDurLight(e.target.value) })),
            field(t("gv.aiDurMedium"), h("input", { className: "qbot-input", type: "number", min: "1", max: "43200", value: aiDurMedium, onChange: (e) => setAiDurMedium(e.target.value) })),
            field(t("gv.aiDurSevere"), h("input", { className: "qbot-input", type: "number", min: "1", max: "43200", value: aiDurSevere, onChange: (e) => setAiDurSevere(e.target.value) }))
          ),
          h("small", { className: "qbot-gvFieldHint" }, t("gv.aiDurationHint"))
        ),
        h(
          "div",
          { className: "qbot-gvForm" },
          h("div", { className: "qbot-gvFormHead" }, h("strong", null, t("gv.aiRulesTitle"))),
          h("textarea", {
            className: "qbot-ptTextarea",
            rows: 5,
            value: aiRules,
            placeholder: t("gv.aiRulesPlaceholder"),
            "aria-label": t("gv.aiRulesTitle"),
            onChange: (e) => setAiRules(e.target.value)
          }),
          h("small", { className: "qbot-gvFieldHint" }, t("gv.aiRulesHint"))
        ),
        h(
          "div",
          { className: "qbot-gvForm" },
          h("div", { className: "qbot-gvFormHead" }, h("strong", null, t("gv.aiScopeTitle"))),
          field(t("gv.aiWhitelist"), h("textarea", {
            className: "qbot-ptTextarea",
            rows: 3,
            value: aiWhitelist,
            placeholder: t("gv.aiWhitelistPlaceholder"),
            "aria-label": t("gv.aiWhitelist"),
            onChange: (e) => setAiWhitelist(e.target.value)
          }), t("gv.aiWhitelistHint")),
          field(t("gv.aiChannels"), h("textarea", {
            className: "qbot-ptTextarea",
            rows: 3,
            value: aiChannels,
            placeholder: t("gv.aiChannelsPlaceholder"),
            "aria-label": t("gv.aiChannels"),
            onChange: (e) => setAiChannels(e.target.value)
          }), t("gv.aiChannelsHint"))
        ),
        h(
          "div",
          { className: "qbot-gvFormActions" },
          btn("aiSave", t("gv.aiSave"), () => void saveAiConfig(), true)
        )
      ) : null,
      aiTab === "logs" ? h(
        "div",
        { className: "qbot-gvForm" },
        h("div", { className: "qbot-gvFormHead" }, h("strong", null, t("gv.aiLogsTitle"))),
        aiLogs.length ? h("div", { className: "qbot-gvAiLogs" }, aiLogs.map((l, i) => h(
          "div",
          { key: i, className: "qbot-gvAiLog" },
          h(
            "div",
            { className: "qbot-gvAiLogHead" },
            h("span", { className: `qbot-gvAiLevel is-${str(l.level)}` }, str(l.level)),
            h("span", null, `${str(l.senderName || str(l.sender).slice(0, 8))} · ${formatTime(str(l.at))}`)
          ),
          h("div", { className: "qbot-gvAiLogBody" }, str(l.content)),
          h(
            "div",
            { className: "qbot-gvAiLogMeta" },
            `${str(l.category)} · ${t("gv.aiLogMinutes")} ${num(l.minutes)} · ${t("gv.aiLogStrike")} ${num(l.strikeCount)}`,
            ` [${(Array.isArray(l.actions) ? l.actions : []).join(",") || "—"}]`,
            l.reason ? ` · ${str(l.reason)}` : ""
          )
        ))) : h("div", { className: "qbot-gvEmpty" }, t("gv.aiLogsEmpty"))
      ) : null,
      aiTab === "reply" ? h(
        "div",
        { className: "qbot-gvStack" },
        h(
          "div",
          { className: "qbot-gvForm" },
          h("div", { className: "qbot-gvFormHead" }, h("strong", null, t("gv.replyEnableTitle"))),
          h(
            "label",
            { className: "qbot-gvCheck" },
            h("input", { type: "checkbox", checked: replyEnabled, onChange: (e) => setReplyEnabled(e.target.checked) }),
            t("gv.replyEnable")
          ),
          h("small", { className: "qbot-gvFieldHint" }, t("gv.replyEnableHint"))
        ),
        h(
          "div",
          { className: "qbot-gvForm" },
          h("div", { className: "qbot-gvFormHead" }, h("strong", null, t("gv.replyTriggers"))),
          h(
            "label",
            { className: "qbot-gvCheck" },
            h("input", { type: "checkbox", checked: replyOnPost, onChange: (e) => setReplyOnPost(e.target.checked) }),
            t("gv.replyOnPost")
          ),
          h(
            "label",
            { className: "qbot-gvCheck" },
            h("input", { type: "checkbox", checked: replyOnMention, onChange: (e) => setReplyOnMention(e.target.checked) }),
            t("gv.replyOnMention")
          ),
          h(
            "label",
            { className: "qbot-gvCheck" },
            h("input", { type: "checkbox", checked: replyOnce, onChange: (e) => setReplyOnce(e.target.checked) }),
            t("gv.replyOnce")
          ),
          h("small", { className: "qbot-gvFieldHint" }, t("gv.replyTriggerHint"))
        ),
        h(
          "div",
          { className: "qbot-gvForm" },
          h("div", { className: "qbot-gvFormHead" }, h("strong", null, t("gv.replyPrompt"))),
          h("textarea", {
            className: "qbot-ptTextarea",
            rows: 4,
            value: replyPrompt,
            placeholder: t("gv.replyPromptPlaceholder"),
            "aria-label": t("gv.replyPrompt"),
            onChange: (e) => setReplyPrompt(e.target.value)
          }),
          h("small", { className: "qbot-gvFieldHint" }, t("gv.replyPromptHint"))
        ),
        h(
          "div",
          { className: "qbot-gvForm" },
          h("div", { className: "qbot-gvFormHead" }, h("strong", null, t("gv.replyScopeTitle"))),
          field(t("gv.replyWhitelist"), h("textarea", {
            className: "qbot-ptTextarea",
            rows: 3,
            value: replyWhitelist,
            placeholder: t("gv.replyWhitelistPlaceholder"),
            "aria-label": t("gv.replyWhitelist"),
            onChange: (e) => setReplyWhitelist(e.target.value)
          })),
          field(t("gv.replyChannels"), h("textarea", {
            className: "qbot-ptTextarea",
            rows: 3,
            value: replyChannels,
            placeholder: t("gv.replyChannelsPlaceholder"),
            "aria-label": t("gv.replyChannels"),
            onChange: (e) => setReplyChannels(e.target.value)
          })),
          h("small", { className: "qbot-gvFieldHint" }, t("gv.replyScopeHint"))
        ),
        h(
          "div",
          { className: "qbot-gvForm" },
          h("div", { className: "qbot-gvFormHead" }, h("strong", null, t("gv.replyIntents"))),
          h(
            "label",
            { className: "qbot-gvCheck" },
            h("input", { type: "checkbox", checked: replyGuildMessages, onChange: (e) => setReplyGuildMessages(e.target.checked) }),
            t("gv.replyGuildMessages")
          ),
          h(
            "label",
            { className: "qbot-gvCheck" },
            h("input", { type: "checkbox", checked: replyForumEvents, onChange: (e) => setReplyForumEvents(e.target.checked) }),
            t("gv.replyForumEvents")
          ),
          h("small", { className: "qbot-gvFieldHint" }, t("gv.replyIntentsHint")),
          h("a", {
            className: "qbot-gvSetupLink",
            href: "https://q.qq.com/qqbot/",
            target: "_blank",
            rel: "noreferrer noopener"
          }, t("gv.replyIntentsLink"))
        ),
        h(
          "div",
          { className: "qbot-gvFormActions" },
          btn("replySave", t("gv.replySave"), () => void saveReplyConfig(), true)
        )
      ) : null,
      aiTab === "replyLogs" ? h(
        "div",
        { className: "qbot-gvForm" },
        h("div", { className: "qbot-gvFormHead" }, h("strong", null, t("gv.replyLogsTitle"))),
        replyLogs.length ? h("div", { className: "qbot-gvAiLogs" }, replyLogs.map((l, i) => h(
          "div",
          { key: i, className: "qbot-gvAiLog" },
          h(
            "div",
            { className: "qbot-gvAiLogHead" },
            h(
              "span",
              { className: `qbot-gvAiLevel is-${l.ok ? "light" : "severe"}` },
              l.ok ? t("gv.replyLogOk") : t("gv.replyLogFail")
            ),
            h("span", null, `${str(l.senderName || str(l.sender).slice(0, 8))} · ${formatTime(str(l.at))}`)
          ),
          h("div", { className: "qbot-gvAiLogBody" }, str(l.reply || l.content)),
          h(
            "div",
            { className: "qbot-gvAiLogMeta" },
            `${str(l.trigger === "mention" ? t("gv.replyOnMention") : t("gv.replyOnPost"))} · ${str(l.source)}`,
            l.error ? ` · ${str(l.error)}` : ""
          )
        ))) : h("div", { className: "qbot-gvEmpty" }, t("gv.replyLogsEmpty"))
      ) : null
    )
  );
  const EVENTS = [
    { key: "guild_create", label: t("gv.evtGuildCreate"), fields: ["id", "name", "owner_id", "member_count", "joined_at"] },
    { key: "guild_update", label: t("gv.evtGuildUpdate"), fields: ["id", "name", "owner_id", "member_count"] },
    { key: "guild_delete", label: t("gv.evtGuildDelete"), fields: ["id", "op_user_id"] },
    { key: "channel_create", label: t("gv.evtChannelCreate"), fields: ["id", "guild_id", "name", "type"] },
    { key: "channel_update", label: t("gv.evtChannelUpdate"), fields: ["id", "guild_id", "name", "type"] },
    { key: "channel_delete", label: t("gv.evtChannelDelete"), fields: ["id", "guild_id", "op_user_id"] }
  ];
  const fieldLabels2 = {
    id: t("gv.evtFieldId"),
    guild_id: t("gv.evtFieldId"),
    name: t("gv.evtFieldName"),
    owner_id: t("gv.evtFieldOwner"),
    op_user_id: t("gv.evtFieldOwner"),
    member_count: t("gv.evtFieldCount"),
    joined_at: t("gv.evtFieldTime"),
    type: t("gv.chType")
  };
  const API_GROUPS = [
    {
      titleKey: "gv.docGroup.guild",
      items: [
        { method: "GET", path: "/users/@me/guilds", descKey: "gv.doc.guilds" },
        { method: "GET", path: "/guilds/{guild_id}", descKey: "gv.doc.guildGet" },
        { method: "GET", path: "/guilds/{guild_id}/channels", descKey: "gv.doc.channels" },
        { method: "GET", path: "/channels/{channel_id}", descKey: "gv.doc.channelGet" },
        { method: "POST", path: "/guilds/{guild_id}/channels", descKey: "gv.doc.channelCreate", notes: ["gv.docNote.admin"] },
        { method: "PATCH", path: "/channels/{channel_id}", descKey: "gv.doc.channelPatch", notes: ["gv.docNote.admin"] },
        { method: "DELETE", path: "/channels/{channel_id}", descKey: "gv.doc.channelDelete", notes: ["gv.docNote.admin"] },
        { method: "GET", path: "/channels/{channel_id}/online_nums", descKey: "gv.doc.channelOnline" }
      ]
    },
    {
      titleKey: "gv.docGroup.member",
      items: [
        { method: "GET", path: "/guilds/{guild_id}/members", descKey: "gv.doc.memberList", notes: ["gv.docNote.private"] },
        { method: "GET", path: "/guilds/{guild_id}/members/{user_id}", descKey: "gv.doc.memberGet", notes: ["gv.docNote.private"] },
        { method: "DELETE", path: "/guilds/{guild_id}/members/{user_id}", descKey: "gv.doc.memberDelete", notes: ["gv.docNote.admin"] },
        { method: "PATCH", path: "/guilds/{guild_id}/mute", descKey: "gv.doc.muteAll", notes: ["gv.docNote.admin"] },
        { method: "PATCH", path: "/guilds/{guild_id}/members/{user_id}/mute", descKey: "gv.doc.muteMember", notes: ["gv.docNote.admin"] },
        { method: "GET", path: "/guilds/{guild_id}/members/{user_id}/roles", descKey: "gv.doc.memberRoles" },
        { method: "PUT", path: "/guilds/{guild_id}/members/{user_id}/roles/{role_id}", descKey: "gv.doc.memberRolePut", notes: ["gv.docNote.admin", "gv.docNote.memberRole"] },
        { method: "DELETE", path: "/guilds/{guild_id}/members/{user_id}/roles/{role_id}", descKey: "gv.doc.memberRoleDelete", notes: ["gv.docNote.admin", "gv.docNote.memberRole"] },
        { method: "GET", path: "/guilds/{guild_id}/roles/{role_id}/members", descKey: "gv.doc.roleMembers", notes: ["gv.docNote.privateShort"] }
      ]
    },
    {
      titleKey: "gv.docGroup.role",
      items: [
        { method: "GET", path: "/guilds/{guild_id}/roles", descKey: "gv.doc.roles" },
        { method: "POST", path: "/guilds/{guild_id}/roles", descKey: "gv.doc.roleCreate", notes: ["gv.docNote.admin"] },
        { method: "PATCH", path: "/guilds/{guild_id}/roles/{role_id}", descKey: "gv.doc.rolePatch", notes: ["gv.docNote.admin"] },
        { method: "DELETE", path: "/guilds/{guild_id}/roles/{role_id}", descKey: "gv.doc.roleDelete", notes: ["gv.docNote.admin", "gv.docNote.builtin"] },
        { method: "GET", path: "/channels/{channel_id}/roles/{role_id}", descKey: "gv.doc.channelRoleGet" },
        { method: "PATCH", path: "/channels/{channel_id}/roles/{role_id}", descKey: "gv.doc.channelRolePatch", notes: ["gv.docNote.admin"] }
      ]
    },
    {
      titleKey: "gv.docGroup.message",
      items: [
        { method: "POST", path: "/channels/{channel_id}/messages", descKey: "gv.doc.messageSend", notes: ["gv.docNote.quota"] },
        { method: "GET", path: "/channels/{channel_id}/messages", descKey: "gv.doc.messageList", notes: ["gv.docNote.msgId"] },
        { method: "DELETE", path: "/channels/{channel_id}/messages/{message_id}", descKey: "gv.doc.messageDelete", notes: ["gv.docNote.admin", "gv.docNote.msgId"] },
        { method: "GET", path: "/guilds/{guild_id}/message/setting", descKey: "gv.doc.msgSettingGet" },
        { method: "PUT", path: "/guilds/{guild_id}/message/setting", descKey: "gv.doc.msgSettingPut", notes: ["gv.docNote.admin"] }
      ]
    },
    {
      titleKey: "gv.docGroup.content",
      items: [
        { method: "GET", path: "/guilds/{guild_id}/announces", descKey: "gv.doc.announceList", notes: ["gv.docNote.noAnnounceList"] },
        { method: "POST", path: "/guilds/{guild_id}/announces", descKey: "gv.doc.announceCreate", notes: ["gv.docNote.admin", "gv.docNote.msgId"] },
        { method: "DELETE", path: "/guilds/{guild_id}/announces/{message_id}", descKey: "gv.doc.announceDelete", notes: ["gv.docNote.admin"] },
        { method: "GET", path: "/channels/{channel_id}/pins", descKey: "gv.doc.pins" },
        { method: "PUT", path: "/channels/{channel_id}/pins/{message_id}", descKey: "gv.doc.pinAdd", notes: ["gv.docNote.admin", "gv.docNote.msgId", "gv.docNote.pin"] },
        { method: "DELETE", path: "/channels/{channel_id}/pins/{message_id}", descKey: "gv.doc.pinDelete", notes: ["gv.docNote.admin", "gv.docNote.msgId"] },
        { method: "GET", path: "/channels/{channel_id}/schedules", descKey: "gv.doc.schedules" },
        { method: "GET", path: "/channels/{channel_id}/schedules/{schedule_id}", descKey: "gv.doc.scheduleGet" },
        { method: "POST", path: "/channels/{channel_id}/schedules", descKey: "gv.doc.scheduleCreate", notes: ["gv.docNote.admin", "gv.docNote.schedule"] },
        { method: "PATCH", path: "/channels/{channel_id}/schedules/{schedule_id}", descKey: "gv.doc.schedulePatch", notes: ["gv.docNote.admin", "gv.docNote.schedule"] },
        { method: "DELETE", path: "/channels/{channel_id}/schedules/{schedule_id}", descKey: "gv.doc.scheduleDelete", notes: ["gv.docNote.admin"] },
        { method: "POST", path: "/channels/{channel_id}/audio", descKey: "gv.doc.audio" },
        { method: "GET", path: "/channels/{channel_id}/threads", descKey: "gv.doc.threads", notes: ["gv.docNote.forum"] },
        { method: "GET", path: "/channels/{channel_id}/threads/{thread_id}", descKey: "gv.doc.threadGet", notes: ["gv.docNote.forum"] },
        { method: "PUT", path: "/channels/{channel_id}/threads", descKey: "gv.doc.threadCreate", notes: ["gv.docNote.forum"] },
        { method: "DELETE", path: "/channels/{channel_id}/threads/{thread_id}", descKey: "gv.doc.threadDelete", notes: ["gv.docNote.forum"] }
      ]
    },
    {
      titleKey: "gv.docGroup.permission",
      items: [
        { method: "GET", path: "/channels/{channel_id}/permissions", descKey: "gv.doc.channelPermGet" },
        { method: "PUT", path: "/channels/{channel_id}/permissions/all", descKey: "gv.doc.channelPermAll", notes: ["gv.docNote.admin"] },
        { method: "GET", path: "/guilds/{guild_id}/api_permission", descKey: "gv.doc.apiPermGet" },
        { method: "POST", path: "/guilds/{guild_id}/api_permission", descKey: "gv.doc.apiPermPost" }
      ]
    }
  ];
  const eventsPane = () => h(
    "div",
    { className: "qbot-gvPane" },
    paneHead(t("gv.tab.events"), t("gv.evtDesc")),
    h("div", { className: "qbot-gvDocIntro" }, t("gv.docIntro")),
    h("div", { className: "qbot-gvDocGroups" }, API_GROUPS.map((g) => h(
      "section",
      { key: g.titleKey, className: "qbot-gvDocGroup" },
      h(
        "div",
        { className: "qbot-gvDocGroupHead" },
        h("strong", null, t(g.titleKey)),
        h("span", null, String(g.items.length))
      ),
      h("div", { className: "qbot-gvDocGrid" }, g.items.map((item) => h(
        "div",
        { key: `${item.method} ${item.path}`, className: "qbot-gvDocCard" },
        h(
          "div",
          { className: "qbot-gvDocCardTop" },
          h("span", { className: `qbot-gvDocMethod is-${item.method.toLowerCase()}` }, item.method),
          h("code", { className: "qbot-gvDocPath" }, item.path)
        ),
        h("div", { className: "qbot-gvDocDesc" }, t(item.descKey)),
        item.notes?.length ? h("div", { className: "qbot-gvDocNotes" }, item.notes.map((note) => h("span", { key: note, className: "qbot-gvDocNote" }, t(note)))) : null
      )))
    ))),
    h("div", { className: "qbot-gvDocSectionTitle" }, t("gv.docEventTitle")),
    h("div", { className: "qbot-gvEventGrid" }, EVENTS.map((e) => h(
      "div",
      { key: e.key, className: "qbot-gvEventCard" },
      h("strong", null, e.label),
      h("code", null, e.key.toUpperCase()),
      h(
        "div",
        { className: "qbot-gvEventFields" },
        h("span", { className: "qbot-gvEventLabel" }, t("gv.evtFields")),
        e.fields.map((f) => h("span", { key: f, className: "qbot-gvEventField" }, fieldLabels2[f] || f))
      )
    )))
  );
  const apiPermPane = () => {
    const all = Array.isArray(apiPermResult?.apis) ? apiPermResult.apis : [];
    const isOk = (row) => Number(row.auth_status) === 1;
    const okCount = all.filter(isOk).length;
    const rows = apiPermOnlyUnauth ? all.filter((row) => !isOk(row)) : all;
    return h(
      "div",
      { className: "qbot-gvPane" },
      paneHead(t("gv.tab.apiPerm"), t("gv.apiPermDesc")),
      !guild ? needGuild : h(
        "div",
        { className: "qbot-gvStack" },
        h(
          "div",
          { className: "qbot-gvForm" },
          h("small", { className: "qbot-gvFieldHint" }, t("gv.apiPermHint")),
          h(
            "div",
            { className: "qbot-gvFormActions" },
            btn("apiPermGet", t("gv.apiPermGet"), () => void run("apiPermGet", async () => {
              setApiPermResult(await call("guild.apiPerm.get", { guildId: guild.id }));
            }), true)
          )
        ),
        apiPermResult === null ? null : h(
          "div",
          { className: "qbot-gvStack" },
          h(
            "div",
            { className: "qbot-gvPermBar" },
            h("span", null, fmt("gv.apiPermCount", all.length, okCount, all.length - okCount)),
            h(
              "label",
              { className: "qbot-gvCheck" },
              h("input", {
                type: "checkbox",
                checked: apiPermOnlyUnauth,
                onChange: (e) => setApiPermOnlyUnauth(e.target.checked)
              }),
              t("gv.apiPermOnlyUnauth")
            )
          ),
          rows.length ? h(
            "div",
            { className: "qbot-gvPermTable" },
            h(
              "div",
              { className: "qbot-gvPermHead" },
              h("span", null, t("gv.apiPermColMethod")),
              h("span", null, t("gv.apiPermColPath")),
              h("span", null, t("gv.apiPermColDesc")),
              h("span", null, t("gv.apiPermColState"))
            ),
            rows.map((row, i) => {
              const method = str(row.method).toUpperCase();
              const granted = isOk(row);
              return h(
                "div",
                { key: `${method}-${str(row.path)}-${i}`, className: "qbot-gvPermRow" },
                method ? h("span", { className: `qbot-gvDocMethod is-${method.toLowerCase()}` }, method) : h("span", null, "—"),
                h("code", { className: "qbot-gvPermPath" }, str(row.path) || "—"),
                h("span", { className: "qbot-gvPermDesc" }, str(row.desc) || "—"),
                h("span", {
                  className: `qbot-gvPermState is-${granted ? "ok" : "no"}`,
                  title: `auth_status=${str(row.auth_status)}`
                }, granted ? t("gv.apiPermStateOk") : t("gv.apiPermStateNo"))
              );
            })
          ) : h("div", { className: "qbot-gvEmpty" }, t("gv.apiPermEmpty")),
          h(
            "details",
            { className: "qbot-gvPermRaw" },
            h("summary", null, t("gv.apiPermRaw")),
            h("pre", null, JSON.stringify(apiPermResult, null, 2))
          )
        )
      )
    );
  };
  const assistantPane = () => h(
    "div",
    { className: "qbot-gvPane" },
    h(AiChatPanel, {
      key: guild?.id || "noguild",
      rpcCall,
      appId,
      scope: "guild",
      guildId: guild?.id || "",
      channelId: channelId || messageChannel || recallChannel || ""
    })
  );
  const panes = {
    guilds: guildsPane,
    info: infoPane,
    channels: channelsPane,
    members: membersPane,
    roles: rolesPane,
    message: messagePane,
    speak: speakPane,
    content: contentPane,
    ai: aiPane,
    apiPerm: apiPermPane,
    events: eventsPane,
    assistant: assistantPane
  };
  const subDialog = (title, body2, onClose) => h(
    "div",
    { className: "qbot-gvSubOverlay" },
    h(
      "div",
      { className: "qbot-gvSubModal", role: "dialog", "aria-modal": "true", "aria-label": title },
      h(
        "div",
        { className: "qbot-modalHead" },
        h("strong", null, title),
        h("button", { className: "qbot-modalClose", type: "button", "aria-label": t("common.close"), onClick: onClose }, "×")
      ),
      subNotice ? h("div", {
        className: `qbot-detailToast qbot-gvSubToast is-${subNotice.tone}`,
        role: subNotice.tone === "error" ? "alert" : "status",
        onClick: () => setSubNotice(null)
      }, subNotice.text) : null,
      body2
    )
  );
  return h(
    React14.Fragment,
    null,
    h(
      "div",
      { className: `qbot-gvLayout${embedded ? " is-embedded" : ""}` },
      embedded ? null : h(
        "nav",
        { className: "qbot-gvNav", role: "tablist", "aria-label": t("gv.title") },
        TEXT_KEYS.map((tab) => h(
          "button",
          {
            key: tab.key,
            type: "button",
            role: "tab",
            "aria-selected": active === tab.key,
            className: `qbot-gvNavItem${active === tab.key ? " is-active" : ""}`,
            onClick: () => setActive(tab.key)
          },
          h("span", { className: "qbot-gvNavIcon", "aria-hidden": "true" }, tab.icon),
          h("span", null, t(`gv.tab.${tab.key}`))
        ))
      ),
      h(
        "div",
        { className: "qbot-gvContent" },
        guild && active !== "guilds" && active !== "events" ? h(
          "div",
          { className: "qbot-gvScope" },
          h("span", { className: "qbot-gvScopeDot", "aria-hidden": "true" }),
          h("span", { className: "qbot-gvScopeName", title: guild.name }, guild.name),
          h("code", { className: "qbot-gvScopeId" }, guild.id)
        ) : null,
        panes[active]()
      )
    ),
    chDialog ? subDialog(chEditId ? t("gv.chEdit") : t("gv.chCreate"), channelForm(), () => {
      setChDialog(false);
      setChEditId("");
    }) : null,
    roleDialog ? subDialog(roleEditId ? t("gv.roleEdit") : t("gv.roleCreate"), roleForm(), () => {
      setRoleDialog(false);
      setRoleEditId("");
    }) : null,
    assignDialog ? subDialog(t("gv.roleAssign"), assignRoleForm(), () => setAssignDialog(false)) : null
  );
}

// src/client/dialogs/workspace-picker.tsx
var React15 = __toESM(require("react"), 1);
var COMPUTER_PATH = "__computer__";
function WorkspacePickerDialog(props) {
  const { rpcCall, initialPath, onClose, onPick } = props;
  const [picker, setPicker] = React15.useState({
    path: "",
    parent: null,
    dirs: [],
    selected: "",
    loading: true,
    error: ""
  });
  const browseTo = async (target) => {
    setPicker((prev) => prev ? { ...prev, loading: true, error: "", selected: "" } : prev);
    const res = await rpcCall("workspace.browse", target ? { path: target } : {});
    if (res.ok) {
      const v = val(res) ?? {};
      setPicker({
        path: String(v.path ?? ""),
        parent: v.parent ?? null,
        dirs: Array.isArray(v.dirs) ? v.dirs : [],
        selected: "",
        loading: false,
        error: ""
      });
    } else {
      setPicker((prev) => prev ? { ...prev, loading: false, error: errText(res.error) } : prev);
    }
  };
  const pickDirectory = () => {
    const chosen = picker.selected || picker.path;
    if (!chosen) return;
    onPick(chosen);
  };
  React15.useEffect(() => {
    void browseTo(initialPath || void 0);
  }, []);
  React15.useEffect(() => {
    const onKey = (ev) => {
      if (ev.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);
  const list = h(
    "div",
    { className: `qbot-modalList${picker.loading && picker.dirs.length > 0 ? " is-refreshing" : ""}` },
    h(
      "div",
      { className: "qbot-modalListScroll" },
      picker.error ? h("div", { className: "qbot-modalState qbot-modalError" }, picker.error) : picker.loading && picker.dirs.length === 0 ? h("div", { className: "qbot-modalState" }, h("span", { className: "qbot-spinner", "aria-hidden": "true" }), t("picker.loading")) : [
        picker.parent ? h(
          "button",
          { key: "__up", type: "button", className: "qbot-dirRow", onClick: () => void browseTo(picker.parent ?? void 0) },
          h(FolderUpGlyph),
          t("picker.upOneLevel")
        ) : null,
        picker.dirs.map((d) => h(
          "button",
          {
            key: d.path,
            type: "button",
            className: `qbot-dirRow${picker.selected === d.path ? " is-selected" : ""}`,
            title: t("picker.rowHint"),
            onClick: () => setPicker((prev) => prev ? { ...prev, selected: d.path } : prev),
            onDoubleClick: () => void browseTo(d.path)
          },
          h(FolderGlyph),
          d.name
        )),
        !picker.loading && picker.dirs.length === 0 ? h("div", { className: "qbot-modalState" }, t("picker.emptyDirs")) : null
      ]
    )
  );
  return h(
    "div",
    {
      className: "qbot-modalOverlay",
      // 点遮罩空白处关闭（点在弹窗本体上不算）
      onClick: (ev) => {
        if (ev.target === ev.currentTarget) onClose();
      }
    },
    h(
      "div",
      { className: "qbot-modal", role: "dialog", "aria-modal": "true", "aria-label": t("picker.title") },
      h(
        "div",
        { className: "qbot-modalHead" },
        h(
          "div",
          null,
          h("strong", null, t("picker.title")),
          h("p", null, t("picker.subtitle"))
        ),
        h("button", { className: "qbot-modalClose", type: "button", "aria-label": t("common.close"), onClick: onClose }, "×")
      ),
      h(
        "div",
        { className: "qbot-modalPath qbot-mono" },
        picker.loading ? t("common.loading") : picker.selected || (picker.path === COMPUTER_PATH ? t("picker.computer") : picker.path) || "—"
      ),
      list,
      h(
        "div",
        { className: "qbot-modalFoot" },
        h("span", { className: "qbot-hint" }, t("picker.footerHint")),
        h(
          "div",
          { className: "qbot-viewActions" },
          h("button", { className: "qbot-btn", type: "button", onClick: onClose }, t("common.cancel")),
          h("button", {
            className: "qbot-btn qbot-btnPrimary",
            type: "button",
            // 「此电脑」虚拟层本身不可选定：未点选某个盘符时禁用「选定此文件夹」。
            disabled: picker.loading || !picker.path || picker.path === COMPUTER_PATH && !picker.selected,
            onClick: pickDirectory
          }, t("picker.confirm"))
        )
      )
    )
  );
}

// src/client/views/overview.tsx
var React16 = __toESM(require("react"), 1);
var ZERO_TOKEN_AGG = { input: 0, output: 0, cacheRead: 0, cacheWrite: 0, reasoning: 0, steps: 0, total: 0 };
var HOUR_MS = 60 * 60 * 1e3;
var DAY_MS = 24 * HOUR_MS;
var SHANGHAI_OFFSET_MS2 = 8 * HOUR_MS;
function shanghaiWallClock(now = Date.now()) {
  return new Date(now + SHANGHAI_OFFSET_MS2);
}
var pad22 = (n) => String(n).padStart(2, "0");
function dayKey(d) {
  return d.toISOString().slice(0, 10);
}
function hourKey(d) {
  return `${dayKey(d)}T${pad22(d.getUTCHours())}`;
}
function hourlySeries(hourly, count) {
  const now = shanghaiWallClock();
  const out = [];
  for (let i = count - 1; i >= 0; i--) {
    const d = new Date(now.getTime() - i * HOUR_MS);
    const key = hourKey(d);
    out.push({ key, label: `${pad22(d.getUTCHours())}:00`, value: Number(hourly[key] ?? 0) });
  }
  return out;
}
function dailySeries(daily, count) {
  const now = shanghaiWallClock();
  const out = [];
  for (let i = count - 1; i >= 0; i--) {
    const d = new Date(now.getTime() - i * DAY_MS);
    const key = dayKey(d);
    out.push({ key, label: key.slice(5), value: Number(daily[key] ?? 0) });
  }
  return out;
}
function showLabel(range, index, count) {
  if (count <= 7) return true;
  if (index === count - 1) return true;
  return range === "24h" ? index % 3 === 0 : index % 5 === 0;
}
function TrendChart(props) {
  const { points, range } = props;
  const [hover, setHover] = React16.useState(null);
  const count = points.length;
  const W = 1e3;
  const H = 100;
  const TOP = 8;
  const max = Math.max(1, ...points.map((p) => p.value));
  const x = (i) => (i + 0.5) / count * W;
  const y = (v) => H - v / max * (H - TOP);
  const line = points.map((p, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)} ${y(p.value).toFixed(1)}`).join(" ");
  const first = points[0]?.value ?? 0;
  const last = points[count - 1]?.value ?? 0;
  const area = `M0 ${y(first).toFixed(1)} L${x(0).toFixed(1)} ${y(first).toFixed(1)}` + line.replace(/^M[^ ]+ [^ ]+/, "") + ` L${W} ${y(last).toFixed(1)} L${W} ${H} L0 ${H} Z`;
  const peak = Math.max(...points.map((p) => p.value));
  const peakIndex = points.findIndex((p) => p.value === peak);
  const hovered = hover !== null ? points[hover] : null;
  const tipLeft = hovered ? Math.min(92, Math.max(8, (hover + 0.5) / count * 100)) : 0;
  return h(
    "div",
    null,
    h(
      "div",
      { className: "qbot-ovPlot", onMouseLeave: () => setHover(null) },
      h(
        "svg",
        {
          className: "qbot-ovArea",
          viewBox: `0 0 ${W} ${H}`,
          preserveAspectRatio: "none",
          "aria-hidden": "true"
        },
        h("path", { className: "qbot-ovAreaFill", d: area }),
        h("path", { className: "qbot-ovAreaLine", d: line, vectorEffect: "non-scaling-stroke" })
      ),
      peak > 0 ? h("span", {
        className: "qbot-ovPeakDot",
        style: { left: `${x(peakIndex) / W * 100}%`, top: `${y(peak) / H * 100}%` },
        "aria-hidden": "true"
      }) : null,
      hovered ? h("span", {
        className: "qbot-ovCaret",
        style: { left: `${x(hover) / W * 100}%` },
        "aria-hidden": "true"
      }) : null,
      h(
        "div",
        { className: "qbot-ovHits" },
        points.map((p, i) => h("span", {
          key: p.key,
          className: `qbot-ovHit${hover === i ? " is-on" : ""}`,
          onMouseEnter: () => setHover(i),
          "aria-label": fmt("console.barTip", p.label, String(p.value))
        }))
      ),
      hovered ? h(
        "div",
        { className: "qbot-ovTip", style: { left: `${tipLeft}%` }, role: "status" },
        h("span", { className: "qbot-ovTipLabel" }, hovered.label),
        h("strong", { className: "qbot-ovTipValue" }, String(hovered.value)),
        h("span", { className: "qbot-ovTipUnit" }, t("ov.msgsUnit"))
      ) : null
    ),
    h(
      "div",
      { className: "qbot-ovAxis" },
      points.map((p, i) => h(
        "span",
        { key: p.key, className: "qbot-ovAxisLabel" },
        showLabel(range, i, count) ? p.label : ""
      ))
    )
  );
}
var RANGES = [
  { id: "24h", key: "ov.range24h" },
  { id: "7d", key: "ov.range7d" },
  { id: "30d", key: "ov.range30d" }
];
var QUOTE_LABEL_KEYS = {
  off: "policy.quoteScopeOff",
  at: "policy.quoteScopeAt",
  all: "policy.quoteScopeAll"
};
function OverviewPane(props) {
  const { bot, groupCount, rpcCall, appId } = props;
  const counters = bot?.counters ?? { received: 0, sessions: 0, replies: 0, proactive: 0, errors: 0 };
  const [archiveTotal, setArchiveTotal] = React16.useState(0);
  const [archiveChats, setArchiveChats] = React16.useState(0);
  const [archiveKinds, setArchiveKinds] = React16.useState({ inbound: 0, reply: 0, proactive: 0 });
  const [archiveScopes, setArchiveScopes] = React16.useState({ group: 0, c2c: 0 });
  const [archiveStorageKinds, setArchiveStorageKinds] = React16.useState({ messages: 0, images: 0, videos: 0, files: 0 });
  const [archiveBytes, setArchiveBytes] = React16.useState(0);
  const [archiveFiles, setArchiveFiles] = React16.useState(0);
  const [topChats, setTopChats] = React16.useState([]);
  const [scheduleTotal, setScheduleTotal] = React16.useState(0);
  const [scheduleEnabled, setScheduleEnabled] = React16.useState(0);
  const [tokenStats, setTokenStats] = React16.useState(null);
  const [tokenPeriod, setTokenPeriod] = React16.useState("all");
  React16.useEffect(() => {
    let alive = true;
    const payload = appId ? { appId } : {};
    void Promise.allSettled([
      rpcCall("archive.stats", payload),
      rpcCall("schedule.list", payload),
      rpcCall("stats.tokens", payload)
    ]).then(([archRes, schedRes, tokenRes]) => {
      if (!alive) return;
      if (archRes.status === "fulfilled" && archRes.value.ok) {
        const v = val(archRes.value) ?? {};
        setArchiveTotal(Number(v.total ?? 0));
        setArchiveChats(Number(v.chats ?? 0));
        setTopChats(Array.isArray(v.topChats) ? v.topChats : []);
        setArchiveKinds(v.kinds ?? { inbound: 0, reply: 0, proactive: 0 });
        setArchiveScopes(v.scopes ?? { group: 0, c2c: 0 });
        setArchiveStorageKinds(v.storageKinds ?? { messages: 0, images: 0, videos: 0, files: 0 });
        setArchiveBytes(Number(v.bytes ?? 0));
        setArchiveFiles(Number(v.files ?? 0));
      }
      if (schedRes.status === "fulfilled" && schedRes.value.ok) {
        const v = val(schedRes.value) ?? {};
        const list = Array.isArray(v.schedules) ? v.schedules : [];
        setScheduleTotal(list.length);
        setScheduleEnabled(list.filter((e) => e?.enabled !== false).length);
      }
      if (tokenRes.status === "fulfilled" && tokenRes.value.ok) {
        const v = val(tokenRes.value) ?? {};
        const periods = v.periods ?? {};
        setTokenStats({
          reported: Boolean(v.reported),
          periods: {
            day: periods.day ?? ZERO_TOKEN_AGG,
            month: periods.month ?? ZERO_TOKEN_AGG,
            all: periods.all ?? ZERO_TOKEN_AGG
          },
          scopes: v.scopes ?? {},
          chats: Array.isArray(v.chats) ? v.chats : [],
          days: Array.isArray(v.days) ? v.days : []
        });
      }
    });
    return () => {
      alive = false;
    };
  }, [rpcCall, appId]);
  const rankGroupIds = React16.useMemo(() => {
    const ids = topChats.filter((c) => c.scope === "group" && c.chat.startsWith("group:")).map((c) => c.chat.slice(6));
    const tokenIds = (tokenStats?.chats ?? []).filter((c) => c.scope === "group" && c.chatKey.startsWith("group:")).map((c) => c.chatKey.slice(6));
    return [.../* @__PURE__ */ new Set([...ids, ...tokenIds])];
  }, [topChats, tokenStats]);
  const groupInfos = useGroupInfos(rpcCall, appId ?? "", rankGroupIds);
  const rankName = (c) => {
    if (c.scope === "group" && c.chat.startsWith("group:")) {
      return groupInfos[c.chat.slice(6)]?.group_name || c.name || c.chat || t("ov.unknownChat");
    }
    return c.name || c.chat || t("ov.unknownChat");
  };
  const daily = bot?.daily ?? {};
  const hourly = bot?.hourly ?? {};
  const config = bot?.config ?? {};
  const [range, setRange] = React16.useState("7d");
  const points = range === "24h" ? hourlySeries(hourly, 24) : range === "7d" ? dailySeries(daily, 7) : dailySeries(daily, 30);
  const total = points.reduce((sum, p) => sum + p.value, 0);
  const rangeLabel = t(RANGES.find((r) => r.id === range).key);
  const today = Number(daily[dayKey(shanghaiWallClock())] ?? 0);
  const yesterday = Number(daily[dayKey(new Date(shanghaiWallClock().getTime() - DAY_MS))] ?? 0);
  const peak = points.reduce((best, p) => p.value > best.value ? p : best, points[0] ?? { key: "", label: "—", value: 0 });
  const avg = points.length ? Math.round(total / points.length) : 0;
  const delta = today - yesterday;
  const pending = Number(bot?.pendingReplies ?? 0);
  const boundSessions = Number(bot?.boundSessions ?? 0);
  const errors = Number(counters.errors ?? 0);
  const passive = Number(counters.replies ?? 0);
  const proactive = Number(counters.proactive ?? 0);
  const buffers = Array.isArray(bot?.groupBuffers) ? bot.groupBuffers : [];
  const bufferedTotal = buffers.reduce((sum, b) => sum + Number(b.buffered ?? 0), 0);
  const replyShare = (n) => `${passive + proactive > 0 ? Math.round(n / (passive + proactive) * 100) : 0}%`;
  const metric = (label, value, tone, sub) => h(
    "div",
    { className: "qbot-consoleMetric", "data-tone": tone, key: label },
    h("span", { className: "qbot-consoleMetricLabel" }, label),
    h("strong", { className: "qbot-consoleMetricValue" }, String(value)),
    sub ? h("span", { className: "qbot-consoleMetricSub" }, sub) : null
  );
  const fact = (label, value, tone) => h(
    "div",
    { className: "qbot-ovFact", key: label, "data-tone": tone },
    h("span", null, label),
    h("strong", { title: value }, value)
  );
  const card = (title, body2, desc) => h(
    "section",
    { className: "qbot-ovCard" },
    h(
      "div",
      { className: "qbot-ovCardHead" },
      h("strong", null, title),
      desc ? h("span", null, desc) : null
    ),
    body2
  );
  const stackedBar = (segments, format) => {
    const total2 = segments.reduce((s, x) => s + x.value, 0);
    const show = format ?? ((n) => String(n));
    return h(
      "div",
      { className: "qbot-ovStack" },
      total2 > 0 ? segments.map((seg) => seg.value > 0 ? h("span", {
        key: seg.kind,
        className: "qbot-ovStackSeg",
        "data-kind": seg.kind,
        style: { width: `${seg.value / total2 * 100}%` },
        title: `${seg.label}: ${show(seg.value)} (${Math.round(seg.value / total2 * 100)}%)`
      }) : null) : h("span", { className: "qbot-ovStackEmpty" }),
      h(
        "div",
        { className: "qbot-ovStackLegend" },
        segments.map((seg) => h(
          "span",
          { key: seg.kind, className: "qbot-ovStackItem" },
          h("i", { className: "qbot-ovStackDot", "data-kind": seg.kind }),
          h("em", null, seg.label),
          h("strong", null, show(seg.value))
        ))
      )
    );
  };
  const fmtBytes = (bytes) => {
    if (bytes <= 0) return "0 B";
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };
  const fmtTokens = (n) => {
    const v = Number(n) || 0;
    if (v >= 1e4) return `${(v / 1e4).toFixed(1)}万`;
    if (v >= 1e3) return `${(v / 1e3).toFixed(1)}K`;
    return String(v);
  };
  const fmtDay = (raw) => {
    if (!raw) return "—";
    const d = new Date(raw);
    if (Number.isNaN(d.getTime())) return "—";
    return new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Shanghai", month: "2-digit", day: "2-digit" }).format(d);
  };
  const rankCard = card(
    t("ov.rankTitle"),
    topChats.length ? h(
      "ol",
      { className: "qbot-ovRank" },
      topChats.map((c, i) => {
        const k = c.kinds ?? { inbound: 0, reply: 0, proactive: 0 };
        return h(
          "li",
          { className: "qbot-ovRankRow", key: c.chat },
          h(
            "div",
            { className: "qbot-ovRankMain" },
            h("span", { className: "qbot-ovRankNo" }, String(i + 1)),
            h("span", { className: "qbot-ovRankName", title: c.chat }, rankName(c)),
            h(
              "span",
              { className: "qbot-ovRankTag" },
              c.scope === "group" ? t("ov.scopeGroup") : t("ov.scopeDm")
            ),
            h("strong", { className: "qbot-ovRankCount" }, fmt("ov.rankMsgs", String(c.count)))
          ),
          h(
            "div",
            { className: "qbot-ovRankMeta", title: c.lastAt ? formatTime(c.lastAt) : "" },
            fmt("ov.rankBreakdown", String(k.inbound), String(k.reply), String(k.proactive), fmtDay(c.lastAt))
          )
        );
      })
    ) : h("div", { className: "qbot-ovEmpty" }, t("ov.empty")),
    t("ov.rankDesc")
  );
  const tokenCard = (() => {
    const ts = tokenStats;
    if (!ts) {
      return card(
        t("ov.tokenTitle"),
        h("div", { className: "qbot-ovEmpty" }, t("ov.tokenNotReady")),
        t("ov.tokenDesc")
      );
    }
    if (!ts.reported) {
      return card(
        t("ov.tokenTitle"),
        h("div", { className: "qbot-ovEmpty" }, t("ov.tokenUnreported")),
        t("ov.tokenDesc")
      );
    }
    const agg = ts.periods[tokenPeriod] ?? ZERO_TOKEN_AGG;
    const scopeAgg = (scope) => ts.scopes[scope]?.[tokenPeriod] ?? ZERO_TOKEN_AGG;
    const group = scopeAgg("group");
    const c2c = scopeAgg("c2c");
    const system = scopeAgg("system");
    const chatName = (c) => {
      if (c.scope === "group" && c.chatKey.startsWith("group:")) {
        return groupInfos[c.chatKey.slice(6)]?.group_name || c.chatKey || t("ov.unknownChat");
      }
      if (c.scope === "c2c") return c.chatKey.replace(/^c2c:/, "") || t("ov.unknownChat");
      if (c.chatKey === "system:schedule") return t("ov.tokenSysSchedule");
      if (c.chatKey === "system:legacy") return t("ov.tokenSysLegacy");
      return c.chatKey || t("ov.unknownChat");
    };
    const scopeLabel2 = (scope) => scope === "group" ? t("ov.scopeGroup") : scope === "c2c" ? t("ov.scopeDm") : t("ov.tokenSysLabel");
    const periods = [
      { id: "day", key: "ov.tokenPeriodDay" },
      { id: "month", key: "ov.tokenPeriodMonth" },
      { id: "all", key: "ov.tokenPeriodAll" }
    ];
    const body2 = h(
      "div",
      { className: "qbot-ovToken" },
      h(
        "div",
        { className: "qbot-ovRange qbot-ovTokenRange", role: "group", "aria-label": t("ov.tokenTitle") },
        periods.map((p) => h("button", {
          key: p.id,
          type: "button",
          className: `qbot-ovRangeBtn${tokenPeriod === p.id ? " is-active" : ""}`,
          "aria-pressed": tokenPeriod === p.id,
          onClick: () => setTokenPeriod(p.id)
        }, t(p.key)))
      ),
      h(
        "div",
        { className: "qbot-ovTokenFacts" },
        fact(t("ov.tokenTotal"), fmtTokens(agg.total)),
        fact(t("ov.tokenInput"), fmtTokens(agg.input)),
        fact(t("ov.tokenOutput"), fmtTokens(agg.output)),
        fact(t("ov.tokenCacheRead"), fmtTokens(agg.cacheRead)),
        fact(t("ov.tokenCacheWrite"), fmtTokens(agg.cacheWrite)),
        fact(t("ov.tokenReasoning"), fmtTokens(agg.reasoning)),
        fact(t("ov.tokenCalls"), String(agg.steps))
      ),
      h(
        "div",
        { className: "qbot-ovStackBlock" },
        h("span", { className: "qbot-ovStackTitle" }, t("ov.tokenByType")),
        stackedBar([
          { kind: "group", label: t("ov.tokenInput"), value: agg.input },
          { kind: "dm", label: t("ov.tokenOutput"), value: agg.output }
        ])
      ),
      h(
        "div",
        { className: "qbot-ovStackBlock" },
        h("span", { className: "qbot-ovStackTitle" }, t("ov.tokenByScope")),
        stackedBar([
          { kind: "group", label: t("ov.scopeGroup"), value: group.total },
          { kind: "dm", label: t("ov.scopeDm"), value: c2c.total },
          { kind: "proactive", label: t("ov.tokenSysLabel"), value: system.total }
        ])
      ),
      ts.chats.length ? h(
        "ol",
        { className: "qbot-ovTokenChats" },
        ts.chats.map((c) => {
          const a = c[tokenPeriod] ?? ZERO_TOKEN_AGG;
          return h(
            "li",
            { className: "qbot-ovTokenChat", key: c.chatKey },
            h("span", { className: "qbot-ovTokenChatName", title: c.chatKey }, chatName(c)),
            h("span", { className: "qbot-ovRankTag" }, scopeLabel2(c.scope)),
            h("span", {
              className: "qbot-ovTokenChatVal",
              title: `${t("ov.tokenInput")} ${a.input} · ${t("ov.tokenOutput")} ${a.output} · ${t("ov.tokenCacheRead")} ${a.cacheRead} · ${t("ov.tokenCacheWrite")} ${a.cacheWrite} · ${t("ov.tokenReasoning")} ${a.reasoning}`
            }, fmtTokens(a.total))
          );
        })
      ) : h("div", { className: "qbot-ovEmpty" }, t("ov.tokenEmpty"))
    );
    return card(t("ov.tokenTitle"), body2, t("ov.tokenDesc"));
  })();
  const wsState = String(bot?.ws?.state ?? "idle");
  const wsLabel = {
    idle: t("status.idle"),
    connecting: t("status.connectingShort"),
    connected: t("status.connected"),
    reconnecting: t("status.reconnecting"),
    closed: t("status.disconnectedShort"),
    error: t("status.error")
  }[wsState] ?? wsState;
  const lastConnect = bot?.ws?.lastConnectedAt ? new Date(Number(bot.ws.lastConnectedAt)).toLocaleString() : t("console.ovNever");
  const lastError = bot?.ws?.lastError ? String(bot.ws.lastError) : t("ov.none");
  const modelText = String(config.model ?? "").trim() || t("session.followDefaultModel");
  const quoteKey = QUOTE_LABEL_KEYS[String(config.quoteReply ?? "")] ?? "";
  const quoteText = quoteKey ? t(quoteKey) : String(config.quoteReply ?? t("ov.none"));
  const localeText = String(config.replyLocale ?? "zh") === "en" ? "English" : t("replyLocale.zh");
  const quota = Number(config.quotaPerDay ?? 0);
  const banned = Array.isArray(config.bannedWords) ? config.bannedWords.length : 0;
  const overrides = config.groupOverrides && typeof config.groupOverrides === "object" ? Object.keys(config.groupOverrides).length : 0;
  const onOffText = (v) => t(v ? "ov.enabled" : "ov.disabled");
  const fullReplyText = onOffText(Boolean(config.groupFullReply ?? true));
  const respondBotsText = onOffText(Boolean(config.respondToBots ?? false));
  const sk = archiveStorageKinds;
  const composeCard = card(
    t("ov.composeTitle"),
    h(
      "div",
      { className: "qbot-ovCompose" },
      h(
        "div",
        { className: "qbot-ovStackBlock" },
        h("span", { className: "qbot-ovStackTitle" }, t("ov.composeByKind")),
        stackedBar([
          { kind: "inbound", label: t("ov.kindInbound"), value: archiveKinds.inbound },
          { kind: "reply", label: t("ov.kindReply"), value: archiveKinds.reply },
          { kind: "proactive", label: t("ov.kindProactive"), value: archiveKinds.proactive }
        ])
      ),
      h(
        "div",
        { className: "qbot-ovStackBlock" },
        h("span", { className: "qbot-ovStackTitle" }, t("ov.composeByScope")),
        stackedBar([
          { kind: "group", label: t("ov.scopeGroupMsgs"), value: archiveScopes.group },
          { kind: "dm", label: t("ov.scopeDmMsgs"), value: archiveScopes.c2c }
        ])
      ),
      h(
        "div",
        { className: "qbot-ovStackBlock" },
        h("span", { className: "qbot-ovStackTitle" }, t("ov.composeByStorage")),
        stackedBar([
          { kind: "inbound", label: t("ov.storageMessages"), value: sk.messages },
          { kind: "reply", label: t("ov.storageImages"), value: sk.images },
          { kind: "dm", label: t("ov.storageVideos"), value: sk.videos },
          { kind: "proactive", label: t("ov.storageFiles"), value: sk.files }
        ], fmtBytes)
      ),
      h(
        "div",
        { className: "qbot-ovCardFacts" },
        fact(t("ov.archiveBytes"), fmtBytes(archiveBytes)),
        fact(t("ov.archiveFiles"), String(archiveFiles))
      )
    ),
    t("ov.composeDesc")
  );
  return h(
    "div",
    { className: "qbot-ovPane" },
    h(
      "div",
      { className: "qbot-consoleMetricGrid qbot-ovMetricGrid" },
      metric(t("ov.today"), today, "", fmt("ov.totalSub", String(counters.received ?? 0))),
      metric(t("stats.passive"), passive, "success", fmt("console.ovShare", replyShare(passive))),
      metric(t("stats.proactive"), proactive, "", fmt("console.ovShare", replyShare(proactive))),
      metric(t("stats.pendingQueue"), pending, pending > 0 ? "warning" : "", pending > 0 ? t("console.ovWaiting") : t("console.ovClear")),
      metric(t("ov.sessionsActive"), boundSessions, "", fmt("ov.sessionsSub", String(counters.sessions ?? 0))),
      metric(t("ov.buffered"), bufferedTotal, "", fmt("ov.bufferGroups", String(buffers.length))),
      metric(t("ov.archiveTotal"), archiveTotal, "", fmt("ov.archiveSub", String(archiveChats))),
      metric(t("ov.scheduleTotal"), scheduleTotal, "", fmt("ov.scheduleSub", String(scheduleEnabled)))
    ),
    h(
      "div",
      { className: "qbot-consoleChart qbot-ovTrendCard" },
      h(
        "div",
        { className: "qbot-ovChartHead" },
        h(
          "div",
          null,
          h("strong", null, t("ov.chartTitle")),
          h("span", null, total > 0 ? fmt("ov.rangeTotal", rangeLabel, String(total)) : t("ov.empty"))
        ),
        h(
          "div",
          { className: "qbot-ovRange", role: "group", "aria-label": t("ov.chartTitle") },
          RANGES.map((r) => h("button", {
            key: r.id,
            type: "button",
            className: `qbot-ovRangeBtn${range === r.id ? " is-active" : ""}`,
            "aria-pressed": range === r.id,
            onClick: () => setRange(r.id)
          }, t(r.key)))
        )
      ),
      h(TrendChart, { points, range, key: range }),
      h(
        "div",
        { className: "qbot-ovChartStats" },
        fact(t("ov.avg"), String(avg)),
        fact(t("ov.peak"), fmt("ov.peakAt", peak.label, String(peak.value))),
        fact(t("ov.today"), String(today)),
        fact(
          t("ov.vsYesterday"),
          delta > 0 ? fmt("ov.up", String(delta)) : delta < 0 ? fmt("ov.down", String(-delta)) : t("ov.flat"),
          delta > 0 ? "success" : delta < 0 ? "error" : ""
        )
      )
    ),
    h(
      "div",
      { className: "qbot-ovCards" },
      card(
        t("ov.runtime"),
        h(
          "div",
          { className: "qbot-ovCardFacts" },
          fact(t("console.ovConnect"), wsLabel, wsState === "connected" ? "success" : wsState === "error" || wsState === "closed" ? "error" : ""),
          fact(t("console.ovLastConnect"), lastConnect),
          fact(t("ov.appId"), bot?.appIdMasked ?? "—"),
          fact(t("ov.status"), bot?.enabled ? t("ov.enabled") : t("ov.disabled"), bot?.enabled ? "success" : "error"),
          fact(t("ov.botRole"), bot?.primary ? t("ov.primaryBot") : t("ov.secondaryBot")),
          fact(t("console.ovGroups"), String(groupCount)),
          fact(t("stats.errors"), String(errors), errors > 0 ? "error" : ""),
          fact(t("ov.lastError"), lastError, bot?.ws?.lastError ? "error" : "")
        )
      ),
      card(
        t("ov.config"),
        h(
          "div",
          { className: "qbot-ovCardFacts" },
          fact(t("session.model"), modelText),
          fact(t("policy.quoteScope"), quoteText),
          fact(t("replyLocale.labelShort"), localeText),
          fact(t("quota.daily"), quota > 0 ? String(quota) : t("quota.unlimitedZero")),
          fact(t("feature.bannedWords"), banned > 0 ? fmt("ov.bannedCount", String(banned)) : t("ov.none")),
          fact(t("group.title"), overrides > 0 ? fmt("ov.overrideCount", String(overrides)) : t("ov.none")),
          fact(t("policy.fullGroupReply"), fullReplyText),
          fact(t("policy.respondBots"), respondBotsText)
        )
      )
    ),
    h(
      "div",
      { className: "qbot-ovCards" },
      composeCard,
      rankCard
    ),
    h("div", { className: "qbot-ovTokenRow" }, tokenCard)
  );
}

// src/client/views/memory-manager.tsx
var React17 = __toESM(require("react"), 1);
var scopeLabel = (chatKey2) => {
  if (chatKey2.startsWith("group:")) return t("ov.scopeGroup");
  if (chatKey2.startsWith("c2c:")) return t("ov.scopeDm");
  return chatKey2.split(":")[0] || t("ov.unknownChat");
};
function MemoryManager(props) {
  const { rpcCall, appId, groups, overrideIds, onNotify } = props;
  const [chats, setChats] = React17.useState([]);
  const [loading, setLoading] = React17.useState(true);
  const [query, setQuery] = React17.useState("");
  const [selected, setSelected] = React17.useState("");
  const [entries, setEntries] = React17.useState([]);
  const [entryLoading, setEntryLoading] = React17.useState(false);
  const [form, setForm] = React17.useState(null);
  const [formText, setFormText] = React17.useState("");
  const [userNames, setUserNames] = React17.useState({});
  const [chatNames, setChatNames] = React17.useState({});
  const [renameKey, setRenameKey] = React17.useState("");
  const [renameText, setRenameText] = React17.useState("");
  const groupsKey = (groups ?? []).join("\0");
  const overrideKey = (overrideIds ?? []).join("\0");
  const loadChats = React17.useCallback(async () => {
    setLoading(true);
    try {
      const res = await rpcCall("memory.chats");
      const remembered = res.ok ? val(res)?.chats ?? [] : [];
      const configIds = [...groups ?? [], ...overrideIds ?? []].filter((id) => id && id !== "*");
      let archiveIds = [];
      if (appId) {
        try {
          const ar = await rpcCall("platform.archiveChats", { appId });
          if (ar.ok) {
            archiveIds = (val(ar)?.chats ?? []).filter((c) => c.scope === "group" && c.openid).map((c) => c.openid);
          }
        } catch {
        }
      }
      const seen = new Set(remembered.map((c) => c.chatKey));
      const extras = [.../* @__PURE__ */ new Set([...configIds, ...archiveIds])].filter((id) => !seen.has(`group:${id}`)).map((id) => ({ chatKey: `group:${id}`, count: 0 }));
      setChats([...remembered, ...extras]);
    } finally {
      setLoading(false);
    }
  }, [rpcCall, appId, groupsKey, overrideKey]);
  React17.useEffect(() => {
    void loadChats();
  }, [loadChats]);
  React17.useEffect(() => {
    let alive = true;
    void rpcCall("memory.names").then((res) => {
      if (alive && res.ok) setChatNames(val(res)?.names ?? {});
    }).catch(() => void 0);
    return () => {
      alive = false;
    };
  }, [rpcCall]);
  const loadEntries = React17.useCallback(async (chatKey2) => {
    if (!chatKey2) {
      setEntries([]);
      return;
    }
    setEntryLoading(true);
    try {
      const res = await rpcCall("memory.list", { chatKey: chatKey2 });
      if (res.ok) setEntries(val(res)?.entries ?? []);
      else setEntries([]);
    } finally {
      setEntryLoading(false);
    }
  }, [rpcCall]);
  React17.useEffect(() => {
    setForm(null);
    setFormText("");
    void loadEntries(selected);
  }, [selected, loadEntries]);
  const groupIds = React17.useMemo(
    () => chats.filter((c) => c.chatKey.startsWith("group:")).map((c) => c.chatKey.slice(6)),
    [chats]
  );
  const groupInfos = useGroupInfos(rpcCall, appId, groupIds);
  const dmIdsKey = React17.useMemo(
    () => [...new Set(chats.filter((c) => c.chatKey.startsWith("c2c:")).map((c) => c.chatKey.slice(4)))].slice(0, 30).join("\0"),
    [chats]
  );
  React17.useEffect(() => {
    const ids = dmIdsKey ? dmIdsKey.split("\0") : [];
    const missing = ids.filter((id) => !userNames[id]);
    if (!missing.length) return;
    let alive = true;
    void Promise.resolve(rpcCall("platform.userInfo", { ...appId ? { appId } : {}, openids: missing })).then((res) => {
      if (!alive || !res.ok) return;
      const users = val(res)?.users ?? {};
      setUserNames((prev) => ({ ...prev, ...Object.fromEntries(missing.map((id) => [id, users[id]?.name ?? ""])) }));
    }).catch(() => void 0);
    return () => {
      alive = false;
    };
  }, [dmIdsKey, rpcCall, appId]);
  const chatName = (chatKey2) => {
    if (chatNames[chatKey2]) return chatNames[chatKey2];
    if (chatKey2.startsWith("group:")) {
      const openid = chatKey2.slice(6);
      return groupInfos[openid]?.group_name || openid;
    }
    if (chatKey2.startsWith("c2c:")) {
      const openid = chatKey2.slice(4);
      return userNames[openid] || openid;
    }
    return chatKey2;
  };
  const saveRename = async (chatKey2) => {
    const res = await rpcCall("memory.setName", { chatKey: chatKey2, name: renameText });
    if (res.ok) {
      setChatNames(val(res)?.names ?? {});
      onNotify(t("mem.nameSaved"));
    } else {
      onNotify(String(res.error ?? t("common.operationFailed")), "error");
      return;
    }
    setRenameKey("");
    setRenameText("");
  };
  const filtered = React17.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return chats;
    return chats.filter((c) => c.chatKey.toLowerCase().includes(q) || chatName(c.chatKey).toLowerCase().includes(q) || scopeLabel(c.chatKey).toLowerCase().includes(q));
  }, [chats, query, groupInfos, userNames, chatNames]);
  const groupChats = filtered.filter((c) => c.chatKey.startsWith("group:"));
  const dmChats = filtered.filter((c) => !c.chatKey.startsWith("group:"));
  const orderedEntries = React17.useMemo(
    () => entries.map((entry, index) => ({ entry, index })).reverse(),
    [entries]
  );
  const chatRow = (c) => renameKey === c.chatKey ? h(
    "div",
    { className: "qbot-memChatRow is-renaming", key: c.chatKey },
    h("input", {
      className: "qbot-settingInput qbot-memRenameInput",
      type: "text",
      value: renameText,
      placeholder: t("mem.namePlaceholder"),
      "aria-label": t("mem.namePlaceholder"),
      onChange: (e) => setRenameText(String(e?.target?.value ?? "")),
      onKeyDown: (e) => {
        if (e?.key === "Enter") void saveRename(c.chatKey);
        if (e?.key === "Escape") {
          setRenameKey("");
          setRenameText("");
        }
      }
    }),
    h("button", {
      className: "qbot-btn qbot-btnPrimary qbot-memRenameBtn",
      type: "button",
      onClick: () => void saveRename(c.chatKey)
    }, t("common.save")),
    h("button", {
      className: "qbot-btn qbot-memRenameBtn",
      type: "button",
      onClick: () => {
        setRenameKey("");
        setRenameText("");
      }
    }, t("common.cancel"))
  ) : h(
    "div",
    {
      key: c.chatKey,
      className: `qbot-memChatRow${selected === c.chatKey ? " is-active" : ""}`
    },
    h(
      "button",
      {
        className: "qbot-memChatMain",
        type: "button",
        onClick: () => setSelected(c.chatKey)
      },
      h("span", { className: "qbot-memScopeTag" }, scopeLabel(c.chatKey)),
      h("span", { className: "qbot-memChatName", title: c.chatKey }, chatName(c.chatKey)),
      h("span", { className: "qbot-memChatCount" }, String(c.count))
    ),
    h("button", {
      className: "qbot-memChatRename",
      type: "button",
      title: t("mem.setNameBtn"),
      "aria-label": t("mem.setNameBtn"),
      onClick: () => {
        setRenameKey(c.chatKey);
        setRenameText(chatNames[c.chatKey] ?? "");
      }
    }, "✎")
  );
  const section2 = (title, list) => h(
    "div",
    { className: "qbot-memSection" },
    h(
      "div",
      { className: "qbot-memSectionHead" },
      h("span", null, title),
      h("span", { className: "qbot-memSectionCount" }, String(list.length))
    ),
    list.map(chatRow)
  );
  const editor = (key) => h(
    "div",
    { className: "qbot-memEditor", key },
    h("textarea", {
      className: "qbot-textarea",
      rows: 2,
      value: formText,
      placeholder: t("mem.editPlaceholder"),
      "aria-label": t("mem.editPlaceholder"),
      onChange: (e) => setFormText(String(e?.target?.value ?? ""))
    }),
    h(
      "div",
      { className: "qbot-memEditorFoot" },
      h("span", { className: "qbot-ovHint" }, t("mem.editHint")),
      h("button", {
        className: "qbot-btn",
        type: "button",
        onClick: () => {
          setForm(null);
          setFormText("");
        }
      }, t("common.cancel")),
      h("button", {
        className: "qbot-btn qbot-btnPrimary",
        type: "button",
        onClick: () => void saveForm()
      }, t("common.save"))
    )
  );
  const startAdd = () => {
    if (!selected) return;
    setForm({ mode: "add" });
    setFormText("");
  };
  const startEdit = (index) => {
    setForm({ mode: "edit", index });
    setFormText(entries[index]?.text ?? "");
  };
  const saveForm = async () => {
    if (!selected || !form) return;
    const text = formText.trim();
    if (!text) {
      onNotify(t("mem.emptyText"), "error");
      return;
    }
    const res = form.mode === "add" ? await rpcCall("memory.add", { chatKey: selected, text }) : await rpcCall("memory.update", { chatKey: selected, index: form.index, text });
    if (res.ok) {
      onNotify(t(form.mode === "add" ? "mem.added" : "mem.updated"));
      setForm(null);
      setFormText("");
      await Promise.all([loadEntries(selected), loadChats()]);
    } else {
      onNotify(String(res.error ?? t("common.operationFailed")), "error");
    }
  };
  const removeEntry = async (index) => {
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
      onNotify(fmt("mem.cleared", String(val(res)?.removed ?? 0)));
      setForm(null);
      setFormText("");
      setEntries([]);
      await loadChats();
    } else {
      onNotify(String(res.error ?? t("common.operationFailed")), "error");
    }
  };
  return h(
    "div",
    { className: "qbot-memPane" },
    h(
      "div",
      { className: "qbot-memHead" },
      h("h3", null, t("mem.title")),
      h("p", { className: "qbot-ovHint" }, t("mem.hint")),
      h(
        "div",
        { className: "qbot-memSearch" },
        h("input", {
          className: "qbot-settingInput",
          type: "search",
          value: query,
          placeholder: t("mem.searchPlaceholder"),
          onChange: (e) => setQuery(String(e?.target?.value ?? "")),
          "aria-label": t("mem.searchPlaceholder")
        })
      )
    ),
    h(
      "div",
      { className: "qbot-memBody" },
      h(
        "div",
        { className: "qbot-memList" },
        loading ? h("div", { className: "qbot-ovEmpty" }, t("common.loading")) : filtered.length ? h(
          "div",
          { className: "qbot-memSections" },
          groupChats.length ? section2(fmt("mem.groupSection", String(groupChats.length)), groupChats) : null,
          dmChats.length ? section2(fmt("mem.dmSection", String(dmChats.length)), dmChats) : null
        ) : h("div", { className: "qbot-ovEmpty" }, t("mem.empty"))
      ),
      h(
        "div",
        { className: "qbot-memDetail" },
        !selected ? h("div", { className: "qbot-ovEmpty" }, t("mem.pickChat")) : h(
          "div",
          { className: "qbot-memDetailInner" },
          h(
            "div",
            { className: "qbot-memDetailHead" },
            h("span", { className: "qbot-memScopeTag" }, scopeLabel(selected)),
            h("strong", { title: selected }, chatName(selected)),
            h("span", { className: "qbot-ovHint" }, fmt("mem.entryCount", String(entries.length))),
            h(
              "div",
              { className: "qbot-memDetailOps" },
              h("button", {
                className: "qbot-btn qbot-btnPrimary",
                type: "button",
                onClick: startAdd,
                disabled: entryLoading || form?.mode === "add"
              }, t("mem.addBtn")),
              h("button", {
                className: "qbot-btn qbot-btnDanger",
                type: "button",
                onClick: () => void clearChat(),
                disabled: entryLoading || !entries.length
              }, t("mem.clearBtn"))
            )
          ),
          entryLoading ? h("div", { className: "qbot-ovEmpty" }, t("common.loading")) : h(
            "div",
            { className: "qbot-memDetailBody" },
            form?.mode === "add" ? editor("mem-add") : null,
            orderedEntries.length ? h(
              "ol",
              { className: "qbot-memEntries" },
              orderedEntries.map(({ entry: e, index: i }) => form?.mode === "edit" && form.index === i ? h("li", { className: "qbot-memEntry is-editing", key: `${i}-${e.text}` }, editor(`mem-edit-${i}`)) : h(
                "li",
                { className: "qbot-memEntry", key: `${i}-${e.text}` },
                h("span", { className: "qbot-memEntryText" }, e.text),
                h(
                  "div",
                  { className: "qbot-memEntryOps" },
                  h("button", {
                    className: "qbot-memEntryEdit",
                    type: "button",
                    title: t("mem.editBtn"),
                    "aria-label": t("mem.editBtn"),
                    onClick: () => startEdit(i)
                  }, "✎"),
                  h("button", {
                    className: "qbot-memEntryDel",
                    type: "button",
                    title: t("mem.removeBtn"),
                    "aria-label": t("mem.removeBtn"),
                    onClick: () => void removeEntry(i)
                  }, "×")
                )
              ))
            ) : form?.mode === "add" ? null : h("div", { className: "qbot-ovEmpty" }, t("mem.noEntries"))
          )
        )
      )
    )
  );
}

// src/client/views/scan-connect.tsx
var React18 = __toESM(require("react"), 1);
var QR_TTL_MS = 3 * 6e4;
var QR_POLL_MS = 2e3;
var STATUS_POLL_MS = 5e3;
var WS_LABEL_KEYS = {
  idle: "status.idle",
  connecting: "status.connectingShort",
  connected: "status.connected",
  reconnecting: "status.reconnecting",
  closed: "status.disconnectedShort",
  error: "status.error"
};
function wsTone(state) {
  if (state === "connected") return "success";
  if (state === "error" || state === "closed") return "error";
  if (state === "connecting" || state === "reconnecting") return "warning";
  return "neutral";
}
function ScanConnectSection(props) {
  const { rpcCall } = props;
  const [data, setData] = React18.useState(null);
  const [readError, setReadError] = React18.useState("");
  const [actionError, setActionError] = React18.useState("");
  const [qr, setQr] = React18.useState(null);
  const [now, setNow] = React18.useState(() => Date.now());
  const [receipt, setReceipt] = React18.useState("");
  const [addOpen, setAddOpen] = React18.useState(false);
  const [tab, setTab] = React18.useState("qr");
  const [manual, setManual] = React18.useState({ appId: "", appSecret: "" });
  const [saving, setSaving] = React18.useState(false);
  const refresh = React18.useCallback(async () => {
    try {
      const res = await rpcCall("status");
      if (res.ok) {
        setData(val(res) ?? null);
        setReadError("");
      } else {
        setReadError(errText(res.error) || t("common.statusReadFailed"));
      }
    } catch (error) {
      setReadError(error instanceof Error ? error.message : String(error));
    }
  }, [rpcCall]);
  React18.useEffect(() => {
    void refresh();
    const timer = setInterval(() => void refresh(), STATUS_POLL_MS);
    return () => clearInterval(timer);
  }, [refresh]);
  const qrPending = qr?.status === "pending";
  React18.useEffect(() => {
    if (!qrPending) return void 0;
    const timer = setInterval(() => setNow(Date.now()), 1e3);
    return () => clearInterval(timer);
  }, [qrPending]);
  React18.useEffect(() => {
    if (!qrPending) return void 0;
    let alive = true;
    const timer = setInterval(() => {
      void (async () => {
        const res = await rpcCall("qr.state");
        if (!alive || !res.ok) return;
        const snap = val(res);
        if (!snap) return;
        setQr(snap);
        if (snap.status !== "success") return;
        setReceipt(fmt("notice.qrLinked", snap.appId ?? ""));
        setAddOpen(false);
        await refresh();
      })();
    }, QR_POLL_MS);
    return () => {
      alive = false;
      clearInterval(timer);
    };
  }, [qrPending, rpcCall, refresh]);
  const openAdd = () => {
    setReceipt("");
    setActionError("");
    setAddOpen(true);
  };
  const startQr = async () => {
    setReceipt("");
    setActionError("");
    setNow(Date.now());
    const res = await rpcCall("qr.start");
    setQr(res.ok ? val(res) : { status: "failure", error: errText(res.error) });
  };
  const cancelQr = async () => {
    const res = await rpcCall("qr.cancel");
    setQr(res.ok ? val(res) : null);
  };
  const saveManual = async () => {
    const appId = manual.appId.trim();
    const appSecret = manual.appSecret.trim();
    setReceipt("");
    setActionError("");
    if (!appId || !appSecret) {
      setActionError(t("sec.credsRequired"));
      return;
    }
    setSaving(true);
    try {
      const res = await rpcCall("credentials.save", { appId, appSecret });
      if (!res.ok) {
        setActionError(errText(res.error));
        return;
      }
      setManual({ appId: "", appSecret: "" });
      setReceipt(fmt("notice.credentialsSaved", appId));
      setAddOpen(false);
      await refresh();
    } finally {
      setSaving(false);
    }
  };
  const removeBot = async (bot) => {
    setActionError("");
    setReceipt("");
    if (!await confirmDlg({ message: fmt("conn.removeConfirm", bot.appIdMasked), danger: true })) return;
    const res = await rpcCall("bots.remove", { appId: bot.appId });
    if (!res.ok) {
      setActionError(errText(res.error));
      return;
    }
    await refresh();
  };
  const bots = data?.bots ?? [];
  const showAdd = addOpen || bots.length === 0;
  const fact = (label, value, tone) => h(
    "div",
    { className: "qbot-secFact", key: label, "data-tone": tone },
    h("span", null, label),
    h("strong", { title: value }, value)
  );
  const botCard = (bot) => {
    const wsState = String(bot.ws?.state ?? "idle");
    const tone = bot.enabled ? wsTone(wsState) : "neutral";
    const text = bot.enabled ? t(WS_LABEL_KEYS[wsState] ?? wsState) : t("status.disabled");
    return h(
      "article",
      { className: "qbot-secBot", key: bot.appId },
      h(
        "div",
        { className: "qbot-secBotHead" },
        StateLabel({ tone, text }),
        bot.primary ? h("span", { className: "qbot-secBotRole" }, t("status.primaryBot")) : null
      ),
      h(
        "div",
        { className: "qbot-secFacts" },
        fact(t("ov.appId"), bot.appIdMasked),
        fact(
          t("console.ovLastConnect"),
          bot.ws?.lastConnectedAt ? formatTime(bot.ws.lastConnectedAt) : t("console.ovNever")
        ),
        bot.ws?.lastError ? fact(t("sec.lastError"), String(bot.ws.lastError), "error") : null
      ),
      h(
        "div",
        { className: "qbot-secBotFoot" },
        h("button", {
          className: "qbot-btn qbot-btnDanger",
          type: "button",
          title: t("conn.removeHint"),
          onClick: () => void removeBot(bot)
        }, t("common.delete"))
      )
    );
  };
  const qrRemaining = qrPending && qr?.expiresAt ? Math.max(0, qr.expiresAt - now) : 0;
  const qrProgress = Math.round(Math.min(1, qrRemaining / QR_TTL_MS) * 100);
  const qrRefreshing = Boolean(qrPending && !qr?.qrCodeDataUrl);
  const qrStatusText = qr?.status === "success" ? t("qr.linked") : qr?.status === "failure" ? t("qr.failed") : qrRefreshing ? t("qr.refreshing") : qrPending ? t("qr.waitingScan") : t("qr.notGenerated");
  const qrStatusTone = qr?.status === "success" ? "success" : qr?.status === "failure" ? "error" : qrPending ? "warning" : "neutral";
  const qrPane = h(
    "div",
    { className: "qbot-qrColumn", key: "qr-pane" },
    h(
      "div",
      { className: "qbot-qrFrame" },
      qr?.qrCodeDataUrl ? h("img", { src: qr.qrCodeDataUrl, alt: t("qr.alt") }) : h(
        "div",
        { className: "qbot-qrPlaceholder" },
        h("span", { className: "qbot-qrPlaceholderIcon", "aria-hidden": "true" }, h(QqLogoGlyph)),
        h("strong", null, qrRefreshing ? t("qr.refreshingNow") : t("qr.noQrYet")),
        h(
          "span",
          { className: "qbot-qrPlaceholderHint" },
          qrRefreshing ? t("qr.soonNewQr") : t("qr.clickGenerate")
        )
      )
    ),
    h(
      "div",
      { className: "qbot-countdown" },
      h(
        "div",
        { className: "qbot-countdownTop" },
        h("span", null, t("qr.validFor")),
        h("strong", null, qrPending && qr?.qrCodeDataUrl ? formatRemaining(qrRemaining) : "--:--")
      ),
      h("div", {
        className: "qbot-progress",
        style: { "--qbot-progress": `${qrProgress}%` }
      }, h("span"))
    )
  );
  const manualPane = h(
    "div",
    { className: "qbot-secManual", key: "manual-pane" },
    h("p", { className: "qbot-hint" }, t("manual.intro")),
    h(
      "div",
      { className: "qbot-credentialForm qbot-secForm" },
      Field({ label: "AppID" }, TextInput({
        value: manual.appId,
        placeholder: t("manual.appIdPlaceholder"),
        autoComplete: "off",
        spellCheck: false,
        onChange: (ev) => setManual({ ...manual, appId: ev.target.value })
      })),
      Field({ label: "AppSecret" }, TextInput({
        type: "password",
        value: manual.appSecret,
        placeholder: t("manual.appSecretPlaceholder"),
        autoComplete: "off",
        onChange: (ev) => setManual({ ...manual, appSecret: ev.target.value })
      }))
    )
  );
  const tabButton = (id, label) => h("button", {
    key: id,
    type: "button",
    role: "tab",
    "aria-selected": tab === id,
    onClick: () => {
      setTab(id);
      setActionError("");
    }
  }, label);
  const addActions = h(
    "div",
    { className: "qbot-qrActions", key: "actions" },
    tab === "qr" ? [
      h("button", {
        key: "gen",
        className: "qbot-btn qbot-btnPrimary",
        type: "button",
        onClick: () => void startQr()
      }, qrPending ? t("qr.regenerate") : t("qr.generate")),
      qrPending ? h("button", { key: "cancel", className: "qbot-btn", type: "button", onClick: () => void cancelQr() }, t("qr.cancelScan")) : null
    ] : h("button", {
      key: "save",
      className: "qbot-btn qbot-btnPrimary",
      type: "button",
      disabled: saving,
      onClick: () => void saveManual()
    }, t("manual.saveAndEnable")),
    // 有机器人时这张卡片是「按需展开」的，收起入口必须给，否则只能刷新页面才能收。
    bots.length > 0 ? h("button", { key: "collapse", className: "qbot-btn", type: "button", onClick: () => setAddOpen(false) }, t("sec.collapseAdd")) : null
  );
  const addCard = h(
    "section",
    { className: "qbot-secCard", key: "add" },
    h(
      "div",
      { className: "qbot-secCardHead" },
      h("strong", null, t("sec.addBot")),
      tab === "qr" ? StateLabel({ tone: qrStatusTone, text: qrStatusText }) : null
    ),
    h(
      "div",
      { className: "qbot-secCardBody" },
      h(
        "div",
        { className: "qbot-segTabs", role: "tablist" },
        tabButton("qr", t("qr.tabScan")),
        tabButton("manual", t("qr.tabManual"))
      ),
      tab === "qr" ? qrPane : manualPane,
      tab === "qr" && qr?.status === "failure" ? h("p", { className: "qbot-secError" }, qr.error ?? t("qr.failed")) : null,
      addActions,
      tab === "qr" ? h("p", { className: "qbot-hint" }, t("qr.note1")) : null,
      // 手动填写只留「凭据不校验」这一条：IP 白名单那套说明在设置页太吵（工作台添加页仍有全文）。
      tab === "manual" ? h("p", { className: "qbot-hint" }, t("manual.note2")) : null,
      // 还没有机器人时，先答一句「扫完会发生什么」。
      tab === "qr" && bots.length === 0 ? h("p", { className: "qbot-hint" }, t("sec.emptyHint")) : null
    )
  );
  return h(
    "section",
    { className: "qbot-sec", "aria-label": t("app.settingsTitle") },
    h(
      "header",
      { className: "qbot-secHead" },
      h(
        "div",
        { className: "qbot-secHeadText" },
        h("h2", null, t("app.title")),
        h("p", null, t("app.subtitle"))
      ),
      // 添加卡片已经展开时按钮没有意义，收起来（等价于「已就位」）。
      showAdd ? null : h("button", {
        className: "qbot-btn qbot-btnPrimary",
        type: "button",
        onClick: openAdd
      }, t("sec.addBot"))
    ),
    receipt ? h("p", { className: "qbot-secLinked" }, receipt) : null,
    actionError ? h("p", { className: "qbot-secError", role: "alert" }, actionError) : null,
    readError ? h("p", { className: "qbot-secError", role: "alert" }, readError) : null,
    bots.length > 0 ? h("div", { className: "qbot-secBots" }, bots.map(botCard)) : null,
    showAdd ? addCard : null,
    // 删除确认框：本分区自带一份（工作台那份在主区，设置面板里拿不到）。
    h(ConfirmHost, { key: "confirm" })
  );
}

// src/client/schedule-manager.tsx
var React21 = __toESM(require("react"), 1);
var import_react_dom4 = require("react-dom");

// src/client/cron-picker.tsx
var React19 = __toESM(require("react"), 1);
var import_react_dom3 = require("react-dom");
var MENU_MAX2 = 320;
var MENU_GAP2 = 4;
function cronPresets() {
  return [
    { expr: "*/5 * * * *", label: t("sched.cron.every5") },
    { expr: "0 * * * *", label: t("sched.cron.hourly") },
    { expr: "0 9 * * *", label: t("sched.cron.daily9") },
    { expr: "0 9 * * 1-5", label: t("sched.cron.weekdays9") },
    { expr: "0 9 * * 1", label: t("sched.cron.monday9") },
    { expr: "0 9 1 * *", label: t("sched.cron.monthly1") },
    { expr: "0 9-18 * * 1-5", label: t("sched.cron.workHours") }
  ];
}
function CronInput(props) {
  const { value, onChange, placeholder, ariaLabel } = props;
  const [open, setOpen] = React19.useState(false);
  const inputRef = React19.useRef(null);
  const menuRef = React19.useRef(null);
  const [pos, setPos] = React19.useState({
    left: 0,
    top: 0,
    width: 0,
    placement: "bottom"
  });
  const placeMenu = React19.useCallback(() => {
    const input = inputRef.current;
    if (!input) return;
    const r = input.getBoundingClientRect();
    const spaceBelow = window.innerHeight - r.bottom;
    const placement = spaceBelow < Math.min(MENU_MAX2, 180) + MENU_GAP2 && r.top > spaceBelow ? "top" : "bottom";
    setPos({
      left: r.left,
      top: placement === "bottom" ? r.bottom + MENU_GAP2 : r.top - MENU_GAP2,
      width: r.width,
      placement
    });
  }, []);
  const openMenu = React19.useCallback(() => {
    placeMenu();
    setOpen(true);
  }, [placeMenu]);
  React19.useEffect(() => {
    if (!open) return;
    placeMenu();
    const onDoc = (e) => {
      const target = e.target;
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
  }, [open, placeMenu]);
  const q = value.trim().toLowerCase();
  const isFullExpression = q.split(/\s+/).length === 5;
  const presets = cronPresets();
  const shown = isFullExpression || !q ? presets : presets.filter((p) => p.expr.toLowerCase().includes(q) || p.label.toLowerCase().includes(q));
  const menuStyle = {
    left: pos.left,
    width: pos.width,
    maxHeight: MENU_MAX2,
    ...pos.placement === "bottom" ? { top: pos.top } : { bottom: window.innerHeight - pos.top }
  };
  const syntax = [
    { code: "*", label: t("sched.cron.any") },
    { code: "*/n", label: t("sched.cron.step") },
    { code: "a-b", label: t("sched.cron.range") },
    { code: "a,b", label: t("sched.cron.list") }
  ];
  const fields = [
    { label: t("sched.cron.fieldMinute"), range: "0–59" },
    { label: t("sched.cron.fieldHour"), range: "0–23" },
    { label: t("sched.cron.fieldDay"), range: "1–31" },
    { label: t("sched.cron.fieldMonth"), range: "1–12" },
    { label: t("sched.cron.fieldWeek"), range: "0–7" }
  ];
  return h(
    React19.Fragment,
    null,
    h(
      "div",
      { className: "qbot-cronPicker" },
      h("input", {
        ref: inputRef,
        className: "qbot-input qbot-mono",
        value,
        placeholder: placeholder ?? "0 9 * * 1-5",
        autoComplete: "off",
        role: "combobox",
        "aria-expanded": open ? "true" : "false",
        "aria-label": ariaLabel ?? t("sched.form.cron"),
        onFocus: openMenu,
        onBlur: () => setOpen(false),
        onKeyDown: (ev) => {
          if (ev.key === "Escape") setOpen(false);
        },
        onChange: (ev) => {
          openMenu();
          onChange(ev.target.value);
        }
      })
    ),
    open ? (0, import_react_dom3.createPortal)(
      h(
        "div",
        {
          ref: menuRef,
          className: `qbot-cronMenu is-${pos.placement}`,
          role: "listbox",
          "aria-label": t("sched.cron.menuTitle"),
          style: menuStyle,
          // 点候选项 / 滚动条时保住输入框焦点，避免 blur 先于 click 关闭菜单。
          onMouseDown: (ev) => ev.preventDefault()
        },
        h(
          "div",
          { className: "qbot-cronMenuHead" },
          h("span", { className: "qbot-cronMenuTitle" }, t("sched.cron.menuTitle")),
          h("span", { className: "qbot-cronMenuHint" }, t("sched.cron.menuHint"))
        ),
        h(
          "div",
          { className: "qbot-cronFields" },
          fields.map(
            (f) => h("span", { key: f.label, className: "qbot-cronField" }, `${f.label} ${f.range}`)
          )
        ),
        h(
          "div",
          { className: "qbot-cronSyntax" },
          syntax.map(
            (s) => h(
              "span",
              { key: s.code, className: "qbot-cronSyntaxItem" },
              h("code", { className: "qbot-cronSyntaxCode" }, s.code),
              h("span", null, s.label)
            )
          )
        ),
        h("div", { className: "qbot-cronGroupTitle" }, t("sched.cron.presets")),
        shown.length === 0 ? h("div", { className: "qbot-cronEmpty" }, t("sched.cron.noMatch")) : shown.map(
          (p) => h(
            "button",
            {
              key: p.expr,
              type: "button",
              role: "option",
              "aria-selected": p.expr === value.trim(),
              className: `qbot-cronOption${p.expr === value.trim() ? " is-current" : ""}`,
              onClick: () => {
                onChange(p.expr);
                setOpen(false);
              }
            },
            h("span", { className: "qbot-cronExpr" }, p.expr),
            h("span", { className: "qbot-cronDesc" }, p.label)
          )
        )
      ),
      document.body
    ) : null
  );
}

// src/client/group-join.ts
var React20 = __toESM(require("react"), 1);
var LS_KEY = "dsh-qqbot.joinTimes";
function loadPersisted() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return {};
    const obj = JSON.parse(raw);
    return obj && typeof obj === "object" ? obj : {};
  } catch {
    return {};
  }
}
var JOIN_CACHE = new Map(Object.entries(loadPersisted()));
function persistJoined() {
  try {
    const obj = {};
    for (const [k, v] of JOIN_CACHE) if (v) obj[k] = v;
    localStorage.setItem(LS_KEY, JSON.stringify(obj));
  } catch {
  }
}
var joinCacheKey = (appId, openid) => `${appId}:${openid}`;
function useGroupJoinTimes(rpcCall, appId, ids, limit = 30) {
  const [map, setMap] = React20.useState(() => {
    const next = {};
    for (const id of ids) {
      const t2 = JOIN_CACHE.get(joinCacheKey(appId, id));
      if (t2) next[id] = t2;
    }
    return next;
  });
  const idsKey = ids.join("\0");
  React20.useEffect(() => {
    let alive = true;
    const collect = () => {
      const next = {};
      for (const id of ids) {
        const t2 = JOIN_CACHE.get(joinCacheKey(appId, id));
        if (t2) next[id] = t2;
      }
      if (alive) setMap(next);
    };
    const missing = ids.filter((id) => !JOIN_CACHE.has(joinCacheKey(appId, id)));
    if (!missing.length) {
      if (ids.length) collect();
      else setMap({});
      return;
    }
    void Promise.all(missing.slice(0, limit).map(async (id) => {
      const key = joinCacheKey(appId, id);
      try {
        const res = await rpcCall("platform.bot.state", { ...appId ? { appId } : {}, groupOpenid: id });
        const joined = val(res)?.joined_at;
        if (typeof joined === "string" && joined) {
          JOIN_CACHE.set(key, joined);
          persistJoined();
        }
      } catch {
      }
      if (!JOIN_CACHE.has(key)) JOIN_CACHE.set(key, "");
    })).then(collect);
    return () => {
      alive = false;
    };
  }, [idsKey, rpcCall, appId, limit]);
  return map;
}

// src/shared/cron.ts
var MONTH_NAMES = {
  jan: 1,
  feb: 2,
  mar: 3,
  apr: 4,
  may: 5,
  jun: 6,
  jul: 7,
  aug: 8,
  sep: 9,
  oct: 10,
  nov: 11,
  dec: 12
};
var DOW_NAMES = {
  sun: 0,
  mon: 1,
  tue: 2,
  wed: 3,
  thu: 4,
  fri: 5,
  sat: 6
};
function tzOffsetMs(epochMs, tz) {
  try {
    const dtf = new Intl.DateTimeFormat("en-US", {
      timeZone: tz,
      hour12: false,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });
    const parts = dtf.formatToParts(new Date(epochMs));
    const m = {};
    for (const p of parts) if (p.type !== "literal") m[p.type] = p.value;
    let hour = Number(m.hour);
    if (hour === 24) hour = 0;
    const wall = Date.UTC(
      Number(m.year),
      Number(m.month) - 1,
      Number(m.day),
      hour,
      Number(m.minute),
      Number(m.second)
    );
    return wall - epochMs;
  } catch {
    if (tz === SHANGHAI_TZ) return 8 * 60 * 60 * 1e3;
    return tzOffsetMs(epochMs, SHANGHAI_TZ);
  }
}
var offsetCache = /* @__PURE__ */ new Map();
function wallToEpoch(y, mo, d, h2, mi, tz) {
  const key = `${tz}|${y}-${mo}-${d}`;
  let off = offsetCache.get(key);
  if (off === void 0) {
    off = tzOffsetMs(Date.UTC(y, mo - 1, d, 12, 0, 0), tz);
    offsetCache.set(key, off);
  }
  return Date.UTC(y, mo - 1, d, h2, mi, 0, 0) - off;
}
function normalizeTz(tz) {
  if (tz && tz.trim()) return tz.trim();
  return SHANGHAI_TZ;
}
function resolveToken(token, names) {
  const s = token.trim().toLowerCase();
  if (/^\d+$/.test(s)) return Number(s);
  if (names && names[s] !== void 0) return names[s];
  return null;
}
function parseField(field2, min, max, names) {
  const tokens = field2.split(",");
  const result = /* @__PURE__ */ new Set();
  for (const raw of tokens) {
    const tok = raw.trim();
    if (tok === "") return null;
    let stepStr;
    let range = tok;
    const slash = tok.indexOf("/");
    if (slash >= 0) {
      range = tok.slice(0, slash);
      stepStr = tok.slice(slash + 1);
    }
    const step = stepStr === void 0 ? 1 : Number(stepStr);
    if (!Number.isInteger(step) || step < 1) return null;
    let lo;
    let hi;
    if (range === "*" || range === "?") {
      lo = min;
      hi = max;
    } else if (range.includes("-")) {
      const [a, b] = range.split("-");
      const la = resolveToken(a, names);
      const lb = resolveToken(b, names);
      if (la == null || lb == null || la > lb) return null;
      lo = la;
      hi = lb;
    } else {
      const v = resolveToken(range, names);
      if (v == null) return null;
      lo = hi = v;
    }
    if (lo < min || hi > max) return null;
    for (let i = lo; i <= hi; i += step) result.add(i);
  }
  return [...result].sort((a, b) => a - b);
}
function parseCron(expr) {
  const fields = expr.trim().split(/\s+/);
  if (fields.length !== 5) return null;
  const minute = parseField(fields[0], 0, 59);
  const hour = parseField(fields[1], 0, 23);
  const dom = parseField(fields[2], 1, 31);
  const month = parseField(fields[3], 1, 12, MONTH_NAMES);
  const dowRaw = parseField(fields[4], 0, 7, DOW_NAMES);
  if (!minute || !hour || !dom || !month || !dowRaw) return null;
  const dow = dowRaw.map((v) => v === 7 ? 0 : v);
  return {
    minute,
    hour,
    dom,
    month,
    dow,
    domStar: fields[2] === "*" || fields[2] === "?",
    dowStar: fields[4] === "*" || fields[4] === "?"
  };
}
function isValidCron(expr) {
  return parseCron(expr) !== null;
}
var MAX_JUMP_ITERATIONS = 1e5;
function nextAtOrAfter(values, current) {
  for (const v of values) if (v >= current) return v;
  return null;
}
function advanceDay(y, mo, d) {
  const nd = new Date(Date.UTC(y, mo - 1, d + 1));
  return [nd.getUTCFullYear(), nd.getUTCMonth() + 1, nd.getUTCDate()];
}
function nextCronRun(expr, tz, now) {
  const c = parseCron(expr);
  if (!c) return null;
  const tzz = normalizeTz(tz);
  const startWall = new Date(now.getTime() + tzOffsetMs(now.getTime(), tzz) + 6e4);
  let y = startWall.getUTCFullYear();
  let mo = startWall.getUTCMonth() + 1;
  let d = startWall.getUTCDate();
  let h2 = startWall.getUTCHours();
  let mi = startWall.getUTCMinutes();
  for (let i = 0; i < MAX_JUMP_ITERATIONS; i++) {
    let v = nextAtOrAfter(c.month, mo);
    if (v === null) {
      y += 1;
      mo = 1;
      d = 1;
      h2 = 0;
      mi = 0;
      continue;
    }
    if (v !== mo) {
      mo = v;
      d = 1;
      h2 = 0;
      mi = 0;
      continue;
    }
    const wd = new Date(Date.UTC(y, mo - 1, d)).getUTCDay();
    const domOk = c.dom.includes(d);
    const dowOk = c.dow.includes(wd);
    let dayOk;
    if (c.domStar && c.dowStar) dayOk = true;
    else if (c.domStar) dayOk = dowOk;
    else if (c.dowStar) dayOk = domOk;
    else dayOk = domOk || dowOk;
    if (!dayOk) {
      [y, mo, d] = advanceDay(y, mo, d);
      h2 = 0;
      mi = 0;
      continue;
    }
    v = nextAtOrAfter(c.hour, h2);
    if (v === null) {
      [y, mo, d] = advanceDay(y, mo, d);
      h2 = 0;
      mi = 0;
      continue;
    }
    if (v !== h2) {
      h2 = v;
      mi = 0;
      continue;
    }
    v = nextAtOrAfter(c.minute, mi);
    if (v === null) {
      const nh = new Date(Date.UTC(y, mo - 1, d, h2 + 1, 0, 0));
      y = nh.getUTCFullYear();
      mo = nh.getUTCMonth() + 1;
      d = nh.getUTCDate();
      h2 = nh.getUTCHours();
      mi = 0;
      continue;
    }
    if (v !== mi) {
      mi = v;
      continue;
    }
    const epoch = wallToEpoch(y, mo, d, h2, mi, tzz);
    if (epoch > now.getTime()) return new Date(epoch);
    mi += 1;
  }
  return null;
}

// src/client/workbench/bg-tasks.ts
function getBackgroundTasks() {
  const wb = window.__dshFileWorkbenchWorkbench__;
  if (wb && typeof wb.apiVersion === "number" && wb.apiVersion >= 3 && wb.backgroundTasks && typeof wb.backgroundTasks.start === "function") {
    return wb.backgroundTasks;
  }
  return null;
}
async function runAsBackgroundTask(label, fn, detail) {
  const api = getBackgroundTasks();
  if (!api) {
    await fn();
    return;
  }
  const task = api.start(label, detail ? { detail } : void 0);
  let outcome = { ok: true };
  try {
    const r = await fn();
    if (r && typeof r === "object") outcome = r;
  } catch (e) {
    outcome = { ok: false, message: e instanceof Error ? e.message : String(e) };
  }
  if (outcome.ok) task.done(outcome.message);
  else task.fail(outcome.message);
}

// src/client/schedule-manager.tsx
var WEEKDAYS = [
  { v: 0, label: t("weekday.sun"), en: "Su" },
  { v: 1, label: t("weekday.mon"), en: "Mo" },
  { v: 2, label: t("weekday.tue"), en: "Tu" },
  { v: 3, label: t("weekday.wed"), en: "We" },
  { v: 4, label: t("weekday.thu"), en: "Th" },
  { v: 5, label: t("weekday.fri"), en: "Fr" },
  { v: 6, label: t("weekday.sat"), en: "Sa" }
];
function wdLabel(v) {
  const hit = WEEKDAYS.find((x) => x.v === v);
  return isEnglish() ? hit?.en ?? String(v) : hit?.label ?? String(v);
}
function isValidTimeZone(tz) {
  if (!tz) return false;
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: tz });
    return true;
  } catch {
    return false;
  }
}
function tzOptions() {
  return [
    { value: "Asia/Shanghai", label: t("tz.shanghai") },
    { value: "Asia/Hong_Kong", label: t("tz.hongkong") },
    { value: "Asia/Taipei", label: t("tz.taipei") },
    { value: "Asia/Singapore", label: t("tz.singapore") },
    { value: "Asia/Tokyo", label: t("tz.tokyo") },
    { value: "Asia/Seoul", label: t("tz.seoul") },
    { value: "Asia/Kolkata", label: t("tz.kolkata") },
    { value: "Asia/Dubai", label: t("tz.dubai") },
    { value: "Europe/Moscow", label: t("tz.moscow") },
    { value: "Europe/Berlin", label: t("tz.berlin") },
    { value: "Europe/London", label: t("tz.london") },
    { value: "America/Sao_Paulo", label: t("tz.saopaulo") },
    { value: "America/New_York", label: t("tz.newyork") },
    { value: "America/Chicago", label: t("tz.chicago") },
    { value: "America/Denver", label: t("tz.denver") },
    { value: "America/Los_Angeles", label: t("tz.losangeles") },
    { value: "Australia/Sydney", label: t("tz.sydney") },
    { value: "Pacific/Auckland", label: t("tz.auckland") },
    { value: "UTC", label: t("tz.utc") }
  ];
}
var DEFAULT_TZ = "Asia/Shanghai";
function localTimeZone() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || DEFAULT_TZ;
  } catch {
    return DEFAULT_TZ;
  }
}
function schedBgDetail(entry) {
  if (!entry) return void 0;
  const s = entry.mode === "tool" ? String(entry.command ?? entry.content ?? "") : String(entry.content ?? "");
  const text = s.trim();
  return text ? text.slice(0, 60) : void 0;
}
function cmdTemplates() {
  return [
    { label: "Python", cmd: "python C:/scripts/report.py" },
    { label: "PowerShell", cmd: "powershell -ExecutionPolicy Bypass -File C:/scripts/check.ps1" },
    { label: t("sched.form.templateBat"), cmd: "C:/scripts/backup.bat" },
    { label: "Node", cmd: "node C:/scripts/sync.mjs" },
    { label: "VBS", cmd: "cscript //Nologo C:/scripts/task.vbs" },
    { label: "Perl", cmd: "perl C:/scripts/task.pl" }
  ];
}
function intervalPresets() {
  return [
    { v: 5, label: t("sched.form.quick5m") },
    { v: 10, label: t("sched.form.quick10m") },
    { v: 15, label: t("sched.form.quick15m") },
    { v: 30, label: t("sched.form.quick30m") },
    { v: 60, label: t("sched.form.quick1h") },
    { v: 120, label: t("sched.form.quick2h") },
    { v: 360, label: t("sched.form.quick6h") },
    { v: 720, label: t("sched.form.quick12h") },
    { v: 1440, label: t("sched.form.quick24h") }
  ];
}
function datetimeLocalToInstant(local, tz) {
  const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/.exec(local);
  if (!m) return null;
  const epoch = wallToEpoch(Number(m[1]), Number(m[2]), Number(m[3]), Number(m[4]), Number(m[5]), tz);
  if (!Number.isFinite(epoch)) return null;
  return new Date(epoch).toISOString();
}
function instantToDatetimeLocal(iso, tz) {
  const epoch = new Date(iso).getTime();
  if (!Number.isFinite(epoch)) return "";
  const wd = new Date(epoch + tzOffsetMs(epoch, tz));
  const p = (n) => String(n).padStart(2, "0");
  return `${wd.getUTCFullYear()}-${p(wd.getUTCMonth() + 1)}-${p(wd.getUTCDate())}T${p(wd.getUTCHours())}:${p(wd.getUTCMinutes())}`;
}
function parseEnvText(text) {
  const out = {};
  for (const raw of text.split("\n")) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const eq = line.indexOf("=");
    if (eq <= 0) continue;
    const k = line.slice(0, eq).trim();
    if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(k)) continue;
    out[k] = line.slice(eq + 1).trim();
  }
  return Object.keys(out).length ? out : void 0;
}
function section(title, desc, children) {
  return h(
    "div",
    { className: "qbot-schedStep" },
    h("span", { className: "qbot-schedStepRail", "aria-hidden": "true" }),
    h(
      "section",
      { className: "qbot-schedSection" },
      h(
        "header",
        { className: "qbot-schedSectionHead" },
        h("span", { className: "qbot-schedSectionTitle" }, title),
        h("span", { className: "qbot-schedSectionDesc" }, desc)
      ),
      h("div", { className: "qbot-schedSectionBody" }, children)
    )
  );
}
function advancedBlock(rows, hint) {
  const list = rows.filter(Boolean);
  if (!list.length) return null;
  return h(
    "details",
    { className: "qbot-schedAdvanced" },
    h("summary", null, hint || t("sched.form.advanced")),
    h("div", { className: "qbot-schedAdvancedBody" }, ...list)
  );
}
function blankEntry(detailAppId) {
  return {
    id: "",
    appId: detailAppId ?? "",
    scope: "group",
    openid: "",
    type: "daily",
    time: "09:00",
    minutes: 30,
    cron: "0 9 * * *",
    tz: localTimeZone(),
    atLocal: "",
    weekdays: [],
    mode: "text",
    content: "",
    command: "",
    genPrompt: "",
    cwd: "",
    timeoutSec: 120,
    envText: "",
    resultMode: "raw",
    parsePrompt: "",
    gate: "always",
    goal: "",
    notifyWhen: "",
    verify: false,
    atEveryone: false,
    tool: "",
    args: {}
  };
}
function ScheduleManager(props) {
  const { rpcCall, detailAppId, forceScope, onClose, toast, paneMode } = props;
  useLocale();
  const notify = (ok, text) => {
    if (toast) toast(ok ? "ok" : "error", text);
    else setSchedNotice({ ok, text });
  };
  const [scheduleModal, setScheduleModal] = React21.useState({
    loading: true,
    error: "",
    items: [],
    botScope: forceScope ?? "current",
    editing: null,
    editError: "",
    saving: false,
    maxPerChat: 15
  });
  const [scheduleRemoving, setScheduleRemoving] = React21.useState("");
  const [scheduleToggling, setScheduleToggling] = React21.useState("");
  const [scheduleTesting, setScheduleTesting] = React21.useState("");
  const [opsMenu, setOpsMenu] = React21.useState(null);
  const [scheduleViewing, setScheduleViewing] = React21.useState(null);
  const [schedNotice, setSchedNotice] = React21.useState(null);
  const [collapsedGroups, setCollapsedGroups] = React21.useState({});
  const [expandedErrors, setExpandedErrors] = React21.useState({});
  const [viewingContent, setViewingContent] = React21.useState(null);
  const [schedView, setSchedView] = React21.useState("group");
  const [schedQuery, setSchedQuery] = React21.useState("");
  const [copySource, setCopySource] = React21.useState(null);
  const [copyTargets, setCopyTargets] = React21.useState([]);
  const [copyQuery, setCopyQuery] = React21.useState("");
  const [copying, setCopying] = React21.useState(false);
  const opsMenuRef = React21.useRef(null);
  React21.useEffect(() => {
    if (!opsMenu) return;
    const onDoc = (ev) => {
      const target = ev.target;
      if (opsMenuRef.current?.contains(target)) return;
      setOpsMenu(null);
    };
    const onKey = (ev) => {
      if (ev.key === "Escape") setOpsMenu(null);
    };
    const onScroll = () => setOpsMenu(null);
    document.addEventListener("pointerdown", onDoc, true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, true);
    window.addEventListener("resize", onScroll);
    return () => {
      document.removeEventListener("pointerdown", onDoc, true);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", onScroll);
    };
  }, [opsMenu]);
  const archiveChats = useArchiveChats(rpcCall, detailAppId);
  const groupIds = React21.useMemo(() => {
    const ids = /* @__PURE__ */ new Set();
    for (const e of scheduleModal.items) if (e.scope === "group" && e.openid) ids.add(String(e.openid));
    for (const c of archiveChats.chats) if (c.scope === "group" && c.openid) ids.add(c.openid);
    return [...ids];
  }, [scheduleModal.items, archiveChats.chats]);
  const groupInfoMap = useGroupInfos(rpcCall, detailAppId, groupIds);
  const joinTimes = useGroupJoinTimes(rpcCall, detailAppId, groupIds);
  const [cronPreview, setCronPreview] = React21.useState(null);
  const loadSchedules = async (botScope) => {
    setScheduleModal((prev) => prev ? { ...prev, loading: true, error: "" } : prev);
    const payload = botScope === "current" && detailAppId ? { appId: detailAppId } : { allBots: true };
    const res = await rpcCall("schedule.list", payload);
    if (res.ok) {
      const v = val(res) ?? {};
      setScheduleModal(
        (prev) => prev ? {
          ...prev,
          loading: false,
          error: "",
          items: Array.isArray(v.schedules) ? v.schedules : [],
          maxPerChat: Number.isFinite(Number(v.maxPerChat)) ? Number(v.maxPerChat) : prev.maxPerChat
        } : prev
      );
    } else {
      setScheduleModal((prev) => prev ? { ...prev, loading: false, error: errText(res.error) } : prev);
    }
  };
  React21.useEffect(() => {
    if (!schedNotice || toast) return;
    const timer = setTimeout(() => setSchedNotice(null), 8e3);
    return () => clearTimeout(timer);
  }, [schedNotice]);
  const hasPendingGen = (scheduleModal.items ?? []).some((it) => String(it.genStatus ?? "") === "pending");
  React21.useEffect(() => {
    if (!hasPendingGen) return void 0;
    const timer = setInterval(() => {
      void loadSchedules(scheduleModal.botScope ?? "current");
    }, 3e3);
    return () => clearInterval(timer);
  }, [hasPendingGen, scheduleModal.botScope]);
  React21.useEffect(() => {
    if (scheduleModal.editError && toast) toast("error", scheduleModal.editError);
  }, [scheduleModal.editError]);
  React21.useEffect(() => {
    if (scheduleModal.error && toast) toast("error", scheduleModal.error);
  }, [scheduleModal.error]);
  React21.useEffect(() => {
    const s = forceScope ?? "current";
    setScheduleViewing(null);
    setScheduleModal((prev) => prev ? { ...prev, botScope: s } : prev);
    void loadSchedules(s);
  }, [forceScope, detailAppId]);
  React21.useEffect(() => {
    const e = scheduleModal?.editing;
    if (e && e.type === "cron" && isValidCron(String(e.cron ?? ""))) {
      const next = nextCronRun(String(e.cron), String(e.tz || DEFAULT_TZ), /* @__PURE__ */ new Date());
      setCronPreview(
        next ? { ok: true, text: fmt("sched.nextRun", formatTime(next.toISOString())) } : { ok: false, text: t("sched.form.cronNoMatch") }
      );
    } else if (e && e.type === "cron" && String(e.cron ?? "").trim()) {
      setCronPreview({ ok: false, text: t("sched.form.cronIncomplete") });
    } else {
      setCronPreview(null);
    }
  }, [scheduleModal?.editing?.cron, scheduleModal?.editing?.tz, scheduleModal?.editing?.type]);
  const openScheduleEdit = (entry) => {
    const base = blankEntry(typeof entry.appId === "string" ? entry.appId : detailAppId);
    setScheduleModal(
      (prev) => prev ? {
        ...prev,
        editing: {
          ...base,
          id: String(entry.id ?? ""),
          appId: typeof entry.appId === "string" ? entry.appId : "",
          scope: entry.scope === "group" ? "group" : "c2c",
          openid: String(entry.openid ?? ""),
          type: ["daily", "interval", "cron", "at"].includes(entry.type) ? entry.type : "daily",
          time: String(entry.time ?? "09:00"),
          minutes: Number(entry.minutes ?? 30),
          cron: String(entry.cron ?? "0 9 * * *"),
          tz: String(entry.tz ?? DEFAULT_TZ),
          atLocal: entry.type === "at" && entry.at ? instantToDatetimeLocal(String(entry.at), String(entry.tz || DEFAULT_TZ)) : "",
          weekdays: Array.isArray(entry.weekdays) ? entry.weekdays.slice() : [],
          mode: entry.mode === "ai" ? "ai" : entry.mode === "tool" ? "tool" : "text",
          content: entry.mode === "tool" ? "" : String(entry.content ?? ""),
          command: String(entry.command ?? (entry.mode === "tool" && !entry.genPrompt ? String(entry.content ?? "") : "")),
          genPrompt: String(entry.genPrompt ?? ""),
          // AI 生成子模式：曾用描述词的任务默认仍走 AI 生成。
          _cmdMode: entry.genPrompt ? "ai" : "manual",
          genStatus: String(entry.genStatus ?? ""),
          genError: String(entry.genError ?? ""),
          cwd: String(entry.cwd ?? ""),
          // 超时以「秒」编辑（后端存毫秒），便于非技术用户理解。
          timeoutSec: entry.timeoutMs ? Math.round(Number(entry.timeoutMs) / 1e3) : 120,
          // 环境变量：每行 KEY=VALUE，提交时解析成对象。
          envText: entry.env && typeof entry.env === "object" ? Object.entries(entry.env).map(([k, v]) => `${k}=${v}`).join("\n") : "",
          resultMode: entry.resultMode === "ai" ? "ai" : "raw",
          parsePrompt: String(entry.parsePrompt ?? ""),
          gate: entry.gate === "nonempty" ? "nonempty" : entry.gate === "changed" ? "changed" : "always",
          goal: String(entry.goal ?? ""),
          notifyWhen: String(entry.notifyWhen ?? ""),
          verify: entry.verify === true,
          atEveryone: entry.atEveryone === true,
          tool: typeof entry.tool === "string" ? entry.tool : "",
          args: entry.args && typeof entry.args === "object" ? { ...entry.args } : {}
        },
        editError: "",
        saving: false
      } : prev
    );
  };
  const openScheduleCreate = () => {
    setScheduleModal(
      (prev) => prev ? { ...prev, editing: blankEntry(detailAppId ?? ""), editError: "", saving: false } : prev
    );
  };
  const closeScheduleEdit = () => {
    setScheduleModal((prev) => prev ? { ...prev, editing: null, editError: "", saving: false } : prev);
  };
  const setEditField = (key, value) => {
    setScheduleModal((prev) => prev?.editing ? { ...prev, editError: "", editing: { ...prev.editing, [key]: value } } : prev);
  };
  const toggleWeekday = (v) => {
    setScheduleModal((prev) => {
      if (!prev?.editing) return prev;
      const cur = Array.isArray(prev.editing.weekdays) ? prev.editing.weekdays : [];
      const next = cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v].sort((a, b) => a - b);
      return { ...prev, editError: "", editing: { ...prev.editing, weekdays: next } };
    });
  };
  const setWeekdays = (list) => {
    setScheduleModal((prev) => prev?.editing ? { ...prev, editError: "", editing: { ...prev.editing, weekdays: [...list] } } : prev);
  };
  const saveScheduleEdit = async () => {
    const e = scheduleModal?.editing;
    if (!e) return;
    if (!String(e.openid ?? "").trim()) {
      setScheduleModal((prev) => prev ? { ...prev, editError: t("sched.form.recipientRequired") } : prev);
      return;
    }
    if (e.type === "daily" && !/^\d{1,2}:\d{2}$/.test(String(e.time ?? ""))) {
      setScheduleModal((prev) => prev ? { ...prev, editError: t("sched.form.timeInvalid") } : prev);
      return;
    }
    if (e.type === "interval" && !(Number(e.minutes) >= 5)) {
      setScheduleModal((prev) => prev ? { ...prev, editError: t("sched.form.intervalTooSmall") } : prev);
      return;
    }
    if (e.type === "cron" && !isValidCron(String(e.cron ?? ""))) {
      setScheduleModal((prev) => prev ? { ...prev, editError: t("sched.form.cronInvalid") } : prev);
      return;
    }
    let atInstant = null;
    if (e.type === "at") {
      atInstant = datetimeLocalToInstant(String(e.atLocal ?? ""), String(e.tz || DEFAULT_TZ));
      if (!atInstant) {
        setScheduleModal((prev) => prev ? { ...prev, editError: t("sched.form.atInvalid") } : prev);
        return;
      }
      if (new Date(atInstant).getTime() <= Date.now()) {
        setScheduleModal((prev) => prev ? { ...prev, editError: t("sched.form.atMustBeFuture") } : prev);
        return;
      }
    }
    const tz = String(e.tz || DEFAULT_TZ).trim() || DEFAULT_TZ;
    if ((e.type === "cron" || e.type === "at") && !isValidTimeZone(tz)) {
      setScheduleModal((prev) => prev ? { ...prev, editError: t("sched.form.tzInvalid") } : prev);
      return;
    }
    if (e.mode === "tool") {
      const aiMode = String(e._cmdMode ?? "manual") === "ai";
      if (aiMode) {
        if (!String(e.genPrompt ?? "").trim()) {
          setScheduleModal((prev) => prev ? { ...prev, editError: t("sched.aiScriptRequired") } : prev);
          return;
        }
      } else if (!String(e.command ?? "").trim()) {
        setScheduleModal((prev) => prev ? { ...prev, editError: t("sched.form.commandRequired") } : prev);
        return;
      }
    } else if (!String(e.content ?? "").trim()) {
      setScheduleModal((prev) => prev ? { ...prev, editError: t("sched.form.contentRequired") } : prev);
      return;
    }
    setScheduleModal((prev) => prev ? { ...prev, saving: true, editError: "" } : prev);
    const payload = {
      id: e.id,
      scope: e.scope,
      openid: String(e.openid ?? "").trim(),
      type: e.type,
      ...e.type === "daily" ? { time: String(e.time ?? "").trim() } : {},
      ...e.type === "interval" ? { minutes: Number(e.minutes) } : {},
      ...e.type === "cron" ? { cron: String(e.cron ?? "").trim(), tz } : {},
      ...e.type === "at" ? { at: atInstant, tz } : {},
      ...Array.isArray(e.weekdays) && e.weekdays.length ? { weekdays: e.weekdays } : {},
      mode: e.mode,
      ...e.mode === "tool" ? {
        // 生成方式二选一：AI 生成脚本（只传描述词，宿主后台生成后回填 command）/ 手写命令。
        ...String(e._cmdMode ?? "manual") === "ai" ? { genPrompt: String(e.genPrompt ?? "").trim() } : {
          command: String(e.command ?? "").trim(),
          ...String(e.cwd ?? "").trim() ? { cwd: String(e.cwd).trim() } : {},
          ...Number(e.timeoutSec) > 0 ? { timeoutMs: Math.round(Number(e.timeoutSec) * 1e3) } : {},
          ...parseEnvText(String(e.envText ?? "")) ? { env: parseEnvText(String(e.envText ?? "")) } : {}
        },
        // 「加工 → 门控」两段对两种生成方式都生效（脚本生成完成后走同一条流水线）。
        resultMode: e.resultMode === "ai" ? "ai" : "raw",
        gate: e.gate === "nonempty" || e.gate === "changed" ? e.gate : "always",
        ...String(e.parsePrompt ?? "").trim() ? { parsePrompt: String(e.parsePrompt).trim() } : {}
      } : { content: String(e.content ?? "").trim() },
      // @全体成员：群聊的 text / ai / tool 三种模式都携带（宿主侧会再校验 scope）。
      ...e.scope === "group" ? { atEveryone: e.atEveryone === true } : {},
      // 任务契约：ai / tool 模式通用（text 是固定句子直发，无需分诊）。
      ...e.mode === "ai" || e.mode === "tool" ? {
        ...String(e.goal ?? "").trim() ? { goal: String(e.goal).trim() } : {},
        ...String(e.notifyWhen ?? "").trim() ? { notifyWhen: String(e.notifyWhen).trim() } : {},
        verify: e.verify === true
      } : {},
      ...e.appId ? { appId: e.appId } : detailAppId ? { appId: detailAppId } : {}
    };
    await runAsBackgroundTask(
      e.id ? t("sched.bg.update") : t("sched.bg.create"),
      async () => {
        const res = await rpcCall("schedule.add", payload);
        if (res.ok) {
          setScheduleModal((prev) => prev ? { ...prev, editing: null, saving: false } : prev);
          await loadSchedules(scheduleModal?.botScope ?? "current");
          return { ok: true, message: t("sched.bg.done") };
        }
        setScheduleModal((prev) => prev ? { ...prev, saving: false, editError: errText(res.error) } : prev);
        return { ok: false, message: errText(res.error) };
      },
      String(e.content ?? "").trim().slice(0, 60) || void 0
    );
  };
  const openCopyDialog = (source) => {
    setCopySource(source);
    setCopyTargets([]);
    setCopyQuery("");
  };
  const closeCopyDialog = () => {
    setCopySource(null);
    setCopyTargets([]);
    setCopyQuery("");
    setCopying(false);
  };
  const toggleCopyTarget = (openid) => {
    setCopyTargets((prev) => prev.includes(openid) ? prev.filter((x) => x !== openid) : [...prev, openid]);
  };
  const copyEntryToPayload = (e, targetOpenid) => {
    const tz = String(e.tz || DEFAULT_TZ) || DEFAULT_TZ;
    const payload = {
      scope: e.scope === "c2c" ? "c2c" : "group",
      openid: targetOpenid,
      type: e.type,
      ...e.type === "daily" ? { time: String(e.time ?? "") } : {},
      ...e.type === "interval" ? { minutes: Number(e.minutes) } : {},
      ...e.type === "cron" ? { cron: String(e.cron ?? ""), tz } : {},
      ...e.type === "at" ? { at: String(e.at ?? ""), tz } : {},
      ...Array.isArray(e.weekdays) && e.weekdays.length ? { weekdays: e.weekdays } : {},
      mode: e.mode,
      ...e.mode === "tool" ? {
        // 已有生成好的命令就只带命令（复制后立即可用，不必重新生成）；
        // 只有描述词、命令还没回填时才带 genPrompt，让宿主后台再生成一次。
        ...typeof e.command === "string" && e.command.trim() ? { command: e.command } : typeof e.genPrompt === "string" && e.genPrompt ? { genPrompt: e.genPrompt } : {},
        ...typeof e.cwd === "string" && e.cwd ? { cwd: e.cwd } : {},
        ...Number(e.timeoutMs) > 0 ? { timeoutMs: Number(e.timeoutMs) } : {},
        ...e.env && typeof e.env === "object" ? { env: e.env } : {},
        resultMode: e.resultMode === "ai" ? "ai" : "raw",
        gate: e.gate === "nonempty" || e.gate === "changed" ? e.gate : "always",
        ...typeof e.parsePrompt === "string" && e.parsePrompt ? { parsePrompt: e.parsePrompt } : {},
        ...typeof e.tool === "string" && e.tool ? { tool: e.tool } : {},
        ...e.args && typeof e.args === "object" ? { args: e.args } : {}
      } : { content: String(e.content ?? "") },
      ...e.scope === "group" ? { atEveryone: e.atEveryone === true } : {},
      ...e.mode === "ai" || e.mode === "tool" ? {
        ...typeof e.goal === "string" && e.goal ? { goal: e.goal } : {},
        ...typeof e.notifyWhen === "string" && e.notifyWhen ? { notifyWhen: e.notifyWhen } : {},
        verify: e.verify === true
      } : {},
      ...e.appId ? { appId: e.appId } : detailAppId ? { appId: detailAppId } : {}
    };
    return payload;
  };
  const confirmCopy = async () => {
    const src = copySource;
    if (!src || copyTargets.length === 0 || copying) return;
    setCopying(true);
    let ok = 0;
    let fail = 0;
    for (const targetOpenid of copyTargets) {
      try {
        const res = await rpcCall("schedule.add", copyEntryToPayload(src, targetOpenid));
        if (res.ok) ok += 1;
        else fail += 1;
      } catch {
        fail += 1;
      }
    }
    setCopying(false);
    closeCopyDialog();
    await loadSchedules(scheduleModal?.botScope ?? "current");
    if (ok > 0 && fail > 0) notify(false, fmt("sched.copyPartial", ok, fail));
    else if (ok > 0) notify(true, fmt("sched.copyDone", ok));
    else if (fail > 0) notify(false, t("sched.copyFailed"));
  };
  const removeSchedule = async (id) => {
    if (!await confirmDlg({ message: t("sched.removeTaskConfirm"), danger: true })) return;
    setScheduleRemoving(id);
    const scopeNow = scheduleModal?.botScope ?? "current";
    try {
      await runAsBackgroundTask(
        t("sched.bg.remove"),
        async () => {
          const res = await rpcCall("schedule.remove", { id });
          if (res.ok) {
            await loadSchedules(scopeNow);
            return { ok: true, message: t("sched.bg.done") };
          }
          notify(false, errText(res.error));
          return { ok: false, message: errText(res.error) };
        },
        schedBgDetail(scheduleModal?.items.find((x) => String(x.id) === id))
      );
    } finally {
      setScheduleRemoving("");
    }
  };
  const toggleSchedule = async (id, currentlyEnabled) => {
    if (currentlyEnabled) {
      const ok = await confirmDlg({
        message: t("sched.disableConfirm"),
        confirmLabel: t("common.confirmDisable"),
        danger: true
      });
      if (!ok) return;
    }
    setScheduleToggling(id);
    const scopeNow = scheduleModal?.botScope ?? "current";
    try {
      await runAsBackgroundTask(
        currentlyEnabled ? t("sched.bg.disable") : t("sched.bg.enable"),
        async () => {
          const res = await rpcCall("schedule.setEnabled", { id, enabled: !currentlyEnabled });
          if (!res.ok) {
            notify(false, errText(res.error));
            return { ok: false, message: errText(res.error) };
          }
          const s = val(res) ?? {};
          const nextAt = s.schedule?.nextRunAt ?? s.nextRunAt;
          notify(
            currentlyEnabled ? true : nextAt ? true : false,
            currentlyEnabled ? t("sched.disabledToast") : nextAt ? fmt("sched.enabledToast", formatTime(nextAt)) : t("sched.enabledNoNext")
          );
          await loadSchedules(scopeNow);
          return { ok: true, message: t("sched.bg.done") };
        },
        schedBgDetail(scheduleModal?.items.find((x) => String(x.id) === id))
      );
    } finally {
      setScheduleToggling("");
    }
  };
  const runOnceSchedule = async (id) => {
    if (!id) return;
    setSchedNotice(null);
    setScheduleTesting(id);
    try {
      await runAsBackgroundTask(
        t("sched.bg.runOnce"),
        async () => {
          const res = await rpcCall("schedule.runOnce", { id });
          if (res.ok) {
            const v = val(res) ?? {};
            notify(true, typeof v.message === "string" ? v.message : t("sched.testSent"));
            return { ok: true, message: typeof v.message === "string" ? v.message : t("sched.testSent") };
          }
          notify(false, errText(res.error));
          return { ok: false, message: errText(res.error) };
        },
        schedBgDetail(scheduleModal?.items.find((x) => String(x.id) === id))
      );
    } finally {
      setScheduleTesting("");
    }
    await loadSchedules(scheduleModal?.botScope ?? "current");
  };
  const ed = scheduleModal.editing;
  const shortId = (openid) => `${openid.slice(0, 16)}${openid.length > 16 ? "…" : ""}`;
  const groupName = (openid) => {
    const real = groupInfoMap[openid]?.group_name;
    if (real) return String(real);
    const hit = archiveChats.chats.find((c) => c.openid === openid && c.scope === "group");
    return hit?.lastSenderName ? fmt("idpick.memberSuffix", shortId(openid), hit.lastSenderName) : shortId(openid);
  };
  const chatLabel = (openid, scope) => {
    if (scope === "group") return groupName(openid);
    const hit = archiveChats.chats.find((c) => c.openid === openid);
    const name2 = hit ? hit.scope === "c2c" ? hit.name : hit.lastSenderName : "";
    if (!name2) return shortId(openid);
    return hit && hit.scope === "group" ? fmt("idpick.memberSuffix", shortId(openid), name2) : `${shortId(openid)}（${name2}）`;
  };
  const summarizeType = (e) => {
    if (e.type === "cron") return `cron ${e.cron ?? ""}${e.tz && e.tz !== DEFAULT_TZ ? ` · ${e.tz}` : ""}`;
    if (e.type === "at") return fmt("sched.form.onceAt", e.at ? formatTime(e.at) : t("sched.pending"));
    if (e.type === "interval") {
      const m = Number(e.minutes ?? 0);
      return m >= 60 && m % 60 === 0 && m < 1440 ? fmt("sched.form.everyHours", m / 60) : m === 1440 ? t("sched.form.every24h") : fmt("sched.form.everyMinutes", m);
    }
    return fmt("sched.form.dailyAt", e.time ?? "--:--");
  };
  const weekdayText = (list) => {
    if (!list || list.length === 0 || list.length === 7) return t("sched.form.dailyShort");
    if (isEnglish()) return list.map((w) => WEEKDAYS.find((x) => x.v === w)?.en ?? String(w)).join(", ");
    return fmt("sched.form.weekdayPrefix", list.map((w) => WEEKDAYS.find((x) => x.v === w)?.label ?? String(w)).join("、"));
  };
  const triggerBig = (e) => {
    if (e.type === "daily") return String(e.time ?? "--:--");
    if (e.type === "interval") {
      const m = Number(e.minutes ?? 0);
      return m >= 60 && m % 60 === 0 ? fmt("sched.form.everyHours", m / 60) : m >= 1440 ? t("sched.form.every24h") : fmt("sched.form.everyMinutes", m);
    }
    if (e.type === "cron") return String(e.cron ?? "--");
    if (e.type === "at" && e.at) {
      const d = new Date(String(e.at));
      if (!Number.isNaN(d.getTime())) {
        const p = (n) => String(n).padStart(2, "0");
        return `${p(d.getHours())}:${p(d.getMinutes())}`;
      }
    }
    return "--:--";
  };
  const triggerKind = (e) => {
    if (e.type === "daily") return Array.isArray(e.weekdays) && e.weekdays.length ? weekdayText(e.weekdays) : t("sched.form.dailyShort");
    if (e.type === "interval") return t("sched.form.interval");
    if (e.type === "cron") return "cron";
    return t("sched.form.at");
  };
  const overview = (() => {
    const items = scheduleModal.items;
    const enabled = items.filter((e) => e.enabled !== false).length;
    const attention = items.filter((e) => e.lastError && String(e.genStatus ?? "") !== "pending").length;
    const now = /* @__PURE__ */ new Date();
    const dayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const dayEnd = dayStart + 864e5;
    const today = items.filter((e) => {
      if (e.enabled === false || !e.nextRunAt) return false;
      const ts = new Date(String(e.nextRunAt)).getTime();
      return Number.isFinite(ts) && ts >= dayStart && ts < dayEnd;
    }).length;
    return { total: items.length, enabled, today, attention };
  })();
  const searchHit = (e, q) => {
    if (!q) return true;
    const body2 = String(e.mode === "tool" ? e.command ?? e.content ?? "" : e.content ?? "").toLowerCase();
    const scope = e.scope === "group" ? "group" : "c2c";
    const label = chatLabel(String(e.openid ?? ""), scope).toLowerCase();
    return body2.includes(q) || label.includes(q) || String(e.openid ?? "").toLowerCase().includes(q);
  };
  const query = schedQuery.trim().toLowerCase();
  const visibleItems = scheduleModal.items.filter((e) => searchHit(e, query));
  const groupedByChat = React21.useMemo(() => {
    const map = /* @__PURE__ */ new Map();
    for (const e of visibleItems) {
      const scope = e.scope === "c2c" ? "c2c" : "group";
      const openid = String(e.openid ?? "");
      const key = `${scope}:${openid}`;
      let g = map.get(key);
      if (!g) {
        g = { key, scope, openid, title: chatLabel(openid, scope), rows: [] };
        map.set(key, g);
      }
      g.rows.push(e);
    }
    const joinTs = (g) => {
      const raw = joinTimes[g.openid];
      if (!raw) return Number.MAX_SAFE_INTEGER;
      const t2 = new Date(raw).getTime();
      return Number.isNaN(t2) ? Number.MAX_SAFE_INTEGER : t2;
    };
    return [...map.values()].sort((a, b) => {
      if (a.scope !== b.scope) return a.scope === "group" ? -1 : 1;
      const ta = joinTs(a);
      const tb = joinTs(b);
      if (ta !== tb) return ta - tb;
      return a.openid.localeCompare(b.openid);
    });
  }, [visibleItems, groupInfoMap, archiveChats.chats, joinTimes, isEnglish()]);
  const timelineItems = React21.useMemo(
    () => [...visibleItems].sort((a, b) => {
      const ta = a.nextRunAt ? new Date(String(a.nextRunAt)).getTime() : Number.MAX_SAFE_INTEGER;
      const tb = b.nextRunAt ? new Date(String(b.nextRunAt)).getTime() : Number.MAX_SAFE_INTEGER;
      return ta - tb;
    }),
    [visibleItems]
  );
  const tzSelect = (current) => {
    const local = localTimeZone();
    const options = [];
    const list = tzOptions();
    if (!list.some((o) => o.value === local)) {
      options.push({ value: local, label: fmt("sched.form.localTz", local) });
    }
    options.push(...list);
    if (!options.some((o) => o.value === current)) {
      options.push({ value: String(current), label: String(current) });
    }
    return h(
      "div",
      { className: "qbot-schedTz" },
      h(
        "select",
        {
          className: "qbot-settingSelect",
          value: String(current),
          onChange: (ev) => setEditField("tz", String(ev.target.value)),
          "aria-label": t("sched.form.timezone")
        },
        ...options.map((o) => h("option", { key: o.value, value: o.value }, o.label))
      )
    );
  };
  const weekdayPicker = (current) => {
    const list = Array.isArray(current) ? current : [];
    return h(
      "div",
      { className: "qbot-weekdayPicker" },
      h(
        "div",
        { className: "qbot-weekdayRow", role: "group", "aria-label": t("sched.form.weekdayFilterShort") },
        WEEKDAYS.map(
          (w) => h(
            "button",
            {
              key: w.v,
              type: "button",
              className: `qbot-weekdayBtn${list.includes(w.v) ? " is-on" : ""}`,
              "aria-pressed": list.includes(w.v),
              onClick: () => toggleWeekday(w.v)
            },
            wdLabel(w.v)
          )
        )
      ),
      h(
        "div",
        { className: "qbot-weekdayQuick" },
        h("button", { type: "button", className: "qbot-miniBtn", onClick: () => setWeekdays([]) }, t("sched.form.dailyShort")),
        h("button", { type: "button", className: "qbot-miniBtn", onClick: () => setWeekdays([1, 2, 3, 4, 5]) }, t("sched.form.weekdays")),
        h("button", { type: "button", className: "qbot-miniBtn", onClick: () => setWeekdays([0, 6]) }, t("sched.form.weekend")),
        h("span", { className: "qbot-weekdayHint" }, fmt("sched.current", weekdayText(list)))
      )
    );
  };
  const tzRow = (e) => editRow(t("sched.form.timezone"), t("sched.form.tzDailyHint"), tzSelect(String(e.tz || DEFAULT_TZ)));
  const timeField = (e) => {
    if (e.type === "daily") {
      return h(
        "div",
        { className: "qbot-schedFieldRow" },
        editRow(
          t("sched.form.dailyTime"),
          t("sched.form.timeHint"),
          h("input", {
            type: "time",
            className: "qbot-input qbot-mono",
            value: String(e.time ?? ""),
            onChange: (ev) => setEditField("time", ev.target.value),
            "aria-label": t("sched.form.dailyTime")
          })
        ),
        // 时区紧跟着时间出现：它才是「几点算几点」的依据，别藏在高级里
        tzRow(e)
      );
    }
    if (e.type === "interval") {
      return h(
        "div",
        { className: "qbot-schedFieldRow" },
        editRow(
          t("sched.form.intervalMinutes"),
          t("sched.form.intervalHint"),
          h(
            "div",
            { className: "qbot-schedNumber" },
            h("input", {
              type: "number",
              className: "qbot-input qbot-mono",
              min: 5,
              step: 1,
              value: String(e.minutes ?? 30),
              onChange: (ev) => setEditField("minutes", Number(ev.target.value)),
              "aria-label": t("sched.form.intervalMinutes")
            }),
            h("span", { className: "qbot-schedUnit" }, t("sched.form.minutesUnit"))
          )
        ),
        h(
          "div",
          { className: "qbot-schedPresets" },
          h("span", { className: "qbot-schedPresetLabel" }, t("sched.form.quick")),
          intervalPresets().map(
            (p) => h(
              "button",
              {
                key: p.v,
                type: "button",
                className: `qbot-miniBtn${Number(e.minutes) === p.v ? " is-on" : ""}`,
                onClick: () => setEditField("minutes", p.v)
              },
              p.label
            )
          )
        )
      );
    }
    if (e.type === "cron") {
      return h(
        "div",
        { className: "qbot-schedFieldRow" },
        editRow(
          t("sched.form.cron"),
          t("sched.form.cronHint"),
          h(CronInput, {
            value: String(e.cron ?? ""),
            placeholder: "0 9 * * 1-5",
            onChange: (v) => setEditField("cron", v),
            ariaLabel: t("sched.form.cron")
          })
        ),
        tzRow(e)
      );
    }
    return h(
      "div",
      { className: "qbot-schedFieldRow" },
      editRow(
        t("sched.form.atTime"),
        t("sched.form.atHint"),
        h("input", {
          type: "datetime-local",
          className: "qbot-input qbot-mono",
          value: String(e.atLocal ?? ""),
          onChange: (ev) => setEditField("atLocal", ev.target.value),
          "aria-label": t("sched.form.atTime")
        })
      ),
      tzRow(e)
    );
  };
  const contractFields = (e) => [
    editRow(
      t("sched.form.goal"),
      t("sched.form.goalHint"),
      TextInput({
        className: "qbot-input",
        value: String(e.goal ?? ""),
        placeholder: t("sched.form.goalPlaceholder"),
        onChange: (ev) => setEditField("goal", ev.target.value),
        "aria-label": t("sched.form.goalShort")
      })
    ),
    editRow(
      t("sched.form.notifyWhen"),
      t("sched.form.notifyWhenHint"),
      TextArea({
        rows: 2,
        value: String(e.notifyWhen ?? ""),
        placeholder: t("sched.form.notifyWhenPlaceholder"),
        onChange: (ev) => setEditField("notifyWhen", ev.target.value),
        "aria-label": t("sched.form.notifyWhenShort")
      })
    ),
    editRow(
      t("sched.form.selfCheck"),
      t("sched.form.selfCheckHint"),
      h(
        "label",
        { className: "qbot-checkRow" },
        h("input", {
          type: "checkbox",
          className: "qbot-checkbox",
          checked: e.verify === true,
          onChange: (ev) => setEditField("verify", ev.target.checked),
          "aria-label": t("sched.form.selfCheck")
        }),
        h(
          "span",
          { className: "qbot-checkText" },
          e.verify === true ? t("sched.form.checkOn") : t("sched.form.checkOff")
        )
      )
    )
  ];
  const actionField = (e) => {
    if (e.mode === "tool") {
      const aiMode = String(e._cmdMode ?? "manual") === "ai";
      return h(
        "div",
        { className: "qbot-schedFieldCol" },
        editRow(
          t("sched.commandSource"),
          t("sched.commandSourceHint"),
          h(
            "div",
            { className: "qbot-schedSeg", role: "group", "aria-label": t("sched.commandSource") },
            h(
              "button",
              {
                type: "button",
                className: `qbot-segBtn${!aiMode ? " is-on" : ""}`,
                "aria-pressed": !aiMode,
                onClick: () => setEditField("_cmdMode", "manual")
              },
              t("sched.commandManual")
            ),
            h(
              "button",
              {
                type: "button",
                className: `qbot-segBtn${aiMode ? " is-on" : ""}`,
                "aria-pressed": aiMode,
                onClick: () => setEditField("_cmdMode", "ai")
              },
              t("sched.commandAiScript")
            )
          )
        ),
        aiMode ? [
          editRow(
            t("sched.aiScriptPrompt"),
            t("sched.aiScriptPromptHint"),
            TextArea({
              rows: 3,
              value: String(e.genPrompt ?? ""),
              placeholder: t("sched.aiScriptPlaceholder"),
              onChange: (ev) => setEditField("genPrompt", ev.target.value),
              "aria-label": t("sched.aiScriptPrompt")
            })
          ),
          e.id && String(e.genStatus ?? "") === "pending" ? h(
            "div",
            { className: "qbot-schedGen is-pending" },
            h("div", { className: "qbot-schedGenBar", role: "progressbar", "aria-label": t("sched.scriptGeneratingHint") }, h("span")),
            h("span", null, t("sched.scriptGeneratingHint"))
          ) : null,
          e.id && String(e.genStatus ?? "") === "done" ? h("div", { className: "qbot-schedGen is-done" }, fmt("notice.scriptGenerated", String(e.command ?? ""))) : null,
          e.id && String(e.genStatus ?? "") === "error" ? h("div", { className: "qbot-schedGen is-error" }, fmt("notice.lastGenFailedRetry", String(e.genError ?? t("common.unknownError")))) : null
        ] : [
          editRow(
            t("sched.form.command"),
            t("sched.form.commandHint"),
            h(
              "div",
              { className: "qbot-schedCmd" },
              TextArea({
                rows: 3,
                className: "qbot-textarea qbot-mono",
                value: String(e.command ?? ""),
                placeholder: "python C:/scripts/report.py",
                onChange: (ev) => setEditField("command", ev.target.value),
                "aria-label": t("sched.form.command")
              }),
              h(
                "div",
                { className: "qbot-schedPresets" },
                h("span", { className: "qbot-schedPresetLabel" }, t("sched.form.templates")),
                cmdTemplates().map(
                  (tpl) => h("button", { key: tpl.label, type: "button", className: "qbot-miniBtn", onClick: () => setEditField("command", tpl.cmd) }, tpl.label)
                )
              )
            )
          )
        ],
        // 命令模式下的细项（目录 / 超时 / 环境变量 / 结果处理 / 门控 / 任务契约）全部收进「高级选项」
        advancedBlock([
          editRow(
            t("sched.form.cwd"),
            t("sched.form.cwdHint"),
            TextInput({
              className: "qbot-input qbot-mono",
              value: String(e.cwd ?? ""),
              placeholder: t("sched.form.cwdPlaceholder"),
              onChange: (ev) => setEditField("cwd", ev.target.value),
              "aria-label": t("sched.form.cwdShort")
            })
          ),
          editRow(
            t("sched.form.timeout"),
            t("sched.form.timeoutHint"),
            TextInput({
              className: "qbot-input",
              type: "number",
              min: 1,
              max: 600,
              value: String(e.timeoutSec ?? 120),
              placeholder: "120",
              onChange: (ev) => setEditField("timeoutSec", ev.target.value),
              "aria-label": t("sched.form.timeout")
            })
          ),
          editRow(
            t("sched.form.env"),
            t("sched.form.envHint"),
            TextArea({
              rows: 2,
              className: "qbot-textarea qbot-mono",
              value: String(e.envText ?? ""),
              placeholder: "API_KEY=xxxx\nREPORT_DIR=D:/reports",
              onChange: (ev) => setEditField("envText", ev.target.value),
              "aria-label": t("sched.form.envShort")
            })
          ),
          editRow(
            t("sched.form.resultMode"),
            t("sched.form.resultModeHint"),
            h(
              "select",
              {
                className: "qbot-settingSelect",
                value: e.resultMode === "ai" ? "ai" : "raw",
                onChange: (ev) => setEditField("resultMode", ev.target.value),
                "aria-label": t("sched.form.resultMode")
              },
              h("option", { value: "raw" }, t("sched.form.resultRaw")),
              h("option", { value: "ai" }, t("sched.form.resultAi"))
            )
          ),
          e.resultMode === "ai" ? editRow(
            t("sched.form.dataInstruction"),
            t("sched.form.dataInstructionHint"),
            TextArea({
              rows: 3,
              value: String(e.parsePrompt ?? ""),
              placeholder: t("sched.form.dataInstructionPlaceholder"),
              onChange: (ev) => setEditField("parsePrompt", ev.target.value),
              "aria-label": t("sched.form.dataInstructionShort")
            })
          ) : null,
          editRow(
            t("sched.form.gate"),
            t("sched.form.gateHint"),
            h(
              "select",
              {
                className: "qbot-settingSelect",
                value: e.gate === "nonempty" ? "nonempty" : e.gate === "changed" ? "changed" : "always",
                onChange: (ev) => setEditField("gate", ev.target.value),
                "aria-label": t("sched.form.gate")
              },
              h("option", { value: "always" }, t("sched.form.gateAlways")),
              h("option", { value: "nonempty" }, t("sched.form.gateNonempty")),
              h("option", { value: "changed" }, t("sched.form.gateChanged"))
            )
          ),
          ...contractFields(e)
        ], t("sched.form.advancedMore"))
      );
    }
    const contentRow = editRow(
      t("sched.form.content"),
      e.mode === "ai" ? t("sched.form.aiTaskContentHint") : t("sched.form.textContentHint"),
      TextArea({
        rows: 3,
        value: String(e.content ?? ""),
        placeholder: e.mode === "ai" ? t("sched.form.aiTaskPlaceholder") : t("sched.form.legacyPlaceholder2"),
        onChange: (ev) => setEditField("content", ev.target.value),
        "aria-label": t("sched.content")
      })
    );
    const atEveryoneRow = e.scope !== "group" ? null : editRow(
      t("sched.form.atEveryone"),
      t("sched.form.atEveryoneHint"),
      h(
        "div",
        { className: "qbot-checkRow" },
        h("input", {
          type: "checkbox",
          className: "qbot-checkbox",
          checked: e.atEveryone === true,
          onChange: (ev) => setEditField("atEveryone", ev.target.checked),
          "aria-label": t("sched.form.atEveryone")
        }),
        h(
          "span",
          { className: "qbot-checkText" },
          e.atEveryone === true ? t("sched.form.atEveryoneOn") : t("sched.form.atEveryoneOff")
        )
      )
    );
    if (e.mode === "text") {
      return h("div", { className: "qbot-schedFieldCol" }, contentRow, atEveryoneRow);
    }
    return h(
      "div",
      { className: "qbot-schedFieldCol" },
      contentRow,
      atEveryoneRow,
      advancedBlock(contractFields(e), t("sched.form.advancedMore"))
    );
  };
  const flowNode = (kind, title, detail) => h(
    "div",
    { className: `qbot-flowNode qbot-flowNode--${kind}` },
    h("div", { className: "qbot-flowTitle" }, title),
    detail ? h("div", { className: "qbot-flowDetail" }, detail) : null
  );
  const flowDecision = (question, answer, answerClass, note) => h(
    "div",
    { className: "qbot-flowDecision" },
    h("span", { className: "qbot-flowQ", "aria-hidden": "true" }, "?"),
    h(
      "div",
      { className: "qbot-flowDecisionBody" },
      h("div", { className: "qbot-flowDecisionQ" }, question),
      h("span", { className: `qbot-flowAnswer${answerClass ? ` ${answerClass}` : ""}` }, answer),
      note ? h("div", { className: "qbot-flowDetail" }, note) : null
    )
  );
  const flowConn = () => h("div", { className: "qbot-flowConn", "aria-hidden": "true" });
  const buildFlow = (e) => {
    const enabled = e.enabled !== false;
    const nodes = [];
    const join = () => {
      if (nodes.length) nodes.push(flowConn());
    };
    let typeDesc = summarizeType(e);
    if ((e.type === "daily" || e.type === "interval") && Array.isArray(e.weekdays) && e.weekdays.length) {
      typeDesc += ` · ${weekdayText(e.weekdays)}`;
    }
    nodes.push(flowNode("trigger", t("sched.flow.trigger"), typeDesc));
    join();
    nodes.push(flowDecision(t("sched.flow.enabled"), enabled ? t("sched.flow.yes") : t("sched.flow.no"), enabled ? "" : "is-no", enabled ? void 0 : t("sched.flow.skip")));
    if (!enabled) {
      join();
      nodes.push(flowNode("deliver", t("sched.flow.end"), t("sched.flow.disabled")));
      return nodes;
    }
    join();
    nodes.push(flowNode("recipient", t("sched.flow.recipient"), `${e.scope === "group" ? t("sched.form.scopeGroup") : t("sched.form.scopeDm")} · ${chatLabel(String(e.openid ?? ""), e.scope)}`));
    join();
    const content = String(e.content ?? e.goal ?? "").trim();
    const actionText = e.mode === "tool" ? `${t("sched.flow.modeTool")}${e.genPrompt ? `（${t("sched.commandAiScript")}）` : ""}：${String(e.command || e.genPrompt || "").trim() || "—"}` : e.mode === "ai" ? `${t("sched.flow.modeAi")}：${content || "—"}` : `${t("sched.flow.modeText")}：${content || "—"}`;
    nodes.push(flowNode("action", t("sched.flow.action"), actionText));
    if (e.mode === "tool") {
      join();
      nodes.push(flowDecision(t("sched.flow.resultMode"), e.resultMode === "ai" ? t("sched.flow.resultAi") : t("sched.flow.resultRaw"), e.resultMode === "ai" ? "is-warn" : ""));
      join();
      const gate = e.gate === "nonempty" ? t("sched.flow.gateNonempty") : e.gate === "changed" ? t("sched.flow.gateChanged") : t("sched.flow.gateAlways");
      nodes.push(flowDecision(t("sched.flow.gate"), gate, e.gate === "always" ? "" : "is-warn"));
    }
    if ((e.mode === "ai" || e.mode === "tool") && String(e.notifyWhen ?? "").trim()) {
      join();
      nodes.push(flowDecision(t("sched.flow.notify"), String(e.notifyWhen).trim(), "is-warn"));
    }
    if (e.verify === true) {
      join();
      nodes.push(flowDecision(t("sched.flow.verify"), t("sched.flow.yes"), ""));
    }
    join();
    nodes.push(flowNode("deliver", t("sched.flow.deliver"), e.nextRunAt ? fmt("sched.flow.nextRun", formatTime(String(e.nextRunAt))) : t("sched.noNextRun")));
    return nodes;
  };
  const detailView = (e) => h(
    "div",
    { className: "qbot-schedDetail" },
    h(
      "div",
      { className: "qbot-schedDetailHead" },
      h("button", { className: "qbot-btn", type: "button", onClick: () => setScheduleViewing(null) }, t("sched.back")),
      h("div", null, h("h3", null, t("sched.detailTitle")), h("p", null, t("sched.detailSubtitle")))
    ),
    h("div", { className: "qbot-schedDetailBody" }, h("div", { className: "qbot-flow" }, ...buildFlow(e)))
  );
  const ROOT = paneMode ? { display: "flex", flexDirection: "column", minHeight: 0, boxSizing: "border-box" } : { display: "flex", flexDirection: "column", flex: "1 1 auto", minHeight: 0, boxSizing: "border-box" };
  const addTaskBtn = h(
    "button",
    {
      type: "button",
      className: "qbot-btn qbot-btnPrimary qbot-schedAdd",
      onClick: openScheduleCreate,
      "aria-label": t("sched.newTask")
    },
    t("sched.addNew")
  );
  const advancedRows = [];
  if (ed) {
    if (ed.type === "daily" || ed.type === "interval") {
      advancedRows.push(editRow(t("sched.form.weekdayFilter"), t("sched.form.weekdayHint"), weekdayPicker(ed.weekdays)));
    }
  }
  const taskContentText = (e) => e.mode === "tool" && e.genStatus === "pending" ? fmt("sched.aiGenerating", String(e.genPrompt ?? "")) : e.mode === "tool" ? String(e.command ?? e.content ?? "") : String(e.content ?? "");
  const renderTaskRow = (e) => {
    const failed = Boolean(e.lastError && String(e.genStatus ?? "") !== "pending");
    const contentText = taskContentText(e);
    const contentKey = String(e.id);
    const contentLong = contentText.split("\n").length > 4 || contentText.length > 220;
    return h(
      "div",
      { key: contentKey, className: `qbot-schedCard${e.enabled === false ? " is-disabled" : ""}${failed ? " is-failed" : ""}` },
      // 顶部：触发时刻 + 类型徽标 + 状态徽标
      h(
        "div",
        { className: "qbot-schedCardHead" },
        h(
          "div",
          { className: "qbot-schedWhen" },
          h("span", { className: "qbot-schedWhenBig", "data-type": String(e.type), title: summarizeType(e) }, triggerBig(e)),
          h("span", { className: "qbot-schedWhenKind", "data-type": String(e.type) }, triggerKind(e))
        ),
        h(
          "div",
          { className: "qbot-schedTop" },
          e.enabled === false ? h("span", { className: "qbot-chip qbot-chipOff" }, t("sched.disabled")) : null,
          failed ? h("span", { className: "qbot-chip qbot-chipError" }, t("common.runFailed")) : null,
          e.genStatus === "pending" ? h("span", { className: "qbot-chip is-active" }, t("sched.scriptGenerating")) : null
        )
      ),
      // 中部：内容 + 元信息
      h(
        "div",
        { className: "qbot-schedCardMain" },
        h(
          "div",
          { className: `qbot-schedContent${contentLong ? " is-clamped" : ""}`, title: contentLong ? t("sched.contentToggle") : void 0 },
          contentText
        ),
        contentLong ? h(
          "button",
          {
            className: "qbot-schedContentToggle",
            type: "button",
            onClick: () => setViewingContent(e)
          },
          t("sched.expandContent")
        ) : null,
        h(
          "div",
          { className: "qbot-schedMeta" },
          // 群聊/单聊归属：按群分组视图里标题已显示群名，这里仍保留便于时间视图辨认。
          h("span", { className: "qbot-schedMetaChat" }, `${t(e.scope === "group" ? "sched.form.scopeGroup" : "idpick.user")} ${chatLabel(String(e.openid ?? ""), e.scope)}`),
          h("span", { className: "qbot-schedMetaSource" }, e.createdBy === "settings" ? t("sched.sourceSettings") : e.createdBy === "ai" ? t("sched.sourceAi") : t("sched.sourceCommand")),
          h(
            "span",
            null,
            e.enabled === false ? t("sched.disabledNoRun") : e.genStatus === "pending" ? t("sched.scriptReadyHint") : fmt("sched.next", e.nextRunAt ? formatTime(e.nextRunAt) : t("sched.noNextRun"))
          ),
          e.genStatus === "pending" ? h(
            "div",
            { className: "qbot-schedGenNotice" },
            h("div", { className: "qbot-schedGenBar", role: "progressbar", "aria-label": t("sched.scriptReadyHint") }, h("span")),
            h("span", null, t("sched.scriptGeneratingHint"))
          ) : null,
          failed ? h(
            "div",
            {
              className: `qbot-schedError${expandedErrors[String(e.id)] ? " is-expanded" : ""}`,
              title: String(e.lastError),
              role: "button",
              tabIndex: 0,
              "aria-expanded": expandedErrors[String(e.id)] === true,
              onClick: () => setExpandedErrors((prev) => ({ ...prev, [String(e.id)]: !prev[String(e.id)] })),
              onKeyDown: (ev) => {
                if (ev.key === "Enter" || ev.key === " ") {
                  ev.preventDefault();
                  setExpandedErrors((prev) => ({ ...prev, [String(e.id)]: !prev[String(e.id)] }));
                }
              }
            },
            String(e.lastError)
          ) : null,
          e.lastSkipAt ? h("span", null, t("sched.lastSkippedPrefix"), formatTime(e.lastSkipAt), "）：", String(e.lastSkipReason ?? t("sched.nothingToSend"))) : null
        )
      ),
      // 右侧操作区：查看/编辑外露，其余进三点菜单（测试、复制、禁用、删除）。
      h(
        "div",
        { className: "qbot-schedOps" },
        h("button", { className: "qbot-btn qbot-schedView", type: "button", onClick: () => setScheduleViewing(e) }, t("sched.view")),
        h("button", { className: "qbot-btn qbot-schedEdit", type: "button", onClick: () => openScheduleEdit(e) }, t("common.edit")),
        h(
          "button",
          {
            className: `qbot-schedMoreBtn${opsMenu?.id === String(e.id) ? " is-on" : ""}`,
            type: "button",
            "aria-label": t("sched.moreActions"),
            "aria-haspopup": "menu",
            "aria-expanded": opsMenu?.id === String(e.id),
            title: t("sched.moreActions"),
            onClick: (ev) => {
              if (opsMenu?.id === String(e.id)) {
                setOpsMenu(null);
                return;
              }
              const r = ev.currentTarget.getBoundingClientRect();
              const MENU_H = 168;
              const spaceBelow = window.innerHeight - r.bottom;
              const placement = spaceBelow < MENU_H && r.top > spaceBelow ? "top" : "bottom";
              setOpsMenu({ id: String(e.id), left: r.right, top: placement === "bottom" ? r.bottom + 4 : r.top - 4, placement });
            }
          },
          h("span", { "aria-hidden": "true" }, "⋮")
        )
      )
    );
  };
  const renderOverview = () => h(
    "div",
    { className: "qbot-schedOverview" },
    ...[
      { key: "total", label: t("sched.overviewTotal"), value: overview.total, tone: "" },
      { key: "enabled", label: t("sched.overviewEnabled"), value: overview.enabled, tone: "is-ok" },
      { key: "today", label: t("sched.overviewToday"), value: overview.today, tone: "is-info" },
      { key: "attention", label: t("sched.overviewAttention"), value: overview.attention, tone: overview.attention > 0 ? "is-warn" : "" }
    ].map(
      (s) => h(
        "div",
        { key: s.key, className: `qbot-schedStat${s.tone ? ` ${s.tone}` : ""}` },
        h("span", { className: "qbot-schedStatLabel" }, s.label),
        h("span", { className: "qbot-schedStatValue" }, String(s.value))
      )
    )
  );
  const renderToolbar = () => h(
    "div",
    { className: "qbot-schedFilterBar" },
    h("input", {
      className: "qbot-schedSearch",
      type: "search",
      value: schedQuery,
      placeholder: t("sched.searchTasks"),
      "aria-label": t("sched.searchTasks"),
      onChange: (ev) => setSchedQuery(String(ev.target.value ?? ""))
    }),
    h(
      "div",
      { className: "qbot-schedViewSeg", role: "group", "aria-label": t("sched.viewGrouped") },
      h("button", {
        type: "button",
        className: `qbot-segBtn${schedView === "group" ? " is-on" : ""}`,
        "aria-pressed": schedView === "group",
        onClick: () => setSchedView("group")
      }, t("sched.viewGrouped")),
      h("button", {
        type: "button",
        className: `qbot-segBtn${schedView === "time" ? " is-on" : ""}`,
        "aria-pressed": schedView === "time",
        onClick: () => setSchedView("time")
      }, t("sched.viewTimeline"))
    )
  );
  const copyDialogCandidates = React21.useMemo(() => {
    const q = copyQuery.trim().toLowerCase();
    const srcScope = copySource?.scope === "c2c" ? "c2c" : "group";
    const byOpenid = /* @__PURE__ */ new Map();
    archiveChats.chats.forEach((c) => {
      if (c.scope === srcScope) byOpenid.set(c.openid, c);
    });
    scheduleModal.items.forEach((it) => {
      const scope = it.scope === "c2c" ? "c2c" : "group";
      const openid = String(it.openid ?? "");
      if (scope !== srcScope || !openid || byOpenid.has(openid)) return;
      byOpenid.set(openid, { scope, openid, name: "", lastSenderName: "", lastTs: "", count: 0 });
    });
    return Array.from(byOpenid.values()).filter((c) => {
      if (!q) return true;
      const name2 = c.scope === "group" ? groupName(c.openid) : c.name;
      return c.openid.toLowerCase().includes(q) || (name2 || "").toLowerCase().includes(q);
    });
  }, [copyQuery, copySource, archiveChats.chats, groupInfoMap, scheduleModal.items]);
  const renderContentDialog = () => {
    if (!viewingContent) return null;
    const e = viewingContent;
    return h(
      "div",
      {
        className: "qbot-modalOverlay qbot-schedContentOverlay",
        role: "dialog",
        "aria-modal": "true",
        "aria-label": t("sched.contentDetailTitle"),
        onMouseDown: (ev) => {
          if (ev.target === ev.currentTarget) setViewingContent(null);
        }
      },
      h(
        "div",
        { className: "qbot-modal qbot-schedContentDialog" },
        h(
          "div",
          { className: "qbot-modalHead" },
          h(
            "div",
            null,
            h("strong", null, t("sched.contentDetailTitle")),
            h("p", null, t("sched.contentDetailSubtitle"))
          ),
          h("button", { className: "qbot-modalClose", type: "button", "aria-label": t("common.close"), onClick: () => setViewingContent(null) }, "×")
        ),
        h(
          "div",
          { className: "qbot-modalBody qbot-schedContentDialogBody" },
          h("div", { className: "qbot-schedContentFull" }, taskContentText(e))
        ),
        h(
          "div",
          { className: "qbot-modalFoot" },
          h("span", { className: "qbot-hint" }, `${t(e.scope === "group" ? "sched.form.scopeGroup" : "idpick.user")} ${chatLabel(String(e.openid ?? ""), e.scope)}`),
          h(
            "div",
            { className: "qbot-viewActions" },
            h("button", { className: "qbot-btn qbot-btnPrimary", type: "button", onClick: () => setViewingContent(null) }, t("common.close"))
          )
        )
      )
    );
  };
  const renderOpsMenu = () => {
    if (!opsMenu) return null;
    const entry = scheduleModal.items.find((it) => String(it.id) === opsMenu.id);
    if (!entry) return null;
    const close = () => setOpsMenu(null);
    const style = {
      left: opsMenu.left,
      top: opsMenu.top,
      ...opsMenu.placement === "bottom" ? {} : { transform: "translateY(-100%)" }
    };
    const item = (key, label, onClick, tone = "") => h("button", {
      key,
      type: "button",
      role: "menuitem",
      className: `qbot-schedOpsItem${tone ? ` is-${tone}` : ""}`,
      onClick: () => {
        close();
        onClick();
      }
    }, label);
    return (0, import_react_dom4.createPortal)(
      h(
        "div",
        {
          ref: opsMenuRef,
          className: `qbot-schedOpsMenu is-${opsMenu.placement}`,
          role: "menu",
          style,
          onMouseDown: (ev) => ev.preventDefault()
        },
        item(
          "test",
          scheduleTesting === String(entry.id) ? t("common.testing") : t("common.test"),
          () => void runOnceSchedule(String(entry.id))
        ),
        item("copy", t("sched.copyTask"), () => openCopyDialog(entry)),
        item(
          "toggle",
          scheduleToggling === String(entry.id) ? entry.enabled === false ? t("sched.enabling") : t("sched.disabling") : entry.enabled === false ? t("conn.enable") : t("sched.disable"),
          () => void toggleSchedule(String(entry.id), entry.enabled !== false)
        ),
        h("div", { className: "qbot-schedOpsSep", role: "separator" }),
        item(
          "delete",
          scheduleRemoving === String(entry.id) ? t("sched.removing") : t("common.delete"),
          () => void removeSchedule(String(entry.id)),
          "danger"
        )
      ),
      document.body
    );
  };
  const renderCopyDialog = () => {
    if (!copySource) return null;
    const srcOpenid = String(copySource.openid ?? "");
    const srcScope = copySource.scope === "c2c" ? "c2c" : "group";
    const allSelectable = copyDialogCandidates.filter((c) => c.openid !== srcOpenid).map((c) => c.openid);
    return h(
      "div",
      { className: "qbot-modalOverlay qbot-schedCopyOverlay", role: "dialog", "aria-modal": "true", "aria-label": t("sched.copyTitle"), onMouseDown: (ev) => {
        if (ev.target === ev.currentTarget) closeCopyDialog();
      } },
      h(
        "div",
        { className: "qbot-modal qbot-schedCopyDialog" },
        h(
          "div",
          { className: "qbot-modalHead" },
          h(
            "div",
            null,
            h("strong", null, t("sched.copyTitle")),
            h("div", { className: "qbot-hint" }, t("sched.copySubtitle"))
          ),
          h("button", { className: "qbot-btn", type: "button", "aria-label": t("common.close"), onClick: closeCopyDialog }, "×")
        ),
        h(
          "div",
          { className: "qbot-modalBody qbot-schedCopyBody" },
          // 源任务预览
          h(
            "div",
            { className: "qbot-schedCopySource" },
            h("div", { className: "qbot-schedCopySectionLabel" }, t("sched.copySource")),
            h(
              "div",
              { className: "qbot-schedCopySourceCard" },
              h("span", { className: "qbot-schedWhenBig" }, triggerBig(copySource)),
              h(
                "div",
                { className: "qbot-schedCopySourceInfo" },
                h("div", { className: "qbot-schedContent is-clamped" }, String(copySource.mode === "tool" ? copySource.command ?? copySource.content ?? "" : copySource.content ?? "")),
                h(
                  "div",
                  { className: "qbot-schedMeta" },
                  h("span", { className: "qbot-chip c-blue" }, triggerKind(copySource)),
                  h("span", { className: "qbot-chip" }, chatLabel(srcOpenid, srcScope))
                )
              )
            ),
            h("div", { className: "qbot-hint qbot-schedCopySummary" }, t("sched.copySummary"))
          ),
          // 目标群选择
          h(
            "div",
            { className: "qbot-schedCopyTargets" },
            h(
              "div",
              { className: "qbot-schedCopyTargetsHead" },
              h("strong", null, t("sched.copySelectTargets")),
              h(
                "div",
                { className: "qbot-schedCopyTargetActions" },
                h("button", { className: "qbot-btn", type: "button", onClick: () => setCopyTargets([...allSelectable]) }, t("sched.copyAll")),
                h("button", { className: "qbot-btn", type: "button", onClick: () => setCopyTargets([]) }, t("sched.copyNone"))
              )
            ),
            h("input", {
              className: "qbot-schedSearch",
              type: "search",
              value: copyQuery,
              placeholder: t("sched.copySearch"),
              "aria-label": t("sched.copySearch"),
              onChange: (ev) => setCopyQuery(String(ev.target.value ?? ""))
            }),
            copyDialogCandidates.length === 0 ? h("div", { className: "qbot-modalState" }, t("sched.copyNoGroups")) : h(
              "div",
              { className: "qbot-schedCopyList qbot-modalListScroll" },
              ...copyDialogCandidates.map((c) => {
                const isSource = c.openid === srcOpenid;
                const checked = copyTargets.includes(c.openid);
                return h(
                  "button",
                  {
                    key: c.openid,
                    type: "button",
                    className: `qbot-schedCopyRow${checked ? " is-checked" : ""}${isSource ? " is-source" : ""}`,
                    "aria-pressed": checked,
                    disabled: isSource,
                    onClick: () => {
                      if (!isSource) toggleCopyTarget(c.openid);
                    }
                  },
                  h("span", { className: "qbot-schedCopyCheck", "aria-hidden": "true" }, checked ? "✓" : ""),
                  h("span", { className: "qbot-schedGroupAvatar", "data-scope": c.scope, "aria-hidden": "true" }, (c.scope === "group" ? groupName(c.openid) : c.name).slice(0, 1)),
                  h("span", { className: "qbot-schedCopyRowName" }, c.scope === "group" ? groupName(c.openid) : c.name || c.openid),
                  isSource ? h("span", { className: "qbot-schedCopyTag" }, t("sched.copySourceTag")) : null
                );
              })
            )
          )
        ),
        h(
          "div",
          { className: "qbot-modalFoot" },
          h("span", { className: "qbot-hint" }, fmt("sched.copySelected", copyTargets.length)),
          h(
            "div",
            { className: "qbot-viewActions" },
            h("button", { className: "qbot-btn", type: "button", disabled: copying, onClick: closeCopyDialog }, t("common.cancel")),
            h(
              "button",
              { className: "qbot-btn qbot-btnPrimary", type: "button", disabled: copying || copyTargets.length === 0, onClick: () => void confirmCopy() },
              copying ? t("sched.copying") : t("sched.copyConfirm")
            )
          )
        )
      )
    );
  };
  return h(
    React21.Fragment,
    null,
    h(
      "div",
      {
        className: `qbot-schedRoot${paneMode ? " is-pane" : ""}`,
        style: ROOT
      },
      ed ? [
        // 顶部返回条：编辑/新增表单很长，先从上面留一个「返回」口，不必滚到底找取消。
        h(
          "div",
          { key: "head", className: "qbot-editHead" },
          h("button", { className: "qbot-btn", type: "button", onClick: closeScheduleEdit }, t("sched.back")),
          h("strong", null, ed.id ? t("sched.editTitle") : t("sched.newTask"))
        ),
        h(
          "div",
          { key: "body", className: "qbot-modalBody" },
          h(
            "div",
            { className: "qbot-editForm qbot-schedForm" },
            scheduleModal.editError && !toast ? h("div", { key: "editErr", className: "qbot-schedNotice is-error" }, scheduleModal.editError) : null,
            section(
              t("sched.form.stepRecipient"),
              t("sched.form.stepRecipientHint"),
              h(
                "div",
                { className: "qbot-editGrid" },
                editRow(
                  t("sched.form.scope"),
                  t("sched.form.scopeHint2"),
                  h(
                    "select",
                    {
                      className: "qbot-settingSelect",
                      value: String(ed.scope),
                      onChange: (ev) => {
                        setEditField("openid", "");
                        setEditField("scope", ev.target.value);
                        if (ev.target.value !== "group") setEditField("atEveryone", false);
                      },
                      "aria-label": t("sched.form.scope")
                    },
                    h("option", { value: "group" }, t("sched.form.scopeGroup")),
                    h("option", { value: "c2c" }, t("sched.form.scopeDm"))
                  )
                ),
                editRow(
                  t("sched.form.recipient"),
                  t("sched.form.recipientHintPicker"),
                  h(OpenIdPicker, {
                    chats: archiveChats.chats,
                    rpcCall,
                    appId: detailAppId,
                    scope: ed.scope === "group" ? "group" : "c2c",
                    value: String(ed.openid ?? ""),
                    loading: archiveChats.loading,
                    error: archiveChats.error,
                    onChange: (v) => setEditField("openid", v),
                    ariaLabel: t("sched.form.recipient")
                  })
                )
              )
            ),
            section(
              t("sched.form.stepTrigger"),
              t("sched.form.stepTriggerHint"),
              h(
                "div",
                { className: "qbot-schedFieldCol" },
                editRow(
                  t("sched.form.trigger"),
                  t("sched.form.triggerHint"),
                  h(
                    "div",
                    { className: "qbot-schedSeg", role: "group", "aria-label": t("sched.form.trigger") },
                    [
                      { v: "daily", label: t("sched.form.dailyShort") },
                      { v: "interval", label: t("sched.form.interval") },
                      { v: "cron", label: "cron" },
                      { v: "at", label: t("sched.form.at") }
                    ].map(
                      (t2) => h(
                        "button",
                        {
                          key: t2.v,
                          type: "button",
                          className: `qbot-segBtn${ed.type === t2.v ? " is-on" : ""}`,
                          "aria-pressed": ed.type === t2.v,
                          onClick: () => {
                            setEditField("type", t2.v);
                            if (t2.v === "interval" && !(Number(ed.minutes) >= 5)) setEditField("minutes", 30);
                            if (t2.v === "cron" && !String(ed.cron ?? "").trim()) setEditField("cron", "0 9 * * *");
                          }
                        },
                        t2.label
                      )
                    )
                  )
                ),
                timeField(ed),
                cronPreview ? h(
                  "div",
                  { className: `qbot-schedPreview${cronPreview.ok ? "" : " is-warn"}` },
                  cronPreview.text
                ) : null,
                // 时区 / 星期是「第二步」的细节，就折在第二步里，别甩到表单末尾去
                advancedBlock(advancedRows)
              )
            ),
            section(
              t("sched.form.stepAction"),
              t("sched.form.stepActionHint"),
              h(
                "div",
                { className: "qbot-schedFieldCol" },
                editRow(
                  t("sched.form.action"),
                  t("sched.form.actionHint"),
                  h(
                    "select",
                    {
                      className: "qbot-settingSelect",
                      value: String(ed.mode ?? "text"),
                      onChange: (ev) => setEditField("mode", ev.target.value),
                      "aria-label": t("sched.form.action")
                    },
                    h("option", { value: "text" }, t("sched.form.text")),
                    h("option", { value: "ai" }, t("sched.form.aiTask")),
                    h("option", { value: "tool" }, t("sched.form.tool"))
                  )
                ),
                actionField(ed)
              )
            )
          )
        ),
        h(
          "div",
          { key: "foot", className: "qbot-modalFoot qbot-schedEditFoot" },
          h(
            "span",
            { className: "qbot-hint" },
            ed.appId && ed.appId !== detailAppId ? fmt("sched.ownerBot", `${ed.appId.slice(0, 4)}••••${ed.appId.slice(-4)}`) : t("sched.saveHint")
          ),
          h(
            "div",
            { className: "qbot-viewActions" },
            h(
              "button",
              {
                className: "qbot-btn",
                type: "button",
                disabled: scheduleModal.saving,
                onClick: closeScheduleEdit
              },
              t("common.cancel")
            ),
            h(
              "button",
              {
                className: "qbot-btn qbot-btnPrimary",
                type: "button",
                disabled: scheduleModal.saving,
                onClick: () => void saveScheduleEdit()
              },
              scheduleModal.saving ? t("common.saving") : ed.id ? t("sched.saveChanges") : t("common.create")
            )
          )
        )
      ] : scheduleViewing ? detailView(scheduleViewing) : h(
        "div",
        { className: `qbot-modalList${scheduleModal.loading && scheduleModal.items.length > 0 ? " is-refreshing" : ""}` },
        [
          schedNotice && !toast ? h(
            "div",
            { key: "notice", className: `qbot-schedNotice is-autoHide${schedNotice.ok ? "" : " is-error"}` },
            schedNotice.text
          ) : null,
          // 吸顶：列表顶端固定「新建任务」与 notice，仅内层列表滚动。
          h(
            "div",
            { key: "scroll", className: "qbot-modalListScroll" },
            scheduleModal.error ? h(
              "div",
              { key: "listErr", className: "qbot-schedNotice is-error" },
              scheduleModal.error
            ) : scheduleModal.items.length === 0 ? scheduleModal.loading ? h(
              "div",
              { key: "loading", className: "qbot-modalState" },
              h("span", { className: "qbot-spinner", "aria-hidden": "true" }),
              t("sched.loadingTasks")
            ) : h(
              "div",
              { key: "empty", className: "qbot-modalState" },
              h("span", null, t("sched.emptyTasks")),
              addTaskBtn
            ) : h(
              "div",
              { key: "listBody", className: "qbot-schedListBody" },
              renderOverview(),
              renderToolbar(),
              visibleItems.length === 0 ? h("div", { className: "qbot-modalState" }, t("sched.searchTasks")) : schedView === "group" ? groupedByChat.map((g) => {
                const collapsed = collapsedGroups[g.key] === true;
                return h(
                  "div",
                  { key: g.key, className: `qbot-schedGroup${collapsed ? " is-collapsed" : ""}` },
                  h(
                    "div",
                    { className: "qbot-schedGroupHead" },
                    h(
                      "button",
                      {
                        type: "button",
                        className: "qbot-schedGroupTitle",
                        "data-scope": g.scope,
                        "aria-expanded": !collapsed,
                        title: collapsed ? t("sched.expandGroup") : t("sched.collapseGroup"),
                        onClick: () => setCollapsedGroups((prev) => ({ ...prev, [g.key]: !collapsed }))
                      },
                      h("span", { className: "qbot-schedCaret", "aria-hidden": "true" }),
                      h("span", { className: "qbot-schedGroupAvatar", "data-scope": g.scope, "aria-hidden": "true" }, g.title.slice(0, 1)),
                      h("span", { className: "qbot-schedGroupName" }, g.title),
                      h("span", { className: "qbot-schedCount" }, `${g.rows.length}`)
                    ),
                    g.key === groupedByChat[0]?.key ? addTaskBtn : null
                  ),
                  collapsed ? null : h("div", { className: "qbot-schedCards" }, ...g.rows.map((e) => renderTaskRow(e)))
                );
              }) : h("div", { className: "qbot-schedCards" }, ...timelineItems.map((e) => renderTaskRow(e)))
            )
          )
        ]
      ),
      !ed && !scheduleViewing ? h(
        "div",
        { className: "qbot-modalFoot" },
        h(
          "span",
          { className: "qbot-hint" },
          scheduleModal.maxPerChat > 0 ? scheduleModal.botScope === "all" ? fmt("sched.allBotsCountPerChatMax", scheduleModal.items.length, scheduleModal.maxPerChat) : fmt("sched.totalCountPerChatMax", scheduleModal.items.length, scheduleModal.maxPerChat) : scheduleModal.botScope === "all" ? fmt("sched.allBotsTotalCount", scheduleModal.items.length) : fmt("sched.totalCount", scheduleModal.items.length)
        ),
        h(
          "div",
          { className: "qbot-viewActions" },
          onClose ? h("button", { className: "qbot-btn qbot-btnPrimary", type: "button", onClick: onClose }, t("common.close")) : null
        )
      ) : null
    ),
    renderContentDialog(),
    renderCopyDialog(),
    renderOpsMenu()
  );
}

// src/client/right-panel/api.ts
var rpcCallRef = null;
function setRpcCall(fn) {
  rpcCallRef = fn;
}
function getRpcCall() {
  return rpcCallRef;
}

// src/client/workbench/schedule-view.tsx
var import_client = require("react-dom/client");

// src/client/right-panel/ScheduleTab.tsx
var React22 = __toESM(require("react"), 1);
var root = {
  display: "flex",
  flexDirection: "column",
  flex: "1 1 auto",
  minHeight: 0,
  boxSizing: "border-box",
  color: "inherit"
};
var body = {
  flex: "1 1 auto",
  minHeight: 0,
  display: "flex",
  flexDirection: "column"
};
function ScheduleTab(props) {
  const { toast } = props ?? {};
  useLocale();
  const [bots, setBots] = React22.useState([]);
  const [scopeAppId, setScopeAppId] = React22.useState("");
  const [loadingBots, setLoadingBots] = React22.useState(true);
  const [botError, setBotError] = React22.useState("");
  const loadBots = React22.useCallback(async () => {
    const call = getRpcCall();
    if (!call) return;
    setLoadingBots(true);
    setBotError("");
    try {
      const res = await call("bots.list");
      if (res.ok) {
        const v = val(res) ?? {};
        setBots(Array.isArray(v.bots) ? v.bots : []);
      } else {
        setBotError(errText(res.error));
      }
    } catch (e) {
      setBotError(e instanceof Error ? e.message : String(e));
    } finally {
      setLoadingBots(false);
    }
  }, []);
  React22.useEffect(() => {
    void loadBots();
  }, [loadBots]);
  const forceScope = scopeAppId ? "current" : "all";
  const detailAppId = scopeAppId || "";
  const rpc = getRpcCall();
  return h(
    "div",
    // .qbot-schedPanel 声明容器查询作用域：面板拖拽宽度时按实际宽度响应式降级/升级布局。
    { className: "qbot-schedPanel", style: root },
    h(
      "div",
      { className: "qbot-schedToolbar" },
      h(
        "label",
        { className: "qbot-fieldInline", htmlFor: "qbot-sched-scope" },
        h("span", { className: "qbot-fieldInlineLabel" }, t("panel.scope")),
        h(
          "select",
          {
            id: "qbot-sched-scope",
            className: "qbot-settingSelect",
            value: scopeAppId,
            disabled: loadingBots && bots.length === 0,
            onChange: (ev) => setScopeAppId(String(ev.target.value)),
            "aria-label": t("panel.scope")
          },
          h("option", { value: "" }, t("sched.scopeAllBots")),
          bots.map(
            (b) => h("option", { key: b.appId, value: b.appId }, `${b.appIdMasked ?? b.appId}${b.primary ? " ★" : ""}`)
          )
        )
      ),
      h(
        "button",
        {
          className: "qbot-btn qbot-schedRefresh",
          type: "button",
          onClick: () => void loadBots(),
          disabled: loadingBots
        },
        loadingBots ? t("panel.loading") : t("common.refresh")
      )
    ),
    botError ? h("div", { className: "qbot-schedPanelError" }, botError) : rpc ? h(
      "div",
      { style: body, key: scopeAppId || "all" },
      h(ScheduleManager, { rpcCall: rpc, detailAppId, forceScope, toast })
    ) : h("div", { className: "qbot-modalState" }, t("panel.loading"))
  );
}

// src/client/workbench/schedule-view.tsx
var QQBOT_WORKBENCH_VIEW_ID = "@sunjuntao/dsh-qqbot.schedule";
function getWorkbenchApi() {
  try {
    const w = window;
    const api = w.__dshFileWorkbenchWorkbench__;
    if (api && api.activityBar && typeof api.activityBar.register === "function") return api;
  } catch {
  }
  return null;
}
var installed = false;
function installScheduleWorkbenchView() {
  if (installed) return;
  installed = true;
  const attempt = (n) => {
    const api = getWorkbenchApi();
    if (api) {
      api.activityBar.register({
        id: QQBOT_WORKBENCH_VIEW_ID,
        title: { zh: "QQ 定时消息", en: "QQ Scheduled Messages" },
        icon: "clock",
        order: 60,
        mount(el, ctx) {
          el.style.minHeight = "0";
          el.style.overflowY = "auto";
          el.style.overflowX = "hidden";
          el.style.position = "relative";
          el.style.boxSizing = "border-box";
          const onWheel = (e) => {
            if (!e.deltaY) return;
            const max = el.scrollHeight - el.clientHeight;
            if (max <= 1) return;
            const atTop = el.scrollTop <= 0;
            const atBottom = el.scrollTop >= max - 1;
            if (e.deltaY < 0 && atTop || e.deltaY > 0 && atBottom) return;
            const unit = e.deltaMode === 1 ? 18 : e.deltaMode === 2 ? el.clientHeight : 1;
            el.scrollTop += e.deltaY * unit;
            e.preventDefault();
            e.stopPropagation();
          };
          el.addEventListener("wheel", onWheel, { passive: false, capture: true });
          const KEY = "__qbotSchedReact__";
          const store = el;
          let entry = store[KEY];
          let container;
          let root2;
          if (entry && entry.root) {
            container = entry.container;
            root2 = entry.root;
          } else {
            container = document.createElement("div");
            container.className = "qbot-schedReactRoot";
            container.style.cssText = "min-height:100%;width:100%;box-sizing:border-box";
            el.appendChild(container);
            root2 = (0, import_client.createRoot)(container);
            store[KEY] = { root: root2, container };
          }
          root2.render(
            h(ScheduleTab, {
              toast: typeof ctx?.toast === "function" ? (lvl, msg) => ctx.toast(lvl, msg) : void 0
            })
          );
          return () => {
            el.removeEventListener("wheel", onWheel, { capture: true });
            try {
              store[KEY] = void 0;
            } catch {
            }
            try {
              root2.unmount();
            } catch {
            }
            try {
              container.remove();
            } catch {
            }
          };
        }
      });
      return;
    }
    if (n < 150) window.setTimeout(() => attempt(n + 1), 200);
  };
  attempt(0);
}

// src/client/workbench/sched-send-tasks.ts
var WS_PATH = "/qqbot-settings/events";
var RECONNECT_MAX_MS = 3e4;
var installed2 = false;
function installSchedSendTasks() {
  if (installed2 || typeof window === "undefined") return;
  installed2 = true;
  connectWithBackoff();
}
function connectWithBackoff() {
  let backoff = 1e3;
  const open = () => {
    let ws;
    try {
      ws = new WebSocket(`${location.protocol === "https:" ? "wss:" : "ws:"}//${location.host}${WS_PATH}`);
    } catch {
      scheduleReconnect();
      return;
    }
    ws.onopen = () => {
      backoff = 1e3;
    };
    ws.onmessage = (ev) => {
      handleFrame(typeof ev.data === "string" ? ev.data : "");
    };
    ws.onclose = () => scheduleReconnect();
    ws.onerror = () => {
      try {
        ws.close();
      } catch {
      }
    };
  };
  const scheduleReconnect = () => {
    setTimeout(open, backoff);
    backoff = Math.min(backoff * 2, RECONNECT_MAX_MS);
  };
  open();
}
function handleFrame(text) {
  if (!text) return;
  let event = "";
  let data = null;
  try {
    const parsed = JSON.parse(text);
    event = typeof parsed.event === "string" ? parsed.event : "";
    data = parsed.data ?? null;
  } catch {
    return;
  }
  if (event !== "sched-send") return;
  const info = data;
  if (!info || typeof info.summary !== "string") return;
  const api = getBackgroundTasks();
  if (!api) return;
  const detail = info.appId ? `${info.appId} · ${info.summary}` : info.summary;
  const task = api.start(t("sched.bg.send"), { detail });
  if (info.skipped) {
    task.done(info.reason ?? t("sched.bg.skipped"));
  } else if (info.ok) {
    task.done(t("sched.bg.sent"));
  } else {
    task.fail(info.reason ?? "failed");
  }
}

// src/client/update-store.ts
var UPDATE_IDLE = { busy: false, message: "", done: false };
var updateStore = /* @__PURE__ */ (() => {
  let current = UPDATE_IDLE;
  const listeners2 = /* @__PURE__ */ new Set();
  return {
    snapshot() {
      return current;
    },
    publish(next) {
      current = next.busy ? next : UPDATE_IDLE;
      for (const listener of [...listeners2]) {
        try {
          listener(next);
        } catch {
        }
      }
    },
    subscribe(listener) {
      listeners2.add(listener);
      return () => {
        listeners2.delete(listener);
      };
    }
  };
})();
function publishUpdate(next) {
  updateStore.publish(next);
}

// src/client/styles.ts
var CSS_TEXT = `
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

/* 页面级提示：整页只有这一个浮层提示（错误 + 主动操作结果 + 更新进度），
   tone 决定配色、5~8 秒自动消失、点击即关。定位规则写在文件末尾（必须在
   .qbot-detailToast 之后，否则被它的 margin/top 覆盖）。 */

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
/* 测试执行结果横幅（列表顶部） */
.qbot-schedNotice { min-width: 0; max-width: calc(100% - 16px); margin: 8px; padding: 8px 12px; border-radius: 8px; font-size: 12px; line-height: 1.5; border: 1px solid color-mix(in srgb, var(--q-business) 34%, transparent); background: color-mix(in srgb, var(--q-business) 8%, transparent); color: var(--q-business); flex: none; overflow-wrap: anywhere; word-break: break-word; white-space: pre-wrap; max-height: 32vh; overflow-y: auto; overscroll-behavior: contain; }
.qbot-schedNotice.is-error { border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary, #d54941) 34%, transparent); background: color-mix(in srgb, var(--dsw-alias-state-error-primary, #d54941) 8%, transparent); color: var(--dsw-alias-state-error-primary, #d54941); }
/* 成功提示：8 秒内保持可读，最后 0.8s 淡出后由组件卸载（见自动收起定时器） */
@keyframes qbotNoticeOut { 0%, 90% { opacity: 1; } 100% { opacity: 0; } }
.qbot-schedNotice.is-autoHide { animation: qbotNoticeOut 8s ease-in forwards; }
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

/* 平台能力操作结果 / 页面级提示共用的 toast 本体：配色与圆角由这里给，
   吸顶定位交给文件末尾的 .qbot-pageToast（两处叠加使用）。 */
.qbot-detailToast { min-width: 0; padding: 12px 12px; border: 1px solid var(--dsw-alias-border-l2, #e5e6eb); border-radius: 8px; font-size: 12px; line-height: 1.5; overflow-wrap: anywhere; cursor: pointer; background: var(--dsw-alias-bg-layer-1, #fff); }
.qbot-detailToast.is-error { border: 1px solid color-mix(in srgb, var(--dsw-alias-state-error-primary, #d54941) 35%, transparent); background: color-mix(in srgb, var(--dsw-alias-state-error-primary, #d54941) 8%, var(--dsw-alias-bg-layer-1, #fff)); color: var(--dsw-alias-state-error-primary, #d54941); }
.qbot-detailToast.is-success { border: 1px solid color-mix(in srgb, var(--q-business) 35%, transparent); background: color-mix(in srgb, var(--q-business) 8%, var(--dsw-alias-bg-layer-1, #fff)); color: var(--q-business); }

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
/* ── 平台能力弹窗：头部下方吸顶提示 + 自滚动主体 ── */
.qbot-ptDialogToast { position: static; top: auto; z-index: auto; margin: 0 20px 2px; }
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
.qbot-cmPaneHead { flex: none; display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 28px; }
.qbot-cmPaneHead strong { color: var(--dsw-alias-label-primary, #1f2329); font-size: 13px; font-weight: 700; }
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
.qbot-cmIssues.is-empty { max-height: none; color: var(--dsw-alias-state-success-primary, #2ea121); font-size: 12px; padding: 4px 2px; }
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
.qbot-gvSubToast { position: sticky; top: 52px; z-index: 3; margin: 0 16px 8px; }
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
.qbot-sideDot[data-tone="success"] { background: var(--dsw-alias-state-success-primary, #20a162); }
.qbot-sideDot[data-tone="warning"] { background: var(--dsw-alias-state-warn-primary, var(--dsw-alias-state-warn-label, var(--dsw-alias-state-warn-label, #b26a00))); }
.qbot-sideDot[data-tone="error"] { background: var(--dsw-alias-state-error-primary, #d54941); }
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
.qbot-sideRow { width: auto; }
}

/* 页面级提示定位（整页唯一的一条 toast）：吸顶在页头之下（页头 sticky 高约 45px）。
   必须写在 .qbot-detailToast 之后 —— 同特异度下后出现者生效。 */
.qbot-pageToast { position: sticky; top: 48px; z-index: 45; margin: 0 0 12px; }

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
/* 令牌同时挂给设置分区根类（.qbot-sec）：分区渲染在宿主设置面板的滚动容器里，
   拿不到 .qbot-page 这层壳，但按钮/文字/线条用的是同一套 --q-* 令牌。 */
.qbot-page, .qbot-sec {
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
  --q-warn: var(--dsw-alias-state-warn-primary, var(--q-warn, #f59e0b));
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

/* ── 4. 左栏：改成 DSH 设置面板的导航规格（188px / 40px 行 / 12px 圆角） ── */
.qbot-side {
  flex: 0 0 188px;
  gap: 4px;
  padding: 16px 12px 0 0;
  border-right: .5px solid var(--q-line-2);
}
.qbot-sideHead {
  padding: 0 12px 8px;
  font: var(--q-fs-12);
  font-weight: 500;
  letter-spacing: 0;
  color: var(--q-fg-3);
}
.qbot-sideRow {
  height: 40px;
  padding: 8px 16px 8px 12px;
  border-radius: var(--q-r-md);
  font: var(--q-fs-14);
  color: var(--q-fg-1);
}
.qbot-sideRow:hover { background: var(--q-hover); }
.qbot-sideRow.is-active {
  background: var(--dsw-specific-sidebar-nav-item-active, #ebeef2);
  color: var(--q-fg-1);
  font-weight: 500;
}
.qbot-sideChip {
  border: 0;
  border-radius: var(--q-r-xs);
  padding: 2px 8px;
  font: var(--q-fs-11);
  background: var(--q-bg-subtle);
  color: var(--q-fg-2);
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

/* ── 11. 提示条统一：内联 indicator（状态三级底 + 状态字 + 20% 描边） ──── */
.qbot-pageToast,
.qbot-detailToast,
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
.qbot-pageToast.is-success,
.qbot-detailToast.is-success,
.qbot-schedNotice:not(.is-error) {
  border-color: color-mix(in srgb, var(--q-ok) 20%, transparent);
  background: var(--dsw-alias-state-success-tertiary, #e6faed);
  color: var(--q-ok);
}
.qbot-pageToast.is-error,
.qbot-detailToast.is-error,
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

/* 左栏机器人行：整行是容器（含右侧 ⋯ 菜单），主体是内部按钮 —— button 里不能再嵌菜单。 */
.qbot-sidePick {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 8px;
  height: 100%;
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
.qbot-sideRow .qbot-botMenu { margin-left: 2px; }
.qbot-sideRow .qbot-botMenuBtn { width: 22px; height: 22px; font-size: 14px; opacity: .55; }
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

/* ── 18. 主机器人：右上角一枚金色小标记（不再整行描边，行高/底色都不受影响） ── */
.qbot-sideRow,
.qbot-botCard { position: relative; }
.qbot-primaryMark {
  position: absolute;
  top: 4px;
  right: 4px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--q-gold, #d4a017);
  box-shadow: 0 0 0 2px var(--q-bg-1);
  pointer-events: none;
}
.qbot-botCard .qbot-primaryMark { top: 10px; right: 10px; }

/* ── 19. 顶部 chrome：页头一行 + 右栏自己的 tab 条 ───────────────────────
   布局约定：左右两列，左列是机器人列表（顶到页头下沿），右列顶部才是 tab 条。
   页头只放「标题 + 检查更新」，不再横跨 tab 行；tab 条留在右栏，跟着内容走。 */
.qbot-title {
  position: sticky;
  top: 0;
  z-index: 40;
  display: block;
  margin: -2px 0 0;
  padding: 8px 0;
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

/* 机器人卡片网格：一张卡一个机器人；面板窄到装不下两列时自动落成一列 */
.qbot-secBots { min-width: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 12px; }
.qbot-secBot {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 12px 16px;
  border-radius: var(--q-r-lg);
  background: var(--q-card);
}
.qbot-secBotHead { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-width: 0; }
/* 主机器人标记：金色文字（--q-gold 只定义在工作台壳上，这里走回退值） */
.qbot-secBotRole { flex: none; font: var(--q-fs-12); color: var(--q-gold, #d4a017); }
/* 卡片内是单列事实：卡片宽 240px 起，两列会把时间戳挤成省略号 */
.qbot-secBot .qbot-secFacts { grid-template-columns: minmax(0, 1fr); gap: 8px; }
.qbot-secBotFoot { display: flex; align-items: center; justify-content: flex-end; gap: 8px; }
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
`;

// src/client/install-styles.ts
function installStyles() {
  if (typeof document === "undefined") return () => {
  };
  const existing = document.querySelector('style[data-plugin-css="dsh-qqbot"]');
  if (existing) return () => {
  };
  const style = document.createElement("style");
  style.dataset.plugin = "@sunjuntao/dsh-qqbot";
  style.dataset.pluginCss = "dsh-qqbot";
  style.textContent = CSS_TEXT;
  document.head.append(style);
  return () => style.remove();
}

// src/client/index.tsx
var name = "qqbot-settings";
var inject = ["slots", "connection", "locale"];
var RPC_CHANNEL = "/qqbot-settings";
var QQBOT_PANEL_ID = "qqbot";
var QQBOT_SECTION_ID = "qqbot";
var NOTICE_TTL_SECONDS = 8;
var GUILD_UI_VISIBLE = false;
function QqbotSettingsTab({ rpcCall }) {
  const [bots, setBots] = React23.useState(null);
  const [catalogs, setCatalogs] = React23.useState(EMPTY_CATALOGS);
  const [form, setForm] = React23.useState({});
  const [autoReplies, setAutoReplies] = React23.useState({});
  const [detailAppId, setDetailAppId] = React23.useState("");
  const [view, setView] = React23.useState({ kind: "overview" });
  const [pickerOpen, setPickerOpen] = React23.useState(false);
  const [notice, setNotice] = React23.useState("");
  const [noticeTone, setNoticeTone] = React23.useState("success");
  const flash = React23.useCallback((text, tone = "success") => {
    setNoticeTone(tone);
    setNotice(text);
  }, []);
  const [reconnecting, setReconnecting] = React23.useState(false);
  const [update, setLocalUpdate] = React23.useState(() => updateStore.snapshot());
  const setUpdate = publishUpdate;
  React23.useEffect(() => updateStore.subscribe(setLocalUpdate), []);
  const refresh = React23.useCallback(async (appId) => {
    try {
      const [s, c, b, cat, ar] = await Promise.all([
        rpcCall("status"),
        rpcCall("config.get", appId ? { appId } : {}),
        rpcCall("bots.list"),
        rpcCall("catalogs"),
        rpcCall("autoReply.list")
      ]);
      if (!s.ok) flash(errText(s.error ?? t("common.statusReadFailed")), "error");
      if (c.ok) {
        const stored = val(c)?.config ?? {};
        setForm({ ...stored });
      }
      if (b.ok) setBots(val(b) ?? null);
      if (cat.ok) setCatalogs({ ...EMPTY_CATALOGS, ...val(cat) ?? {} });
      if (ar.ok) setAutoReplies(val(ar)?.map ?? {});
    } catch (error) {
      flash(error instanceof Error ? error.message : String(error), "error");
    }
  }, [rpcCall, flash]);
  React23.useEffect(() => {
    void refresh();
  }, [refresh]);
  React23.useEffect(() => {
    const list = bots?.bots ?? [];
    if (!list.length) {
      if (detailAppId) setDetailAppId("");
      return;
    }
    if (detailAppId && list.some((b) => b.appId === detailAppId)) return;
    setDetailAppId(list[0].appId);
  }, [bots, detailAppId]);
  React23.useEffect(() => {
    const closeAll = (keep) => {
      document.querySelectorAll("details.qbot-botMenu[open]").forEach((el) => {
        if (keep && el.contains(keep)) return;
        el.open = false;
      });
    };
    const onPointerDown = (ev) => closeAll(ev.target);
    const onKeyDown = (ev) => {
      if (ev.key === "Escape") closeAll();
    };
    document.addEventListener("pointerdown", onPointerDown, true);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown, true);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);
  React23.useEffect(() => {
    if (!detailAppId) return void 0;
    let alive = true;
    rpcCall("config.get", { appId: detailAppId }).then((res) => {
      if (!alive) return;
      if (res.ok) setForm({ ...val(res)?.config ?? {} });
    });
    return () => {
      alive = false;
    };
  }, [detailAppId, rpcCall]);
  const saveField = async (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    const res = await rpcCall("config.save", { appId: detailAppId || void 0, [key]: value });
    if (!res.ok) {
      const message = fmt("notice.saveFailedPrefix", errText(res.error));
      flash(message, "error");
      return { ok: false, error: message };
    }
    setNotice("");
    await refresh(detailAppId || void 0);
    return { ok: true, data: val(res) };
  };
  const noticeLeft = useCountdown(notice, NOTICE_TTL_SECONDS, () => setNotice(""));
  const setPrimaryBot = async (appId) => {
    setNotice("");
    const res = await rpcCall("bots.setPrimary", { appId });
    flash(res.ok ? t("notice.setPrimary") : fmt("notice.operationFailedPrefix", errText(res.error)), res.ok ? "success" : "error");
    if (res.ok) await refresh();
  };
  const toggleEnabled = async (bot, enabled) => {
    setNotice("");
    const res = await rpcCall("bots.enable", { appId: bot.appId, enabled });
    flash(res.ok ? enabled ? t("notice.botEnabled") : t("notice.botDisabled") : fmt("notice.operationFailedPrefix", errText(res.error)), res.ok ? "success" : "error");
    if (res.ok) await refresh();
  };
  const removeBot = async (bot) => {
    if (!await confirmDlg({ message: fmt("conn.removeConfirm", bot.appIdMasked), danger: true })) return;
    setNotice("");
    const res = await rpcCall("bots.remove", { appId: bot.appId });
    if (res.ok) {
      setDetailAppId("");
      setView({ kind: "overview" });
      await refresh();
      flash(t("notice.botRemoved"));
    } else {
      flash(fmt("notice.removeFailedPrefix", errText(res.error)), "error");
    }
  };
  const retryConnection = async () => {
    setNotice("");
    setReconnecting(true);
    try {
      const res = await rpcCall("bots.reconnect", detailAppId ? { appId: detailAppId } : {});
      if (res.ok) await refresh();
      flash(res.ok ? t("notice.reconnectStarted") : fmt("notice.retryFailedPrefix", errText(res.error)), res.ok ? "success" : "error");
    } finally {
      setReconnecting(false);
    }
  };
  const runUpdateCheck = async () => {
    setUpdate({ busy: true, message: t("update.checking"), done: false });
    try {
      const res = await rpcCall("update.check");
      if (!res.ok) {
        setUpdate({ busy: false, message: fmt("notice.checkFailedPrefix", errText(res.error)), done: false });
        return;
      }
      const v = val(res) ?? {};
      if (!v.hasUpdate) {
        setUpdate({ busy: false, message: fmt("update.noNewVersion", v.current || "?"), done: false });
        return;
      }
      setUpdate({ busy: true, message: fmt("update.found", v.latest ?? "?"), done: false });
      const applied = await rpcCall("update.apply");
      if (applied.ok) {
        const r = val(applied) ?? {};
        setUpdate({
          busy: false,
          message: fmt("update.updatedTo", r.updatedTo ?? v.latest ?? "?"),
          done: true
        });
      } else {
        setUpdate({ busy: false, message: fmt("notice.updateFailedPrefix", errText(applied.error)), done: false });
      }
    } catch (error) {
      setUpdate({
        busy: false,
        message: fmt("notice.checkFailedPrefix", error instanceof Error ? error.message : String(error)),
        done: false
      });
    }
  };
  React23.useEffect(() => {
    if (!update.message || update.busy) return void 0;
    const timer = setTimeout(() => publishUpdate({ ...update, message: "" }), NOTICE_TTL_SECONDS * 1e3);
    return () => clearTimeout(timer);
  }, [update]);
  const groupOverrides = form.groupOverrides && typeof form.groupOverrides === "object" && !Array.isArray(form.groupOverrides) ? form.groupOverrides : {};
  const overrideIds = React23.useMemo(() => Object.keys(groupOverrides), [groupOverrides]);
  const overrideGroupInfos = useGroupInfos(rpcCall, detailAppId, overrideIds);
  const overrideChips = (openid, ov) => {
    const parts = [];
    if (ov.chatMode === "direct") parts.push(t("session.chatModeDirect"));
    else if (ov.chatMode === "agent") parts.push(t("session.chatModeAgent"));
    if (ov.directHistoryMax !== void 0) parts.push(fmt("group.summaryDirectHistory", String(ov.directHistoryMax)));
    if (ov.groupFullReply !== void 0) parts.push(fmt("group.summaryFullReply", ov.groupFullReply ? t("sched.form.onShort") : t("sched.form.offShort")));
    if (ov.valueThreshold !== void 0) parts.push(fmt("group.summaryThreshold", String(ov.valueThreshold)));
    if (ov.atContextMessages !== void 0) parts.push(fmt("group.summaryContext", String(ov.atContextMessages)));
    if (ov.groupCooldownMs !== void 0) parts.push(fmt("group.summaryGroupCooldown", cooldownLabel(Number(ov.groupCooldownMs))));
    if (ov.senderCooldownMs !== void 0) parts.push(fmt("group.summarySenderCooldown", cooldownLabel(Number(ov.senderCooldownMs))));
    if (ov.replyChunkChars !== void 0) parts.push(fmt("group.summaryChunk", String(ov.replyChunkChars)));
    if (ov.maxRepliesPerMessage !== void 0) parts.push(fmt("group.summaryMaxReplies", String(ov.maxRepliesPerMessage)));
    if (ov.markdownReply !== void 0) parts.push(fmt("group.summaryMarkdown", ov.markdownReply ? t("sched.form.onShort") : t("sched.form.offShort")));
    if (ov.memoryEnabled !== void 0) parts.push(fmt("group.summaryMemory", ov.memoryEnabled ? t("sched.form.onShort") : t("sched.form.offShort")));
    if (Array.isArray(ov.bannedWords) && ov.bannedWords.length > 0) parts.push(fmt("group.summaryBannedWords", ov.bannedWords.length));
    const keywords = autoReplies[openid];
    if (Array.isArray(keywords) && keywords.length > 0) parts.push(fmt("group.summaryAutoReplies", String(keywords.length)));
    return parts;
  };
  const removeOverride = async (openid) => {
    if (!await confirmDlg({ message: fmt("group.removeConfirm", `${openid.slice(0, 10)}…`), danger: true })) return;
    const next = { ...groupOverrides };
    delete next[openid];
    await saveField("groupOverrides", next);
  };
  const saveGroupAutoReplies = async (openid, rules) => {
    const res = await rpcCall("autoReply.save", { groupOpenid: openid, rules });
    if (!res.ok) {
      const message = fmt("notice.saveFailedPrefix", errText(res.error));
      flash(message, "error");
      return { ok: false, error: message };
    }
    const data = val(res) ?? {};
    const map = data.map ?? {};
    setAutoReplies(map);
    const saved = map[openid];
    if (rules.length > 0 && (!Array.isArray(saved) || saved.length !== rules.length)) {
      const message = fmt("notice.groupOverrideSaveNoEffect", `${openid.slice(0, 10)}…`);
      flash(message, "error");
      return { ok: false, error: message };
    }
    return { ok: true };
  };
  const modelGroups = () => {
    const groups2 = [];
    const index = /* @__PURE__ */ new Map();
    const seen = /* @__PURE__ */ new Set();
    const push = (groupLabel, option) => {
      if (seen.has(option.value)) return;
      seen.add(option.value);
      const at = index.get(groupLabel);
      if (at === void 0) {
        index.set(groupLabel, groups2.length);
        groups2.push({ label: groupLabel, options: [option] });
      } else {
        groups2[at].options.push(option);
      }
    };
    const cur = String(form.model ?? "").trim();
    if (cur && !catalogs.models.some((m) => m && typeof m.id === "string" && m.id === cur)) {
      push(t("sched.scopeCurrent"), { value: cur, label: fmt("notice.currentSuffix", cur) });
    }
    for (const m of catalogs.models) {
      if (!m || typeof m.id !== "string" || !m.id) continue;
      const slash = m.id.indexOf("/");
      const label = String(m.group ?? (slash > 0 ? m.id.slice(0, slash) : t("session.model")));
      push(label, { value: m.id, label: typeof m.label === "string" && m.label ? m.label : m.id });
    }
    return groups2;
  };
  const withCurrent = (candidates, current, labelFn) => {
    const list = candidates.map((n) => ({ value: String(n), label: labelFn ? labelFn(n) : String(n) }));
    const cur = Number(current);
    if (Number.isSafeInteger(cur) && !candidates.includes(cur)) {
      list.unshift({ value: String(cur), label: labelFn ? labelFn(cur) : String(cur) });
    }
    return list;
  };
  const numSelect = (key, candidates, labelFn) => {
    const labels = fieldLabels();
    const helps = fieldHelp();
    return SettingRow({
      label: labels[key] ?? key,
      desc: helps[key] ?? "",
      control: h("select", {
        className: "qbot-settingSelect",
        value: String(form[key] ?? ""),
        onChange: (event) => void saveField(key, Number(event?.target?.value)),
        "aria-label": labels[key] ?? key
      }, withCurrent(candidates, form[key], labelFn).map((o) => h("option", { key: o.value, value: o.value }, o.label)))
    });
  };
  const numSwitchRow = (key, label, desc, onVal, offVal = 0) => SettingRow({
    label,
    desc,
    control: h("input", {
      type: "checkbox",
      className: "qbot-switch",
      checked: Number(form[key] ?? offVal) > offVal,
      onChange: (e) => void saveField(key, e.target.checked ? onVal : offVal),
      "aria-label": label
    })
  });
  const detailBot = React23.useMemo(
    () => bots?.bots.find((b) => b.appId === detailAppId) ?? null,
    [bots, detailAppId]
  );
  const botState = (bot) => {
    if (!bot.enabled) return { tone: "neutral", text: t("status.disabled") };
    return bot.ws?.state === "connected" ? { tone: "success", text: t("status.connected") } : bot.ws?.state === "connecting" ? { tone: "warning", text: t("status.connecting") } : { tone: "error", text: t("status.disconnected") };
  };
  const botSideMenu = (bot, isCurrent) => {
    const stop = (fn) => (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      const menu = ev.currentTarget.closest?.("details");
      if (menu) menu.open = false;
      fn();
    };
    return h(
      "details",
      {
        className: "qbot-botMenu",
        onKeyDown: (ev) => {
          if (ev.key !== "Escape") return;
          ev.currentTarget.open = false;
          ev.currentTarget.firstElementChild?.focus?.();
        }
      },
      h("summary", { className: "qbot-botMenuBtn", "aria-label": t("common.note"), "aria-haspopup": "menu" }, "⋯"),
      h(
        "div",
        { className: "qbot-botMenuList", role: "group" },
        !bot.primary ? h("button", {
          key: "primary",
          type: "button",
          className: "qbot-menuItem",
          onClick: stop(() => void setPrimaryBot(bot.appId))
        }, t("conn.setPrimary")) : null,
        h("button", {
          key: "enable",
          type: "button",
          className: "qbot-menuItem",
          onClick: stop(() => void toggleEnabled(bot, !bot.enabled))
        }, bot.enabled ? t("conn.disable") : t("conn.enable")),
        isCurrent ? h("button", {
          key: "retry",
          type: "button",
          className: "qbot-menuItem",
          disabled: reconnecting,
          onClick: stop(() => void retryConnection())
        }, reconnecting ? t("conn.checking") : t("conn.retry")) : null,
        h("button", {
          key: "remove",
          type: "button",
          className: "qbot-menuItem is-danger",
          onClick: stop(() => void removeBot(bot))
        }, t("conn.remove"))
      )
    );
  };
  const groups = Array.isArray(form.allowGroups) ? form.allowGroups : [];
  const runtimeAlert = bots && !bots.runtimeReady ? h(
    "div",
    { className: "qbot-statusNotice qbot-runtimeNotice", role: "alert" },
    h("strong", null, t("runtime.disabled")),
    h("span", null, t("runtime.disabledHint")),
    h("button", {
      className: "qbot-btn",
      type: "button",
      onClick: () => void refresh()
    }, t("runtime.recheck"))
  ) : null;
  const effectivePermission = String(form.permissionPreset ?? "").trim() || catalogs.permissionDefaultPreset;
  const permissionDesc = (catalogs.permissionPresets ?? []).find((p) => p.id === effectivePermission)?.description;
  const permissionHint = permissionDesc ? `${t("session.permissionHint")} ${permissionDesc}` : t("session.permissionHint");
  const pane = (_title, _hint, body2) => h("div", { className: "qbot-pane" }, body2);
  const switchOf = new Map(switchDefs().map((it) => [it.key, it]));
  const switchRow = (key) => {
    const it = switchOf.get(key);
    if (!it) return null;
    return SettingRow({
      rowKey: key,
      label: it.label,
      desc: it.desc,
      control: h("input", {
        type: "checkbox",
        className: "qbot-switch",
        checked: Boolean(form[key] ?? it.def),
        onChange: (e) => void saveField(key, e.target.checked),
        "aria-label": it.label
      })
    });
  };
  const workspaceRow = SettingRow({
    label: t("session.workspace"),
    desc: t("session.workspaceHint"),
    // 控件是「路径 code + 选择目录按钮」，塞进 200px 会把路径压成一坨 → 走 is-wide 通栏布局。
    wide: true,
    control: h(
      "div",
      { className: "qbot-inlineActions" },
      h(
        "code",
        { className: "qbot-workspacePath", title: String(form.workspacePath ?? "") },
        String(form.workspacePath ?? "").trim() || t("session.defaultWorkspace")
      ),
      h("button", { className: "qbot-btn", type: "button", onClick: () => setPickerOpen(true) }, t("session.chooseDir"))
    )
  });
  const modelRow = SettingRow({
    label: t("session.model"),
    desc: t("session.modelHint"),
    control: h(
      "select",
      {
        key: `model-${String(form.model ?? "")}-${catalogs.models.length}`,
        className: "qbot-settingSelect",
        value: String(form.model ?? ""),
        onChange: (e) => void saveField("model", e.target.value),
        "aria-label": t("session.model")
      },
      h("option", { value: "" }, t("session.followDefaultModel")),
      modelGroups().map((g) => h(
        "optgroup",
        { key: g.label, label: g.label },
        g.options.map((o) => h("option", { key: o.value, value: o.value }, o.label))
      ))
    )
  });
  const presetRow = SettingRow({
    label: t("session.preset"),
    desc: t("session.presetHint"),
    control: h("select", {
      className: "qbot-settingSelect",
      value: String(form.agentPreset ?? ""),
      onChange: (e) => void saveField("agentPreset", e.target.value),
      "aria-label": t("session.preset")
    }, presetOptions(catalogs.agentPresets).map((o) => h("option", { key: o.value, value: o.value }, o.label)))
  });
  const localeRow = SettingRow({
    rowKey: "replyLocale",
    label: t("replyLocale.label"),
    desc: t("replyLocale.hint"),
    control: h(
      "select",
      {
        className: "qbot-settingSelect",
        value: String(form.replyLocale ?? "zh"),
        onChange: (e) => void saveField("replyLocale", e.target.value),
        "aria-label": t("replyLocale.labelShort")
      },
      h("option", { value: "zh" }, t("replyLocale.zh")),
      h("option", { value: "en" }, "English")
    )
  });
  const bannedWordsRow = SettingRow({
    rowKey: "bannedWords",
    wide: true,
    label: t("feature.bannedWords"),
    desc: t("feature.bannedWordsHint"),
    control: TextArea({
      rows: 2,
      defaultValue: Array.isArray(form.bannedWords) ? form.bannedWords.join(", ") : "",
      placeholder: t("feature.bannedWordsPlaceholder"),
      onBlur: (e) => {
        const words = String(e?.target?.value ?? "").split(/[,，]/).map((w) => w.trim()).filter(Boolean);
        void saveField("bannedWords", words);
      },
      "aria-label": t("feature.bannedWords")
    })
  });
  const permissionRow = SettingRow({
    label: t("session.permission"),
    desc: permissionHint,
    control: h("select", {
      className: "qbot-settingSelect",
      value: String(form.permissionPreset ?? ""),
      onChange: (e) => void saveField("permissionPreset", e.target.value),
      "aria-label": t("session.permission")
    }, permissionOptions(catalogs.permissionPresets, catalogs.permissionDefaultPreset).map((o) => h("option", { key: o.value, value: o.value }, o.label)))
  });
  const quoteRow = SettingRow({
    rowKey: "quoteReply",
    label: t("policy.quote"),
    desc: t("policy.quoteHint"),
    control: h(
      "select",
      {
        className: "qbot-settingSelect",
        value: String(form.quoteReply ?? "at"),
        onChange: (e) => void saveField("quoteReply", e.target.value),
        "aria-label": t("policy.quoteScope")
      },
      h("option", { value: "off" }, t("policy.quoteScopeOff")),
      h("option", { value: "at" }, t("policy.quoteScopeAt")),
      h("option", { value: "all" }, t("policy.quoteScopeAll"))
    )
  });
  const archiveMediaRow = SettingRow({
    rowKey: "archiveMedia",
    label: t("feature.archiveMedia"),
    desc: t("feature.archiveMediaHint"),
    control: h(
      "select",
      {
        className: "qbot-settingSelect",
        value: String(form.archiveMedia ?? "off"),
        onChange: (e) => void saveField("archiveMedia", e.target.value),
        "aria-label": t("feature.archiveMedia")
      },
      h("option", { value: "off" }, t("feature.archiveMediaOff")),
      h("option", { value: "image" }, t("feature.archiveMediaImage")),
      h("option", { value: "imageVideo" }, t("feature.archiveMediaImageVideo")),
      h("option", { value: "all" }, t("feature.archiveMediaAll"))
    )
  });
  const moreGroups = [
    {
      id: "scope",
      label: t("cfg.groupScope"),
      desc: t("cfg.groupScopeDesc"),
      rows: [modelRow, presetRow, workspaceRow, permissionRow, localeRow]
    },
    {
      id: "safety",
      label: t("cfg.groupSafety"),
      desc: t("cfg.groupSafetyDesc"),
      rows: [
        switchRow("groupFullReply"),
        switchRow("respondToBots"),
        switchRow("approvalButtons"),
        switchRow("ssrfGuard")
      ]
    },
    { id: "reply", label: t("cfg.groupReply"), desc: t("cfg.groupReplyDesc"), rows: [quoteRow, archiveMediaRow, bannedWordsRow] },
    {
      id: "pacing",
      label: t("cfg.groupPacing"),
      desc: t("cfg.groupPacingDesc"),
      rows: [
        // 先「回不回 / 回几条」这类量级，再冷却、上下文、分块、配额
        numSwitchRow("valueThreshold", t("tune.aiJudge"), t("tune.aiJudgeHint"), 5),
        numSwitchRow("atContextMessages", t("tune.atContextSwitch"), t("tune.atContextSwitchHint"), 2),
        numSelect("maxRepliesPerMessage", [1, 2, 3, 4, 5, 10, 20, 50]),
        numSelect("groupCooldownMs", COOLDOWN_OPTIONS, cooldownLabel),
        numSelect("senderCooldownMs", COOLDOWN_OPTIONS, cooldownLabel),
        numSelect("replyChunkChars", [200, 300, 500, 800, 1e3, 1500, 2e3, 3e3, 4e3]),
        numSelect("quoteMaxChars", [40, 60, 80, 100, 120, 160, 200, 300, 500], (n) => fmt("override.charsOption", n)),
        numSelect("quotaPerDay", [0, 10, 20, 30, 50, 100, 200, 500], (n) => n === 0 ? t("quota.unlimitedZero") : fmt("override.perDayOption", n))
      ]
    }
  ].filter((g) => g.rows.every(Boolean));
  const overrideCount = Object.keys(groupOverrides).length;
  const overrideList = h(
    "div",
    { className: "qbot-overridePage" },
    // Hero 概览
    h(
      "div",
      { className: `qbot-overrideHero${overrideCount ? " is-on" : ""}` },
      h(
        "div",
        { className: "qbot-overrideHeroMain" },
        h(
          "div",
          { className: "qbot-overrideHeroTitle" },
          h("span", { className: "qbot-overrideHeroIcon", "aria-hidden": "true" }, "⌘"),
          h("strong", null, t("group.title"))
        ),
        h("div", { className: "qbot-overrideHeroDesc" }, t("group.hint"))
      ),
      h(
        "div",
        { className: "qbot-overrideHeroSide" },
        h("span", { className: "qbot-overrideHeroStat" }, fmt("group.configuredCount", String(overrideCount))),
        h(
          "button",
          { className: "qbot-btn qbot-btnPrimary", type: "button", onClick: () => setView({ kind: "overrideEdit", openid: "" }) },
          h("span", { className: "qbot-overrideAddIcon", "aria-hidden": "true" }, "＋"),
          t("group.add")
        )
      )
    ),
    // 群卡片墙 / 空状态
    overrideCount === 0 ? h(
      "div",
      { className: "qbot-overrideEmpty" },
      h("span", { className: "qbot-overrideEmptyIcon", "aria-hidden": "true" }, "⌘"),
      h("strong", null, t("group.empty"))
    ) : h(
      "div",
      { className: "qbot-overrideGrid" },
      Object.entries(groupOverrides).map(([openid, ov]) => {
        const chips = overrideChips(openid, ov);
        const groupName = overrideGroupInfos[openid]?.group_name?.trim();
        return h(
          "div",
          { key: openid, className: "qbot-overrideCard" },
          h(
            "div",
            { className: "qbot-overrideCardTop" },
            h("span", { className: "qbot-overrideCardIcon", "aria-hidden": "true" }, "#"),
            h(
              "div",
              { className: "qbot-overrideCardWho" },
              h(
                "span",
                { className: "qbot-overrideCardName", title: groupName || openid },
                groupName || `${openid.slice(0, 12)}${openid.length > 12 ? "…" : ""}`
              ),
              groupName ? h("span", { className: "qbot-overrideCardId qbot-mono", title: openid }, openid) : null
            ),
            h(
              "div",
              { className: "qbot-overrideCardOps" },
              h("button", { className: "qbot-btn qbot-overrideCardBtn", type: "button", onClick: () => setView({ kind: "overrideEdit", openid }) }, t("common.edit")),
              h("button", { className: "qbot-btn qbot-btnDanger qbot-overrideCardBtn", type: "button", onClick: () => void removeOverride(openid) }, t("common.delete"))
            )
          ),
          h(
            "div",
            { className: "qbot-overrideCardChips" },
            chips.length ? chips.map((chip, i) => h("span", { key: i, className: "qbot-overrideChip" }, chip)) : h("span", { className: "qbot-overrideChip is-none" }, t("group.noOverrides"))
          )
        );
      })
    ),
    h(
      "div",
      { className: "qbot-overrideFoot" },
      h("span", { className: "qbot-hint" }, t("group.overrideHint"))
    )
  );
  const navGroups = [
    {
      id: "run",
      label: t("console.grpRuntime"),
      items: [
        { id: "overview", label: t("console.navOverview"), view: { kind: "overview" }, match: (v) => v.kind === "overview" },
        { id: "archive", label: t("console.navArchive"), view: { kind: "archive" }, match: (v) => v.kind === "archive" },
        { id: "memory", label: t("mem.nav"), view: { kind: "memory" }, match: (v) => v.kind === "memory" },
        { id: "schedule", label: t("nav.schedule"), view: { kind: "schedule" }, match: (v) => v.kind === "schedule" }
      ]
    },
    {
      id: "config",
      label: t("console.grpConfig"),
      items: [
        // 配置拆成三页：常用 + 更多分组 / 按群配置 / 配置清单。
        // 后两个原来压在配置页最底下的两张卡片里，得滚到底才看得见——现在平铺到 tab 条上。
        { id: "config", label: t("cfg.tab"), view: { kind: "config" }, match: (v) => v.kind === "config" },
        { id: "override", label: t("group.title"), view: { kind: "override" }, match: (v) => v.kind === "override" || v.kind === "overrideEdit" },
        { id: "manifest", label: t("console.navManifest"), view: { kind: "manifest" }, match: (v) => v.kind === "manifest" }
      ]
    },
    {
      id: "manage",
      label: t("console.grpManage"),
      items: [
        {
          id: "moderation",
          label: t("console.navAutoMute"),
          view: { kind: "platform", focus: { nav: "g:moderation" } },
          match: (v) => v.kind === "platform" && v.focus?.nav === "g:moderation"
        }
      ]
    },
    ...GUILD_UI_VISIBLE ? [{
      id: "guild",
      label: t("console.navGuild"),
      items: [{ id: "guild", label: t("gv.title"), view: { kind: "guild" }, match: (v) => v.kind === "guild" }]
    }] : []
  ];
  const content = (() => {
    if (view.kind === "add") {
      return h(AddBotView, {
        rpcCall,
        setNotice,
        onBotReady: async (appId) => {
          await refresh();
          setDetailAppId(appId);
          setView({ kind: "overview" });
        },
        onBack: () => setView({ kind: "overview" })
      });
    }
    if (!detailBot) {
      return h(
        "div",
        { className: "qbot-emptyView qbot-pane" },
        h("div", { className: "qbot-emptyBrand", "aria-hidden": "true" }, h(QqLogoGlyph)),
        h(
          "div",
          { className: "qbot-emptyCopy" },
          h("h3", null, (bots?.bots.length ?? 0) === 0 ? t("list.empty") : t("nav.pickBot")),
          h("p", null, `${t("app.subtitle")} · ${t("list.emptyHint")}`)
        ),
        h("button", {
          className: "qbot-btn qbot-btnPrimary",
          type: "button",
          onClick: () => setView({ kind: "add" })
        }, t("list.addBot"))
      );
    }
    switch (view.kind) {
      case "overview":
        return pane(t("console.navOverview"), t("nav.overviewHint"), h(OverviewPane, { bot: detailBot, groupCount: groups.length, rpcCall, appId: detailAppId }));
      case "archive":
        return h(ArchiveDialog, { rpcCall, detailAppId, embedded: true, onClose: () => setView({ kind: "overview" }) });
      case "memory":
        return h(
          "div",
          { className: "qbot-pane qbot-memWrap" },
          h(MemoryManager, {
            rpcCall,
            appId: detailAppId,
            groups,
            overrideIds,
            onNotify: (text, tone) => flash(text, tone)
          })
        );
      case "schedule":
        return pane(t("nav.schedule"), "", h(ScheduleManager, {
          rpcCall,
          detailAppId,
          forceScope: "current",
          // 右栏面板形态：滚动交给 .qbot-mainBody，内层不再各自建滚动区
          paneMode: true,
          toast: (level, msg) => flash(msg, level === "error" ? "error" : "success")
        }));
      case "config":
        return h(
          "div",
          { className: "qbot-configPage" },
          // 四组分箱，常驻展开：原来是 <details>，不点开就等于把半页配置藏起来。
          h(
            "div",
            { className: "qbot-moreGroups" },
            moreGroups.map((group) => h(
              "div",
              { className: "qbot-moreGroup", key: group.id },
              h(
                "div",
                { className: "qbot-moreGroupHead" },
                h("strong", null, group.label),
                h("span", null, group.desc)
              ),
              h("div", { className: "qbot-settingList" }, ...group.rows)
            ))
          )
        );
      case "override":
        return overrideList;
      case "manifest":
        return h(ConfigManifestDialog, {
          embedded: true,
          appId: detailAppId,
          rpcCall,
          // 这一页自己就是 tab，保存/收尾后原地待着，不往别的 tab 跳。
          onClose: () => setView({ kind: "manifest" }),
          onSaved: () => {
            void refresh(detailAppId || void 0);
            setNotice(t("manifest.savedNotice"));
          }
        });
      case "overrideEdit":
        return h(OverrideDialog, {
          embedded: true,
          overrides: groupOverrides,
          editOpenid: view.openid,
          rpcCall,
          appId: detailAppId,
          onClose: () => setView({ kind: "override" }),
          onSave: async (next, openid) => {
            const r = await saveField("groupOverrides", next);
            if (!r.ok) return r;
            const short = `${openid.slice(0, 10)}${openid.length > 10 ? "…" : ""}`;
            if (next[openid]) {
              const saved = r.data?.groupOverrides ?? {};
              if (!(openid in saved)) {
                const message = fmt("notice.groupOverrideSaveNoEffect", short);
                flash(message, "error");
                return { ok: false, error: message };
              }
            }
            setNotice(fmt("notice.groupOverrideSaved", short));
            setView({ kind: "override" });
            return { ok: true };
          }
        });
      case "platform":
        return h(PlatformTools, {
          rpcCall,
          appId: detailAppId,
          groups,
          onNotify: (text) => setNotice(text),
          embedded: true,
          focus: view.focus,
          groupOverrides,
          autoReplies,
          onSaveAutoReplies: saveGroupAutoReplies
        });
      case "guild":
        return h(GuildManager, { rpcCall, appId: detailAppId, onNotify: (text) => setNotice(text), embedded: true });
      default:
        return null;
    }
  })();
  const toastText = update.message || notice;
  const toastTone = update.message ? update.done ? "success" : update.busy ? "" : "error" : noticeTone;
  return h(
    "section",
    { className: "qbot-page", "aria-label": t("app.settingsTitle") },
    // 页头只有「标题 + 检查更新」一行：tab 条归右栏，不横跨左边的机器人列。
    h(
      "header",
      { className: "qbot-title" },
      h(
        "div",
        { className: "qbot-titleRow" },
        h(
          "div",
          { className: "qbot-titleMain" },
          h(
            "div",
            { className: "qbot-brandHeading" },
            h("strong", { className: "qbot-brandName" }, t("app.title")),
            h("span", { className: "qbot-brandVersion" }, `v${true ? "3.3.1" : "0.0.2"}`)
          ),
          h("p", { className: "qbot-pageIntro" }, t("app.subtitle"))
        ),
        h(
          "div",
          { className: "qbot-titleActions" },
          h("button", {
            className: `qbot-btn qbot-updateBtn${update.done ? " is-done" : ""}`,
            type: "button",
            disabled: update.busy,
            title: t("update.hint"),
            onClick: () => void runUpdateCheck()
          }, update.busy ? t("conn.checking") : update.done ? t("update.updated") : t("update.check"))
        )
      )
    ),
    // 左右分栏：左栏只放机器人列表（状态点 + 掩码 AppID + 主机器人标），
    // 右栏是 功能 tab + 各功能视图。切机器人 = 切右栏的上下文，不改导航项。
    h(
      "div",
      { className: "qbot-split" },
      h(
        "aside",
        { className: "qbot-side", "aria-label": t("nav.bots") },
        h(
          "div",
          { className: "qbot-sideGroup" },
          h("div", { className: "qbot-sideHead" }, t("nav.bots")),
          ...(bots?.bots ?? []).map((bot) => {
            const st = botState(bot);
            const active = bot.appId === detailAppId && view.kind !== "add";
            return h(
              "div",
              {
                key: bot.appId,
                // 主机器人只靠右上角一枚金色小标记区分（不再整行描边，免得行高/底色跟着变）
                className: `qbot-sideRow${active ? " is-active" : ""}${bot.primary ? " is-primary" : ""}`,
                // 整行都带 title：小标记是 pointer-events:none，鼠标悬在标记上时命中的是这层，
                // 所以「主机器人」这句必须挂在行上才看得见。
                title: `${bot.primary ? `${t("status.primaryBot")} · ` : ""}${bot.appIdMasked} · ${st.text}`
              },
              bot.primary ? h("span", {
                className: "qbot-primaryMark",
                "aria-label": t("status.primaryBot"),
                role: "img"
              }) : null,
              h(
                "button",
                {
                  type: "button",
                  className: "qbot-sidePick",
                  title: `${bot.primary ? `${t("status.primaryBot")} · ` : ""}${bot.appIdMasked} · ${st.text}`,
                  "aria-current": active ? "true" : "false",
                  onClick: () => {
                    setNotice("");
                    setDetailAppId(bot.appId);
                    setView({ kind: "overview" });
                  }
                },
                h("span", { className: "qbot-sideDot", "data-tone": st.tone, "aria-hidden": "true" }),
                h("span", { className: "qbot-sideLabel" }, bot.appIdMasked)
              ),
              botSideMenu(bot, active)
            );
          }),
          // 末尾常驻「添加机器人」行：文案自带「＋」，这里剥掉后由左侧图标位显示，避免重复。
          h(
            "button",
            {
              className: "qbot-sideRow qbot-sideRowAdd",
              type: "button",
              onClick: () => setView({ kind: "add" })
            },
            h("span", { className: "qbot-sideDot", "aria-hidden": "true" }, "＋"),
            h("span", { className: "qbot-sideLabel" }, t("list.addBot").replace(/^[＋+]\s*/, ""))
          )
        )
      ),
      h(
        "div",
        { className: "qbot-main" },
        runtimeAlert,
        // 功能菜单：右栏顶部一排横向标签（只覆盖右侧内容区）
        detailBot && view.kind !== "add" ? h(
          "div",
          { className: "qbot-tabs", role: "tablist", "aria-label": t("nav.menu") },
          navGroups.flatMap((group) => group.items.map((item) => h("button", {
            key: item.id,
            type: "button",
            role: "tab",
            className: `qbot-tab${item.match(view) ? " is-active" : ""}`,
            "aria-selected": item.match(view) ? "true" : "false",
            onClick: () => setView(item.view)
          }, item.label)))
        ) : null,
        toastText ? h(
          "div",
          {
            className: `qbot-detailToast qbot-pageToast${toastTone ? ` is-${toastTone}` : ""}`,
            id: "qbot-notice",
            role: toastTone === "error" ? "alert" : "status",
            key: `toast-${toastText}`,
            onClick: () => {
              if (update.message && update.busy) return;
              if (update.message) publishUpdate({ ...update, message: "" });
              setNotice("");
            }
          },
          h("span", { className: "qbot-noticeText", key: "text" }, toastText),
          update.busy ? h("strong", { className: "qbot-updateKeepOpen" }, t("update.keepOpen")) : null,
          update.message ? null : countdownBadge(noticeLeft)
        ) : null,
        h("div", { className: "qbot-mainBody", key: `${view.kind}-${detailAppId}` }, content)
      )
    ),
    // ── 工作区目录选择：弹窗形态（单击选中、双击下钻，底部取消 / 确认） ──
    pickerOpen ? h(WorkspacePickerDialog, {
      rpcCall,
      initialPath: String(form.workspacePath ?? "").trim(),
      onClose: () => setPickerOpen(false),
      onPick: (dir) => {
        setPickerOpen(false);
        void (async () => {
          await saveField("workspacePath", dir);
          setNotice(fmt("notice.workspaceSavedPrefix", dir));
        })();
      }
    }) : null,
    // ── 全局自定义确认框（替代 window.confirm；唯一允许出现的浮层） ──
    h(ConfirmHost, null)
  );
}
function apply(ctx) {
  ctx.effect(
    () => ctx.locale?.register?.(QQBOT_LOCALE_NAMESPACE, hostDictionaries),
    "qqbot-settings: locale dictionaries"
  );
  const bound = ctx.locale?.bind?.(QQBOT_LOCALE_NAMESPACE);
  setTranslator(typeof bound === "function" ? bound : void 0);
  try {
    const initial = ctx.locale?.getLocale?.();
    if (typeof initial === "string") setLocale(initial);
  } catch {
  }
  ctx.effect(() => {
    const off = ctx.locale?.subscribe?.((locale) => setLocale(locale));
    return typeof off === "function" ? off : () => {
    };
  }, "qqbot-settings: locale subscription");
  const rpcCall = async (endpoint, payload, signal) => {
    const raw = await ctx.connection.rpc.call(RPC_CHANNEL, endpoint, payload ?? {}, signal);
    if (raw && typeof raw === "object" && "code" in raw && !("ok" in raw)) {
      const r = raw;
      const msg = typeof r.message === "string" && r.message ? r.message : typeof r.code === "string" ? r.code : t("common.rpcFailed");
      return { ok: false, error: msg };
    }
    return raw;
  };
  setRpcCall(rpcCall);
  ctx.effect(() => installStyles(), "qqbot-settings: styles");
  ctx.slots.inject("main", () => ctx.slots.register(
    { name: "main", key: QQBOT_PANEL_ID, inject: () => ({ rpcCall }) },
    QqbotSettingsTab
  ));
  ctx.slots.inject("sidebar.panellist", () => ctx.slots.register(
    { name: "sidebar.panellist", id: QQBOT_PANEL_ID, order: 1, label: () => t("app.title") },
    (props) => h(QqBotGlyph, { className: "qbot-navGlyph", uid: "panel", size: props?.size })
  ));
  ctx.slots.inject("settings.section", () => ctx.slots.register(
    {
      name: "settings.section",
      id: QQBOT_SECTION_ID,
      order: 30,
      label: () => t("app.title"),
      inject: () => ({ rpcCall })
    },
    ScanConnectSection
  ));
  ctx.slots.inject("settings.section.icon", () => ctx.slots.register(
    { name: "settings.section.icon", id: QQBOT_SECTION_ID, label: () => t("app.title") },
    (props) => h(QqBotGlyph, { className: "qbot-navGlyph", uid: "settings", size: props?.size })
  ));
  installScheduleWorkbenchView();
  installSchedSendTasks();
}
		module.exports = { name, apply, inject };
		return module.exports;
	}
});

