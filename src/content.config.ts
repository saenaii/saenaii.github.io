// Content Layer API (Astro 7): collection definitions moved here from src/content/config.ts.
// category is now a first-class field alongside tags (per Ethan's call); defaults to
// "Uncategorized" when missing.
import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.date(),
    lastMod: z.date().optional(),
    summary: z.string().optional(),
    cover: z.string().optional(),
    category: z.string().default('Uncategorized'),
    tags: z.array(z.string()).default([]),
    // Series: posts with the same series value form one series (the series box renders at the
    // end when there are ≥2); seriesOrder controls ordering within the series, and unset entries
    // sort after set ones by date.
    series: z.string().optional(),
    seriesOrder: z.number().optional(),
    comments: z.boolean().default(true),
    draft: z.boolean().default(false),
    sticky: z.number().default(0),
  }),
})

const spec = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/spec' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    comments: z.boolean().default(true),
  }),
})

export const collections = { posts, spec }
