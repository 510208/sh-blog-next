# 文章、圖片與 Front Matter CMS

## 文章資料夾

每篇文章放在 `src/content/blog/<文章名稱>/`，內容檔命名為 `index.md` 或 `index.mdx`，封面與內文圖片也放在同一資料夾。

```text
src/content/blog/my-post/
├── index.md
├── cover.jpg
└── screenshot.png
```

```markdown
---
title: 我的文章
description: 文章摘要
pubDate: 2026-11-29T08:00:00+08:00
draft: true
heroImage: ./cover.jpg
tags: [Astro]
category: [技術筆記]
---

![操作畫面](./screenshot.png)
```

`title`、`description`、`pubDate` 為必填。`heroImage`、`updatedDate`、`tags`、`category`、`draft` 可省略；不使用封面或更新日期時，請移除欄位，不要留下空字串。

Astro 會將 `my-post/index.md` 或 `my-post/index.mdx` 的 ID 解析為 `my-post`，網址為 `/blog/my-post/`。既有文章改成此結構後，文章網址及系列設定中的 ID 維持不變。請勿在同一資料夾同時建立 `index.md` 與 `index.mdx`，以免 ID 重複。

圖片路徑相對於文章內容檔。建議使用 `./圖片檔名`；子資料夾則使用 `./images/圖片檔名`。Markdown 圖片與 frontmatter 封面會經過 Astro 的資產處理。文章使用到的共用圖片也應複製到該篇文章資料夾，讓文章可獨立搬移；網站背景、Logo、字型等全站資產仍放在 `public/`。

## 使用 Front Matter CMS

在 VS Code 開啟專案根目錄，安裝推薦的 **Front Matter CMS** 擴充套件（`eliostruyf.vscode-front-matter`）。專案根目錄的 `frontmatter.json` 已設定文章位置、編輯欄位與預覽。

- **建立文章**：從 CMS 建立內容，選擇「文章」位置，內容類型選 `default`（Markdown）或 `mdx`。兩種類型都會建立獨立資料夾，內容檔分別為 `index.md`、`index.mdx`。
- **編輯欄位**：可編輯標題、摘要、發布日期、更新日期、草稿、標籤、分類及封面。發布日期預設為目前時間，新文章預設為草稿。封面也用作 CMS 文章卡片的預覽圖片。
- **貼上圖片**：開啟該篇文章的內容檔後貼上圖片，CMS 會將圖片存到目前文章的 page bundle，並插入相對路徑。
- **上傳與選擇圖片**：先開啟該篇文章的 `index.md` 或 `index.mdx`，再使用 CMS 的「插入圖片」或封面圖片選擇器。文章圖片由 page bundle 機制管理；從媒體總覽瀏覽時，在「文章」群組選擇該篇文章的資料夾，再上傳或選擇圖片。
- **預覽文章**：CMS 的啟動命令為 `pnpm dev`，預覽主機為 `http://localhost:4321`，文章預覽網址為 `/blog/<文章名稱>/`。若使用其他連接埠，請同步修改 `frontMatter.preview.host`。
- **發布文章**：確認內容後取消「草稿」，再執行 `pnpm build`。草稿只會在開發環境顯示，不會出現在正式建置。

使用 fnm 管理 Node.js 時，請先在終端機載入 fnm 環境並選用專案 `.nvmrc` 的版本，確認 `pnpm` 可用。

`frontMatter.content.publicFolder` 設為 `public`，只表示網站公開資產的根目錄。文章圖片仍由 `pageBundle: true` 與 `frontMatter.content.pageFolders` 指定的文章資料夾提供，不需要把 `src/content/blog` 設為公開目錄。請勿為 page bundle 額外設定 `publicFolder.relative: true`，以免 CMS 插入時再次轉換已經相對於文章的圖片路徑。

手動建立 MDX 文章時，在 frontmatter 加上 `type: mdx`，讓 CMS 使用 MDX 內容類型。Markdown 不指定 `type` 時使用 `default`。這個欄位只供 CMS 辨識，不會改變網站路由。

兩種內容類型都設定 `clearEmpty: true`，CMS 儲存時會清除空欄位，避免空的 `heroImage` 或 `updatedDate` 造成 Astro schema 錯誤。文章欄位有異動時，請同步更新 `frontmatter.json` 的兩種內容類型及 `src/content.config.ts`。
