/** 功能块：频道侧（AI 接管、自动回帖、违规词自动处置）。 */
import { GuildModerationService } from "../guild-moderation/service.js";
import { GuildReplyService } from "../guild-reply/service.js";
import { GuildKeywordService } from "../guild-keyword-mod/service.js";
import type { BotRuntime } from "../bots.js";
import type { GuildMessagePayload, QqbotCore } from "../core.js";

export function installGuild(core: QqbotCore): () => void {
  const { logger } = core;
  const deps = { getLlm: core.getHostLlm, resolveModel: core.resolveModelSel };
  const guildModeration = new GuildModerationService(deps, logger);
  const guildReply = new GuildReplyService(deps, logger);
  const guildKeyword = new GuildKeywordService(logger);

  core.services.guildModeration = guildModeration;
  core.services.guildReply = guildReply;
  core.services.guildKeyword = guildKeyword;

  const rawEventHook = (bot: BotRuntime, eventType: string, data: unknown): boolean => {
    // 违规词自动处置：私域 MESSAGE_CREATE + 论坛 FORUM_*（本地匹配，零模型调用）。
    if (eventType === "MESSAGE_CREATE") {
      void guildKeyword.reviewChannelMessage(bot, data).catch((error) => {
        logger.warn("[dsh-qqbot] 违规词处置失败:", error instanceof Error ? error.message : error);
      });
    } else if (GuildKeywordService.handlesForum(eventType)) {
      void guildKeyword.reviewForum(bot, eventType, data).catch((error) => {
        logger.warn("[dsh-qqbot] 违规词论坛处置失败:", error instanceof Error ? error.message : error);
      });
    }
    // 频道自动回帖：私域 MESSAGE_CREATE + 论坛 FORUM_*（SDK 未归一化为 message）。
    if (eventType === "MESSAGE_CREATE") {
      void guildReply.handleChannelMessage(bot, data).catch((error) => {
        logger.warn("[dsh-qqbot] 频道新帖回帖失败:", error instanceof Error ? error.message : error);
      });
      return true;
    }
    if (GuildReplyService.handles(eventType)) {
      void guildReply.handleForumEvent(bot, eventType, data).catch((error) => {
        logger.warn("[dsh-qqbot] 论坛回帖失败:", error instanceof Error ? error.message : error);
      });
      return true;
    }
    return false;
  };

  const guildMessageHook = (bot: BotRuntime, message: GuildMessagePayload): void => {
    void guildKeyword.reviewMessage(bot, message).catch((error) => {
      logger.warn("[dsh-qqbot] 违规词处置失败:", error instanceof Error ? error.message : error);
    });
    void guildModeration.review({
      bot,
      guildId: message.guildId ?? "",
      channelId: message.channelId ?? "",
      messageId: message.messageId ?? "",
      sender: message.senderId ?? "",
      senderName: message.senderName ?? "",
      content: message.content ?? "",
    }).catch((error) => {
      logger.warn("[dsh-qqbot] 频道 AI 接管处理失败:", error instanceof Error ? error.message : error);
    });
    void guildReply.handleMessage(bot, {
      guildId: message.guildId ?? "",
      channelId: message.channelId ?? "",
      messageId: message.messageId ?? "",
      sender: message.senderId ?? "",
      senderName: message.senderName ?? "",
      content: message.content ?? "",
      rawEventType: message.rawEventType,
      raw: message.raw,
    }).catch((error) => {
      logger.warn("[dsh-qqbot] 频道 AI 回帖失败:", error instanceof Error ? error.message : error);
    });
  };

  const readyHook = (appId: string, data: unknown) => {
    const user = (data && typeof data === "object" ? data as { user?: { id?: unknown } } : {}).user;
    guildReply.setBotUser(appId, user?.id);
  };

  core.hooks.rawEvent.add(rawEventHook);
  core.hooks.guildMessage.add(guildMessageHook);
  core.hooks.ready.add(readyHook);

  return () => {
    core.hooks.rawEvent.delete(rawEventHook);
    core.hooks.guildMessage.delete(guildMessageHook);
    core.hooks.ready.delete(readyHook);
    delete core.services.guildModeration;
    delete core.services.guildReply;
    delete core.services.guildKeyword;
  };
}
