---
title: wrangler
description: Cloudflare Workers 官方 CLI：本地开发、部署、版本回滚、日志与 KV / D1 / R2 管理。
category: cloud
order: 20
repo: https://github.com/cloudflare/workers-sdk
---

## 官方与参考链接

| 类型 | 链接 |
|------|------|
| **官方文档** | [developers.cloudflare.com/workers/wrangler](https://developers.cloudflare.com/workers/wrangler/) |
| **开源仓库** | [github.com/cloudflare/workers-sdk](https://github.com/cloudflare/workers-sdk) |

## 概述

`wrangler` 是 Cloudflare Workers 的命令行工具，负责本地开发模拟、构建打包、上传部署、版本管理与回滚，以及创建和管理 KV、D1、R2 等绑定资源。新建项目推荐 `npm create cloudflare@latest`，已有项目通常在开发依赖中安装 `wrangler` 并用 `npx wrangler` 调用。

## 安装

| 场景 | 命令 |
|------|------|
| 全局安装 | `npm install -g wrangler` |
| 项目内（推荐，版本固定） | `npm install -D wrangler` |
| pnpm 项目 | `pnpm add -D wrangler` |
| 不安装临时使用 | `npx wrangler@latest --version` |

## 常用命令速查

| 命令 | 说明 |
|------|------|
| `npx wrangler login` | 浏览器 OAuth 登录 Cloudflare 账号 |
| `npx wrangler whoami` | 查看当前登录账号与权限 |
| `npx wrangler dev` | 本地启动 Workers 运行时进行开发 |
| `npx wrangler dev --port 8788` | 指定本地端口 |
| `npx wrangler deploy` | 构建并部署到 Cloudflare |
| `npx wrangler deploy --dry-run --outdir dist` | 只打包不部署，检查产物 |
| `npx wrangler versions upload` | 上传新版本但不切换流量 |
| `npx wrangler deployments list` | 查看部署与版本列表 |
| `npx wrangler deployments status` | 查看当前流量分配 |
| `npx wrangler rollback` | 回滚到上一个版本 |
| `npx wrangler tail` | 实时查看线上 Worker 日志 |
| `npx wrangler tail --format pretty` | 格式化输出日志 |
| `npx wrangler types` | 根据配置生成 `worker-configuration.d.ts` 绑定类型 |
| `npx wrangler secret put API_TOKEN` | 设置 Worker Secret（交互输入） |
| `npx wrangler secret list` | 列出 Secret 名称 |
| `npx wrangler secret delete API_TOKEN` | 删除 Secret |
| `npx wrangler kv namespace create MY_KV` | 创建 KV 命名空间 |
| `npx wrangler r2 bucket create my-bucket` | 创建 R2 存储桶 |
| `npx wrangler r2 object put my-bucket/hello.txt --file=./hello.txt` | 上传文件到 R2 |
| `npx wrangler d1 create my-db` | 创建 D1 数据库 |
| `npx wrangler d1 execute my-db --local --command "SELECT 1"` | 本地执行 SQL |
| `npx wrangler d1 migrations apply my-db --remote` | 远程应用迁移 |
| `npx wrangler pages deploy ./dist --project-name=my-site` | 部署到 Cloudflare Pages 项目 |

## 配置示例 `wrangler.jsonc`

以静态站点 + 静态资源绑定为例：

```jsonc
{
	"name": "opencli-online",
	"compatibility_date": "2026-04-03",
	"main": "@astrojs/cloudflare/entrypoints/server",
	"assets": {
		"directory": "./dist",
		"binding": "ASSETS"
	},
	"observability": { "enabled": true },
	"vars": {
		"SITE_NAME": "opencli.online"
	}
}
```

- `compatibility_date`：运行时行为日期，升级或需要新特性时调整，必要时配合 `compatibility_flags`。
- `vars`：非敏感环境变量；敏感值用 `wrangler secret put` 写入。
- 本地开发需要的机密可写在 `.dev.vars`（**不要提交到 Git**）。
- 多环境可使用 `env.<name>` 配置块（如 `env.staging`）。

## 实用示例

```bash
# 1. 本地开发
npx wrangler dev

# 2. 部署并观察线上日志
npx wrangler deploy
npx wrangler tail --format pretty

# 3. 在 CI 中非交互部署
CLOUDFLARE_API_TOKEN="$CF_API_TOKEN" \
CLOUDFLARE_ACCOUNT_ID="$CF_ACCOUNT_ID" \
npx wrangler deploy

# 4. 通过管道写入 Secret
printf '%s' "$API_TOKEN" | npx wrangler secret put API_TOKEN

# 5. 出问题时快速回滚并确认
npx wrangler deployments list
npx wrangler rollback

# 6. 检查打包产物与绑定类型
npx wrangler deploy --dry-run --outdir dist
npx wrangler types
```

## 常见报错与排查

| 现象 / 报错 | 原因与解决 |
|-------------|------------|
| `You are not authenticated` | 运行 `npx wrangler login`；CI 中设置 `CLOUDFLARE_API_TOKEN` |
| `More than one account available` / 找不到账号 | `npx wrangler whoami` 查看账号，设置 `CLOUDFLARE_ACCOUNT_ID` 指定 |
| `Authentication error [code: 10000]` | API Token 权限不足或已过期；重新生成并至少包含 Workers 编辑与账号读取权限 |
| 部署成功但访问 404 | `assets.directory` 指向错误、构建产物缺失，或路由规则未匹配 |
| 本地 `dev` 端口被占用 | 换端口：`npx wrangler dev --port 8788` |
| 本地读不到 Secret | 本地使用 `.dev.vars` 文件，且确认未被 `.gitignore` 漏掉而提交 |
| 部署时构建失败 | Cloudflare 侧执行的构建命令失败；先在本地跑通 `npm run build` 并检查日志 |
| 运行时特性不可用 | 调整 `compatibility_date`，必要时在 `compatibility_flags` 启用对应开关 |

## 相关工具

- [cloudflared](https://opencli.online/zh/docs/cloudflared/)：Cloudflare Tunnel
- [pnpm](https://opencli.online/zh/docs/pnpm/)：安装与管理 wrangler 依赖
- `npm create cloudflare@latest`：新建 Workers 项目脚手架
