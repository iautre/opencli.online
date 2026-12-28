---
title: douyin-open-cli
description: 抖音开放平台官方 CLI：作品查询、站内搜索、上传投稿、评论互动、观看历史与 AI 分身，扫码登录、JSON 输出、自带 Agent Skill。
category: collab
order: 6
repo: https://developer.open-douyin.com/forum/synthesize/post/6b11b48ad8bbe09fad62690b
---

## 官方与参考链接

| 类型 | 链接 |
|------|------|
| **官方公告** | [抖音开放平台 — 抖音 CLI 上线](https://developer.open-douyin.com/forum/synthesize/post/6b11b48ad8bbe09fad62690b) |
| **安装指南** | [douyin-open-cli-installation-guide.md](https://lf-aihub.douyinpic.com/obj/developer/douyin-open-cli/douyin-open-cli-installation-guide.md) |
| **抖音开放平台** | [open.douyin.com](https://open.douyin.com/) |
| **版本接口** | [open.douyin.com/api/douyin/v1/cli/version/](https://open.douyin.com/api/douyin/v1/cli/version/) |

## 概述

`douyin-open-cli` 是抖音开放平台官方推出的命令行工具。授权走抖音自己的 OAuth：用抖音 App 扫描二维码并确认，**登录凭证有效期为 1 天**。所有命令在 stdout 返回 JSON，既为 AI Agent 也为人工操作设计；安装时会附带一份 Agent Skill 到 `~/.agents/skills/douyin-open-cli/`，安装指南明确让 Agent 按需读取其中的子命令参考。

它包含 9 个模块、约 37 条子命令：作品（`video`）、站内搜索（`search`）、上传与投稿（`video upload` / `video publish`）、评论（`comment`）、个人资料与收藏（`user`）、观看与搜索历史（`history`）、AI 分身（`avatar`）、自建 Agent 分身（`high-code-avatar`），以及 `auth` 与 `self update`。其中 `video text` 直接返回平台侧的官方逐字稿，`video publish` 可挂封面、标题与话题直接投稿发布，写入类操作必须带 `--yes` 确认。

当前限制：仅支持**抖音个人账号**（不支持企业号），一次只绑定一个扫码授权账号；支持 macOS、Linux、Windows 的 Intel/AMD 与 ARM64，不需要 Node.js，也不需要管理员权限。

## 安装

**macOS / Linux**——官方安装脚本（CLI 装到 `~/.local/bin/douyin-open-cli`，Skill 装到 `~/.agents/skills/douyin-open-cli/`）：

```sh
tmp_dir="$(mktemp -d)"
curl --fail --location --proto '=https' --proto-redir '=https' \
  'https://lf-aihub.douyinpic.com/obj/developer/douyin-open-cli/install.sh' \
  --output "$tmp_dir/install.sh" &&
sh "$tmp_dir/install.sh"
```

**Windows**——在 PowerShell 中运行安装脚本（无需管理员权限）：

```powershell
$installer = Join-Path $env:TEMP "douyin-open-cli-install.ps1"
Invoke-WebRequest -UseBasicParsing `
  "https://lf-aihub.douyinpic.com/obj/developer/douyin-open-cli/install.ps1" `
  -OutFile $installer
powershell.exe -NoProfile -ExecutionPolicy Bypass -File $installer -AddToPath
```

| 步骤 | 命令 |
|------|------|
| 把 CLI 加入 PATH（macOS / Linux） | `export PATH="$HOME/.local/bin:$PATH"` |
| 扫码登录（阻塞） | `douyin-open-cli auth login` |
| Agent 非阻塞登录（第 1 步：出码） | `douyin-open-cli auth login --begin` |
| Agent 非阻塞登录（第 2 步：完成） | `douyin-open-cli auth login --complete` |
| 查看登录状态 | `douyin-open-cli auth status` |
| 退出登录 | `douyin-open-cli auth logout` |
| 检查更新 | `douyin-open-cli self update --check` |
| 更新（macOS / Linux） | `douyin-open-cli self update` |

安装脚本支持 `--bin-dir` 与 `--skills-dir` 自定义安装位置。官方指南也写明：下载包与校验文件来自同一 CDN，校验不能独立证明来源可信，执行前请自行确认脚本内容。

## 常用命令速查

| 命令 | 说明 |
|------|------|
| `douyin-open-cli -h` | 列出全部模块 |
| `douyin-open-cli <module> -h` | 列出某个模块的子命令，例如 `video -h` |
| `douyin-open-cli <module> <subcommand> -h` | 查看单个子命令的参数 |
| `douyin-open-cli video list --count 10` | 列出已发布作品 |
| `douyin-open-cli video text ...` | 获取视频的官方逐字稿（口播文本） |
| `douyin-open-cli video upload ...` / `video publish ...` | 上传素材并发布；写入操作需要 `--yes` |
| `douyin-open-cli comment ...` | 拉取评论并回复 |
| `douyin-open-cli search ...` | 搜索视频、图文与用户 |
| `douyin-open-cli user ...` | 账号资料、粉丝数、收藏与点赞 |
| `douyin-open-cli history ...` | 观看历史、直播历史、历史评论与搜索词 |
| `douyin-open-cli avatar ...` / `high-code-avatar ...` | AI 分身管理与自建 Agent 打包 |
| `--dry-run` | 预览写操作请求，不实际发送 |
| `--yes` | 写入类操作必须带的确认参数 |

**模块一览**（具体子命令以 `<module> -h` 或随包 Skill 为准）：`video`（list / get / text / upload / upload-image / publish）、`search`（video、image-text、users、vision）、`comment`（list、回复、create、reply）、`user`（profile、follower-count、favorites、likes）、`history`（video、live、comment、search）、`avatar`（AI 分身）、`high-code-avatar`（自建 Agent 分身）、`auth`、`self update`。

## 实用示例

```bash
# 1. 安装（macOS / Linux）并扫码登录（先执行「安装」一节的脚本）
export PATH="$HOME/.local/bin:$PATH"
douyin-open-cli auth login
douyin-open-cli auth status

# 2. AI Agent 使用的非阻塞登录流程
douyin-open-cli auth login --begin     # 返回 qr_image_path，把 PNG 展示给用户扫码
# 用户确认后执行：
douyin-open-cli auth login --complete

# 3. 调用前先看帮助
douyin-open-cli -h
douyin-open-cli video -h
douyin-open-cli video list -h

# 4. 以 JSON 拉取自己的作品
douyin-open-cli video list --count 10

# 5. 写操作先预览，再确认执行
douyin-open-cli video publish --help
douyin-open-cli video publish ... --dry-run
douyin-open-cli video publish ... --yes
```

Windows 下复杂的 JSON 请求体建议保存为无 BOM 的 UTF-8 文件，再用 `--data '@C:\path\request.json'` 传入；不要照搬 Bash 的反斜杠续行写法。

## 常见报错与排查

| 现象 / 报错 | 原因与解决 |
|------|------|
| 安装后提示 `command not found` | 把 `~/.local/bin` 加入 PATH（`export PATH="$HOME/.local/bin:$PATH"`，并写入 `.zshrc` / `.bashrc`）；Windows 需重开终端与 Agent |
| `auth login --complete` 返回 `pending` | 用户还没扫完码；按响应里的 `retry_after_seconds` 等待后重新执行 `--complete` |
| 二维码过期 | 重新执行 `douyin-open-cli auth login`（或 `--begin`）生成新码 |
| 命令突然报鉴权失败 | 登录凭证有效期 1 天，重新执行 `douyin-open-cli auth login` 扫码授权 |
| 无法登录或账号不支持 | 仅支持抖音个人账号，不支持企业号；同一时间只能绑定一个扫码授权账号 |
| 写入命令被拒绝 | 写入类操作需要用户确认并传入 `--yes`，建议先用 `--dry-run` 预览 |
| Windows 执行 `self update` 失败 | Windows 暂不支持自升级；重新下载最新 `install.ps1` 后执行 `-Force -AddToPath`（手动安装则重新下载 ZIP） |
| Windows 报 `AUTH_DEVICE_UNAVAILABLE` | 本机 PC 设备身份（DID/IID）注册失败；换受支持的平台重试，或在抖音开放平台论坛反馈 |
| 更新提示混进输出 | 升级提示只写到 stderr，stdout 始终是业务 JSON，解析时只读 stdout |
| 登录后权限过多 | 登录会申请本版本的全部默认权限（含发布与历史记录）；可在抖音 App「设置 → 授权管理」中撤销授权 |
| PowerShell 安装脚本被执行策略拦截 | 不要修改组织执行策略；改用官方指南里的手动 ZIP 安装（含 SHA-256 校验） |

## 相关工具

- [weibo-cli](https://opencli.online/zh/docs/weibo-cli/)：微博开放平台官方 CLI
- [opencli](https://opencli.online/zh/docs/opencli/)：通用浏览器自动化 CLI
- [lark-cli](https://opencli.online/zh/docs/lark-cli/)：飞书官方命令行工具
