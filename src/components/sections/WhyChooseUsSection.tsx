import { CheckCircle2, Layers, ShieldCheck, Smartphone } from 'lucide-react'
import { Badge, Card } from '@/components/ui'

const PILLARS = [
  {
    icon: Smartphone,
    title: 'Mobile-First & Keyboard-Safe',
    desc: 'Tested on real Android and iOS browsers so forms, navigation, and CTAs never block legitimate mobile users.',
  },
  {
    icon: Layers,
    title: 'Unified Digital Ecosystem',
    desc: 'Your website, Android app, NFC cards, SMS alerts, and billing software work together instead of in disconnected silos.',
  },
  {
    icon: ShieldCheck,
    title: 'Transparent Scope & Ownership',
    desc: 'Clear deliverables, honest pricing, and direct communication from our Pune team from discovery through launch.',
  },
  {
    icon: CheckCircle2,
    title: 'Built for Daily Operations',
    desc: 'Practical software and lead capture designed around how Indian businesses actually handle customers and billing.',
  },
]

export function WhyChooseUsSection() {
  return (
    <section className="border-t border-[var(--border-subtle)] bg-[var(--bg-subtle)]/50 py-20 lg:py-24">
      <div className="mx-auto max-w-[var(--container-max)] px-6">
        <div className="max-w-2xl space-y-3">
          <Badge variant="mono">03 // WHY D EMPIRE LLP</Badge>
          <h2 className="text-[var(--text-4xl)] font-semibold">
            Practical engineering built around your business workflow
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((item) => {
            const Icon = item.icon
            return (
              <Card key={item.title} variant="elevated" className="space-y-4">
                <div className="grid h-11 w-11 place-items-center rounded-[var(--radius-md)] bg-[var(--bg-input)] shadow-[var(--shadow-neu-inset)] text-[var(--accent-primary)]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[var(--text-muted)]">{item.desc}</p>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
