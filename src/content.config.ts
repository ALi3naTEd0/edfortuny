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
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    icon: z.string().optional(),
    role: z.string().optional(),
    facts: z.array(z.object({ k: z.string(), v: z.string() })).default([]),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { work, blog };
