import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const text = z.string().trim().min(1);
const list = z.array(text).min(1);

const month = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'expected YYYY-MM');

const role = z
  .strictObject({
    title: text,
    location: text,
    start: month,
    end: month.optional(),
  })
  .refine(({ start, end }) => end === undefined || end >= start, {
    message: 'end must not be before start',
    path: ['end'],
  });

const experience = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/experience' }),
  schema: z.strictObject({
    organisation: text,
    roles: z.array(role).min(1),
    summary: text.optional(),
    responsibilities: list.optional(),
    technologies: list.optional(),
  }),
});

const expertise = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/expertise' }),
  schema: z
    .strictObject({
      title: text,
      order: z.number().int(),
      established: list.optional(),
      practical: list.optional(),
      learning: list.optional(),
    })
    .refine(({ established, practical, learning }) => established || practical || learning, {
      message: 'at least one of established, practical or learning is required',
    }),
});

export const collections = { experience, expertise };
