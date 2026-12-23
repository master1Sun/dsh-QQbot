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
  name: () => name,
  runtime: () => runtime_exports
});
module.exports = __toCommonJS(client_exports);
var React10 = __toESM(require("react"), 1);

// src/client/i18n/index.ts
var React = __toESM(require("react"), 1);

// src/client/i18n/dict-core.ts
var zh = Object.freeze({
  "common.unknownError": "未知错误",
  "common.timeout": "请求超时",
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
  "notice.botRenamed": "机器人名称已更新",
  "notice.botNameReset": "已恢复默认名称",
  "notice.renameFailedPrefix": "修改名称失败：{0}",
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
  "nav.tokensHint": "模型 Token 用量与按会话统计，独立于消息归档。",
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
  "cfg.basic": "基础设置",
  "cfg.basicDesc": "选好工作区、模型与权限，机器人就能开始干活",
  "cfg.chat": "回复与内容",
  "cfg.chatDesc": "决定群里怎么回、哪些话不回",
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
  "qr.note3": "凭据会保存到 ~/.dsh/qqbot/qqbot.db（仅当前用户可读），写入后立即生效，不需要重启 dsh。",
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
  "manual.note1": "保存后凭据写入 ~/.dsh/qqbot/qqbot.db，立即生效，并自动设为当前使用的机器人。",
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
  "sec.source": "接入方式",
  "sec.sourceQr": "扫码接入",
  "sec.sourceManual": "手动配置",
  "sec.nickname": "QQ 昵称",
  "sec.replies": "已回复",
  "sec.sessions": "绑定会话",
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
  "console.navTokens": "Token 用量",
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
  "ai.disclaimerGuild": "在 agent 聊天里说一句话就能管理频道，操作立即生效；常见指令本地快速识别，复杂需求交给 AI 理解。执行记录自动留档，重启后依然可查阅。",
  "features.disabledTitle": "「{0}」尚未启用",
  "features.disabledHint": "请在插件管理 → QQ 机器人 · 基础连接 的详情中开启对应模块。"
});
var en = Object.freeze({
  "common.unknownError": "Unknown error",
  "common.timeout": "Request timed out",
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
  "notice.botRenamed": "Bot name updated",
  "notice.botNameReset": "Default name restored",
  "notice.renameFailedPrefix": "Rename failed: {0}",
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
  "nav.tokensHint": "Model token usage and per-chat statistics, independent of message archive.",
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
  "cfg.basic": "Basics",
  "cfg.basicDesc": "Pick the workspace, model and permission level to get started",
  "cfg.chat": "Replies & content",
  "cfg.chatDesc": "Choose how the bot replies in groups and what to filter out",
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
  "qr.note3": "Credentials are saved to ~/.dsh/qqbot/qqbot.db (readable by the current user only), take effect immediately, and require no dsh restart.",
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
  "manual.note1": "After saving, the credentials are written to ~/.dsh/qqbot/qqbot.db, take effect immediately, and the bot becomes the primary one automatically.",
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
  "sec.source": "Source",
  "sec.sourceQr": "QR scan",
  "sec.sourceManual": "Manual setup",
  "sec.nickname": "QQ nickname",
  "sec.replies": "Replies sent",
  "sec.sessions": "Bound sessions",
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
  "console.navTokens": "Token usage",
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
  "ai.disclaimerGuild": "Manage this guild just by saying it in the agent chat — actions take effect immediately. Common commands are handled locally, while more complex requests are understood by AI. Every action is logged automatically and stays available after a restart.",
  "features.disabledTitle": '"{0}" is not enabled',
  "features.disabledHint": "Enable the corresponding module in Plugin Manager → QQ Bot · Core details."
});

