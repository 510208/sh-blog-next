<div align="right">
<a href="https://github.com/510208/sh-blog-next/blob/main/docs/README.md" target="_blank"><img src="https://img.shields.io/badge/Chinese_Taiwan-%23000000.svg?&style=for-the-badge&logo=googletranslate&logoColor=white" alt=instagram style="margin-bottom: 5px; margin-left: 0px;" /></a>
</div>

<center><img src="/docs/assets/key_visual.png" alt="Screenshot" width="full" /></center>

# SamHacker Blog Next (SHBlog Next)

<div align="center" style="letter-spacing: 2px;">A personal tech blog theme built with Astro and TailwindCSS</div>

<br />

<div align="center" style="display: flex; gap: 10px; justify-content: center; margin-top: 10px; margin-bottom: 10px;">
  <img src="https://deploy-badge.vercel.app/vercel/sh-blog-next?style=for-the-badge&name=Vercel" alt="Vercel Deploy" />
  <a href="https://portal.astro.build/themes/shblog-next/"><img src="https://img.shields.io/badge/astro-17191e.svg?style=for-the-badge&logo=astro&logoColor=white" alt="Astro" /></a>
  <a href="https://github.com/510208/sh-blog-next/blob/main/docs/LICENSE"><img src="https://img.shields.io/github/license/510208/sh-blog-next.svg?style=for-the-badge&logo=github&logoColor=white" alt="License" /></a>
  <a href="https://github.com/510208/sh-blog-next"><img src="https://img.shields.io/github/stars/510208/sh-blog-next?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Stars" /></a>
  <a href="https://github.com/510208/sh-blog-next/issues"><img src="https://img.shields.io/github/issues/510208/sh-blog-next?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Issues" /></a>
  <a href="https://sh-blog-next.vercel.app/"><img src="https://img.shields.io/badge/Demo-223222.svg?style=for-the-badge&logo=vercel&logoColor=white" alt="GitHub Issues" /></a>
</div>

This is SamHacker's personal tech blog, built with [Astro](https://astro.build/) and [TailwindCSS](https://tailwindcss.com/), integrated with [React](https://reactjs.org/), and using MDX for article content writing.

## 🚀 Deployment

After downloading the project source code, you can start the local development server with the following commands:

```bash
pnpm install
pnpm dev
```

For production builds, use the following commands：

```bash
pnpm build
pnpm preview
```

For detailed deployment information, refer to [DEPLOYMENT.md](DEPLOYMENT.md).

## ✨ Features

- [x] [Content and image management](CONTENT.md): per-article folders with Front Matter CMS integration (Traditional Chinese guide)
- [x] [Article series](SERIES.md): manual ordering, multiple series per article, and contextual navigation

- [x] Built on Astro v7
- [x] Supports Markdown and MDX content writing
- [x] Fully designed for dark theme
- [x] Responsive image processing
- [x] Integrated shadcn/ui component library
- [x] Supports RSS and Sitemap generation
- [x] Built-in comment feature (Giscus)
- [x] Supports full-text search (Pagefind)
- [x] Article table of contents
- [x] Math formula rendering based on KaTeX
- [x] Enhanced code block display with Expressive Code Block
- [x] Real-time search suggestions based on Pagefind
- [x] Default support for Google Tag Manager
- [x] Featured 404 page
- [x] Support for multiple languages

Developers interested in this project are welcome to participate. If you have any suggestions or issues, feel free to raise an Issue or Pull Request.

## 👀 Version Requirements

- Node.js v22 or higher
- pnpm v10 or higher

## 🔧 Config File Translation

The configuration file `shblog.config.ts` is written in Chinese (Traditional). For users who prefer English, a translated version is provided in [CONFIG_TRANSLATION.md](/docs/config/config_translation.md).

## 🤝 Contributing

If you are interested in contributing to this project, please refer to [CONTRIBUTING.md](/docs/CONTRIBUTING.md).

## Acknowledgments

Special thanks to the following projects and resources for their support：

- [Astro](https://astro.build/)
- [TailwindCSS](https://tailwindcss.com/)
- [React](https://react.dev/)
- [MDX](https://mdxjs.com/)
- Cloud deployment service provided by [Vercel](https://vercel.com/) (for deploying demo sites)
- Full-text search solution provided by [Pagefind](https://pagefind.app/)
- Guestbook solutions provided by [Giscus](https://giscus.app/) and [Utterances](https://utteranc.es/)
- [Pangu.js](https://github.com/vinta/pangu.js) helps improve the quality of Chinese typesetting
- Image generation technology provided by [Stable Diffusion A1111 WebUI](https://github.com/AUTOMATIC1111/stable-diffusion-webui) and [wainsfwillustrious model](https://civitai.com/models/827184/wai-illustrious-sdxl) (used to generate key visuals for the blog)

Additionally, thanks to the following websites for design inspiration：

- [毛哥EM資訊密技](https://emtech.cc/)
- [SamHacker](https://510208.github.io/)
- [Fuwari](https://fuwari.vercel.app/) theme
- [Zhenyuan Dev](https://zhenyuan.dev/)
  _And the open-source community_

Thanks to all contributors in the open-source community for making this project possible！

---

<div align="center">
  <img height="60" src="https://api.moedog.org/count/@sh-blog-next?theme=asoul" alt="Visitor Count" />
  <br />
  <small>Made by SamHacker ｜ Built with ❤️</small>
</div>
