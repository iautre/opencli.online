---
title: ego-lite
description: 为人和 AI Agent 共用设计的浏览器：Agent 通过 ego-browser 技能在独立 Space 里写代码完成任务。
category: browser
order: 2
repo: https://github.com/citrolabs/ego-lite
---

## 官方与参考链接

| 类型 | 链接 |
|------|------|
| **GitHub 仓库** | [citrolabs/ego-lite](https://github.com/citrolabs/ego-lite) |
| **下载（macOS / Windows）** | [lite.ego.app](https://lite.ego.app/) |
| **官方文档** | [lite.ego.app/document](https://lite.ego.app/document/) |
| **路线图** | [lite.ego.app/roadmap](https://lite.ego.app/roadmap) |

## 概述

`ego lite` 不是传统的终端 CLI：它是一款基于 Chromium 的桌面浏览器（支持 macOS 与 Windows，Linux 在路线图中），为人与 AI Agent **并行**使用而设计。每个 Agent 在同一个浏览器里有独立的 **Space**，不会占用你的标签页或鼠标。首次启动时会询问是否迁移 Chrome 数据——登录态、Cookie、扩展与书签——这样 Agent 能直接使用你真实的已登录会话。

Agent 通过 `ego-browser` 连接：它是一份技能加桥接层，把浏览器操作暴露为 JavaScript 函数，Agent 在代码里直接调用（`snapshot`、`fill`、`click`、`wait`、`navigate`、`capture`）。Agent 写一段代码就能一口气完成多步任务，而不是「调两条命令、看一下结果、再调两条」。它兼容任意 Agent CLI（Claude Code、Codex、Cursor 或自建的）；仓库内容采用 MIT 协议，浏览器本体是单独提供的免费下载。浏览数据保留在本地。

## 安装

| 步骤 | 命令 |
|------|------|
| 下载应用 | [lite.ego.app](https://lite.ego.app/)——macOS Apple Silicon / Intel、Windows x64 |
| 只安装 `ego-browser` 技能 | `npx skills add citrolabs/ego-lite`（首次执行浏览器任务时会引导安装应用） |
| 让 Agent 自己安装 | 让 Agent 阅读仓库中的 `skills/ego-browser/references/install.md` |
| 输出匹配版本的使用指南 | `ego-browser skill` |
| 升级 | `ego-browser upgrade` |

## 常用命令速查

| 命令 / 工具 | 说明 |
|------|------|
| `ego-browser skill` | 输出与当前 ego lite 版本匹配的使用指南，执行浏览器任务前先运行 |
| `ego-browser upgrade` | 升级 ego lite 到最新版本 |
| `npx skills add citrolabs/ego-lite` | 把 `ego-browser` 技能安装到 Agent 的技能目录 |
| `/ego-browser <任务>` | 在 Claude Code、Codex 等 Agent CLI 中触发技能 |
| `snapshot` | 把页面转为 Agent 可读的结构化文本 |
| `fill` / `click` | 对页面元素进行填写与点击 |
| `wait` / `navigate` | 等待状态或跳转到其他 URL |
| `capture` | 截图或捕获页面输出 |
| Space | 每个 Agent 或任务一个隔离工作区；多个 Agent 并行互不抢标签页 |

## 实用示例

```bash
# 1. 安装技能（或从 lite.ego.app 下载应用）
npx skills add citrolabs/ego-lite

# 2. 技能输出与当前浏览器版本匹配的指南
ego-browser skill

# 3. 在 Agent CLI（Claude Code、Codex 等）中直接下达任务，
#    Agent 会在自己的 Space 里执行：
#    /ego-browser follow @ego_lite on x.com for me

# 4. 升级后重新加载指南
ego-browser upgrade
ego-browser skill
```

## 常见报错与排查

| 现象 / 报错 | 原因与解决 |
|------|------|
| `ego-browser: command not found` | 尚未安装 ego lite 应用；按 `skills/ego-browser/references/install.md` 安装，或从 lite.ego.app 下载 |
| `skill` 是未知命令 | 应用版本比技能旧；升级 ego lite 后重新运行 `ego-browser skill` |
| 技能输出看起来被截断 | 指南以 `[ego-browser:skill] end of guide` 结尾；若缺少该行，把输出保存到临时文件并读取剩余部分 |
| 对话被压缩后 Agent 忘了指南 | 重新运行 `ego-browser skill` |
| 目标站点没有登录态 | 首次启动时同意迁移 Chrome 数据（登录态、Cookie、扩展、书签） |
| Linux 安装失败 | ego lite 目前支持 macOS 与 Windows，Linux 在路线图中 |
| 清理 Cookie 或存储后其他会话失效 | 先阅读 `references/clearing-state.md`——部分清理会作用于整个浏览器配置 |

## 相关工具

- [agent-browser](https://opencli.online/zh/docs/agent-browser/)：面向 AI Agent 的浏览器自动化 CLI
- [opencli](https://opencli.online/zh/docs/opencli/)：面向 AI Agent 的浏览器自动化 CLI
- [m365](https://opencli.online/zh/docs/m365/)：微软 365 工作负载命令行工具
