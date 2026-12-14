import { getCurrentInstance, onMounted, readonly, ref } from 'vue'

export type ThemeMode = 'light' | 'dark'

const STORAGE_KEY = 'speedwagon-theme'

const theme = ref<ThemeMode>('light')
let synced = false

function applyThemeToDom(mode: ThemeMode): void {
  if (typeof document === 'undefined') return
  if (mode === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark')
  } else {
    document.documentElement.removeAttribute('data-theme')
  }
}

function syncThemeFromStorage(): void {
  if (synced || typeof window === 'undefined') return
  synced = true
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === 'dark' || saved === 'light') {
      theme.value = saved
    } else {
      theme.value = 'light'
    }
  } catch {
    theme.value = 'light'
  }
  applyThemeToDom(theme.value)
}

export function useTheme() {
  if (typeof window !== 'undefined' && !synced) {
    if (getCurrentInstance()) {
      onMounted(syncThemeFromStorage)
    } else {
      syncThemeFromStorage()
    }
  }

  function setTheme(mode: ThemeMode): void {
    synced = true
    theme.value = mode
    applyThemeToDom(mode)
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(STORAGE_KEY, mode)
      } catch {
        // Ignore storage errors in restricted browsing modes
      }
    }
  }

  function toggleTheme(): void {
    setTheme(theme.value === 'dark' ? 'light' : 'dark')
  }

  return {
    theme: readonly(theme),
    setTheme,
    toggleTheme,
  }
}
