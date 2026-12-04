// Site-wide scroll state: replaces the original jotai scrollInfo atoms + PageScrollInfoProvider
// (including the lodash throttle). Tracks scrollY and direction; subscribers receive the latest
// state after each throttled scroll. Listeners and state survive View Transitions navigation
// (the document is not reloaded).

export interface ScrollState {
  y: number
  direction: 'up' | 'down' | null
}

let state: ScrollState = { y: 0, direction: null }
let prevY = 0
let started = false
const listeners = new Set<(s: ScrollState) => void>()

function emit() {
  listeners.forEach((cb) => cb(state))
}

function update() {
  let currentTop = document.documentElement.scrollTop

  if (currentTop === 0) {
    const bodyStyle = document.body.style
    if (bodyStyle.position === 'fixed') {
      const bodyTop = bodyStyle.top
      currentTop = Math.abs(parseInt(bodyTop, 10))
    }
  }

  const direction = prevY - currentTop > 0 ? 'up' : 'down'
  prevY = currentTop
  state = { y: currentTop, direction }
  emit()
}

// Trailing throttle (same behavior as the original lodash throttle with { leading: false })
let trailingTimer: number | null = null
function onScroll() {
  if (trailingTimer !== null) return
  trailingTimer = window.setTimeout(() => {
    trailingTimer = null
    update()
  }, 16)
}

export function getScrollState(): ScrollState {
  return state
}

export function onScrollStateChange(cb: (s: ScrollState) => void) {
  listeners.add(cb)
  return () => {
    listeners.delete(cb)
  }
}

export function startScrollTracking() {
  if (started) return
  started = true
  update()
  window.addEventListener('scroll', onScroll, { passive: true })
  document.addEventListener('astro:page-load', update)
}
