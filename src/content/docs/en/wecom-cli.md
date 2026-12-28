---
title: wecom-cli
description: Official WeCom (Enterprise WeChat) CLI for messages, docs, sheets, schedules, todos, meetings, drive, and contacts — authorized with an intelligent bot credential.
category: collab
order: 4
repo: https://open.work.weixin.qq.com/help2/pc/21676
---

## Official links

| Type | Link |
|------|------|
| **Official help doc** | [WeCom Help — CLI is now open source](https://open.work.weixin.qq.com/help2/pc/21676) |
| **Repository** | [github.com/WecomTeam/wecom-cli](https://github.com/WecomTeam/wecom-cli) |
| **CLI reference** | [docs/cli-reference.md](https://github.com/WecomTeam/wecom-cli/blob/main/docs/cli-reference.md) |
| **npm package** | [@wecom/cli](https://www.npmjs.com/package/@wecom/cli) |
| **Bot ID / Secret guide** | [open.work.weixin.qq.com/help2/pc/cat?doc_id=21677](https://open.work.weixin.qq.com/help2/pc/cat?doc_id=21677) |

## Overview

`wecom-cli` is the official CLI from WeCom (Enterprise WeChat). It covers messages, mail, online docs, sheets, smart sheets, smart docs, schedules, meetings, todos, drive, and contacts. Authorization uses an intelligent bot credential — either scan a QR code in the terminal to create and bind the bot, or type the bot's Bot ID and Secret. Only the bot credential is used — no account password and no cookie export are involved. The platform is macOS, Linux, Windows, and OpenHarmony PC, with Node.js 18+.

## Install

| Step | Command |
|------|------|
| Install CLI | `npm install -g @wecom/cli` |
| Agent skills (required) | `npx skills add WeComTeam/wecom-cli -y -g` |
| Authorize (QR code) | `wecom-cli auth init` |
| Authorize (manual Bot ID + Secret) | `wecom-cli auth init --manual` |
| Save the QR code as PNG | `wecom-cli auth init --output-qrcode qr.png` |
| Non-interactive (CI / scripts) | `wecom-cli auth init --noninteractive` |
| Check authorization | `wecom-cli auth show` (or `--status` for `authorized` / `unauthorized`) |
| Environment self-check | `wecom-cli doctor` |

`auth init` stores an encrypted credential in `~/.config/wecom/credentials.enc` (override the directory with `WECOM_CLI_CONFIG_DIR`). It only needs to be run once.

## Common commands

| Command | Description |
|------|------|
| `wecom-cli --help` | List every service the bot can call |
| `wecom-cli <service> --help` | List tools under one service |
| `wecom-cli <service> [resource...] <method> --help` | Show required inputs for a tool |
| `wecom-cli <service> <method> --schema` | Print the method schema (TypeScript types) |
| `wecom-cli <service> <method> --param value` | Pass named parameters |
| `wecom-cli <service> <method> --json '<JSON>'` | Pass the whole request body as JSON |
| `wecom-cli <service> <method> --set a.b=true` | Override a deep field |
| `wecom-cli <service> <method> --dry-run` | Validate locally and print the request without sending |
| `wecom-cli <service> <method> --page-count 3` | Auto-paginate up to 3 pages (NDJSON) |
| `wecom-cli <service> <method> --output result.json` | Write the response to a file |
| `wecom-cli <service> <method> --output-dir ./downloads` | Directory for downloaded files |
| `wecom-cli message aibot sessions list` | List the bot's chat sessions |
| `wecom-cli doc search --json '{"keywords":["daily"],"limit":10}'` | Search documents |
| `wecom-cli schema list` | List all service/method schemas |
| `wecom-cli schema get <service.resource.method>` | Show one method schema |
| `wecom-cli cache clear` | Clear the discovery cache (60 s TTL) |

Services include `message`, `mail`, `doc`, `sheet`, `smartsheet`, `smartpage`, `calendar`, `meeting`, `todo`, `disk`, `contact`, `media`, and `identity`. Method names are discovered online from the server, so rely on `--help` and `--schema` for the exact list.

## Examples

```bash
# 1. Install and authorize the smart bot (QR code creates and binds the bot)
npm install -g @wecom/cli
wecom-cli auth init

# 2. Confirm the bot is authorized
wecom-cli auth show --status

# 3. Discover services and tools available to this bot
wecom-cli --help
wecom-cli doc --help

# 4. Search docs — preview the request, then send it
wecom-cli doc search --json '{"keywords":["daily"],"limit":10}' --dry-run
wecom-cli doc search --json '{"keywords":["daily"],"limit":10}'

# 5. List the bot's chat sessions
wecom-cli message aibot sessions list

# 6. Paginate a large query and save it
wecom-cli doc search --json '{"keywords":["daily"],"limit":20}' --page-count 2 --output result.ndjson
```

## Troubleshooting

| Symptom / error | Cause and fix |
|------|------|
| `AuthError` / `unauthorized` | Run `wecom-cli auth init` (QR code) or `wecom-cli auth init --manual` with the Bot ID and Secret, then confirm with `wecom-cli auth show` |
| Token expired (`853004`) | Run `wecom-cli auth init` again to re-authorize the bot |
| Exit code `2` / usage error | Arguments do not match the method schema; check `wecom-cli <service> <method> --help` |
| Exit code `1` | Runtime error (network, auth, I/O, or backend business error); read the JSON `error.type`, `error.code`, and `error.message` printed to stdout |
| Some search tools are denied | Data-access scopes may need admin approval; an enterprise admin can whitelist members in Admin Console → Smart Zone → Smart Robot → Permission Management |
| `method not found` after a release | The service catalog is fetched online (60 s cache); run `wecom-cli cache clear` and retry |
| Output looks truncated | Use `--output <file>` or `--page-count <n>` and inspect the file |

## Related tools

- [opencli](https://opencli.online/docs/opencli/): browser automation CLI for any website
- [lark-cli](https://opencli.online/docs/lark-cli/): official Lark/Feishu CLI
- [dws](https://opencli.online/docs/dws/): official DingTalk Workspace CLI
- [weibo-cli](https://opencli.online/docs/weibo-cli/): official Weibo Open Platform CLI
- [tmeet](https://opencli.online/docs/tmeet/): official Tencent Meeting CLI
