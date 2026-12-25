---
title: git
description: 分布式版本控制的基石：提交、分支、合并、变基、撤销与协作的常用命令速查。
category: git
order: 12
repo: https://github.com/git/git
---

## 官方与参考链接

| 类型 | 链接 |
|------|------|
| **官方网站** | [git-scm.com](https://git-scm.com/) |
| **官方文档** | [git-scm.com/docs](https://git-scm.com/docs) |
| **开源仓库** | [github.com/git/git](https://github.com/git/git) |
| **Pro Git 电子书** | [git-scm.com/book](https://git-scm.com/book/zh/v2) |

## 概述

`git` 是分布式版本控制系统，几乎所有软件开发流程都以它为中心。这份速查覆盖日常 90% 场景：初始化、提交、分支、合并与变基、撤销恢复、远程协作与排查。

## 安装

| 平台 | 命令 |
|------|------|
| macOS（Homebrew） | `brew install git` |
| Debian / Ubuntu | `sudo apt-get install -y git` |
| Fedora | `sudo dnf install -y git` |
| Arch Linux | `sudo pacman -S git` |
| Windows | `winget install --id Git.Git` |

## 初始化配置

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
git config --global init.defaultBranch main
git config --global core.editor "code --wait"
git config --global alias.lg "log --oneline --graph --decorate --all"

# 查看当前生效配置及来源
git config --list --show-origin
```

## 常用命令速查

| 命令 | 说明 |
|------|------|
| `git init` | 初始化仓库 |
| `git clone <url>` | 克隆远程仓库 |
| `git status -sb` | 简洁查看分支与改动状态 |
| `git add <file>` / `git add -p` | 暂存文件 / 逐块挑选暂存 |
| `git commit -m "msg"` | 提交暂存区改动 |
| `git commit --amend --no-edit` | 把新改动并入上一次提交且不改信息 |
| `git diff` / `git diff --staged` | 查看工作区 / 暂存区差异 |
| `git log --oneline --graph --decorate --all` | 简洁历史图 |
| `git show <sha>` | 查看某次提交的完整改动 |
| `git branch` / `git branch -a` | 列出本地 / 全部（含远程）分支 |
| `git switch main` | 切换分支 |
| `git switch -c feat/login` | 新建并切换到分支 |
| `git merge feat/login` | 合并分支；`git merge --abort` 取消合并 |
| `git rebase origin/main` | 把当前分支变基到最新主干 |
| `git rebase -i HEAD~3` | 交互式整理最近 3 次提交 |
| `git cherry-pick <sha>` | 把指定提交复制到当前分支 |
| `git stash push -m "wip"` | 暂存未提交的改动 |
| `git stash list` / `git stash pop` | 查看暂存列表 / 取出并删除 |
| `git fetch --prune` | 拉取远程更新并清理已删分支引用 |
| `git pull --rebase` | 以变基方式拉取 |
| `git push -u origin main` | 首次推送并建立上游跟踪 |
| `git push --force-with-lease` | 改写历史后安全强推（比 `--force` 安全） |
| `git restore <file>` | 丢弃工作区改动 |
| `git restore --staged <file>` | 取消暂存（保留工作区改动） |
| `git reset --soft HEAD~1` | 撤销上一次提交但保留改动在暂存区 |
| `git reset --hard origin/main` | 丢弃本地全部改动对齐远程（危险） |
| `git revert <sha>` | 生成一次反向提交来撤销历史提交 |
| `git clean -fd` | 删除未跟踪文件与目录（先 `-n` 预览） |
| `git rm --cached <file>` | 停止跟踪文件（配合 `.gitignore`） |
| `git reflog` | 查看 HEAD 移动记录，找回“丢失”的提交 |
| `git blame <file>` | 逐行查看最后修改者与提交 |
| `git bisect start` | 二分定位引入问题的提交 |

## 实用示例

```bash
# 1. 撤销最近一次提交，但把改动放回暂存区
git reset --soft HEAD~1

# 2. 只撤销误加进暂存区的文件
git restore --staged .env

# 3. 把特性分支整理到最新主干之上
git switch feature
git fetch origin
git rebase origin/main
# 若发生冲突：编辑文件 → git add <file> → git rebase --continue

# 4. 交互式整理最近 3 次提交（合并、改信息、重排）
git rebase -i HEAD~3

# 5. 临时切去修别的 bug，再回来继续
git stash push -m "wip: login form"
git switch main
# …修完提交…
git switch feature
git stash pop

# 6. 找回被 reset 掉的提交
git reflog
git reset --hard <reflog 中的 sha>

# 7. 确认无误后清理未跟踪文件（先预览）
git clean -nd
git clean -fd
```

## 常见报错与排查

| 现象 / 报错 | 原因与解决 |
|-------------|------------|
| `Author identity unknown` | 未配置身份：设置 `user.name` 与 `user.email` |
| `rejected ... non-fast-forward` | 远程有新提交：`git pull --rebase` 后再推送 |
| `You are in 'detached HEAD' state` | 当前不在分支上：`git switch -c new-branch` 保存改动，或 `git switch main` 离开 |
| `detected dubious ownership` | 仓库属主与当前用户不同；确认可信后 `git config --global --add safe.directory <路径>` |
| 冲突提示 `Unmerged paths` | 编辑冲突文件并 `git add`，然后 `git rebase --continue` 或 `git commit` |
| `refusing to merge unrelated histories` | 合并两个独立仓库时：`git pull --allow-unrelated-histories`（确认确有必要） |
| 误提交了密钥 | 立刻轮换该密钥；用 `git filter-repo` 清理历史、强推并通知协作方 |
| 历史改写后推送被拒 | 确认分支无他人依赖后用 `--force-with-lease`；受保护分支走 PR |

## 相关工具

- [gh](https://opencli.online/zh/docs/gh/)：GitHub 命令行与 PR 流程
- [lazygit](https://opencli.online/zh/docs/lazygit/)：终端里的 Git 图形界面
- `git-delta`：更易读的 diff 分页器
