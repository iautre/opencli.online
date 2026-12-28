---
title: lark-cli
description: 飞书 / Lark 开放平台官方 CLI：覆盖消息、文档、表格、多维表格、日历、任务、邮件等 18 个业务域、200+ 命令，面向人类与 AI Agent。
category: collab
order: 2
repo: https://open.feishu.cn/
---

## 官方与参考链接

| 类型 | 链接 |
|------|------|
| **飞书开放平台官网** | [open.feishu.cn](https://open.feishu.cn/) |
| **Lark 开放平台官网** | [open.larksuite.com](https://open.larksuite.com/) |
| **开源仓库** | [github.com/larksuite/cli](https://github.com/larksuite/cli) |
| **npm 包** | [@larksuite/cli](https://www.npmjs.com/package/@larksuite/cli) |
| **嵌入 Agent 的指南** | [open.larksuite.com — embed lark-cli in an agent](https://open.larksuite.com/document/mcp_open_tools/feishu-cli/embed-feishu-cli-in-agent) |

## 概述

`lark-cli` 是飞书 / Lark 开放平台的官方命令行工具，覆盖消息、文档、云盘、电子表格、多维表格、幻灯片、任务、知识库、日历、通讯录、邮箱、会议、考勤、审批、OKR 等 18 个业务域。命令分三层：带 `+` 前缀的快捷命令（内置智能默认值）、与平台接口一一对应的 API 命令、以及可直调 2500+ 接口的 `api` 原始命令。默认输出 JSON，既方便人在终端里用，也适合 AI Agent 调用。

## 安装

| 方式 | 命令 |
|------|------|
| npm 安装（推荐） | `npx @larksuite/cli@latest install` |
| 全局安装 | `npm install -g @larksuite/cli` |
| 安装 Agent Skills | `npx skills add larksuite/cli -y -g` |
| 验证 | `lark-cli --help` |

环境要求：Node.js 与 npm。从源码构建还需要 Go 1.23+ 与 Python 3。

## 配置与授权

| 命令 | 说明 |
|------|------|
| `lark-cli config init` | 交互式配置应用凭证（一次性） |
| `lark-cli config init --new` | 在浏览器中一键新建应用并完成配置 |
| `lark-cli auth login --recommend` | 使用推荐权限范围完成 OAuth 登录 |
| `lark-cli auth login --domain calendar,task` | 只申请指定业务域的权限 |
| `lark-cli auth status` | 查看登录状态与已授予的权限 |
| `lark-cli auth check` | 校验某个权限是否存在（退出码 0/1） |
| `lark-cli auth scopes` | 列出应用可用的全部权限 |
| `lark-cli auth logout` | 退出并删除本地凭证 |

## 常用命令速查

| 命令 | 说明 |
|------|------|
| `lark-cli calendar +agenda` | 查看今日日程 |
| `lark-cli calendar calendars list` | 列出日历 |
| `lark-cli im +messages-send --chat-id "oc_xxx" --text "Hello"` | 向群聊发送消息 |
| `lark-cli im +messages-send --as bot --chat-id "oc_xxx" --text "Hello"` | 以机器人身份发送 |
| `lark-cli docs +create --doc-format markdown --content $'<title>Weekly Report</title>\n# Progress\n- Done'` | 用 Markdown 创建文档 |
| `lark-cli api GET /open-apis/calendar/v4/calendars` | 原始 OpenAPI 调用 |
| `lark-cli schema` | 列出可用接口的 schema |
| `lark-cli schema calendar.events.instance_view` | 查看单个接口的 schema |
| `lark-cli task --help` | 查看某个服务的快捷命令（`im`、`docs`、`base`、`drive`、`task` 等） |
| `lark-cli im +messages-send ... --dry-run` | 有副作用的命令先预览 |
| `lark-cli calendar +agenda --format table` | 输出格式：`json`、`pretty`、`table`、`ndjson`、`csv` |
| `lark-cli ... --page-all` | 自动翻完所有分页 |

## 实用示例

```bash
# 1. 一次性配置：应用凭证 + 登录授权
lark-cli config init
lark-cli auth login --recommend

# 2. 查看今日日程
lark-cli calendar +agenda

# 3. 向群聊发消息（先 dry-run 预览）
lark-cli im +messages-send --chat-id "oc_xxx" --text "部署完成" --dry-run
lark-cli im +messages-send --chat-id "oc_xxx" --text "部署完成"

# 4. 创建一个 Markdown 文档
lark-cli docs +create --doc-format markdown --content $'<title>Weekly Report</title>\n# Progress\n- Completed feature X'

# 5. 直接调用任意 OpenAPI 接口
lark-cli api GET /open-apis/calendar/v4/calendars

# 6. 写脚本前先查看某个业务域的命令
lark-cli task --help
lark-cli schema calendar.events.instance_view
```

## 常见报错与排查

| 现象 / 报错 | 原因与解决 |
|------|------|
| 提示未配置应用或缺少凭证 | 先执行 `lark-cli config init`（或 `config init --new`） |
| 权限 / scope 不足（如错误码 `99991672`） | 重新授权：`lark-cli auth login --domain calendar,task` 或 `--scope "<scope>"`，再用 `lark-cli auth check` 确认 |
| 命令返回 `"ok": false` | 查看 `error.type`、`error.message`、`error.hint`，退出码非零；判断成功请看 `ok` 而不是 `code == 0` |
| 登录失效或身份不对 | 重新执行 `lark-cli auth login`；用 `--as user` 或 `--as bot` 明确指定身份 |
| 输出不易读 | 追加 `--format table` 或 `--format pretty` |
| 某个接口没有快捷命令 | 用原始调用：`lark-cli api <METHOD> <path> --params '<json>' --data '<json>'` |

## 相关工具

- [opencli](https://opencli.online/zh/docs/opencli/)：通用浏览器自动化 CLI
- [dws](https://opencli.online/zh/docs/dws/)：钉钉官方 Workspace CLI
- [wecom-cli](https://opencli.online/zh/docs/wecom-cli/)：企业微信官方 CLI
- [tmeet](https://opencli.online/zh/docs/tmeet/)：腾讯会议官方 CLI
- [gwscli](https://opencli.online/zh/docs/gwscli/)：Google Workspace 官方 CLI
