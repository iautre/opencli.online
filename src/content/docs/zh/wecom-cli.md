---
title: wecom-cli
description: 企业微信官方 CLI：覆盖消息、文档、表格、日程、待办、会议、微盘、通讯录等；用智能机器人凭证授权，无需登录企业微信。
category: collab
order: 4
repo: https://open.work.weixin.qq.com/help2/pc/21676
---

## 官方与参考链接

| 类型 | 链接 |
|------|------|
| **企业微信官方帮助文档** | [企业微信支持 CLI 开源](https://open.work.weixin.qq.com/help2/pc/21676) |
| **开源仓库** | [github.com/WecomTeam/wecom-cli](https://github.com/WecomTeam/wecom-cli) |
| **CLI 命令参考** | [docs/cli-reference.md](https://github.com/WecomTeam/wecom-cli/blob/main/docs/cli-reference.md) |
| **npm 包** | [@wecom/cli](https://www.npmjs.com/package/@wecom/cli) |
| **Bot ID / Secret 获取说明** | [open.work.weixin.qq.com/help2/pc/cat?doc_id=21677](https://open.work.weixin.qq.com/help2/pc/cat?doc_id=21677) |

## 概述

`wecom-cli` 是企业微信官方推出的命令行工具，覆盖消息、邮件、在线文档、在线表格、智能表格、智能文档、日程、会议、待办、微盘、通讯录等业务。授权方式是**智能机器人凭证**：在终端执行授权命令生成二维码，用企业微信扫码创建并绑定机器人，或改为手动填入机器人的 Bot ID 与 Secret。整个过程**不需要登录企业微信账号，也不需要导出 Cookie**。支持 macOS、Linux、Windows 与鸿蒙 PC，要求 Node.js 18+。

## 安装

| 步骤 | 命令 |
|------|------|
| 安装 CLI | `npm install -g @wecom/cli` |
| 安装 Agent Skills（必需） | `npx skills add WeComTeam/wecom-cli -y -g` |
| 授权（扫码创建并绑定机器人） | `wecom-cli auth init` |
| 授权（手动输入 Bot ID 和 Secret） | `wecom-cli auth init --manual` |
| 把二维码保存为 PNG | `wecom-cli auth init --output-qrcode qr.png` |
| 非交互环境（CI / 脚本） | `wecom-cli auth init --noninteractive` |
| 查看授权状态 | `wecom-cli auth show`（或 `--status` 只输出 `authorized` / `unauthorized`） |
| 环境自检 | `wecom-cli doctor` |

`auth init` 会把机器人凭证加密保存到 `~/.config/wecom/credentials.enc`（可用 `WECOM_CLI_CONFIG_DIR` 改目录），只需配置一次。

## 常用命令速查

| 命令 | 说明 |
|------|------|
| `wecom-cli --help` | 列出当前机器人可调用的所有服务 |
| `wecom-cli <service> --help` | 列出某个服务下的全部工具 |
| `wecom-cli <service> [resource...] <method> --help` | 查看某个工具需要哪些输入 |
| `wecom-cli <service> <method> --schema` | 输出方法 schema（含 TypeScript 类型） |
| `wecom-cli <service> <method> --param value` | 传入命名参数 |
| `wecom-cli <service> <method> --json '<JSON>'` | 直接传入完整请求体 JSON |
| `wecom-cli <service> <method> --set a.b=true` | 深层路径覆盖单个字段 |
| `wecom-cli <service> <method> --dry-run` | 只在本地校验并打印请求，不实际调用 |
| `wecom-cli <service> <method> --page-count 3` | 自动翻页，最多 3 页（输出 NDJSON） |
| `wecom-cli <service> <method> --output result.json` | 把响应体写入文件 |
| `wecom-cli <service> <method> --output-dir ./downloads` | 指定下载文件的保存目录 |
| `wecom-cli message aibot sessions list` | 列出机器人的会话列表 |
| `wecom-cli doc search --json '{"keywords":["周报"],"limit":10}'` | 搜索文档 |
| `wecom-cli schema list` | 列出所有服务与方法的 schema |
| `wecom-cli schema get <service.resource.method>` | 查看单个方法的 schema |
| `wecom-cli cache clear` | 清除服务目录缓存（默认 60 秒有效期） |

服务品类包括 `message`（消息）、`mail`（邮件）、`doc`（文档）、`sheet`（在线表格）、`smartsheet`（智能表格）、`smartpage`（智能文档）、`calendar`（日程）、`meeting`（会议）、`todo`（待办）、`disk`（微盘）、`contact`（通讯录）、`media`、`identity`。具体方法与参数由服务端在线下发，请以 `--help` 和 `--schema` 的实时输出为准。

## 实用示例

```bash
# 1. 安装并授权智能机器人（扫码创建绑定，无需登录企业微信）
npm install -g @wecom/cli
wecom-cli auth init

# 2. 确认机器人已授权
wecom-cli auth show --status

# 3. 查看当前机器人可用的服务与工具
wecom-cli --help
wecom-cli doc --help

# 4. 搜索文档：先预览请求，再正式调用
wecom-cli doc search --json '{"keywords":["周报"],"limit":10}' --dry-run
wecom-cli doc search --json '{"keywords":["周报"],"limit":10}'

# 5. 列出机器人的会话列表
wecom-cli message aibot sessions list

# 6. 翻页拉取并保存到文件
wecom-cli doc search --json '{"keywords":["周报"],"limit":20}' --page-count 2 --output result.ndjson
```

## 常见报错与排查

| 现象 / 报错 | 原因与解决 |
|------|------|
| `AuthError` / `unauthorized` | 执行 `wecom-cli auth init` 扫码授权，或用 `wecom-cli auth init --manual` 填入 Bot ID 与 Secret，再用 `wecom-cli auth show` 确认 |
| Token 过期（`853004`） | 重新执行 `wecom-cli auth init` 授权机器人 |
| 退出码 `2` / 用法错误 | 参数与方法 schema 不匹配，先看 `wecom-cli <service> <method> --help` |
| 退出码 `1` | 运行时错误（网络、鉴权、IO 或后台业务错误），查看 stdout 里的 JSON `error.type`、`error.code`、`error.message` |
| 部分搜索类工具被拒绝 | 文档、邮件、会议、微盘、通讯录等搜索能力可能需要管理员审批；企业管理员可在管理后台「智能专区 → 智能机器人 → 权限管理」中设置免审名单 |
| 提示方法不存在 | 服务目录在线拉取（缓存 60 秒），执行 `wecom-cli cache clear` 后重试 |
| 输出太长看不全 | 用 `--output <file>` 落盘，或 `--page-count <n>` 控制分页 |

## 相关工具

- [opencli](https://opencli.online/zh/docs/opencli/)：通用浏览器自动化 CLI
- [lark-cli](https://opencli.online/zh/docs/lark-cli/)：飞书官方命令行工具
- [dws](https://opencli.online/zh/docs/dws/)：钉钉官方 Workspace CLI
- [weibo-cli](https://opencli.online/zh/docs/weibo-cli/)：微博开放平台官方 CLI
- [tmeet](https://opencli.online/zh/docs/tmeet/)：腾讯会议官方 CLI
