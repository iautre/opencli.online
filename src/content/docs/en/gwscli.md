---
title: gwscli
description: Official Google Workspace CLI for Gmail, Calendar, Chat, Drive, Docs, Sheets, and Tasks — OAuth 2.0, Agent Skills.
category: collab
order: 8
repo: https://developers.google.com/workspace/guides/workspace-cli
---

## Official links

| Type | Link |
|------|------|
| **Official guide** | [Google Workspace CLI](https://developers.google.com/workspace/guides/workspace-cli) |
| **Install script (macOS / Linux)** | [dl.google.com/workspace-cli/install.sh](https://dl.google.com/workspace-cli/install.sh) |
| **npm package (launcher)** | [@googleworkspace/gwscli](https://www.npmjs.com/package/@googleworkspace/gwscli) |
| **Agent setup guide** | [workspace-cli-agent-setup.md.txt](https://developers.google.com/workspace/guides/workspace-cli-agent-setup.md.txt) |

## Overview

`gwscli` is the official Google Workspace command-line tool, built to connect AI coding agents (Claude Code, Codex, Antigravity, and others) as well as humans to Google Workspace. One unified interface covers **Calendar, Chat, Docs, Drive, Gmail, People, Sheets, Slides, and Tasks** with a consistent `gwscli <service> <action> [flags]` grammar.

Key traits: structured JSON output for every action; runtime command discovery with `--help`, `--schema`, and `gwscli commands`; bundled Agent Skills (`gwscli skills install`) that teach agents how to discover commands and handle approvals; and human-in-the-loop confirmation on sensitive actions such as sending messages, sharing files, or trashing items. Note that its commands and output schemas are discovered dynamically and **may change without backward compatibility** — do not hard-code command signatures in static scripts.

Also note: `gws` (the `googleworkspace/cli` repository) is a separate, community-maintained project; Google recommends migrating from `gws` to `gwscli`.

## Install

| Step | Command |
|------|------|
| Install (macOS / Linux) | `curl -fsSL https://dl.google.com/workspace-cli/install.sh \| bash` |
| Install (Windows PowerShell) | `iex ((New-Object Net.WebClient).DownloadString('https://dl.google.com/workspace-cli/install.ps1'))` |
| Install via npm (Node.js 22+) | `npm install -g @googleworkspace/gwscli` |
| Verify | `gwscli version` |
| Register an OAuth client JSON | `gwscli auth setup` (or `--oauth_client_file=/path/to/client_secret.json`) |
| Log in (read-only bundle) | `gwscli auth login --bundle=readonly` |
| Log in for specific services | `gwscli auth login chat gmail` |
| Show authorized scopes | `gwscli auth status` |
| Refresh / log out / reset | `gwscli auth refresh` / `gwscli auth logout` / `gwscli auth reset` |
| List / install bundled Skills | `gwscli skills list` / `gwscli skills install --dir ~/.agents/skills` |
| Turn off telemetry | `gwscli logging off` (or `export GWSCLI_TELEMETRY_ENABLED=0`) |

The npm package is only a launcher: on first run it downloads the native binary from `dl.google.com` into `~/.gwscli/npm/`. You need a Google Cloud project with the Workspace APIs enabled, and an OAuth client of type **Desktop app** created with **Use this client for an AI-powered agent** checked. For read-only work, start with `--bundle=readonly` and grant write scopes only when needed.

## Common commands

| Command | Description |
|------|------|
| `gwscli --help` | List supported services |
| `gwscli <service> --help` | List actions of a service |
| `gwscli <service> <action> --help` | Show flags and the read/write annotation of an action |
| `gwscli <service> <action> --schema` | Print the action's JSON schema |
| `gwscli commands [service...]` | List services, actions, and read/write annotations as JSON |
| `gwscli <service> <action> --show-scopes` | Show the OAuth scopes an action needs |
| `gwscli auth login --print-scope-only <service> <action>` | Print required scopes without logging in |
| `gwscli drive search_files --query="..."` | Search Drive files |
| `gwscli drive read_file_content --fileId="FILE_ID"` | Read a file's content |
| `gwscli drive download_file_content --fileId="FILE_ID" --destinationPath="./report.pdf"` | Download or export a Drive file |
| `gwscli drive create_file --filePath="./report.pdf" --title="Quarterly Report"` | Upload a new file |
| `gwscli docs read_doc ...` / `gwscli sheets get_values ...` | Read Docs / Sheets |
| `gwscli gmail search_threads ...` / `gwscli calendar list_events ...` | Search Gmail / list events |
| `gwscli tasks list_tasks` | List Google Tasks |

**Services and actions**: Calendar (`list_events`, `search_events`, `suggest_time`, `create_event`, `update_event`, `delete_event`), Chat (search / list / send messages, memberships, reactions — write actions need a Workspace account and a Chat app), Docs (`read_doc`, `update_doc`), Drive (search, read, download, upload, share, comments, trash), Gmail (search threads, read, drafts, send, reply, forward, labels, filters, trash), People (`get_user_profile`, `search_contacts`, `search_directory_people`), Sheets (`get_values`, `update_values`, `append_values`, `update_formulas`, …), Slides (`read_presentation`, `read_slide_page`, `read_slide_page_thumbnail`, `update_presentation`), Tasks (lists, tasks, complete/move/delete).

## Examples

```bash
# 1. Install, verify, and install the bundled Agent Skills for your agent
curl -fsSL https://dl.google.com/workspace-cli/install.sh | bash
gwscli version
gwscli skills list
gwscli skills install --dir ~/.agents/skills

# 2. Register the OAuth desktop client and log in with read-only scopes
gwscli auth setup
gwscli auth login --bundle=readonly
gwscli auth status

# 3. Search Drive and pick fields with jq
gwscli drive search_files \
    --query="title contains 'Quarterly'" \
    | jq '.files[] | {id: .id, title: .title}'

# 4. Read and download a Drive file
gwscli drive read_file_content --fileId="FILE_ID" | jq -r '.fileContent'
gwscli drive download_file_content --fileId="FILE_ID" \
    --destinationPath="./report.pdf" --exportMimeType="application/pdf"

# 5. Upload a local file
gwscli drive create_file --filePath="./report.pdf" --title="Quarterly Report"

# 6. Grant write access only to specific services or commands when needed
gwscli auth login chat gmail
gwscli auth login "chat search_messages" "gmail create_draft"

# 7. Discover what an action needs before running it
gwscli drive search_files --schema
gwscli commands gmail drive
```

## Troubleshooting

| Symptom / error | Cause and fix |
|------|------|
| `You do not have the required "resourcemanager.projects.create" permission` | Your organization blocks project creation; pick an existing project or ask an admin for `roles/resourcemanager.projectCreator` |
| `insufficient authentication scopes` | Check required scopes with `gwscli <service> <action> --show-scopes`, then run `gwscli auth login <service> <action>` in a local terminal |
| `auth login` hangs in SSH / containers / Cloud Shell | Login needs a browser that can reach `localhost`; forward the printed `127.0.0.1:<port>` port, or pass an external token via `GWSCLI_OAUTH_TOKEN` |
| Service disabled or permission denied | Enable both the product API and its `*mcp.googleapis.com` service in the OAuth client's project; for External consent screens add your account to Test users |
| Chat write actions fail | `chat send_message`, `mark_as_read`, `mark_as_unread`, and notification settings require a Google Workspace account and a configured Chat app; personal Google accounts are not supported |
| Command pauses waiting for input | A sensitive action needs human-in-the-loop approval; answer on stdin with `ALLOW_ONCE`, `ALLOW_TOOL_ALWAYS`, or `DENY_ONCE` (the always-allow option only appears in an interactive terminal) |
| Wrong Google account is used after switching | Run `gwscli auth logout` before logging in to another account; otherwise scopes merge and the old refresh token can silently take over |
| Tokens in command history | Prefer `GWSCLI_OAUTH_TOKEN="$ACCESS_TOKEN" gwscli ...` over `--oauth_token`, which can leak through `ps` and shell history |
| Stale Agent Skill after update | `gwscli skills install --dir ~/.agents/skills --overwrite` (only replaces the `gwscli` skill folder), then reload the agent |
| Telemetry concerns | `gwscli logging off` or `GWSCLI_TELEMETRY_ENABLED=0`; telemetry collects command metadata and diagnostics, not flag values, tokens, or file contents |

## Related tools

- [lark-cli](https://opencli.online/docs/lark-cli/): official Lark/Feishu CLI
- [dws](https://opencli.online/docs/dws/): official DingTalk Workspace CLI
- [wecom-cli](https://opencli.online/docs/wecom-cli/): official WeCom CLI
- [tmeet](https://opencli.online/docs/tmeet/): official Tencent Meeting CLI
- [m365](https://opencli.online/docs/m365/): CLI for Microsoft 365 (PnP)
