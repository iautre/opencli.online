---
title: gh
description: GitHub's official CLI — repos, pull requests, issues, releases, and Actions from the terminal.
category: git
order: 11
repo: https://github.com/cli/cli
---

## Official links

| Type | Link |
|------|------|
| **Repository** | [github.com/cli/cli](https://github.com/cli/cli) |
| **Manual** | [cli.github.com/manual](https://cli.github.com/manual/) |

## Overview

`gh` is GitHub's official CLI. It covers what `git` does not: creating and reviewing pull requests, managing issues, reading Actions logs, publishing releases, and calling the REST/GraphQL API with your login automatically attached.

## Install

| Platform | Command |
|------|------|
| macOS (Homebrew) | `brew install gh` |
| Debian / Ubuntu | `sudo apt install -y gh` (for latest, add the official APT repo from cli.github.com) |
| Fedora | `sudo dnf install -y gh` |
| Arch Linux | `sudo pacman -S github-cli` |
| Windows | `winget install --id GitHub.cli` |

## Quick verification

```bash
gh --version
gh auth status                       # GitHub CLI's own auth, via browser or GH_TOKEN
gh api /user --jq '.login'           # confirm the token works

GH_PAGER=cat gh pr list --limit 5    # avoid opening a pager in scripts
```

In CI, set `GH_TOKEN` (or `GITHUB_TOKEN`) instead of running an interactive auth flow. Use `-R owner/repo` to target a repository outside the current directory, and combine `--json` with `--jq` for machine-readable output.

## Common commands

| Command | Description |
|------|------|
| `gh auth login` | Interactive sign-in (GitHub.com or Enterprise) |
| `gh auth status` | Show authentication state |
| `gh auth setup-git` | Use gh credentials for HTTPS git pushes |
| `gh repo clone owner/repo` | Clone a repository |
| `gh repo view --web` | Open the current repo in the browser |
| `gh repo create my-app --private --clone` | Create a private repo and clone it |
| `gh pr create --fill --base main` | Create a PR using commit info |
| `gh pr list --state open` | List open PRs |
| `gh pr view 123 --comments` | Show PR details and comments |
| `gh pr checkout 123` | Check out a PR branch |
| `gh pr checks 123` | Show CI checks for a PR |
| `gh pr diff 123` | Show the PR diff |
| `gh pr review 123 --approve` | Approve a PR (`--comment` / `--request-changes` also available) |
| `gh pr merge 123 --squash --delete-branch` | Squash-merge and delete the branch |
| `gh issue list --label bug` | Filter issues by label |
| `gh issue create --title "..." --body "..."` | Create an issue |
| `gh issue view 42 --web` | Open an issue in the browser |
| `gh run list --limit 15` | List recent Actions runs |
| `gh run view <id> --log-failed` | Show logs of failed steps only |
| `gh run watch <id>` | Follow a run in real time |
| `gh run rerun <id> --failed` | Re-run failed jobs only |
| `gh workflow run deploy.yml -f env=prod` | Manually trigger a workflow |
| `gh release create v1.0.0 ./dist/*.zip --generate-notes` | Create a release with assets |
| `gh api repos/{owner}/{repo}/issues --jq '.[].title'` | Call the API with jq filtering |
| `gh status` | Overview of PRs, issues, and notifications |
| `gh search repos 'topic:cli language:go' --limit 10` | Search repositories |

## Examples

```bash
# 1. Sign in and configure git credentials
gh auth login
gh auth setup-git

# 2. Typical PR flow
git switch -c fix/typo
# …edit files…
git add . && git commit -m "fix: typo in docs"
git push -u origin HEAD
gh pr create --fill --base main

# 3. List my open PRs with custom formatting
gh pr list --author @me --json number,title,headRefName \
  --jq '.[] | "\(.number) \(.title) [\(.headRefName)]"'

# 4. Inspect a failed CI run
gh run list --branch main --limit 5
gh run view <run-id> --log-failed

# 5. Trigger a deployment and watch it finish
gh workflow run deploy.yml -f env=prod
gh run watch

# 6. Non-interactive use in CI (token from environment)
GH_TOKEN="$GITHUB_TOKEN" gh pr view 123 --json state,title
```

## Troubleshooting

| Symptom / error | Cause and fix |
|-------------|------------|
| `To get started with GitHub CLI, please run: gh auth login` | Not signed in; run `gh auth login` or set `GH_TOKEN` in CI |
| `Could not resolve to a Repository` | Not inside a GitHub repo or the remote is different; pass `-R owner/repo` |
| `git push` still asks for a password | Run `gh auth setup-git` so git uses gh credentials |
| HTTP 403 / SSO required | Refresh scopes with `gh auth refresh -s repo,workflow` and authorize SSO for org repos |
| `API rate limit exceeded` | Check `gh api rate_limit`; authenticated calls have higher limits — avoid unbounded loops |
| Pushing workflow files is rejected | Grant the scope: `gh auth refresh -s workflow` |

## Related tools

- [git](https://opencli.online/docs/git/): local version control
- [lazygit](https://opencli.online/docs/lazygit/): terminal Git UI
- [jq](https://opencli.online/docs/jq/): post-process `gh ... --json` output
- [jira-cli](https://opencli.online/docs/jira-cli/): terminal-first Jira CLI inspired by gh
