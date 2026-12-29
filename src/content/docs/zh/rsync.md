---
title: rsync
description: 增量文件同步与备份的标准工具：本地 / SSH 远程镜像、排除规则与硬链快照。
category: network
order: 16
repo: https://github.com/RsyncProject/rsync
---

## 官方与参考链接

| 类型 | 链接 |
|------|------|
| **官方网站** | [rsync.samba.org](https://rsync.samba.org/) |
| **开源仓库** | [github.com/RsyncProject/rsync](https://github.com/RsyncProject/rsync) |
| **man 手册** | [rsync.samba.org/ftp/rsync/rsync.html](https://rsync.samba.org/ftp/rsync/rsync.html) |

## 概述

`rsync` 通过差异算法只传输变化的文件片段，是服务器部署、目录镜像和增量备份的事实标准。它既能在本地复制，也能通过 SSH 在远程之间同步，配合 `--delete` 可保持两端完全一致，配合 `--link-dest` 能做省空间的快照备份。

## 安装

| 平台 | 命令 |
|------|------|
| macOS（Homebrew） | `brew install rsync`（系统自带旧版本） |
| Debian / Ubuntu | `sudo apt-get install -y rsync` |
| Fedora | `sudo dnf install -y rsync` |
| Arch Linux | `sudo pacman -S rsync` |
| Windows | 在 WSL、Git Bash 中使用，或安装 cwRsync |

## 常用命令速查

| 命令 | 说明 |
|------|------|
| `rsync -av src/ dest/` | 递归同步并保留权限、时间等元数据 |
| `rsync -avh --progress src/ dest/` | 人性化大小并显示进度 |
| `rsync -avn --delete src/ dest/` | 演练：只显示将被删除的项，不改动文件 |
| `rsync -av --delete src/ dest/` | 镜像同步，删除目标端多余文件（先 `-n` 演练） |
| `rsync -avz src/ user@host:/path/` | 通过 SSH 传输并压缩 |
| `rsync -av -e "ssh -p 2222 -i ~/.ssh/id_ed25519" src/ host:/dest/` | 指定 SSH 端口与私钥 |
| `rsync -av --exclude 'node_modules' --exclude '.git' src/ dest/` | 排除多个目录 |
| `rsync -av --exclude-from=.rsyncignore src/ dest/` | 从文件读取排除规则 |
| `rsync -av --include='*.json' --exclude='*' src/ dest/` | 白名单：include 必须写在 exclude 之前 |
| `rsync -av --checksum src/ dest/` | 用校验和判断差异（而非时间 + 大小） |
| `rsync -av --bwlimit=2m src/ dest/` | 限制带宽 2 MB/s |
| `rsync -avP src/ dest/` | 等于 `--partial --progress`，中断后可续传 |
| `rsync -av --backup --backup-dir=/backup/old src/ dest/` | 被覆盖或删除的文件备份到指定目录 |
| `rsync -av --link-dest=/backup/latest src/ /backup/2026-12-25/` | 硬链增量备份：未变文件共享数据块 |
| `rsync -avL src/ dest/` | 跟随符号链接复制目标内容 |
| `rsync -av --stats src/ dest/` | 结束时输出传输统计 |
| `rsync -av --list-only src/` | 只列出文件清单，不复制 |
| `rsync -av --max-delete=100 --delete src/ dest/` | 限制单次最多删除 100 个文件（防误删） |

> **尾部斜杠很关键**：`src/` 表示“复制目录里的内容”，`src` 表示“复制目录本身”，会在目标下生成 `dest/src/`。

## 实用示例

```bash
# 1. 部署静态站点（先演练，确认删除列表无误再执行）
rsync -avn --delete dist/ user@server:/var/www/opencli/
rsync -avz --delete dist/ user@server:/var/www/opencli/

# 2. 排除本地依赖与日常同步
rsync -avh --progress \
  --exclude '.git' \
  --exclude 'node_modules' \
  --exclude '.DS_Store' \
  ./ ~/backup/opencli/

# 3. 用硬链做每日快照备份（未改动的文件不重复占空间）
#!/usr/bin/env bash
set -euo pipefail
SRC=/data/
DEST="/backup/$(date +%F)/"
LATEST=/backup/latest
rsync -av --delete --link-dest="$LATEST" "$SRC" "$DEST"
ln -sfn "$DEST" "$LATEST"

# 4. 只从服务器拉取日志文件
rsync -avh --include='*.log' --exclude='*' user@host:/var/log/app/ ./logs/

# 5. 指定的 SSH 端口与密钥同步
rsync -av -e "ssh -p 2222 -i ~/.ssh/id_ed25519" ./dist/ deploy@203.0.113.10:/srv/app/
```

## 常见报错与排查

| 现象 / 报错 | 原因与解决 |
|-------------|------------|
| 目标目录多出一层 `src` | 尾部斜杠语义用反了：同步内容用 `src/`，复制目录本身用 `src` |
| `--delete` 删掉了不该删的文件 | 永远先 `-n` 演练；加 `--max-delete` 限流；用 `--backup --backup-dir` 留底 |
| `Permission denied` 或无法保留属主 | 普通用户无法设置 owner/group：加 `--no-owner --no-group`，或用 root / sudo |
| `rsync: command not found`（远程） | 远程主机没装 rsync；安装它，或用 `--rsync-path="sudo rsync"` |
| 两边大小一样但内容没同步 | 默认按“大小 + 修改时间”判断；加 `--checksum` 强制校验内容 |
| 同步速度慢 | 慢链路上加 `-z`；排除大目录；`--bwlimit` 视情况调整；本地同步可加 `--whole-file` |
| 符号链接变成普通文件副本 | 用了 `-L` 跟随链接；去掉 `-L`，保留 `-a` 默认的链接保留 |
| SSH 连接失败或端口不对 | 用 `-e "ssh -p 端口 -i 私钥"` 指定；先用 `ssh` 手动验证连通性 |

## 相关工具

- `rclone`：对象存储（S3、R2 等）同步
- `scp` / `sftp`：一次性远程复制
- `unison`：双向同步
- [curl](https://opencli.online/zh/docs/curl/)：通过 HTTP(S) 传输单个文件
- [cloudflared](https://opencli.online/zh/docs/cloudflared/)：无公网 IP 时连接远端主机