import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Doku der App: `src/content/docs/<en|de>/<seite>.md`. Beide Sprachen haben dieselben Dateinamen, damit
 * Sprachumschalter und hreflang die Gegenseite finden. `order` bestimmt die Reihenfolge in der Navigation.
 */
const docs = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './src/content/docs' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    /** Kurzer Titel für die Seitennavigation. */
    nav: z.string().optional(),
    order: z.number(),
  }),
});

export const collections = { docs };
