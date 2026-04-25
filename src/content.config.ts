import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    author: z.string().default('Álvaro Lázaro'),
    nid: z.number(),
    slug: z.string(),
    commentCount: z.number().default(0),
  }),
});

const forum = defineCollection({
  loader: glob({ base: './src/content/forum', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    author: z.string(),
    nid: z.number(),
    slug: z.string(),
    commentCount: z.number().default(0),
  }),
});

export const collections = { blog, forum };
