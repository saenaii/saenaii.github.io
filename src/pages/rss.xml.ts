import rss from '@astrojs/rss'
import { site } from '@/config.json'
import { getSortedPosts } from '@/utils/content'
import { withBase } from '@/utils/url'

export async function GET() {
  const sortedPosts = await getSortedPosts()

  return rss({
    title: site.title,
    description: site.description,
    // Use the full site address from config (including the base subpath): context.site is only
    // the origin, so the channel link would lose the subpath; item links are joined as absolute
    // paths via new URL and won't be doubled.
    site: site.url,
    items: sortedPosts.map((post) => ({
      // @astrojs/rss only joins the site origin, so item links must carry the base prefix themselves
      link: withBase(`/posts/${post.id}`),
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.summary,
    })),
    customData: `<language>${site.lang}</language>`,
  })
}
