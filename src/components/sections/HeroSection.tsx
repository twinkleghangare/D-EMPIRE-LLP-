import { lazy, Suspense, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ArrowRight, ArrowUpRight, CheckCircle2, Globe, Receipt, Smartphone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button, Card } from '@/components/ui'

const CorporateSystemsCanvas = lazy(() =>
  import('@/components/three/CorporateSystemsCanvas').then((m) => ({
    default: m.CorporateSystemsCanvas,
  })),
)

const HERO_SOLUTIONS = [
  {
    icon: Globe,
    title: 'Websites & E-commerce',
    desc: 'Mobile-first static, dynamic, and online store platforms.',
    slug: 'website-development',
  },
  {
    icon: Smartphone,
    title: 'Android Applications',
    desc: 'Customer-facing and internal operational mobile apps.',
    slug: 'android-app-development',
  },
  {
    icon: Receipt,
    title: 'Billing, NFC & Growth',
    desc: 'Custom billing software, NFC review cards, and local SEO.',
    slug: 'billing-custom-software',
  },
]

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced || !sectionRef.current) return

    const ctx = gsap.context(() => {
      gsap.from('[data-hero-anim]', {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="top"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] pt-28 pb-16 lg:pt-36 lg:pb-24"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Corporate Editorial Column */}
          <div className="lg:col-span-7 space-y-6">
            <p
              data-hero-anim
              className="text-xs font-semibold tracking-widest uppercase text-[var(--accent-secondary)]"
            >
              D EMPIRE LLP · HADAPSAR, PUNE
            </p>

            <h1
              data-hero-anim
              className="text-[var(--text-hero)] font-bold text-[var(--text-primary)]"
            >
              Digital Systems Built for Business Growth.
            </h1>

            <p data-hero-anim className="text-[var(--text-base)] text-[var(--text-secondary)]">
              We partner with businesses across Pune and India to engineer reliable websites,
              Android applications, custom billing software, NFC business cards, and measurable
              digital marketing.
            </p>

            <div data-hero-anim className="pt-2 flex flex-wrap items-center gap-3.5">
              <a href="#contact">
                <Button variant="primary" size="lg" className="rounded-full px-7">
                  Contact Us
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </a>
              <a href="#services">
                <Button variant="outline" size="lg" className="rounded-full px-6">
                  Explore Our Services
                </Button>
              </a>
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[var(--accent-secondary)]" />
                Established Oct 2020
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[var(--accent-secondary)]" />
                Office: 10:00 AM – 7:00 PM IST
              </span>
            </div>
          </div>

          {/* Right 3D Systems View & Overview Card */}
          <div data-hero-anim className="lg:col-span-5 space-y-4">
            <Suspense
              fallback={
                <div className="h-[220px] sm:h-[250px] w-full rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] flex items-center justify-center text-xs text-[var(--text-muted)]">
                  Loading 3D Systems View…
                </div>
              }
            >
              <CorporateSystemsCanvas />
            </Suspense>

            <Card variant="elevated" className="p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Core Business Solutions
                </span>
                <span className="text-xs font-medium text-[var(--accent-secondary)]">
                  7 Services
                </span>
              </div>

              <div className="space-y-3">
                {HERO_SOLUTIONS.map((item) => {
                  const Icon = item.icon
                  return (
                    <Link
                      key={item.slug}
                      to={`/services/${item.slug}`}
                      className="flex items-start gap-3.5 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 transition-colors hover:border-[var(--accent-secondary)]"
                    >
                      <div className="grid h-9 w-9 shrink-0 place-items-center rounded-[var(--radius-sm)] bg-[var(--accent-glow)] text-[var(--accent-secondary)]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-[var(--text-primary)]">
                            {item.title}
                          </span>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" />
                        </div>
                        <p className="text-xs text-[var(--text-muted)] mt-0.5">{item.desc}</p>
                      </div>
                    </Link>
                  )
                })}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
