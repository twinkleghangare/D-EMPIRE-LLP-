import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight, X } from 'lucide-react'
import { Badge, Button, Card } from '@/components/ui'
import { PORTFOLIO_ITEMS, type PortfolioItem } from '@/data/showcase'
import { use3DCapability } from '@/hooks/use3DCapability'
import { cn } from '@/lib/cn'

gsap.registerPlugin(ScrollTrigger)

const CorridorCanvas = lazy(() => import('@/components/three/CorridorCanvas'))

export function PortfolioSection() {
  const pinRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef(0)
  const [activeIndex, setActiveIndex] = useState(0)
  const [selected, setSelected] = useState<PortfolioItem | null>(null)
  const { canRender3D, isDesktop } = use3DCapability()
  const useCorridor = canRender3D && isDesktop

  useEffect(() => {
    if (!useCorridor || !pinRef.current) return

    const trigger = ScrollTrigger.create({
      trigger: pinRef.current,
      start: 'top top',
      end: '+=1800',
      pin: true,
      scrub: true,
      onUpdate: (self) => {
        progressRef.current = self.progress
        const idx = Math.min(
          PORTFOLIO_ITEMS.length - 1,
          Math.floor(self.progress * PORTFOLIO_ITEMS.length),
        )
        setActiveIndex(idx)
      },
    })

    return () => {
      trigger.kill()
    }
  }, [useCorridor])

  const activeItem = PORTFOLIO_ITEMS[activeIndex]

  return (
    <section id="portfolio" className="border-t border-[var(--border-subtle)]">
      {useCorridor ? (
        <div ref={pinRef} className="relative h-screen w-full overflow-hidden">
          <Suspense fallback={null}>
            <CorridorCanvas progressRef={progressRef} />
          </Suspense>

          <div className="relative z-10 mx-auto grid h-full max-w-[var(--container-max)] grid-cols-12 items-center gap-8 px-6">
            {/* Left Editorial Title + Progress Indicators */}
            <div className="col-span-5 space-y-6">
              <p className="font-mono text-xs tracking-[0.22em] uppercase text-amber-300">
                SELECTED WORK
              </p>
              <h2 className="text-[var(--text-4xl)] font-bold">
                Ideas made{' '}
                <span className="block text-[var(--accent-secondary)]">
                  tangible.
                </span>
              </h2>
              <div className="flex items-center gap-2 pt-2">
                {PORTFOLIO_ITEMS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`View ${item.title}`}
                    onClick={() => setActiveIndex(idx)}
                    className={cn(
                      'h-1 rounded-full transition-all cursor-pointer',
                      activeIndex === idx
                        ? 'w-10 bg-amber-400'
                        : 'w-6 bg-white/25 hover:bg-white/45',
                    )}
                  />
                ))}
              </div>
            </div>

            {/* Right Active Glass Case-Study Card */}
            <div className="col-span-7 flex justify-end">
              <div className="w-full max-w-xl rounded-3xl border border-[var(--border-glass)] bg-[var(--bg-glass-strong)] p-8 sm:p-10 backdrop-blur-xl shadow-[var(--shadow-glass)] space-y-8">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-amber-500">
                    {String(activeIndex + 1).padStart(2, '0')}
                  </span>
                  <span className="uppercase tracking-widest text-[var(--text-muted)]">
                    {activeItem.category}
                  </span>
                </div>

                <div className="space-y-3">
                  <h3 className="text-3xl font-semibold text-[var(--text-primary)]">{activeItem.title}</h3>
                  <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                    {activeItem.summary}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-white/10">
                  <div className="flex flex-wrap gap-2">
                    {activeItem.scope.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelected(activeItem)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-amber-300 hover:text-amber-200 cursor-pointer"
                  >
                    Details <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Mobile / Reduced-Motion Stacked Cards */
        <div className="mx-auto max-w-[var(--container-max)] px-6 py-20 space-y-10">
          <div className="space-y-3">
            <p className="font-mono text-xs tracking-[0.22em] uppercase text-amber-300">
              SELECTED WORK
            </p>
            <h2 className="text-[var(--text-4xl)] font-bold">
              Ideas made{' '}
              <span className="text-[var(--accent-secondary)]">tangible.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {PORTFOLIO_ITEMS.map((item, idx) => (
              <Card key={item.id} variant="glass" className="space-y-4">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-amber-300">{String(idx + 1).padStart(2, '0')}</span>
                  <span className="text-[var(--text-muted)]">{item.category}</span>
                </div>
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="text-sm text-[var(--text-secondary)]">{item.summary}</p>
                <button
                  type="button"
                  onClick={() => setSelected(item)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-amber-300 cursor-pointer"
                >
                  View case summary <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Case Summary Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-modal-title"
          onClick={() => setSelected(null)}
        >
          <Card
            variant="glass"
            className="max-w-lg w-full space-y-4 bg-[var(--bg-glass-strong)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <Badge variant="mono">{selected.category}</Badge>
                <h3 id="portfolio-modal-title" className="text-2xl font-semibold pt-1">
                  {selected.title}
                </h3>
              </div>
              <Button
                variant="ghost"
                size="sm"
                aria-label="Close modal"
                onClick={() => setSelected(null)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <p className="text-sm text-[var(--text-secondary)]">{selected.summary}</p>
            <div className="rounded-[var(--radius-md)] bg-[var(--bg-subtle)] p-4 space-y-1">
              <span className="font-mono-label text-[11px] text-[var(--accent-secondary)]">
                OUTCOME
              </span>
              <p className="text-sm text-[var(--text-primary)]">{selected.outcome}</p>
            </div>
            <div className="pt-2 flex justify-end">
              <a href="#contact" onClick={() => setSelected(null)}>
                <Button variant="primary" size="sm">
                  Build something similar
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
              </a>
            </div>
          </Card>
        </div>
      )}
    </section>
  )
}
