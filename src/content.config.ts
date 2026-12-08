import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '*/index.md' }),
  schema: ({ image }) => z.object({
    title: z.string().trim().min(1),
    context: z.string().trim().min(1),
    description: z.string().trim().min(1),
    order: z.number().int(),
    image: z.object({
      src: image(),
      alt: z.string().trim().min(1),
    }).optional(),
  }),
});

export const collections = { projects };
