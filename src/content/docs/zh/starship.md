---
title: starship
description: 跨 shell 的极简可定制提示符：一个 TOML 配置同时服务 zsh、bash、fish 与 PowerShell。
category: terminal
order: 10
repo: https://github.com/starship/starship
---

## 官方与参考链接

| 类型 | 链接 |
|------|------|
| **开源仓库** | [github.com/starship/starship](https://github.com/starship/starship) |
| **官方文档** | [starship.rs](https://starship.rs/) |
| **配置参考** | [starship.rs/config](https://starship.rs/config/) |

## 概述

`starship` 是写起来快、看起来干净的 shell 提示符。它自动检测当前目录的编程语言与工具链（Node、Python、Rust、Go、Git 分支等），只在有意义的目录显示信息，且一份 `~/.config/starship.toml` 同时适配 zsh、bash、fish、PowerShell 和 Nushell。

## 安装

| 平台 | 命令 |
|------|------|
| macOS（Homebrew） | `brew install starship` |
| Linux（安装脚本） | `curl -sS https://starship.rs/install.sh \| sh` |
| Windows | `winget install --id Starship.Starship` |
| Rust 用户 | `cargo install starship --locked` |

## 启用 shell 集成

```bash
# ~/.zshrc
eval "$(starship init zsh)"

# ~/.bashrc
eval "$(starship init bash)"

# ~/.config/fish/config.fish
starship init fish | source

# PowerShell（写入 $PROFILE）
Invoke-Expression (&starship init powershell)
```

## 常用命令速查

| 命令 | 说明 |
|------|------|
| `starship --version` | 查看版本 |
| `starship preset --list` | 列出内置预设 |
| `starship preset nerd-font-symbols -o ~/.config/starship.toml` | 应用 Nerd Font 图标预设 |
| `starship preset plain-text-symbols -o ~/.config/starship.toml` | 应用纯文本安全预设（不依赖特殊字体） |
| `starship config` | 用 `$EDITOR` 打开配置文件 |
| `starship explain` | 解释当前提示符各部分来源 |
| `starship timings` | 列出各模块耗时，定位卡顿 |
| `starship print-config` | 打印合并后的完整生效配置 |
| `starship bug-report` | 生成排障报告 |

## 配置示例 `~/.config/starship.toml`

```toml
# 关闭每次提示符开头的空行
add_newline = false
# 单个模块超时（毫秒），防止大仓库卡顿
command_timeout = 500

format = """
$directory$git_branch$git_status$nodejs$python$rust$golang$cmd_duration
$character"""

[directory]
truncation_length = 4
truncate_to_repo = true
style = "bold cyan"

[git_branch]
symbol = " "
style = "bold purple"
format = "on [$symbol$branch]($style) "

[git_status]
format = "([$all_status$ahead_behind]($style) )"
style = "bold red"

[nodejs]
symbol = "node "
format = "[$symbol($version)]($style) "
style = "bold green"

[python]
symbol = "py "
format = "[$symbol($version)]($style) "
style = "bold yellow"

[cmd_duration]
min_time = 500
format = "took [$duration]($style) "
```

简化做法是先套官方预设再改：

```bash
starship preset nerd-font-symbols -o ~/.config/starship.toml
# 终端没有安装 Nerd Font 时改用：
starship preset plain-text-symbols -o ~/.config/starship.toml
```

## 常见报错与排查

| 现象 / 报错 | 原因与解决 |
|-------------|------------|
| 提示符完全没变化 | `starship init` 未生效：确认写在 rc 文件末尾、shell 确实加载了该文件，重开终端 |
| 图标显示为方块或乱码 | 终端字体不含 Nerd Font 字形；安装 Nerd Font，或换 `plain-text-symbols` 预设 |
| 回车后明显卡顿 | 运行 `starship timings` 找慢模块；调小 `command_timeout` 或禁用慢模块 |
| 改了配置不生效 | 检查是否改的是 `~/.config/starship.toml`；新开终端或用 `starship print-config` 核对 |
| 某模块不显示 | 用 `starship explain` 看检测条件，确认当前目录满足触发条件（如存在 `package.json`） |

## 相关工具

- `powerlevel10k`：zsh 专属的快速提示符主题
- `oh-my-posh`：另一款跨 shell 提示符引擎
- [fzf](https://opencli.online/zh/docs/fzf/)：终端交互增强
- [zoxide](https://opencli.online/zh/docs/zoxide/)：与提示符配合的智能 `cd`
- [tmux](https://opencli.online/zh/docs/tmux/)：单终端内保持会话