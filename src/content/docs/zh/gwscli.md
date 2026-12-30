---
title: gwscli
description: Google Workspace 官方 CLI：覆盖 Gmail、Calendar、Chat、Drive、Docs、Sheets、Slides、People 与 Tasks，OAuth 2.0 登录，JSON 输出，内置 Agent Skills。
category: collab
order: 8
repo: https://developers.google.com/workspace/guides/workspace-cli
---

## 官方与参考链接

| 类型 | 链接 |
|------|------|
| **官方指南** | [Google Workspace CLI](https://developers.google.com/workspace/guides/workspace-cli) |
| **安装脚本（macOS / Linux）** | [dl.google.com/workspace-cli/install.sh](https://dl.google.com/workspace-cli/install.sh) |
| **npm 包（启动器）** | [@googleworkspace/gwscli](https://www.npmjs.com/package/@googleworkspace/gwscli) |
| **Agent 自动配置指南** | [workspace-cli-agent-setup.md.txt](https://developers.google.com/workspace/guides/workspace-cli-agent-setup.md.txt) |

## 概述

`gwscli` 是 Google Workspace 官方命令行工具，目标是让人和 AI 编码 Agent（Claude Code、Codex、Antigravity 等）都能接入 Google Workspace。它用统一的 `gwscli <service> <action> [flags]` 语法覆盖 **Calendar、Chat、Docs、Drive、Gmail、People、Sheets、Slides 与 Tasks**。

主要特点：所有动作输出结构化 JSON；运行时动态发现命令，提供 `--help`、`--schema` 与 `gwscli commands`；二进制内置 Agent Skills（`gwscli skills install`），教 Agent 如何发现命令、处理认证与确认；发送消息、共享文件、移入回收站等敏感操作带 human-in-the-loop 确认。需要注意：命令与输出 schema 在运行时动态发现，**可能不向后兼容地变化**，不要在静态脚本里写死命令签名。

另外，`gws`（`googleworkspace/cli` 仓库）是社区维护的另一个项目，Google 建议从 `gws` 迁移到官方的 `gwscli`。

## 安装

| 步骤 | 命令 |
|------|------|
| 安装（macOS / Linux） | `curl -fsSL https://dl.google.com/workspace-cli/install.sh \| bash` |
| 安装（Windows PowerShell） | `iex ((New-Object Net.WebClient).DownloadString('https://dl.google.com/workspace-cli/install.ps1'))` |
| 通过 npm 安装（Node.js 22+） | `npm install -g @googleworkspace/gwscli` |
| 验证安装 | `gwscli version` |
| 注册 OAuth 客户端 JSON | `gwscli auth setup`（或 `--oauth_client_file=/path/to/client_secret.json`） |
| 登录（只读权限包） | `gwscli auth login --bundle=readonly` |
| 为指定服务登录 | `gwscli auth login chat gmail` |
| 查看已授权 scope | `gwscli auth status` |
| 刷新 / 登出 / 重置 | `gwscli auth refresh` / `gwscli auth logout` / `gwscli auth reset` |
| 列出 / 安装内置 Skills | `gwscli skills list` / `gwscli skills install --dir ~/.agents/skills` |
| 关闭遥测 | `gwscli logging off`（或 `export GWSCLI_TELEMETRY_ENABLED=0`） |

npm 包只是启动器：首次运行时会从 `dl.google.com` 下载对应平台的二进制到 `~/.gwscli/npm/`。使用前需要一个已启用 Workspace API 的 Google Cloud 项目，以及一个类型为 **Desktop app**、勾选了 **Use this client for an AI-powered agent** 的 OAuth 客户端。建议先用 `--bundle=readonly` 只读授权，需要时再按服务开放写权限。

## 常用命令速查

| 命令 | 说明 |
|------|------|
| `gwscli --help` | 列出支持的服务 |
| `gwscli <service> --help` | 列出某个服务的动作 |
| `gwscli <service> <action> --help` | 查看动作的参数及读写注解 |
| `gwscli <service> <action> --schema` | 输出动作的 JSON schema |
| `gwscli commands [service...]` | 以 JSON 列出服务、动作与读写注解 |
| `gwscli <service> <action> --show-scopes` | 查看动作需要的 OAuth scope |
| `gwscli auth login --print-scope-only <service> <action>` | 只打印所需 scope，不执行登录 |
| `gwscli drive search_files --query="..."` | 搜索 Drive 文件 |
| `gwscli drive read_file_content --fileId="FILE_ID"` | 读取文件内容 |
| `gwscli drive download_file_content --fileId="FILE_ID" --destinationPath="./report.pdf"` | 下载或导出 Drive 文件 |
| `gwscli drive create_file --filePath="./report.pdf" --title="Quarterly Report"` | 上传新文件 |
| `gwscli docs read_doc ...` / `gwscli sheets get_values ...` | 读取 Docs / Sheets |
| `gwscli gmail search_threads ...` / `gwscli calendar list_events ...` | 搜索 Gmail / 列出日程 |
| `gwscli tasks list_tasks` | 列出 Google Tasks |

**服务与动作**：Calendar（`list_events`、`search_events`、`suggest_time`、`create_event`、`update_event`、`delete_event`）、Chat（搜索/列出/发送消息、成员关系、表情回应——写操作需 Workspace 账号与 Chat app）、Docs（`read_doc`、`update_doc`）、Drive（搜索、读取、下载、上传、共享、评论、回收站）、Gmail（搜索会话、读取、草稿、发送、回复、转发、标签、过滤器、回收站）、People（`get_user_profile`、`search_contacts`、`search_directory_people`）、Sheets（`get_values`、`update_values`、`append_values`、`update_formulas` 等）、Slides（`read_presentation`、`read_slide_page`、`read_slide_page_thumbnail`、`update_presentation`）、Tasks（任务列表、任务、完成/移动/删除）。

## 实用示例

```bash
# 1. 安装、验证，并给 Agent 安装内置 Skills
curl -fsSL https://dl.google.com/workspace-cli/install.sh | bash
gwscli version
gwscli skills list
gwscli skills install --dir ~/.agents/skills

# 2. 注册 OAuth 桌面客户端，以只读权限登录
gwscli auth setup
gwscli auth login --bundle=readonly
gwscli auth status

# 3. 搜索 Drive 并用 jq 提取字段
gwscli drive search_files \
    --query="title contains 'Quarterly'" \
    | jq '.files[] | {id: .id, title: .title}'

# 4. 读取并下载 Drive 文件
gwscli drive read_file_content --fileId="FILE_ID" | jq -r '.fileContent'
gwscli drive download_file_content --fileId="FILE_ID" \
    --destinationPath="./report.pdf" --exportMimeType="application/pdf"

# 5. 上传本地文件
gwscli drive create_file --filePath="./report.pdf" --title="Quarterly Report"

# 6. 需要时只给指定服务或命令开放写权限
gwscli auth login chat gmail
gwscli auth login "chat search_messages" "gmail create_draft"

# 7. 调用前查看动作需要哪些 scope
gwscli drive search_files --schema
gwscli commands gmail drive
```

## 常见报错与排查

| 现象 / 报错 | 原因与解决 |
|------|------|
| `You do not have the required "resourcemanager.projects.create" permission` | 组织不允许新建项目；改用现有项目，或请管理员授予 `roles/resourcemanager.projectCreator` |
| `insufficient authentication scopes` | 用 `gwscli <service> <action> --show-scopes` 查看所需 scope，再在本机终端执行 `gwscli auth login <service> <action>` |
| SSH / 容器 / Cloud Shell 中 `auth login` 卡住 | 登录需要能访问 `localhost` 的浏览器；转发打印出的 `127.0.0.1:<port>` 端口，或通过 `GWSCLI_OAUTH_TOKEN` 传入外部 token |
| 服务未启用或权限被拒 | 在 OAuth 客户端所属项目中同时启用产品 API 与对应的 `*mcp.googleapis.com` 服务；External 受众需把账号加入 Test users |
| Chat 写命令失败 | `chat send_message`、`mark_as_read`、`mark_as_unread` 与通知设置需要 Google Workspace 账号并配置 Chat app，不支持个人 Google 账号 |
| 命令停住等待输入 | 敏感操作触发 human-in-the-loop 确认，按 stderr 提示在 stdin 输入 `ALLOW_ONCE`、`ALLOW_TOOL_ALWAYS` 或 `DENY_ONCE`（始终允许选项只在交互终端出现） |
| 切换账号后仍用旧账号 | 先 `gwscli auth logout` 再登录；否则 scope 合并、旧 refresh token 残留，后续刷新可能静默切回旧账号 |
| token 出现在命令历史 | 优先用 `GWSCLI_OAUTH_TOKEN="$ACCESS_TOKEN" gwscli ...`，避免 `--oauth_token` 通过 `ps` 或历史记录泄露 |
| 升级后 Agent Skill 过旧 | 执行 `gwscli skills install --dir ~/.agents/skills --overwrite`（只替换 `gwscli` 子目录），再让 Agent 重新加载 |
| 关心遥测 | `gwscli logging off` 或 `GWSCLI_TELEMETRY_ENABLED=0`；遥测只采集命令元数据与诊断信息，不含参数值、token 与文件内容 |

## 相关工具

- [lark-cli](https://opencli.online/zh/docs/lark-cli/)：飞书官方命令行工具
- [dws](https://opencli.online/zh/docs/dws/)：钉钉官方 Workspace CLI
- [wecom-cli](https://opencli.online/zh/docs/wecom-cli/)：企业微信官方命令行工具
- [tmeet](https://opencli.online/zh/docs/tmeet/)：腾讯会议官方 CLI
- [m365](https://opencli.online/zh/docs/m365/)：微软 365（PnP）命令行工具
