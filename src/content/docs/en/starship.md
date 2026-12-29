---
title: starship
description: Minimal, fast, customizable cross-shell prompt — one TOML config for zsh, bash, fish, and PowerShell.
category: terminal
order: 10
repo: https://github.com/starship/starship
---

## Official links

| Type | Link |
|------|------|
| **Repository** | [github.com/starship/starship](https://github.com/starship/starship) |
| **Website** | [starship.rs](https://starship.rs/) |
| **Configuration reference** | [starship.rs/config](https://starship.rs/config/) |

## Overview

`starship` is a fast, clean prompt. It detects the language and toolchain in the current directory (Node, Python, Rust, Go, Git branch, etc.), only shows what is relevant, and uses a single `~/.config/starship.toml` across zsh, bash, fish, PowerShell, and Nushell.

## Install

| Platform | Command |
|------|------|
| macOS (Homebrew) | `brew install starship` |
| Linux (script) | `curl -sS https://starship.rs/install.sh \| sh` |
| Windows | `winget install --id Starship.Starship` |
| Rust users | `cargo install starship --locked` |

## Shell setup

```bash
# ~/.zshrc
eval "$(starship init zsh)"

# ~/.bashrc
eval "$(starship init bash)"

# ~/.config/fish/config.fish
starship init fish | source

# PowerShell (add to $PROFILE)
Invoke-Expression (&starship init powershell)
```

## Common commands

| Command | Description |
|------|------|
| `starship --version` | Show version |
| `starship preset --list` | List built-in presets |
| `starship preset nerd-font-symbols -o ~/.config/starship.toml` | Apply the Nerd Font icon preset |
| `starship preset plain-text-symbols -o ~/.config/starship.toml` | Apply a font-safe plain preset |
| `starship config` | Open the config in `$EDITOR` |
| `starship explain` | Explain how the current prompt is composed |
| `starship timings` | Show per-module timings to find slowness |
| `starship print-config` | Print the effective merged config |
| `starship bug-report` | Generate a diagnostic report |

## Sample `~/.config/starship.toml`

```toml
add_newline = false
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

Quick start with a preset instead of writing config by hand:

```bash
starship preset nerd-font-symbols -o ~/.config/starship.toml
# If your terminal does not have a Nerd Font installed:
starship preset plain-text-symbols -o ~/.config/starship.toml
```

## Troubleshooting

| Symptom / error | Cause and fix |
|-------------|------------|
| Prompt looks unchanged | `starship init` not effective: confirm the line is at the end of the rc file and the shell reads it; reopen the terminal |
| Icons render as boxes or gibberish | Terminal font lacks Nerd Font glyphs; install one or use the `plain-text-symbols` preset |
| Noticeable delay before each prompt | Run `starship timings`; lower `command_timeout` or disable slow modules |
| Config changes do nothing | Make sure you edited `~/.config/starship.toml`; verify with `starship print-config` |
| A module never appears | Run `starship explain` and check the trigger condition (e.g. `package.json` present) |

## Related tools

- `powerlevel10k`: zsh-specific fast prompt theme
- `oh-my-posh`: another cross-shell prompt engine
- [fzf](https://opencli.online/docs/fzf/): terminal interaction booster
- [zoxide](https://opencli.online/docs/zoxide/): pair a smart `cd` with your prompt
- [tmux](https://opencli.online/docs/tmux/): persistent sessions in one terminal