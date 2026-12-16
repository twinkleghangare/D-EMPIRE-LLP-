import { useRef, useState, type KeyboardEvent } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  CreditCard,
  Globe,
  GraduationCap,
  MessageSquare,
  Receipt,
  Smartphone,
  TrendingUp,
} from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'
import { MOTION_EASE } from '@/components/motion/easings'
import { SplitTextMask } from '@/components/motion/SplitTextMask'
import { SERVICES, type ServiceIconKey } from '@/data/services'
import { cn } from '@/lib/cn'

const ICON_MAP: Record<ServiceIconKey, typeof Globe> = {
  globe: Globe,
  smartphone: Smartphone,
  'trending-up': TrendingUp,
  'message-square': MessageSquare,
  'graduation-cap': GraduationCap,
  'credit-card': CreditCard,
  receipt: Receipt,
}

const CONCISE_TAGLINES: Record<string, string> = {
  'website-development': 'Responsive business sites, landing pages & e-commerce.',
  'android-app-development': 'Customer & field-ops Android applications.',
  'digital-marketing': 'Technical SEO, Google Ads & local growth.',
  'sms-services': 'Transactional alerts, bulk SMS & voice outreach.',
  'it-training': 'Hands-on web, app & workflow training.',
  'nfc-business-cards': 'Tap-to-share digital profiles & review cards.',
  'billing-custom-software': 'Bespoke invoicing, gym & inventory software.',
}

/**
 * PrisainTech-Inspired Sticky Architecture Services + Haris Compact Directory (#services).
 * Left: Crisp scannable 7-service accordion (zero truncated blurbs).
 * Right (Desktop Sticky Stage): Deep Navy preview panel crossfading deliverables & actions.
 */
