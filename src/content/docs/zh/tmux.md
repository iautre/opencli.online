---
title: tmux
description: 终端复用器：一个窗口管理多个会话、窗格与断线保活任务。
category: terminal
order: 8
repo: https://github.com/tmux/tmux
---

## 官方与参考链接

| 类型 | 链接 |
|------|------|
| **开源仓库** | [github.com/tmux/tmux](https://github.com/tmux/tmux) |
| **官方 Wiki** | [github.com/tmux/tmux/wiki](https://github.com/tmux/tmux/wiki) |

## 概述

`tmux` 让一个终端窗口容纳多个会话（session）、窗口（window）和窗格（pane），并在 SSH 断开或关闭终端后继续保持进程运行。它也是远程开发时同时跑服务、日志和命令行的常用方案。

## 安装

| 平台 | 命令 |
|------|------|
| macOS（Homebrew） | `brew install tmux` |
| Debian / Ubuntu | `sudo apt-get install -y tmux` |
| Fedora | `sudo dnf install -y tmux` |
| Arch Linux | `sudo pacman -S tmux` |
| Windows | 在 WSL 或 MSYS2 内安装（`sudo apt install tmux` / `pacman -S tmux`） |
| FreeBSD | `sudo pkg install tmux` |

## 命令行管理

| 命令 | 说明 |
|------|------|
| `tmux new -s work` | 新建名为 work 的会话 |
| `tmux ls` | 列出所有会话 |
| `tmux attach -t work` | 重新进入会话 |
| `tmux kill-session -t work` | 结束指定会话 |
| `tmux new -s work -d` | 后台新建会话（之后 attach） |
| `tmux rename-session -t old new` | 重命名会话 |
| `tmux source-file ~/.tmux.conf` | 重新加载配置 |
| `tmux kill-server` | 结束所有会话（会终止其中进程） |

## 常用快捷键（默认前缀 Ctrl-b）

| 快捷键 | 说明 |
|------|------|
| `Prefix + c` | 新建窗口 |
| `Prefix + n` / `p` | 下一个 / 上一个窗口 |
| `Prefix + ,` | 重命名当前窗口 |
| `Prefix + %` | 左右分屏 |
| `Prefix + "` | 上下分屏 |
| `Prefix + 方向键` | 切换窗格 |
| `Prefix + o` | 循环切换窗格 |
| `Prefix + z` | 当前窗格最大化 / 还原 |
| `Prefix + x` | 关闭当前窗格 |
| `Prefix + &` | 关闭当前窗口 |
| `Prefix + d` | 分离会话（后台保持运行） |
| `Prefix + s` | 列出并切换会话 |
| `Prefix + w` | 列出并切换窗口 |
| `Prefix + [` | 进入复制模式（`/` 搜索、`Space` 开始复制、`Enter` 复制） |
| `Prefix + ]` | 粘贴 |
| `Prefix + :` | 命令提示符 |
| `Prefix + ?` | 查看全部快捷键 |

## 常用配置 `~/.tmux.conf`

```tmux
# 前缀改为 Ctrl-a（可选）
set -g prefix C-a
unbind C-b
bind C-a send-prefix

# 开启鼠标（选择窗口、调整窗格）
set -g mouse on

# 窗口与窗格从 1 开始编号
set -g base-index 1
setw -g pane-base-index 1

# 降低 ESC 延迟，改善 vim 体验
set -sg escape-time 10

# 复制模式使用 vi 键位
setw -g mode-keys vi

# 更顺手的上下分屏
bind | split-window -h
bind - split-window -v

# 允许应用通过 OSC 52 写入系统剪贴板
set -s set-clipboard on
```

```bash
# 配置改完立即生效
tmux source-file ~/.tmux.conf
```

### 插件（TPM）

```tmux
# 在 ~/.tmux.conf 末尾加入
set -g @plugin 'tmux-plugins/tpm'
set -g @plugin 'tmux-plugins/tmux-sensible'
run '~/.tmux/plugins/tpm/tpm'
```

首次使用需克隆 TPM：`git clone https://github.com/tmux-plugins/tpm ~/.tmux/plugins/tpm`，重载配置后按 `Prefix + I` 安装插件。

## 常见报错与排查

| 现象 / 报错 | 原因与解决 |
|-------------|------------|
| `duplicate session: work` | 会话已存在；用 `tmux attach -t work` 进入，或换名字 / 先 `kill-session` |
| 改了配置不生效 | 执行 `tmux source-file ~/.tmux.conf`；涉及新插件或服务端设置时 `tmux kill-server` 重启（先保存工作） |
| vim 里按下 ESC 有延迟 | 配置 `set -sg escape-time 10` |
| 鼠标无法选择文字复制 | `set -g mouse on` 后可用 tmux 复制模式；终端内按住 Shift 可走原生选择 |
| 机器重启后会话全没了 | tmux 不持久化；用 `tmux-resurrect` / `tmux-continuum` 插件保存与恢复布局 |

## 相关工具

- `zellij`：自带布局与插件系统的现代终端复用器
- `tmuxp` / `tmuxinator`：用 YAML 声明式管理项目会话
- [fzf](https://opencli.online/zh/docs/fzf/)：在 tmux 弹窗中做选择
- [lazygit](https://opencli.online/zh/docs/lazygit/)：在 tmux 面板中运行 Git TUI
- [zoxide](https://opencli.online/zh/docs/zoxide/)：快速切换项目目录