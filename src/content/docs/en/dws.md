---
title: dws
description: Official DingTalk Workspace CLI (dws) for contacts, chat, calendar, todos, approvals, docs, AI Table, minutes, and mail — built for humans and AI agents.
category: collab
order: 3
repo: https://open.dingtalk.com/
---

## Official links

| Type | Link |
|------|------|
| **DingTalk Open Platform** | [open.dingtalk.com](https://open.dingtalk.com/) |
| **Developer console** | [open-dev.dingtalk.com](https://open-dev.dingtalk.com/) |
| **Repository** | [github.com/DingTalk-Real-AI/dingtalk-workspace-cli](https://github.com/DingTalk-Real-AI/dingtalk-workspace-cli) |
| **npm package** | [dingtalk-workspace-cli](https://www.npmjs.com/package/dingtalk-workspace-cli) |
| **Releases** | [GitHub Releases](https://github.com/DingTalk-Real-AI/dingtalk-workspace-cli/releases) |

## Overview

`dws` is the official DingTalk Workspace CLI (Apache-2.0, written in Go). The command is `dws` even though the npm package is named `dingtalk-workspace-cli`. It covers contacts, chat and group bots, calendar, todos, approvals (OA), docs, Drive, AI Table, sheets, wiki, meeting minutes, mail, attendance, event subscriptions, and raw OpenAPI calls. JSON output, `--dry-run`, `--jq`, `--yes`, and `--profile` make it usable both interactively and by AI agents.

## Install

| Platform | Command |
|------|------|
| macOS / Linux | `curl -fsSL https://raw.githubusercontent.com/DingTalk-Real-AI/dingtalk-workspace-cli/main/scripts/install.sh \| sh` |
| Windows (PowerShell) | `irm https://raw.githubusercontent.com/DingTalk-Real-AI/dingtalk-workspace-cli/main/scripts/install.ps1 \| iex` |
| npm (any OS) | `npm install -g dingtalk-workspace-cli` |
| Homebrew | `brew tap DingTalk-Real-AI/dingtalk-workspace-cli https://github.com/DingTalk-Real-AI/dingtalk-workspace-cli.git` then `brew install dingtalk-workspace-cli` |
| Agent skills | `npx skills add DingTalk-Real-AI/dingtalk-workspace-cli -g` |
| Check version | `dws --version` |

The prebuilt Linux binaries target glibc 2.17+; Alpine and other musl distributions are not supported.

## Authentication

| Command | Description |
|------|------|
| `dws auth login` | Browser OAuth login; pick the organization to authorize |
| `dws auth login --device` | Device-code flow for headless, SSH, or CI environments |
| `dws auth status --format json` | Show the current login state |
| `dws profile list` | List signed-in accounts / organizations |
| `dws profile switch <corpId:userId>` | Switch the active profile |
| `dws auth logout --profile <corpId>` | Sign out one profile |

An organization admin has to enable CLI access first: open-dev.dingtalk.com → CLI Access Management → enable.

## Common commands

| Command | Description |
|------|------|
| `dws contact user search --query "engineering"` | Search colleagues |
| `dws contact user get-self` | Show your own profile |
| `dws calendar event list` | List calendar events |
| `dws calendar +freebusy` | Query free/busy time |
| `dws calendar +suggest-time` | Suggest meeting times |
| `dws todo task create --title "Quarterly report" --executors "<userId>"` | Create a to-do |
| `dws todo task list` | List to-dos |
| `dws doc search --query "quarterly"` | Search documents |
| `dws drive list` | List cloud drive files |
| `dws oa +list-pending` | List pending approvals |
| `dws oa approval tasks` | Show approval tasks |
| `dws attendance record get --user <id> --date <date>` | Query an attendance record |
| `dws chat message send-by-bot --robot-code BOT_CODE --group GROUP_ID --title "Weekly Report" --text @report.md` | Send a group message through a group bot |
| `dws minutes list mine` | List your meeting minutes |
| `dws minutes get summary --id <task_uuid>` | Read a meeting summary |
| `dws aitable record query --base-id BASE_ID --table-id TABLE_ID --limit 10` | Query an AI Table |
| `dws mail +triage` | Triage inbox mail |
| `dws event list` | List events you can subscribe to |
| `dws api GET /v1.0/microApp/allApps` | Raw OpenAPI call |
| `dws schema aitable --compact` | Show the command contract |

## Examples

```bash
# 1. Sign in and confirm the active profile
dws auth login
dws auth status --format json

# 2. Find a colleague
dws contact user search --query "engineering"

# 3. Create a to-do — preview first, then confirm
dws todo task create --title "Quarterly report" --executors "<userId>" --dry-run
dws todo task create --title "Quarterly report" --executors "<userId>" --yes

# 4. Send a Markdown report to a group through a group bot
dws chat message send-by-bot --robot-code BOT_CODE --group GROUP_ID --title "Weekly Report" --text @report.md

# 5. Read a meeting summary
dws minutes list mine
dws minutes get summary --id <task_uuid>

# 6. Call an OpenAPI endpoint directly
dws api POST /v1.0/contact/users/search --data '{"queryWord":"engineering","offset":0,"size":10}'
```

## Troubleshooting

| Symptom / error | Cause and fix |
|------|------|
| Not authorized / access denied | Ask the organization admin to enable CLI access in open-dev.dingtalk.com ("CLI Access Management"), then rerun `dws auth login` |
| `dws: command not found` | Reinstall via npm or the install script; on macOS clear the quarantine flag with `xattr -d com.apple.quarantine /path/to/dws` |
| Installer aborts on Linux | The binaries need glibc 2.17+; Alpine/musl is not supported — use a Debian/Ubuntu-based image |
| Command rejects parameters | `dws <path> --help` is the authority for flags; `dws schema "<path>" --compact` shows the agent contract |
| Output is too large for an agent | Add `--jq '<expr>'` or `--fields a,b` to keep only what you need |
| Interactive prompt blocks automation | Add `--yes` (and `--dry-run` to preview) |
| Wrong organization | `dws profile list` and `dws profile switch <corpId:userId>`, or pass `--profile <corpId>` per call |

## Related tools

- [opencli](https://opencli.online/docs/opencli/): browser automation CLI for any website
- [lark-cli](https://opencli.online/docs/lark-cli/): official Lark/Feishu CLI
- [wecom-cli](https://opencli.online/docs/wecom-cli/): official WeCom CLI
- [tmeet](https://opencli.online/docs/tmeet/): official Tencent Meeting CLI
- [gwscli](https://opencli.online/docs/gwscli/): official Google Workspace CLI
