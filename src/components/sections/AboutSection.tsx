import { Building2, Compass, ShieldCheck, Target } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { MOTION_EASE } from '@/components/motion/easings'
import { ScrollWordReveal } from '@/components/motion/ScrollWordReveal'
import { SplitTextMask } from '@/components/motion/SplitTextMask'

const STORY_PILLARS = [
  {
    icon: Target,
    label: 'Mission',
    title: 'Software Without Bloat',
    body: 'Fast web systems, Android apps, and billing software shaped for daily revenue.',
  },
  {
    icon: Compass,
    label: 'Ecosystem',
    title: 'Connected Lead Channels',
    body: 'Website forms, NFC cards, SMS alerts, and WhatsApp connected in one flow.',
  },
  {
    icon: ShieldCheck,
    label: 'Ownership',
    title: 'Clear Scope & QA',
    body: 'Upfront pricing, mobile device checks, and direct Pune team support.',
  },
]

/**
 * Editorial Company Overview (Section C & I)
 * Zero bloat: concise 19-word ScrollWordReveal statement + hairline pointer-glow pillars.
 */
export function AboutSection() {
  const prefersReduced = useReducedMotion()

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
  }

  return (
    <section
      id="about"
      className="relative z-10 overflow-x-clip bg-[#1C1933]/75 backdrop-blur-[1px] py-12 lg:py-16"
    >
      <div className="site-container space-y-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4 space-y-3">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#A78BFA]">
              OVERVIEW
            </p>
            <h2 className="text-[var(--text-4xl)] font-semibold leading-tight text-[#F8FAFC]">
              <SplitTextMask lines={['Precision engineering.', 'Zero agency fluff.']} />
            </h2>
            <div className="inline-flex items-center gap-2 rounded-lg border border-[#8B5CF6]/30 bg-[#17142B] px-3 py-1.5 text-xs font-medium text-[#CBD5E1]">
              <Building2 className="h-3.5 w-3.5 text-[#A78BFA]" />
              <span>LLP Est. Oct 2020 · Pune</span>
            </div>
          </div>

          <div className="lg:col-span-8">
            <ScrollWordReveal
              text="D EMPIRE LLP replaces slow brochure websites and paper registers with fast web platforms, Android apps, and automated lead systems."
              className="text-[clamp(1.3rem,1.08rem+0.95vw,1.85rem)] font-medium leading-[1.38] tracking-[-0.015em] text-[#F8FAFC]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {STORY_PILLARS.map((item, idx) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.label}
                onPointerMove={handlePointerMove}
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.34, delay: idx * 0.05, ease: MOTION_EASE }}
                className="spotlight-card rounded-xl border border-white/10 bg-[#1C1933] p-5 space-y-2.5 transition-colors hover:border-[#8B5CF6]/55"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#A78BFA]">
                    {item.label}
                  </span>
                  <Icon className="h-4 w-4 text-[#F8FAFC]" />
                </div>
                <h3 className="text-base font-semibold text-[#F8FAFC]">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[#CBD5E1]">{item.body}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
