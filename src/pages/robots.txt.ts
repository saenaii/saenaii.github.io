import type { APIRoute } from 'astro'

// import.meta.env.SITE is only the origin, so the sitemap URL needs the deploy base subpath;
// BASE_URL has no trailing slash, so normalize before joining.
const base = import.meta.env.BASE_URL.replace(/\/$/, '')

const robotsTxt = `
User-agent: *
Allow: /

Disallow: ${base}/_astro/
Disallow: ${base}/fonts/

Sitemap: ${import.meta.env.SITE}${base}/sitemap-index.xml
`.trim()

export const GET: APIRoute = () => {
  return new Response(robotsTxt, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  })
}
