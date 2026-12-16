import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const hex = z.string().regex(/^#[0-9a-f]{6}$/i);

const projects = defineCollection({
  loader: glob({ pattern: "*.mdx", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(), // the two lines under the title
      client: z.string().optional(),
      year: z.number().int(),
      order: z.number(), // controls position on the home page
      accent: hex.optional(),
      // The project's own colours for its home-page row; overrides `theme`.
      colors: z.object({ bg: hex, ink: hex }).optional(),
      theme: z.enum(["light", "dark"]).default("light"),
      cover: image(),
      coverAlt: z.string(),
      strip: z.array(z.object({ src: image(), alt: z.string() })).min(1),
      draft: z.boolean().default(false),
    }),
});

export const collections = { projects };
