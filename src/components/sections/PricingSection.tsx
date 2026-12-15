import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight, Check } from 'lucide-react'
import { Badge, Button, Card } from '@/components/ui'
import { PRICING_TIERS } from '@/data/showcase'
import { use3DCapability } from '@/hooks/use3DCapability'
import { cn } from '@/lib/cn'

gsap.registerPlugin(ScrollTrigger)

const PRICING_CATEGORIES = ['Websites', 'Android Apps', 'Digital Marketing'] as const

export function PricingSection() {
  const [category, setCategory] = useState<(typeof PRICING_CATEGORIES)[number]>('Websites')
  const sectionRef = useRef<HTMLElement>(null)
  const { reducedMotion } = use3DCapability()
  const tiers = PRICING_TIERS.filter((t) => t.category === category)

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return
    const ctx = gsap.context(() => {
      gsap.from('[data-pricing-card]', {
        y: 22,
        opacity: 0,
        duration: 0.55,
        stagger: 0.09,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <section
      id="pricing"
      ref={sectionRef}
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-subtle)]/40 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-3">
            <Badge variant="mono">07 // TRANSPARENT PRICING</Badge>
            <h2 className="text-[var(--text-4xl)] font-semibold">
              Verified packages across web, apps &amp; growth
            </h2>
            <p className="text-sm text-[var(--text-muted)]">
              Website packages include 1 year domain and hosting. Custom billing software, NFC
              cards, and bulk SMS are scoped directly to your requirement.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Pricing categories">
            {PRICING_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={category === cat}
                onClick={() => setCategory(cat)}
                className={cn(
                  'rounded-full px-4 py-2 text-xs font-medium border transition-colors cursor-pointer',
                  category === cat
                    ? 'bg-[var(--accent-primary)] text-[var(--text-on-accent)] border-[var(--accent-primary)]'
                    : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]',
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {tiers.map((tier) => (
            <Card
              key={tier.name}
              data-pricing-card
              variant={tier.highlighted ? 'glass' : 'bento'}
              className={cn(
                'flex flex-col justify-between gap-8',
                tier.highlighted && 'border-[var(--accent-secondary)]',
              )}
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="text-xl font-semibold">{tier.name}</h3>
                    <p className="text-xs text-[var(--text-muted)]">{tier.subtitle}</p>
                  </div>
                  {tier.highlighted && <Badge variant="accent">Popular</Badge>}
                </div>

                <div className="border-y border-[var(--border-subtle)] py-4">
                  <div className="text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                    {tier.price}
                  </div>
                  <p className="text-xs text-[var(--text-muted)] mt-1">{tier.billing}</p>
                </div>

                <ul className="space-y-3">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]">
                      <Check className="h-4 w-4 mt-0.5 shrink-0 text-[var(--accent-primary)]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a href="#contact">
                <Button variant={tier.highlighted ? 'primary' : 'outline'} className="w-full">
                  {tier.ctaLabel}
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
              </a>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
