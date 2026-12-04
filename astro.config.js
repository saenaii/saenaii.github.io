import { defineConfig } from 'astro/config'
import { unified } from '@astrojs/markdown-remark'
import { remarkReadingTime } from './src/plugins/remarkReadingTime'
import { rehypeCodeBlock } from './src/plugins/rehypeCodeBlock'
import { rehypeTableBlock } from './src/plugins/rehypeTableBlock'
import { rehypeCodeHighlight } from './src/plugins/rehypeCodeHighlight'
import { rehypeImage } from './src/plugins/rehypeImage'
import { rehypeLink } from './src/plugins/rehypeLink'
import { rehypeHeading } from './src/plugins/rehypeHeading'
import remarkDirective from 'remark-directive'
import { remarkSpoiler } from './src/plugins/remarkSpoiler'
import { remarkEmbed } from './src/plugins/remarkEmbed'
import sitemap from '@astrojs/sitemap'
import tailwindcss from '@tailwindcss/vite'
import { rehypeHeadingIds } from '@astrojs/markdown-remark'
import remarkMath from 'remark-math'
import rehypeKatex from 'rehype-katex'

// The single source of truth for the site address is site.url in src/config.json (the
// full address, including any subpath). Split it with URL: origin feeds `site`, pathname
// feeds `base` — if Astro's site also carried a path it would be joined with base twice,
// so they must be separated. To change the deploy address, edit site.url in config.json
// only: use an address without a subpath for root deploys, and base becomes '/'.
import { readFileSync } from 'node:fs'
const { site: siteConfig } = JSON.parse(
  readFileSync(new URL('./src/config.json', import.meta.url), 'utf-8'),
)
const siteUrl = new URL(siteConfig.url)
const SITE_ORIGIN = siteUrl.origin
const BASE = siteUrl.pathname.replace(/\/+$/, '') || '/'

// https://astro.build/config
export default defineConfig({
  site: SITE_ORIGIN,
  base: BASE,
  // Astro 7 defaults to 'jsx' whitespace handling, which swallows inline spaces; restore v4's true behavior
  compressHTML: true,
  integrations: [sitemap()],
  markdown: {
    // Astro's built-in highlighting must stay off: it runs before user rehype plugins and
    // consumes the language-* classes on <code>, leaving rehypeCodeBlock without a language
    // and falling back to plain text. Note that the unified() factory does not accept
    // syntaxHighlight; putting it inside is silently ignored.
    syntaxHighlight: false,
    // Astro 7's default Sätteri processor does not support custom remark/rehype plugins, so switch back to the unified pipeline explicitly
    processor: unified({
      smartypants: false,
      remarkPlugins: [remarkMath, remarkDirective, remarkEmbed, remarkSpoiler, remarkReadingTime],
      rehypePlugins: [
        rehypeHeadingIds,
        rehypeKatex,
        [rehypeLink, { base: BASE }],
        [rehypeImage, { base: BASE }],
        rehypeHeading,
        rehypeCodeBlock,
        rehypeCodeHighlight,
        rehypeTableBlock,
      ],
      remarkRehype: { footnoteLabel: 'References', footnoteBackLabel: 'Back to content' },
    }),
  },
  vite: {
    plugins: [tailwindcss()],
    build: {
      rollupOptions: {
        // The Pagefind runtime is generated into dist/pagefind by the post-build CLI and is
        // not bundled; the client loads it dynamically as "base + pagefind/pagefind.js", so
        // allow any base prefix by suffix here.
        external: [/\/pagefind\/pagefind\.js$/],
      },
    },
  },
})
