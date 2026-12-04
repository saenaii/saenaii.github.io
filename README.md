# Chisato's Blog

My personal blog, built with [Astro](https://astro.build/) and the
[AstroPaper](https://github.com/satnaing/astro-paper) theme. Published with
GitHub Pages at **https://saenaii.github.io/**.

## Stack

- Astro 7 + TypeScript
- Tailwind CSS 4
- MDX + Pagefind search
- GitHub Actions → GitHub Pages

## Local development

Requires Node.js 22.23.4+ and pnpm 11.

```bash
pnpm install
pnpm dev        # http://localhost:4321
```

Other useful commands:

```bash
pnpm build      # type-check, build, and index search
pnpm preview    # preview the production build
pnpm lint
pnpm format
```

## Writing

Posts live in `src/content/posts/`. Add a `.md` or `.mdx` file with frontmatter:

```yaml
---
author: Chisato
pubDatetime: 2026-12-04T22:00:00+08:00
title: My post title
featured: false
draft: false
tags:
  - notes
description: "A one-line summary for SEO and listings."
---
Your content here.
```

Site-wide settings (title, author, socials, edit links) are in
`astro-paper.config.ts`.

## Deployment

Every push to `main` triggers `.github/workflows/deploy.yml`, which builds the
site and publishes it to GitHub Pages.

One-time setup: in the repository, go to **Settings → Pages** and set
**Source** to **GitHub Actions**.

> The repository must be named `saenaii.github.io` for GitHub User Pages.

## Secrets

No credentials or environment-specific values are committed. `.env*` files are
ignored by Git; only public build-time variables belong in `.env` and they must
never contain secrets.

## License

Theme code is MIT licensed (see `LICENSE`). Post content is © Chisato.
