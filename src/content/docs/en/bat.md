---
title: bat
description: A cat clone with syntax highlighting, line numbers, and Git markers — also a pager and man renderer.
category: text
order: 5
repo: https://github.com/sharkdp/bat
---

## Official links

| Type | Link |
|------|------|
| **Repository** | [github.com/sharkdp/bat](https://github.com/sharkdp/bat) |
| **Installation & docs** | [bat README](https://github.com/sharkdp/bat#installation) |

## Overview

`bat` is `cat` with superpowers: syntax highlighting by file type, line numbers, Git change markers, and automatic paging. It also works as a `man` pager and as the preview command for `fzf`.

## Install

| Platform | Command |
|------|------|
| macOS (Homebrew) | `brew install bat` |
| Debian / Ubuntu | `sudo apt-get install -y bat` (older releases use `batcat`) |
| Fedora | `sudo dnf install -y bat` |
| Arch Linux | `sudo pacman -S bat` |
| Windows | `winget install sharkdp.bat` |
| Rust users | `cargo install bat` |

## Common commands

| Command | Description |
|------|------|
| `bat file.ts` | Highlighted, numbered, paged output |
| `bat -p file.ts` | Plain output (no decorations) |
| `bat -n file.ts` | Force line numbers |
| `bat -A file` | Show non-printable characters |
| `bat -l json` | Force a language for highlighting |
| `bat -r 10:20 file` | Print only lines 10–20 |
| `bat -r :30 file` | Print the first 30 lines |
| `bat -H 5 file` | Highlight line 5 |
| `bat -f file` | Force styling even when piped |
| `bat --style=numbers,changes file` | Customize visible components |
| `bat --paging=never file` | Do not use the pager |
| `bat --list-themes` | List installed themes |
| `bat --theme="Monokai Extended" file` | Pick a theme |
| `bat -` | Read from standard input |
| `bat cache --build` | Rebuild syntax and theme cache |

When stdout is not a terminal, `bat` degrades to plain `cat`-like output; add `-f` to keep styling.

## Examples

```bash
# 1. Use bat as the man pager (add to ~/.zshrc or ~/.bashrc)
export MANPAGER="sh -c 'col -bx | bat -l man -p'"

# 2. Preview files inside fzf
fzf --preview 'bat --color=always --style=numbers --line-range :80 {}'

# 3. Read a slice of a large JSON file
bat -l json -r 100:160 data.json

# 4. Alias cat with highlighting (scripts still use /bin/cat)
alias cat='bat --paging=never'

# 5. Config file ~/.config/bat/config (one flag per line)
# --theme="Monokai Extended"
# --style=numbers,changes
```

## Troubleshooting

| Symptom / error | Cause and fix |
|-------------|------------|
| `bat: command not found` | On Debian / Ubuntu the binary may be `batcat`; alias or symlink it |
| No color when piping or redirecting | Default behavior; add `-f` or `--color=always` |
| `Unknown theme` or theme ignored | List exact names with `bat --list-themes`; reopen the terminal after editing config |
| Slow on huge files | Limit output with `-r` or use `--paging=never` with `head` |
| New syntax not highlighted after upgrade | Run `bat cache --build` |

## Related tools

- [ripgrep](https://opencli.online/en/docs/ripgrep/): content search
- [fzf](https://opencli.online/en/docs/fzf/): use bat for previews
- `delta`: syntax-highlighting pager for git diffs
