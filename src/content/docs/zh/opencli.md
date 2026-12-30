---
title: opencli
description: 开源浏览器自动化 CLI：把网站变成确定性的命令行，内置 176 个站点适配器，并为 AI Agent 提供通用浏览器操作原语。
category: collab
order: 1
repo: https://opencli.info/
---

## 官方与参考链接

| 类型 | 链接 |
|------|------|
| **官网** | [opencli.info](https://opencli.info/) |
| **开源仓库** | [github.com/jackwener/OpenCLI](https://github.com/jackwener/OpenCLI) |
| **npm 包** | [@jackwener/opencli](https://www.npmjs.com/package/@jackwener/opencli) |
| **快速上手** | [opencli.info/docs/zh/guide/getting-started](https://opencli.info/docs/zh/guide/getting-started.html) |
| **给 LLM 的完整文档** | [opencli.info/llms-full.txt](https://opencli.info/llms-full.txt) |

## 概述

`opencli` 是一个开源（Apache-2.0）的浏览器自动化 CLI，把网站变成确定性的命令行。它通过 OpenCLI 浏览器扩展（Browser Bridge）和本地守护进程复用你已登录的 Chrome，不需要导出 Cookie，命令执行时不消耗大模型 Token。除了内置 176 个站点适配器，`opencli browser` 还能对任意网页执行打开、读取状态、点击、填写、提取等操作，`opencli adapter` 则用于为尚未覆盖的站点搭建可复用的适配器。

## 安装

| 步骤 | 命令 |
|------|------|
| 安装 CLI（Node.js 20.18.1+） | `npm install -g @jackwener/opencli` |
| 安装浏览器扩展 | 在 Chrome 应用商店安装 “OpenCLI” 扩展，或直接使用 opencli.info/download 的桌面端 |
| 检查环境 | `opencli doctor` |
| 安装 Agent Skills（可选） | `npx skills add jackwener/opencli` |

## 常用命令速查

| 命令 | 说明 |
|------|------|
| `opencli list` | 列出所有已注册的适配器与命令 |
| `opencli list --site bilibili` | 查看单个站点的命令列表 |
| `opencli doctor` | 检查 CLI、浏览器扩展与浏览器的连接状态 |
| `opencli bilibili hot --limit 5` | 获取 B 站热门榜 |
| `opencli zhihu search "AI Agent"` | 搜索知乎 |
| `opencli xiaohongshu search "咖啡"` | 搜索小红书 |
| `opencli reddit search "cli tools"` | 搜索 Reddit |
| `opencli hackernews top` | Hacker News 热门 |
| `opencli twitter trending` | Twitter/X 热门话题 |
| `opencli browser open https://example.com --session work` | 在命名会话中打开网页 |
| `opencli browser state --session work` | 读取该会话的页面状态 |
| `opencli browser close --session work` | 关闭会话 |
| `opencli adapter init demo/hello` | 新建本地适配器骨架 |
| `opencli adapter check demo/hello` | 校验适配器定义 |
| `opencli adapter test demo/hello` | 运行并测试适配器 |
| `opencli plugin install github:user/repo` | 安装社区插件 |
| `opencli <command> --help -f json` | 输出机器可读的命令帮助 |

## 实用示例

```bash
# 1. 检查 CLI、扩展与 Chrome 连接是否正常
opencli doctor

# 2. 先看某个站点适配器能做什么
opencli list --site zhihu
opencli zhihu search "AI Agent"

# 3. 运行结构化适配器命令
opencli bilibili hot --limit 5

# 4. 不写适配器，直接用浏览器原语操作任意页面
opencli browser open https://example.com --session work
opencli browser state --session work
opencli browser close --session work

# 5. 安装 Skills，让 AI Agent 自动写适配器并操作浏览器
npx skills add jackwener/opencli
```

## 常见报错与排查

| 现象 / 报错 | 原因与解决 |
|------|------|
| `opencli: command not found` | 全局 npm bin 目录不在 PATH 中，或 Node.js 低于 20.18.1；重新执行 `npm install -g @jackwener/opencli` |
| `opencli doctor` 提示浏览器未连接 | 安装并启用 OpenCLI 浏览器扩展，保持 Chrome 已登录，再运行 `opencli doctor` |
| 适配器返回登录页或空数据 | 先在 Chrome 里登录该网站——OpenCLI 复用现有 Chrome 会话，而不是导出的 Cookie |
| 网站改版后适配器失效 | 先运行 `opencli adapter check <site>/<cmd>`，再安装 `opencli-autofix` skill 让 Agent 修复 |
| 浏览器会话一直开着 | 用 `opencli browser close --session <name>` 显式关闭 |
| 脚本解析输出 | 成功时输出 `{ "ok": true, "data": ... }`，失败时输出 `{ "ok": false, "error": ... }` 并返回非零退出码 |

## 相关工具

- [lark-cli](https://opencli.online/zh/docs/lark-cli/)：飞书官方命令行工具
- [dws](https://opencli.online/zh/docs/dws/)：钉钉官方 Workspace CLI
- [wecom-cli](https://opencli.online/zh/docs/wecom-cli/)：企业微信官方 CLI
- [douyin-open-cli](https://opencli.online/zh/docs/douyin-open-cli/)：抖音开放平台官方 CLI
- [agent-browser](https://opencli.online/zh/docs/agent-browser/)：面向 AI Agent 的浏览器自动化 CLI
- [ego-lite](https://opencli.online/zh/docs/ego-lite/)：人与 AI Agent 共用的浏览器
