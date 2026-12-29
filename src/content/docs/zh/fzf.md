---
title: fzf
description: 命令行模糊查找器：交互筛选任意列表，并集成 Ctrl-R / Ctrl-T 与路径补全。
category: terminal
order: 7
repo: https://github.com/junegunn/fzf
---

## 官方与参考链接

| 类型 | 链接 |
|------|------|
| **开源仓库** | [github.com/junegunn/fzf](https://github.com/junegunn/fzf) |
| **官方文档（README）** | [junegunn.github.io/fzf](https://junegunn.github.io/fzf/) |

## 概述

`fzf` 是通用交互式模糊筛选器：任何按行输出的文本都能喂给它，实时输入关键词即可缩小候选。它同时提供 shell 集成（`Ctrl-R` 搜索历史、`Ctrl-T` 选文件、`Alt-C` 切目录、`**` 补全），也能配合 `bat`、`fd`、`gh` 等命令搭出高效工作流。

## 安装

| 平台 | 命令 |
|------|------|
| macOS（Homebrew） | `brew install fzf` |
| Debian / Ubuntu | `sudo apt-get install -y fzf` |
| Fedora | `sudo dnf install -y fzf` |
| Arch Linux | `sudo pacman -S fzf` |
| Windows | `winget install junegunn.fzf` |
| Go 用户 | `go install github.com/junegunn/fzf@latest` |

macOS 用 Homebrew 安装后，把 `eval "$(fzf --zsh)"`（bash 用 `eval "$(fzf --bash)"`）写入 shell 配置即可启用按键绑定与补全。

## 快速验证

```bash
fzf --version
printf 'apple\nbanana\ncherry\n' | fzf --filter=ban   # banana（非交互模式）
seq 1 100 | fzf --height 40% --reverse --border
```

`--filter=PATTERN` 是非交互模式：直接输出匹配结果并退出，脚本与 AI Agent 应使用它，而不是启动 TUI。做交互式文件搜索时，可设置 `FZF_DEFAULT_COMMAND='fd --type f --hidden --exclude .git'` 与 `FZF_DEFAULT_OPTS='--height 40% --layout=reverse --border'`。

## 常用命令速查

| 命令 / 快捷键 | 说明 |
|------|------|
| `fzf` | 交互筛选标准输入的每一行 |
| `ls \| fzf` | 从列表中选择文件名 |
| `vim "$(fzf)"` | 把选择结果交给编辑器 |
| `fzf --preview 'bat --color=always {}'` | 右侧显示文件预览 |
| `fzf --preview 'bat --color=always --line-range :60 {}' --preview-window=right,60%` | 自定义预览窗口 |
| `fzf -m` | 多选（`Tab` 选中，`Shift-Tab` 取消） |
| `fzf --height 40% --reverse --border` | 底部内嵌布局 |
| `fzf --query 'init'` | 预先填入查询词 |
| `fzf --exact` | 精确子串匹配 |
| `fzf --bind 'ctrl-y:execute-silent(echo -n {}+ \| pbcopy)+abort'` | 回车外快捷键复制并退出 |
| `Ctrl-T` | shell 集成下：选择文件路径插入命令行 |
| `Ctrl-R` | shell 集成下：搜索命令历史 |
| `Alt-C` | shell 集成下：选择目录并 cd |
| `vim **<Tab>` | 用模糊匹配补全路径 |
| `fzf --header '选择分支'` | 显示表头提示 |

## 实用示例

```bash
# 1. 写入 ~/.zshrc（bash 用 eval "$(fzf --bash)"）
eval "$(fzf --zsh)"

# 让 fzf 默认用 fd 找文件，并带 bat 预览
export FZF_DEFAULT_COMMAND='fd --type f --hidden --exclude .git'
export FZF_DEFAULT_OPTS='--height 40% --layout=reverse --border --preview "bat --color=always --style=numbers --line-range :60 {}"'

# 2. 交互选择 Git 分支并切换
git switch "$(git branch --format='%(refname:short)' | fzf)"

# 3. 交互选择进程并结束
kill -9 "$(ps -eo pid,args | fzf | awk '{print $1}')"

# 4. 给目录跳转加一层模糊选择
cd "$(fd -t d -d 3 | fzf)"

# 5. 预览并编辑文件
"$EDITOR" "$(fd -t f | fzf --preview 'bat --color=always {}')"
```

## 常见报错与排查

| 现象 / 报错 | 原因与解决 |
|-------------|------------|
| `Ctrl-R` / `Ctrl-T` 没反应 | 未启用 shell 集成：rc 文件中加 `eval "$(fzf --zsh)"`（或 `--bash`）后重开终端 |
| 预览窗口显示 `bat: command not found` | 预览命令依赖 bat，先安装或改为 `cat {}` |
| 中文或文件名显示异常 | 确认终端与 locale 为 UTF-8（如 `export LANG=en_US.UTF-8`） |
| 候选结果太杂 | 设置 `FZF_DEFAULT_COMMAND`（如 `fd`），或用 `--height` / `--preview` 提升可读性 |
| 在 tmux 里错位或乱码 | 升级 tmux 与终端；必要时在 tmux 配置中开启 `set -g default-terminal "tmux-256color"` |

## 相关工具

- [fd](https://opencli.online/zh/docs/fd/)：更快的候选来源
- [bat](https://opencli.online/zh/docs/bat/)：预览文件内容
- [zoxide](https://opencli.online/zh/docs/zoxide/)：配合 fzf 的 `zi` 交互跳转
