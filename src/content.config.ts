import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    module: z.enum(['A', 'B', 'C', 'D', 'E']),
    date: z.date(),
    readTime: z.string(),
    draft: z.boolean().default(false),
    // 2027: 'teardown' = flagship claim-check post; 'reference' = 6-part library post
    type: z.enum(['reference', 'teardown']).default('reference'),
    // Teardown only: one-sentence verdict shown in a box at the top of the post
    verdict: z.string().optional(),
  }),
});

export const collections = { blog };
