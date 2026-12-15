import { Badge, Card } from '@/components/ui'

export function AboutSection() {
  return (
    <section id="about" className="border-t border-[var(--border-subtle)] py-20 lg:py-28">
      <div className="mx-auto max-w-[var(--container-max)] px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Editorial Left Column */}
          <div className="lg:col-span-5 space-y-4">
            <Badge variant="mono">02 // ABOUT D EMPIRE LLP</Badge>
            <h2 className="text-[var(--text-4xl)] font-semibold">
              Engineering digital foundations with{' '}
              <span className="font-editorial italic font-medium text-[var(--accent-secondary)]">
                clarity
              </span>{' '}
              and discipline.
            </h2>
            <p className="font-mono-label text-xs text-[var(--text-muted)] pt-2">
              INCORPORATED OCT 2020 · HADAPSAR, PUNE, MAHARASHTRA
            </p>
          </div>

          {/* Swiss Structured Right Column */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-lg leading-relaxed text-[var(--text-secondary)]">
              D EMPIRE LLP is an information technology and digital solutions firm based in Pune,
              India. We partner with startups, local enterprises, and growing organizations to build
              websites, Android applications, custom billing software, and customer outreach systems.
            </p>
            <p className="text-base leading-relaxed text-[var(--text-muted)]">
              Rather than shipping generic templates, we focus on clean engineering, mobile-first
              usability, and practical lead generation—combining web platforms, smart NFC touchpoints,
              and targeted digital marketing into one cohesive business system.
            </p>

            <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
              <Card variant="elevated" className="p-5 space-y-1.5">
                <span className="font-mono-label text-[11px] text-[var(--accent-secondary)]">
                  BUSINESS PHILOSOPHY
                </span>
                <h3 className="text-base font-semibold">Credibility over noise</h3>
                <p className="text-sm text-[var(--text-muted)]">
                  Every interface, form, and workflow is built to earn customer trust and convert
                  real enquiries.
                </p>
              </Card>
              <Card variant="elevated" className="p-5 space-y-1.5">
                <span className="font-mono-label text-[11px] text-[var(--accent-secondary)]">
                  TECHNOLOGY STACK
                </span>
                <h3 className="text-base font-semibold">Modern web, mobile &amp; custom ops</h3>
                <p className="text-sm text-[var(--text-muted)]">
                  React, TypeScript, Android, Node.js APIs, NFC profiles, and tailored billing tools.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