// src/client/i18n/dict-settings.ts
var zh2 = Object.freeze({
  "policy.title": "消息与回复策略",
  "policy.hint": "听哪些消息、怎么回。",
  "policy.fullGroupReply": "群全量消息回复",
  "policy.fullGroupReplyHint": "开启（需机器人在 QQ 群开启全量消息）：非 @ 消息全部走直连、不过价值过滤与冷却；关闭则按价值评分与间隔筛选。",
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
  "feature.archiveMediaHint": "归档时是否把聊天里的图片 / 视频 / 文件下载并保存到 ~/.dsh/qqbot/qqbot.db。平台给的附件地址很快就会失效，不保存就只能看到文件名、看不到内容。默认「不保存」：只留文字，不保存媒体。归档关闭时不生效。",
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
  "conn.rename": "修改名称",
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
  "policy.fullGroupReplyHint": "On (requires full group messages enabled on the QQ bot): all non-@ messages go direct, skipping value scoring and cooldown; off = filtered by value score and intervals.",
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
  "feature.archiveMediaHint": `Whether images / videos / files from chats are downloaded and saved in ~/.dsh/qqbot/qqbot.db. The platform's attachment URLs expire quickly, so without saving you only see the file name, not the content. Defaults to "Don't save" (text only, no media saved). No effect when archiving is off.`,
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
  "conn.rename": "Rename",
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
  "archive.userFallback": "用户 {0}",
  "archive.groupFallback": "群 {0}",
  "archive.groupWithSender": "群 · {0}",
  "archive.unnamed": "(未命名)",
  "archive.unknownReason": "未知原因",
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
  "group.chatModeHint": "群消息默认 @ 走 Agent、不 @ 走直连后台；选「直连后台」则本群 @ 与非 @ 都强制直连（不建 dsh 会话、不可用工具/审批）。",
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
  "archive.userFallback": "User {0}",
  "archive.groupFallback": "Group {0}",
  "archive.groupWithSender": "Group · {0}",
  "archive.unnamed": "(Unnamed)",
  "archive.unknownReason": "Unknown reason",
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
  "group.chatModeHint": "Group messages by default: @ uses Agent, non-@ uses direct. Selecting Direct forces both @ and non-@ in this group to direct (no dsh session, no tools/approvals).",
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
  "gv.scheduleNewName": "新日程",
  "gv.chNamePlaceholder": "公告区",
  "gv.roleIdPlaceholder": "身份组 ID",
  "gv.roleAssignChannelHint": "仅身份组 5 需要",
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
  "gv.scheduleNewName": "New schedule",
  "gv.chNamePlaceholder": "Announcements",
  "gv.roleIdPlaceholder": "Role ID",
  "gv.roleAssignChannelHint": "Only needed for role type 5",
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
function PrimaryCrown(props) {
  return h(
    "svg",
    {
      className: props.className,
      viewBox: "0 0 24 24",
      focusable: "false",
      "aria-hidden": props.title ? "false" : "true",
      role: props.title ? "img" : void 0,
      "aria-label": props.title
    },
    props.title ? h("title", {}, props.title) : null,
    h("path", {
      fill: "currentColor",
      stroke: "#7a4e00",
      strokeWidth: 1.4,
      strokeLinejoin: "round",
      paintOrder: "stroke",
      d: "M3.2 6.3 7.6 10.6 12 4.2l4.4 6.4 4.4-4.3-1.4 11.8a1.2 1.2 0 0 1-1.2 1.1H5.8a1.2 1.2 0 0 1-1.2-1.1L3.2 6.3Z"
    }),
    h("path", {
      fill: "none",
      stroke: "#7a4e00",
      strokeWidth: 1.1,
      strokeLinecap: "round",
      d: "M5.4 16.2h13.2"
    }),
    h("circle", { cx: 3.2, cy: 6.1, r: 1.4, fill: "currentColor", stroke: "#7a4e00", strokeWidth: 1 }),
    h("circle", { cx: 12, cy: 4, r: 1.5, fill: "currentColor", stroke: "#7a4e00", strokeWidth: 1 }),
    h("circle", { cx: 20.8, cy: 6.1, r: 1.4, fill: "currentColor", stroke: "#7a4e00", strokeWidth: 1 })
  );
}

// src/client/ui.tsx
var React2 = __toESM(require("react"), 1);

// src/shared/time.ts
var SHANGHAI_TZ = "Asia/Shanghai";
var SHANGHAI_OFFSET_MS = 8 * 60 * 60 * 1e3;

// src/client/ui.tsx
function OnlineBadge(props) {
  return h(
    "span",
    { className: "qbot-onlineBadge" },
    h("span", { className: `qbot-stateDot${props.busy ? " is-busy" : ""}`, "data-tone": props.tone }),
    props.text
  );
}
function StateLabel(props) {
  return h(
    "span",
    { className: "qbot-stateLabel" },
    h("span", { className: `qbot-stateDot${props.busy ? " is-busy" : ""}`, "data-tone": props.tone }),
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
  const current2 = resolved.find((p) => p.id === defaultPreset);
  const followLabel = current2 ? `${t("session.followHostDefault")}（${labelOf(current2)}）` : t("session.followHostDefault");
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
var FOCUSABLE_SELECTOR = 'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])';
function useDialogFocus(active = true) {
  const ref = React2.useRef(null);
  React2.useEffect(() => {
    const el = ref.current;
    if (!active || !el || typeof document === "undefined") return;
    const prev = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const listFocusable = () => Array.from(el.querySelectorAll(FOCUSABLE_SELECTOR)).filter((node) => node.offsetParent !== null || node === document.activeElement);
    const initial = el.querySelector("[autofocus]") ?? listFocusable()[0] ?? el;
    if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
    initial.focus?.();
    const onKeyDown = (ev) => {
      if (ev.key !== "Tab") return;
      const items = listFocusable();
      if (!items.length) {
        ev.preventDefault();
        el.focus?.();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const cur = document.activeElement;
      if (ev.shiftKey && (cur === first || !cur || !el.contains(cur))) {
        ev.preventDefault();
        last.focus?.();
      } else if (!ev.shiftKey && (cur === last || !cur || !el.contains(cur))) {
        ev.preventDefault();
        first.focus?.();
      }
    };
    document.addEventListener("keydown", onKeyDown, true);
    return () => {
      document.removeEventListener("keydown", onKeyDown, true);
      if (prev && prev.isConnected) prev.focus?.();
    };
  }, [active]);
  return ref;
}

// src/client/toast.tsx
var React3 = __toESM(require("react"), 1);
var import_client = require("react-dom/client");
var DEFAULT_TOAST_SECONDS = 8;
var current = null;
var seq = 0;
var listeners2 = /* @__PURE__ */ new Set();
var root = null;
function publish(next) {
  current = next;
  for (const fn of listeners2) fn();
}
function ensureRoot() {
  if (root || typeof document === "undefined") return;
  let host = document.getElementById("qbot-toast-root");
  if (!host) {
    host = document.createElement("div");
    host.id = "qbot-toast-root";
    document.body.appendChild(host);
  }
  root = (0, import_client.createRoot)(host);
  root.render(h(ToastHost, null));
}
function showToast(text, opts = {}) {
  if (!text) {
    clearToast();
    return;
  }
  if (current?.busy && !opts.persistent) return;
  ensureRoot();
  publish({
    text,
    tone: opts.tone ?? "success",
    seconds: opts.seconds ?? DEFAULT_TOAST_SECONDS,
    busy: opts.busy ?? false,
    extra: opts.extra ?? "",
    persistent: opts.persistent ?? false,
    seq: ++seq
  });
}
function clearToast(opts = {}) {
  if (!current) return;
  if (current.busy && !opts.force) return;
  publish(null);
}
function ToastHost() {
  useLocale();
  const [item, setItem] = React3.useState(current);
  React3.useEffect(() => {
    const sync = () => setItem(current);
    listeners2.add(sync);
    return () => {
      listeners2.delete(sync);
    };
  }, []);
  const ttl = item && !item.persistent ? item.seconds || DEFAULT_TOAST_SECONDS : 0;
  const left = useCountdown(item && ttl > 0 ? item.seq : 0, ttl || 1, () => clearToast({ force: true }));
  const floatRef = React3.useRef(null);
  const [box, setBox] = React3.useState({ w: 0, h: 0 });
  React3.useLayoutEffect(() => {
    const el = floatRef.current;
    if (!el) {
      setBox({ w: 0, h: 0 });
      return;
    }
    const measure = () => setBox({ w: el.clientWidth, h: el.clientHeight });
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [item?.seq]);
  if (!item) return null;
  const progress = ttl > 0 ? Math.max(0, Math.min(100, left / ttl * 100)) : 100;
  const inset = 2;
  const rect = box.w > 0 && box.h > 0 ? {
    x: inset,
    y: inset,
    width: Math.max(0, box.w - inset * 2),
    height: Math.max(0, box.h - inset * 2),
    rx: 8,
    ry: 8
  } : null;
  return h(
    "div",
    {
      className: `qbot-toastFloat${item.tone ? ` is-${item.tone}` : ""}${item.busy ? " is-busy" : ""}`,
      id: "qbot-notice",
      role: item.tone === "error" ? "alert" : "status",
      key: `toast-${item.seq}`,
      ref: floatRef
    },
    rect ? h(
      "svg",
      {
        className: "qbot-toastBorder",
        viewBox: `0 0 ${box.w} ${box.h}`,
        "aria-hidden": "true"
      },
      h("rect", { className: "qbot-toastBorderTrack", ...rect, pathLength: 100 }),
      h("rect", {
        className: "qbot-toastBorderProgress",
        ...rect,
        pathLength: 100,
        strokeDasharray: "100 100",
        strokeDashoffset: `${100 - progress}`
      })
    ) : null,
    h("span", { className: "qbot-noticeText", key: "text" }, item.text),
    item.extra ? h("strong", { className: "qbot-updateKeepOpen" }, item.extra) : null,
    ttl > 0 ? countdownBadge(left) : null,
    h("button", {
      type: "button",
      className: "qbot-toastClose",
      "aria-label": t("common.close"),
      onClick: () => clearToast({ force: true })
    }, "×")
  );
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
        const current2 = state.ok ? val(state) : { status: "failure" };
        setQr(current2);
        if (current2.status === "success" || current2.status === "failure" || current2.status === "idle") {
          if (pollRef.current) clearInterval(pollRef.current);
          pollRef.current = null;
          if (current2.status === "success") {
            setNotice(fmt("notice.qrLinked", current2.appId ?? ""));
            await onBotReady(current2.appId ?? "");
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

// src/client/dialogs/workspace-picker.tsx
var React5 = __toESM(require("react"), 1);
var COMPUTER_PATH = "__computer__";
function WorkspacePickerDialog(props) {
  const { rpcCall, initialPath, onClose, onPick } = props;
  const [picker, setPicker] = React5.useState({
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
  React5.useEffect(() => {
    void browseTo(initialPath || void 0);
  }, []);
  React5.useEffect(() => {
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
var React7 = __toESM(require("react"), 1);

// src/client/overview-kit.tsx
function OvMetric(props) {
  return h(
    "div",
    { className: "qbot-consoleMetric", "data-tone": props.tone ?? "" },
    h("span", { className: "qbot-consoleMetricLabel" }, props.label),
    h("strong", { className: "qbot-consoleMetricValue" }, String(props.value)),
    props.sub ? h("span", { className: "qbot-consoleMetricSub" }, props.sub) : null
  );
}
function OvCard(props) {
  return h(
    "section",
    { className: "qbot-ovCard" },
    h(
      "div",
      { className: "qbot-ovCardHead" },
      h("strong", null, props.title),
      props.desc ? h("span", null, props.desc) : null
    ),
    props.children
  );
}
function OvFact(props) {
  return h(
    "div",
    { className: "qbot-ovFact", "data-tone": props.tone },
    h("span", null, props.label),
    h("strong", { title: props.value }, props.value)
  );
}
function OvStackedBar(props) {
  const total = props.segments.reduce((s, x) => s + x.value, 0);
  const show = props.format ?? ((n) => String(n));
  return h(
    "div",
    { className: "qbot-ovStack" },
    total > 0 ? props.segments.map((seg) => seg.value > 0 ? h("span", {
      key: seg.kind,
      className: "qbot-ovStackSeg",
      "data-kind": seg.kind,
      style: { width: `${seg.value / total * 100}%` },
      title: `${seg.label}: ${show(seg.value)} (${Math.round(seg.value / total * 100)}%)`
    }) : null) : h("span", { className: "qbot-ovStackEmpty" }),
    h(
      "div",
      { className: "qbot-ovStackLegend" },
      props.segments.map((seg) => h(
        "span",
        { key: seg.kind, className: "qbot-ovStackItem" },
        h("i", { className: "qbot-ovStackDot", "data-kind": seg.kind }),
        h("em", null, seg.label),
        h("strong", null, show(seg.value))
      ))
    )
  );
}

// src/client/registry.ts
var React6 = __toESM(require("react"), 1);
var registry = /* @__PURE__ */ new Map();
var listeners3 = /* @__PURE__ */ new Set();
var version = 0;
function emit2() {
  version += 1;
  for (const fn of [...listeners3]) fn();
}
function subscribe2(fn) {
  listeners3.add(fn);
  return () => {
    listeners3.delete(fn);
  };
}
function registerFeatureUi(contribution) {
  registry.set(contribution.id, contribution);
  emit2();
  return () => {
    if (registry.get(contribution.id) === contribution) {
      registry.delete(contribution.id);
      emit2();
    }
  };
}
function isFeatureUiLoaded(id) {
  return registry.has(id);
}
function getFeatureUi(id) {
  return registry.get(id);
}
function useFeatureUiVersion() {
  return React6.useSyncExternalStore(subscribe2, () => version, () => 0);
}
function byOrder(items) {
  return [...items].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}
function getNavContributions() {
  const out = [];
  for (const item of registry.values()) if (item.nav) out.push(...item.nav);
  return byOrder(out);
}
function getConfigRowContributions() {
  const out = [];
  for (const item of registry.values()) if (item.configRows) out.push(...item.configRows);
  return byOrder(out);
}
function getOverviewMetricContributions() {
  const out = [];
  for (const item of registry.values()) if (item.overviewMetrics) out.push(...item.overviewMetrics);
  return byOrder(out);
}
function getOverviewSectionContributions() {
  const out = [];
  for (const item of registry.values()) if (item.overviewSections) out.push(...item.overviewSections);
  return byOrder(out);
}
async function loadChatNames(rpcCall, appId) {
  const out = {};
  for (const item of registry.values()) {
    if (!item.chatNames) continue;
    try {
      Object.assign(out, await item.chatNames(rpcCall, appId));
    } catch {
    }
  }
  return out;
}

// src/client/views/overview.tsx
var HOUR_MS = 60 * 60 * 1e3;
var DAY_MS = 24 * HOUR_MS;
var SHANGHAI_OFFSET_MS2 = 8 * HOUR_MS;
function shanghaiWallClock(now = Date.now()) {
  return new Date(now + SHANGHAI_OFFSET_MS2);
}
var pad2 = (n) => String(n).padStart(2, "0");
function dayKey(d) {
  return d.toISOString().slice(0, 10);
}
function hourKey(d) {
  return `${dayKey(d)}T${pad2(d.getUTCHours())}`;
}
function hourlySeries(hourly, count) {
  const now = shanghaiWallClock();
  const out = [];
  for (let i = count - 1; i >= 0; i--) {
    const d = new Date(now.getTime() - i * HOUR_MS);
    const key = hourKey(d);
    out.push({ key, label: `${pad2(d.getUTCHours())}:00`, value: Number(hourly[key] ?? 0) });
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
  const [hover, setHover] = React7.useState(null);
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
  useFeatureUiVersion();
  const { bot, groupCount } = props;
  const counters = bot?.counters ?? { received: 0, sessions: 0, replies: 0, proactive: 0, errors: 0 };
  const daily = bot?.daily ?? {};
  const hourly = bot?.hourly ?? {};
  const config = bot?.config ?? {};
  const [range, setRange] = React7.useState("7d");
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
  const metricContribs = getOverviewMetricContributions();
  const sectionContribs = getOverviewSectionContributions();
  return h(
    "div",
    { className: "qbot-ovPane" },
    h(
      "div",
      { className: "qbot-consoleMetricGrid qbot-ovMetricGrid" },
      h(OvMetric, {
        key: "today",
        label: t("ov.today"),
        value: today,
        sub: fmt("ov.totalSub", String(counters.received ?? 0)),
        tone: ""
      }),
      h(OvMetric, {
        key: "passive",
        label: t("stats.passive"),
        value: passive,
        sub: fmt("console.ovShare", replyShare(passive)),
        tone: "success"
      }),
      h(OvMetric, {
        key: "proactive",
        label: t("stats.proactive"),
        value: proactive,
        sub: fmt("console.ovShare", replyShare(proactive)),
        tone: ""
      }),
      h(OvMetric, {
        key: "pending",
        label: t("stats.pendingQueue"),
        value: pending,
        sub: pending > 0 ? t("console.ovWaiting") : t("console.ovClear"),
        tone: pending > 0 ? "warning" : ""
      }),
      h(OvMetric, {
        key: "sessions",
        label: t("ov.sessionsActive"),
        value: boundSessions,
        sub: fmt("ov.sessionsSub", String(counters.sessions ?? 0)),
        tone: ""
      }),
      h(OvMetric, {
        key: "buffered",
        label: t("ov.buffered"),
        value: bufferedTotal,
        sub: fmt("ov.bufferGroups", String(buffers.length)),
        tone: ""
      }),
      ...metricContribs.map((item) => h(item.render, { key: item.id, ...props }))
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
        h(OvFact, { label: t("ov.avg"), value: String(avg) }),
        h(OvFact, { label: t("ov.peak"), value: fmt("ov.peakAt", peak.label, String(peak.value)) }),
        h(OvFact, { label: t("ov.today"), value: String(today) }),
        h(OvFact, {
          label: t("ov.vsYesterday"),
          value: delta > 0 ? fmt("ov.up", String(delta)) : delta < 0 ? fmt("ov.down", String(-delta)) : t("ov.flat"),
          tone: delta > 0 ? "success" : delta < 0 ? "error" : ""
        })
      )
    ),
    h(
      "div",
      { className: "qbot-ovCards" },
      h(OvCard, {
        title: t("ov.runtime"),
        children: h(
          "div",
          { className: "qbot-ovCardFacts" },
          h(OvFact, { label: t("console.ovConnect"), value: wsLabel, tone: wsState === "connected" ? "success" : wsState === "error" || wsState === "closed" ? "error" : "" }),
          h(OvFact, { label: t("console.ovLastConnect"), value: lastConnect }),
          h(OvFact, { label: t("ov.appId"), value: bot?.appIdMasked ?? "—" }),
          h(OvFact, { label: t("ov.status"), value: bot?.enabled ? t("ov.enabled") : t("ov.disabled"), tone: bot?.enabled ? "success" : "error" }),
          h(OvFact, { label: t("ov.botRole"), value: bot?.primary ? t("ov.primaryBot") : t("ov.secondaryBot") }),
          h(OvFact, { label: t("console.ovGroups"), value: String(groupCount) }),
          h(OvFact, { label: t("stats.errors"), value: String(errors), tone: errors > 0 ? "error" : "" }),
          h(OvFact, { label: t("ov.lastError"), value: lastError, tone: bot?.ws?.lastError ? "error" : "" })
        )
      }),
      h(OvCard, {
        title: t("ov.config"),
        children: h(
          "div",
          { className: "qbot-ovCardFacts" },
          h(OvFact, { label: t("session.model"), value: modelText }),
          h(OvFact, { label: t("policy.quoteScope"), value: quoteText }),
          h(OvFact, { label: t("replyLocale.labelShort"), value: localeText }),
          h(OvFact, { label: t("quota.daily"), value: quota > 0 ? String(quota) : t("quota.unlimitedZero") }),
          h(OvFact, { label: t("feature.bannedWords"), value: banned > 0 ? fmt("ov.bannedCount", String(banned)) : t("ov.none") }),
          h(OvFact, { label: t("group.title"), value: overrides > 0 ? fmt("ov.overrideCount", String(overrides)) : t("ov.none") }),
          h(OvFact, { label: t("policy.fullGroupReply"), value: fullReplyText }),
          h(OvFact, { label: t("policy.respondBots"), value: respondBotsText })
        )
      })
    ),
    ...sectionContribs.map((item) => h(item.render, { key: item.id, ...props }))
  );
}

// src/client/views/scan-connect.tsx
var React8 = __toESM(require("react"), 1);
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
  const [data, setData] = React8.useState(null);
  const [readError, setReadError] = React8.useState("");
  const [actionError, setActionError] = React8.useState("");
  const [qr, setQr] = React8.useState(null);
  const [now, setNow] = React8.useState(() => Date.now());
  const [receipt, setReceipt] = React8.useState("");
  const [addOpen, setAddOpen] = React8.useState(false);
  const [tab, setTab] = React8.useState("qr");
  const [manual, setManual] = React8.useState({ appId: "", appSecret: "" });
  const [saving, setSaving] = React8.useState(false);
  const [selfInfos, setSelfInfos] = React8.useState({});
  const selfRequested = React8.useRef(/* @__PURE__ */ new Set());
  const [brokenAvatars, setBrokenAvatars] = React8.useState({});
  const refresh = React8.useCallback(async () => {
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
  React8.useEffect(() => {
    void refresh();
    const timer = setInterval(() => void refresh(), STATUS_POLL_MS);
    return () => clearInterval(timer);
  }, [refresh]);
  React8.useEffect(() => {
    let alive = true;
    for (const bot of data?.bots ?? []) {
      if (selfRequested.current.has(bot.appId)) continue;
      selfRequested.current.add(bot.appId);
      void (async () => {
        try {
          const res = await rpcCall("platform.selfInfo", { appId: bot.appId });
          if (!res.ok) {
            if (alive) selfRequested.current.delete(bot.appId);
            return;
          }
          const info = val(res);
          if (alive && info) setSelfInfos((prev) => ({ ...prev, [bot.appId]: info }));
        } catch {
          if (alive) selfRequested.current.delete(bot.appId);
        }
      })();
    }
    return () => {
      alive = false;
    };
  }, [data, rpcCall]);
  const qrPending = qr?.status === "pending";
  React8.useEffect(() => {
    if (!qrPending) return void 0;
    const timer = setInterval(() => setNow(Date.now()), 1e3);
    return () => clearInterval(timer);
  }, [qrPending]);
  React8.useEffect(() => {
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
    const info = selfInfos[bot.appId];
    const nickname = info?.name?.trim() ?? "";
    const displayName = bot.name?.trim() || nickname || bot.appIdMasked;
    const avatar = info?.avatar ?? "";
    const sourceText = bot.source === "qr" ? t("sec.sourceQr") : t("sec.sourceManual");
    return h(
      "article",
      { className: `qbot-secBot${bot.enabled ? "" : " is-disabled"}`, key: bot.appId },
      h(
        "div",
        { className: "qbot-secBotProfile" },
        h(
          "span",
          { className: "qbot-secAvatar" },
          avatar && !brokenAvatars[bot.appId] ? h("img", {
            className: "qbot-secAvatarImg",
            src: avatar,
            alt: "",
            loading: "lazy",
            referrerPolicy: "no-referrer",
            onError: () => setBrokenAvatars((prev) => ({ ...prev, [bot.appId]: true }))
          }) : h(QqBotGlyph, { className: "qbot-secAvatarGlyph" }),
          bot.primary ? h(PrimaryCrown, { className: "qbot-primaryMark", title: t("status.primaryBot") }) : null
        ),
        h(
          "div",
          { className: "qbot-secBotIdentity" },
          h(
            "div",
            { className: "qbot-secBotNameRow" },
            h("strong", { className: "qbot-secBotName" }, displayName),
            bot.primary ? h("span", { className: "qbot-secBotRole" }, t("status.primaryBot")) : null
          ),
          h(
            "div",
            { className: "qbot-secBotSub" },
            StateLabel({ tone, text, busy: bot.enabled && (wsState === "connecting" || wsState === "reconnecting") }),
            nickname && displayName !== nickname ? h("span", { className: "qbot-secBotNick" }, nickname) : null
          )
        )
      ),
      h(
        "div",
        { className: "qbot-secFacts" },
        fact(t("ov.appId"), bot.appIdMasked),
        fact(t("sec.source"), sourceText),
        nickname ? fact(t("sec.nickname"), nickname) : null,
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

// src/client/right-panel/api.ts
var rpcCallRef = null;
function setRpcCall(fn) {
  rpcCallRef = fn;
}
function getRpcCall() {
  return rpcCallRef;
}

// src/client/update-store.ts
var UPDATE_IDLE = { busy: false, message: "", done: false };
var updateStore = /* @__PURE__ */ (() => {
  let current2 = UPDATE_IDLE;
  const listeners4 = /* @__PURE__ */ new Set();
  return {
    snapshot() {
      return current2;
    },
    publish(next) {
      current2 = next.busy ? next : UPDATE_IDLE;
      for (const listener of [...listeners4]) {
        try {
          listener(next);
        } catch {
        }
      }
    },
    subscribe(listener) {
      listeners4.add(listener);
      return () => {
        listeners4.delete(listener);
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
  top: 16px;
  right: 16px;
  z-index: 2147483000;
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

// src/client/runtime.ts
var runtime_exports = {};
__export(runtime_exports, {
  ConfirmHost: () => ConfirmHost,
  Field: () => Field,
  GROUP_INFO_CACHE: () => GROUP_INFO_CACHE,
  HOST_LOCALES: () => HOST_LOCALES,
  LOCALIZED_PROPS: () => LOCALIZED_PROPS,
  OnlineBadge: () => OnlineBadge,
  OvCard: () => OvCard,
  OvFact: () => OvFact,
  OvMetric: () => OvMetric,
  OvStackedBar: () => OvStackedBar,
  QQBOT_LOCALE_NAMESPACE: () => QQBOT_LOCALE_NAMESPACE,
  SettingRow: () => SettingRow,
  StateLabel: () => StateLabel,
  TextArea: () => TextArea,
  TextInput: () => TextInput,
  clearToast: () => clearToast,
  cn: () => cn,
  confirmDlg: () => confirmDlg,
  countdownBadge: () => countdownBadge,
  editRow: () => editRow,
  en: () => en6,
  errText: () => errText,
  fmt: () => fmt,
  formatRemaining: () => formatRemaining,
  formatTime: () => formatTime,
  getConfigRowContributions: () => getConfigRowContributions,
  getFeatureUi: () => getFeatureUi,
  getLocale: () => getLocale,
  getNavContributions: () => getNavContributions,
  getOverviewMetricContributions: () => getOverviewMetricContributions,
  getOverviewSectionContributions: () => getOverviewSectionContributions,
  getRpcCall: () => getRpcCall,
  groupInfoCacheKey: () => groupInfoCacheKey,
  h: () => h,
  hostDictionaries: () => hostDictionaries,
  isEnglish: () => isEnglish,
  isFeatureUiLoaded: () => isFeatureUiLoaded,
  loadChatNames: () => loadChatNames,
  localizeText: () => localizeText,
  permissionOptions: () => permissionOptions,
  presetOptions: () => presetOptions,
  registerFeatureUi: () => registerFeatureUi,
  setLocale: () => setLocale,
  setRpcCall: () => setRpcCall,
  setTranslator: () => setTranslator,
  showToast: () => showToast,
  subscribe: () => subscribe,
  t: () => t,
  useCountdown: () => useCountdown,
  useDialogFocus: () => useDialogFocus,
  useFeatureUiVersion: () => useFeatureUiVersion,
  useGroupInfos: () => useGroupInfos,
  useLocale: () => useLocale,
  val: () => val
});

// src/client/group-info.ts
var React9 = __toESM(require("react"), 1);
var GROUP_INFO_CACHE = /* @__PURE__ */ new Map();
var groupInfoCacheKey = (appId, openid) => `${appId}:${openid}`;
function useGroupInfos(rpcCall, appId, ids, limit = 30) {
  const [map, setMap] = React9.useState({});
  const idsKey = ids.join("\0");
  React9.useEffect(() => {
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

// src/client/index.tsx
var name = "qqbot-settings";
var inject = ["slots", "connection", "locale"];
var RPC_CHANNEL = "/qqbot-settings";
var QQBOT_PANEL_ID = "qqbot";
var QQBOT_SECTION_ID = "qqbot";
var NOTICE_TTL_SECONDS = 8;
var UPDATE_CHECK_TIMEOUT_SECONDS = 30;
var UPDATE_APPLY_TIMEOUT_SECONDS = 120;
function QqbotSettingsTab({ rpcCall }) {
  const [bots, setBots] = React10.useState(null);
  const [catalogs, setCatalogs] = React10.useState(EMPTY_CATALOGS);
  const [form, setForm] = React10.useState({});
  const [detailAppId, setDetailAppId] = React10.useState("");
  const [view, setView] = React10.useState({ kind: "overview" });
  const [selfInfos, setSelfInfos] = React10.useState({});
  const [brokenAvatars, setBrokenAvatars] = React10.useState({});
  const [botToggleBusy, setBotToggleBusy] = React10.useState(null);
  const [renamingId, setRenamingId] = React10.useState(null);
  const [renameDraft, setRenameDraft] = React10.useState("");
  const renameCommitted = React10.useRef(false);
  const [pickerOpen, setPickerOpen] = React10.useState(false);
  const flash = React10.useCallback((text, tone = "success") => {
    showToast(text, { tone });
  }, []);
  const setNotice = React10.useCallback((text) => showToast(text), []);
  const [reconnectingId, setReconnectingId] = React10.useState("");
  useFeatureUiVersion();
  const [update, setLocalUpdate] = React10.useState(() => updateStore.snapshot());
  const setUpdate = publishUpdate;
  React10.useEffect(() => updateStore.subscribe(setLocalUpdate), []);
  const busySecondsRef = React10.useRef(UPDATE_CHECK_TIMEOUT_SECONDS);
  const refresh = React10.useCallback(async (appId) => {
    try {
      const [s, c, b, cat] = await Promise.all([
        rpcCall("status"),
        rpcCall("config.get", appId ? { appId } : {}),
        rpcCall("bots.list"),
        rpcCall("catalogs")
      ]);
      if (!s.ok) flash(errText(s.error ?? t("common.statusReadFailed")), "error");
      if (c.ok) {
        const stored = val(c)?.config ?? {};
        setForm({ ...stored });
      }
      if (b.ok) setBots(val(b) ?? null);
      if (cat.ok) setCatalogs({ ...EMPTY_CATALOGS, ...val(cat) ?? {} });
    } catch (error) {
      flash(error instanceof Error ? error.message : String(error), "error");
    }
  }, [rpcCall, flash]);
  React10.useEffect(() => {
    void refresh();
  }, [refresh]);
  React10.useEffect(() => {
    const list = bots?.bots ?? [];
    if (!list.length) {
      if (detailAppId) setDetailAppId("");
      return;
    }
    if (detailAppId && list.some((b) => b.appId === detailAppId)) return;
    setDetailAppId(list[0].appId);
  }, [bots, detailAppId]);
  const selfInfoRequested = React10.useRef(/* @__PURE__ */ new Set());
  React10.useEffect(() => {
    const list = bots?.bots ?? [];
    for (const bot of list) {
      if (selfInfoRequested.current.has(bot.appId)) continue;
      selfInfoRequested.current.add(bot.appId);
      void Promise.resolve(rpcCall("platform.selfInfo", { appId: bot.appId })).then((res) => {
        if (!res.ok) {
          selfInfoRequested.current.delete(bot.appId);
          return;
        }
        const info = val(res) ?? {};
        if (!info.username && !info.avatar) return;
        setSelfInfos((prev) => ({
          ...prev,
          [bot.appId]: { name: info.username ?? "", avatar: info.avatar ?? "" }
        }));
      }).catch(() => {
        selfInfoRequested.current.delete(bot.appId);
      });
    }
  }, [bots, rpcCall]);
  React10.useEffect(() => {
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
  React10.useEffect(() => {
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
  const setPrimaryBot = async (appId) => {
    setNotice("");
    const res = await rpcCall("bots.setPrimary", { appId });
    flash(res.ok ? t("notice.setPrimary") : fmt("notice.operationFailedPrefix", errText(res.error)), res.ok ? "success" : "error");
    if (res.ok) await refresh();
  };
  const toggleEnabled = async (bot, enabled) => {
    setNotice("");
    setBotToggleBusy(bot.appId);
    try {
      const res = await rpcCall("bots.enable", { appId: bot.appId, enabled });
      flash(res.ok ? enabled ? t("notice.botEnabled") : t("notice.botDisabled") : fmt("notice.operationFailedPrefix", errText(res.error)), res.ok ? "success" : "error");
      if (res.ok) await refresh();
    } finally {
      setBotToggleBusy(null);
    }
  };
  const botDisplayName = (bot) => bot.name || selfInfos[bot.appId]?.name || bot.appIdMasked;
  const startRename = (bot) => {
    renameCommitted.current = false;
    setRenameDraft(bot.name || selfInfos[bot.appId]?.name || "");
    setRenamingId(bot.appId);
  };
  const finishRename = async (bot, save) => {
    if (renameCommitted.current) return;
    renameCommitted.current = true;
    setRenamingId(null);
    if (!save) return;
    const next = renameDraft.trim();
    if (next === (bot.name ?? "")) return;
    setNotice("");
    const res = await rpcCall("bots.rename", { appId: bot.appId, name: next });
    if (res.ok) {
      await refresh(detailAppId || void 0);
      flash(next ? t("notice.botRenamed") : t("notice.botNameReset"));
    } else {
      flash(fmt("notice.renameFailedPrefix", errText(res.error)), "error");
    }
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
  const retryConnection = async (appId) => {
    const targetId = appId || detailAppId;
    setNotice("");
    setReconnectingId(targetId);
    try {
      const res = await rpcCall("bots.reconnect", targetId ? { appId: targetId } : {});
      if (res.ok) await refresh();
      flash(res.ok ? t("notice.reconnectStarted") : fmt("notice.retryFailedPrefix", errText(res.error)), res.ok ? "success" : "error");
    } finally {
      setReconnectingId("");
    }
  };
  const withRpcTimeout = (promise, ms) => new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(t("common.timeout"))), ms);
    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (error) => {
        clearTimeout(timer);
        reject(error);
      }
    );
  });
  const runUpdateCheck = async () => {
    busySecondsRef.current = UPDATE_CHECK_TIMEOUT_SECONDS;
    setUpdate({ busy: true, message: t("update.checking"), done: false });
    try {
      const res = await withRpcTimeout(rpcCall("update.check"), UPDATE_CHECK_TIMEOUT_SECONDS * 1e3);
      if (!res.ok) {
        setUpdate({ busy: false, message: fmt("notice.checkFailedPrefix", errText(res.error)), done: false });
        return;
      }
      const v = val(res) ?? {};
      if (!v.hasUpdate) {
        setUpdate({ busy: false, message: fmt("update.noNewVersion", v.current || "?"), done: false });
        return;
      }
      busySecondsRef.current = UPDATE_APPLY_TIMEOUT_SECONDS;
      setUpdate({ busy: true, message: fmt("update.found", v.latest ?? "?"), done: false });
      const applied = await withRpcTimeout(rpcCall("update.apply"), UPDATE_APPLY_TIMEOUT_SECONDS * 1e3);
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
  React10.useEffect(() => {
    if (!update.message) {
      clearToast();
      return;
    }
    showToast(update.message, {
      tone: update.done ? "success" : update.busy ? "" : "error",
      busy: update.busy,
      seconds: update.busy ? busySecondsRef.current : NOTICE_TTL_SECONDS
    });
  }, [update]);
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
  const detailBot = React10.useMemo(
    () => bots?.bots.find((b) => b.appId === detailAppId) ?? null,
    [bots, detailAppId]
  );
  const botState = (bot) => {
    if (!bot.enabled) return { tone: "neutral", text: t("status.disabled"), busy: false };
    if (bot.ws?.state === "connected") return { tone: "success", text: t("status.connected"), busy: false };
    if (bot.ws?.state === "connecting") return { tone: "warning", text: t("status.connecting"), busy: true };
    if (bot.ws?.state === "reconnecting") return { tone: "warning", text: t("status.reconnecting"), busy: true };
    return { tone: "error", text: t("status.disconnected"), busy: false };
  };
  const botSideMenu = (bot) => {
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
        h("button", {
          key: "enable",
          type: "button",
          className: "qbot-menuItem",
          disabled: botToggleBusy === bot.appId,
          onClick: stop(() => void toggleEnabled(bot, !bot.enabled))
        }, bot.enabled ? t("conn.disable") : t("conn.enable")),
        h("button", {
          key: "rename",
          type: "button",
          className: "qbot-menuItem",
          onClick: stop(() => startRename(bot))
        }, t("conn.rename")),
        !bot.primary ? h("button", {
          key: "primary",
          type: "button",
          className: "qbot-menuItem",
          onClick: stop(() => void setPrimaryBot(bot.appId))
        }, t("conn.setPrimary")) : null,
        h("button", {
          key: "retry",
          type: "button",
          className: "qbot-menuItem",
          disabled: reconnectingId === bot.appId,
          onClick: stop(() => void retryConnection(bot.appId))
        }, reconnectingId === bot.appId ? t("conn.checking") : t("conn.retry")),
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
  const pane = (_title, _hint, body) => h("div", { className: "qbot-pane" }, body);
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
  const configGroups = [
    {
      id: "basic",
      label: t("cfg.basic"),
      desc: t("cfg.basicDesc"),
      baseRows: [workspaceRow, modelRow, presetRow, permissionRow, localeRow]
    },
    {
      id: "chat",
      label: t("cfg.chat"),
      desc: t("cfg.chatDesc"),
      baseRows: []
    }
  ];
  const featureProps = {
    rpcCall,
    appId: detailAppId,
    bot: detailBot,
    groupCount: groups.length,
    groups,
    form,
    saveField,
    refresh,
    flash,
    setNotice,
    closeView: () => setView({ kind: "overview" })
  };
  const navContribs = getNavContributions();
  const navItemOf = (n) => ({
    id: n.id,
    label: n.label(),
    view: { kind: "feature", id: n.id },
    match: (v) => v.kind === "feature" && v.id === n.id
  });
  const contribItems = (group) => navContribs.filter((n) => n.group === group).map(navItemOf);
  const manageItems = contribItems("manage");
  const guildItems = contribItems("guild");
  const navGroups = [
    {
      id: "run",
      label: t("console.grpRuntime"),
      items: [
        { id: "overview", label: t("console.navOverview"), view: { kind: "overview" }, match: (v) => v.kind === "overview" },
        ...contribItems("run")
      ]
    },
    {
      id: "config",
      label: t("console.grpConfig"),
      items: [
        { id: "config", label: t("cfg.tab"), view: { kind: "config" }, match: (v) => v.kind === "config" },
        ...contribItems("config")
      ]
    },
    ...manageItems.length ? [{ id: "manage", label: t("console.grpManage"), items: manageItems }] : [],
    ...guildItems.length ? [{ id: "guild", label: t("console.navGuild"), items: guildItems }] : []
  ];
  const overviewView = () => pane(t("console.navOverview"), t("nav.overviewHint"), h(OverviewPane, featureProps));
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
        return overviewView();
      case "config": {
        const rowContribs = getConfigRowContributions();
        return h(
          "div",
          { className: "qbot-configPage" },
          h(
            "div",
            { className: "qbot-moreGroups" },
            configGroups.map((group) => {
              const extra = rowContribs.filter((c) => c.group === group.id);
              if (!group.baseRows.length && !extra.length) return null;
              return h(
                "div",
                { className: "qbot-moreGroup", key: group.id },
                h(
                  "div",
                  { className: "qbot-moreGroupHead" },
                  h("strong", null, group.label),
                  h("span", null, group.desc)
                ),
                h(
                  "div",
                  { className: "qbot-settingList" },
                  ...group.baseRows,
                  ...extra.map((c) => h(c.render, { key: c.id, ...featureProps }))
                )
              );
            })
          )
        );
      }
      case "feature": {
        const item = navContribs.find((n) => n.id === view.id);
        if (!item) return overviewView();
        return item.render(featureProps);
      }
      default:
        return null;
    }
  })();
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
            h("span", { className: "qbot-brandVersion" }, `v${true ? "3.4.1" : "0.0.2"}`)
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
            const displayName = botDisplayName(bot);
            const avatar = selfInfos[bot.appId]?.avatar ?? "";
            const renaming = renamingId === bot.appId;
            return h(
              "div",
              {
                key: bot.appId,
                className: `qbot-sideRow${active ? " is-active" : ""}${bot.enabled ? "" : " is-disabled"}`
              },
              h(
                "button",
                {
                  type: "button",
                  className: "qbot-sidePick",
                  "aria-current": active ? "true" : "false",
                  onClick: () => {
                    if (renaming) return;
                    setNotice("");
                    setDetailAppId(bot.appId);
                    setView({ kind: "overview" });
                  }
                },
                h(
                  "span",
                  { className: "qbot-sideAvatar" },
                  avatar && !brokenAvatars[bot.appId] ? h("img", {
                    className: "qbot-sideAvatarImg",
                    src: avatar,
                    alt: "",
                    loading: "lazy",
                    referrerPolicy: "no-referrer",
                    onError: () => setBrokenAvatars((prev) => ({ ...prev, [bot.appId]: true }))
                  }) : h(QqBotGlyph, { className: "qbot-sideAvatarGlyph" }),
                  bot.primary ? h(PrimaryCrown, {
                    className: "qbot-primaryMark",
                    title: t("status.primaryBot")
                  }) : null
                ),
                h(
                  "span",
                  { className: "qbot-sideText" },
                  renaming ? h("input", {
                    className: "qbot-sideRenameInput",
                    type: "text",
                    autoFocus: true,
                    maxLength: 40,
                    value: renameDraft,
                    "aria-label": t("conn.rename"),
                    onClick: (ev) => ev.stopPropagation(),
                    onChange: (ev) => setRenameDraft(String(ev.target.value ?? "")),
                    onKeyDown: (ev) => {
                      if (ev.key === "Enter") {
                        ev.preventDefault();
                        void finishRename(bot, true);
                      } else if (ev.key === "Escape") {
                        ev.preventDefault();
                        void finishRename(bot, false);
                      }
                    },
                    onBlur: () => void finishRename(bot, true)
                  }) : h("span", { className: "qbot-sideLabel" }, displayName),
                  h("span", { className: `qbot-sideState${st.busy ? " is-busy" : ""}`, "data-tone": st.tone }, st.text)
                )
              ),
              h(
                "div",
                { className: "qbot-sideEnd" },
                botSideMenu(bot)
              )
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
}
		var __core = module.exports;
		module.exports = { name, apply, inject, ...(__core.runtime || {}) };
		return module.exports;
	}
});

