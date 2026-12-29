---
title: rsync
description: Incremental file sync and backup standard — local/SSH mirrors, exclude rules, and hard-link snapshots.
category: network
order: 16
repo: https://github.com/RsyncProject/rsync
---

## Official links

| Type | Link |
|------|------|
| **Website** | [rsync.samba.org](https://rsync.samba.org/) |
| **Repository** | [github.com/RsyncProject/rsync](https://github.com/RsyncProject/rsync) |
| **Man page** | [rsync.samba.org/ftp/rsync/rsync.html](https://rsync.samba.org/ftp/rsync/rsync.html) |

## Overview

`rsync` transfers only the differences between source and destination, making it the de facto tool for server deploys, directory mirroring, and incremental backups. It works locally or over SSH, `--delete` keeps both sides identical, and `--link-dest` enables space-efficient snapshots.

## Install

| Platform | Command |
|------|------|
| macOS (Homebrew) | `brew install rsync` (system also ships an older version) |
| Debian / Ubuntu | `sudo apt-get install -y rsync` |
| Fedora | `sudo dnf install -y rsync` |
| Arch Linux | `sudo pacman -S rsync` |
| Windows | Use inside WSL or Git Bash, or install cwRsync |

## Common commands

| Command | Description |
|------|------|
| `rsync -av src/ dest/` | Recursive sync preserving permissions, times, etc. |
| `rsync -avh --progress src/ dest/` | Human-readable sizes with progress |
| `rsync -avn --delete src/ dest/` | Dry run: show what would be deleted |
| `rsync -av --delete src/ dest/` | Mirror sync and delete extra files (dry run first) |
| `rsync -avz src/ user@host:/path/` | Sync over SSH with compression |
| `rsync -av -e "ssh -p 2222 -i ~/.ssh/id_ed25519" src/ host:/dest/` | Custom SSH port and key |
| `rsync -av --exclude 'node_modules' --exclude '.git' src/ dest/` | Exclude directories |
| `rsync -av --exclude-from=.rsyncignore src/ dest/` | Read excludes from a file |
| `rsync -av --include='*.json' --exclude='*' src/ dest/` | Whitelist: include must precede exclude |
| `rsync -av --checksum src/ dest/` | Compare checksums instead of time + size |
| `rsync -av --bwlimit=2m src/ dest/` | Limit bandwidth to 2 MB/s |
| `rsync -avP src/ dest/` | `--partial --progress`: resumable transfers |
| `rsync -av --backup --backup-dir=/backup/old src/ dest/` | Move replaced/deleted files into a backup dir |
| `rsync -av --link-dest=/backup/latest src/ /backup/2026-12-25/` | Hard-link snapshot sharing unchanged data |
| `rsync -avL src/ dest/` | Dereference symlinks |
| `rsync -av --stats src/ dest/` | Print a transfer summary |
| `rsync -av --list-only src/` | List files without copying |
| `rsync -av --max-delete=100 --delete src/ dest/` | Cap deletions per run to avoid disasters |

> **Trailing slash matters**: `src/` copies the *contents* of the directory, while `src` copies the directory *itself* (creating `dest/src/`).

## Examples

```bash
# 1. Deploy a static site (dry run first, then apply)
rsync -avn --delete dist/ user@server:/var/www/opencli/
rsync -avz --delete dist/ user@server:/var/www/opencli/

# 2. Local sync with exclusions
rsync -avh --progress \
  --exclude '.git' \
  --exclude 'node_modules' \
  --exclude '.DS_Store' \
  ./ ~/backup/opencli/

# 3. Daily hard-link snapshot backup
#!/usr/bin/env bash
set -euo pipefail
SRC=/data/
DEST="/backup/$(date +%F)/"
LATEST=/backup/latest
rsync -av --delete --link-dest="$LATEST" "$SRC" "$DEST"
ln -sfn "$DEST" "$LATEST"

# 4. Pull only log files from a server
rsync -avh --include='*.log' --exclude='*' user@host:/var/log/app/ ./logs/

# 5. Custom SSH port and key
rsync -av -e "ssh -p 2222 -i ~/.ssh/id_ed25519" ./dist/ deploy@203.0.113.10:/srv/app/
```

## Troubleshooting

| Symptom / error | Cause and fix |
|-------------|------------|
| Extra `src` directory appears in destination | Trailing slash semantics inverted: `src/` for contents, `src` to copy the folder |
| `--delete` removed important files | Always dry-run with `-n`; cap with `--max-delete`; keep a `--backup --backup-dir` copy |
| `Permission denied` or ownership not preserved | Non-root cannot chown; add `--no-owner --no-group`, or run with sudo / a user that owns the destination |
| `rsync: command not found` on remote | rsync missing on the server; install it or use `--rsync-path="sudo rsync"` |
| Same size but content still stale | Default heuristic is size + mtime; add `--checksum` |
| Slow sync | Add `-z` on slow links, exclude large directories, tune `--bwlimit`; local copies may prefer `--whole-file` |
| Symlinks became regular file copies | `-L` dereferences links; omit it and keep `-a` |
| SSH connection fails | Specify port/key with `-e "ssh -p PORT -i KEY"`; verify with a plain `ssh` first |

## Related tools

- `rclone`: cloud/object storage sync (S3, R2…)
- `scp` / `sftp`: one-off remote copies
- `unison`: bidirectional sync
- [curl](https://opencli.online/docs/curl/): transfer single files over HTTP(S)
- [cloudflared](https://opencli.online/docs/cloudflared/): reach remote hosts without a public IP