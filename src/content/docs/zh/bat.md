---
title: bat
description: 带语法高亮、行号与 Git 标记的 cat 替代品，可作分页器与 man 渲染器。
category: text
order: 5
repo: https://github.com/sharkdp/bat
---

## 官方与参考链接

| 类型 | 链接 |
|------|------|
| **开源仓库** | [github.com/sharkdp/bat](https://github.com/sharkdp/bat) |
| **主题预览与文档** | [github.com/sharkdp/bat#installation](https://github.com/sharkdp/bat#installation) |

## 概述

`bat` 是 `cat` 的增强版：自动按文件类型做语法高亮、显示行号与 Git 变更标记（新增 / 修改行），并自动接入分页器。它同样可以配置为 `man` 的分页器，或作为 `fzf` 的预览命令。

## 安装

| 平台 | 命令 |
|------|------|
| macOS（Homebrew） | `brew install bat` |
| Debian / Ubuntu | `sudo apt-get install -y bat`（旧版命令名为 `batcat`） |
| Fedora | `sudo dnf install -y bat` |
| Arch Linux | `sudo pacman -S bat` |
| Windows | `winget install sharkdp.bat` |
| Rust 用户 | `cargo install bat` |

## 常用命令速查

| 命令 | 说明 |
|------|------|
| `bat file.ts` | 语法高亮 + 行号 + 分页显示 |
| `bat -p file.ts` | 纯文本输出（plain，不带行号与装饰） |
| `bat -n file.ts` | 强制显示行号 |
| `bat -A file` | 显示不可打印字符（空格、制表符、换行符） |
| `bat -l json` | 指定语言高亮（用于无扩展名或 stdin） |
| `bat -r 10:20 file` | 只显示第 10–20 行 |
| `bat -r :30 file` | 只显示前 30 行 |
| `bat -H 5 file` | 高亮第 5 行 |
| `bat -f file` | 强制启用颜色与装饰（输出被重定向时） |
| `bat --style=numbers,changes file` | 自定义显示组件 |
| `bat --paging=never file` | 不使用分页器，直接输出 |
| `bat --list-themes` | 列出所有可用主题 |
| `bat --theme="Monokai Extended" file` | 指定主题 |
| `bat -` | 从标准输入读取 |
| `bat cache --build` | 重建语法与主题缓存（升级后或自定义主题后） |

`bat` 输出到管道时默认退化为纯文本（和 `cat` 一样），需要保留样式时加 `-f`。

## 实用示例

```bash
# 1. 用 bat 渲染 man 手册（写入 ~/.zshrc 或 ~/.bashrc）
export MANPAGER="sh -c 'col -bx | bat -l man -p'"

# 2. 与 fzf 搭配做文件预览
fzf --preview 'bat --color=always --style=numbers --line-range :80 {}'

# 3. 查看大 JSON 的中间一段
bat -l json -r 100:160 data.json

# 4. 让 cat 别名带高亮（但脚本里仍用 /bin/cat）
alias cat='bat --paging=never'

# 5. 写入配置文件 ~/.config/bat/config（每行一个参数）
# --theme="Monokai Extended"
# --style=numbers,changes
```

## 常见报错与排查

| 现象 / 报错 | 原因与解决 |
|-------------|------------|
| `bat: command not found` | Debian / Ubuntu 上二进制名可能是 `batcat`：`alias bat=batcat` 或建软链 |
| 管道或重定向后没有颜色 | 这是默认行为；加 `-f` 或 `--color=always` |
| `Unknown theme` 或主题不生效 | 用 `bat --list-themes` 查准确名称；改配置后重开终端 |
| 打开大文件卡顿 | 用 `-r` 限制显示范围，或 `--paging=never` 配合 `head` |
| 升级后新语法高亮不出现 | 执行 `bat cache --build` 重建缓存 |

## 相关工具

- [ripgrep](https://opencli.online/zh/docs/ripgrep/)：内容搜索
- [fzf](https://opencli.online/zh/docs/fzf/)：用 bat 做预览
- `delta`：Git diff 语法高亮分页器
