import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Menu, X } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Link, useLocation } from 'react-router-dom'
import { MOTION_EASE } from '@/components/motion/easings'
import { Button } from '@/components/ui'
import { SERVICES_NAV } from '@/data/services'
import { cn } from '@/lib/cn'

const HASH_TO_NAV: Record<string, string> = {
  '#top': 'home',
  '#about': 'home',
  '#automation': 'services',
  '#services': 'services',
  '#why-us': 'services',
  '#process': 'services',
  '#portfolio': 'work',
  '#capabilities': 'work',
  '#pricing': 'pricing',
  '#testimonials': 'pricing',
  '#faq': 'pricing',
  '#blog': 'blog',
  '#contact': 'contact',
  '#contact-form': 'contact',
}

const SECTION_IDS = [
  'top',
  'about',
  'automation',
  'services',
  'why-us',
  'process',
  'portfolio',
  'capabilities',
  'pricing',
  'testimonials',
  'faq',
  'blog',
  'contact',
]

const CLICK_ID_TO_NAV: Record<string, string> = {
  top: 'home',
  about: 'home',
  automation: 'services',
  services: 'services',
  process: 'services',
  portfolio: 'work',
  capabilities: 'work',
  pricing: 'pricing',
  blog: 'blog',
  contact: 'contact',
}

const MOBILE_NAV_LINKS = [
  { label: 'Home', id: 'top', key: 'home' },
  { label: 'Services', id: 'services', key: 'services' },
  { label: 'AI & Automation', id: 'automation', key: 'services', highlight: true },
  { label: 'Work', id: 'portfolio', key: 'work' },
  { label: 'Pricing', id: 'pricing', key: 'pricing' },
  { label: 'Blog', id: 'blog', key: 'blog' },
]

const MOBILE_LIST_VARIANTS = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.035,
      delayChildren: 0.04,
    },
  },
}

const MOBILE_ITEM_VARIANTS = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.24, ease: MOTION_EASE },
  },
}

/**
 * Consolidated 5-item + Contact CTA Navigation with IntersectionObserver scrollspy
 * (rootMargin: '-38% 0px -54% 0px') so active states track visible sections reliably.
 */
