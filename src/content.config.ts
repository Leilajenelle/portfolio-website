import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    client: z.string(),
    summary: z.string(),
    tools: z.array(z.string()),
    order: z.number(),
    flow: z.array(
      z.object({
        label: z.string(),
        detail: z.string(),
        ai: z.boolean().default(false),
      }),
    ),
    highlights: z.array(z.string()).default([]),
    // Add real numbers when you have them, e.g. { value: '6 hrs', label: 'saved every week' }
    results: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
    demoUrl: z.string().optional(),
    templateUrl: z.string().optional(),
  }),
});

const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, notes };
