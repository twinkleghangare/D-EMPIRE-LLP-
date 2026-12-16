import { useState } from 'react'
import { ArrowUpRight, Check } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { SplitTextMask } from '@/components/motion/SplitTextMask'
import { Badge } from '@/components/ui'
import { PRICING_TIERS } from '@/data/showcase'
import { trackEvent } from '@/lib/analytics'
import { cn } from '@/lib/cn'

const PRICING_CATEGORIES = ['Websites', 'Android Apps', 'Digital Marketing'] as const

export function PricingSection() {
  const [category, setCategory] = useState<(typeof PRICING_CATEGORIES)[number]>('Websites')
  const tiers = PRICING_TIERS.filter((t) => t.category === category)

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
  }

  return (
    <section
      id="pricing"
      className="relative z-10 overflow-x-clip bg-transparent py-12 lg:py-16 text-[#F8FAFC]"
    >
      <div className="site-container">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-xs font-semibold tracking-[0.2em] uppercase text-[#A78BFA]">
              TRANSPARENT PRICING
            </p>
            <h2 className="text-[var(--text-4xl)] font-semibold text-[#F8FAFC]">
              <SplitTextMask lines={['Clear one-time &', 'monthly packages.']} />
            </h2>
            <p className="text-sm text-[#94A3B8]">
              Websites are one-time builds with 1st year domain &amp; hosting included.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Pricing categories">
            {PRICING_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={category === cat}
                onClick={() => {
                  setCategory(cat)
                  trackEvent('pricing_tab_change', { category: cat })
                }}
                className={cn(
                  'relative z-10 h-10 rounded-[10px] px-4 text-xs font-medium border transition-colors cursor-pointer',
                  category === cat
                    ? 'text-[#F8FAFC] border-transparent font-semibold'
                    : 'bg-[#1C1933] text-[#CBD5E1] border-white/12 hover:border-[#8B5CF6]/55',
                )}
              >
                {category === cat && (
                  <motion.span
                    layoutId="pricing-tab-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-[10px] bg-[#7C3AED]"
                  />
                )}
                {cat}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={category}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3"
          >
            {tiers.map((tier, idx) => (
              <motion.div
                key={tier.name}
                onPointerMove={handlePointerMove}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                whileHover={{ y: -4 }}
                className={cn(
                  'spotlight-card rounded-2xl border p-6 sm:p-7 flex flex-col justify-between gap-7 transition-all h-full',
                  tier.highlighted
                    ? 'border-[#8B5CF6] bg-[#1C1933] text-[#F8FAFC] shadow-[0_24px_55px_-14px_rgba(11,23,46,0.38)]'
                    : 'arch-frame text-[#F8FAFC]',
                )}
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <h3 className={cn('text-xl font-semibold', tier.highlighted ? 'text-[#F8FAFC]' : 'text-[#F8FAFC]')}>
                        {tier.name}
                      </h3>
                      <p className={cn('text-xs', tier.highlighted ? 'text-[#F8FAFC]/78' : 'text-[#94A3B8]')}>
                        {tier.subtitle}
                      </p>
                    </div>
                    {tier.highlighted && (
                      <Badge className="bg-[#8B5CF6] text-[#091429] border-transparent font-semibold">
                        Popular
                      </Badge>
                    )}
                  </div>

                  <div className={cn('border-y py-4', tier.highlighted ? 'border-[#FAF8F4]/16' : 'border-white/10')}>
                    <span className={cn('text-3xl font-semibold', tier.highlighted ? 'text-[#C4B5FD]' : 'text-[#F8FAFC]')}>
                      {tier.price}
                    </span>
                    <span className={cn('block sm:inline sm:ml-2 mt-1 sm:mt-0 text-xs', tier.highlighted ? 'text-[#F8FAFC]/78' : 'text-[#94A3B8]')}>
                      {tier.billing}
                    </span>
                  </div>

                  <ul className="space-y-2.5">
                    {tier.features.map((feat) => (
                      <li
                        key={feat}
                        className={cn('flex items-start gap-2.5 text-sm', tier.highlighted ? 'text-[#F8FAFC]' : 'text-[#CBD5E1]')}
                      >
                        <Check
                          className={cn('h-4 w-4 mt-0.5 shrink-0', tier.highlighted ? 'text-[#C4B5FD]' : 'text-[#A78BFA]')}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const serviceMap: Record<string, string> = {
                      Websites: 'Website Development',
                      'Android Apps': 'Android App Development',
                      'Digital Marketing': 'Digital Marketing',
                    }
                    window.dispatchEvent(
                      new CustomEvent('de-prefill-contact', {
                        detail: {
                          service: serviceMap[tier.category] || 'Website Development',
                          description: `Interested in the ${tier.name} (${tier.category} — ${tier.price}, ${tier.billing}) package.`,
                        },
                      }),
                    )
                    document
                      .getElementById('contact')
                      ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  }}
                  className={cn(
                    'w-full h-11 inline-flex items-center justify-center gap-2 rounded-[10px] px-5 text-sm font-semibold transition-colors cursor-pointer',
                    tier.highlighted
                      ? 'bg-[#17142B] text-[#F8FAFC] hover:bg-[#1C1933]'
                      : 'bg-[#7C3AED] text-[#F8FAFC] hover:bg-[#8B5CF6]',
                  )}
                >
                  {tier.ctaLabel}
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Concise Commercial Scope Note (without unconfirmed fixed terms) */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 rounded-xl border border-white/10 bg-[#1C1933]/95 p-4 text-xs text-[#CBD5E1]">
          <div>
            <span className="font-semibold text-[#F8FAFC] block">Payment Milestones</span>
            Confirmed in project proposal
          </div>
          <div>
            <span className="font-semibold text-[#F8FAFC] block">Design Revisions</span>
            Included per scope agreement
          </div>
          <div>
            <span className="font-semibold text-[#F8FAFC] block">Domain &amp; Hosting</span>
            1st year included on Website plans
          </div>
          <div>
            <span className="font-semibold text-[#F8FAFC] block">Taxes &amp; Gateways</span>
            Applicable GST &amp; payment gateways scoped per plan
          </div>
        </div>
      </div>
    </section>
  )
}
