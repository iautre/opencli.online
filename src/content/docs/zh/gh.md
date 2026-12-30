---
title: gh
description: GitHub 官方命令行工具：在终端完成仓库、PR、Issue、Release 与 Actions 操作。
category: git
order: 11
repo: https://github.com/cli/cli
---

## 官方与参考链接

| 类型 | 链接 |
|------|------|
| **开源仓库** | [github.com/cli/cli](https://github.com/cli/cli) |
| **官方手册** | [cli.github.com/manual](https://cli.github.com/manual/) |

## 概述

`gh` 是 GitHub 官方 CLI。它补齐了 `git` 不覆盖的 GitHub 平台操作：创建与评审 PR、处理 Issue、查看 Actions 运行日志、发布 Release、直接调用 REST / GraphQL API，并自动携带登录凭证。

## 安装

| 平台 | 命令 |
|------|------|
| macOS（Homebrew） | `brew install gh` |
| Debian / Ubuntu | `sudo apt install -y gh`（新版建议按 cli.github.com 配置官方 APT 源） |
| Fedora | `sudo dnf install -y gh` |
| Arch Linux | `sudo pacman -S github-cli` |
| Windows | `winget install --id GitHub.cli` |

## 快速验证

```bash
gh --version
gh auth status                       # 检查 GitHub CLI 自身认证状态（浏览器或 GH_TOKEN）
gh api /user --jq '.login'           # 确认令牌可用

GH_PAGER=cat gh pr list --limit 5    # 脚本中避免进入分页器
```

在 CI 中应设置 `GH_TOKEN`（或 `GITHUB_TOKEN`），不要走交互式认证流程。用 `-R owner/repo` 指定当前目录之外的仓库；需要程序化处理时组合 `--json` 与 `--jq`。

## 常用命令速查

| 命令 | 说明 |
|------|------|
| `gh auth login` | 交互式登录（GitHub.com / Enterprise） |
| `gh auth status` | 查看登录状态与当前账号 |
| `gh auth setup-git` | 配置 git 用 gh 的凭证做 HTTPS 推送 |
| `gh repo clone owner/repo` | 克隆仓库 |
| `gh repo view --web` | 在浏览器打开当前仓库 |
| `gh repo create my-app --private --clone` | 新建私有仓库并克隆到本地 |
| `gh pr create --fill --base main` | 用提交信息自动填充并创建 PR |
| `gh pr list --state open` | 列出开放中的 PR |
| `gh pr view 123 --comments` | 查看 PR 详情与评论 |
| `gh pr checkout 123` | 检出 PR 分支 |
| `gh pr checks 123` | 查看 PR 的 CI 检查状态 |
| `gh pr diff 123` | 查看 PR 改动 |
| `gh pr review 123 --approve` | 批准 PR（另有 `--comment` / `--request-changes`） |
| `gh pr merge 123 --squash --delete-branch` | 压缩合并并删除分支 |
| `gh issue list --label bug` | 按标签筛选 Issue |
| `gh issue create --title "..." --body "..."` | 新建 Issue |
| `gh issue view 42 --web` | 浏览器打开 Issue |
| `gh run list --limit 15` | 列出最近的 Actions 运行 |
| `gh run view <id> --log-failed` | 只看失败步骤的日志 |
| `gh run watch <id>` | 实时跟随运行进度 |
| `gh run rerun <id> --failed` | 只重跑失败的 job |
| `gh workflow run deploy.yml -f env=prod` | 手动触发 workflow 并传参 |
| `gh release create v1.0.0 ./dist/*.zip --generate-notes` | 创建 Release 并上传附件 |
| `gh release list` | 列出 Release |
| `gh api repos/{owner}/{repo}/issues --jq '.[].title'` | 调用 API 并用 jq 过滤 |
| `gh status` | 汇总与当前账号相关的 PR、Issue、通知 |
| `gh search repos 'topic:cli language:go' --limit 10` | 搜索仓库 |

## 实用示例

```bash
# 1. 登录并配置 git 凭证
gh auth login
gh auth setup-git

# 2. 典型 PR 流程
git switch -c fix/typo
# …修改文件…
git add . && git commit -m "fix: typo in docs"
git push -u origin HEAD
gh pr create --fill --base main

# 3. 列出我开放的 PR（自定义输出格式）
gh pr list --author @me --json number,title,headRefName \
  --jq '.[] | "\(.number) \(.title) [\(.headRefName)]"'

# 4. 看失败的 CI 日志
gh run list --branch main --limit 5
gh run view <run-id> --log-failed

# 5. 手动触发部署并等待完成
gh workflow run deploy.yml -f env=prod
gh run watch

# 6. 在 CI 中免交互使用（令牌来自环境变量）
GH_TOKEN="$GITHUB_TOKEN" gh pr view 123 --json state,title
```

## 常见报错与排查

| 现象 / 报错 | 原因与解决 |
|-------------|------------|
| `To get started with GitHub CLI, please run: gh auth login` | 未登录；执行 `gh auth login`，或在 CI 设置 `GH_TOKEN` |
| `Could not resolve to a Repository` | 当前目录不是 GitHub 仓库或 remote 不对；加 `-R owner/repo` 或在仓库内执行 |
| `git push` 仍要求输入密码 | 运行 `gh auth setup-git` 让 git 使用 gh 凭证 |
| HTTP 403 / 需要 SSO 授权 | `gh auth refresh -s repo,workflow`，组织仓库还需完成 SSO 登录 |
| `API rate limit exceeded` | `gh api rate_limit` 查看配额；登录后可提高上限，避免无节制脚本调用 |
| `workflow` 权限 push 被拒 | `gh auth refresh -s workflow` 补授权限 |

## 相关工具

- [git](https://opencli.online/zh/docs/git/)：本地版本控制
- [lazygit](https://opencli.online/zh/docs/lazygit/)：终端 Git 图形界面
- [jq](https://opencli.online/zh/docs/jq/)：配合 `gh ... --json` 做复杂输出处理
- [jira-cli](https://opencli.online/zh/docs/jira-cli/)：受 gh 启发的 Jira 终端命令行工具
