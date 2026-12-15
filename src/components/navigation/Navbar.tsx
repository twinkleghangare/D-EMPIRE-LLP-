import { useEffect, useRef, useState } from 'react'
import { AudioLines, ChevronDown, Menu, Moon, Sun, VolumeX, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui'
import { SERVICES_NAV } from '@/data/services'
import { useTheme } from '@/hooks/useTheme'
import { cn } from '@/lib/cn'
import { soundEngine } from '@/lib/soundEngine'

export function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const [scrolled, setScrolled] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [ambientOn, setAmbientOn] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setServicesOpen(false)
        setMobileOpen(false)
      }
    }
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    document.addEventListener('mousedown', onClickOutside)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('mousedown', onClickOutside)
    }
  }, [])

  const handleToggleAmbient = () => {
    const next = soundEngine.toggleAmbient()
    setAmbientOn(next)
  }

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled ? 'pt-3 px-4' : 'pt-4 px-4',
      )}
    >
      <div className="mx-auto flex h-14 max-w-[var(--container-max)] items-center justify-between gap-3">
        {/* Left Brand Pill */}
        <Link
          to="/"
          onClick={() => soundEngine.playTone(440, 0.12, 0.03)}
          className="surface-glass inline-flex h-11 items-center gap-2.5 rounded-full px-4 font-[var(--font-display)] text-sm font-bold tracking-tight"
        >
          <span className="inline-grid h-6 w-6 place-items-center rounded-full bg-[var(--accent-primary)] text-[10px] font-bold text-[var(--text-on-accent)]">
            DE
          </span>
          <span>D EMPIRE LLP</span>
        </Link>

        {/* Center Numbered Pill Nav (Brackets Labs / Maciej style) */}
        <nav
          aria-label="Main navigation"
          className="surface-glass hidden lg:flex h-11 items-center gap-1 rounded-full px-2 text-xs font-medium"
        >
          <a
            href="/#top"
            onClick={() => soundEngine.playTone(440, 0.1, 0.025)}
            className="rounded-full px-3 py-1.5 text-[var(--text-primary)] bg-[var(--bg-subtle)]/90"
          >
            01 HOME
          </a>

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              onClick={() => {
                soundEngine.playTone(493.88, 0.1, 0.025)
                setServicesOpen((prev) => !prev)
              }}
              className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              02 SERVICES
              <ChevronDown
                className={cn('h-3.5 w-3.5 transition-transform duration-200', servicesOpen && 'rotate-180')}
              />
            </button>

            {servicesOpen && (
              <div
                role="menu"
                className="surface-glass absolute left-0 top-full mt-3 w-[460px] rounded-[var(--radius-xl)] p-3 grid grid-cols-2 gap-1.5"
              >
                {SERVICES_NAV.map((item) => (
                  <Link
                    key={item.slug}
                    to={`/services/${item.slug}`}
                    role="menuitem"
                    onClick={() => {
                      soundEngine.playTone(554.37, 0.12, 0.03)
                      setServicesOpen(false)
                    }}
                    className="rounded-[var(--radius-md)] p-2.5 transition-colors hover:bg-[var(--bg-subtle)]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-medium text-[var(--text-primary)]">{item.title}</span>
                      <span className="font-mono-label text-[10px] text-[var(--accent-secondary)]">
                        {item.category}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-[var(--text-muted)] line-clamp-1">{item.shortDesc}</p>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <a
            href="/#portfolio"
            onClick={() => soundEngine.playTone(523.25, 0.1, 0.025)}
            className="rounded-full px-3 py-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            03 WORK
          </a>
          <a
            href="/#process"
            onClick={() => soundEngine.playTone(587.33, 0.1, 0.025)}
            className="rounded-full px-3 py-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            04 PROCESS
          </a>
          <a
            href="/#pricing"
            onClick={() => soundEngine.playTone(659.25, 0.1, 0.025)}
            className="rounded-full px-3 py-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            05 PRICING
          </a>
          <Link
            to="/blog"
            onClick={() => soundEngine.playTone(698.46, 0.1, 0.025)}
            className="rounded-full px-3 py-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            06 BLOG
          </Link>
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleToggleAmbient}
            aria-label={ambientOn ? 'Stop ambient soundscape' : 'Play ambient soundscape'}
            title={ambientOn ? 'Ambient Sound ON' : 'Play Ambient Sound'}
            className={cn(
              'surface-glass inline-flex h-10 w-10 items-center justify-center rounded-full cursor-pointer transition-colors',
              ambientOn ? 'text-[#C18DB4] border-[#C18DB4]/60' : 'text-[var(--text-secondary)]',
            )}
          >
            {ambientOn ? <AudioLines className="h-4 w-4 animate-pulse" /> : <VolumeX className="h-4 w-4" />}
          </button>

          <Button
            variant="glass"
            size="sm"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            className="h-10 w-10 rounded-full px-0"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>

          <a href="/#contact" className="hidden sm:inline-flex">
            <Button variant="primary" size="sm" className="h-10 rounded-full px-4">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Open to projects
            </Button>
          </a>

          <Button
            variant="glass"
            size="sm"
            className="lg:hidden h-10 w-10 rounded-full px-0"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden mx-auto max-w-[var(--container-max)] mt-2 surface-glass rounded-[var(--radius-xl)] p-5 space-y-4">
          <div className="space-y-1">
            <p className="font-mono-label text-[11px] text-[var(--text-muted)] pb-1">Services</p>
            <div className="grid grid-cols-1 gap-1">
              {SERVICES_NAV.map((item) => (
                <Link
                  key={item.slug}
                  to={`/services/${item.slug}`}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-[var(--radius-sm)] px-2.5 py-2 text-sm text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
                >
                  {item.title}
                </Link>
              ))}
            </div>
          </div>
          <div className="border-t border-[var(--border-subtle)] pt-3 flex flex-col gap-2">
            <a href="/#process" onClick={() => setMobileOpen(false)} className="px-2.5 py-1.5 text-sm">
              04 Process
            </a>
            <a href="/#pricing" onClick={() => setMobileOpen(false)} className="px-2.5 py-1.5 text-sm">
              05 Pricing
            </a>
            <Link to="/blog" onClick={() => setMobileOpen(false)} className="px-2.5 py-1.5 text-sm">
              06 Blog
            </Link>
            <a href="/#contact" onClick={() => setMobileOpen(false)}>
              <Button variant="primary" className="w-full rounded-full">
                Open to projects
              </Button>
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
