---
title: zoxide
description: A smarter cd that remembers directories by frequency and recency — jump with a few characters.
category: terminal
order: 9
repo: https://github.com/ajeetdsouza/zoxide
---

## Official links

| Type | Link |
|------|------|
| **Repository** | [github.com/ajeetdsouza/zoxide](https://github.com/ajeetdsouza/zoxide) |
| **Installation** | [zoxide #installation](https://github.com/ajeetdsouza/zoxide#installation) |

## Overview

`zoxide` records directories you `cd` into and scores them by "frecency" (frequency + recency). Later, `z keyword` jumps straight to the best match, so you no longer need full paths. With `fzf` installed, `zi` gives an interactive picker.

## Install

| Platform | Command |
|------|------|
| macOS (Homebrew) | `brew install zoxide` |
| Debian / Ubuntu | `sudo apt-get install -y zoxide` |
| Fedora | `sudo dnf install -y zoxide` |
| Arch Linux | `sudo pacman -S zoxide` |
| Windows | `winget install ajeetdsouza.zoxide` |
| Universal script | `curl -sSfL https://raw.githubusercontent.com/ajeetdsouza/zoxide/main/install.sh \| sh` |
| Rust users | `cargo install zoxide --locked` |

## Shell setup

```bash
# ~/.zshrc
eval "$(zoxide init zsh)"

# ~/.bashrc
eval "$(zoxide init bash)"

# ~/.config/fish/config.fish
zoxide init fish | source

# PowerShell (add to $PROFILE)
Invoke-Expression (& { (zoxide init powershell | Out-String) })
```

## Common commands

| Command | Description |
|------|------|
| `z foo` | Jump to the best matching directory |
| `z foo bar` | Match multiple path segments |
| `z ~/projects` | Path fragments are supported |
| `z -l foo` | List matches with scores |
| `zi foo` | Interactive selection (requires fzf) |
| `zi` | Pick from history without keywords |
| `zoxide query foo` | Print the matched path without jumping |
| `zoxide query -l` | List all tracked directories |
| `zoxide add /path/to/dir` | Add a directory manually |
| `zoxide remove /path/to/dir` | Remove a directory from the database |
| `zoxide edit` | Edit the database in `$EDITOR` |
| `zoxide init zsh --cmd cd` | Let zoxide take over `cd` |

## Environment variables

| Variable | Purpose |
|------|------|
| `_ZO_ECHO=1` | Print the target directory when jumping |
| `_ZO_EXCLUDE_DIRS` | Colon-separated directories to ignore (default includes `$HOME`) |
| `_ZO_FZF_OPTS` | Extra flags for the fzf used by `zi` |
| `_ZO_DATA_DIR` | Alternative data directory |
| `_ZO_MAXAGE` | Age-out threshold for the database |

## Examples

```bash
# 1. Add to ~/.zshrc
eval "$(zoxide init zsh)"
export _ZO_ECHO=1
export _ZO_EXCLUDE_DIRS="$HOME:/tmp"

# 2. Day-to-day jumps: remember just part of the path
z work
z src
z opencli

# 3. Disambiguate with multiple segments
z repo opencli 2026

# 4. Interactive selection when unsure
zi

# 5. See why z picks a directory
zoxide query --list --score | head -10
```

## Troubleshooting

| Symptom / error | Cause and fix |
|-------------|------------|
| `z: command not found` | `zoxide init` not in shell rc, or terminal not restarted / rc not reloaded |
| Newly `cd`'d directory not remembered | Tracking relies on shell integration; `cd` inside scripts/subshells is not recorded — use `zoxide add` |
| `z` jumps to the wrong directory | Check candidates with `z -l keyword`; remove bad entries via `zoxide remove <path>` or use `zi` |
| `zi` shows no picker | `fzf` is not installed |
| Want `cd` itself to go fuzzy | Initialize with `--cmd cd` |

## Related tools

- [fzf](https://opencli.online/en/docs/fzf/): UI behind `zi`
- [fd](https://opencli.online/en/docs/fd/): find directories by name
- `z.sh` / `autojump`: similar tools
