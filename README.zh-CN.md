# OpenCLI Online（中文文档）

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![线上站点](https://img.shields.io/badge/site-opencli.online-0f766e)](https://opencli.online)
[![English README](https://img.shields.io/badge/English-README.md-0f766e)](./README.md)

真实开源 CLI 工具目录与命令速查站，静态构建、中英双语。

- **线上站点（英文默认）：** [https://opencli.online](https://opencli.online)
- **中文站点：** [https://opencli.online/zh/](https://opencli.online/zh/)
- **English README (primary):** [README.md](./README.md)
- **源码：** [github.com/iautre/opencli.online](https://github.com/iautre/opencli.online)，采用 [MIT 开源协议](./LICENSE)

> 本文件是中文版说明；英文版 `README.md` 为主文档，内容更新以英文版为准。

## 项目简介

OpenCLI Online 收录 **36 个持续维护的真实开源命令行与自动化工具**，每个工具独立一页，内容包括：

- 一句话定义：这个工具是什么、适合什么场景
- 官方链接（仓库、官方文档、在线演练场等）
- macOS / Linux / Windows / 容器安装命令
- 常用命令速查表
- 可直接复制的实用示例
- 常见报错与排查表
- 相关工具链接，以及上一篇 / 下一篇导航

站点完全静态预渲染，提供**英文**（默认语言，站点根路径）与**中文**（`/zh/`）两个版本。

## 收录工具

| 分类 | 工具 |
| --- | --- |
| 文本与数据 | [jq](https://github.com/jqlang/jq)、[yq](https://github.com/mikefarah/yq)、[ripgrep](https://github.com/BurntSushi/ripgrep)、[fd](https://github.com/sharkdp/fd)、[bat](https://github.com/sharkdp/bat)、[eza](https://github.com/eza-community/eza) |
| 终端效率 | [fzf](https://github.com/junegunn/fzf)、[tmux](https://github.com/tmux/tmux)、[zoxide](https://github.com/ajeetdsouza/zoxide)、[starship](https://github.com/starship/starship) |
| Git 与协作 | [gh](https://github.com/cli/cli)、[git](https://git-scm.com/)、[lazygit](https://github.com/jesseduffield/lazygit) |
| 网络与传输 | [curl](https://curl.se/)、[httpie](https://github.com/httpie/cli)、[rsync](https://rsync.samba.org/)、[cloudflared](https://github.com/cloudflare/cloudflared) |
| 容器与云 | [docker](https://docs.docker.com/)、[kubectl](https://kubernetes.io/docs/reference/kubectl/)、[wrangler](https://github.com/cloudflare/workers-sdk) |
| 运行时与包管理 | [pnpm](https://github.com/pnpm/pnpm)、[uv](https://github.com/astral-sh/uv)、[mise](https://github.com/jdx/mise)、[nvm](https://github.com/nvm-sh/nvm) |
| 办公协作与 AI Agent | [opencli](https://opencli.info/)、[lark-cli](https://open.feishu.cn/)、[dws](https://open.dingtalk.com/)、[wecom-cli](https://open.work.weixin.qq.com/help2/pc/21676)、[weibo-cli](https://open.weibo.com/cli/)、[douyin-open-cli](https://developer.open-douyin.com/forum/synthesize/post/6b11b48ad8bbe09fad62690b)、[tmeet](https://github.com/TencentCloud/tencentmeeting-cli)、[gwscli](https://developers.google.com/workspace/guides/workspace-cli)、[jira-cli](https://github.com/ankitpokhrel/jira-cli)、[m365](https://github.com/pnp/cli-microsoft365) |
| 浏览器自动化 | [agent-browser](https://github.com/vercel-labs/agent-browser)、[ego-lite](https://github.com/citrolabs/ego-lite) |

## 站点结构

| 路由 | 说明 |
| --- | --- |
| `/` | 英文首页：按分类分组的 36 张工具卡片 + 常见问题 |
| `/zh/` | 中文首页 |
| `/docs/<tool>/` | 英文工具文档（36 篇） |
| `/zh/docs/<tool>/` | 中文工具文档（36 篇） |
| `/about/`、`/zh/about/` | 站点定位、收录范围、内容来源、免责声明 |
| `/privacy/`、`/zh/privacy/` | 数据、Cookie、广告与统计说明 |
| `/404.html` | 自定义 404 页（`noindex`） |
| `/sitemap-index.xml` | 带 `hreflang` 与 `lastmod` 的 XML 站点地图 |
| `/robots.txt` | 爬虫规则，显式放行搜索引擎与 AI 爬虫 |
| `/llms.txt` | 面向 LLM / 答案引擎的紧凑 Markdown 索引 |
| `/llms-full.txt` | 全部 72 篇工具文档全文，便于模型直接引用 |
| `/ads.txt` | Google AdSense 发布商验证文件 |
| `/og-image.png` | 1200×630 社交分享图 |
| `/logo.png` | 512×512 站点标志（JSON-LD Organization 使用） |

## SEO 与 GEO

以下内容均在构建时生成，运行时不依赖额外服务。

**搜索引擎优化（SEO）**

- 每页自引用 `canonical`，并输出 `hreflang` 互指（`zh-CN`、`en`、`x-default`）
- 每页独立的 `<title>` 与 meta description，文档页描述自动补充统一后缀
- Open Graph 与 Twitter Card：1200×630 PNG、本地化 alt、`og:locale` / `og:locale:alternate`，文档页附带 `article:modified_time` 与 `article:section`
- 每页 JSON-LD（`@graph`）：
  - `Organization`（logo、`sameAs` GitHub 仓库），供全站引用
  - `WebSite`、`WebPage`（本地化，含 `publisher`、`about`、`dateModified`）
  - `BreadcrumbList`（文档页三级、About/Privacy 两级）
  - 文档页 `TechArticle`：`datePublished` / `dateModified`、`keywords`、`articleSection`、`image`，并通过 `about` 关联 `SoftwareApplication`（名称、官方仓库、类别、操作系统）
  - 首页 `ItemList`（36 个工具）与 `FAQPage`（与可见 FAQ 一致）
- XML sitemap：首页优先级 `1.0`、文档 `0.85`、其他 `0.8`，带多语言 alternate
- 统一带末尾斜杠的 URL、语义化 HTML、每页唯一 `<h1>`、可见面包屑、页脚全量工具链接、工具间上一篇/下一篇导航
- 自定义 404 页

**生成式引擎优化（GEO）**

- [`/llms.txt`](https://opencli.online/llms.txt)：站点摘要、核心页面、每个工具的链接与一句话定义
- [`/llms-full.txt`](https://opencli.online/llms-full.txt)：全部 72 篇文档的完整 Markdown，便于答案引擎直接提取命令与示例
- `robots.txt` 显式允许主流 AI 爬虫（GPTBot、OAI-SearchBot、ChatGPT-User、ClaudeBot、Claude-SearchBot、Claude-User、PerplexityBot、Perplexity-User、Google-Extended、Applebot-Extended、CCBot、meta-externalagent），同时保留 Googlebot、Bingbot
- 内容结构便于摘录：先给定义，命令与报错用表格，示例可复制，首页提供成对 FAQ
- 文档页显示「内容更新于」日期，与结构化数据 `dateModified` 保持一致

**持续维护**

1. `https://opencli.online/sitemap-index.xml` 已提交至 Google Search Console 与 Bing Webmaster Tools；发布新一批工具后可再次请求编入索引。
2. 新增页面 URL 通过 IndexNow 提交至 `api.indexnow.org` 与 `www.bing.com/indexnow`，密钥文件位于 `/c44ba37c6efc46d6bde7f8de0f35807b.txt`。
3. 确认 `/llms.txt`、`/llms-full.txt`、`/robots.txt`、`/og-image.png` 可访问；模板改动后可用 Schema Markup Validator 或 Google Rich Results Test 复核结构化数据。

## 技术栈

- **框架**：Astro 6（静态输出）+ `@astrojs/cloudflare` adapter
- **样式**：Tailwind CSS v4（`@tailwindcss/vite`、`@tailwindcss/typography`）
- **内容**：Astro Content Layer（`glob` loader）+ Markdown
- **字体**：JetBrains Mono、Plus Jakarta Sans、Noto Sans SC（Google Fonts，已配置 preconnect）
- **托管**：Cloudflare Workers 静态资源，由 Workers Git 集成在 `main` 推送后自动部署

## 本地开发

需要 **Node.js >= 22.12**（见 `.node-version`）。

```bash
npm install
npm run dev       # 本地开发
npm run build     # 构建静态站点到 dist/
npm run preview   # 构建 + wrangler dev 本地模拟 Workers
npm run deploy    # 构建 + wrangler deploy
```

可用 `SITE_URL` 覆盖 canonical 域名（默认 `https://opencli.online`），用于预览域名：

```bash
SITE_URL=https://preview.example.com npm run build
```

## 目录结构

```text
.
├── astro.config.mjs           # site、i18n、sitemap、Tailwind、Cloudflare adapter
├── wrangler.jsonc             # Cloudflare Workers 配置（assets → ./dist）
├── LICENSE                    # MIT 开源协议
├── public/
│   ├── _redirects             # 旧地址 301 跳转
│   ├── ads.txt                # AdSense 验证
│   ├── c44ba37c....txt        # IndexNow 密钥
│   ├── favicon.svg / .ico
│   ├── logo.png               # 512×512 站点标志
│   ├── og-image.png           # 1200×630 分享图
│   └── robots.txt             # 搜索引擎与 AI 爬虫规则
└── src/
    ├── components/
    │   ├── HomePage.astro     # 首屏、分类工具卡片、FAQ
    │   └── CopyCodeButtons.astro
    ├── content.config.ts      # 文档集合 schema
    ├── content/docs/
    │   ├── zh/<tool>.md       # 36 篇中文文档
    │   └── en/<tool>.md       # 36 篇英文文档
    ├── data/site.ts           # 站点名称、URL、仓库、最后更新日期
    ├── i18n/ui.ts             # 界面文案（zh-CN / en）、分类、FAQ
    ├── layouts/BaseLayout.astro # head 元数据、JSON-LD、页头、页脚
    └── pages/
        ├── index.astro, about.astro, privacy.astro, 404.astro
        ├── docs/[slug].astro
        ├── zh/index.astro, zh/about.astro, zh/privacy.astro
        ├── zh/docs/[slug].astro
        └── llms.txt.ts, llms-full.txt.ts
```

## 编写新文档

每篇工具文档的 frontmatter：

```yaml
---
title: jq                                   # 工具名
description: 命令行 JSON 处理器……            # 一句话简介，用于卡片、meta description 与 llms.txt
category: text                              # text | terminal | git | network | cloud | runtime | collab | browser
order: 1                                    # 同分类内排序
repo: https://github.com/jqlang/jq          # 官方仓库或文档地址
---
```

章节顺序建议（中英文保持一致）：

1. 官方与参考链接（表格）
2. 概述：一段话说明工具定位
3. 安装：按平台列出命令
4. 常用命令速查：命令 + 说明
5. 实用示例：带注释的代码块
6. 常见报错与排查：现象 + 解决
7. 相关工具：指向站内其他文档的链接

### 新增一个工具

1. 同时新增 `src/content/docs/zh/<tool>.md` 与 `src/content/docs/en/<tool>.md`，frontmatter 保持一致。
2. 按上述章节结构编写，命令需与当前稳定版一致。
3. 无需改动页面代码：首页自动按 `category` 分组、按 `order` 排序；sitemap、`llms.txt`、`llms-full.txt` 自动更新。
4. 更新 `src/data/site.ts` 的 `SITE_UPDATED`，文档页可见日期随之更新。
5. 运行 `npm run build` 并检查站内链接后再提交 PR。

## 多语言说明

- 默认语言 `en` 位于 `/`，中文位于 `/zh/`（`prefixDefaultLocale: false`，通过 `{ path: 'zh', codes: ['zh-CN'] }` 映射）。
- 中英文工具 slug 一致（`/docs/jq/` ↔ `/zh/docs/jq/`）。
- 旧的 `/en/*` 地址以及改版前的 `/docs/feishu`、`/docs/dingtalk`、`/docs/wecom`、`/docs/wework`、`/docs/enterprise`、`/docs/slack` 等地址，通过 `public/_redirects` 301 跳转到当前对应页面。
- `BaseLayout` 根据 `i18nPath` 生成 canonical、hreflang、语言切换链接与 JSON-LD `inLanguage`。
- 界面文案与 FAQ 位于 `src/i18n/ui.ts`，`UiCopy` 类型约束中英文必须同时补全。

## 广告与统计

- Google AdSense（`ca-pub-6843752129959482`）与 Google Tag Manager（`GTM-KRC3FBX8`）统一在 `src/layouts/BaseLayout.astro` 注入。
- `public/ads.txt` 用于 AdSense 发布商验证，需保持在域名根目录。
- `/privacy` 与 `/zh/privacy` 说明 Cookie、广告与统计；更换服务商时需同步更新。

## 部署

Cloudflare Workers 通过 Git 集成在每次推送 `main` 时自动构建部署：

- 安装：`npm install`
- 构建：`npm run build`
- 部署：`npx wrangler deploy`

部署并非即时生效，推送后需等待数分钟，并用 `curl` 检查线上 HTML 是否出现新增字符串，再判断是否失败。

## 参与贡献

欢迎纠错、指出过时命令或推荐新工具：

- 在 [github.com/iautre/opencli.online](https://github.com/iautre/opencli.online) 提交 Issue 或 Pull Request
- 改动保持小而准确，命令变更请附官方文档或 release notes 依据
- 中英文页面需同步更新

## 开源协议

本站源码与本站在原创文档采用 [MIT 协议](./LICENSE)，允许在保留版权与许可声明的前提下自由使用、修改和分发。

该协议**不覆盖**本站收录的第三方 CLI 工具：它们的源码、名称、标志与商标归各自作者及权利人所有，请以其官方仓库或文档为准。

## 免责声明

OpenCLI Online 是独立的参考资料站，与所收录工具的作者及维护者没有隶属关系，也不代表其官方。所有工具名称与商标归各自所有者。命令与参数以撰写时所列工具的稳定版为准，实际行为以你本机安装的版本为准。
