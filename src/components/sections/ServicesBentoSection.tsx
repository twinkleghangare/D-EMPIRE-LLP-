import { useEffect, useRef, type MouseEvent } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowUpRight,
  CreditCard,
  Globe,
  GraduationCap,
  MessageSquare,
  Receipt,
  Smartphone,
  TrendingUp,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { SERVICES, type ServiceIconKey } from '@/data/services'
import { use3DCapability } from '@/hooks/use3DCapability'
import { cn } from '@/lib/cn'

gsap.registerPlugin(ScrollTrigger)

const ICON_MAP: Record<ServiceIconKey, typeof Globe> = {
  globe: Globe,
  smartphone: Smartphone,
  'trending-up': TrendingUp,
  'message-square': MessageSquare,
  'graduation-cap': GraduationCap,
  'credit-card': CreditCard,
  receipt: Receipt,
}

export function ServicesBentoSection() {
  const navigate = useNavigate()
  const sectionRef = useRef<HTMLElement>(null)
  const { reducedMotion } = use3DCapability()

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return
    const ctx = gsap.context(() => {
      gsap.from('[data-service-card]', {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [reducedMotion])

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
  }

  return (
    <section
      id="services"
      ref={sectionRef}
      className="border-t border-[var(--border-subtle)] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-6">
        {/* Editorial Header */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7 space-y-4">
            <p className="font-mono text-xs tracking-[0.22em] uppercase text-[var(--text-muted)]">
              01 // OUR SERVICES
            </p>
            <h2 className="text-[var(--text-4xl)] font-bold">
              Seven core capabilities{' '}
              <span className="block">
                under{' '}
                <span className="text-[var(--accent-secondary)]">
                  one roof.
                </span>
              </span>
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
            Every engagement is scoped around practical business outcomes—from your first
            mobile-first website to custom billing software and NFC touchpoints.
          </p>
        </div>

        {/* Violet Glass Cards Grid */}
        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-6">
          {SERVICES.map((service, idx) => {
            const Icon = ICON_MAP[service.icon]
            const num = String(idx + 1).padStart(2, '0')
            return (
              <div
                key={service.slug}
                data-service-card
                role="link"
                tabIndex={0}
                onMouseMove={handleMouseMove}
                onClick={() => navigate(`/services/${service.slug}`)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    navigate(`/services/${service.slug}`)
                  }
                }}
                className={cn(
                  'violet-glass surface-bento group cursor-pointer rounded-2xl p-7 flex flex-col justify-between gap-8',
                  service.bentoClass,
                )}
              >
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[var(--text-muted)]">{num}</span>
                    <div className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--accent-glow)] border border-[var(--border-strong)] text-[var(--accent-secondary)] transition-colors">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xl font-semibold text-[var(--text-primary)]">
                      {service.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      {service.shortDesc}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-white/10 pt-4 text-xs">
                  <span className="text-[var(--text-muted)] line-clamp-1 pr-3">
                    {service.benefit}
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1 font-medium text-[var(--accent-secondary)] group-hover:text-[var(--text-primary)] transition-colors">
                    Explore
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
