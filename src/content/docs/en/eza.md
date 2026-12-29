---
title: eza
description: A modern ls replacement with icons, Git status, tree view, and saner defaults.
category: text
order: 6
repo: https://github.com/eza-community/eza
---

## Official links

| Type | Link |
|------|------|
| **Repository** | [github.com/eza-community/eza](https://github.com/eza-community/eza) |
| **Documentation** | [eza.rocks](https://eza.rocks/) |

## Overview

`eza` is the community-maintained successor to `exa` and a drop-in replacement for `ls`. It keeps familiar BSD-style flags while adding icons, a Git status column, better date formatting, faster tree output, and themes.

## Install

| Platform | Command |
|------|------|
| macOS (Homebrew) | `brew install eza` |
| Debian / Ubuntu | `sudo apt-get install -y eza` (use cargo if unavailable) |
| Fedora | `sudo dnf install -y eza` |
| Arch Linux | `sudo pacman -S eza` |
| Windows | `winget install eza-community.eza` |
| Rust users | `cargo install eza` |

## Common commands

| Command | Description |
|------|------|
| `eza` | Grid listing of the current directory |
| `eza -l` | Long format (permissions, size, date) |
| `eza -la` | Include hidden files |
| `eza -lah --git` | Human-readable sizes plus Git status |
| `eza -l --group-directories-first` | Directories before files |
| `eza --icons` | Show file-type icons |
| `eza -T` | Recursive tree view |
| `eza -T -L 2` | Limit tree depth to 2 |
| `eza -T -I 'node_modules\|dist'` | Ignore paths in the tree |
| `eza -l --sort=size` | Sort by size |
| `eza -l --sort=modified` | Sort by modification time |
| `eza -l -r --sort=modified` | Newest files first |
| `eza -l --time-style=long-iso` | `YYYY-MM-DD HH:MM` timestamps |
| `eza -l --total-size` | Show real directory sizes (slower) |
| `eza -R` | Recurse into subdirectories |
| `eza --git-ignore` | Respect `.gitignore` |
| `eza --color=always` | Force colors when piping |

## Examples

```bash
# 1. Replace ls aliases (add to ~/.zshrc or ~/.bashrc)
alias ls='eza --icons'
alias ll='eza -lah --git --group-directories-first'
alias tree='eza -T -I "node_modules|dist|.git"'

# 2. Largest entries first
eza -l -r --sort=size

# 3. Two-level project overview
eza -T -L 2 -I 'node_modules|dist|.git' --icons

# 4. Recently modified files with Git status
eza -lah --git -r --sort=modified | head -20
```

## Troubleshooting

| Symptom / error | Cause and fix |
|-------------|------------|
| `eza: command not found` | Distro package may be missing or outdated; install with `cargo install eza` or a release binary |
| Icons render as boxes | The terminal font lacks Nerd Font glyphs; install a Nerd Font or drop `--icons` |
| `--total-size` is slow | It walks subdirectories to sum sizes; use it on targeted directories |
| Colors lost in pipes | Add `--color=always` |
| Tree output is overwhelming | Limit with `-L` and exclude dependency/build folders with `-I` |

## Related tools

- `lsd`: another modern ls replacement
- `tree`: classic directory tree
- [bat](https://opencli.online/docs/bat/): view file contents
- [fd](https://opencli.online/docs/fd/): find files to pass to eza
- [zoxide](https://opencli.online/docs/zoxide/): jump to a directory before listing it