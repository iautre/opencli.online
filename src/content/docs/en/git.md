---
title: git
description: Distributed version control fundamentals — commits, branches, merges, rebases, undo, and collaboration cheat sheet.
category: git
order: 12
repo: https://github.com/git/git
---

## Official links

| Type | Link |
|------|------|
| **Website** | [git-scm.com](https://git-scm.com/) |
| **Reference docs** | [git-scm.com/docs](https://git-scm.com/docs) |
| **Repository** | [github.com/git/git](https://github.com/git/git) |
| **Pro Git book** | [git-scm.com/book](https://git-scm.com/book/en/v2) |

## Overview

`git` is the distributed version control system at the center of nearly every software workflow. This cheat sheet covers the 90% of daily work: initializing, committing, branching, merging/rebasing, undoing changes, remote collaboration, and diagnosing common problems.

## Install

| Platform | Command |
|------|------|
| macOS (Homebrew) | `brew install git` |
| Debian / Ubuntu | `sudo apt-get install -y git` |
| Fedora | `sudo dnf install -y git` |
| Arch Linux | `sudo pacman -S git` |
| Windows | `winget install --id Git.Git` |

## Initial setup

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
git config --global init.defaultBranch main
git config --global core.editor "code --wait"
git config --global alias.lg "log --oneline --graph --decorate --all"

# Show effective config and where each value comes from
git config --list --show-origin
```

## Common commands

| Command | Description |
|------|------|
| `git init` | Initialize a repository |
| `git clone <url>` | Clone a remote repository |
| `git status -sb` | Compact status with branch info |
| `git add <file>` / `git add -p` | Stage a file / stage hunks interactively |
| `git commit -m "msg"` | Commit staged changes |
| `git commit --amend --no-edit` | Fold new changes into the last commit |
| `git diff` / `git diff --staged` | Diff working tree / staged area |
| `git log --oneline --graph --decorate --all` | Compact history graph |
| `git show <sha>` | Show a commit in full |
| `git branch` / `git branch -a` | List local / all branches |
| `git switch main` | Switch branches |
| `git switch -c feat/login` | Create and switch to a new branch |
| `git merge feat/login` | Merge a branch (`git merge --abort` to cancel) |
| `git rebase origin/main` | Rebase current branch onto latest main |
| `git rebase -i HEAD~3` | Interactively clean up the last 3 commits |
| `git cherry-pick <sha>` | Apply a specific commit here |
| `git stash push -m "wip"` | Stash uncommitted changes |
| `git stash list` / `git stash pop` | List / restore-and-drop stashes |
| `git fetch --prune` | Fetch updates and prune deleted remote refs |
| `git pull --rebase` | Pull with rebase |
| `git push -u origin main` | First push and set upstream |
| `git push --force-with-lease` | Safer force push after rewriting history |
| `git restore <file>` | Discard working tree changes |
| `git restore --staged <file>` | Unstage (keep working tree changes) |
| `git reset --soft HEAD~1` | Undo the last commit but keep changes staged |
| `git reset --hard origin/main` | Discard everything to match remote (dangerous) |
| `git revert <sha>` | Create a commit that reverses an earlier one |
| `git clean -fd` | Delete untracked files and directories (preview with `-n`) |
| `git rm --cached <file>` | Stop tracking a file (pair with `.gitignore`) |
| `git reflog` | View HEAD movements and recover "lost" commits |
| `git blame <file>` | Show who last changed each line |
| `git bisect start` | Binary search for the commit that introduced a bug |

## Examples

```bash
# 1. Undo the last commit but keep the changes staged
git reset --soft HEAD~1

# 2. Unstage an accidentally added file
git restore --staged .env

# 3. Rebase a feature branch onto the latest main
git switch feature
git fetch origin
git rebase origin/main
# On conflict: edit files → git add <file> → git rebase --continue

# 4. Clean up the last 3 commits interactively
git rebase -i HEAD~3

# 5. Pause work to fix something else, then resume
git stash push -m "wip: login form"
git switch main
# …fix and commit…
git switch feature
git stash pop

# 6. Recover a commit lost after a reset
git reflog
git reset --hard <sha-from-reflog>

# 7. Preview and remove untracked files
git clean -nd
git clean -fd
```

## Troubleshooting

| Symptom / error | Cause and fix |
|-------------|------------|
| `Author identity unknown` | Configure `user.name` and `user.email` |
| `rejected ... non-fast-forward` | Remote has new commits: `git pull --rebase` then push again |
| `You are in 'detached HEAD' state` | Not on a branch: `git switch -c new-branch` to keep work, or `git switch main` |
| `detected dubious ownership` | Repo owned by another user; after verifying trust: `git config --global --add safe.directory <path>` |
| `Unmerged paths` after conflict | Edit conflicted files, `git add`, then `git rebase --continue` or `git commit` |
| `refusing to merge unrelated histories` | Merging separate histories: `git pull --allow-unrelated-histories` (only when intended) |
| Secret committed by mistake | Rotate the credential immediately; purge history with `git filter-repo`, force-push, notify collaborators |
| Push rejected after history rewrite | Confirm no one depends on the branch, then `--force-with-lease`; use PRs for protected branches |

## Related tools

- [gh](https://opencli.online/en/docs/gh/): GitHub CLI and PR workflow
- [lazygit](https://opencli.online/en/docs/lazygit/): terminal Git UI
- `git-delta`: nicer diff pager
