import { defineCollection, z } from 'astro:content';

const gallery = defineCollection({
  type: 'content',
  schema: z.object({
    caption: z.string(),
    date: z.coerce.date(),
    image: z.string(),
    alt: z.string().optional(),
    draft: z.boolean().optional().default(false),
  }),
});

export const collections = { gallery };
