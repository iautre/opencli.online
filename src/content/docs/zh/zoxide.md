---
title: zoxide
description: 更聪明的 cd：按访问频率和最近时间记住目录，输入几个字符就能跳转。
category: terminal
order: 9
repo: https://github.com/ajeetdsouza/zoxide
---

## 官方与参考链接

| 类型 | 链接 |
|------|------|
| **开源仓库** | [github.com/ajeetdsouza/zoxide](https://github.com/ajeetdsouza/zoxide) |
| **官方文档** | [github.com/ajeetdsouza/zoxide#installation](https://github.com/ajeetdsouza/zoxide#installation) |

## 概述

`zoxide` 会记录你在 shell 里 `cd` 过的目录，并按访问频率与最近使用时间计算 “frecency” 分数。之后输入 `z 关键词` 就能直接跳到匹配度最高的目录，不必记完整路径；配合 `fzf` 还能用 `zi` 交互选择。

## 安装

| 平台 | 命令 |
|------|------|
| macOS（Homebrew） | `brew install zoxide` |
| Debian / Ubuntu | `sudo apt-get install -y zoxide` |
| Fedora | `sudo dnf install -y zoxide` |
| Arch Linux | `sudo pacman -S zoxide` |
| Windows | `winget install ajeetdsouza.zoxide` |
| 通用安装脚本 | `curl -sSfL https://raw.githubusercontent.com/ajeetdsouza/zoxide/main/install.sh \| sh` |
| Rust 用户 | `cargo install zoxide --locked` |

## 启用 shell 集成

```bash
# ~/.zshrc
eval "$(zoxide init zsh)"

# ~/.bashrc
eval "$(zoxide init bash)"

# ~/.config/fish/config.fish
zoxide init fish | source

# PowerShell（写入 $PROFILE）
Invoke-Expression (& { (zoxide init powershell | Out-String) })
```

## 常用命令速查

| 命令 | 说明 |
|------|------|
| `z foo` | 跳到匹配度最高的目录 |
| `z foo bar` | 多关键词匹配目录路径各段 |
| `z ~/projects` | 支持路径片段 |
| `z -l foo` | 列出匹配的目录及其分数 |
| `zi foo` | 交互式选择（弹窗依赖 fzf） |
| `zi` | 不带关键词，从历史目录中选择 |
| `zoxide query foo` | 只打印匹配路径（不跳转） |
| `zoxide query -l` | 列出全部已记录目录 |
| `zoxide add /path/to/dir` | 手动把目录加入记录 |
| `zoxide remove /path/to/dir` | 从记录中移除目录 |
| `zoxide edit` | 在编辑器里整理记录 |
| `zoxide init zsh --cmd cd` | 让 zoxide 直接接管 `cd` 命令 |

## 环境变量

| 变量 | 作用 |
|------|------|
| `_ZO_ECHO=1` | 跳转时把目标路径打印出来 |
| `_ZO_EXCLUDE_DIRS` | 排除不记录的目录（冒号分隔，默认含 `$HOME`） |
| `_ZO_FZF_OPTS` | 传给 `zi` 内部 fzf 的额外参数 |
| `_ZO_DATA_DIR` | 修改数据文件存放位置 |
| `_ZO_MAXAGE` | 调整记录条数的老化阈值 |

## 实用示例

```bash
# 1. 配置写到 ~/.zshrc
eval "$(zoxide init zsh)"
export _ZO_ECHO=1
export _ZO_EXCLUDE_DIRS="$HOME:/tmp:$(printf '%s' "${_ZO_EXCLUDE_DIRS:-}")"

# 2. 日常跳转：只要记得目录名的一部分
z work
z src
z opencli

# 3. 多段匹配，减少歧义
z repo opencli 2026

# 4. 不确定跳哪时交互选择
zi

# 5. 查看为什么 z 跳到了某个目录
zoxide query --list --score | head -10
```

## 常见报错与排查

| 现象 / 报错 | 原因与解决 |
|-------------|------------|
| `z: command not found` | 未把 `zoxide init` 写进 shell 配置，或没重开终端 / 重载 rc |
| 刚 `cd` 的目录没被记住 | 目录记录依赖 shell 集成；脚本内或子 shell 的 `cd` 不会触发，可用 `zoxide add` 手动补 |
| `z` 跳到了不想要的目录 | 用 `z -l 关键词` 查看候选；`zoxide remove <路径>` 清理，或 `zi` 手工选 |
| `zi` 打不开选择界面 | 未安装 `fzf`，先安装即可 |
| 想让 zoxide 接管 `cd` | 初始化时加 `--cmd cd`，之后 `cd 关键词` 也会走 zoxide |

## 相关工具

- [fzf](https://opencli.online/zh/docs/fzf/)：`zi` 的交互界面
- [fd](https://opencli.online/zh/docs/fd/)：按名称查找目录
- `z.sh` / `autojump`：同类工具
