---
title: agent-browser
description: Browser automation CLI for AI agents — snapshot pages into refs, then click, fill, and read in short shell calls.
category: browser
order: 1
repo: https://github.com/vercel-labs/agent-browser
---

## Official links

| Type | Link |
|------|------|
| **GitHub repository** | [vercel-labs/agent-browser](https://github.com/vercel-labs/agent-browser) |
| **Documentation** | [agent-browser.dev](https://agent-browser.dev) |
| **npm package** | [agent-browser](https://www.npmjs.com/package/agent-browser) |
| **Agent skill** | [skills.sh/vercel-labs/agent-browser](https://skills.sh/vercel-labs/agent-browser) |

## Overview

`agent-browser` is a native Rust CLI from Vercel Labs (Apache-2.0) that gives an AI agent a browser it drives one short command at a time. The loop is: `open` a page, take a `snapshot` that returns compact text with a ref such as `@e1` for each element, act on that ref (`click`, `fill`, ...), then read the page again to verify. The browser stays open between commands through a background daemon, so each step is a separate shell call.

A few behaviors matter when automating:

- Refs describe the page **at the time of the snapshot**. After navigation or any DOM change, take a new snapshot before using refs again.
- CSS selectors, text, XPath, and semantic locators also work, e.g. `agent-browser find role button click --name "Submit"`.
- A click fails (instead of reporting success) when the target is hidden, disabled, outside the viewport, or covered by another element such as a consent banner.
- Each `--session` gets its own daemon and browser. By default the daemon closes a headless browser and exits after one hour without commands.
- Chrome for Testing is the default browser; you can attach to a running Chrome with `--cdp` / `--auto-connect`, pick another engine with `--engine` (Lightpanda, Obscura), or use a cloud browser provider (Browserbase, Browserless, Browser Use, Kernel, AgentCore).

The CLI ships version-matched skills (`agent-browser skills get core`) and an MCP server (`agent-browser mcp`).

## Install

| Step | Command |
|------|------|
| Install via npm (macOS, Linux, Windows) | `npm install -g agent-browser` then `agent-browser install` |
| Install via Homebrew | `brew install agent-browser` then `agent-browser install` |
| Run without installing | `npx agent-browser open example.com` |
| Linux system libraries | `agent-browser install --with-deps` |
| Load the agent skill | `npx skills add vercel-labs/agent-browser` |
| Print the core skill guide | `agent-browser skills get core` |

## Common commands

| Command | Description |
|------|------|
| `agent-browser open <url>` | Open a page in the current session |
| `agent-browser snapshot -i` | Compact page text; `-i` lists interactive elements with refs like `@e1` |
| `agent-browser click @e1` | Click the element referenced by the last snapshot |
| `agent-browser fill @e2 "text"` | Fill an input by ref |
| `agent-browser get url` | Read the current URL after an action |
| `agent-browser find role button click --name "Submit"` | Semantic locator instead of a ref |
| `agent-browser wait` | Wait for a condition (`agent-browser wait --help`) |
| `agent-browser screenshot` / `agent-browser pdf` | Capture the page |
| `agent-browser close` | Close the browser and its daemon |
| `agent-browser --session <name> ...` | Run with an isolated daemon and browser |
| `agent-browser skills get core` | Print the guide for the installed CLI version |
| `agent-browser mcp` | Start an MCP server over stdio |

## Examples

```bash
# 1. Install once, then open a page
npm install -g agent-browser
agent-browser install

# 2. The core agent loop: read -> act -> verify
agent-browser open example.com
agent-browser snapshot -i
agent-browser click @e1
agent-browser get url
agent-browser close

# 3. Fill a form and submit with a semantic locator
agent-browser open https://example.com/signup
agent-browser find role button click --name "Submit"

# 4. Isolate parallel tasks in separate sessions
agent-browser --session scraper open https://news.ycombinator.com
agent-browser --session scraper snapshot -i

# 5. Give the agent the full command reference
agent-browser skills get core --ref commands
```

## Troubleshooting

| Symptom / error | Cause and fix |
|------|------|
| Click fails or the ref is not found | Refs are only valid for the page state at snapshot time; run `snapshot` again after navigation or a DOM change |
| Click fails although the element exists | It may be hidden, disabled, outside the viewport, or covered by a consent banner; dismiss the overlay, re-snapshot, and retry |
| Browser is missing on first run | Run `agent-browser install` (Linux: `agent-browser install --with-deps`) |
| Need an already signed-in browser | Attach with `--cdp` / `--auto-connect` to a running Chrome, or configure session persistence; a fresh headless profile has no logins |
| Parallel agents fight over one browser | Give each task its own `--session <name>`; each session has its own daemon and browser |
| Leftover browser process | Run `agent-browser close`; idle daemons exit after one hour |
| Command syntax unknown | `agent-browser skills get core --ref commands` or `agent-browser <command> --help` |
| Headless detection or slow model output | Use the snapshot text (not screenshots) when a text model is driving; screenshots are optional |

## Related tools

- [ego-lite](https://opencli.online/docs/ego-lite/): browser for humans and AI agents to share, with isolated Spaces
- [opencli](https://opencli.online/docs/opencli/): browser automation CLI for AI agents
- [curl](https://opencli.online/docs/curl/): plain HTTP requests when no browser is needed
