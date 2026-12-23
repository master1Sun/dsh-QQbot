# dsh-QQbot

把 QQ 官方机器人接到本机 dsh，让 AI 在 QQ 群聊 / 私聊里回答和干活。

![运营总览](docs/images/workbench-overview.png)

## 安装

```sh
dsh plugin --profile web add <本目录或 git 地址>
```

## 使用

1. 在 [QQ 开放平台](https://q.qq.com) 建机器人，拿到 `AppID` 和 `AppSecret`。
2. 打开 dsh 左侧栏 **设置 → QQ 机器人**，扫码或手动填写凭据添加机器人。
3. 把机器人拉进群 @ 它，或加好友私聊，即可对话。

更多功能见 **[用户手册.md](./用户手册.md)**。

## License

MIT
