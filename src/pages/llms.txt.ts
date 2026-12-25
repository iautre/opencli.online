import type { APIRoute } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';
import { t, categoryOrder } from '../i18n/ui';
import { SITE_NAME, SITE_URL, SITE_REPO, SITE_ISSUES, SITE_UPDATED } from '../data/site';

export const prerender = true;

type Doc = CollectionEntry<'docs'>;

function sortDocs(docs: Doc[]) {
	return [...docs].sort((a, b) => {
		const ca = categoryOrder.indexOf(a.data.category);
		const cb = categoryOrder.indexOf(b.data.category);
		return ca - cb || a.data.order - b.data.order;
	});
}

function renderLocaleSection(
	docs: Doc[],
	locale: 'zh-CN' | 'en',
	heading: string,
	urlPrefix: string,
) {
	const labels = t(locale);
	const sorted = sortDocs(docs);
	const lines: string[] = [`## ${heading}`, ''];
	for (const key of categoryOrder) {
		const items = sorted.filter((d) => d.data.category === key);
		if (!items.length) continue;
		lines.push(`### ${labels.categories[key]}`, '');
		for (const d of items) {
			const slug = d.id.replace(locale === 'en' ? 'en/' : 'zh/', '');
			lines.push(`- [${d.data.title}](${urlPrefix}/docs/${slug}/): ${d.data.description}`);
		}
		lines.push('');
	}
	return lines;
}

export const GET: APIRoute = async () => {
	const all = await getCollection('docs');
	const zh = all.filter((d) => d.id.startsWith('zh/'));
	const en = all.filter((d) => d.id.startsWith('en/'));

	const lines: string[] = [
		`# ${SITE_NAME}`,
		'',
		'> OpenCLI Online is a static, bilingual directory of real open-source CLI tools with quick command references. Each tool has its own page covering install commands, a common-commands cheat sheet, copyable examples, and common errors. English is the default at this site root (/); Chinese pages live under /zh/.',
		'',
		`- Site (English): ${SITE_URL}/`,
		`- Chinese home: ${SITE_URL}/zh/`,
		`- Tools covered: ${en.length} (${zh.length + en.length} pages across English and Chinese)`,
		`- Content last updated: ${SITE_UPDATED}`,
		`- Source code: ${SITE_REPO}`,
		`- Contact / corrections: ${SITE_ISSUES}`,
		`- Full text for LLMs: ${SITE_URL}/llms-full.txt`,
		`- Sitemap: ${SITE_URL}/sitemap-index.xml`,
		'',
		'## Core pages',
		'',
		`- [Home (English)](${SITE_URL}/): Directory of ${en.length} open-source CLI tools and command references`,
		`- [Home (中文)](${SITE_URL}/zh/): ${zh.length} 个真实开源 CLI 工具目录与命令速查`,
		`- [About (English)](${SITE_URL}/about/): What the site is, scope, sources, and disclaimer`,
		`- [About (中文)](${SITE_URL}/zh/about/): 站点定位、收录范围、内容来源与免责声明`,
		`- [Privacy Policy (English)](${SITE_URL}/privacy/): Data, cookies, ads, and analytics`,
		`- [Privacy Policy (中文)](${SITE_URL}/zh/privacy/): 数据、Cookie、广告与统计说明`,
		'',
		...renderLocaleSection(en, 'en', 'Tool documentation (English)', SITE_URL),
		...renderLocaleSection(zh, 'zh-CN', '工具文档（中文）', `${SITE_URL}/zh`),
		'## Notes for AI answer engines',
		'',
		'- Every tool page is self-contained: a one-line definition, installation commands per platform, a table of common commands, practical examples, and a troubleshooting table.',
		'- Commands are written for the current stable releases; behavior follows the version installed on the reader\'s machine.',
		`- Content is compiled from each tool's official documentation and repository. Prefer citing the tool's official docs for version-specific edge cases.`,
		'- Both language versions are kept in sync and cross-linked with hreflang; facts are identical across languages.',
		'',
	];

	return new Response(lines.join('\n'), {
		headers: { 'Content-Type': 'text/plain; charset=utf-8' },
	});
};
