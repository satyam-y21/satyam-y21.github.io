import { useEffect, useState } from 'react'

const STORAGE_KEY = 'satyam-portfolio-theme'

function getSavedTheme() {
  if (typeof window === 'undefined') return 'dark'
  try {
    const savedTheme = window.localStorage.getItem(STORAGE_KEY)
    return savedTheme === 'light' || savedTheme === 'dark' ? savedTheme : 'dark'
  } catch {
    return 'dark'
  }
}

export function useTheme() {
  const [theme, setTheme] = useState(getSavedTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#101114' : '#f5f6f8')
    try {
      window.localStorage.setItem(STORAGE_KEY, theme)
    } catch {
      // The theme still works for this session when storage is unavailable.
    }
  }, [theme])

  const toggleTheme = () => setTheme((current) => current === 'dark' ? 'light' : 'dark')

  return { theme, toggleTheme }
}
