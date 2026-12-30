---
title: opencli
description: Open-source browser automation CLI turning websites into deterministic commands — 176 site adapters for AI agents.
category: collab
order: 1
repo: https://opencli.info/
---

## Official links

| Type | Link |
|------|------|
| **Website** | [opencli.info](https://opencli.info/) |
| **Repository** | [github.com/jackwener/OpenCLI](https://github.com/jackwener/OpenCLI) |
| **npm package** | [@jackwener/opencli](https://www.npmjs.com/package/@jackwener/opencli) |
| **Getting started** | [opencli.info/docs/guide/getting-started](https://opencli.info/docs/guide/getting-started.html) |
| **Full docs for LLMs** | [opencli.info/llms-full.txt](https://opencli.info/llms-full.txt) |

## Overview

`opencli` is an open-source (Apache-2.0) browser automation CLI that turns websites into deterministic commands. It drives your already logged-in Chrome through the OpenCLI Browser Bridge extension and a local daemon, so no cookies are exported and no LLM tokens are spent while commands run. Besides 176 built-in site adapters, `opencli browser` can open, inspect, click, fill, and extract from any page, and `opencli adapter` scaffolds reusable adapters for sites that are not covered yet.

## Install

| Step | Command |
|------|------|
| CLI (Node.js 20.18.1+) | `npm install -g @jackwener/opencli` |
| Browser Bridge | Install the "OpenCLI" extension from the Chrome Web Store, or use the desktop app at opencli.info/download |
| Verify setup | `opencli doctor` |
| Agent skills (optional) | `npx skills add jackwener/opencli` |

## Common commands

| Command | Description |
|------|------|
| `opencli list` | List every registered adapter and command |
| `opencli list --site bilibili` | List commands for one site |
| `opencli doctor` | Check CLI, extension, and browser connectivity |
| `opencli bilibili hot --limit 5` | Fetch the Bilibili hot list |
| `opencli zhihu search "AI Agent"` | Search Zhihu |
| `opencli xiaohongshu search "coffee"` | Search Xiaohongshu |
| `opencli reddit search "cli tools"` | Search Reddit |
| `opencli hackernews top` | Top Hacker News stories |
| `opencli twitter trending` | Twitter/X trending topics |
| `opencli browser open https://example.com --session work` | Open a page in a named browser session |
| `opencli browser state --session work` | Read the state of that session |
| `opencli browser close --session work` | Close the session |
| `opencli adapter init demo/hello` | Scaffold a local adapter |
| `opencli adapter check demo/hello` | Validate the adapter definition |
| `opencli adapter test demo/hello` | Run and test the adapter |
| `opencli plugin install github:user/repo` | Install a community plugin |
| `opencli <command> --help -f json` | Machine-readable help for a command |

## Examples

```bash
# 1. Verify the CLI, extension, and Chrome connection
opencli doctor

# 2. Discover what a site adapter can do before using it
opencli list --site zhihu
opencli zhihu search "AI Agent"

# 3. Run a structured adapter command
opencli bilibili hot --limit 5

# 4. Drive an arbitrary page with browser primitives (no adapter needed)
opencli browser open https://example.com --session work
opencli browser state --session work
opencli browser close --session work

# 5. Install the skills so an AI agent can author adapters and drive the browser
npx skills add jackwener/opencli
```

## Troubleshooting

| Symptom / error | Cause and fix |
|------|------|
| `opencli: command not found` | The global npm bin directory is not on PATH, or Node.js is older than 20.18.1; reinstall with `npm install -g @jackwener/opencli` |
| `opencli doctor` reports the browser is not connected | Install and enable the OpenCLI Browser Bridge extension, sign in to Chrome, then rerun `opencli doctor` |
| Adapter returns login pages or empty data | Log in to the site in Chrome first — OpenCLI reuses the existing Chrome session instead of exported cookies |
| Adapter stopped working after a site redesign | Run `opencli adapter check <site>/<cmd>`, or install the `opencli-autofix` skill so an agent can repair it |
| A browser session stays open | Close it explicitly with `opencli browser close --session <name>` |
| Scripting the output | Successful commands print `{ "ok": true, "data": ... }`; failures print `{ "ok": false, "error": ... }` and exit non-zero |

## Related tools

- [lark-cli](https://opencli.online/docs/lark-cli/): official Lark/Feishu CLI
- [dws](https://opencli.online/docs/dws/): official DingTalk Workspace CLI
- [wecom-cli](https://opencli.online/docs/wecom-cli/): official WeCom CLI
- [douyin-open-cli](https://opencli.online/docs/douyin-open-cli/): official Douyin Open Platform CLI
- [agent-browser](https://opencli.online/docs/agent-browser/): browser automation CLI for AI agents
- [ego-lite](https://opencli.online/docs/ego-lite/): browsers for humans and AI agents to share
