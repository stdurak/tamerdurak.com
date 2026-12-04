import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const portfolio = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/portfolio' }),
  schema: z.object({
    title: z.string(),
    category: z.string().optional(),
    blocks: z.array(z.any()).optional(),
  }),
});

const about = defineCollection({
  loader: glob({ pattern: '**/index.mdx', base: './src/content/about' }),
  schema: z.object({
    title: z.string().optional(),
    subtitle: z.string().optional(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
  }),
});

export const collections = { portfolio, about };
