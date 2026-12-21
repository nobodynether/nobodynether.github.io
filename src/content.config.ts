import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const collection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/collection' }),
  schema: z.object({
    title: z.string(),
    slug: z.string().optional(),
    cover: z.string(),
    gallery: z
      .array(
        z.union([
          z.string(),
          z.object({ src: z.string(), caption: z.string().optional() }),
        ])
      )
      .optional(),
    material: z.string().optional(),
    period: z.string().optional(),
    place: z.string().optional(),
    size: z.string().optional(),
    series: z.string().optional(),
    tags: z.array(z.string()).optional(),
  }),
});
const expeditions = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/expeditions' }),
  schema: z.object({
    title: z.string(),
    slug: z.string().optional(),
    cover: z.string(),
    place: z.string(),
    date: z.string(),
    lead: z.string().optional(),
    tags: z.array(z.string()).optional(),
  }),
});

const portfolio = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/portfolio' }),
  schema: z.object({
    title: z.string(),
    slug: z.string().optional(),
    cover: z.string(),
    gallery: z
      .array(
        z.union([
          z.string(),
          z.object({ src: z.string(), caption: z.string().optional() }),
        ])
      )
      .optional(),
    category: z.string().optional(),
    year: z.string().optional(),
    description: z.string().optional(),
  }),
});

const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    slug: z.string().optional(),
    date: z.string(),
    cover: z.string().optional(),
    tags: z.array(z.string()).optional(),
  }),
});

const releases = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/releases' }),
  schema: z.object({
    title: z.string(),
    slug: z.string().optional(),
    year: z.string(),
    format: z.string().optional(),
    cover: z.string(),
    teaser: z.string().optional(),
    link: z.string().optional(),
    description: z.string().optional(),
  }),
});

export const collections = { collection, expeditions, portfolio, notes, releases };