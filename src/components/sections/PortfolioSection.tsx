import { useEffect, useState } from 'react'
import { ArrowUpRight, CheckCircle2, Smartphone, Star, Wifi, X } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'
import { MOTION_EASE } from '@/components/motion/easings'
import { ClipMaskReveal } from '@/components/motion/MotionPrimitives'
import { SplitTextMask } from '@/components/motion/SplitTextMask'
import { Badge, Button, Card } from '@/components/ui'
import { PORTFOLIO_ITEMS, type PortfolioItem } from '@/data/showcase'
import { cn } from '@/lib/cn'

const PROJECT_SERVICE_LINK: Record<string, { slug: string; label: string }> = {
  'wardcare-app': { slug: 'android-app-development', label: 'Android App Service' },
  'office-entry-app': { slug: 'android-app-development', label: 'Android & Entry Ops' },
  'nfc-review-cards': { slug: 'nfc-business-cards', label: 'NFC Smart Card Service' },
  'business-websites': { slug: 'website-development', label: 'Website Engineering' },
}

/**
 * Unified Deep Navy Showcase Frame across all project cards for clean visual consistency.
 */
function CaseVisualMockup({ item, tiltDir }: { item: PortfolioItem; tiltDir: 'left' | 'right' }) {
  const innerClass = cn(
    'w-full h-full flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]',
    tiltDir === 'left'
      ? 'group-hover:[transform:perspective(900px)_rotateY(-4deg)_rotateX(2deg)_scale(1.03)]'
      : 'group-hover:[transform:perspective(900px)_rotateY(4deg)_rotateX(2deg)_scale(1.03)]',
  )

  return (
    <div
      className="relative h-52 sm:h-56 w-full overflow-hidden rounded-xl border border-white/14 bg-[#1C1933] p-5"
      style={{
        backgroundImage:
          'linear-gradient(to right, rgba(214, 185, 122, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(214, 185, 122, 0.05) 1px, transparent 1px)',
        backgroundSize: '28px 28px',
      }}
    >
      <div className={innerClass}>
        {item.id === 'wardcare-app' && (
          <div className="flex items-center justify-center gap-3.5">
            <div className="w-36 rounded-lg border border-[#FAF8F4]/18 bg-[#242040] p-3.5 shadow-lg space-y-2">
              <span className="text-[10px] font-mono text-[#C4B5FD]">WARDCARE · ANDROID</span>
              <p className="text-xs font-semibold text-[#F8FAFC]">Citizen Report Queue</p>
              <div className="rounded bg-[#7C3AED] border border-[#A78BFA]/30 p-2 text-[11px] text-[#F8FAFC]">
                Civic Issue · Status Sync
              </div>
            </div>
            <div className="hidden sm:block w-36 rounded-lg border border-[#8B5CF6]/35 bg-[#17142B] p-3.5 text-[#F8FAFC] shadow-lg space-y-2 translate-y-2">
              <span className="text-[10px] font-mono font-semibold text-[#A78BFA]">ADMIN PANEL</span>
              <p className="text-xs font-semibold">Ward Tracking</p>
              <div className="rounded bg-[#7C3AED] py-1.5 text-center text-[11px] font-semibold text-[#F8FAFC]">
                Update Status
              </div>
            </div>
          </div>
        )}

        {item.id === 'office-entry-app' && (
          <div className="w-full max-w-xs rounded-xl border border-[#8B5CF6]/30 bg-[#17142B] p-4 shadow-lg space-y-2.5">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <span className="font-mono text-[10px] text-[#94A3B8]">VISITOR SYSTEM</span>
              <span className="text-[10px] font-semibold text-[#A78BFA]">DIGITAL LOGS</span>
            </div>
            <div className="space-y-1.5 text-xs">
              <div className="flex items-center justify-between rounded bg-[#1C1933] px-2.5 py-1.5 border border-[#0F1F3D]/8">
                <span className="font-medium text-[#F8FAFC]">Visitor Check-in</span>
                <span className="font-mono text-[10px] text-[#A78BFA]">Recorded</span>
              </div>
              <div className="flex items-center justify-between rounded bg-[#1C1933] px-2.5 py-1.5 border border-[#0F1F3D]/8">
                <span className="font-medium text-[#F8FAFC]">Staff Entry Log</span>
                <span className="font-mono text-[10px] text-[#A78BFA]">Role-Based</span>
              </div>
            </div>
          </div>
        )}

        {item.id === 'nfc-review-cards' && (
          <div className="w-full max-w-xs rounded-xl border border-[#A78BFA]/45 bg-[#242040] p-4 text-[#F8FAFC] shadow-lg space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase text-[#C4B5FD]">NFC SMART CARD</span>
              <Wifi className="h-4 w-4 rotate-90 text-[#C4B5FD]" />
            </div>
            <div className="flex items-center gap-3">
              <div className="grid h-9 w-9 place-items-center rounded-lg bg-[#7C3AED]/25 text-[#C4B5FD]">
                <Smartphone className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-semibold">Tap to Share &amp; Review</p>
                <p className="text-xs text-[#F8FAFC]/80">Hotel Shauryawada · Profile + Review</p>
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-[#FAF8F4]/16 pt-2 text-[11px]">
              <span className="inline-flex items-center gap-1 text-[#C4B5FD]">
                <Star className="h-3 w-3 fill-current" /> Direct Google Review
              </span>
              <span className="font-mono text-[#F8FAFC]/75">QR FALLBACK</span>
            </div>
          </div>
        )}

        {item.id === 'business-websites' && (
          <div className="w-full max-w-xs rounded-xl border border-[#8B5CF6]/35 bg-[#17142B] p-4 shadow-lg space-y-2.5">
            <div className="flex items-center justify-between border-b border-white/10 pb-2 font-mono text-[10px] text-[#94A3B8]">
              <span>CLIENT WEBSITES</span>
              <span className="font-semibold text-[#A78BFA]">SSL · SEO</span>
            </div>
            <p className="text-sm font-semibold text-[#F8FAFC]">Code Spider &amp; Hospitality Sites</p>
            <p className="text-xs text-[#CBD5E1]">Fast mobile pages with direct WhatsApp lead capture.</p>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#A78BFA]">
              <CheckCircle2 className="h-3.5 w-3.5" /> Clean Mobile Forms
            </span>
          </div>
        )}
      </div>
    </div>
  )
}

/**
 * Corporate Selected Projects Showcase (#portfolio)
 * Features verified client tags, always-visible Outcomes, consistent styling,
 * 3D perspective hover tilt, and Case Study details modal.
 */
export function PortfolioSection() {
  const prefersReduced = useReducedMotion()
  const [selected, setSelected] = useState<PortfolioItem | null>(null)
  const [filter, setFilter] = useState<'All' | PortfolioItem['category']>('All')

  useEffect(() => {
    if (!selected) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selected])

  const items =
    filter === 'All' ? PORTFOLIO_ITEMS : PORTFOLIO_ITEMS.filter((item) => item.category === filter)

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
  }

  return (
    <>
      <section
        id="portfolio"
        className="relative z-10 overflow-x-clip bg-transparent py-12 lg:py-16 text-[#F8FAFC]"
      >
      <div className="site-container space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2 max-w-xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#A78BFA]">
              PORTFOLIO
            </p>
            <h2 className="text-[var(--text-4xl)] font-semibold text-[#F8FAFC]">
              <SplitTextMask lines={['Built for real clients', 'and daily operations.']} />
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
            {(['All', 'Web', 'Mobile Apps', 'NFC & Software'] as const).map((cat) => {
              const active = filter === cat
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(cat)}
                  className={cn(
                    'relative z-10 h-10 rounded-[8px] px-3.5 text-xs font-semibold border transition-colors cursor-pointer',
                    active
                      ? 'border-transparent text-[#F8FAFC]'
                      : 'border-white/12 bg-[#1C1933] text-[#CBD5E1] hover:border-[#8B5CF6]/55',
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="portfolio-tab-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 -z-10 rounded-[8px] bg-[#7C3AED]"
                    />
                  )}
                  {cat}
                </button>
              )
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {items.map((item, idx) => {
            const serviceMeta = PROJECT_SERVICE_LINK[item.id]
            return (
              <motion.article
                key={item.id}
                onPointerMove={handlePointerMove}
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.14 }}
                transition={{ duration: 0.36, delay: idx * 0.05, ease: MOTION_EASE }}
                className="spotlight-card group arch-frame rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4 transition-colors hover:border-[#8B5CF6]/55"
              >
                <div className="space-y-4">
                  <ClipMaskReveal delay={idx * 0.05} className="rounded-xl">
                    <CaseVisualMockup item={item} tiltDir={idx % 2 === 0 ? 'left' : 'right'} />
                  </ClipMaskReveal>

                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-mono font-semibold text-[#A78BFA]">
                        {item.clientTag}
                      </span>
                      <span className="rounded border border-white/10 bg-[#17142B] px-2 py-0.5 text-[11px] font-medium text-[#CBD5E1]">
                        {item.category}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-[#F8FAFC]">{item.title}</h3>
                    <p className="text-sm leading-relaxed text-[#CBD5E1]">{item.summary}</p>
                  </div>

                  {/* Always-Visible Outcome Strip (no collapsed hiding) */}
                  <div className="rounded-xl border border-[#8B5CF6]/25 bg-[#17142B] p-3.5 space-y-1">
                    <span className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#A78BFA]">
                      Verified Outcome
                    </span>
                    <p className="text-xs sm:text-sm font-medium text-[#F8FAFC] leading-snug">
                      {item.outcome}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {item.scope.map((tag, bIdx) => (
                      <motion.span
                        key={tag}
                        initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.24, delay: bIdx * 0.04, ease: MOTION_EASE }}
                        className="rounded-md border border-[#8B5CF6]/25 bg-[#1C1933] px-2.5 py-1 text-xs font-medium text-[#F8FAFC]"
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                  {serviceMeta && (
                    <Link
                      to={`/services/${serviceMeta.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
                    >
                      {serviceMeta.label}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelected(item)}
                    className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#F8FAFC] hover:text-[#A78BFA] cursor-pointer transition-colors"
                  >
                    View Case Study <ArrowUpRight className="h-3.5 w-3.5 text-[#A78BFA]" />
                  </button>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>

      {/* Case Study Modal (rendered outside section stacking context) */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#1C1933]/60 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="portfolio-modal-title"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.24, ease: MOTION_EASE }}
              className="max-w-lg w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <Card variant="glass" className="w-full space-y-4 bg-[#1C1933]">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <Badge variant="mono">{selected.clientTag}</Badge>
                    <h3 id="portfolio-modal-title" className="text-2xl font-semibold pt-1 text-[#F8FAFC]">
                      {selected.title}
                    </h3>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    aria-label="Close case study modal"
                    onClick={() => setSelected(null)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
                <p className="text-sm text-[#CBD5E1]">{selected.summary}</p>
                <div className="flex flex-wrap gap-1.5">
                  {selected.scope.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[#8B5CF6]/30 bg-[#17142B] px-2.5 py-1 text-xs font-medium text-[#F8FAFC]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="rounded-xl bg-[#17142B] border border-[#8B5CF6]/30 p-4 space-y-1">
                  <span className="font-mono text-xs font-semibold uppercase text-[#A78BFA]">
                    Outcome
                  </span>
                  <p className="text-sm text-[#F8FAFC]">{selected.outcome}</p>
                </div>
                <div className="pt-2 flex justify-end gap-2">
                  {PROJECT_SERVICE_LINK[selected.id] && (
                    <Link to={`/services/${PROJECT_SERVICE_LINK[selected.id].slug}`} onClick={() => setSelected(null)}>
                      <Button variant="outline" size="md">
                        Service Details
                      </Button>
                    </Link>
                  )}
                  <Button
                    variant="primary"
                    size="md"
                    onClick={() => {
                      const title = selected.title
                      setSelected(null)
                      window.dispatchEvent(
                        new CustomEvent('de-prefill-contact', {
                          detail: {
                            service: 'Website Development',
                            description: `Enquiring about a solution similar to ${title}.`,
                          },
                        }),
                      )
                      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                    }}
                  >
                    Request Similar Build
                  </Button>
                </div>
              </Card>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
