import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { ThemeToggle } from './ThemeToggle.jsx'
import { useTheme } from '../hooks/useTheme.js'

const links = [
  { href: '#projects', label: 'Projects' },
  { href: '#focus', label: 'Focus' },
  { href: '#experience', label: 'Experience' },
  { href: '#notes', label: 'Notes' },
  { href: '#skills', label: 'Skills' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef(null)
  const { theme, toggleTheme } = useTheme()

  function closeMenu() {
    setMenuOpen(false)
  }

  useEffect(() => {
    if (!menuOpen) return undefined

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    const desktopQuery = window.matchMedia('(min-width: 64rem)')
    const closeAtDesktop = () => setMenuOpen(false)
    window.addEventListener('keydown', handleKeyDown)
    desktopQuery.addEventListener('change', closeAtDesktop)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      desktopQuery.removeEventListener('change', closeAtDesktop)
    }
  }, [menuOpen])

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="sticky top-0 z-40 border-b border-border bg-canvas/85 shadow-sm shadow-black/[0.03] backdrop-blur-xl">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/70 to-transparent" aria-hidden="true" />
        <div className="container-page flex min-h-[5rem] items-center justify-between gap-4">
          <button
            ref={menuButtonRef}
            id="mobile-menu-toggle"
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-surface-raised focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus lg:hidden"
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" size={19} /> : <Menu aria-hidden="true" size={19} />}
          </button>

          <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
            {links.map((link) => <a className="rounded-full px-2.5 py-2 text-[1rem] font-medium text-muted transition-colors hover:bg-surface-raised hover:text-foreground xl:px-3" href={link.href} key={link.href}>{link.label}</a>)}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
          </div>
        </div>

        <nav id="mobile-navigation" aria-label="Mobile navigation" className={`${menuOpen ? 'block' : 'hidden'} border-t border-border bg-canvas px-6 py-3 lg:hidden`}>
          <div className="container-page grid gap-1">
            {links.map((link) => <a className="rounded-lg px-3 py-2.5 text-sm text-muted transition-colors hover:bg-surface-raised hover:text-foreground" href={link.href} key={link.href} onClick={closeMenu}>{link.label}</a>)}
          </div>
        </nav>
      </header>
    </>
  )
}
