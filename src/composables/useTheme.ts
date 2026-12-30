import { readonly, ref } from 'vue'

export type Theme = 'light' | 'dark'

const STORAGE_KEY = 'lesson-studio-theme'
const initialTheme = (): Theme => {
  const rootTheme = document.documentElement.dataset.theme
  if (rootTheme === 'dark' || rootTheme === 'light') return rootTheme
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}
const theme = ref<Theme>(initialTheme())

function apply(themeValue: Theme) {
  document.documentElement.dataset.theme = themeValue
  document.documentElement.style.colorScheme = themeValue
  const meta = document.querySelector('meta[name="theme-color"]')
  meta?.setAttribute('content', themeValue === 'dark' ? '#171923' : '#f6f7fb')
}

function setTheme(themeValue: Theme) {
  theme.value = themeValue
  apply(themeValue)
  try {
    localStorage.setItem(STORAGE_KEY, themeValue)
  } catch (error) {
    console.warn('Unable to save lesson theme.', error)
  }
}

function toggleTheme() {
  setTheme(theme.value === 'dark' ? 'light' : 'dark')
}

apply(theme.value)

export function useTheme() {
  return {
    theme: readonly(theme),
    setTheme,
    toggleTheme,
  }
}
