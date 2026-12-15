import type { ReactNode } from 'react'
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { BusinessAssistant } from '@/components/chatbot/BusinessAssistant'
import { Navbar } from '@/components/navigation/Navbar'
import { InteractiveCursor } from '@/components/ui/InteractiveCursor'
import { PagePreloader } from '@/components/ui/PagePreloader'
import { ScrollProgressRail } from '@/components/ui/ScrollProgressRail'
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
  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <PagePreloader />
      <Navbar />

      <main className="relative z-10 flex-1">{children}</main>

      <InteractiveCursor />
      <ScrollProgressRail />
      <BusinessAssistant />

      <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-subtle)]/30 py-14 text-sm text-[var(--text-muted)]">
        <div className="mx-auto max-w-[var(--container-max)] px-6">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 pb-10 border-b border-[var(--border-subtle)]">
            <div className="md:col-span-5 space-y-4">
              <Link
                to="/"
                className="inline-flex items-center gap-2.5 font-[var(--font-display)] text-lg font-semibold text-[var(--text-primary)]"
              >
                <span className="inline-grid h-7 w-7 place-items-center rounded-[var(--radius-sm)] bg-[var(--accent-primary)] text-xs font-bold text-[var(--text-on-accent)]">
                  DE
                </span>
                D EMPIRE LLP
              </Link>
              <p className="max-w-sm leading-relaxed">
                Digital solutions, websites, Android apps, NFC business cards, and custom software
                engineered in Pune, India.
              </p>
              <div className="space-y-2 text-xs">
                <div className="flex items-start gap-2">
                  <MapPin className="h-3.5 w-3.5 mt-0.5 shrink-0 text-[var(--accent-secondary)]" />
                  <span>Office-1, B6, Kalepadal, Hadapsar, Pune - 411028</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 shrink-0 text-[var(--accent-secondary)]" />
                  <a href="tel:+919226681570" className="hover:text-[var(--text-primary)]">
                    +91 92266 81570
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 shrink-0 text-[var(--accent-secondary)]" />
                  <a href="mailto:info@dempirellp.in" className="hover:text-[var(--text-primary)]">
                    info@dempirellp.in
                  </a>
                </div>
              </div>
            </div>

            <div className="md:col-span-4 space-y-3">
              <p className="font-mono-label text-[11px] text-[var(--text-primary)]">Services</p>
              <ul className="grid grid-cols-1 gap-2">
                {SERVICES_NAV.map((item) => (
                  <li key={item.slug}>
                    <Link
                      to={`/services/${item.slug}`}
                      className="hover:text-[var(--text-primary)] transition-colors"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3">
              <p className="font-mono-label text-[11px] text-[var(--text-primary)]">
                Connect &amp; Social
              </p>
              <ul className="space-y-2">
                {SOCIAL_LINKS.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 hover:text-[var(--text-primary)] transition-colors"
                    >
                      {s.label}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </li>
                ))}
                <li className="pt-2 border-t border-[var(--border-subtle)]">
                  <Link to="/admin" className="hover:text-[var(--text-primary)] transition-colors">
                    Admin Lead Dashboard
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col justify-between gap-2 text-xs sm:flex-row">
            <span>© {CURRENT_YEAR} D EMPIRE LLP. All rights reserved.</span>
            <span>Pune, Maharashtra, India</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