export function Navbar() {
  const prefersReduced = useReducedMotion()
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrollSection, setScrollSection] = useState<string>('home')
  const dropdownRef = useRef<HTMLDivElement>(null)

  const activeSection = location.pathname.startsWith('/blog')
    ? 'blog'
    : location.pathname.startsWith('/services')
      ? 'services'
      : location.pathname !== '/'
        ? 'home'
        : scrollSection

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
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

  useEffect(() => {
    if (location.pathname !== '/') return

    const visibleSet = new Set<string>()
    let rafId = 0

    const syncSection = (sectionId: string) => {
      const hash = `#${sectionId}`
      const navKey = HASH_TO_NAV[hash]
      if (navKey) {
        setScrollSection((prev) => (prev === navKey ? prev : navKey))
      }
      if (window.location.hash !== hash) {
        window.history.replaceState(null, '', `/${hash}`)
      }
    }

    const resolveActive = () => {
      const lockUntil = (window as unknown as { __deHashLockUntil?: number }).__deHashLockUntil || 0
      if (Date.now() < lockUntil) return

      if (window.scrollY < 80) {
        syncSection('top')
        return
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 28) {
        syncSection('contact')
        return
      }

      const topMatch = SECTION_IDS.find((id) => visibleSet.has(id))
      if (topMatch) {
        syncSection(topMatch)
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleSet.add(entry.target.id)
          } else {
            visibleSet.delete(entry.target.id)
          }
        }
        resolveActive()
      },
      {
        rootMargin: '-40% 0px -55% 0px',
        threshold: 0,
      },
    )

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }

    const onEdgeScroll = () => {
      if (rafId) return
      rafId = window.requestAnimationFrame(() => {
        rafId = 0
        if (
          window.scrollY < 80 ||
          window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 28
        ) {
          resolveActive()
        }
      })
    }

    const initTimer = window.setTimeout(() => {
      if (location.hash && HASH_TO_NAV[location.hash]) {
        setScrollSection(HASH_TO_NAV[location.hash])
      } else {
        resolveActive()
      }
    }, 0)

    window.addEventListener('scroll', onEdgeScroll, { passive: true })
    return () => {
      window.clearTimeout(initTimer)
      observer.disconnect()
      window.removeEventListener('scroll', onEdgeScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [location.pathname, location.hash])

  const scrollToHashIfHome = (id: string) => {
    ;(window as unknown as { __deHashLockUntil?: number }).__deHashLockUntil = Date.now() + 900
    if (CLICK_ID_TO_NAV[id]) {
      setScrollSection(CLICK_ID_TO_NAV[id])
    }
    if (location.pathname !== '/') return
    window.history.replaceState(null, '', `/#${id}`)
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const navLinkClass = (key: string) =>
    cn(
      'relative z-10 rounded-[8px] px-3.5 py-2 text-sm font-medium transition-colors',
      activeSection === key
        ? 'text-[#F8FAFC] font-semibold'
        : 'text-[#CBD5E1] hover:text-[#F8FAFC]',
    )

  const renderActiveIndicator = (key: string) =>
    activeSection === key ? (
      <motion.span
        layoutId="nav-active-pill"
        transition={{ type: 'spring', stiffness: 400, damping: 34 }}
        className="absolute inset-0 -z-10 rounded-[8px] bg-[#7C3AED] border-b-2 border-[#8B5CF6]"
      />
    ) : null

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b transition-[height,background-color,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]',
        scrolled
          ? 'h-[68px] border-white/12 bg-[#17142B]/95 backdrop-blur-md shadow-[0_8px_28px_rgba(15,31,61,0.08)]'
          : 'h-[78px] border-white/10 bg-[#17142B]/90 backdrop-blur-sm',
      )}
    >
      <div className="site-container flex h-full items-center justify-between gap-4">
        {/* Brand Identity */}
        <Link
          to="/#top"
          onClick={() => scrollToHashIfHome('top')}
          className="inline-flex items-center gap-2.5 shrink-0"
        >
          <span className="grid h-9 w-9 place-items-center rounded-[8px] bg-[#7C3AED] ring-1 ring-[#B58E44]/45 text-xs font-semibold tracking-tight text-[#F8FAFC]">
            DE
          </span>
          <div className="leading-tight">
            <span className="block text-sm font-semibold tracking-tight text-[#F8FAFC]">
              D EMPIRE LLP
            </span>
            <span className="hidden sm:block text-[11px] font-medium text-[#94A3B8]">
              Web · Apps · Automation
            </span>
          </div>
        </Link>

        {/* Consolidated 5-Item Desktop Nav + Contact CTA */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1">
          <Link to="/#top" onClick={() => scrollToHashIfHome('top')} className={navLinkClass('home')}>
            {renderActiveIndicator('home')}
            Home
          </Link>

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              onClick={() => setServicesOpen((prev) => !prev)}
              className={cn(navLinkClass('services'), 'inline-flex items-center gap-1 cursor-pointer')}
            >
              {renderActiveIndicator('services')}
              Services
              <ChevronDown
                className={cn('h-3.5 w-3.5 transition-transform duration-200', servicesOpen && 'rotate-180')}
              />
            </button>

            <AnimatePresence>
              {servicesOpen && (
                <motion.div
                  role="menu"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.16, ease: 'easeOut' }}
                  className="absolute left-0 top-full mt-2 w-[500px] rounded-xl border border-white/12 bg-[#1C1933] p-3 grid grid-cols-2 gap-1.5 shadow-[0_18px_48px_rgba(15,31,61,0.12)] origin-top-left"
                >
                  <div className="col-span-2 grid grid-cols-3 gap-1.5 pb-1">
                    <Link
                      to="/#services"
                      role="menuitem"
                      onClick={() => {
                        setServicesOpen(false)
                        scrollToHashIfHome('services')
                      }}
                      className="rounded-lg bg-[#17142B] px-3 py-2 text-xs font-semibold text-[#F8FAFC] border border-[#8B5CF6]/30 hover:border-[#8B5CF6]"
                    >
                      All Services →
                    </Link>
                    <Link
                      to="/#automation"
                      role="menuitem"
                      onClick={() => {
                        setServicesOpen(false)
                        scrollToHashIfHome('automation')
                      }}
                      className="rounded-lg bg-[#17142B] px-3 py-2 text-xs font-semibold text-[#F8FAFC] border border-white/10 hover:border-[#8B5CF6]"
                    >
                      AI &amp; Automation
                    </Link>
                    <Link
                      to="/#process"
                      role="menuitem"
                      onClick={() => {
                        setServicesOpen(false)
                        scrollToHashIfHome('process')
                      }}
                      className="rounded-lg bg-[#17142B] px-3 py-2 text-xs font-semibold text-[#F8FAFC] border border-white/10 hover:border-[#8B5CF6]"
                    >
                      How We Work
                    </Link>
                  </div>
                  {SERVICES_NAV.map((item) => (
                    <Link
                      key={item.slug}
                      to={`/services/${item.slug}`}
                      role="menuitem"
                      onClick={() => setServicesOpen(false)}
                      className="rounded-lg p-2.5 transition-colors hover:bg-[#17142B]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[#F8FAFC]">{item.title}</span>
                        <span className="font-mono text-[10px] font-semibold text-[#A78BFA]">
                          {item.category}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11px] text-[#94A3B8] line-clamp-1">
                        {item.shortDesc}
                      </p>
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            to="/#portfolio"
            onClick={() => scrollToHashIfHome('portfolio')}
            className={navLinkClass('work')}
          >
            {renderActiveIndicator('work')}
            Work
          </Link>

          <Link
            to="/#pricing"
            onClick={() => scrollToHashIfHome('pricing')}
            className={navLinkClass('pricing')}
          >
            {renderActiveIndicator('pricing')}
            Pricing
          </Link>

          <Link
            to="/#blog"
            onClick={() => scrollToHashIfHome('blog')}
            className={navLinkClass('blog')}
          >
            {renderActiveIndicator('blog')}
            Blog
          </Link>
        </nav>

        {/* Contact Primary CTA & Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          <Link
            to="/#contact"
            onClick={() => scrollToHashIfHome('contact')}
            className={cn(
              'hidden sm:inline-flex h-11 items-center gap-1.5 rounded-[10px] px-5 text-sm font-semibold transition-all',
              activeSection === 'contact'
                ? 'bg-[#6D28D9] text-[#F8FAFC] ring-2 ring-[#B58E44]'
                : 'bg-[#7C3AED] text-[#F8FAFC] hover:bg-[#8B5CF6]',
            )}
          >
            Contact
          </Link>

          <Button
            variant="outline"
            size="sm"
            className="lg:hidden h-11 w-11 px-0 rounded-[10px]"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      {/* Smooth Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={
              prefersReduced
                ? { opacity: 0 }
                : { opacity: 0, clipPath: 'inset(0% 0% 100% 0%)', y: -6 }
            }
            animate={
              prefersReduced
                ? { opacity: 1 }
                : { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', y: 0 }
            }
            exit={
              prefersReduced
                ? { opacity: 0 }
                : { opacity: 0, clipPath: 'inset(0% 0% 100% 0%)', y: -6 }
            }
            transition={{ duration: 0.28, ease: MOTION_EASE }}
            className="lg:hidden border-b border-white/12 bg-[#1C1933] px-5 py-5 shadow-xl space-y-4 max-h-[82vh] overflow-y-auto origin-top"
          >
            <motion.div
              variants={prefersReduced ? undefined : MOBILE_LIST_VARIANTS}
              initial={prefersReduced ? false : 'hidden'}
              animate={prefersReduced ? false : 'visible'}
              className="grid grid-cols-2 gap-2 text-sm font-medium"
            >
              {MOBILE_NAV_LINKS.map((item) => {
                const isActive = activeSection === item.key
                return (
                  <motion.div
                    key={item.id}
                    variants={prefersReduced ? undefined : MOBILE_ITEM_VARIANTS}
                    className={item.highlight ? 'col-span-2' : undefined}
                  >
                    <Link
                      to={`/#${item.id}`}
                      onClick={() => {
                        setMobileOpen(false)
                        scrollToHashIfHome(item.id)
                      }}
                      className={cn(
                        'block rounded-lg px-3 py-2.5 transition-colors',
                        isActive
                          ? 'bg-[#7C3AED] text-[#F8FAFC] font-semibold'
                          : item.highlight
                            ? 'bg-[#7C3AED]/20 border border-[#8B5CF6]/30 text-[#F8FAFC] font-semibold'
                            : 'bg-[#17142B] text-[#F8FAFC] hover:bg-[#242040]',
                      )}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                )
              })}
            </motion.div>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.24, delay: 0.18, ease: MOTION_EASE }}
              className="border-t border-white/10 pt-3 space-y-1.5"
            >
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#A78BFA]">
                Services
              </p>
              <div className="grid grid-cols-1 gap-1">
                {SERVICES_NAV.map((item) => (
                  <Link
                    key={item.slug}
                    to={`/services/${item.slug}`}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-lg px-2.5 py-2 text-sm text-[#F8FAFC] hover:bg-[#17142B] transition-colors"
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            </motion.div>

            <Link
              to="/#contact"
              onClick={() => {
                setMobileOpen(false)
                scrollToHashIfHome('contact')
              }}
              className="block"
            >
              <Button variant="primary" className="w-full">
                Contact Us
              </Button>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
