import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui'
import { SERVICES_NAV } from '@/data/services'
import { cn } from '@/lib/cn'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const location = useLocation()
  const navigate = useNavigate()

  const handleSectionClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault()
    setServicesOpen(false)
    setMobileOpen(false)
    if (location.pathname === '/') {
      window.history.replaceState(null, '', `/#${sectionId}`)
      const el = document.getElementById(sectionId)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
      } else if (sectionId === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    } else {
      navigate(`/#${sectionId}`)
    }
  }

  const isSectionActive = (sectionId: string) => {
    if (location.pathname !== '/') return false
    if (sectionId === 'top') return !location.hash || location.hash === '#top'
    return location.hash === `#${sectionId}`
  }

  const isServicesActive = location.pathname.startsWith('/services')
  const isBlogActive = location.pathname.startsWith('/blog')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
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

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200',
        scrolled
          ? 'bg-white/95 border-[var(--border-subtle)] shadow-[var(--shadow-glass)] backdrop-blur-sm'
          : 'bg-[var(--bg-canvas)]/90 border-transparent',
      )}
    >
      <div className="mx-auto flex h-16 max-w-[var(--container-max)] items-center justify-between gap-4 px-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 text-base font-semibold tracking-tight text-[var(--accent-primary)]"
        >
          <span className="inline-grid h-7 w-7 place-items-center rounded-[var(--radius-sm)] bg-[var(--accent-primary)] text-xs font-bold text-white">
            DE
          </span>
          <span>D EMPIRE LLP</span>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-7 text-sm">
          <a
            href="/#top"
            onClick={(e) => handleSectionClick(e, 'top')}
            className={cn(
              'transition-colors hover:text-[var(--accent-primary)]',
              isSectionActive('top')
                ? 'font-semibold text-[var(--accent-primary)]'
                : 'text-[var(--text-secondary)]',
            )}
          >
            Home
          </a>

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              onClick={() => setServicesOpen((prev) => !prev)}
              className={cn(
                'inline-flex items-center gap-1 transition-colors hover:text-[var(--accent-primary)] cursor-pointer py-2',
                isServicesActive
                  ? 'font-semibold text-[var(--accent-primary)]'
                  : 'text-[var(--text-secondary)]',
              )}
            >
              Services
              <ChevronDown
                className={cn('h-4 w-4 transition-transform duration-150', servicesOpen && 'rotate-180')}
              />
            </button>

            {servicesOpen && (
              <div
                role="menu"
                className="absolute left-0 top-full mt-2 w-[460px] rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-white p-3 shadow-[var(--shadow-card)] grid grid-cols-2 gap-1.5"
              >
                {SERVICES_NAV.map((item) => (
                  <Link
                    key={item.slug}
                    to={`/services/${item.slug}`}
                    role="menuitem"
                    onClick={() => setServicesOpen(false)}
                    className="rounded-[var(--radius-md)] p-2.5 transition-colors hover:bg-[var(--bg-subtle)]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-medium text-[var(--text-primary)]">{item.title}</span>
                      <span className="text-[11px] font-medium text-[var(--accent-secondary)]">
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
            onClick={(e) => handleSectionClick(e, 'portfolio')}
            className={cn(
              'transition-colors hover:text-[var(--accent-primary)]',
              isSectionActive('portfolio')
                ? 'font-semibold text-[var(--accent-primary)]'
                : 'text-[var(--text-secondary)]',
            )}
          >
            Projects
          </a>
          <a
            href="/#process"
            onClick={(e) => handleSectionClick(e, 'process')}
            className={cn(
              'transition-colors hover:text-[var(--accent-primary)]',
              isSectionActive('process')
                ? 'font-semibold text-[var(--accent-primary)]'
                : 'text-[var(--text-secondary)]',
            )}
          >
            Process
          </a>
          <a
            href="/#pricing"
            onClick={(e) => handleSectionClick(e, 'pricing')}
            className={cn(
              'transition-colors hover:text-[var(--accent-primary)]',
              isSectionActive('pricing')
                ? 'font-semibold text-[var(--accent-primary)]'
                : 'text-[var(--text-secondary)]',
            )}
          >
            Pricing
          </a>
          <Link
            to="/blog"
            className={cn(
              'transition-colors hover:text-[var(--accent-primary)]',
              isBlogActive
                ? 'font-semibold text-[var(--accent-primary)]'
                : 'text-[var(--text-secondary)]',
            )}
          >
            Blog
          </Link>
        </nav>

        {/* Right CTA */}
        <div className="flex items-center gap-2.5">
          <a
            href="/#contact"
            onClick={(e) => handleSectionClick(e, 'contact')}
            className="hidden sm:inline-flex"
          >
            <Button variant="primary" size="sm" className="rounded-full px-5">
              Contact Us
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </a>

          <Button
            variant="outline"
            size="sm"
            className="lg:hidden h-9 w-9 px-0"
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
        <div className="lg:hidden mx-auto max-w-[var(--container-max)] border-t border-[var(--border-subtle)] bg-white p-5 space-y-4 shadow-[var(--shadow-card)]">
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] pb-1">
              Services
            </p>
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
              Process
            </a>
            <a href="/#pricing" onClick={() => setMobileOpen(false)} className="px-2.5 py-1.5 text-sm">
              Pricing
            </a>
            <Link to="/blog" onClick={() => setMobileOpen(false)} className="px-2.5 py-1.5 text-sm">
              Blog
            </Link>
            <a href="/#contact" onClick={() => setMobileOpen(false)}>
              <Button variant="primary" className="w-full rounded-full">
                Contact Us
              </Button>
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
