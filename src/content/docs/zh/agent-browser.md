---
title: agent-browser
description: 面向 AI Agent 的浏览器自动化 CLI：snapshot 输出带 ref 的页面文本，用短命令点击、填写与读取页面。
category: browser
order: 1
repo: https://github.com/vercel-labs/agent-browser
---

## 官方与参考链接

| 类型 | 链接 |
|------|------|
| **GitHub 仓库** | [vercel-labs/agent-browser](https://github.com/vercel-labs/agent-browser) |
| **官方文档** | [agent-browser.dev](https://agent-browser.dev) |
| **npm 包** | [agent-browser](https://www.npmjs.com/package/agent-browser) |
| **Agent 技能** | [skills.sh/vercel-labs/agent-browser](https://skills.sh/vercel-labs/agent-browser) |

## 概述

`agent-browser` 是 Vercel Labs 推出的原生 Rust CLI（Apache-2.0），给 AI Agent 一个可以逐条短命令驱动的浏览器。核心循环是：`open` 打开页面 → `snapshot` 返回紧凑文本，每个元素带 `@e1` 这样的 ref → 按 ref 操作（`click`、`fill` 等）→ 再读页面确认结果。后台 daemon 让浏览器在命令之间保持打开，因此每一步都是独立的 shell 调用。

自动化时有几点行为需要知道：

- ref 只描述**快照时刻**的页面。页面导航或 DOM 变化后，必须重新 `snapshot` 再使用 ref。
- 也支持 CSS 选择器、文本、XPath 与语义定位，例如 `agent-browser find role button click --name "Submit"`。
- 目标隐藏、禁用、不在视口内，或被 consent banner 等元素遮挡时，点击会直接失败而不是误报成功。
- 每个 `--session` 拥有独立的 daemon 与浏览器；默认情况下无命令 1 小时后会关闭 headless 浏览器并退出。
- 默认使用 Chrome for Testing；也可用 `--cdp` / `--auto-connect` 连接已运行的 Chrome，用 `--engine` 切换 Lightpanda / Obscura，或接入云浏览器（Browserbase、Browserless、Browser Use、Kernel、AgentCore）。

CLI 自带与版本匹配的技能（`agent-browser skills get core`）以及 MCP 服务（`agent-browser mcp`）。

## 安装

| 步骤 | 命令 |
|------|------|
| 通过 npm 安装（macOS、Linux、Windows） | `npm install -g agent-browser`，再执行 `agent-browser install` |
| 通过 Homebrew 安装 | `brew install agent-browser`，再执行 `agent-browser install` |
| 免安装运行 | `npx agent-browser open example.com` |
| Linux 系统依赖 | `agent-browser install --with-deps` |
| 安装 Agent 技能 | `npx skills add vercel-labs/agent-browser` |
| 输出核心技能指南 | `agent-browser skills get core` |

## 常用命令速查

| 命令 | 说明 |
|------|------|
| `agent-browser open <url>` | 在当前会话打开页面 |
| `agent-browser snapshot -i` | 输出页面紧凑文本；`-i` 只列可交互元素及 `@e1` 形式 ref |
| `agent-browser click @e1` | 点击上一次 snapshot 中的 ref |
| `agent-browser fill @e2 "text"` | 按 ref 填写输入框 |
| `agent-browser get url` | 操作后读取当前 URL |
| `agent-browser find role button click --name "Submit"` | 用语义定位替代 ref |
| `agent-browser wait` | 等待某个条件（`agent-browser wait --help`） |
| `agent-browser screenshot` / `agent-browser pdf` | 截屏或导出 PDF |
| `agent-browser close` | 关闭浏览器与 daemon |
| `agent-browser --session <name> ...` | 使用独立 daemon 与浏览器运行 |
| `agent-browser skills get core` | 输出与当前 CLI 版本匹配的技能指南 |
| `agent-browser mcp` | 通过 stdio 启动 MCP 服务 |

## 实用示例

```bash
# 1. 安装一次，然后打开页面
npm install -g agent-browser
agent-browser install

# 2. 核心 Agent 循环：读取 -> 操作 -> 验证
agent-browser open example.com
agent-browser snapshot -i
agent-browser click @e1
agent-browser get url
agent-browser close

# 3. 用语义定位提交表单
agent-browser open https://example.com/signup
agent-browser find role button click --name "Submit"

# 4. 用独立会话隔离并行任务
agent-browser --session scraper open https://news.ycombinator.com
agent-browser --session scraper snapshot -i

# 5. 给 Agent 完整命令参考
agent-browser skills get core --ref commands
```

## 常见报错与排查

| 现象 / 报错 | 原因与解决 |
|------|------|
| 点击失败或找不到 ref | ref 只在 snapshot 时刻有效；导航或 DOM 变化后重新执行 `snapshot` |
| 元素明明存在但点击失败 | 可能被隐藏、禁用、在视口外，或被 consent banner 等遮挡；先关闭遮挡元素，重新 snapshot 后重试 |
| 首次运行提示缺少浏览器 | 执行 `agent-browser install`（Linux 加 `--with-deps`） |
| 需要已登录的浏览器状态 | 用 `--cdp` / `--auto-connect` 连接正在运行的 Chrome，或配置会话持久化；全新 headless 配置没有登录态 |
| 多个 Agent 抢占同一个浏览器 | 给每个任务单独的 `--session <name>`，各自拥有独立 daemon 与浏览器 |
| 残留浏览器进程 | 执行 `agent-browser close`；空闲 daemon 会在 1 小时后退出 |
| 记不住命令参数 | 运行 `agent-browser skills get core --ref commands` 或 `agent-browser <command> --help` |
| 文本模型识别慢或页面结构复杂 | 优先让文本模型读 snapshot 文本而不是截图；截图按需使用 |

## 相关工具

- [ego-lite](https://opencli.online/zh/docs/ego-lite/)：人与 AI Agent 共用的浏览器，提供独立 Space
- [opencli](https://opencli.online/zh/docs/opencli/)：面向 AI Agent 的浏览器自动化 CLI
- [curl](https://opencli.online/zh/docs/curl/)：不需要浏览器时直接发 HTTP 请求
