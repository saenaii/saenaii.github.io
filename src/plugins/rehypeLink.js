import { h } from 'hastscript'
import { visit } from 'unist-util-visit'

// External links: add rel/target and append an external-link icon (original behavior).
// Root-relative internal links (starting with /): prefix them with the deploy base, matching
// site-wide withBase(). Content authors keep writing root-relative paths like /posts/...
// without needing to know about subpaths.
export function rehypeLink(options = {}) {
  const base = (options.base || '').replace(/\/$/, '')
  return (tree) => {
    visit(tree, { tagName: 'a' }, (node, index, parent) => {
      const href = node.properties.href
      if (typeof href !== 'string') return
      const isExternal = /^https?:\/\//i.test(href)
      if (isExternal) {
        node.properties = {
          ...node.properties,
          rel: 'noopener noreferrer',
          target: '_blank',
        }
        parent.children[index] = node
        const icon = h('i', { class: 'iconfont icon-external-link' })
        parent.children.splice(index + 1, 0, icon)
      } else if (base && href.startsWith('/') && href !== base && !href.startsWith(`${base}/`)) {
        node.properties = { ...node.properties, href: `${base}${href}` }
        parent.children[index] = node
      }
    })
  }
}