export function ServicesBentoSection() {
  const prefersReduced = useReducedMotion()
  const [activeSlug, setActiveSlug] = useState<string>(SERVICES[0].slug)
  const [mobileOpenSlug, setMobileOpenSlug] = useState<string>(SERVICES[0].slug)
  const itemButtonRefs = useRef<Array<HTMLButtonElement | null>>([])

  const handleRowKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx: number | null = null
    if (e.key === 'ArrowDown') nextIdx = (idx + 1) % SERVICES.length
    else if (e.key === 'ArrowUp') nextIdx = (idx - 1 + SERVICES.length) % SERVICES.length
    else if (e.key === 'Home') nextIdx = 0
    else if (e.key === 'End') nextIdx = SERVICES.length - 1
    if (nextIdx === null) return
    e.preventDefault()
    const nextService = SERVICES[nextIdx]
    setActiveSlug(nextService.slug)
    itemButtonRefs.current[nextIdx]?.focus()
  }

  const activeService = SERVICES.find((s) => s.slug === activeSlug) ?? SERVICES[0]
  const ActiveIcon = ICON_MAP[activeService.icon]

  const handleEnquire = (serviceTitle: string) => {
    window.dispatchEvent(
      new CustomEvent('de-prefill-contact', {
        detail: {
          service: serviceTitle,
          description: `Enquiring about ${serviceTitle}.`,
        },
      }),
    )
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      id="services"
      className="relative z-10 overflow-x-clip bg-[#1C1933]/75 backdrop-blur-[1px] py-12 lg:py-16 text-[#F8FAFC]"
    >
      <div className="site-container space-y-8">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#A78BFA]">
              CAPABILITIES
            </p>
            <h2 className="text-[var(--text-4xl)] font-semibold leading-tight text-[#F8FAFC]">
              <SplitTextMask lines={['Seven focused practices,', 'one engineering team.']} />
            </h2>
          </div>
          <p className="text-sm text-[#94A3B8] max-w-sm">
            Click any service below to inspect deliverables and pricing path.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Left 7 Cols: Precision Interactive Service Rows */}
          <div className="lg:col-span-7 divide-y divide-[#0F1F3D]/10 rounded-2xl border border-white/12 bg-[#1C1933] overflow-hidden shadow-[0_14px_38px_-18px_rgba(15,31,61,0.08)]">
            {SERVICES.map((service, idx) => {
              const Icon = ICON_MAP[service.icon]
              const num = String(idx + 1).padStart(2, '0')
              const isSelected = activeSlug === service.slug
              const isMobileExpanded = mobileOpenSlug === service.slug
              const panelId = `service-panel-${service.slug}`
              const triggerId = `service-trigger-${service.slug}`

              return (
                <div
                  key={service.slug}
                  className={cn(
                    'relative transition-colors duration-200',
                    isSelected ? 'bg-[#17142B]' : 'hover:bg-[#242040]/55',
                  )}
                >
                  {/* Accent bar shown ONLY on selected row (no ambiguous dual hover highlight) */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute inset-y-0 left-0 w-[3.5px] origin-top bg-[#7C3AED] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]',
                      isSelected ? 'scale-y-100' : 'scale-y-0',
                    )}
                  />

                  <button
                    ref={(el) => {
                      itemButtonRefs.current[idx] = el
                    }}
                    id={triggerId}
                    type="button"
                    aria-expanded={isMobileExpanded}
                    aria-controls={panelId}
                    onKeyDown={(e) => handleRowKeyDown(e, idx)}
                    onClick={() => {
                      setActiveSlug(service.slug)
                      setMobileOpenSlug(isMobileExpanded ? '' : service.slug)
                    }}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#7A5716]"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span
                        className={cn(
                          'font-mono text-xs font-semibold shrink-0',
                          isSelected ? 'text-[#F8FAFC]' : 'text-[#A78BFA]',
                        )}
                      >
                        {num}
                      </span>
                      <div
                        className={cn(
                          'grid h-9 w-9 shrink-0 place-items-center rounded-lg border transition-colors duration-200',
                          isSelected
                            ? 'border-[#8B5CF6] bg-[#7C3AED] text-[#C4B5FD]'
                            : 'border-[#8B5CF6]/30 bg-[#17142B] text-[#F8FAFC]',
                        )}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <h3 className="text-base sm:text-lg font-semibold text-[#F8FAFC]">
                            {service.title}
                          </h3>
                          <span className="hidden sm:inline-block rounded border border-[#8B5CF6]/35 bg-[#1C1933] px-2 py-0.5 font-mono text-[11px] font-semibold uppercase text-[#A78BFA]">
                            {service.category}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-[#94A3B8]">
                          {CONCISE_TAGLINES[service.slug] ?? service.shortDesc}
                        </p>
                      </div>
                    </div>

                    <ChevronDown
                      className={cn(
                        'lg:hidden h-4 w-4 shrink-0 text-[#94A3B8] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]',
                        isMobileExpanded && 'rotate-180 text-[#F8FAFC]',
                      )}
                    />
                    <ArrowRight
                      className={cn(
                        'hidden lg:block h-4 w-4 shrink-0 transition-opacity duration-200',
                        isSelected ? 'text-[#A78BFA] opacity-100' : 'text-[#94A3B8] opacity-30',
                      )}
                    />
                  </button>

                  {/* Mobile Compact Expandable Panel */}
                  <AnimatePresence initial={false}>
                    {isMobileExpanded && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        initial={prefersReduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={prefersReduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: MOTION_EASE }}
                        className="lg:hidden overflow-hidden"
                      >
                        <div className="border-t border-white/10 px-5 pb-5 pt-4 space-y-4">
                          <ul className="space-y-1.5">
                            {service.deliverables.slice(0, 3).map((d) => (
                              <li key={d} className="flex items-start gap-2 text-xs text-[#F8FAFC]">
                                <Check className="h-3.5 w-3.5 mt-0.5 shrink-0 text-[#B58E44]" />
                                <span>{d}</span>
                              </li>
                            ))}
                          </ul>
                          <div className="flex flex-wrap gap-2">
                            <button
                              type="button"
                              onClick={() => handleEnquire(service.title)}
                              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#7C3AED] px-4 text-xs font-semibold text-[#F8FAFC] cursor-pointer"
                            >
                              Enquire
                              <ArrowRight className="h-3.5 w-3.5 text-[#C4B5FD]" />
                            </button>
                            <Link
                              to={`/services/${service.slug}`}
                              className="inline-flex h-9 items-center gap-1 rounded-lg border border-white/15 bg-[#1C1933] px-4 text-xs font-semibold text-[#F8FAFC]"
                            >
                              Details
                              <ArrowUpRight className="h-3.5 w-3.5 text-[#A78BFA]" />
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>

          {/* Right 5 Cols (Desktop): Sticky Architectural Preview Stage */}
          <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-24">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.slug}
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: MOTION_EASE }}
                className="rounded-2xl border border-[#8B5CF6]/35 bg-[#1C1933] p-7 text-[#F8FAFC] shadow-[0_24px_60px_-18px_rgba(11,23,46,0.45)] space-y-5"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(214, 185, 122, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(214, 185, 122, 0.05) 1px, transparent 1px)',
                  backgroundSize: '28px 28px',
                }}
              >
                <div className="flex items-center justify-between border-b border-[#FAF8F4]/12 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="grid h-10 w-10 place-items-center rounded-xl border border-[#A78BFA]/40 bg-[#242040] text-[#C4B5FD]">
                      <ActiveIcon className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#C4B5FD]">
                        {activeService.category}
                      </span>
                      <h3 className="text-xl font-semibold text-[#F8FAFC]">{activeService.title}</h3>
                    </div>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-[#F8FAFC]/85">{activeService.benefit}</p>

                <div className="space-y-2.5">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#C4B5FD]">
                    Key Deliverables
                  </p>
                  <ul className="space-y-2">
                    {activeService.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2 text-xs sm:text-sm text-[#F8FAFC]/90">
                        <Check className="h-4 w-4 mt-0.5 shrink-0 text-[#C4B5FD]" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2 border-t border-[#FAF8F4]/12 pt-4">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#F8FAFC]/60">
                    Execution Path
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {activeService.methodology.map((step, i) => (
                      <span
                        key={step}
                        className="rounded-md border border-[#FAF8F4]/15 bg-[#242040] px-2.5 py-1 text-[11px] font-medium text-[#F8FAFC]"
                      >
                        {i + 1}. {step}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2.5 pt-1">
                  <motion.button
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleEnquire(activeService.title)}
                    className="flex-1 h-11 inline-flex items-center justify-center gap-2 rounded-[10px] bg-[#8B5CF6] px-4 text-xs sm:text-sm font-semibold text-[#131124] hover:bg-[#e4ca90] transition-colors cursor-pointer"
                  >
                    Start This Scope
                    <ArrowRight className="h-4 w-4" />
                  </motion.button>
                  <Link
                    to={`/services/${activeService.slug}`}
                    className="h-11 inline-flex items-center justify-center gap-1.5 rounded-[10px] border border-[#FAF8F4]/20 bg-[#242040] px-4 text-xs font-semibold text-[#F8FAFC] hover:border-[#A78BFA] transition-colors"
                  >
                    Details
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#C4B5FD]" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
