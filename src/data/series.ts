import type { SeriesDefinition } from "../types/series";

// 系列依陣列順序展示；posts 使用文章 ID（不含副檔名），順序即閱讀順序。
// 同一篇文章可加入多個系列。未填 tags 時彙整文章標籤，tags: [] 則不顯示。
const series: SeriesDefinition[] = [
  {
    slug: "getting-started",
    title: "部落格入門",
    description: "從 Markdown 開始，逐步認識 MDX。",
    heroImage: "/assets/layouts/homepage/samhacker_homepage_background.webp",
    intro: `這份系列帶你認識 **Markdown** 與 **MDX**。

  - 依序閱讀下方文章
  - 動手練習文章中的範例`,
    posts: ["markdown-style-guide", "using-mdx"],
    tags: ["Markdown", "MDX"],
    draft: false,
  },
];

export default series;
