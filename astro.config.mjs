// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
	site: 'https://opencli.online',
	trailingSlash: 'always',
	integrations: [
		sitemap({
			changefreq: 'weekly',
			priority: 0.75,
			lastmod: new Date(),
			i18n: {
				defaultLocale: 'zh-CN',
				locales: {
					'zh-CN': 'zh-CN',
				},
			},
			serialize(item) {
				const u = item.url;
				if (u === 'https://opencli.online/') {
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
});
