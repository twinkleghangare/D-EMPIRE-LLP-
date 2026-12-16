import { useEffect, useRef, useState } from 'react'
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Cpu,
  Database,
  Loader2,
  Mail,
  MessageSquare,
  Play,
  Send,
  Smartphone,
  Sparkles,
  Wifi,
  Workflow,
} from 'lucide-react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react'
import { MOTION_EASE } from '@/components/motion/easings'
import { SplitTextMask } from '@/components/motion/SplitTextMask'
import { trackEvent } from '@/lib/analytics'
import { cn } from '@/lib/cn'
import { sendAssistantMessage, type AssistantResponse } from '@/services/assistantApi'

const API_BASE = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000').replace(/\/$/, '')

interface AutomationSystem {
  id: string
  tag: string
  title: string
  shortLabel: string
  summary: string
  serviceTarget: string
  sampleQuery: string
  stages: Array<{
    step: string
    label: string
    detail: string
    icon: typeof Bot
  }>
  actionType: 'assistant' | 'contact'
  actionLabel: string
}

const AUTOMATION_SYSTEMS: AutomationSystem[] = [
  {
    id: 'ai-scoper',
    tag: 'AI SCOPER',
    title: 'AI Project Assistant',
    shortLabel: 'AI Scope',
    summary: 'Recommends execution track, timeline, and starter pricing in seconds.',
    serviceTarget: 'Website Development',
    sampleQuery: 'Website pricing packages',
    stages: [
      { step: 'Trigger', label: 'Visitor Prompt', detail: 'Pricing or requirement entered.', icon: MessageSquare },
      { step: 'Engine', label: 'Instant Guidance', detail: 'Matches verified scope & range.', icon: Bot },
      { step: 'Qualify', label: '4-Step Intake', detail: 'Captures goals, timeline & phone.', icon: Workflow },
      { step: 'Handoff', label: 'Team & WhatsApp', detail: 'Routes directly to Pune team.', icon: Send },
    ],
    actionType: 'assistant',
    actionLabel: 'Ask Project Assistant',
  },
  {
    id: 'lead-pipeline',
    tag: 'LEAD ROUTING',
    title: 'Automated Enquiry Routing',
    shortLabel: 'Lead Alert',
    summary: 'Validates enquiries, prevents duplicates, and notifies your team.',
    serviceTarget: 'Billing & Custom Software',
    sampleQuery: 'Start a project enquiry',
    stages: [
      { step: 'Input', label: 'Quick Form', detail: 'Phone-first validation + spam check.', icon: CheckCircle2 },
      { step: 'Process', label: 'Instant Routing', detail: 'Safely logged with duplicate guard.', icon: Cpu },
      { step: 'Alert', label: 'Team Notification', detail: 'Sends email alert immediately.', icon: Mail },
      { step: 'Reply', label: 'WhatsApp Follow-up', detail: '2-hour reply window during work hours.', icon: Database },
    ],
    actionType: 'contact',
    actionLabel: 'Open Enquiry Form',
  },
  {
    id: 'nfc-automation',
    tag: 'NFC WORKFLOW',
    title: 'NFC Tap & Review Flow',
    shortLabel: 'NFC Cards',
    summary: 'One smartphone tap opens Google Reviews or your digital card.',
    serviceTarget: 'NFC Business Cards',
    sampleQuery: 'NFC Business Cards',
    stages: [
      { step: 'Tap', label: 'Smart Card / Standee', detail: 'NFC tap or printed QR scan.', icon: Wifi },
      { step: 'Open', label: 'Zero App Install', detail: 'Opens profile or review screen.', icon: Smartphone },
      { step: 'Convert', label: 'Verified Review', detail: 'Walk-in buyers review on the spot.', icon: Sparkles },
      { step: 'Update', label: 'Live Profile Link', detail: 'Change links without reprinting.', icon: Workflow },
    ],
    actionType: 'contact',
    actionLabel: 'Order NFC Cards',
  },
  {
    id: 'ops-automation',
    tag: 'CUSTOM ERP',
    title: 'Billing & SMS Automation',
    shortLabel: 'Billing Ops',
    summary: 'Replaces paper registers with custom billing and automated SMS alerts.',
    serviceTarget: 'SMS & Voice Call Services',
    sampleQuery: 'Custom billing software',
    stages: [
      { step: 'Log', label: 'Counter Entry', detail: 'Invoice, gym, or visitor check-in.', icon: Database },
      { step: 'Rules', label: 'Business Logic', detail: 'Custom fields & staff permissions.', icon: Cpu },
      { step: 'Notify', label: 'SMS / Voice', detail: 'Triggers timely customer alerts.', icon: MessageSquare },
      { step: 'Report', label: 'Searchable Logs', detail: 'Exportable daily summaries.', icon: CheckCircle2 },
    ],
    actionType: 'contact',
    actionLabel: 'Scope Billing Tool',
  },
]

