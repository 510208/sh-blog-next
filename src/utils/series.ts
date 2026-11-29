import { getCollection, type CollectionEntry } from "astro:content";
import { z } from "astro/zod";
import definitions from "@/data/series";
import config from "@shConfig";
import type { SeriesDefinition } from "@/types/series";

const seriesSchema = z.array(
  z.object({
    // 網址只接受單一穩定路徑片段，避免斜線、查詢字串與大小寫造成衝突。
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    title: z.string().trim().min(1),
    description: z.string().trim().min(1),
    heroImage: z
      .string()
      .startsWith("/")
      .refine((value) => !value.startsWith("//"))
      .optional(),
    intro: z.string().optional(),
    posts: z.array(z.string().min(1)),
    tags: z.array(z.string().trim().min(1)).optional(),
    draft: z.boolean().optional(),
  }),
);

export interface ResolvedSeries extends Omit<
  SeriesDefinition,
  "posts" | "tags" | "heroImage"
> {
  posts: CollectionEntry<"blog">[];
  tags: string[];
  heroImage: string;
}

export function seriesUrl(slug: string) {
  return `/series/${encodeURIComponent(slug)}/`;
}

export function seriesPostUrl(id: string, slug: string) {
  const path = id.split("/").map(encodeURIComponent).join("/");
  return `/blog/${path}/?series=${encodeURIComponent(slug)}`;
}

export async function getSeries(): Promise<ResolvedSeries[]> {
  const parsed = seriesSchema.safeParse(definitions);
  if (!parsed.success) {
    throw new Error(
      `文章系列設定錯誤（src/data/series.ts）：${parsed.error.message}`,
    );
  }
  const posts = new Map(
    (await getCollection("blog")).map((post) => [post.id, post]),
  );
  const slugs = new Set<string>();
  const resolved: ResolvedSeries[] = [];

  for (const series of parsed.data) {
    if (slugs.has(series.slug))
      throw new Error(`文章系列 slug 重複：${series.slug}`);
    slugs.add(series.slug);
    const ids = new Set<string>();
    const members: CollectionEntry<"blog">[] = [];

    // 先驗證所有引用，再過濾草稿，避免未公開的設定錯誤被默默忽略。
    for (const id of series.posts) {
      if (ids.has(id))
        throw new Error(`系列「${series.slug}」重複收錄文章：${id}`);
      ids.add(id);
      const post = posts.get(id);
      if (!post) throw new Error(`系列「${series.slug}」找不到文章 ID：${id}`);
      if (import.meta.env.DEV || !post.data.draft) members.push(post);
    }
    if ((!import.meta.env.DEV && series.draft) || members.length === 0)
      continue;
    resolved.push({
      ...series,
      posts: members,
      heroImage: series.heroImage ?? config.style.defaultPostImage,
      tags: [
        ...new Set(
          series.tags ?? members.flatMap((post) => post.data.tags ?? []),
        ),
      ],
    });
  }
  return resolved;
}
