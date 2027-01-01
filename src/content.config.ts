import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    kind: z.enum(['product', 'client']),
    years: z.string(),
    languages: z.array(z.string()).default([]),
    stack: z.array(z.string()),
    order: z.number(),
    repo: z.string().url().optional(),
    site: z.string().url().optional(),
    stores: z.array(z.object({ id: z.enum(['microsoft', 'chrome', 'firefox', 'aur', 'fdroid', 'flathub']), url: z.string().url() })).default([]),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    icon: z.string().optional(),
    role: z.string().optional(),
    facts: z.array(z.object({ k: z.string(), v: z.string() })).default([]),
  }),
});

export const collections = { work };
