/**
 * Published policies, one Markdown file each in src/content/policies. The body is the approved
 * policy text, kept word for word; only headings, lists, tables and links are marked up.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const policies = defineCollection({
    loader: glob({ pattern: '*.md', base: './src/content/policies' }),
    schema: z.object({
        title: z.string(),
        /** One line for the Policies index and the page description. */
        description: z.string(),
        /** Shown at the foot of the page, exactly as written in the policy. */
        created: z.string(),
        /** Version and approval line, shown directly after the created line. */
        version: z.string(),
        nextReview: z.string(),
    }),
});

export const collections = { policies };
