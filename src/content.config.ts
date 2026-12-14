import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const caseStudies = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/case-studies' }),
  schema: z.object({
    title: z.string().min(1),
    url: z.string().url(),
    source: z.string().url(),
    summaryZh: z.string().min(1),
    summaryEn: z.string().min(1),
  }),
});

export const collections = { caseStudies };
