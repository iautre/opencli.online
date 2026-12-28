---
title: dws
description: 钉钉官方 Workspace CLI（命令名 dws）：覆盖通讯录、聊天、日历、待办、审批、文档、AI 表格、会议纪要、邮件等，面向人类与 AI Agent。
category: collab
order: 3
repo: https://open.dingtalk.com/
---

## 官方与参考链接

| 类型 | 链接 |
|------|------|
| **钉钉开放平台官网** | [open.dingtalk.com](https://open.dingtalk.com/) |
| **开发者后台** | [open-dev.dingtalk.com](https://open-dev.dingtalk.com/) |
| **开源仓库** | [github.com/DingTalk-Real-AI/dingtalk-workspace-cli](https://github.com/DingTalk-Real-AI/dingtalk-workspace-cli) |
| **npm 包** | [dingtalk-workspace-cli](https://www.npmjs.com/package/dingtalk-workspace-cli) |
| **版本发布** | [GitHub Releases](https://github.com/DingTalk-Real-AI/dingtalk-workspace-cli/releases) |

## 概述

`dws` 是钉钉官方的 Workspace CLI（Apache-2.0，Go 编写）。npm 包名是 `dingtalk-workspace-cli`，安装后的命令是 `dws`。它覆盖通讯录、聊天与群机器人、日历、待办、审批（OA）、文档、云盘、AI 表格、在线表格、知识库、会议纪要、邮件、考勤、事件订阅以及原始 OpenAPI 调用；支持 JSON 输出、`--dry-run`、`--jq`、`--yes`、`--profile`，既能人工操作，也方便 AI Agent 调用。

## 安装

| 平台 | 命令 |
|------|------|
| macOS / Linux | `curl -fsSL https://raw.githubusercontent.com/DingTalk-Real-AI/dingtalk-workspace-cli/main/scripts/install.sh \| sh` |
| Windows（PowerShell） | `irm https://raw.githubusercontent.com/DingTalk-Real-AI/dingtalk-workspace-cli/main/scripts/install.ps1 \| iex` |
| npm（跨平台） | `npm install -g dingtalk-workspace-cli` |
| Homebrew | `brew tap DingTalk-Real-AI/dingtalk-workspace-cli https://github.com/DingTalk-Real-AI/dingtalk-workspace-cli.git` 后执行 `brew install dingtalk-workspace-cli` |
| 安装 Agent Skills | `npx skills add DingTalk-Real-AI/dingtalk-workspace-cli -g` |
| 验证版本 | `dws --version` |

Linux 预编译二进制基于 glibc 2.17+，不支持 Alpine 等 musl 发行版。

## 授权登录

| 命令 | 说明 |
|------|------|
| `dws auth login` | 浏览器 OAuth 登录，选择组织并授权 |
| `dws auth login --device` | 设备码流程，适用于无头环境、SSH 或 CI |
| `dws auth status --format json` | 查看当前登录状态 |
| `dws profile list` | 列出已登录的账号 / 组织 |
| `dws profile switch <corpId:userId>` | 切换当前 Profile |
| `dws auth logout --profile <corpId>` | 退出指定账号 |

企业管理员需先在开发者后台（open-dev.dingtalk.com → CLI Access Management）为组织开通 CLI 访问权限。

## 常用命令速查

| 命令 | 说明 |
|------|------|
| `dws contact user search --query "engineering"` | 搜索同事 |
| `dws contact user get-self` | 查看自己的信息 |
| `dws calendar event list` | 列出日程 |
| `dws calendar +freebusy` | 查询闲忙时间 |
| `dws calendar +suggest-time` | 推荐会议时间 |
| `dws todo task create --title "Quarterly report" --executors "<userId>"` | 创建待办 |
| `dws todo task list` | 列出待办 |
| `dws doc search --query "quarterly"` | 搜索文档 |
| `dws drive list` | 列出云盘文件 |
| `dws oa +list-pending` | 查看待审批列表 |
| `dws oa approval tasks` | 查看审批任务 |
| `dws attendance record get --user <id> --date <date>` | 查询考勤记录 |
| `dws chat message send-by-bot --robot-code BOT_CODE --group GROUP_ID --title "Weekly Report" --text @report.md` | 通过群机器人向群发送消息 |
| `dws minutes list mine` | 列出我的会议纪要 |
| `dws minutes get summary --id <task_uuid>` | 读取会议摘要 |
| `dws aitable record query --base-id BASE_ID --table-id TABLE_ID --limit 10` | 查询 AI 表格记录 |
| `dws mail +triage` | 整理收件箱邮件 |
| `dws event list` | 列出可订阅的事件 |
| `dws api GET /v1.0/microApp/allApps` | 原始 OpenAPI 调用 |
| `dws schema aitable --compact` | 查看命令契约 |

## 实用示例

```bash
# 1. 登录并确认当前账号
dws auth login
dws auth status --format json

# 2. 搜索同事
dws contact user search --query "engineering"

# 3. 创建待办：先预览，再确认
dws todo task create --title "Quarterly report" --executors "<userId>" --dry-run
dws todo task create --title "Quarterly report" --executors "<userId>" --yes

# 4. 通过群机器人把 Markdown 周报发到群里
dws chat message send-by-bot --robot-code BOT_CODE --group GROUP_ID --title "Weekly Report" --text @report.md

# 5. 读取会议摘要
dws minutes list mine
dws minutes get summary --id <task_uuid>

# 6. 直接调用 OpenAPI 接口
dws api POST /v1.0/contact/users/search --data '{"queryWord":"engineering","offset":0,"size":10}'
```

## 常见报错与排查

| 现象 / 报错 | 原因与解决 |
|------|------|
| 未授权 / 无权限访问 | 请企业管理员在 open-dev.dingtalk.com 的 “CLI Access Management” 中开启 CLI 访问，然后重试 `dws auth login` |
| `dws: command not found` | 用 npm 或安装脚本重新安装；macOS 提示“无法验证开发者”时执行 `xattr -d com.apple.quarantine /path/to/dws` |
| Linux 安装器直接中止 | 预编译二进制需要 glibc 2.17+，不支持 Alpine / musl，请改用 Debian / Ubuntu 系镜像 |
| 命令参数被拒绝 | 以 `dws <path> --help` 为准；`dws schema "<path>" --compact` 可查看 Agent 视角的规范契约 |
| 输出太大不方便给 Agent 读 | 加 `--jq '<表达式>'` 或 `--fields a,b` 只保留需要的字段 |
| 交互确认卡住自动化流程 | 加 `--yes`（配合 `--dry-run` 先预览） |
| 选错了组织 | 用 `dws profile list` 查看、`dws profile switch <corpId:userId>` 切换，或单次调用加 `--profile <corpId>` |

## 相关工具

- [opencli](https://opencli.online/zh/docs/opencli/)：通用浏览器自动化 CLI
- [lark-cli](https://opencli.online/zh/docs/lark-cli/)：飞书官方命令行工具
- [wecom-cli](https://opencli.online/zh/docs/wecom-cli/)：企业微信官方 CLI
- [tmeet](https://opencli.online/zh/docs/tmeet/)：腾讯会议官方 CLI
- [gwscli](https://opencli.online/zh/docs/gwscli/)：Google Workspace 官方 CLI
