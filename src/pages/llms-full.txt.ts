import type { APIRoute } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';
import { t, categoryOrder } from '../i18n/ui';
import { SITE_NAME, SITE_URL, SITE_UPDATED } from '../data/site';

export const prerender = true;

type Doc = CollectionEntry<'docs'>;

function sortDocs(docs: Doc[]) {
	return [...docs].sort((a, b) => {
		const ca = categoryOrder.indexOf(a.data.category);
		const cb = categoryOrder.indexOf(b.data.category);
		return ca - cb || a.data.order - b.data.order;
	});
}

export const GET: APIRoute = async () => {
	const all = await getCollection('docs');
	const zh = sortDocs(all.filter((d) => d.id.startsWith('zh/')));
	const en = sortDocs(all.filter((d) => d.id.startsWith('en/')));

	const lines: string[] = [
		`# ${SITE_NAME} — Full Reference`,
		'',
		`> Complete text of all ${zh.length + en.length} open-source CLI tool references (${zh.length} tools in Chinese and English). Each entry includes an overview, install commands, a common-commands table, practical examples, and common errors.`,
		'',
		`- Site: ${SITE_URL}/`,
		`- Last updated: ${SITE_UPDATED}`,
		`- Index: ${SITE_URL}/llms.txt`,
		'- Content is compiled from each tool\'s official documentation and repository; behavior follows the installed release.',
		'',
	];

	for (const d of zh) {
		const slug = d.id.replace('zh/', '');
		lines.push(
			'================================================================================',
			`# 中文 · ${d.data.title}`,
			`URL: ${SITE_URL}/docs/${slug}/`,
			`English version: ${SITE_URL}/en/docs/${slug}/`,
			`Category: ${t('zh-CN').categories[d.data.category]}`,
			`Official: ${d.data.repo ?? 'n/a'}`,
			`Summary: ${d.data.description}`,
			'',
			d.body.trim(),
			'',
		);
	}

	for (const d of en) {
		const slug = d.id.replace('en/', '');
		lines.push(
			'================================================================================',
			`# English · ${d.data.title}`,
			`URL: ${SITE_URL}/en/docs/${slug}/`,
			`Chinese version: ${SITE_URL}/docs/${slug}/`,
			`Category: ${t('en').categories[d.data.category]}`,
			`Official: ${d.data.repo ?? 'n/a'}`,
			`Summary: ${d.data.description}`,
			'',
			d.body.trim(),
			'',
		);
	}

	return new Response(lines.join('\n'), {
		headers: { 'Content-Type': 'text/plain; charset=utf-8' },
	});
};
