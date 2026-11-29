import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

const blog = defineCollection({
  // 每篇文章以 index.md 或 index.mdx 搭配同資料夾的圖片；Astro 會移除 ID 尾端的 /index，保留原網址。
  loader: glob({ base: "./src/content/blog", pattern: "**/*.{md,mdx}" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      heroImage: image().optional(),
      tags: z.array(z.string()).optional(),
      category: z.union([z.string(), z.array(z.string())]).optional(),
      draft: z.boolean().optional(),
    }),
});

export const collections = { blog };
