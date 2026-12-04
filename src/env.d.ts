/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />

// Cross-component window bus. Component scripts re-run with View Transitions, so
// state and "bind once" guards must live on window and survive closures. Declaring
// them here makes typo'd keys fail at compile time instead of silently at runtime.

/** Hysteresis state for the two-state header (see getHeaderMetaState in Header.astro) */
interface FolioHeaderMetaState {
  meta: boolean
  minY: number
  maxY: number
}

/** Current image list and index for ImageLightbox (see getState in ImageLightbox.astro) */
interface FolioLightboxState {
  items: { src: string; alt: string }[]
  index: number
}

/** Lightweight toast injected by Layout; matches the export from src/scripts/toast.ts */
interface FolioToast {
  success: (message: string) => void
  info: (message: string) => void
  error: (message: string) => void
}

declare global {
  /** Data for one Pagefind result (the fields SearchPanel actually renders) */
  interface PagefindResultData {
    url: string
    excerpt: string
    meta: { title: string }
  }

  /** Handle for one Pagefind result; data() resolves the full record asynchronously */
  interface PagefindSearchResult {
    data: () => Promise<PagefindResultData>
  }

  /** Pagefind runtime module (generated at /pagefind/pagefind.js after build; no official types) */
  interface Pagefind {
    search: (term: string) => Promise<{ results: PagefindSearchResult[] }>
  }

  interface Window {
    /** Registered by SearchPanel; called by the header search button */
    __openSearch?: () => void
    toast?: FolioToast
    __headerMetaState?: FolioHeaderMetaState
    __lightboxState?: FolioLightboxState
    /* Guards that keep each component's global listeners bound only once */
    __searchHotkeyBound?: boolean
    __headerScrollBound?: boolean
    __menuEscBound?: boolean
    __menuResizeBound?: boolean
    __giscusThemeBound?: boolean
    __themeMediaBound?: boolean
    __tocScrollBound?: boolean
    __readingProgressBound?: boolean
    __readingProgressBarBound?: boolean
    __lightboxGlobalBound?: boolean
    __backToTopBound?: boolean
    __postCardHoverBound?: boolean
  }
}

export {}
