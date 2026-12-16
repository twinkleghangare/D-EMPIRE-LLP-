import { useRef, useState } from 'react'
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { MOTION_EASE } from '@/components/motion/easings'
import { SplitTextMask } from '@/components/motion/SplitTextMask'
import { PROCESS_STAGES } from '@/data/showcase'
import { cn } from '@/lib/cn'

/**
 * Interactive Company Workflow Timeline (#process)
 * Scroll-linked gold progress spine + diamond markers + automatic active highlighting.
 */
export function ProcessSection() {
  const prefersReduced = useReducedMotion()
  const timelineRef = useRef<HTMLDivElement>(null)
  const stepRefs = useRef<Array<HTMLLIElement | null>>([])
  const [activeStep, setActiveStep] = useState(0)

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 0.72', 'end 0.45'],
  })
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1])

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const idx = Math.min(
      PROCESS_STAGES.length - 1,
      Math.max(0, Math.floor(latest * PROCESS_STAGES.length)),
    )
    setActiveStep((prev) => (prev === idx ? prev : idx))
  })

  const jumpToStep = (idx: number) => {
    setActiveStep(idx)
    stepRefs.current[idx]?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  return (
    <section
      id="process"
      className="relative z-10 overflow-x-clip bg-[#1C1933]/75 backdrop-blur-[1px] py-12 lg:py-18 text-[#F8FAFC]"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#A78BFA]">
              WORKFLOW
            </p>
            <h2 className="text-[var(--text-4xl)] font-semibold leading-tight text-[#F8FAFC]">
              <SplitTextMask lines={['Six clear stages', 'to live launch.']} />
            </h2>
            <p className="text-sm text-[#CBD5E1] max-w-sm">
              Predictable milestones with concrete deliverables at every stage.
            </p>

            <div className="hidden sm:grid grid-cols-3 gap-2 pt-2 max-w-md">
              {PROCESS_STAGES.map((stage, idx) => (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => jumpToStep(idx)}
                  className={cn(
                    'rounded-[8px] border px-3 py-2 text-left text-xs font-semibold transition-all duration-200 cursor-pointer',
                    activeStep === idx
                      ? 'border-[#8B5CF6] bg-[#7C3AED] text-[#F8FAFC] shadow-sm'
                      : 'border-white/12 bg-[#17142B] text-[#F8FAFC] hover:border-[#8B5CF6]/50',
                  )}
                >
                  <span
                    className={cn(
                      'block font-mono text-[11px]',
                      activeStep === idx ? 'text-[#C4B5FD]' : 'text-[#A78BFA]',
                    )}
                  >
                    {stage.step}
                  </span>
                  <span>{stage.title}</span>
                </button>
              ))}
            </div>
          </div>

          <div ref={timelineRef} className="lg:col-span-7 relative pl-8 sm:pl-10">
            <div
              aria-hidden="true"
              className="absolute left-3.5 sm:left-4 top-3 bottom-3 w-[2px] bg-[#7C3AED]/12"
            />
            <motion.div
              aria-hidden="true"
              style={prefersReduced ? { scaleY: 1 } : { scaleY: lineScaleY }}
              className="absolute left-3.5 sm:left-4 top-3 bottom-3 w-[2px] origin-top bg-[#7C3AED]"
            />

            <ol className="space-y-4">
              {PROCESS_STAGES.map((stage, idx) => {
                const isSelected = activeStep === idx
                const isPassed = idx <= activeStep
                return (
                  <motion.li
                    key={stage.step}
                    ref={(el) => {
                      stepRefs.current[idx] = el
                    }}
                    initial={prefersReduced ? false : { opacity: 0, x: 12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.34, delay: Math.min(idx * 0.04, 0.18), ease: MOTION_EASE }}
                    onClick={() => setActiveStep(idx)}
                    className={cn(
                      'relative rounded-xl border p-4 sm:p-5 transition-all duration-300 cursor-pointer',
                      isSelected
                        ? 'border-[#8B5CF6] bg-[#17142B] shadow-[0_10px_28px_-14px_rgba(15,31,61,0.12)]'
                        : 'border-white/10 bg-[#1C1933] hover:border-[#8B5CF6]/45',
                    )}
                  >
                    {/* PrisainTech-inspired Diamond Marker */}
                    <span
                      aria-hidden="true"
                      className={cn(
                        'absolute -left-[27px] sm:-left-[31px] top-6 h-3.5 w-3.5 rotate-45 border-2 transition-all duration-300',
                        isSelected
                          ? 'scale-110 border-[#8B5CF6] bg-[#7C3AED]'
                          : isPassed
                            ? 'border-[#8B5CF6] bg-[#8B5CF6]'
                            : 'border-[#0F1F3D]/30 bg-[#1C1933]',
                      )}
                    />

                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <span
                        className={cn(
                          'font-mono text-xs font-semibold transition-colors',
                          isSelected ? 'text-[#F8FAFC]' : 'text-[#A78BFA]',
                        )}
                      >
                        STAGE {stage.step} · {stage.title}
                      </span>
                      <span className="rounded border border-white/10 bg-[#1C1933] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-[#94A3B8]">
                        {stage.artifact}
                      </span>
                    </div>

                    <p className="text-sm leading-relaxed text-[#CBD5E1]">{stage.summary}</p>
                  </motion.li>
                )
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
