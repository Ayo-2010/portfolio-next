export type Theme = 'light' | 'dark'

export function useTheme() {
  const theme = useState<Theme>('theme', () => 'light')
  const isDark = computed(() => theme.value === 'dark')

  function apply(next: Theme) {
    theme.value = next
    if (import.meta.client) {
      document.documentElement.dataset.theme = next
      document.documentElement.style.colorScheme = next
      try {
        localStorage.setItem('theme', next)
      } catch {
        /* storage can be unavailable in private mode */
      }
    }
  }

  function init() {
    if (!import.meta.client) return
    let stored: string | null = null
    try {
      stored = localStorage.getItem('theme')
    } catch {
      stored = null
    }
    const system: Theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    apply(stored === 'light' || stored === 'dark' ? stored : system)
  }

  function toggle() {
    apply(isDark.value ? 'light' : 'dark')
  }

  return { theme: readonly(theme), isDark, init, toggle }
}
