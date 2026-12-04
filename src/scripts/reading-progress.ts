// Single source of truth for post reading progress: the header progress line (ReadingProgressBar)
// and the sidebar percentage (ReadingProgress) share this function so both always agree.
// The post body is #markdown-wrapper: scrollable distance = body offsetTop + body height − viewport height.
// Falls back to whole-page progress when no body exists; a body shorter than the viewport counts
// as fully read (1).
export function getReadingProgress(): number {
  const y = window.scrollY
  const article = document.querySelector<HTMLElement>('#markdown-wrapper')

  if (!article) {
    const total = document.documentElement.scrollHeight - window.innerHeight
    return total > 0 ? Math.min(1, Math.max(0, y / total)) : 0
  }

  const total = article.offsetTop + article.offsetHeight - window.innerHeight
  if (total <= 0) return 1
  return Math.min(1, Math.max(0, y / total))
}
