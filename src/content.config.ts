import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const docs = defineCollection({
	loader: glob({ base: './src/content/docs', pattern: '**/*.md' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		/** 工具分类 key，对应 src/i18n/ui.ts 的 categories */
		category: z.enum(['text', 'terminal', 'git', 'network', 'cloud', 'runtime', 'collab', 'browser']),
		/** 官方仓库或官网地址 */
		repo: z.string().url().optional(),
		order: z.number().default(99),
	}),
});

export const collections = { docs };
