import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const projects = defineCollection({
  loader: glob({ pattern: "*.mdx", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(), // the two lines under the title
      client: z.string().optional(),
      year: z.number().int(),
      order: z.number(), // controls position on the home page
      accent: z
        .string()
        .regex(/^#[0-9a-f]{6}$/i)
        .optional(),
      theme: z.enum(["light", "dark"]).default("light"),
      cover: image(),
      coverAlt: z.string(),
      strip: z.array(z.object({ src: image(), alt: z.string() })).min(1),
      draft: z.boolean().default(false),
    }),
});

export const collections = { projects };
