// Single source of truth for link generation: every root-relative internal path goes through
// here to get the deploy base. import.meta.env.BASE_URL has no trailing slash (it is '/' for
// root deploys), so strip it for normalization and let callers ignore the details.
// Paths in config.json and content stay root-relative (e.g. '/posts/guide'); call this only when
// generating the final href/src to add the prefix and avoid double-prefixing.
const basePrefix = import.meta.env.BASE_URL.replace(/\/$/, '')

export function withBase(path: string): string {
  if (!path.startsWith('/')) return path
  if (!basePrefix) return path
  if (path === basePrefix || path.startsWith(`${basePrefix}/`)) return path
  return `${basePrefix}${path}`
}
