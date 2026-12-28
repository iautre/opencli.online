---
title: tmeet
description: Official Tencent Meeting CLI (tmeet) for meetings, recordings, minutes, transcripts, reports, and contacts — OAuth2 device login, AES-encrypted credentials, JSON responses.
category: collab
order: 7
repo: https://github.com/TencentCloud/tencentmeeting-cli
---

## Official links

| Type | Link |
|------|------|
| **Repository** | [github.com/TencentCloud/tencentmeeting-cli](https://github.com/TencentCloud/tencentmeeting-cli) |
| **npm package** | [@tencentcloud/tmeet](https://www.npmjs.com/package/@tencentcloud/tmeet) |
| **Full command reference** | [docs/command.md](https://github.com/TencentCloud/tencentmeeting-cli/blob/main/docs/command.md) |
| **English README** | [README_EN.md](https://github.com/TencentCloud/tencentmeeting-cli/blob/main/README_EN.md) |

## Overview

`tmeet` is the official Tencent Meeting command-line tool, open-sourced under MIT and written in Go. It authorizes through Tencent Meeting Open Platform OAuth2 using the device-code flow — no password is entered in the CLI — and encrypts credentials locally with AES-256-GCM. It covers the full meeting lifecycle: meetings (create, update, cancel, list, search, invitees), recordings (list, download address, minutes, smart todos, transcripts, paragraph lookup, share settings, participant permissions), attendance reports, contacts lookup, a local event bus, and troubleshooting logs.

Every data command returns the same envelope — `{"ok":true,"code":0,"trace_id":"...","message":"success","data":{...}}`. Success goes to stdout; failures go to stderr with a non-zero exit code. Use `--format json-pretty` for readability or `--compact` to keep only key fields when listing. Platforms: macOS, Linux, Windows. Latest npm release 1.1.5 (2026-12-17).

## Install

| Step | Command |
|------|------|
| Install CLI (npm) | `npm install -g @tencentcloud/tmeet` |
| Install CLI Skill | `npx skills add TencentCloud/tencentmeeting-cli -y -g` |
| Log in (OAuth2) | `tmeet auth login` |
| Log in without opening a browser | `tmeet auth login --no-browser` |
| Show login status | `tmeet auth status` |
| Log out and clear credentials | `tmeet auth logout` |
| Show version | `tmeet -V` |

`tmeet auth login` opens the authorization URL in the default browser and polls for up to 5 minutes; with `--no-browser` it prints the URL so you can open it elsewhere. Config lives in `~/.tmeet/` (override with `TMEET_CLI_CONFIG_DIR`; encrypted data directory with `TMEET_CLI_DATA_DIR`).

## Common commands

| Command group | Commands |
|------|------|
| `auth` | `login`, `logout`, `status` |
| `meeting` | `create`, `update`, `cancel`, `get`, `list`, `list-ended`, `list-add`, `search`, `invitees-list`, `invitees-add`, `invitees-remove`, `invitees-replace` |
| `record` | `search`, `content` (`--action minutes\|todos\|transcript\|paragraphs\|timeline`), `access` (`--action address\|sharing\|members\|settings\|participant-permission`), `share-set`, `settings-set`, `permission-apply` |
| `report` | `participants`, `waiting-room-log`, `participants-export`, `job-result` |
| `contact` | `search`, `lookup-by-email`, `lookup-by-phone` |
| `minutes` | `search`, `get` |
| `control` | `call`, `kick`, `waiting-room` |
| `event` | `list`, `schema`, `consume` (NDJSON stream), `status`, `stop` |
| `tshoot` | `log` (optional `--upload`), `feedback` |
| `app` / `update` | `get`, `set` / `check`, `get`, `set`, `run` |

Frequently used forms:

| Command | Description |
|------|------|
| `tmeet meeting create --subject "Weekly sync" --start "2026-04-10T10:00+08:00" --end "2026-04-10T11:00+08:00"` | Create a meeting |
| `tmeet meeting list` | Ongoing and upcoming meetings |
| `tmeet meeting list-ended --start "..." --end "..."` | Ended meetings in a time range |
| `tmeet meeting get --meeting-id "..." --format json-pretty` | Meeting details |
| `tmeet meeting cancel --meeting-id "..."` | Cancel a meeting |
| `tmeet record search --meeting-id "..." --compact` | List recordings of a meeting |
| `tmeet record content --meeting-id "..." --action transcript` | Read transcript / minutes / todos / paragraphs / timeline |
| `tmeet report participants --meeting-id "..."` | Participant list |
| `tmeet contact search --help` | Discover flags for contact search |
| `tmeet minutes search --help` | Search Tencent Meeting notes (Yuanbao notes) |
| `--page-token` + `--page-size` | Cursor pagination (since v1.0.5; `--page` / `--pos` / `--size` are deprecated) |
| `--format json\|json-pretty`, `--compact` | Output format and compact mode (global flags) |

All time arguments use ISO 8601, e.g. `2026-04-10T14:00+08:00`.

## Examples

```bash
# 1. Install, add the CLI Skill, and log in (OAuth2 device flow)
npm install -g @tencentcloud/tmeet
npx skills add TencentCloud/tencentmeeting-cli -y -g
tmeet auth login

# 2. Create a meeting
tmeet meeting create \
  --subject "Weekly sync" \
  --start "2026-04-10T10:00+08:00" \
  --end "2026-04-10T11:00+08:00"

# 3. List ongoing / upcoming meetings, then ended meetings
tmeet meeting list
tmeet meeting list-ended --start "2026-04-01T00:00+08:00" --end "2026-04-30T23:59+08:00"

# 4. Inspect a meeting as pretty JSON
tmeet meeting get --meeting-id "6953553464429888300" --format json-pretty

# 5. Search recordings and read the transcript
tmeet record search --meeting-id "6953553464429888300" --compact
tmeet record content --meeting-id "6953553464429888300" --action transcript

# 6. Paginate through recordings with the page token
tmeet record search --meeting-id "6953553464429888300" --page-size 30
tmeet record search --meeting-id "6953553464429888300" --page-size 30 --page-token "<next_page_token>"

# 7. Log out when finished
tmeet auth logout
```

## Troubleshooting

| Symptom / error | Cause and fix |
|------|------|
| Response has `"ok":false` | Read `code` and `message`; code `1000` is a parameter error, `1004` means not logged in, `1008` is an unknown client error. Failures are written to stderr with a non-zero exit code |
| `auth login` waits forever or no browser opens | Use `tmeet auth login --no-browser`, open the printed URL manually, then finish within 5 minutes |
| `record search` / `meeting list` truncates results | Follow `next_page_token` with `--page-token`; `--page`, `--pos`, `--size` are deprecated since v1.0.5 |
| Invalid time format | All time flags require ISO 8601, e.g. `2026-04-10T10:00+08:00` |
| Output too large for an agent | Add `--compact` to list/query commands, or `--format json-pretty` for human reading |
| A write operation did not take effect | `meeting cancel`, `record share-set`, `record settings-set`, `control kick`, etc. are write operations — confirm the target and that the account has permission (some recording permissions are creator-only) |
| Event stream stopped or duplicated | Check `tmeet event status`, restart with `tmeet event consume`, and clean up a stuck daemon with `tmeet event stop --force` |
| Suspected credential leak | Immediately run `tmeet auth logout`; credentials are stored encrypted under `~/.tmeet/` |
| AI agent has too much access | An authorized agent acts as your user within OAuth scopes and can read meetings, recordings, minutes, and transcripts — grant only to trusted agents and log out when done |

## Related tools

- [wecom-cli](https://opencli.online/docs/wecom-cli/): official WeCom CLI for messages, docs, schedules, and meetings
- [lark-cli](https://opencli.online/docs/lark-cli/): official Lark/Feishu CLI
- [dws](https://opencli.online/docs/dws/): official DingTalk Workspace CLI
