import { useState } from 'react'
import { Quote } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { SplitTextMask } from '@/components/motion/SplitTextMask'
import { VERIFIED_TESTIMONIALS } from '@/data/showcase'
import { cn } from '@/lib/cn'

/**
 * Fluted Cobalt Wave Testimonials Showcase (Frames 00:09–00:10 of 771081da reference):
 * Featured large centered quote card + 3-column selectable client grid below.
 */
export function TestimonialsSection() {
  const [index, setIndex] = useState(0)
  const current = VERIFIED_TESTIMONIALS[index]

  return (
    <section
      id="testimonials"
      className="relative z-10 overflow-x-clip bg-[#1C1933]/75 backdrop-blur-[1px] py-12 lg:py-16 text-[#F8FAFC]"
    >
      <div className="site-container space-y-7">
        <div className="max-w-xl space-y-2">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#A78BFA]">
            CLIENT FEEDBACK
          </p>
          <h2 className="text-[var(--text-4xl)] font-semibold leading-tight text-[#F8FAFC]">
            <SplitTextMask lines={['Trusted by growing', 'businesses in Pune.']} />
          </h2>
        </div>

        {/* Featured Quote Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.name}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto max-w-3xl rounded-2xl border border-[#8B5CF6]/30 bg-[#17142B] p-6 sm:p-8 text-center space-y-5"
          >
            <Quote className="mx-auto h-6 w-6 text-[#B58E44]" />
            <blockquote className="text-lg sm:text-2xl font-medium leading-snug text-[#F8FAFC]">
              &ldquo;{current.quote}&rdquo;
            </blockquote>
            <div className="flex flex-col items-center gap-1 pt-1">
              <div className="grid h-10 w-10 place-items-center rounded-full bg-[#7C3AED] border border-[#8B5CF6]/50 text-xs font-semibold text-[#F8FAFC]">
                {current.name
                  .split(' ')
                  .map((p) => p[0])
                  .join('')
                  .slice(0, 2)}
              </div>
              <p className="text-sm font-semibold text-[#F8FAFC]">{current.name}</p>
              <p className="text-xs text-[#94A3B8]">{current.role}</p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* 3-Column Selectable Client Cards Row */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {VERIFIED_TESTIMONIALS.map((item, i) => {
            const active = i === index
            return (
              <button
                key={item.name}
                type="button"
                onClick={() => setIndex(i)}
                className={cn(
                  'rounded-2xl border p-6 text-left transition-all cursor-pointer flex flex-col justify-between gap-4',
                  active
                    ? 'border-[#8B5CF6] bg-[#7C3AED] text-[#F8FAFC] shadow-md'
                    : 'border-white/12 bg-[#1C1933] text-[#F8FAFC] hover:border-[#8B5CF6]/50',
                )}
              >
                <div className="space-y-3">
                  <Quote className={cn('h-4 w-4 opacity-85', active ? 'text-[#C4B5FD]' : 'text-[#A78BFA]')} />
                  <p className={cn('text-xs sm:text-sm leading-relaxed line-clamp-3', active ? 'text-[#F8FAFC]' : 'text-[#CBD5E1]')}>
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
                <div className={cn('border-t pt-3', active ? 'border-[#FAF8F4]/18' : 'border-white/10')}>
                  <p className={cn('text-xs font-semibold', active ? 'text-[#F8FAFC]' : 'text-[#F8FAFC]')}>{item.name}</p>
                  <p className={cn('text-[11px]', active ? 'text-[#C4B5FD]' : 'text-[#94A3B8]')}>{item.role}</p>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
