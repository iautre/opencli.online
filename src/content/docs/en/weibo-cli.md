---
title: weibo-cli
description: Official Weibo Open Platform CLI for publishing, engagement, search, hot trends, and analytics — 60+ API capabilities with OAuth login and a built-in readiness check.
category: collab
order: 5
repo: https://open.weibo.com/cli/
---

## Official links

| Type | Link |
|------|------|
| **Official CLI portal** | [open.weibo.com/cli](https://open.weibo.com/cli/) |
| **User manual** | [open.weibo.com/cli/manual](https://open.weibo.com/cli/manual) |
| **npm package** | [@weibo-ai/weibo-cli](https://www.npmjs.com/package/@weibo-ai/weibo-cli) |
| **Weibo Open Platform** | [open.weibo.com](https://open.weibo.com/) |

## Overview

`weibo-cli` is the official command-line tool from Weibo Open Platform. It packages 60+ API capabilities — content publishing, user engagement, full-site search, hot trends, and statistics — as terminal commands that both humans and AI agents can call. Authentication is OAuth: run the login command in a desktop terminal to open a browser, or use the device-code flow on SSH, remote machines, and containers.

Before calling any API you must complete two steps in the Open Platform console: finish **developer verification** (scan a QR code with the Weibo app and pass the face check), then either claim the **free 7-day trial service** or buy a **credit package** under "My services". Without verification the console does not expose CLI authorization or purchase entries. Run `weibo-cli doctor` at any time to see whether verification, the service plan, and the login state are all ready.

The platform command catalog is fetched online, so available commands and parameters follow your current plan and the live catalog (with a `catalog_version`, also exposed via ETag / `X-Commands-Version`). Use `commands list` and `commands show` instead of guessing.

## Install

| Step | Command |
|------|------|
| Install via npm (Node.js 18+) | `npm install -g @weibo-ai/weibo-cli` |
| Install via script | `curl -fsSL https://open.weibo.com/cli/install.sh \| bash` |
| Check the version | `weibo-cli version` |
| Log in (browser, desktop) | `weibo-cli auth login` |
| Log in (device code, SSH / container) | `weibo-cli auth login --device` |
| Confirm the current identity | `weibo-cli auth whoami` |
| Check prerequisites | `weibo-cli doctor` |

## Common commands

| Command | Description |
|------|------|
| `weibo-cli --help` | List top-level commands |
| `weibo-cli doctor` | Check developer verification, service / credit status, and login state |
| `weibo-cli me --output table` | Show account, balance, developer verification, and current plan |
| `weibo-cli auth login` / `auth login --device` | OAuth login (browser or device code) |
| `weibo-cli auth whoami` | Show the authorized Weibo identity |
| `weibo-cli commands list --available` | List platform commands available to the current account / plan |
| `weibo-cli commands show <command>` | Show a command's parameters, required fields, and available plans — e.g. `users show/biz` |
| `weibo-cli statuses user_timeline/biz --count 20 --output json` | Run a platform command with structured output |
| `--output json` / `--output table` | Choose JSON (default for scripts) or a human-readable table |

Platform commands are addressed as `resource action` (or `resource action/scope`, as printed by `commands show`). Each command in the catalog carries `schema_version`, `price_type`, and `pricing`; tiered pricing (`billing_type=3`) shows the lowest tier as `price_per_unit`, with full tiers in `pricing.rules`. Calls consume the trial quota or credits of your current service.

## Examples

```bash
# 1. Install and log in (use --device on SSH, remote hosts, or containers)
npm install -g @weibo-ai/weibo-cli
weibo-cli auth login
weibo-cli auth whoami

# 2. Check that verification, service plan, and login are all ready
weibo-cli doctor

# 3. See the account, remaining balance, and current plan
weibo-cli me --output table

# 4. Discover what the current plan can call
weibo-cli commands list --available
weibo-cli commands show users show/biz

# 5. Run a command with JSON output for scripts or agents
weibo-cli statuses user_timeline/biz --count 20 --output json
```

## Troubleshooting

| Symptom / error | Cause and fix |
|------|------|
| `doctor` says verification or service is not ready | Complete developer verification in the console with the Weibo app (face scan), then claim the 7-day trial or buy a credit package under "My services" |
| No CLI authorization entry in the console | Verification has not passed yet; the console only opens trial claims, purchases, and "Device authorization" after verification |
| API calls fail with permission or plan errors | The command is not included in your current plan or the quota is exhausted; check `weibo-cli me` and `weibo-cli commands list --available` |
| `auth login` cannot open a browser | Use `weibo-cli auth login --device`; a human still has to confirm the device code in a browser — it is not an unattended login |
| A command is missing or its parameters changed | The catalog is served online; run `weibo-cli commands list --available` and `weibo-cli commands show <command>` again |
| Publishing AI-generated posts | The CLI requires declaring the AI-generated attribute when publishing; the system then adds the AI label. Unlabeled posts are the publisher's responsibility |
| Token leakage risk | Never commit access / refresh tokens or debug output to a repository, and never paste them into public chats |

## Related tools

- [lark-cli](https://opencli.online/docs/lark-cli/): official Lark/Feishu CLI
- [dws](https://opencli.online/docs/dws/): official DingTalk Workspace CLI
- [wecom-cli](https://opencli.online/docs/wecom-cli/): official WeCom CLI
