import { getCollection, render } from 'astro:content'

// Get all posts
async function getAllPosts() {
  const allPosts = await getCollection('posts', ({ data }) => {
    return import.meta.env.PROD ? data.draft !== true : true
  })

  return allPosts
}

// Get all posts sorted by date ascending (oldest first)
async function getOldestPosts() {
  const allPosts = await getAllPosts()

  return allPosts.sort((a, b) => {
    return a.data.date.valueOf() - b.data.date.valueOf()
  })
}

// Get all posts sorted by date descending (newest first)
export async function getNewestPosts() {
  const allPosts = await getAllPosts()

  return allPosts.sort((a, b) => {
    return b.data.date.valueOf() - a.data.date.valueOf()
  })
}

// Get all posts with sticky first, then by date descending
export async function getSortedPosts() {
  const allPosts = await getAllPosts()

  return allPosts.sort((a, b) => {
    if (a.data.sticky !== b.data.sticky) {
      return b.data.sticky - a.data.sticky
    } else {
      return b.data.date.valueOf() - a.data.date.valueOf()
    }
  })
}

// Total word count across all posts
export async function getAllPostsWordCount() {
  const allPosts = await getAllPosts()

  const promises = allPosts.map((post) => {
    return render(post)
  })

  const res = await Promise.all(promises)

  const wordCount = res.reduce((count, cur) => {
    return count + cur.remarkPluginFrontmatter.words
  }, 0)

  return wordCount
}

// Convert to a URL-safe slug: remove dots, replace whitespace with hyphens, lowercase
export function slugify(text: string) {
  // On top of the original rules (remove dots, whitespace to hyphens, lowercase), also
  // normalize URL-reserved characters (/ ? # & + \) to hyphens so tags like C# or CI/CD
  // don't produce broken links; trim leading/trailing hyphens.
  return text
    .replace(/\./g, '')
    .replace(/[\s/?#&+\\]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .toLowerCase()
}

// Get all categories
export async function getAllCategories() {
  const oldestPosts = await getOldestPosts()

  const allCategories = oldestPosts.reduce<{ slug: string; name: string; count: number }[]>(
    (acc, cur) => {
      if (cur.data.category) {
        const slug = slugify(cur.data.category)
        const index = acc.findIndex((category) => category.slug === slug)
        if (index === -1) {
          acc.push({
            slug,
            name: cur.data.category,
            count: 1,
          })
        } else {
          acc[index].count += 1
        }
      }
      return acc
    },
    [],
  )

  return allCategories
}

// Get all tags
export async function getAllTags() {
  const oldestPosts = await getOldestPosts()

  const allTags = oldestPosts.reduce<{ slug: string; name: string; count: number }[]>(
    (acc, cur) => {
      cur.data.tags.forEach((tag) => {
        const slug = slugify(tag)
        const index = acc.findIndex((tag) => tag.slug === slug)
        if (index === -1) {
          acc.push({
            slug,
            name: tag,
            count: 1,
          })
        } else {
          acc[index].count += 1
        }
      })
      return acc
    },
    [],
  )

  return allTags
}

// Get popular tags
export async function getHotTags(len = 5) {
  const allTags = await getAllTags()

  return allTags
    .sort((a, b) => {
      return b.count - a.count
    })
    .slice(0, len)
}
