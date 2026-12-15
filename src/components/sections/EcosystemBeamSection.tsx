import { Bot, CreditCard, Globe, MessageSquare, Receipt, Smartphone, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge, Card } from '@/components/ui'

const LEFT_INPUTS = [
  { icon: Globe, label: 'Business Website', slug: 'website-development' },
  { icon: Smartphone, label: 'Android App', slug: 'android-app-development' },
  { icon: CreditCard, label: 'NFC Review Card', slug: 'nfc-business-cards' },
]

const RIGHT_OUTPUTS = [
  { icon: Receipt, label: 'Billing & CRM', slug: 'billing-custom-software' },
  { icon: MessageSquare, label: 'WhatsApp & SMS', slug: 'sms-services' },
  { icon: Sparkles, label: 'GA4 & Local SEO', slug: 'digital-marketing' },
]

export function EcosystemBeamSection() {
  return (
    <section className="border-t border-[var(--border-subtle)] py-16 lg:py-24">
      <div className="mx-auto max-w-[var(--container-max)] px-6 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <Badge variant="mono">CONNECTED BUSINESS WORKFLOW</Badge>
          <h2 className="text-[var(--text-4xl)] font-semibold">
            Every customer touchpoint in one organized system
          </h2>
          <p className="text-sm text-[var(--text-muted)]">
            Enquiries from your website, Android app, and NFC cards route directly into structured
            lead records, WhatsApp follow-ups, and billing.
          </p>
        </div>

        <Card variant="glass" className="relative p-6 sm:p-10 overflow-hidden">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:items-center">
            {/* Left Inputs */}
            <div className="space-y-3 relative z-10">
              {LEFT_INPUTS.map((item) => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.slug}
                    to={`/services/${item.slug}`}
                    className="flex items-center gap-3 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 text-sm font-medium hover:border-[#87A7D0] transition-colors"
                  >
                    <Icon className="h-4 w-4 text-[#87A7D0]" />
                    <span>{item.label}</span>
                  </Link>
                )
              })}
            </div>

            {/* Center AI Hub with Animated Beam Lines */}
            <div className="relative flex flex-col items-center justify-center py-6">
              <svg
                aria-hidden="true"
                viewBox="0 0 260 120"
                className="hidden md:block absolute inset-0 h-full w-full pointer-events-none"
              >
                <path
                  d="M0 20 C 70 20, 70 60, 130 60 M0 60 L 130 60 M0 100 C 70 100, 70 60, 130 60"
                  fill="none"
                  stroke="rgba(135,167,208,0.28)"
                  strokeWidth="1.5"
                />
                <path
                  d="M0 20 C 70 20, 70 60, 130 60 M0 60 L 130 60 M0 100 C 70 100, 70 60, 130 60"
                  fill="none"
                  stroke="#87A7D0"
                  strokeWidth="2"
                  className="animate-beam-flow"
                />
                <path
                  d="M130 60 C 190 60, 190 20, 260 20 M130 60 L 260 60 M130 60 C 190 60, 190 100, 260 100"
                  fill="none"
                  stroke="rgba(193,141,180,0.28)"
                  strokeWidth="1.5"
                />
                <path
                  d="M130 60 C 190 60, 190 20, 260 20 M130 60 L 260 60 M130 60 C 190 60, 190 100, 260 100"
                  fill="none"
                  stroke="#C18DB4"
                  strokeWidth="2"
                  className="animate-beam-flow"
                />
              </svg>

              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('de-open-assistant'))}
                className="relative z-10 flex flex-col items-center gap-2 rounded-2xl border border-[#8fa8c8]/50 bg-[#0b101b]/95 px-6 py-5 text-[#f8fafc] shadow-[0_0_40px_rgba(36,73,105,0.35)] hover:scale-105 transition-transform cursor-pointer"
              >
                <Bot className="h-7 w-7 text-[#8fa8c8]" />
                <span className="font-mono text-xs tracking-wider uppercase">D EMPIRE CONCIERGE</span>
                <span className="text-[11px] text-[#94a3b8]">Open enquiry assistant</span>
              </button>
            </div>

            {/* Right Outputs */}
            <div className="space-y-3 relative z-10">
              {RIGHT_OUTPUTS.map((item) => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.slug}
                    to={`/services/${item.slug}`}
                    className="flex items-center gap-3 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 text-sm font-medium hover:border-[#C18DB4] transition-colors"
                  >
                    <Icon className="h-4 w-4 text-[#C18DB4]" />
                    <span>{item.label}</span>
                  </Link>
                )
              })}
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}
