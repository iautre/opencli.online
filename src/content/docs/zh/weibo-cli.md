---
title: weibo-cli
description: 微博开放平台官方 CLI：内容发布、互动、检索、热点趋势与数据统计，60+ 接口，OAuth 登录，自带使用前提检查。
category: collab
order: 5
repo: https://open.weibo.com/cli/
---

## 官方与参考链接

| 类型 | 链接 |
|------|------|
| **CLI 官方入口** | [open.weibo.com/cli](https://open.weibo.com/cli/) |
| **使用手册** | [open.weibo.com/cli/manual](https://open.weibo.com/cli/manual) |
| **npm 包** | [@weibo-ai/weibo-cli](https://www.npmjs.com/package/@weibo-ai/weibo-cli) |
| **微博开放平台** | [open.weibo.com](https://open.weibo.com/) |

## 概述

`weibo-cli` 是微博开放平台官方推出的命令行工具，把 60+ 个开放接口能力——内容发布、用户互动、全网检索、热点趋势与数据统计——整理成终端命令，既适合人直接敲，也适合 AI Agent 调用。登录走 OAuth：桌面终端执行登录命令会打开浏览器完成授权；SSH、远程机器或容器环境使用设备码流程。

调用前需要先在开放平台控制台完成两步：一是用微博客户端扫码完成**开发者认证**（含扫脸），二是在「我的服务」里免费领取**体验服务（7 天）**或购买**正式积分包**。未完成认证时控制台不会开放 CLI 授权与购买入口。可以随时运行 `weibo-cli doctor` 查看认证、服务套餐和登录状态是否都已就绪。

平台命令目录由服务端在线下发，可用命令与参数取决于当前套餐和实时目录；`commands list` 与 `/cli/api/cli/commands` 会返回 `catalog_version`（同时体现在 ETag / `X-Commands-Version` 响应头）。建议先用 `commands list` 和 `commands show` 查清楚再调用。

## 安装

| 步骤 | 命令 |
|------|------|
| npm 全局安装（需 Node.js 18+） | `npm install -g @weibo-ai/weibo-cli` |
| 安装脚本 | `curl -fsSL https://open.weibo.com/cli/install.sh \| bash` |
| 查看版本 | `weibo-cli version` |
| 登录（桌面浏览器） | `weibo-cli auth login` |
| 登录（设备码，SSH / 容器） | `weibo-cli auth login --device` |
| 查看当前授权身份 | `weibo-cli auth whoami` |
| 检查使用前提 | `weibo-cli doctor` |

## 常用命令速查

| 命令 | 说明 |
|------|------|
| `weibo-cli --help` | 查看顶层命令 |
| `weibo-cli doctor` | 检查开发者认证、服务/积分状态与登录状态 |
| `weibo-cli me --output table` | 查看账号、余额、开发者认证与当前套餐 |
| `weibo-cli auth login` / `auth login --device` | OAuth 登录（浏览器或设备码） |
| `weibo-cli auth whoami` | 查看当前授权的微博身份 |
| `weibo-cli commands list --available` | 列出当前账号/套餐可用的平台命令 |
| `weibo-cli commands show <command>` | 查看单个命令的参数、必填字段与可用套餐，例如 `users show/biz` |
| `weibo-cli statuses user_timeline/biz --count 20 --output json` | 以结构化输出调用平台命令 |
| `--output json` / `--output table` | 选择 JSON（脚本与 Agent 默认使用）或可读表格 |

平台命令的写法是 `resource action`（或 `resource action/scope`，以 `commands show` 输出为准）。目录中每条命令都带有 `schema_version`、`price_type` 与 `pricing`；阶梯计费（`billing_type=3`）时 `price_per_unit` 只展示最低档价格，完整阶梯与适用范围以 `pricing.rules` 为准。每次调用都会消耗当前服务的体验次数或积分。

## 实用示例

```bash
# 1. 安装并登录（SSH、远程主机或容器请加 --device）
npm install -g @weibo-ai/weibo-cli
weibo-cli auth login
weibo-cli auth whoami

# 2. 检查认证、服务套餐与登录是否都已就绪
weibo-cli doctor

# 3. 查看账号信息、剩余额度与当前套餐
weibo-cli me --output table

# 4. 查看当前套餐可以调用哪些命令
weibo-cli commands list --available
weibo-cli commands show users show/biz

# 5. 以 JSON 输出调用命令，便于脚本或 Agent 处理
weibo-cli statuses user_timeline/biz --count 20 --output json
```

## 常见报错与排查

| 现象 / 报错 | 原因与解决 |
|------|------|
| `doctor` 提示认证或服务未就绪 | 在控制台用微博客户端扫码完成开发者认证（含扫脸），再到「我的服务」领取 7 天体验服务或购买积分包 |
| 控制台没有 CLI 授权入口 | 开发者认证尚未通过；认证完成后控制台才会开放领取、购买与「设备授权」入口 |
| 调用接口提示权限或套餐错误 | 当前套餐不包含该命令，或额度已用完；先用 `weibo-cli me` 和 `weibo-cli commands list --available` 确认 |
| `auth login` 无法打开浏览器 | 改用 `weibo-cli auth login --device`；设备码登录仍需人在浏览器中确认，不是无人值守登录 |
| 提示命令不存在或参数变化 | 平台命令目录在线下发；重新执行 `weibo-cli commands list --available` 与 `weibo-cli commands show <command>` |
| 发布 AI 生成内容 | 通过 CLI 发布 AI 生成博文时须主动声明该属性，由系统自动打上 AI 生成标识；未标注的相关责任由发布者承担 |
| 令牌泄露风险 | 不要把访问令牌、刷新令牌或调试输出提交到仓库，也不要贴到公开对话中 |

## 相关工具

- [lark-cli](https://opencli.online/zh/docs/lark-cli/)：飞书官方命令行工具
- [dws](https://opencli.online/zh/docs/dws/)：钉钉官方 Workspace CLI
- [wecom-cli](https://opencli.online/zh/docs/wecom-cli/)：企业微信官方命令行工具
