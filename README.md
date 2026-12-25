# opencli 在线

- **线上站点：** [https://opencli.online](https://opencli.online)

## 项目简介

真实开源 CLI 工具目录与命令速查站：收录 24 个日常高频的开源命令行工具（jq、yq、ripgrep、fd、bat、eza、fzf、tmux、zoxide、starship、gh、git、lazygit、curl、httpie、rsync、cloudflared、docker、kubectl、wrangler、pnpm、uv、mise、nvm），每个工具独立一页，含安装命令、常用命令速查表、实用示例与常见报错，支持中英双语。

## 技术栈与部署

- **框架**：Astro 6 + Tailwind CSS + TypeScript，静态预渲染
- **部署**：Cloudflare Workers（Wrangler autoconfig，见 `wrangler.jsonc` 与 `astro.config.mjs` 的 `@astrojs/cloudflare` adapter）
- **内容**：`src/content/docs/zh/*.md` 与 `src/content/docs/en/*.md`，每篇一个工具
- **页面**：首页、工具文档页、About、Privacy Policy 均为中英双语（`/` 与 `/en/`）
- **广告与统计**：Google AdSense、Google Tag Manager 统一在 `src/layouts/BaseLayout.astro` 的 `<head>` 注入；`public/ads.txt` 为 AdSense 验证文件

## 内容 frontmatter 约定

```yaml
---
title: jq                 # 工具名
description: 一句话介绍
category: text            # text | terminal | git | network | cloud | runtime
order: 1                  # 目录与卡片排序
repo: https://github.com/jqlang/jq
---
```

## 本地开发

```bash
npm install
npm run dev      # 本地开发
npm run build    # 构建静态站点到 dist/
```

## 新增工具文档

1. 在 `src/content/docs/zh/` 与 `src/content/docs/en/` 各新增一个 `<tool>.md`，填写上述 frontmatter。
2. 结构建议：官方链接 → 概述 → 安装 → 常用命令速查 → 实用示例 → 常见报错与排查 → 相关工具。
3. 首页会自动按 `category` 分组并按 `order` 排序渲染，无需改页面代码。
