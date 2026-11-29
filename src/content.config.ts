import { defineCollection, z } from 'astro:content';

const projects = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    summary: z.string(),
    stack: z.array(z.string()),
    status: z.string().optional(),
    repo: z.string().optional(),
    demo: z.string().optional(),
    order: z.number(),
  }),
});

export const collections = { projects };
