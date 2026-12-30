# OpenCLI Online

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![Live site](https://img.shields.io/badge/site-opencli.online-0f766e)](https://opencli.online)
[![中文文档](https://img.shields.io/badge/中文-README.zh--CN.md-0f766e)](./README.zh-CN.md)

A static, bilingual directory of real open-source command-line tools with quick command references.

- **Live site (English, default):** [https://opencli.online](https://opencli.online)
- **中文站点:** [https://opencli.online/zh/](https://opencli.online/zh/)
- **中文 README:** [README.zh-CN.md](./README.zh-CN.md)
- **Source:** [github.com/iautre/opencli.online](https://github.com/iautre/opencli.online) — open source under the [MIT License](./LICENSE)

## Overview

OpenCLI Online covers **36 actively maintained open-source CLI and automation tools**. Each tool has its own page — one page per tool, not a wall of copied manual text — with:

- A one-paragraph definition of what the tool does and when to use it
- Official links (repository, docs, playground where applicable)
- Install commands for macOS, Linux, Windows, and containers
- A common-commands cheat sheet table
- Practical, copyable examples
- A troubleshooting table of frequent errors
- Links to related tools, plus previous / next navigation

The site is fully static, pre-rendered at build time, and available in **English** (the default, at the site root) and **Chinese** (`/zh/`).

## Tools covered

| Category | Tools |
| --- | --- |
| Text & Data | [jq](https://github.com/jqlang/jq), [yq](https://github.com/mikefarah/yq), [ripgrep](https://github.com/BurntSushi/ripgrep), [fd](https://github.com/sharkdp/fd), [bat](https://github.com/sharkdp/bat), [eza](https://github.com/eza-community/eza) |
| Terminal | [fzf](https://github.com/junegunn/fzf), [tmux](https://github.com/tmux/tmux), [zoxide](https://github.com/ajeetdsouza/zoxide), [starship](https://github.com/starship/starship) |
| Git & Collaboration | [gh](https://github.com/cli/cli), [git](https://git-scm.com/), [lazygit](https://github.com/jesseduffield/lazygit) |
| Network & Transfer | [curl](https://curl.se/), [httpie](https://github.com/httpie/cli), [rsync](https://rsync.samba.org/), [cloudflared](https://github.com/cloudflare/cloudflared) |
| Containers & Cloud | [docker](https://docs.docker.com/), [kubectl](https://kubernetes.io/docs/reference/kubectl/), [wrangler](https://github.com/cloudflare/workers-sdk) |
| Runtimes & Package Managers | [pnpm](https://github.com/pnpm/pnpm), [uv](https://github.com/astral-sh/uv), [mise](https://github.com/jdx/mise), [nvm](https://github.com/nvm-sh/nvm) |
| Workplace & AI Agents | [opencli](https://opencli.info/), [lark-cli](https://open.feishu.cn/), [dws](https://open.dingtalk.com/), [wecom-cli](https://open.work.weixin.qq.com/help2/pc/21676), [weibo-cli](https://open.weibo.com/cli/), [douyin-open-cli](https://developer.open-douyin.com/forum/synthesize/post/6b11b48ad8bbe09fad62690b), [tmeet](https://github.com/TencentCloud/tencentmeeting-cli), [gwscli](https://developers.google.com/workspace/guides/workspace-cli), [jira-cli](https://github.com/ankitpokhrel/jira-cli), [m365](https://github.com/pnp/cli-microsoft365) |
| Browser Automation | [agent-browser](https://github.com/vercel-labs/agent-browser), [ego-lite](https://github.com/citrolabs/ego-lite) |

## Site structure

| Route | Description |
| --- | --- |
| `/` | English home — 36 tool cards grouped by category, FAQ |
| `/zh/` | Chinese home |
| `/docs/<tool>/` | English tool reference (36 pages) |
| `/zh/docs/<tool>/` | Chinese tool reference (36 pages) |
| `/about/`, `/zh/about/` | What the site is, scope, sources, disclaimer |
| `/privacy/`, `/zh/privacy/` | Data, cookies, ads, and analytics disclosure |
| `/404.html` | Custom not-found page (`noindex`) |
| `/sitemap-index.xml` | XML sitemap with `hreflang` alternates and `lastmod` |
| `/_redirects` | 301 redirects from legacy `/en/*` and pre-rebrand `/docs/*` URLs (feishu, dingtalk, wecom, wework, enterprise, slack) to their current pages |
| `/robots.txt` | Crawl rules, explicitly allowing search and AI crawlers |
| `/llms.txt` | Compact Markdown index for LLMs and answer engines |
| `/llms-full.txt` | Full text of all 72 tool pages for LLM ingestion |
| `/ads.txt` | Google AdSense publisher verification |
| `/og-image.png` | 1200×630 social share image |
| `/logo.png` | 512×512 organization logo (used in JSON-LD) |

## SEO & GEO

Everything below is generated at build time — no runtime dependencies.

**Search engine optimization**

- Self-referencing `canonical` on every page and `hreflang` alternates (`zh-CN`, `en`, `x-default`)
- Unique, keyword-focused `<title>` and meta description per page; doc descriptions extended with a consistent summary suffix
- Open Graph + Twitter Card metadata with a 1200×630 PNG image, localized alt text, `og:locale` / `og:locale:alternate`, and `article:modified_time` / `article:section` on tool pages
- JSON-LD (`@graph`) per page:
  - `Organization` (logo, `sameAs` GitHub repository) — referenced by every page
  - `WebSite` and `WebPage` (localized, with `publisher`, `about`, `dateModified`)
  - `BreadcrumbList` (3 levels on tool pages, 2 levels on About / Privacy)
  - `TechArticle` on tool pages, with `datePublished` / `dateModified`, `keywords`, `articleSection`, `image`, and `about` → `SoftwareApplication` (name, official repo, category, OS)
  - `ItemList` of all 36 tools on each home page
  - `FAQPage` matching the visible FAQ on each home page
- XML sitemap with per-URL priority (`1.0` home, `0.85` docs, `0.8` others) and i18n alternates
- Clean trailing-slash URLs, semantic HTML, exactly one `<h1>` per page, visible breadcrumbs, footer directory linking all 36 docs, and previous / next links between tools
- Custom 404 page served for missing paths

**Generative Engine Optimization (GEO)**

- [`/llms.txt`](https://opencli.online/llms.txt) — a concise Markdown map of the site designed for LLM crawlers: site summary, core pages, and every tool with its URL and one-line definition
- [`/llms-full.txt`](https://opencli.online/llms-full.txt) — the complete Markdown body of all 72 tool references, so answer engines can quote commands without rendering pages
- `robots.txt` explicitly allows major AI crawlers (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User, Google-Extended, Applebot-Extended, CCBot, meta-externalagent) alongside Googlebot and Bingbot
- Answer-friendly content structure: definition first, tables for commands and errors, copyable examples, explicit FAQ blocks
- Visible "Content updated" date on every tool page, mirroring the structured-data `dateModified`

**Ongoing SEO maintenance**

1. `https://opencli.online/sitemap-index.xml` is submitted in Google Search Console and Bing Webmaster Tools; request indexing again when publishing a new batch of tools.
2. New batch URLs are submitted to IndexNow (`api.indexnow.org` and `www.bing.com/indexnow`) using the key at `/c44ba37c6efc46d6bde7f8de0f35807b.txt`.
3. Verify `/llms.txt`, `/llms-full.txt`, `/robots.txt`, and `/og-image.png` are reachable, and validate structured data with the Schema Markup Validator or Google Rich Results Test when changing templates.

## Tech stack

- **Framework:** [Astro 6](https://astro.build) with static output and `@astrojs/cloudflare` adapter
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`, `@tailwindcss/typography`)
- **Content:** Astro Content Layer (`glob` loader) over Markdown files
- **Icons / fonts:** inline SVG; JetBrains Mono, Plus Jakarta Sans, Noto Sans SC via Google Fonts (preconnected)
- **Hosting:** Cloudflare Workers static assets, deployed from `main` through the Workers Git integration

## Getting started

Requires **Node.js >= 22.12** (see `.node-version`).

```bash
npm install
npm run dev       # local dev server
npm run build     # static build into dist/
npm run preview   # build + wrangler dev (local Workers runtime)
npm run deploy    # build + wrangler deploy
```

Set `SITE_URL` to override the canonical origin (defaults to `https://opencli.online`), for example when previewing under another domain:

```bash
SITE_URL=https://preview.example.com npm run build
```

## Project structure

```text
.
├── astro.config.mjs           # Astro config: site, i18n, sitemap, Tailwind, Cloudflare adapter
├── wrangler.jsonc             # Cloudflare Workers config (assets → ./dist)
├── LICENSE                    # MIT License
├── public/
│   ├── _redirects             # 301 redirects for legacy URLs
│   ├── ads.txt                # AdSense verification
│   ├── c44ba37c....txt        # IndexNow key
│   ├── favicon.svg / .ico
│   ├── logo.png               # 512×512 organization logo
│   ├── og-image.png           # 1200×630 social card
│   └── robots.txt             # Search + AI crawler rules
└── src/
    ├── components/
    │   ├── HomePage.astro     # Hero, category-grouped tool grid, FAQ
    │   └── CopyCodeButtons.astro
    ├── content.config.ts      # Docs collection schema
    ├── content/docs/
    │   ├── zh/<tool>.md       # 36 Chinese tool pages
    │   └── en/<tool>.md       # 36 English tool pages
    ├── data/site.ts           # Site name, URL, repo, last-updated date
    ├── i18n/ui.ts             # UI copy (zh-CN / en), categories, FAQ entries
    ├── layouts/BaseLayout.astro # Head meta, JSON-LD, header, footer
    └── pages/
        ├── index.astro, about.astro, privacy.astro, 404.astro
        ├── docs/[slug].astro
        ├── zh/index.astro, zh/about.astro, zh/privacy.astro
        ├── zh/docs/[slug].astro
        └── llms.txt.ts, llms-full.txt.ts
```

## Content authoring

Each tool page is a Markdown file with this frontmatter:

```yaml
---
title: jq                                   # tool name
description: 命令行 JSON 处理器……            # one-sentence summary (used in cards, meta description, llms.txt)
category: text                              # text | terminal | git | network | cloud | runtime | collab | browser
order: 1                                    # ordering within the category
repo: https://github.com/jqlang/jq          # official repo or docs URL
---
```

Recommended section order (Chinese and English should mirror each other):

1. Official & reference links (table)
2. Overview — one short paragraph defining the tool
3. Installation — table by platform
4. Common commands — table of command + explanation
5. Practical examples — commented code block
6. Common errors & troubleshooting — table of symptom + fix
7. Related tools — internal links to sibling pages

### Adding a new tool

1. Create `src/content/docs/zh/<tool>.md` and `src/content/docs/en/<tool>.md` with matching frontmatter.
2. Use the section order above; keep commands runnable and up to date with the current stable release.
3. No page code changes are needed: the home page groups by `category` and sorts by `order`; sitemap, `llms.txt`, and `llms-full.txt` are regenerated automatically.
4. Update `SITE_UPDATED` in `src/data/site.ts` (and the visible date on doc pages follows automatically).
5. Run `npm run build` and check internal links before opening a pull request.

## Internationalization

- Default locale is `en` at `/`; Chinese lives at `/zh/` (`prefixDefaultLocale: false`, mapped via `{ path: 'zh', codes: ['zh-CN'] }`).
- Tool slugs are identical across locales (`/docs/jq/` ↔ `/zh/docs/jq/`).
- Legacy `/en/*` URLs and pre-rebrand `/docs/*` URLs (feishu, dingtalk, wecom, wework, enterprise, slack) 301-redirect to their current equivalents via `public/_redirects`.
- `BaseLayout` derives canonical, hreflang, language switcher links, and JSON-LD `inLanguage` from `i18nPath`.
- UI copy and FAQ entries live in `src/i18n/ui.ts`; both locales are required by the `UiCopy` type.

## Ads & analytics

- Google AdSense (`ca-pub-6843752129959482`) and Google Tag Manager (`GTM-KRC3FBX8`) are injected once in `src/layouts/BaseLayout.astro`.
- `public/ads.txt` authorizes the AdSense publisher; keep it at the domain root.
- `/privacy` and `/zh/privacy` describe cookies, advertising, and analytics; update them if you change providers.

## Deployment

Cloudflare Workers builds and deploys on every push to `main` through its Git integration:

- Install: `npm install`
- Build: `npm run build`
- Deploy: `npx wrangler deploy`

Deployment is not instantaneous — allow a few minutes after pushing, then verify the live HTML (for example, check for a new string with `curl`) before assuming a failure.

## Contributing

Corrections, outdated commands, and new tool suggestions are welcome:

- Open an issue or pull request at [github.com/iautre/opencli.online](https://github.com/iautre/opencli.online)
- Keep each change small and factual; cite the official documentation or release notes for command changes
- Ensure Chinese and English pages stay in sync

## License

The site source code and the original documentation written for OpenCLI Online are licensed under the [MIT License](./LICENSE). You are free to use, copy, modify, and redistribute them with attribution.

This license does **not** cover the CLI tools listed here: their source code, names, logos, and trademarks belong to their respective authors and licensors and are linked to their official repositories or documentation.

## Disclaimer

OpenCLI Online is an independent reference site and is not affiliated with, endorsed by, or sponsored by any of the tools it covers. All tool names and trademarks belong to their respective owners. Commands and flags reflect the listed tools at the time of writing; behavior always follows the version installed on your machine.
