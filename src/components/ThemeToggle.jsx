import { Moon, Sun } from 'lucide-react'
import { Button } from './Button.jsx'

export function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === 'dark'
  const Icon = isDark ? Sun : Moon
  const nextTheme = isDark ? 'light' : 'dark'

  return (
    <Button
      variant="secondary"
      className="size-11 rounded-full"
      compact
      onClick={onToggle}
      aria-label={`Switch to ${nextTheme} theme`}
      title={`Switch to ${nextTheme} theme`}
    >
      <Icon aria-hidden="true" size={18} strokeWidth={1.8} />
    </Button>
  )
}
