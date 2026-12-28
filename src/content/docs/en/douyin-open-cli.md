---
title: douyin-open-cli
description: Official Douyin Open Platform CLI for your works, search, uploads and publishing, comments, watch history, and AI avatars — QR login, JSON output, bundled Agent Skill.
category: collab
order: 6
repo: https://developer.open-douyin.com/forum/synthesize/post/6b11b48ad8bbe09fad62690b
---

## Official links

| Type | Link |
|------|------|
| **Official announcement** | [Douyin Open Platform — Douyin CLI is live](https://developer.open-douyin.com/forum/synthesize/post/6b11b48ad8bbe09fad62690b) |
| **Installation guide** | [douyin-open-cli-installation-guide.md](https://lf-aihub.douyinpic.com/obj/developer/douyin-open-cli/douyin-open-cli-installation-guide.md) |
| **Open platform** | [open.douyin.com](https://open.douyin.com/) |
| **Version endpoint** | [open.douyin.com/api/douyin/v1/cli/version/](https://open.douyin.com/api/douyin/v1/cli/version/) |

## Overview

`douyin-open-cli` is the official command-line tool from Douyin Open Platform. It authorizes through Douyin's own OAuth: scan a QR code with the Douyin app and confirm, and the login is valid for **1 day**. All commands return JSON on stdout and are designed for AI agents as much as for humans; a bundled Agent Skill is installed to `~/.agents/skills/douyin-open-cli/`, and the guide tells agents to read its subcommand reference on demand.

It covers 9 modules and roughly 37 subcommands: works (`video`), site-wide search (`search`), uploads and publishing (`video upload` / `video publish`), comments (`comment`), profile and favorites (`user`), watch and search history (`history`), AI avatars (`avatar`), custom agents (`high-code-avatar`), plus `auth` and `self update`. The `video text` subcommand returns the platform's own official transcript of a video, and `video publish` uploads and publishes a video end to end with `--yes` confirmation.

Current limitations: only **personal Douyin accounts** are supported (business or enterprise accounts are not), one authorized account at a time, and support targets macOS, Linux, and Windows on Intel/AMD and ARM64. No Node.js and no administrator rights are required.

## Install

**macOS / Linux** — official install script (installs the CLI to `~/.local/bin/douyin-open-cli` and the Skill to `~/.agents/skills/douyin-open-cli/`):

```sh
tmp_dir="$(mktemp -d)"
curl --fail --location --proto '=https' --proto-redir '=https' \
  'https://lf-aihub.douyinpic.com/obj/developer/douyin-open-cli/install.sh' \
  --output "$tmp_dir/install.sh" &&
sh "$tmp_dir/install.sh"
```

**Windows** — run the PowerShell installer (no administrator rights needed):

```powershell
$installer = Join-Path $env:TEMP "douyin-open-cli-install.ps1"
Invoke-WebRequest -UseBasicParsing `
  "https://lf-aihub.douyinpic.com/obj/developer/douyin-open-cli/install.ps1" `
  -OutFile $installer
powershell.exe -NoProfile -ExecutionPolicy Bypass -File $installer -AddToPath
```

| Step | Command |
|------|------|
| Add CLI to PATH (macOS / Linux) | `export PATH="$HOME/.local/bin:$PATH"` |
| Login (QR code, blocking) | `douyin-open-cli auth login` |
| Login for agents (step 1: show QR) | `douyin-open-cli auth login --begin` |
| Login for agents (step 2: finish) | `douyin-open-cli auth login --complete` |
| Check login status | `douyin-open-cli auth status` |
| Log out | `douyin-open-cli auth logout` |
| Check for updates | `douyin-open-cli self update --check` |
| Update (macOS / Linux) | `douyin-open-cli self update` |

The installer accepts `--bin-dir` and `--skills-dir` to change install locations. The guide itself notes that download and checksum come from the same CDN, so checksums do not independently prove the source is trustworthy — review the script before running it.

## Common commands

| Command | Description |
|------|------|
| `douyin-open-cli -h` | List all modules |
| `douyin-open-cli <module> -h` | List subcommands of a module, e.g. `video -h` |
| `douyin-open-cli <module> <subcommand> -h` | Show flags and inputs for one subcommand |
| `douyin-open-cli video list --count 10` | List your published works |
| `douyin-open-cli video text ...` | Fetch the official transcript (spoken text) of a video |
| `douyin-open-cli video upload ...` / `video publish ...` | Upload media and publish; write operations need `--yes` |
| `douyin-open-cli comment ...` | Read comments and reply to viewers |
| `douyin-open-cli search ...` | Search videos, image-text posts, and users |
| `douyin-open-cli user ...` | Profile, follower count, favorites, likes |
| `douyin-open-cli history ...` | Watch history, live history, past comments, search terms |
| `douyin-open-cli avatar ...` / `high-code-avatar ...` | AI avatar management and custom agent packaging |
| `--dry-run` | Preview a write request without sending it |
| `--yes` | Required confirmation for write operations |

**Modules at a glance** (run `<module> -h` or read the bundled Skill for the exact current subcommands): `video` (list / get / text / upload / upload-image / publish), `search` (video, image-text, users, vision), `comment` (list, replies, create, reply), `user` (profile, follower count, favorites, likes), `history` (video, live, comment, search), `avatar` (AI avatar), `high-code-avatar` (self-built agent), `auth`, and `self update`.

## Examples

```bash
# 1. Install (macOS / Linux) and log in by scanning the QR code
#    Run the install script from the Install section first, then:
export PATH="$HOME/.local/bin:$PATH"
douyin-open-cli auth login
douyin-open-cli auth status

# 2. Non-blocking login flow for an AI agent
douyin-open-cli auth login --begin     # returns qr_image_path; show the PNG to the user
# after the user confirms the scan:
douyin-open-cli auth login --complete

# 3. Explore commands before calling them
douyin-open-cli -h
douyin-open-cli video -h
douyin-open-cli video list -h

# 4. Read your works as JSON
douyin-open-cli video list --count 10

# 5. Preview a write request before it is sent (then confirm with --yes)
douyin-open-cli video publish --help
douyin-open-cli video publish ... --dry-run
douyin-open-cli video publish ... --yes
```

On Windows, complex JSON payloads should be saved in a UTF-8 file without a BOM and passed as `--data '@C:\path\request.json'`; do not copy Bash `\` line continuations.

## Troubleshooting

| Symptom / error | Cause and fix |
|------|------|
| `command not found` after install | Add `~/.local/bin` to PATH (`export PATH="$HOME/.local/bin:$PATH"`, persist it in `.zshrc` / `.bashrc`); on Windows reopen the terminal and agent |
| `auth login --complete` returns `pending` | The user has not finished scanning; wait `retry_after_seconds` from the response and run `--complete` again |
| QR code expired | Run `douyin-open-cli auth login` (or `--begin`) again to generate a new code |
| Commands suddenly fail with auth errors | The login is valid for 1 day; run `douyin-open-cli auth login` to re-authorize |
| Login rejected or account unsupported | Only personal Douyin accounts are supported; enterprise accounts and multiple simultaneous accounts are not |
| Write command refused | Write operations need explicit user confirmation and `--yes`; preview first with `--dry-run` |
| `self update` fails on Windows | Windows does not support self-update; re-run `install.ps1 -Force -AddToPath` (or re-download the ZIP for manual installs) |
| `AUTH_DEVICE_UNAVAILABLE` on Windows | The PC device identity (DID/IID) could not be registered; retry on a supported platform or report it on the Douyin Open Platform forum |
| Update notice mixed into output | Upgrade notices go to stderr; stdout stays pure business JSON, so parse stdout only |
| Too many permissions after login | Login requests all default permissions of the release, including publishing and history; revoke the authorization in the Douyin app under Settings → Authorization management |
| PowerShell installer blocked by policy | Do not change the organization's execution policy; use the manual ZIP install from the official guide, which verifies SHA-256 |

## Related tools

- [weibo-cli](https://opencli.online/docs/weibo-cli/): official Weibo Open Platform CLI
- [opencli](https://opencli.online/docs/opencli/): browser automation CLI for any website
- [lark-cli](https://opencli.online/docs/lark-cli/): official Lark/Feishu CLI
