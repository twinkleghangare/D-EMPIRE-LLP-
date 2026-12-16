import { CheckCircle2, Layers, ShieldCheck, Smartphone } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { MOTION_EASE } from '@/components/motion/easings'
import { SplitTextMask } from '@/components/motion/SplitTextMask'

const PILLARS = [
  {
    icon: Smartphone,
    title: 'Mobile-First QA',
    desc: 'Tested on Android & iOS with zero keyboard overlap.',
  },
  {
    icon: Layers,
    title: 'Unified Stack',
    desc: 'Websites, Android apps, NFC cards & billing together.',
  },
  {
    icon: ShieldCheck,
    title: 'Upfront Scope',
    desc: 'Clear milestones, transparent pricing & Pune support.',
  },
  {
    icon: CheckCircle2,
    title: 'Operations Fit',
    desc: 'Engineered around daily Indian business workflows.',
  },
]

/**
 * High-contrast Deep Navy band over subtle golden grid lines.
 * Concise 2-word headings + 8-word descriptions.
 */
export function WhyChooseUsSection() {
  const prefersReduced = useReducedMotion()

  return (
    <section
      id="why-us"
      className="relative z-10 overflow-x-clip bg-[#1C1933] py-12 lg:py-16 text-[#F8FAFC]"
      style={{
        backgroundImage:
          'linear-gradient(to right, rgba(214, 185, 122, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(214, 185, 122, 0.05) 1px, transparent 1px)',
        backgroundSize: '44px 44px',
      }}
    >
      <div className="site-container space-y-8">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#C4B5FD]">
              WHY D EMPIRE LLP
            </p>
            <h2 className="text-[var(--text-4xl)] font-semibold leading-tight text-[#F8FAFC]">
              <SplitTextMask lines={['Built to perform', 'after launch day.']} />
            </h2>
          </div>
          <p className="text-sm text-[#F8FAFC]/72 max-w-sm">
            Dependable software architecture with direct engineering accountability.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((item, idx) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.title}
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.36, delay: idx * 0.05, ease: MOTION_EASE }}
                whileHover={{ y: -3 }}
                className="rounded-xl border border-[#FAF8F4]/12 bg-[#242040]/90 p-5 space-y-3 hover:border-[#A78BFA]/50 transition-colors"
              >
                <div className="grid h-10 w-10 place-items-center rounded-lg bg-[#1C1933] text-[#C4B5FD] border border-[#A78BFA]/35">
                  <Icon className="h-4 w-4" />
                </div>
                <h3 className="text-base font-semibold text-[#F8FAFC]">{item.title}</h3>
                <p className="text-xs sm:text-sm leading-relaxed text-[#F8FAFC]/78">{item.desc}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
