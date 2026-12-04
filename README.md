# Chisato's Blog

My personal blog, built with [Astro](https://astro.build/) and the
[Folio](https://github.com/ethanmakes/astro-folio) theme. Published with GitHub
Pages at **https://saenaii.github.io/**.

## Stack

- Astro 7 + TypeScript
- Tailwind CSS 4
- Pagefind full-text search
- KaTeX math, syntax highlighting, image lightbox
- GitHub Actions → GitHub Pages

## Local development

Requires Node.js 22.12+ and pnpm.

```bash
pnpm install
pnpm dev        # http://localhost:4321
```

Other commands:

```bash
pnpm build      # type-check, build, and index search
pnpm preview    # preview the production build
pnpm new-post   # scaffold a new post interactively
pnpm lint       # format with Prettier
```

## Writing

Posts live in `src/content/posts/` as Markdown. Frontmatter:

```yaml
---
title: My post title
date: 2026-12-04
summary: 'A one-line summary for listings and SEO.'
category: Notes
tags: [astro, writing]
draft: false
sticky: 0
---
```

Other frontmatter fields: `lastMod`, `cover`, `series`, `seriesOrder`,
`comments`. Site-wide settings (title, author, menus, colors, socials) live in
`src/config.json`.

Pages such as `/about` are Markdown files in `src/content/spec/`.

## Deployment

Every push to `main` triggers `.github/workflows/deploy.yml`, which builds the
site and publishes it to GitHub Pages.

One-time setup: in the repository, go to **Settings → Pages** and set
**Source** to **GitHub Actions**.

> For GitHub User Pages, the repository must be named `saenaii.github.io`.

## Secrets

No credentials or environment-specific values are committed. `.env*` files are
ignored by Git. Never put secrets in `src/config.json` — it is public and
shipped to the browser.

## Credits

Theme: [Folio](https://github.com/ethanmakes/astro-folio) by Ethan, rebuilt
from [astro-gyoza](https://github.com/lxchapu/astro-gyoza) by lxchapu. MIT
licensed — see `LICENSE`.

Post content is © Chisato.
