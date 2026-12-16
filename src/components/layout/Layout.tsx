import { useEffect, useRef, type ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'
import { BusinessAssistant } from '@/components/chatbot/BusinessAssistant'
import { MOTION_EASE } from '@/components/motion/easings'
import { SpotlightGrid } from '@/components/motion/SpotlightGrid'
import { Navbar } from '@/components/navigation/Navbar'
import { SERVICES_NAV } from '@/data/services'

const CURRENT_YEAR = new Date().getFullYear()

const SOCIAL_LINKS = [
  {
    label: 'LinkedIn',
    href: import.meta.env.VITE_LINKEDIN_URL || 'https://www.linkedin.com/company/d-empire-llp/about/',
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/Shubham2221/',
  },
  {
    label: 'YouTube',
    href: import.meta.env.VITE_YOUTUBE_URL || 'https://www.youtube.com/@dempirellpltd2529',
  },
  {
    label: 'Instagram',
    href: import.meta.env.VITE_INSTAGRAM_URL || 'https://www.instagram.com/p/Cu_0vQGLxxT/',
  },
  {
    label: 'WhatsApp',
    href: 'https://wa.me/919226681570',
  },
]

export function Layout({ children }: { children: ReactNode }) {
  const prefersReduced = useReducedMotion()
  const progressRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let rafId = 0
    const update = () => {
      rafId = 0
      const el = progressRef.current
      if (!el) return
      const doc = document.documentElement
      const max = doc.scrollHeight - window.innerHeight
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      el.style.transform = `scaleX(${ratio})`
    }
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <div className="min-h-screen flex flex-col bg-[#131124] text-[#F8FAFC]">
      <SpotlightGrid />

      {/* Zero-load GPU-composited top scroll progress bar */}
      <div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[60] h-[2.5px] bg-transparent pointer-events-none"
      >
        <div
          ref={progressRef}
          className="h-full w-full origin-left bg-gradient-to-r from-[#7C3AED] via-[#A78BFA] to-[#7C3AED]"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      <Navbar />

      <main className="relative z-10 flex-1">{children}</main>

      <BusinessAssistant />

      {/* Clean Corporate Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-[#17142B]/95 backdrop-blur-sm pt-14 pb-24 sm:pb-16 text-sm text-[#94A3B8]">
        <div className="site-container space-y-10">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.36, ease: MOTION_EASE }}
              className="md:col-span-5 space-y-4"
            >
              <Link
                to="/"
                className="inline-flex items-center gap-2.5 text-base font-semibold tracking-tight text-[#F8FAFC]"
              >
                <span className="grid h-8 w-8 place-items-center rounded-[8px] bg-[#7C3AED] ring-1 ring-[#A78BFA]/45 text-xs font-semibold text-white">
                  DE
                </span>
                <span>D EMPIRE LLP</span>
              </Link>
              <p className="text-sm leading-relaxed text-[#CBD5E1] max-w-sm">
                Engineering business websites, Android apps, custom billing software, and NFC
                solutions from Hadapsar, Pune with clear timelines and direct accountability.
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-[#F8FAFC]">
                <a
                  href="tel:+919226681570"
                  className="underline decoration-[#A78BFA]/45 underline-offset-4 hover:text-[#A78BFA] transition-colors"
                >
                  +91 92266 81570
                </a>
                <a
                  href="mailto:info@dempirellp.in"
                  className="underline decoration-[#A78BFA]/45 underline-offset-4 hover:text-[#A78BFA] transition-colors"
                >
                  info@dempirellp.in
                </a>
              </div>
              <p className="text-xs text-[#94A3B8]">
                Office-1, B6, Kalepadal, Hadapsar, Pune - 411028
              </p>
            </motion.div>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.36, delay: 0.06, ease: MOTION_EASE }}
              className="md:col-span-3 space-y-3"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-[#F8FAFC]">Services</p>
              <ul className="grid grid-cols-1 gap-2 text-sm">
                {SERVICES_NAV.map((item) => (
                  <li key={item.slug}>
                    <Link
                      to={`/services/${item.slug}`}
                      className="inline-block text-[#94A3B8] hover:text-[#F8FAFC] hover:translate-x-1 transition-all duration-200"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.36, delay: 0.12, ease: MOTION_EASE }}
              className="md:col-span-2 space-y-3"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-[#F8FAFC]">Navigation</p>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link to="/#about" className="inline-block text-[#94A3B8] hover:text-[#F8FAFC] hover:translate-x-1 transition-all duration-200">
                    About
                  </Link>
                </li>
                <li>
                  <Link to="/#services" className="inline-block text-[#94A3B8] hover:text-[#F8FAFC] hover:translate-x-1 transition-all duration-200">
                    Services
                  </Link>
                </li>
                <li>
                  <Link to="/#automation" className="inline-block text-[#94A3B8] hover:text-[#F8FAFC] hover:translate-x-1 transition-all duration-200">
                    AI &amp; Automation
                  </Link>
                </li>
                <li>
                  <Link to="/#process" className="inline-block text-[#94A3B8] hover:text-[#F8FAFC] hover:translate-x-1 transition-all duration-200">
                    Workflow
                  </Link>
                </li>
                <li>
                  <Link to="/#portfolio" className="inline-block text-[#94A3B8] hover:text-[#F8FAFC] hover:translate-x-1 transition-all duration-200">
                    Projects
                  </Link>
                </li>
                <li>
                  <Link to="/#pricing" className="inline-block text-[#94A3B8] hover:text-[#F8FAFC] hover:translate-x-1 transition-all duration-200">
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link to="/#blog" className="inline-block text-[#94A3B8] hover:text-[#F8FAFC] hover:translate-x-1 transition-all duration-200">
                    Blog
                  </Link>
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.36, delay: 0.18, ease: MOTION_EASE }}
              className="md:col-span-2 space-y-3"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-[#F8FAFC]">Connect</p>
              <ul className="space-y-2 text-sm">
                {SOCIAL_LINKS.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[#94A3B8] hover:text-[#F8FAFC] hover:translate-x-1 transition-all duration-200"
                    >
                      {s.label}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          <div className="border-t border-white/10 pt-6 flex flex-col justify-between gap-2 text-xs text-[#94A3B8] sm:flex-row">
            <span>© {CURRENT_YEAR} D EMPIRE LLP. All rights reserved.</span>
            <span>Pune, Maharashtra, India</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
