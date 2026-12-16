import { useState } from 'react'
import { ArrowUpRight, Plus } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { MOTION_EASE } from '@/components/motion/easings'
import { SplitTextMask } from '@/components/motion/SplitTextMask'
import { GENERAL_FAQS } from '@/data/showcase'
import { cn } from '@/lib/cn'

/**
 * Keyboard-accessible FAQ Accordion (#faq)
 * PrisainTech-style rotating + -> × indicator, smooth height/opacity transitions, concise copy.
 */
export function FaqSection() {
  const prefersReduced = useReducedMotion()
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section
      id="faq"
      className="relative z-10 overflow-x-clip bg-[#1C1933]/75 backdrop-blur-[1px] py-12 lg:py-16 text-[#F8FAFC]"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.34, ease: MOTION_EASE }}
            className="lg:col-span-5 space-y-3"
          >
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#A78BFA]">
              FAQ
            </p>
            <h2 className="text-[var(--text-4xl)] font-semibold text-[#F8FAFC]">
              <SplitTextMask lines={['Quick answers', 'before we build.']} />
            </h2>
            <p className="text-sm text-[#94A3B8]">
              Need custom scope? Speak directly with our Pune team.
            </p>
            <div className="pt-1">
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() =>
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }
                className="inline-flex h-10 items-center gap-2 rounded-[10px] bg-[#7C3AED] px-5 text-xs sm:text-sm font-semibold text-[#F8FAFC] hover:bg-[#8B5CF6] transition-colors cursor-pointer"
              >
                Book Consultation
                <ArrowUpRight className="h-4 w-4 text-[#C4B5FD]" />
              </motion.button>
            </div>
          </motion.div>

          <div className="lg:col-span-7 divide-y divide-[#0F1F3D]/12 rounded-2xl border border-white/12 bg-[#1C1933] overflow-hidden">
            {GENERAL_FAQS.map((item, idx) => {
              const isOpen = openIndex === idx
              const triggerId = `faq-trigger-${idx}`
              const panelId = `faq-panel-${idx}`

              return (
                <div
                  key={item.question}
                  className={cn('transition-colors', isOpen ? 'bg-[#242040]/75' : 'bg-[#1C1933]')}
                >
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm sm:text-base font-semibold text-[#F8FAFC] cursor-pointer hover:bg-[#17142B] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#B58E44]"
                  >
                    <span>{item.question}</span>
                    <Plus
                      className={cn(
                        'h-4 w-4 shrink-0 text-[#A78BFA] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]',
                        isOpen && 'rotate-45 text-[#F8FAFC]',
                      )}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        initial={prefersReduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={prefersReduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.26, ease: MOTION_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-white/10 px-5 py-3.5 text-sm leading-relaxed text-[#CBD5E1]">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
