---
title: lazygit
description: Terminal Git UI — stage, commit, branch, rebase, and resolve conflicts from panels and shortcuts.
category: git
order: 13
repo: https://github.com/jesseduffield/lazygit
---

## Official links

| Type | Link |
|------|------|
| **Repository** | [github.com/jesseduffield/lazygit](https://github.com/jesseduffield/lazygit) |
| **Keybinding docs** | [lazygit keybindings](https://github.com/jesseduffield/lazygit/blob/master/docs/keybindings/) |

## Overview

`lazygit` turns common git operations into a terminal UI with five panels on the left — Status, Files, Branches, Commits, Stash — and context on the right. It keeps full git semantics while removing command retyping, especially good for staging hunks, tidying history, and resolving conflicts.

## Install

| Platform | Command |
|------|------|
| macOS (Homebrew) | `brew install lazygit` |
| Arch Linux | `sudo pacman -S lazygit` |
| Windows | `winget install JesseDuffield.lazygit` |
| Go users | `go install github.com/jesseduffield/lazygit@latest` |
| Debian / Ubuntu | Download the binary or `.deb` for your architecture from GitHub Releases |

## Common key bindings

| Key | Action |
|------|------|
| `1`–`5` | Switch panels: Status / Files / Branches / Commits / Stash |
| `Tab` | Next panel |
| `?` | Show keybindings for the current panel |
| `q` | Close popup / quit |
| `j` / `k` | Move down / up |
| `Space` | Files panel: stage / unstage selected file or hunk |
| `a` | Select all / toggle all |
| `c` | Commit staged changes |
| `e` | Edit the selected file |
| `d` | Discard changes (files panel) / delete branch or commit |
| `P` / `p` | Push / pull |
| `f` | Fetch |
| `n` | New branch (branches panel) |
| `m` | Merge selected branch into current |
| `r` | Rename branch / reword commit |
| `s` | Squash selected commit into the previous one |
| `f` | Fixup selected commit into the previous one (commits panel) |
| `g` | Open the reset menu (commits panel) |
| `Enter` | Open details / conflict resolution menu |
| `Esc` | Back |

> Keys differ per panel. Press `?` whenever unsure about the available actions.

## Sample `~/.config/lazygit/config.yml`

```yaml
gui:
  showFileIcons: true
  theme:
    selectedLineBgColor:
      - "#2a2e3a"

git:
  paging:
    colorArg: always
    pager: delta --dark --paging=never

disableStartupPopups: true
```

## Example workflow

```bash
# 1. Open in any git repository
lazygit

# 2. Open a specific repo path
lazygit -p ~/app/coding/opencli.online
```

1. Press `2` for Files, move with `j/k`, press `Space` to stage individual hunks.
2. Press `c` to write a commit message and commit.
3. Press `3` for Branches: `Space` to checkout, `n` to create, `m` to merge.
4. Press `4` for Commits: `r` reword, `s` squash, `d` drop, `g` reset.
5. On conflicts, select the conflicted file and press `Enter` to pick ours/theirs/edit, then stage and continue the rebase or commit.
6. Press `P` to push, `p` to pull, `f` to fetch; `q` exits.

## Troubleshooting

| Symptom / error | Cause and fix |
|-------------|------------|
| `lazygit: command not found` | Not installed or not on PATH; reopen the terminal after installing |
| Broken layout or colors | Terminal/tmux lacks 256-color support; ensure `TERM` is `xterm-256color` or `tmux-256color` |
| Commit blocked by pre-commit hook | Hook output is shown in the panel; fix the issue/dependencies, restage, and commit again |
| Can't continue after conflict | Resolve files, `Space` to stage, then confirm continue from the prompt |
| Custom pager (delta) not used | Ensure delta is installed and check `git.paging.pager` spelling |
| CJK characters garbled | Use a CJK-capable monospace font and a UTF-8 locale |

## Related tools

- [git](https://opencli.online/en/docs/git/): underlying commands whenever a complex operation needs them
- [gh](https://opencli.online/en/docs/gh/): PRs, issues, releases
- `gitui`, `tig`: alternative terminal Git UIs
