import rehypeShiki from '@shikijs/rehype'

export const rehypeCodeHighlight = [
  rehypeShiki,
  {
    themes: {
      // Use the high-contrast light variant: the original github-light string green #22863A has
      // only 4.2:1 against the code background and fails WCAG AA (Lighthouse accessibility
      // penalty); the HC version keeps the same hue family and meets contrast.
      light: 'github-light-high-contrast',
      dark: 'github-dark',
    },
    defaultColor: false,
  },
]
