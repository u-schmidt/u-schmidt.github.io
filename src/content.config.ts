import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    /** optional short lead box at the top of a note */
    summary: z.string().optional(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    /** optional own wording for the contact box at the end of a note */
    invite: z.object({ title: z.string(), text: z.string() }).optional(),
  }),
});

export const collections = { notes };
