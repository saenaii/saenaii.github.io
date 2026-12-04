export function changePageTheme(theme: string) {
  document.documentElement.setAttribute('data-theme', theme)
}

export function getSystemTheme() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

const themeKey = 'gyoza-theme'

export function getLocalTheme() {
  const local = localStorage.getItem(themeKey)
  if (local === 'dark' || local === 'light') {
    return local
  } else {
    setLocalTheme('system')
    return 'system'
  }
}

export function setLocalTheme(theme: string) {
  localStorage.setItem(themeKey, theme)
}

// Single entry point for applying the three-state theme (ThemeCycler's single-icon rotation, the
// only control site-wide). Does three things synchronously: persist to localStorage, set
// data-theme-mode on <html> (drives which icon is visible), and resolve system into the actual
// light/dark applied to data-theme.
export function applyThemeMode(theme: string) {
  setLocalTheme(theme)
  document.documentElement.setAttribute('data-theme-mode', theme)
  changePageTheme(theme === 'system' ? getSystemTheme() : theme)
}
