---
title: eza
description: 现代化的 ls 替代品：图标、Git 状态、树形视图与更合理的默认排序。
category: text
order: 6
repo: https://github.com/eza-community/eza
---

## 官方与参考链接

| 类型 | 链接 |
|------|------|
| **开源仓库** | [github.com/eza-community/eza](https://github.com/eza-community/eza) |
| **官方文档** | [eza.rocks](https://eza.rocks/) |

## 概述

`eza` 是 `exa` 的社区维护继任者，用来替代系统自带的 `ls`。它在保持 BSD 风格选项的同时增加了图标、Git 状态列、合理的日期格式、更快的目录树与颜色主题，输出更适合日常阅读。

## 安装

| 平台 | 命令 |
|------|------|
| macOS（Homebrew） | `brew install eza` |
| Debian / Ubuntu | `sudo apt-get install -y eza`（源里没有时用 cargo 安装） |
| Fedora | `sudo dnf install -y eza` |
| Arch Linux | `sudo pacman -S eza` |
| Windows | `winget install eza-community.eza` |
| Rust 用户 | `cargo install eza` |

## 常用命令速查

| 命令 | 说明 |
|------|------|
| `eza` | 横向网格列出当前目录 |
| `eza -l` | 长格式（权限、大小、时间） |
| `eza -la` | 包含隐藏文件 |
| `eza -lah --git` | 人性化大小 + Git 状态 |
| `eza -l --group-directories-first` | 目录排在文件前 |
| `eza --icons` | 显示文件类型图标 |
| `eza -T` | 以树形递归显示 |
| `eza -T -L 2` | 限制树深度为 2 |
| `eza -T -I 'node_modules\|dist'` | 树形显示时忽略指定目录 |
| `eza -l --sort=size` | 按大小排序 |
| `eza -l --sort=modified` | 按修改时间排序 |
| `eza -l -r --sort=modified` | 最新修改的排最前 |
| `eza -l --time-style=long-iso` | 使用 `YYYY-MM-DD HH:MM` 时间格式 |
| `eza -l --total-size` | 统计目录实际总大小（较慢） |
| `eza -R` | 递归列出所有子目录 |
| `eza --git-ignore` | 遵守 `.gitignore` |
| `eza --color=always` | 强制彩色输出（用于管道） |

## 实用示例

```bash
# 1. 替换 ls 系列命令，写进 ~/.zshrc 或 ~/.bashrc
alias ls='eza --icons'
alias ll='eza -lah --git --group-directories-first'
alias tree='eza -T -I "node_modules|dist|.git"'

# 2. 查看当前目录占用最大的文件（按大小排序并倒序）
eza -l -r --sort=size

# 3. 快速浏览项目结构（两层）
eza -T -L 2 -I 'node_modules|dist|.git' --icons

# 4. 最近修改的文件在前，带 Git 状态
eza -lah --git -r --sort=modified | head -20
```

## 常见报错与排查

| 现象 / 报错 | 原因与解决 |
|-------------|------------|
| `eza: command not found` | 发行版源版本较旧或未收录；用 `cargo install eza` 或下载 Releases 二进制 |
| 图标显示为方块 | 终端字体不含 Nerd Font 字形；换用 Nerd Font 字体，或去掉 `--icons` |
| `--total-size` 很慢 | 会遍历子目录统计真实大小，对大目录属正常；只对指定目录使用 |
| 管道中颜色丢失 | 加 `--color=always` |
| `-T` 输出过于庞大 | 用 `-L` 限制深度，用 `-I` 排除依赖与构建目录 |

## 相关工具

- `lsd`：另一款 ls 替代品
- `tree`：经典目录树
- [bat](https://opencli.online/zh/docs/bat/)：查看文件内容
- [fd](https://opencli.online/zh/docs/fd/)：先按名称找文件再查看
- [zoxide](https://opencli.online/zh/docs/zoxide/)：快速跳转目录后列出内容