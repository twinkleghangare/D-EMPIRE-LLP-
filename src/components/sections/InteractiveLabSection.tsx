import { useState } from 'react'
import { ArrowUpRight, Check, Sliders } from 'lucide-react'
import { Badge, Button, Card } from '@/components/ui'
import { soundEngine } from '@/lib/soundEngine'
import { cn } from '@/lib/cn'

interface StackOption {
  id: string
  label: string
  serviceMatch: string
  timeline: string
  freq: number
}

const GOALS: StackOption[] = [
  {
    id: 'website',
    label: 'Business Website',
    serviceMatch: 'Website Development',
    timeline: '1–2 weeks',
    freq: 440,
  },
  {
    id: 'android',
    label: 'Android App',
    serviceMatch: 'Android App Development',
    timeline: '3–6 weeks',
    freq: 493.88,
  },
  {
    id: 'nfc',
    label: 'NFC + Google Reviews',
    serviceMatch: 'NFC Business Cards',
    timeline: '3–5 days',
    freq: 659.25,
  },
  {
    id: 'billing',
    label: 'Billing & Custom Software',
    serviceMatch: 'Billing & Custom Software',
    timeline: '2–5 weeks',
    freq: 554.37,
  },
]

const MODULES = [
  { id: 'whatsapp', label: 'WhatsApp Lead Handoff', freq: 587.33 },
  { id: 'seo', label: 'Pune Local SEO + GA4', freq: 659.25 },
  { id: 'assistant', label: 'AI Project Assistant', freq: 739.99 },
  { id: 'admin', label: 'Admin Lead Dashboard', freq: 880 },
  { id: 'sms', label: 'SMS & Voice Alerts', freq: 523.25 },
]

export function InteractiveLabSection() {
  const [selectedGoal, setSelectedGoal] = useState<StackOption>(GOALS[0])
  const [activeModules, setActiveModules] = useState<string[]>(['whatsapp', 'seo'])

  const toggleModule = (id: string, freq: number) => {
    soundEngine.playTone(freq, 0.16, 0.04)
    setActiveModules((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }

  const handleSendScope = () => {
    soundEngine.playCoreChord()
    const moduleLabels = MODULES.filter((m) => activeModules.includes(m.id)).map((m) => m.label)
    const summary = `Interactive Scope — Goal: ${selectedGoal.label} (Est. ${selectedGoal.timeline}). Modules: ${
      moduleLabels.length > 0 ? moduleLabels.join(', ') : 'Core setup only'
    }.`

    window.dispatchEvent(
      new CustomEvent('de-prefill-contact', {
        detail: {
          service: selectedGoal.serviceMatch,
          description: summary,
        },
      }),
    )
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="border-t border-[var(--border-subtle)] py-20 lg:py-24">
      <div className="mx-auto max-w-[var(--container-max)] px-6">
        <Card variant="glass" className="p-6 sm:p-10 space-y-8">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div className="space-y-2">
              <Badge variant="mono">
                <Sliders className="h-3 w-3" />
                INTERACTIVE STACK BUILDER
              </Badge>
              <h2 className="text-2xl sm:text-3xl font-semibold">
                Configure your digital system live
              </h2>
            </div>
            <p className="font-mono text-xs text-[var(--accent-secondary)]">
              EST. TIMELINE: {selectedGoal.timeline.toUpperCase()} · {activeModules.length} MODULES
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-3">
              <p className="font-mono-label text-[11px] text-[var(--text-muted)]">
                1. Choose primary system
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
                {GOALS.map((goal) => {
                  const active = selectedGoal.id === goal.id
                  return (
                    <button
                      key={goal.id}
                      type="button"
                      data-cursor="SELECT"
                      onClick={() => {
                        soundEngine.playTone(goal.freq, 0.18, 0.045)
                        setSelectedGoal(goal)
                      }}
                      className={cn(
                        'flex items-center justify-between rounded-[var(--radius-md)] border px-4 py-3 text-left text-sm transition-all cursor-pointer',
                        active
                          ? 'border-[var(--accent-mauve,#C18DB4)] bg-[var(--accent-glow)] text-[var(--text-primary)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-subtle)]/50 text-[var(--text-secondary)] hover:border-[var(--border-strong)]',
                      )}
                    >
                      <span className="font-medium">{goal.label}</span>
                      <span className="font-mono text-[11px] text-[var(--text-muted)]">
                        {goal.timeline}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <p className="font-mono-label text-[11px] text-[var(--text-muted)]">
                  2. Toggle integrated capabilities
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {MODULES.map((mod) => {
                    const checked = activeModules.includes(mod.id)
                    return (
                      <button
                        key={mod.id}
                        type="button"
                        data-cursor="TOGGLE"
                        aria-pressed={checked}
                        onClick={() => toggleModule(mod.id, mod.freq)}
                        className={cn(
                          'inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-all cursor-pointer',
                          checked
                            ? 'border-[var(--accent-secondary)] bg-[var(--accent-primary)] text-[var(--text-on-accent)] shadow-[var(--shadow-tactile)]'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-subtle)]/60 text-[var(--text-secondary)] hover:border-[var(--border-strong)]',
                        )}
                      >
                        {checked && <Check className="h-3.5 w-3.5" />}
                        <span>{mod.label}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="flex flex-col gap-4 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/60 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-0.5 text-xs">
                  <p className="font-mono text-[var(--accent-secondary)]">READY TO SCOPE</p>
                  <p className="text-[var(--text-secondary)]">
                    {selectedGoal.label} + {activeModules.length} connected module
                    {activeModules.length === 1 ? '' : 's'}
                  </p>
                </div>
                <Button variant="primary" data-cursor="SEND" onClick={handleSendScope}>
                  Send this scope
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}
