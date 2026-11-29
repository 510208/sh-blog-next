# 文章系列

系列定義集中在 `src/data/series.ts`。預設是空陣列，不會發布示意內容；新增資料後重新建置網站即可。系列總覽位於 `/series/`，單一系列位於 `/series/<slug>/`。

```ts
import type { SeriesDefinition } from "../types/series";

const series: SeriesDefinition[] = [
  {
    slug: "getting-started",
    title: "部落格入門",
    description: "循序認識 Markdown 與 MDX。",
    intro: `從 **Markdown** 開始，再學習 MDX。

- 先閱讀語法介紹
- 再練習文章中的範例`,
    posts: ["markdown-style-guide", "using-mdx"],
  },
];

export default series;
```

## 欄位與排序

- `slug`、`title`、`description`、`posts` 必填。slug 使用小寫英數字與連字號，例如 `web-design`，不可重複。修改標題不會改變網址。
- 陣列順序決定總覽卡片順序；`posts` 順序決定閱讀與上下篇順序。
- 文章 ID 對應 `src/content/blog/` 中的文章資料夾，不含副檔名、尾端的 `/index` 或 `/blog/` 前綴。例如 `using-mdx/index.mdx` 的 ID 是 `using-mdx`；巢狀資料夾請使用 Astro 產生的完整 ID。
- 同一篇文章可以收錄於多個系列，但不能在同一系列重複收錄。
- `heroImage` 可填 `public/` 下的圖片網址，例如 `/assets/series/cover.webp`；未填使用網站預設封面。
- `intro` 是選填的 Markdown 多行字串，使用 Satteri 在建置時轉成 HTML，支援一般 Markdown，並非 MDX。撰寫程式碼圍欄或 LaTeX 等包含反斜線／反引號的文字時，請注意 TypeScript 字串的跳脫規則。
- `tags` 未填時彙整可見文章的標籤；指定陣列則覆蓋；`tags: []` 代表不顯示標籤。
- `draft: true` 隱藏整個系列的正式頁面，預設為 `false`。

## 發布與導覽

開發環境可查看系列及文章草稿。正式建置排除草稿文章與草稿系列，沒有可見文章的系列不產生頁面。不存在的文章 ID、重複 slug 或同系列的重複文章都會讓建置失敗並指出問題。

系列內文章連結帶有 `?series=<slug>`。文章頁會顯示該系列的上下篇；多系列文章提供原生選擇器。直接進入文章或提供無效參數時，使用第一個包含該文章的可見系列。切換會更新網址，重新整理及瀏覽器返回仍能保留選擇；canonical 始終是原文章網址。沒有 JavaScript 時，各系列導覽都保留可用的連結。

## 網站設定

`shblog.config.ts` 的 `pages.series` 可覆蓋總覽 `title`、`subTitle`、`heroImage`。預設導覽列已有 Series 入口；若自行設定 `navBar.links`，請加入指向 `/series/` 的連結。

公開系列介紹頁會加入 sitemap 與 Pagefind 搜尋。重複的文章卡片、文章內系列導覽不加入搜尋內容。
