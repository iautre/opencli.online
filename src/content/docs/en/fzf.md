---
title: fzf
description: Interactive command-line fuzzy finder — filter any list, with Ctrl-R / Ctrl-T and path completion built in.
category: terminal
order: 7
repo: https://github.com/junegunn/fzf
---

## Official links

| Type | Link |
|------|------|
| **Repository** | [github.com/junegunn/fzf](https://github.com/junegunn/fzf) |
| **Documentation** | [junegunn.github.io/fzf](https://junegunn.github.io/fzf/) |

## Overview

`fzf` is a general-purpose interactive fuzzy filter: pipe any line-oriented output into it and narrow candidates as you type. Shell integration adds `Ctrl-R` history search, `Ctrl-T` file selection, `Alt-C` directory jumping, and `**` path completion. It pairs naturally with `bat`, `fd`, and `gh`.

## Install

| Platform | Command |
|------|------|
| macOS (Homebrew) | `brew install fzf` |
| Debian / Ubuntu | `sudo apt-get install -y fzf` |
| Fedora | `sudo dnf install -y fzf` |
| Arch Linux | `sudo pacman -S fzf` |
| Windows | `winget install junegunn.fzf` |
| Go users | `go install github.com/junegunn/fzf@latest` |

After installing with Homebrew or a package manager, enable shell integration by adding `eval "$(fzf --zsh)"` (or `--bash`) to your shell rc file.

## Quick verification

```bash
fzf --version
printf 'apple\nbanana\ncherry\n' | fzf --filter=ban   # banana (non-interactive)
seq 1 100 | fzf --height 40% --reverse --border
```

`--filter=PATTERN` is the non-interactive mode: it prints matches and exits, which is what scripts and AI agents should use instead of launching a TUI. For interactive file search, set `FZF_DEFAULT_COMMAND='fd --type f --hidden --exclude .git'` and `FZF_DEFAULT_OPTS='--height 40% --layout=reverse --border'`.

## Common commands / key bindings

| Command / key | Description |
|------|------|
| `fzf` | Interactively filter lines from stdin |
| `ls \| fzf` | Pick a file name from a list |
| `vim "$(fzf)"` | Open the selection in an editor |
| `fzf --preview 'bat --color=always {}'` | Preview files on the right |
| `fzf --preview 'bat --color=always --line-range :60 {}' --preview-window=right,60%` | Custom preview window |
| `fzf -m` | Multi-select (`Tab` to select, `Shift-Tab` to deselect) |
| `fzf --height 40% --reverse --border` | Inline layout at the bottom |
| `fzf --query 'init'` | Pre-fill the query |
| `fzf --exact` | Exact substring matching |
| `fzf --bind 'ctrl-y:execute-silent(echo -n {}+ \| pbcopy)+abort'` | Copy and exit with a custom binding |
| `Ctrl-T` | Insert selected file paths into the command line |
| `Ctrl-R` | Search shell history |
| `Alt-C` | Select a directory and `cd` into it |
| `vim **<Tab>` | Fuzzy path completion |
| `fzf --header 'Select branch'` | Show a header hint |

## Examples

```bash
# 1. Add to ~/.zshrc (bash: eval "$(fzf --bash)")
eval "$(fzf --zsh)"

# Use fd as the default source and bat as preview
export FZF_DEFAULT_COMMAND='fd --type f --hidden --exclude .git'
export FZF_DEFAULT_OPTS='--height 40% --layout=reverse --border --preview "bat --color=always --style=numbers --line-range :60 {}"'

# 2. Pick a Git branch interactively and switch to it
git switch "$(git branch --format='%(refname:short)' | fzf)"

# 3. Pick a process and kill it
kill -9 "$(ps -eo pid,args | fzf | awk '{print $1}')"

# 4. Fuzzy-jump into a directory
cd "$(fd -t d -d 3 | fzf)"

# 5. Preview and edit a file
"$EDITOR" "$(fd -t f | fzf --preview 'bat --color=always {}')"
```

## Troubleshooting

| Symptom / error | Cause and fix |
|-------------|------------|
| `Ctrl-R` / `Ctrl-T` do nothing | Shell integration not enabled: add `eval "$(fzf --zsh)"` (or `--bash`) and reopen the terminal |
| Preview shows `bat: command not found` | Install bat or change the preview command to `cat {}` |
| Garbled CJK characters | Ensure the locale is UTF-8 (e.g. `export LANG=en_US.UTF-8`) |
| Too many noisy candidates | Set `FZF_DEFAULT_COMMAND` (e.g. to `fd`), or add `--height` / `--preview` |
| Misaligned inside tmux | Update tmux and the terminal; set `set -g default-terminal "tmux-256color"` |

## Related tools

- [fd](https://opencli.online/docs/fd/): faster candidate source
- [bat](https://opencli.online/docs/bat/): preview file contents
- [zoxide](https://opencli.online/docs/zoxide/): `zi` interactive directory jumping
