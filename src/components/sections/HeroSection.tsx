import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ArrowRight, MessageSquare } from 'lucide-react'
import { IsometricBlueprint2D } from '@/components/three/IsometricBlueprint2D'
import { Button } from '@/components/ui'
import { BLUEPRINT_NODES } from '@/data/blueprint'
import { use3DCapability } from '@/hooks/use3DCapability'
import { useTheme } from '@/hooks/useTheme'
import { cn } from '@/lib/cn'

const IsometricBlueprintCanvas = lazy(
  () => import('@/components/three/IsometricBlueprintCanvas'),
)

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null)
  const { canRender3D, isDesktop, reducedMotion } = use3DCapability()
  const { theme } = useTheme()
  const [viewMode, setViewMode] = useState<'3D' | '2D'>('3D')
  const [activeId, setActiveId] = useState<string | null>(null)

  useEffect(() => {
    if (reducedMotion || !heroRef.current) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.from('[data-hero-line]', {
        y: 28,
        opacity: 0,
        duration: 0.72,
        stagger: 0.12,
        clearProps: 'transform,opacity',
      }).from(
        '[data-hero-cta]',
        {
          y: 14,
          opacity: 0,
          duration: 0.55,
          clearProps: 'transform,opacity',
        },
        '-=0.2',
      )
    }, heroRef)

    return () => ctx.revert()
  }, [reducedMotion])

  const scrollToTarget = (href: string) => {
    const id = href.replace('#', '')
    document.getElementById(id)?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' })
  }

  const show3D = viewMode === '3D' && canRender3D && isDesktop

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative min-h-[90vh] flex flex-col justify-between overflow-hidden border-b border-[var(--border-subtle)] pt-24 pb-10 lg:pt-28 lg:pb-12"
    >
      <div className="mx-auto max-w-[var(--container-max)] w-full px-6 flex-1 flex flex-col justify-center">
        {/* Top Metadata Row (Tuba Ozkan architectural blueprint style) */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start pb-8">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-medium tracking-widest uppercase text-[var(--accent-secondary)]">
              D EMPIRE LLP · HADAPSAR, PUNE
            </p>
            <h1 className="text-[var(--text-hero)] font-bold">
              <span data-hero-line className="block">
                Digital Systems Built
              </span>
              <span data-hero-line className="block text-[var(--accent-secondary)]">
                for Business Growth.
              </span>
            </h1>
            <p
              data-hero-line
              className="text-[var(--text-base)] text-[var(--text-secondary)]"
            >
              Websites, Android applications, custom billing software, NFC business cards, and
              digital marketing—engineered for real business operations.
            </p>
          </div>

          <div className="lg:col-span-5 lg:text-right space-y-4">
            <div className="space-y-1">
              <p className="text-sm font-semibold text-[var(--text-primary)]">
                IT &amp; Digital Solutions
              </p>
              <p className="text-sm text-[var(--text-muted)]">Pune, Maharashtra · Est. 2020</p>
            </div>
            <div data-hero-cta className="flex flex-wrap lg:justify-end items-center gap-3 pt-1">
              <a href="#contact">
                <Button variant="primary" size="md" className="rounded-full px-6">
                  Book a consultation
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </a>
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('de-open-assistant'))}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-glass)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-secondary)] cursor-pointer transition-colors"
              >
                <MessageSquare className="h-4 w-4 text-[var(--accent-secondary)]" />
                <span>Project Assistant</span>
              </button>
            </div>
          </div>
        </div>

        {/* Center Isometric Architectural Blueprint Stage + Callouts */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center py-2">
          {/* Left Callouts */}
          <div className="lg:col-span-3 space-y-6 order-2 lg:order-1">
            {BLUEPRINT_NODES.slice(0, 2).map((node) => (
              <button
                key={node.id}
                type="button"
                onMouseEnter={() => setActiveId(node.id)}
                onMouseLeave={() => setActiveId(null)}
                onClick={() => scrollToTarget(node.href)}
                className={cn(
                  'w-full text-left border-l-2 pl-4 py-1 transition-colors cursor-pointer',
                  activeId === node.id
                    ? 'border-[var(--accent-secondary)] text-[var(--text-primary)]'
                    : 'border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)]',
                )}
              >
                <span className="block text-xs font-semibold tracking-wider uppercase text-[var(--text-primary)]">
                  {node.label}
                </span>
                <span className="block text-xs mt-1 text-[var(--text-muted)]">{node.sub}</span>
              </button>
            ))}
          </div>

          {/* Center Interactive Isometric 3D/2D Cluster */}
          <div className="lg:col-span-6 order-1 lg:order-2">
            {show3D ? (
              <Suspense
                fallback={
                  <IsometricBlueprint2D
                    activeId={activeId}
                    onHover={setActiveId}
                    onSelect={scrollToTarget}
                  />
                }
              >
                <IsometricBlueprintCanvas
                  activeId={activeId}
                  theme={theme}
                  onHover={setActiveId}
                  onSelect={scrollToTarget}
                />
              </Suspense>
            ) : (
              <IsometricBlueprint2D
                activeId={activeId}
                onHover={setActiveId}
                onSelect={scrollToTarget}
              />
            )}
          </div>

          {/* Right Callouts */}
          <div className="lg:col-span-3 space-y-6 order-3">
            {BLUEPRINT_NODES.slice(2, 4).map((node) => (
              <button
                key={node.id}
                type="button"
                onMouseEnter={() => setActiveId(node.id)}
                onMouseLeave={() => setActiveId(null)}
                onClick={() => scrollToTarget(node.href)}
                className={cn(
                  'w-full text-left lg:text-right border-l-2 lg:border-l-0 lg:border-r-2 pl-4 lg:pl-0 lg:pr-4 py-1 transition-colors cursor-pointer',
                  activeId === node.id
                    ? 'border-[var(--accent-secondary)] text-[var(--text-primary)]'
                    : 'border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)]',
                )}
              >
                <span className="block text-xs font-semibold tracking-wider uppercase text-[var(--text-primary)]">
                  {node.label}
                </span>
                <span className="block text-xs mt-1 text-[var(--text-muted)]">{node.sub}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Blueprint Bar with 2D | 3D Switch */}
      <div className="mx-auto max-w-[var(--container-max)] w-full px-6 lg:pr-14 pt-4 flex items-center justify-between text-xs text-[var(--text-muted)] border-t border-[var(--border-subtle)]">
        <span className="inline-flex items-center gap-2">
          <span className="h-2 w-2 rounded-xs bg-[var(--accent-secondary)]" />
          Currently: Hadapsar, Pune · 10:00 AM – 7:00 PM IST
        </span>
        <div className="hidden md:flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-0.5">
          {(['2D', '3D'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setViewMode(mode)}
              className={cn(
                'rounded-full px-3 py-1 text-[11px] font-medium cursor-pointer transition-colors',
                viewMode === mode
                  ? 'bg-[var(--accent-primary)] text-[var(--text-on-accent)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]',
              )}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
