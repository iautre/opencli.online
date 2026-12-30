---
title: jira-cli
description: Jira 终端命令行工具：交互式浏览 issue、epic、sprint 与看板，支持 --plain、--raw、--no-input 脚本化输出。
category: collab
order: 9
repo: https://github.com/ankitpokhrel/jira-cli
---

## 官方与参考链接

| 类型 | 链接 |
|------|------|
| **GitHub 仓库** | [ankitpokhrel/jira-cli](https://github.com/ankitpokhrel/jira-cli) |
| **安装说明（Wiki）** | [Installation](https://github.com/ankitpokhrel/jira-cli/wiki/Installation) |
| **FAQ / 讨论区** | [Discussions · FAQs](https://github.com/ankitpokhrel/jira-cli/discussions/categories/faqs) |
| **Atlassian API 令牌** | [id.atlassian.com](https://id.atlassian.com/manage-profile/security/api-tokens) |

## 概述

`jira-cli` 是社区维护的 Go 语言命令行工具（MIT 协议），面向 Atlassian Jira，同时支持 Jira Cloud 与本地部署（Server / Data Center）。功能覆盖 issue 搜索与浏览、创建、克隆、关联、状态流转、评论、工时（worklog）、epic、sprint、看板、版本（release）以及直接调用 Jira REST API。设计灵感来自 GitHub CLI，当前版本 v1.7.0。

列表默认以交互式终端界面展示（方向键或 `j/k/h/l` 导航，`v` 查看，`m` 流转状态，`?` 打开帮助）。面向脚本与 AI Agent 时，加 `--plain`、`--raw`（JSON）或 `--csv` 得到稳定输出，加 `--no-input` 跳过交互提示。仓库还提供 `skills/jira-cli/SKILL.md`，可直接给 Claude Code、Codex、OpenCode 等工具使用。

## 安装

| 步骤 | 命令 |
|------|------|
| macOS（Homebrew tap） | 先 `brew tap ankitpokhrel/jira-cli`，再 `brew install jira-cli` |
| 二进制下载 | [Releases](https://github.com/ankitpokhrel/jira-cli/releases)（Linux、macOS、Windows） |
| Docker | `docker run -it --rm ghcr.io/ankitpokhrel/jira-cli:latest` |
| Nix | `nix-shell -p jira-cli-go` |
| Shell 补全 | `jira completion --help` |

## 配置与认证

| 服务类型 | 认证方式 |
|------|------|
| Jira Cloud | 在 Atlassian 创建 API 令牌，导出为 `JIRA_API_TOKEN`，运行 `jira init` 并选择 **Cloud** |
| 本地部署（basic） | 把 Jira 登录密码导出为 `JIRA_API_TOKEN`，`jira init` 选择 **Local**，认证类型选 `basic` |
| 本地部署（PAT） | 把个人访问令牌导出为 `JIRA_API_TOKEN`，并设置 `JIRA_AUTH_TYPE=bearer`，认证类型选 `bearer` |
| 本地部署（mTLS） | `jira init` 选择 **Local** 与 `mtls`，再提供 CA 证书、客户端私钥与客户端证书 |

`jira init` 会生成配置文件；多项目或多实例可用 `-c ./other_config.yaml` 或 `JIRA_CONFIG_FILE` 切换。

## 常用命令速查

| 命令 | 说明 |
|------|------|
| `jira init` | 交互式初始化：选择部署类型、站点、项目与认证方式 |
| `jira me` | 输出当前用户（用于 `-a$(jira me)`） |
| `jira issue list` | 交互式列出 issue；脚本用 `--plain` / `--raw` / `--csv` |
| `jira issue list -a$(jira me) -yHigh -sopen` | 查看分配给我、高优先级且未关闭的 issue |
| `jira issue list --created -7d --history` | 最近 7 天创建的 issue，或最近看过的 issue |
| `jira issue list -q "summary ~ cli"` | 在当前项目上下文执行原始 JQL |
| `jira issue create -tBug -s"New Bug" --no-input` | 非交互创建 issue（加 `-PEPIC-42` 挂到 epic） |
| `jira issue view ISSUE-1 --comments 5` | 查看 issue 详情与最近 5 条评论 |
| `jira issue comment add ISSUE-1 "text"` | 添加 Markdown 评论（`--internal` 为内部备注） |
| `jira issue move ISSUE-1 "In Progress"` | 流转状态，可加 `--comment` 或 `-RFixed` |
| `jira issue assign ISSUE-1 $(jira me)` | 分配给自己；`x` 取消分配，`default` 使用默认负责人 |
| `jira issue link` / `jira issue unlink` | 关联或解除关联两个 issue |
| `jira epic list` / `jira sprint list --current` | 查看 epic 与当前活跃 sprint 的 issue |
| `jira project list` / `jira board list` | 列出可访问的项目或看板 |
| `jira open KEY-1` | 在浏览器打开该 issue |
| `jira api /rest/api/3/myself` | 带认证的原始 API 请求（写操作加 `--input -`） |

## 实用示例

```bash
# 1. Jira Cloud 认证：导出 API 令牌后运行初始化向导
export JIRA_API_TOKEN='<your-api-token>'
jira init

# 2. 查看当前分给我、高优先级且未关闭的 issue
jira issue list -a$(jira me) -sopen -yHigh

# 3. 输出给脚本或 Agent 使用
jira issue list --created -7d --plain --columns key,summary,status --no-headers
jira issue list --raw --no-input

# 4. 非交互创建 issue
jira issue create -tTask -s"Fix flaky login test" -yHigh -b"Reproduce: ..." --no-input

# 5. 流转状态并同时评论
jira issue move ISSUE-1 "In Progress" --comment "Started working on it"

# 6. 当前 sprint 与 epic
jira sprint list --current -a$(jira me)
jira epic list --table

# 7. 使用另一份配置指向其他项目
jira issue list -c ./other_jira_config.yaml
```

## 常见报错与排查

| 现象 / 报错 | 原因与解决 |
|------|------|
| `jira init` 后返回 `401 Unauthorized` | 凭据类型与服务端不匹配：Jira Cloud 需要 Atlassian API 令牌；本地部署 basic 认证填登录密码；个人访问令牌需设置 `JIRA_AUTH_TYPE=bearer` 并选择 `bearer` |
| `jira init` 检测不到项目或 issue 类型 | 站点地址或令牌有误，或账号无权浏览该项目；先用 `jira project list` 验证，再重新 `jira init` |
| 非英文界面的本地部署创建 issue 失败 | 旧版 Jira API 不返回未翻译的 issue 类型名；需在生成的配置里手动补全 `epic.name`、`epic.link` 与 `issue.types.*.handle` |
| 交互表格卡住脚本或 Agent | 加上 `--plain`（或 `--raw` / `--csv`）、按需加 `--no-headers`，并用 `--no-input`；自动化中避免进入 TUI |
| 有多个 Jira 站点或项目 | 维护多份配置文件，用 `-c ./config.yaml` 或 `JIRA_CONFIG_FILE` 切换 |
| 用户名命令替换报错 | 先运行 `jira me` 确认输出，再使用 `-a"$(jira me)"` 加引号引用 |
| Markdown 格式显示异常 | Atlassian 文档格式转换并非覆盖所有节点，尽量少用不常见的 Markdown 写法 |

## 相关工具

- [gh](https://opencli.online/zh/docs/gh/)：GitHub 官方 CLI，jira-cli 的设计灵感来源
- [opencli](https://opencli.online/zh/docs/opencli/)：面向 AI Agent 的浏览器自动化 CLI
- [m365](https://opencli.online/zh/docs/m365/)：微软 365（PnP）命令行工具
