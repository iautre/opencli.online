---
title: tmeet
description: 腾讯会议官方 CLI（tmeet）：会议管理、录制与纪要、逐字稿、参会报告、通讯录检索，OAuth2 设备码登录，凭证 AES 加密，JSON 响应。
category: collab
order: 7
repo: https://github.com/TencentCloud/tencentmeeting-cli
---

## 官方与参考链接

| 类型 | 链接 |
|------|------|
| **开源仓库** | [github.com/TencentCloud/tencentmeeting-cli](https://github.com/TencentCloud/tencentmeeting-cli) |
| **npm 包** | [@tencentcloud/tmeet](https://www.npmjs.com/package/@tencentcloud/tmeet) |
| **完整命令参考** | [docs/command.md](https://github.com/TencentCloud/tencentmeeting-cli/blob/main/docs/command.md) |
| **英文 README** | [README_EN.md](https://github.com/TencentCloud/tencentmeeting-cli/blob/main/README_EN.md) |

## 概述

`tmeet` 是腾讯会议官方开源的命令行工具，MIT 协议，Go 编写。授权走腾讯会议开放平台 OAuth2 设备码流程，CLI 内不输入密码，凭证在本地使用 AES-256-GCM 加密保存。覆盖会议全流程：会议（创建、更新、取消、列表、搜索、受邀者管理）、录制（列表、下载地址、纪要、智能待办、逐字稿、段落定位、分享设置、参会人权限）、参会报告、通讯录检索、本地事件总线与问题排查日志。

所有数据命令使用统一响应信封：`{"ok":true,"code":0,"trace_id":"...","message":"success","data":{...}}`。成功写入 stdout；失败写入 stderr 且进程退出码非零。列表类命令可用 `--compact` 只保留关键字段，或 `--format json-pretty` 便于阅读。支持 macOS、Linux、Windows。npm 最新版本 1.1.5（2026-12-17）。

## 安装

| 步骤 | 命令 |
|------|------|
| 安装 CLI（npm） | `npm install -g @tencentcloud/tmeet` |
| 安装 CLI-SKILL | `npx skills add TencentCloud/tencentmeeting-cli -y -g` |
| 登录授权（OAuth2） | `tmeet auth login` |
| 登录但不自动打开浏览器 | `tmeet auth login --no-browser` |
| 查看登录状态 | `tmeet auth status` |
| 登出并清除凭证 | `tmeet auth logout` |
| 查看版本 | `tmeet -V` |

`tmeet auth login` 会尝试打开系统默认浏览器跳转到授权页，并轮询结果（超时 5 分钟）；加 `--no-browser` 则只打印授权 URL，由你在任意浏览器打开完成授权。配置默认存放在 `~/.tmeet/`（可用 `TMEET_CLI_CONFIG_DIR` 覆盖；加密数据目录用 `TMEET_CLI_DATA_DIR`）。

## 常用命令速查

| 命令组 | 子命令 |
|------|------|
| `auth` | `login`、`logout`、`status` |
| `meeting` | `create`、`update`、`cancel`、`get`、`list`、`list-ended`、`list-add`、`search`、`invitees-list`、`invitees-add`、`invitees-remove`、`invitees-replace` |
| `record` | `search`、`content`（`--action minutes\|todos\|transcript\|paragraphs\|timeline`）、`access`（`--action address\|sharing\|members\|settings\|participant-permission`）、`share-set`、`settings-set`、`permission-apply` |
| `report` | `participants`、`waiting-room-log`、`participants-export`、`job-result` |
| `contact` | `search`、`lookup-by-email`、`lookup-by-phone` |
| `minutes` | `search`、`get` |
| `control` | `call`、`kick`、`waiting-room` |
| `event` | `list`、`schema`、`consume`（NDJSON 流）、`status`、`stop` |
| `tshoot` | `log`（可选 `--upload`）、`feedback` |
| `app` / `update` | `get`、`set` / `check`、`get`、`set`、`run` |

高频用法：

| 命令 | 说明 |
|------|------|
| `tmeet meeting create --subject "周例会" --start "2026-04-10T10:00+08:00" --end "2026-04-10T11:00+08:00"` | 创建会议 |
| `tmeet meeting list` | 进行中/即将开始的会议 |
| `tmeet meeting list-ended --start "..." --end "..."` | 时间范围内已结束的会议 |
| `tmeet meeting get --meeting-id "..." --format json-pretty` | 查看会议详情 |
| `tmeet meeting cancel --meeting-id "..."` | 取消会议 |
| `tmeet record search --meeting-id "..." --compact` | 查询会议录制 |
| `tmeet record content --meeting-id "..." --action transcript` | 读取逐字稿 / 纪要 / 待办 / 段落 / 时间线 |
| `tmeet report participants --meeting-id "..."` | 参会人列表 |
| `tmeet contact search --help` | 查看通讯录检索参数 |
| `tmeet minutes search --help` | 搜索元宝笔记 |
| `--page-token` + `--page-size` | 游标分页（v1.0.5 起；`--page` / `--pos` / `--size` 已弃用） |
| `--format json\|json-pretty`、`--compact` | 全局输出格式与精简模式 |

所有时间参数均使用 ISO 8601 格式，例如 `2026-04-10T14:00+08:00`。

## 实用示例

```bash
# 1. 安装、安装 CLI-SKILL 并登录（OAuth2 设备码）
npm install -g @tencentcloud/tmeet
npx skills add TencentCloud/tencentmeeting-cli -y -g
tmeet auth login

# 2. 创建会议
tmeet meeting create \
  --subject "周例会" \
  --start "2026-04-10T10:00+08:00" \
  --end "2026-04-10T11:00+08:00"

# 3. 查询进行中/即将开始的会议与已结束会议
tmeet meeting list
tmeet meeting list-ended --start "2026-04-01T00:00+08:00" --end "2026-04-30T23:59+08:00"

# 4. 以缩进 JSON 查看会议详情
tmeet meeting get --meeting-id "6953553464429888300" --format json-pretty

# 5. 查询录制并读取逐字稿
tmeet record search --meeting-id "6953553464429888300" --compact
tmeet record content --meeting-id "6953553464429888300" --action transcript

# 6. 用 page token 翻页
tmeet record search --meeting-id "6953553464429888300" --page-size 30
tmeet record search --meeting-id "6953553464429888300" --page-size 30 --page-token "<next_page_token>"

# 7. 用完后登出
tmeet auth logout
```

## 常见报错与排查

| 现象 / 报错 | 原因与解决 |
|------|------|
| 响应 `"ok":false` | 查看 `code` 与 `message`：`1000` 参数错误、`1004` 未登录、`1008` 未知错误；失败信封写入 stderr 且退出码非零 |
| `auth login` 长时间等待或无浏览器打开 | 改用 `tmeet auth login --no-browser`，手动打开打印的授权 URL，并在 5 分钟内完成授权 |
| `record search` / `meeting list` 结果不全 | 用响应里的 `next_page_token` 配合 `--page-token` 翻页；`--page`、`--pos`、`--size` 自 v1.0.5 起已弃用 |
| 时间格式报错 | 所有时间参数都要求 ISO 8601，例如 `2026-04-10T10:00+08:00` |
| 输出太大，Agent 读不完 | 列表/查询类命令加 `--compact`；人工阅读用 `--format json-pretty` |
| 写操作没有生效 | `meeting cancel`、`record share-set`、`record settings-set`、`control kick` 等都是写操作，确认目标与账号权限（部分录制权限仅创建者可操作） |
| 事件流中断或重复 | 用 `tmeet event status` 查看状态，必要时重新 `tmeet event consume`，残留守护进程用 `tmeet event stop --force` 清理 |
| 怀疑凭证泄露 | 立即执行 `tmeet auth logout`；凭证在 `~/.tmeet/` 下加密存储 |
| 担心 AI Agent 权限过大 | 已授权的 Agent 以你的用户身份在 OAuth 授权范围内读取会议、录制、纪要与逐字稿；只授权给可信 Agent，用完登出 |

## 相关工具

- [wecom-cli](https://opencli.online/zh/docs/wecom-cli/)：企业微信官方 CLI，覆盖消息、文档、日程与会议
- [lark-cli](https://opencli.online/zh/docs/lark-cli/)：飞书官方命令行工具
- [dws](https://opencli.online/zh/docs/dws/)：钉钉官方 Workspace CLI
