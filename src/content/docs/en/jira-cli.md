---
title: jira-cli
description: Terminal-first Jira CLI for issues, epics, sprints, and boards — scriptable with --plain, --raw, --no-input.
category: collab
order: 9
repo: https://github.com/ankitpokhrel/jira-cli
---

## Official links

| Type | Link |
|------|------|
| **GitHub repository** | [ankitpokhrel/jira-cli](https://github.com/ankitpokhrel/jira-cli) |
| **Installation guide** | [Installation wiki](https://github.com/ankitpokhrel/jira-cli/wiki/Installation) |
| **FAQ / discussions** | [Discussions · FAQs](https://github.com/ankitpokhrel/jira-cli/discussions/categories/faqs) |
| **Atlassian API tokens** | [id.atlassian.com](https://id.atlassian.com/manage-profile/security/api-tokens) |

## Overview

`jira-cli` is a community, MIT-licensed Go command-line tool for Atlassian Jira — both Jira Cloud and on-premises (Server / Data Center). It covers issue search and navigation, creation, cloning, linking, transitions, comments, worklogs, epics, sprints, boards, releases, and raw Jira API calls. The tool is inspired by GitHub CLI and is currently at v1.7.0.

Lists are shown in an interactive terminal UI by default (navigate with arrow keys or `j/k/h/l`, `v` to view, `m` to transition, `?` for help). For scripts and AI agents, add `--plain`, `--raw` (JSON), or `--csv` to get stable output, and `--no-input` to skip prompts. The repository also ships a `skills/jira-cli/SKILL.md` for LLM-powered CLI tools such as Claude Code, Codex, and OpenCode.

## Install

| Step | Command |
|------|------|
| macOS (Homebrew tap) | `brew tap ankitpokhrel/jira-cli` then `brew install jira-cli` |
| Binary download | [Releases](https://github.com/ankitpokhrel/jira-cli/releases) (Linux, macOS, Windows) |
| Docker | `docker run -it --rm ghcr.io/ankitpokhrel/jira-cli:latest` |
| Nix | `nix-shell -p jira-cli-go` |
| Shell completion | `jira completion --help` |

## Configure and authenticate

| Server type | How authentication works |
|------|------|
| Jira Cloud | Create an API token at Atlassian, export it as `JIRA_API_TOKEN`, then run `jira init` and choose **Cloud** |
| On-premises (basic) | Export your Jira login password as `JIRA_API_TOKEN`, run `jira init`, choose **Local** and auth type `basic` |
| On-premises (PAT) | Export the personal access token as `JIRA_API_TOKEN` and set `JIRA_AUTH_TYPE=bearer`; choose auth type `bearer` |
| On-premises (mTLS) | Run `jira init`, choose **Local** and auth type `mtls`, then supply CA cert, client key, and client cert |

`jira init` writes a config file; use `-c ./other_config.yaml` or `JIRA_CONFIG_FILE` to switch between projects or instances.

## Common commands

| Command | Description |
|------|------|
| `jira init` | Interactive setup; picks installation type, site, project, and auth |
| `jira me` | Print the current user (used as `-a$(jira me)`) |
| `jira issue list` | List issues interactively; `--plain` / `--raw` / `--csv` for scripts |
| `jira issue list -a$(jira me) -yHigh -sopen` | High-priority open issues assigned to me |
| `jira issue list --created -7d --history` | Issues from the last 7 days, or your recently viewed issues |
| `jira issue list -q "summary ~ cli"` | Run raw JQL inside the current project context |
| `jira issue create -tBug -s"New Bug" --no-input` | Create an issue without prompts (add `-PEPIC-42` to attach to an epic) |
| `jira issue view ISSUE-1 --comments 5` | View issue details and 5 recent comments |
| `jira issue comment add ISSUE-1 "text"` | Add a Markdown comment (use `--internal` for internal notes) |
| `jira issue move ISSUE-1 "In Progress"` | Transition status; add `--comment` or `-RFixed` |
| `jira issue assign ISSUE-1 $(jira me)` | Assign to self; `x` unassigns, `default` uses the default assignee |
| `jira issue link` / `jira issue unlink` | Link or unlink two issues |
| `jira epic list` / `jira sprint list --current` | Epics and issues in the active sprint |
| `jira project list` / `jira board list` | List accessible projects or boards |
| `jira open KEY-1` | Open the issue in the browser |
| `jira api /rest/api/3/myself` | Authenticated raw API request (use `--input -` for writes) |

## Examples

```bash
# 1. Authenticate on Jira Cloud: export an API token, then run the wizard
export JIRA_API_TOKEN='<your-api-token>'
jira init

# 2. What is on my plate right now?
jira issue list -a$(jira me) -sopen -yHigh

# 3. Machine-readable output for scripts and agents
jira issue list --created -7d --plain --columns key,summary,status --no-headers
jira issue list --raw --no-input

# 4. Create an issue non-interactively
jira issue create -tTask -s"Fix flaky login test" -yHigh -b"Reproduce: ..." --no-input

# 5. Move and comment in one call
jira issue move ISSUE-1 "In Progress" --comment "Started working on it"

# 6. Current sprint and epics
jira sprint list --current -a$(jira me)
jira epic list --table

# 7. Target another project with a separate config
jira issue list -c ./other_jira_config.yaml
```

## Troubleshooting

| Symptom / error | Cause and fix |
|------|------|
| `401 Unauthorized` after `jira init` | Wrong credential type for the server: Cloud needs an Atlassian API token in `JIRA_API_TOKEN`; on-premises basic auth expects the login password; a personal access token requires `JIRA_AUTH_TYPE=bearer` and auth type `bearer` |
| `jira init` cannot detect projects or issue types | Site URL or token is wrong, or the account cannot browse the project; verify with `jira project list` and re-run `jira init` |
| `issue create` fails on a non-English on-premises instance | Older Jira APIs do not return untranslated issue-type names; fill `epic.name`, `epic.link`, and `issue.types.*.handle` in the generated config manually |
| Interactive table hijacks a script or agent | Add `--plain` (or `--raw` / `--csv`), `--no-headers` where needed, and `--no-input`; avoid TUI commands in automation |
| Multiple Jira sites or projects | Keep separate config files and select one with `-c ./config.yaml` or `JIRA_CONFIG_FILE` |
| Shell command substitution fails on username | Run `jira me` first and quote the result, e.g. `-a"$(jira me)"` |
| Markdown formatting looks off | Atlassian document format conversion is not perfect for every node; simplify unusual Markdown constructs |

## Related tools

- [gh](https://opencli.online/docs/gh/): GitHub CLI, the inspiration for jira-cli
- [opencli](https://opencli.online/docs/opencli/): browser automation CLI for AI agents
- [m365](https://opencli.online/docs/m365/): CLI for Microsoft 365 (PnP)
