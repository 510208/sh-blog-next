---
title: 開始撰寫文章
description: SHBlog Next 是一個基於 Astro 的部落格主題，讓你可以輕鬆地撰寫和發布文章。以下是一些關於如何開始撰寫文章的指南。
pubDate: 2022-07-08T04:00:00.000Z
heroImage: ./blog-placeholder-3.jpg
category: ["範例分類"]
draft: false
tags:
  - 範例標籤1
---

SHBlog Next 是一個基於 Astro 的部落格主題，讓你可以輕鬆地撰寫和發布文章。以下是一些關於如何開始撰寫文章的指南。

## 編輯你的第一篇文章

你可以使用任何你喜歡的 Markdown 編輯器來撰寫文章。建議使用支援 Markdown 語法高亮和預覽功能的編輯器，例如 Visual Studio Code、Typora 或 Obsidian。

如果你使用的是 Visual Studio Code，強烈推薦你可以安裝 [Front Matter CMS](https://frontmatter.codes/) 外掛來協助你編輯文章的 frontmatter 部分，讓你更方便地管理文章的 metadata。

每篇文章都有自己的資料夾，文章內容與使用到的圖片放在一起：

```text
src/content/blog/my-post/
├── index.md
├── cover.jpg
└── screenshot.png
```

使用 MDX 時將內容檔命名為 `index.mdx`。封面以 `heroImage: ./cover.jpg` 設定，內文圖片使用 `![操作畫面](./screenshot.png)`。這篇文章的網址會是 `/blog/my-post/`，不會包含 `index`。

在 Front Matter CMS 建立內容時，選擇「文章」資料夾，再選擇 `default`（Markdown）或 `mdx`，就會自動建立文章資料夾與內容檔。新文章預設為草稿；開啟文章後貼上圖片，圖片會存入該篇文章的資料夾。使用媒體面板上傳圖片時，也請選擇目前文章的資料夾。

## 建立一篇草稿文章

如果你想先撰寫一篇草稿文章，可以建立 `src/content/blog/my-draft/index.md`，並在 frontmatter 中設置 `draft: true`。這樣這篇文章就只會在開發環境中可見，不會被編譯到生產環境中。

```diff "draft: true"
---
title: 這是一篇草稿文章
description: 這篇文章只在開發環境可見
+ draft: true
---

你可以開始在這裡寫文章了
```

## Markdown 語法

SHBlog Next 支援標準的 Markdown 語法，讓你可以輕鬆地格式化你的文章內容。需要更多資訊，你可以閱讀預設文章之中的「範例文章」，另外你也可以參考 [Markdown 語法指南](https://www.markdownguide.org/basic-syntax/) 來了解更多 Markdown 的使用方法。

## 發布文章

當你完成文章的撰寫後，將內容與圖片保存到 `src/content/blog/<文章名稱>/` 目錄下，並將 `draft` 改為 `false`。你可以使用 `pnpm dev` 命令在本地預覽文章，也可以從 Front Matter CMS 啟動開發伺服器並開啟文章預覽。當你準備好發布文章時，使用 `pnpm build` 編譯網站，再使用 `pnpm preview` 預覽生產環境的效果。

需要部署到線上嗎？你可以將編譯後的網站部署到任何靜態網站托管服務，例如 [Netlify](https://www.netlify.com)、[Vercel](https://vercel.com) 或 [GitHub Pages](https://pages.github.com)。順帶一提，我們最推薦的是 [Cloudflare Pages](https://pages.cloudflare.com/)，因為它提供了免費的 SSL、CDN 和無限的帶寬，非常適合部署 SHBlog Next 這樣的靜態網站。
