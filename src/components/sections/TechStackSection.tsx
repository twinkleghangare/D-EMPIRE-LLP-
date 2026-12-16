import { Code2, Cpu, Globe, Smartphone } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { MOTION_EASE } from '@/components/motion/easings'
import { SplitTextMask } from '@/components/motion/SplitTextMask'

const CAPABILITY_GROUPS = [
  {
    icon: Globe,
    category: 'Web & UI Architecture',
    summary: 'Fast, responsive websites engineered for search indexing and mobile conversion.',
    items: ['React & TypeScript', 'Tailwind CSS', 'HTML5 / Responsive UI', 'On-Page SEO & Schema', 'SSL & Speed Optimization'],
  },
  {
    icon: Smartphone,
    category: 'Mobile & Operational Apps',
    summary: 'Customer-facing and field-operations Android software built for daily staff use.',
    items: ['Android UI & Workflows', 'Play Store Deployment', 'Role-Based Access', 'Visitor & Entry Logging', 'Push & SMS Triggers'],
  },
  {
    icon: Code2,
    category: 'Backend & Business Software',
    summary: 'Clean APIs, billing modules, and structured data tools tailored to your workflow.',
    items: ['Node.js & Express APIs', 'REST Integrations', 'Custom Billing Modules', 'Gym & Membership Tools', 'Admin Portals & Exports'],
  },
  {
    icon: Cpu,
    category: 'Automation & Local Growth',
    summary: 'Connected lead capture channels uniting digital touchpoints and physical stores.',
    items: ['AI Project Assistant', 'WhatsApp Lead Routing', 'NFC + QR Review Cards', 'GA4 Event Tracking', 'Google Ads & Bulk SMS'],
  },
]

/**
 * Organized Technology & Capabilities Matrix (Section H)
 * Compact staggered capability badges, grounded non-floating icons, and crisp hover/focus states.
 */
export function TechStackSection() {
  const prefersReduced = useReducedMotion()

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
  }

  return (
    <section
      id="capabilities"
      className="relative z-10 overflow-x-clip bg-[#1C1933]/75 backdrop-blur-[1px] py-12 lg:py-16 text-[#F8FAFC]"
    >
      <div className="site-container space-y-8">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl space-y-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#A78BFA]">
              TECH STACK
            </p>
            <h2 className="text-[var(--text-4xl)] font-semibold leading-tight text-[#F8FAFC]">
              <SplitTextMask lines={['Structured engineering', 'across the stack.']} />
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[#94A3B8]">
            Web, mobile, billing, and automation layers built for speed.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CAPABILITY_GROUPS.map((group, idx) => {
            const Icon = group.icon
            return (
              <motion.div
                key={group.category}
                onPointerMove={handlePointerMove}
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.34, delay: idx * 0.05, ease: MOTION_EASE }}
                className="spotlight-card group rounded-xl border border-white/10 bg-[#1C1933] p-5 flex flex-col justify-between gap-4 transition-colors hover:border-[#8B5CF6]/55"
              >
                <div className="space-y-3">
                  <div className="grid h-10 w-10 place-items-center rounded-[10px] border border-[#8B5CF6]/30 bg-[#1C1933] text-[#F8FAFC] transition-colors group-hover:border-[#8B5CF6] group-hover:bg-[#7C3AED] group-hover:text-[#C4B5FD]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#F8FAFC]">{group.category}</h3>
                  <p className="text-sm leading-relaxed text-[#CBD5E1]">{group.summary}</p>
                </div>

                <ul className="flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
                  {group.items.map((item, badgeIdx) => (
                    <motion.li
                      key={item}
                      initial={prefersReduced ? false : { opacity: 0, scale: 0.95 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, amount: 0.18 }}
                      transition={{
                        duration: 0.24,
                        delay: idx * 0.04 + badgeIdx * 0.03,
                        ease: MOTION_EASE,
                      }}
                      className="rounded-md border border-white/12 bg-[#1C1933] px-2.5 py-1 text-[11px] font-medium text-[#F8FAFC] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8B5CF6] hover:shadow-xs"
                    >
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