/**
 * Business Automation Section (#automation)
 * Customer-facing language only — zero internal API telemetry badges or duplicate chat buttons.
 */
export function AiAutomationSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const inView = useInView(sectionRef, { amount: 0.25 })
  const prefersReduced = useReducedMotion()

  const [selectedId, setSelectedId] = useState<string>(AUTOMATION_SYSTEMS[0].id)
  const [activeStage, setActiveStage] = useState(0)
  const [testingLive, setTestingLive] = useState(false)
  const [liveOutput, setLiveOutput] = useState<AssistantResponse | null>(null)
  const [liveError, setLiveError] = useState<string | null>(null)
  const [debugApiStatus, setDebugApiStatus] = useState<'checking' | 'online' | 'offline' | null>(null)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    if (params.get('debug') !== '1') return
    let active = true
    setDebugApiStatus('checking')
    fetch(`${API_BASE}/api/health`)
      .then((res) => {
        if (active) setDebugApiStatus(res.ok ? 'online' : 'offline')
      })
      .catch(() => {
        if (active) setDebugApiStatus('offline')
      })
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    if (!inView || prefersReduced) return
    const timer = window.setInterval(() => {
      setActiveStage((prev) => (prev + 1) % 4)
    }, 1900)
    return () => window.clearInterval(timer)
  }, [inView, prefersReduced])

  const current = AUTOMATION_SYSTEMS.find((s) => s.id === selectedId) ?? AUTOMATION_SYSTEMS[0]

  const handleSelectSystem = (id: string) => {
    setSelectedId(id)
    setActiveStage(0)
    setLiveOutput(null)
    setLiveError(null)
  }

  const handleRunSample = async () => {
    if (testingLive) return
    setTestingLive(true)
    setLiveError(null)
    setActiveStage(1)
    trackEvent('ai_scope_generated', { query: current.sampleQuery })
    try {
      const res = await sendAssistantMessage(current.sampleQuery, [])
      setLiveOutput(res)
      setActiveStage(3)
    } catch (err) {
      setLiveError(err instanceof Error ? err.message : 'Unable to preview sample right now.')
    } finally {
      setTestingLive(false)
    }
  }

  const handleAction = () => {
    if (current.actionType === 'assistant') {
      window.dispatchEvent(new CustomEvent('de-open-assistant'))
      return
    }
    window.dispatchEvent(
      new CustomEvent('de-prefill-contact', {
        detail: {
          service: current.serviceTarget,
          description: `Interested in ${current.title}.`,
        },
      }),
    )
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      ref={sectionRef}
      id="automation"
      className="relative z-10 overflow-x-clip bg-transparent py-12 lg:py-16 text-[#F8FAFC]"
    >
      <div className="site-container space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="max-w-xl space-y-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#A78BFA]">
              WORKFLOW AUTOMATION
            </p>
            <h2 className="text-[var(--text-4xl)] font-semibold leading-tight text-[#F8FAFC]">
              <SplitTextMask lines={['Built-in automation that', 'never drops a lead.']} />
            </h2>
          </div>
          {debugApiStatus && (
            <div className="inline-flex items-center gap-2 rounded-lg border border-white/12 bg-[#1C1933] px-3 py-1.5 font-mono text-xs text-[#F8FAFC]">
              <span
                className={cn(
                  'h-2 w-2 rounded-full',
                  debugApiStatus === 'online'
                    ? 'bg-emerald-600'
                    : debugApiStatus === 'offline'
                      ? 'bg-rose-600'
                      : 'bg-[#7C3AED] animate-pulse',
                )}
              />
              <span>API: {debugApiStatus.toUpperCase()}</span>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 items-start">
          {/* 4 Workflow Selectors */}
          <div className="lg:col-span-5 space-y-2.5">
            {AUTOMATION_SYSTEMS.map((sys) => {
              const active = sys.id === current.id
              return (
                <button
                  key={sys.id}
                  type="button"
                  onClick={() => handleSelectSystem(sys.id)}
                  className={cn(
                    'w-full rounded-xl border p-4 text-left transition-all duration-200 cursor-pointer space-y-1',
                    active
                      ? 'border-[#8B5CF6] bg-[#7C3AED] text-[#F8FAFC] shadow-[0_14px_32px_-12px_rgba(15,31,61,0.35)]'
                      : 'border-white/10 bg-[#1C1933] text-[#F8FAFC] hover:border-[#8B5CF6]/60',
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        'font-mono text-xs font-semibold',
                        active ? 'text-[#C4B5FD]' : 'text-[#A78BFA]',
                      )}
                    >
                      {sys.tag}
                    </span>
                    <span
                      className={cn(
                        'rounded px-2 py-0.5 text-[11px] font-semibold',
                        active
                          ? 'bg-[#7C3AED]/22 text-[#F8FAFC]'
                          : 'bg-[#17142B] text-[#CBD5E1]',
                      )}
                    >
                      {sys.shortLabel}
                    </span>
                  </div>
                  <h3 className={cn('text-base font-semibold', active ? 'text-[#F8FAFC]' : 'text-[#F8FAFC]')}>
                    {sys.title}
                  </h3>
                  <p className={cn('text-xs sm:text-sm leading-snug', active ? 'text-[#F8FAFC]/80' : 'text-[#94A3B8]')}>
                    {sys.summary}
                  </p>
                </button>
              )
            })}
          </div>

          {/* Live Customer-Friendly Workflow Preview */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: MOTION_EASE }}
                className="rounded-2xl border border-white/12 bg-[#1C1933] p-5 sm:p-6 shadow-[0_18px_46px_-20px_rgba(15,31,61,0.12)] space-y-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                  <div>
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#A78BFA]">
                      {current.tag}
                    </span>
                    <h3 className="text-xl font-semibold text-[#F8FAFC]">{current.title}</h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => void handleRunSample()}
                    disabled={testingLive}
                    className="inline-flex h-10 items-center gap-1.5 rounded-[8px] border border-[#8B5CF6]/45 bg-[#17142B] px-3.5 text-xs font-semibold text-[#F8FAFC] hover:bg-[#7C3AED] hover:text-[#F8FAFC] disabled:opacity-50 transition-colors cursor-pointer"
                  >
                    {testingLive ? (
                      <>
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        Previewing...
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5 text-[#A78BFA]" />
                        Try Sample Scope
                      </>
                    )}
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {current.stages.map((st, idx) => {
                    const Icon = st.icon
                    const isActiveStep = activeStage === idx
                    return (
                      <div
                        key={st.label}
                        onClick={() => setActiveStage(idx)}
                        className={cn(
                          'relative rounded-xl border p-4 space-y-1.5 transition-colors cursor-pointer',
                          isActiveStep
                            ? 'border-[#8B5CF6] bg-[#17142B]'
                            : 'border-white/10 bg-[#242040]/55 hover:border-[#8B5CF6]/45',
                        )}
                      >
                        {isActiveStep && (
                          <motion.span
                            layoutId="auto-step-ring"
                            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                            className="pointer-events-none absolute inset-0 rounded-xl border-2 border-[#8B5CF6]"
                          />
                        )}
                        <div className="flex items-center justify-between relative z-10">
                          <span className="font-mono text-xs font-semibold uppercase text-[#A78BFA]">
                            0{idx + 1} · {st.step}
                          </span>
                          <div
                            className={cn(
                              'grid h-7 w-7 place-items-center rounded-lg transition-colors',
                              isActiveStep ? 'bg-[#7C3AED] text-[#C4B5FD]' : 'bg-[#242040] text-[#F8FAFC]',
                            )}
                          >
                            <Icon className="h-3.5 w-3.5" />
                          </div>
                        </div>
                        <p className="relative z-10 text-sm font-semibold text-[#F8FAFC]">{st.label}</p>
                        <p className="relative z-10 text-xs text-[#94A3B8]">{st.detail}</p>
                      </div>
                    )
                  })}
                </div>

                <AnimatePresence>
                  {(liveOutput || liveError) && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="rounded-xl border border-[#8B5CF6]/35 bg-[#0A1529] p-4 text-xs text-[#F8FAFC] space-y-1.5">
                        <div className="flex items-center justify-between font-mono text-[11px] text-[#C4B5FD]">
                          <span>SAMPLE OUTPUT</span>
                          <span>ESTIMATE GUIDE</span>
                        </div>
                        {liveError ? (
                          <p className="text-rose-300">{liveError}</p>
                        ) : (
                          <p className="leading-relaxed text-[#F8FAFC]/92">{liveOutput?.reply}</p>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                  <motion.button
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleAction}
                    className="inline-flex h-10 items-center gap-2 rounded-[10px] bg-[#7C3AED] px-5 text-xs font-semibold text-[#F8FAFC] hover:bg-[#8B5CF6] transition-colors cursor-pointer"
                  >
                    {current.actionLabel}
                    <ArrowRight className="h-3.5 w-3.5 text-[#C4B5FD]" />
                  </motion.button>
                  <button
                    type="button"
                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                    className="inline-flex h-10 items-center gap-2 rounded-[10px] border border-white/15 bg-[#17142B] px-4 text-xs font-semibold text-[#F8FAFC] hover:border-[#8B5CF6] transition-colors cursor-pointer"
                  >
                    Get Custom Quote
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
