// Single clipboard write implementation (originally inside CodeCopyButton, now shared by three callers):
// prefer the Clipboard API, falling back to execCommand on failure (insecure context, restricted permissions).
// Returns whether the write actually succeeded so callers can choose the right message and avoid false
// success toasts when the copy failed.
export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // Fall back to execCommand when the Clipboard API is unavailable (insecure context, etc.)
    const ta = document.createElement('textarea')
    ta.value = text
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    let ok = false
    try {
      ok = document.execCommand('copy')
    } catch {
      ok = false
    }
    ta.remove()
    return ok
  }
}
