---
title: tmux
description: Terminal multiplexer — multiple sessions, windows, and panes in one terminal, staying alive after disconnect.
category: terminal
order: 8
repo: https://github.com/tmux/tmux
---

## Official links

| Type | Link |
|------|------|
| **Repository** | [github.com/tmux/tmux](https://github.com/tmux/tmux) |
| **Wiki** | [github.com/tmux/tmux/wiki](https://github.com/tmux/tmux/wiki) |

## Overview

`tmux` lets one terminal window hold multiple sessions, windows, and panes — and keeps processes running after SSH disconnects or terminal closes. It is the go-to tool for running servers, logs, and shells side by side on remote machines.

## Install

| Platform | Command |
|------|------|
| macOS (Homebrew) | `brew install tmux` |
| Debian / Ubuntu | `sudo apt-get install -y tmux` |
| Fedora | `sudo dnf install -y tmux` |
| Arch Linux | `sudo pacman -S tmux` |
| Windows | Inside WSL or MSYS2 (`sudo apt install tmux` / `pacman -S tmux`) |
| FreeBSD | `sudo pkg install tmux` |

## Session management

| Command | Description |
|------|------|
| `tmux new -s work` | Create a named session |
| `tmux ls` | List sessions |
| `tmux attach -t work` | Attach to a session |
| `tmux kill-session -t work` | Kill a session |
| `tmux new -s work -d` | Create a session in the background |
| `tmux rename-session -t old new` | Rename a session |
| `tmux source-file ~/.tmux.conf` | Reload configuration |
| `tmux kill-server` | Kill all sessions (terminates their processes) |

## Key bindings (default prefix: Ctrl-b)

| Key | Action |
|------|------|
| `Prefix + c` | Create a new window |
| `Prefix + n` / `p` | Next / previous window |
| `Prefix + ,` | Rename the current window |
| `Prefix + %` | Split pane left/right |
| `Prefix + "` | Split pane top/bottom |
| `Prefix + arrow keys` | Move between panes |
| `Prefix + o` | Cycle panes |
| `Prefix + z` | Zoom / unzoom the current pane |
| `Prefix + x` | Close the current pane |
| `Prefix + &` | Close the current window |
| `Prefix + d` | Detach (keeps running in background) |
| `Prefix + s` | List and switch sessions |
| `Prefix + w` | List and switch windows |
| `Prefix + [` | Copy mode (`/` search, `Space` select, `Enter` copy) |
| `Prefix + ]` | Paste |
| `Prefix + :` | Command prompt |
| `Prefix + ?` | List all key bindings |

## Sample `~/.tmux.conf`

```tmux
# Optional: make Ctrl-a the prefix
set -g prefix C-a
unbind C-b
bind C-a send-prefix

set -g mouse on
set -g base-index 1
setw -g pane-base-index 1
set -sg escape-time 10
setw -g mode-keys vi

bind | split-window -h
bind - split-window -v

set -s set-clipboard on
```

Plugins via TPM:

```tmux
set -g @plugin 'tmux-plugins/tpm'
set -g @plugin 'tmux-plugins/tmux-sensible'
run '~/.tmux/plugins/tpm/tpm'
```

Clone TPM (`git clone https://github.com/tmux-plugins/tpm ~/.tmux/plugins/tpm`), reload, then press `Prefix + I`.

## Troubleshooting

| Symptom / error | Cause and fix |
|-------------|------------|
| `duplicate session: work` | Session exists; `tmux attach -t work` or pick another name |
| Config changes not applied | `tmux source-file ~/.tmux.conf`; for server-level settings use `tmux kill-server` (save work first) |
| ESC delay in vim | Add `set -sg escape-time 10` |
| Mouse selects/does not copy as expected | Enable `set -g mouse on`; hold Shift for native terminal selection |
| Sessions gone after reboot | tmux does not persist; use `tmux-resurrect` / `tmux-continuum` |
| Clipboard not working on macOS | Ensure terminal supports OSC 52 and `set -s set-clipboard on` is set |

## Related tools

- `zellij`: modern multiplexer with layouts and plugins
- `tmuxp` / `tmuxinator`: declarative project sessions
- [fzf](https://opencli.online/docs/fzf/): fzf popups inside tmux
- [lazygit](https://opencli.online/docs/lazygit/): run a Git TUI inside a tmux pane
- [zoxide](https://opencli.online/docs/zoxide/): jump between project directories