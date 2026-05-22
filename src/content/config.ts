// src/content/config.ts
// Коллекция кейсов. Frontmatter валидируется через Zod.
import { defineCollection, z } from 'astro:content';

const cases = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    lang: z.enum(['ru', 'en']),
    summary: z.string(),
    result: z.string(),
    tags: z.array(z.string()).default([]),
    order: z.number().default(0),
  }),
});

export const collections = { cases };
