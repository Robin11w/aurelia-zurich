import { defineCollection, z } from 'astro:content';

const menu = defineCollection({
  type: 'data',
  schema: z.object({
    lang: z.enum(['de', 'en']),
    season: z.string(),
    sections: z.array(
      z.object({
        key: z.enum(['amuse', 'starters', 'mains', 'cheese', 'desserts']),
        dishes: z.array(
          z.object({
            title: z.string(),
            subtitle: z.string().optional(),
            components: z.string(),
            origin: z.string().optional(),
            badge: z.enum(['veg', 'signature']).optional(),
          })
        ),
      })
    ),
  }),
});

export const collections = { menu };
