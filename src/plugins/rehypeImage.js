import { h } from 'hastscript'
import { visit } from 'unist-util-visit'

// Root-relative image paths (starting with /): prefix them with the deploy base, matching
// rehypeLink. Content authors keep writing root-relative paths like /xxx.webp without needing
// to know about subpaths.
export function rehypeImage(options = {}) {
  const base = (options.base || '').replace(/\/$/, '')
  return function (tree) {
    visit(tree, 'element', (node, index, parent) => {
      if (node.tagName === 'p' && node.children.length === 1) {
        const child = node.children[0]
        if (child.tagName === 'img') {
          parent.children[index] = buildFigure(child, base)
        }
      } else if (node.tagName === 'img') {
        parent.children[index] = buildImage(node, base)
      }
    })
  }
}

function withBase(src, base) {
  if (
    base &&
    typeof src === 'string' &&
    src.startsWith('/') &&
    src !== base &&
    !src.startsWith(`${base}/`)
  ) {
    return `${base}${src}`
  }
  return src
}

function buildImage(node, base) {
  const imgProps = { ...node.properties, src: withBase(node.properties.src, base) }

  return h('img', { ...imgProps, loading: 'lazy' })
}

function buildFigure(node, base) {
  let imgTitle = node.properties.title
  if (imgTitle) {
    imgTitle = imgTitle.trim()
  }

  return h('figure', null, [buildImage(node, base), imgTitle ? h('figcaption', imgTitle) : null])
}
