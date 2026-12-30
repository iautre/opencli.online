---
title: ego-lite
description: Browser for people and AI agents to share — agents run tasks in isolated Spaces via the ego-browser skill.
category: browser
order: 2
repo: https://github.com/citrolabs/ego-lite
---

## Official links

| Type | Link |
|------|------|
| **GitHub repository** | [citrolabs/ego-lite](https://github.com/citrolabs/ego-lite) |
| **Download (macOS / Windows)** | [lite.ego.app](https://lite.ego.app/) |
| **Documentation** | [lite.ego.app/document](https://lite.ego.app/document/) |
| **Roadmap** | [lite.ego.app/roadmap](https://lite.ego.app/roadmap) |

## Overview

`ego lite` is not a classic terminal CLI: it is a Chromium-based desktop browser (macOS and Windows; Linux is on the roadmap) built for a person and AI agents to use **in parallel**. Each agent runs in its own isolated **Space** inside the same browser, so the agent never takes over your tabs or your mouse. On first launch it asks whether to migrate your Chrome data — logins, cookies, extensions, and bookmarks — so agents inherit your real signed-in sessions.

Agents connect through `ego-browser`, a skill and bridge that exposes browser actions as JavaScript functions the agent calls in code (`snapshot`, `fill`, `click`, `wait`, `navigate`, `capture`). Instead of a call-look-call loop, the agent writes one snippet that runs a multi-step task in a single pass. It works with any agent CLI — Claude Code, Codex, Cursor, or a custom one — and the repository is MIT-licensed (the browser itself is a separate free download). Browsing data stays on your device.

## Install

| Step | Command |
|------|------|
| Download the app | [lite.ego.app](https://lite.ego.app/) — macOS Apple Silicon / Intel, Windows x64 |
| Install only the `ego-browser` skill | `npx skills add citrolabs/ego-lite` (the first browser task walks you through installing the app) |
| Let an agent install it | Point the agent at `skills/ego-browser/references/install.md` in the repository |
| Print the version-matched guide | `ego-browser skill` |
| Upgrade | `ego-browser upgrade` |

## Common commands

| Command / tool | Description |
|------|------|
| `ego-browser skill` | Print the usage guide matching the installed ego lite version — run it before any browser task |
| `ego-browser upgrade` | Upgrade ego lite to the latest version |
| `npx skills add citrolabs/ego-lite` | Add the `ego-browser` skill to your agent's skills directory |
| `/ego-browser <task>` | Invoke the skill in an agent CLI such as Claude Code or Codex |
| `snapshot` | Turn the page into structured text the agent can read |
| `fill` / `click` | Act on elements in the page |
| `wait` / `navigate` | Wait for a state, or move to another URL |
| `capture` | Take a screenshot or capture page output |
| Spaces | One isolated workspace per agent or task; run several agents in parallel without tab conflicts |

## Examples

```bash
# 1. Install the skill (or download the app from lite.ego.app)
npx skills add citrolabs/ego-lite

# 2. The skill prints the guide that matches the installed browser version
ego-browser skill

# 3. In an agent CLI (Claude Code, Codex, ...), invoke the skill
#    with a plain-language task — it runs in its own Space
#    /ego-browser follow @ego_lite on x.com for me

# 4. After an upgrade, refresh the guide
ego-browser upgrade
ego-browser skill
```

## Troubleshooting

| Symptom / error | Cause and fix |
|------|------|
| `ego-browser: command not found` | The ego lite app is not installed; follow `skills/ego-browser/references/install.md` or download it from lite.ego.app |
| `skill` is an unknown command | The app is older than the skill; upgrade ego lite, then run `ego-browser skill` again |
| Skill output looks truncated | The guide ends with `[ego-browser:skill] end of guide`; if it is missing, save the output to a temp file and read the rest |
| Agent forgets the guide after compaction | Run `ego-browser skill` again after the conversation is summarized |
| Sites are not signed in | On first launch, accept migrating Chrome data (logins, cookies, extensions, bookmarks) |
| Linux install fails | ego lite supports macOS and Windows; Linux is on the roadmap |
| Clearing cookies or storage breaks other sessions | Read `references/clearing-state.md` first — some clears affect the whole browser profile |

## Related tools

- [agent-browser](https://opencli.online/docs/agent-browser/): browser automation CLI for AI agents
- [opencli](https://opencli.online/docs/opencli/): browser automation CLI for AI agents
- [m365](https://opencli.online/docs/m365/): CLI for Microsoft 365 workloads
