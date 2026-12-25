// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

import tailwindcss from '@tailwindcss/vite';

import cloudflare from '@astrojs/cloudflare';

/** canonical 站点根 URL（无末尾 /）。可用环境变量 SITE_URL 覆盖，例如 fork 或预览域名 */
const site = (process.env.SITE_URL ?? 'https://opencli.online').replace(/\/$/, '');
const siteHome = `${site}/`;

// https://astro.build/config
export default defineConfig({
  site,
  trailingSlash: 'always',

  i18n: {
      defaultLocale: 'en',
      locales: ['en', { path: 'zh', codes: ['zh-CN'] }],
      routing: {
          prefixDefaultLocale: false,
      },
	},

  integrations: [
      sitemap({
          changefreq: 'weekly',
          priority: 0.75,
          lastmod: new Date(),
          i18n: {
              defaultLocale: 'en',
              locales: {
                  en: 'en',
                  zh: 'zh-CN',
              },
          },
          serialize(item) {
              const u = item.url;
              if (u === siteHome || u === `${site}/zh/`) {
                  return { ...item, priority: 1, changefreq: 'weekly' };
              }
              if (u.includes('/docs/')) {
                  return { ...item, priority: 0.85, changefreq: 'weekly' };
              }
              return item;
          },
      }),
	],

  vite: {
      plugins: [tailwindcss()],
	},

  adapter: cloudflare(),
});