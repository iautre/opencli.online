---
title: lark-cli
description: Official Lark/Feishu open-platform CLI covering Messenger, Docs, Sheets, Base, Calendar, Tasks, Mail, and more — 200+ commands for humans and AI agents.
category: collab
order: 2
repo: https://open.feishu.cn/
---

## Official links

| Type | Link |
|------|------|
| **Feishu Open Platform** | [open.feishu.cn](https://open.feishu.cn/) |
| **Lark Open Platform** | [open.larksuite.com](https://open.larksuite.com/) |
| **Repository** | [github.com/larksuite/cli](https://github.com/larksuite/cli) |
| **npm package** | [@larksuite/cli](https://www.npmjs.com/package/@larksuite/cli) |
| **Agent embedding guide** | [open.larksuite.com — embed lark-cli in an agent](https://open.larksuite.com/document/mcp_open_tools/feishu-cli/embed-feishu-cli-in-agent) |

## Overview

`lark-cli` is the official CLI for the Lark/Feishu open platform. It covers 18 business domains — Messenger, Docs, Drive, Sheets, Base (bitable), Slides, Tasks, Wiki, Calendar, Contacts, Mail, Meetings, Attendance, Approval, OKR, and more — with three layers of commands: `+` shortcuts with smart defaults, API commands that map 1:1 to platform methods, and a raw `api` command for 2500+ endpoints. Output is JSON by default, which makes it practical both for people in a terminal and for AI agents.

## Install

| Platform | Command |
|------|------|
| npm (recommended) | `npx @larksuite/cli@latest install` |
| Global npm | `npm install -g @larksuite/cli` |
| Agent skills | `npx skills add larksuite/cli -y -g` |
| Verify | `lark-cli --help` |

Requirements: Node.js with npm. Building from source additionally needs Go 1.23+ and Python 3.

## Authentication

| Command | Description |
|------|------|
| `lark-cli config init` | Configure app credentials interactively (one-time) |
| `lark-cli config init --new` | Create a new app in the browser and configure it |
| `lark-cli auth login --recommend` | OAuth login with the recommended scopes |
| `lark-cli auth login --domain calendar,task` | Request scopes for specific domains |
| `lark-cli auth status` | Show login state and granted scopes |
| `lark-cli auth check` | Check whether a scope is granted (exit code 0/1) |
| `lark-cli auth scopes` | List every scope available to the app |
| `lark-cli auth logout` | Remove stored credentials |

## Common commands

| Command | Description |
|------|------|
| `lark-cli calendar +agenda` | Today's agenda |
| `lark-cli calendar calendars list` | List calendars |
| `lark-cli im +messages-send --chat-id "oc_xxx" --text "Hello"` | Send a message to a chat |
| `lark-cli im +messages-send --as bot --chat-id "oc_xxx" --text "Hello"` | Send as the bot identity |
| `lark-cli docs +create --doc-format markdown --content $'<title>Weekly Report</title>\n# Progress\n- Done'` | Create a document from Markdown |
| `lark-cli api GET /open-apis/calendar/v4/calendars` | Raw OpenAPI call |
| `lark-cli schema` | List available API schemas |
| `lark-cli schema calendar.events.instance_view` | Show the schema of one method |
| `lark-cli task --help` | List shortcuts of a service (`im`, `docs`, `base`, `drive`, `task`, ...) |
| `lark-cli im +messages-send ... --dry-run` | Preview a side-effecting command |
| `lark-cli calendar +agenda --format table` | Output format: `json`, `pretty`, `table`, `ndjson`, `csv` |
| `lark-cli ... --page-all` | Auto-paginate through all result pages |

## Examples

```bash
# 1. One-time setup: app credentials + login
lark-cli config init
lark-cli auth login --recommend

# 2. Show today's agenda
lark-cli calendar +agenda

# 3. Send a message to a group chat (dry run first)
lark-cli im +messages-send --chat-id "oc_xxx" --text "Deploy finished" --dry-run
lark-cli im +messages-send --chat-id "oc_xxx" --text "Deploy finished"

# 4. Create a Markdown document
lark-cli docs +create --doc-format markdown --content $'<title>Weekly Report</title>\n# Progress\n- Completed feature X'

# 5. Call any OpenAPI endpoint directly
lark-cli api GET /open-apis/calendar/v4/calendars

# 6. Inspect a domain before scripting against it
lark-cli task --help
lark-cli schema calendar.events.instance_view
```

## Troubleshooting

| Symptom / error | Cause and fix |
|------|------|
| `app not configured` or missing credentials | Run `lark-cli config init` (or `config init --new`) before any API command |
| Permission or scope error (e.g. code `99991672`) | Grant the scope: `lark-cli auth login --domain calendar,task` or `--scope "<scope>"`, then verify with `lark-cli auth check` |
| Commands return `"ok": false` | Read `error.type`, `error.message`, and `error.hint`; exit code is non-zero. Check `ok`, not `code == 0` |
| Session expired or wrong identity | Re-run `lark-cli auth login`; use `--as user` or `--as bot` to pick the identity explicitly |
| Output is hard to read | Add `--format table` or `--format pretty` |
| No shortcut for an API you need | Call it raw: `lark-cli api <METHOD> <path> --params '<json>' --data '<json>'` |

## Related tools

- [opencli](https://opencli.online/docs/opencli/): browser automation CLI for any website
- [dws](https://opencli.online/docs/dws/): official DingTalk Workspace CLI
- [wecom-cli](https://opencli.online/docs/wecom-cli/): official WeCom CLI
- [tmeet](https://opencli.online/docs/tmeet/): official Tencent Meeting CLI
- [gwscli](https://opencli.online/docs/gwscli/): official Google Workspace CLI
