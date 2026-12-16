import { useRef, useState, type FormEvent } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Loader2,
  MessageCircle,
  Sparkles,
  Terminal,
} from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { AnimatedCounter } from '@/components/motion/AnimatedCounter'
import { MOTION_EASE } from '@/components/motion/easings'
import { ClipMaskReveal } from '@/components/motion/MotionPrimitives'
import { SplitTextMask } from '@/components/motion/SplitTextMask'
import { TypewriterChangeContent } from '@/components/motion/TypewriterChangeContent'
import { trackEvent } from '@/lib/analytics'
import { cn } from '@/lib/cn'
import { sendAssistantMessage, type AssistantResponse } from '@/services/assistantApi'

const HERO_CAPABILITIES = [
  'Business Websites',
  'Android Applications',
  'Custom Billing Software',
  'Smart NFC Review Cards',
  'Automated Lead Workflows',
]

const QUICK_SCOPES = [
  { label: 'Website', prompt: 'Website pricing packages' },
  { label: 'Android App', prompt: 'Android app for business' },
  { label: 'NFC Cards', prompt: 'NFC Business Cards' },
  { label: 'Billing ERP', prompt: 'Custom billing software' },
]

function inferDeploymentSpec(query: string): {
  service: string
  timeline: string
  estimate: string
} {
  const q = query.toLowerCase()
  if (/(android|app|mobile|wardcare)/.test(q)) {
    return { service: 'Android App Development', timeline: '3–6 Weeks', estimate: '₹30,000 one-time' }
  }
  if (/(nfc|card|review)/.test(q)) {
    return { service: 'NFC Business Cards', timeline: '3–5 Days', estimate: 'Custom Quote' }
  }
  if (/(billing|software|erp|gym|inventory|custom)/.test(q)) {
    return { service: 'Billing & Custom Software', timeline: '2–5 Weeks', estimate: 'Custom Scope' }
  }
  if (/(seo|marketing|ads|social|sms|voice)/.test(q)) {
    return { service: 'Digital Marketing', timeline: 'Ongoing', estimate: '₹30,000 / mo' }
  }
  return { service: 'Website Development', timeline: '1–2 Weeks', estimate: '₹12,000 one-time' }
}

/**
 * Editorial Corporate Hero over Interactive Spotlight Grid.
 */
export function HeroSection() {
  const prefersReduced = useReducedMotion()
  const inputRef = useRef<HTMLInputElement>(null)
  const [prompt, setPrompt] = useState('')
  const [loading, setLoading] = useState(false)
  const [promptHint, setPromptHint] = useState(false)
  const [result, setResult] = useState<AssistantResponse | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [lastQuery, setLastQuery] = useState('')
  const [copiedScope, setCopiedScope] = useState(false)

  const runScope = async (raw: string) => {
    const query = raw.trim()
    if (loading) return
    if (!query) {
      setPromptHint(true)
      inputRef.current?.focus()
      return
    }
    setPromptHint(false)
    setLoading(true)
    setError(null)
    setLastQuery(query)
    trackEvent('hero_ai_scope', { query })
    trackEvent('ai_scope_generated', { query })
    try {
      const res = await sendAssistantMessage(query, [])
      setResult(res)
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Scope preview is temporarily busy. Send your enquiry below for a fast team reply.',
      )
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    void runScope(prompt)
  }

  const handleProceedToContact = () => {
    const spec = inferDeploymentSpec(lastQuery)
    window.dispatchEvent(
      new CustomEvent('de-prefill-contact', {
        detail: {
          service: spec.service,
          description: lastQuery
            ? `Requirement: ${lastQuery}\n\nStarter Scope Note: ${result?.reply ?? ''}`
            : undefined,
        },
      }),
    )
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const activeSpec = lastQuery ? inferDeploymentSpec(lastQuery) : null

  const handleCopyScope = () => {
    if (!result) return
    const text = `D EMPIRE LLP — Starter Estimate\nQuery: ${lastQuery}\nTrack: ${activeSpec?.service ?? ''}\nTimeline: ${activeSpec?.timeline ?? ''}\nEstimate: ${activeSpec?.estimate ?? ''} (GST extra)\n\n${result.reply}`
    void navigator.clipboard?.writeText(text)
    setCopiedScope(true)
    window.setTimeout(() => setCopiedScope(false), 2000)
  }

  const steps = ['Prompt', 'AI Scope', 'Estimate', 'WhatsApp']

  return (
    <section
      id="top"
      className="relative z-10 overflow-x-clip bg-transparent pt-28 pb-14 lg:pt-32 lg:pb-18"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left Column: Balanced 2-Line Headline & Fixed Operational Proof */}
          <div className="lg:col-span-6 space-y-6">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.36, ease: MOTION_EASE }}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-[#1C1933]/95 px-3.5 py-1.5 text-xs font-medium text-[#F8FAFC]"
            >
              <span className="h-2 w-2 rounded-full bg-[#7C3AED]" />
              <span>Hadapsar, Pune · Est. 2020</span>
            </motion.div>

            <h1 className="text-[clamp(2.15rem,1.35rem+2.5vw,3.65rem)] text-balance font-semibold leading-[1.1] tracking-[-0.025em] text-[#F8FAFC]">
              <SplitTextMask
                immediate
                mode="words"
                stagger={0.045}
                delay={0.04}
                lines={['Web, Apps & AI.', 'Built to Convert.']}
              />
            </h1>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2, ease: MOTION_EASE }}
              className="flex flex-wrap items-center gap-2 text-base sm:text-lg font-medium text-[#CBD5E1]"
            >
              <span>Engineered for</span>
              <span className="inline-block min-w-[23ch] sm:min-w-[25ch] border-b-2 border-[#8B5CF6]/70 pb-0.5 font-semibold text-[#F8FAFC]">
                <TypewriterChangeContent phrases={HERO_CAPABILITIES} />
              </span>
            </motion.div>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.26, ease: MOTION_EASE }}
              className="text-sm sm:text-base leading-relaxed text-[#CBD5E1] max-w-md"
            >
              Websites, Android apps, billing software, and smart NFC cards wired to respond to
              every customer enquiry automatically.
            </motion.p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <motion.button
                type="button"
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.36, delay: 0.32, ease: MOTION_EASE }}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() =>
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }
                className="inline-flex h-12 items-center gap-2 rounded-[10px] bg-[#7C3AED] px-6 text-sm font-semibold text-[#F8FAFC] shadow-[0_12px_28px_-10px_rgba(15,31,61,0.45)] hover:bg-[#8B5CF6] transition-colors cursor-pointer"
              >
                Start a Project
                <ArrowRight className="h-4 w-4 text-[#C4B5FD]" />
              </motion.button>
              <motion.button
                type="button"
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.36, delay: 0.38, ease: MOTION_EASE }}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() =>
                  document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }
                className="inline-flex h-12 items-center gap-2 rounded-[10px] border border-white/15 bg-[#1C1933]/95 px-6 text-sm font-semibold text-[#F8FAFC] hover:border-[#8B5CF6] transition-colors cursor-pointer"
              >
                See Client Work
                <ArrowUpRight className="h-4 w-4 text-[#A78BFA]" />
              </motion.button>
            </div>

            {/* Verified Metrics Strip */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.44, ease: MOTION_EASE }}
              className="grid grid-cols-3 border-t border-white/10 pt-5 max-w-md divide-x divide-[#0F1F3D]/10"
            >
              <div className="pr-4">
                <p className="text-lg sm:text-xl font-semibold text-[#F8FAFC]">
                  Oct <AnimatedCounter from={2014} to={2020} duration={0.7} />
                </p>
                <p className="text-xs font-medium text-[#94A3B8]">LLP Established</p>
              </div>
              <div className="px-4">
                <p className="text-lg sm:text-xl font-semibold text-[#A78BFA]">
                  <AnimatedCounter from={0} to={7} duration={0.6} suffix=" Services" />
                </p>
                <p className="text-xs font-medium text-[#94A3B8]">Web · App · ERP</p>
              </div>
              <div className="pl-4">
                <p className="text-lg sm:text-xl font-semibold text-[#F8FAFC]">
                  1–<AnimatedCounter from={0} to={2} duration={0.5} suffix=" Wks" />
                </p>
                <p className="text-xs font-medium text-[#94A3B8]">Static Site Launch</p>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Instant Project Scoper Console */}
          <ClipMaskReveal immediate delay={0.12} className="lg:col-span-6 rounded-2xl">
            <div
              className="relative overflow-hidden rounded-2xl border border-[#8B5CF6]/35 bg-[#1C1933] p-6 sm:p-7 text-[#F8FAFC] shadow-[0_28px_72px_-20px_rgba(11,23,46,0.5)] space-y-5 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:[transform:perspective(1100px)_rotateY(-1.5deg)_rotateX(1deg)]"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(214, 185, 122, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(214, 185, 122, 0.06) 1px, transparent 1px)',
                backgroundSize: '28px 28px',
              }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 left-1/2 h-48 w-80 -translate-x-1/2 rounded-full bg-[#7C3AED]/20 blur-3xl"
              />

              {/* Top Console Header */}
              <div className="relative z-10 flex items-center justify-between gap-3 border-b border-[#FAF8F4]/12 pb-4">
                <div className="flex items-center gap-3">
                  <div className="grid h-9 w-9 place-items-center rounded-lg border border-[#A78BFA]/40 bg-[#242040] text-[#C4B5FD]">
                    <Sparkles className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold tracking-tight text-[#F8FAFC]">
                      AI Scope &amp; Estimate
                    </p>
                    <p className="font-mono text-[11px] tracking-wider text-[#C4B5FD]">
                      INSTANT PROJECT SCOPER
                    </p>
                  </div>
                </div>
                <a
                  href="https://wa.me/919226681570?text=Hello%20D%20EMPIRE%20LLP%2C%20I%20would%20like%20to%20discuss%20a%20project."
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { location: 'hero_console' })}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#A78BFA]/45 bg-[#242040] px-3 py-1.5 text-xs font-medium text-[#C4B5FD] hover:bg-[#8B5CF6] hover:text-[#131124] transition-colors"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp
                </a>
              </div>

              {/* Connected Non-Clickable Process Flow Indicator */}
              <div
                aria-label="How scoping works: Prompt, AI Scope, Estimate, WhatsApp"
                className="relative z-10 grid grid-cols-2 gap-1.5 sm:flex sm:items-center sm:justify-between sm:gap-1 rounded-xl border border-[#FAF8F4]/12 bg-[#131124]/85 px-3 py-2.5 text-[11px]"
              >
                {steps.map((label, idx) => {
                  const active =
                    (idx === 0 && prompt.trim().length > 0 && !loading && !result) ||
                    (idx === 1 && loading) ||
                    ((idx === 2 || idx === 3) && Boolean(result))
                  return (
                    <div key={label} className="flex items-center gap-1.5 min-w-0">
                      <span
                        className={cn(
                          'inline-flex items-center gap-1.5 rounded-md px-2 py-1 font-medium transition-colors',
                          active ? 'bg-[#8B5CF6] text-[#131124] font-semibold' : 'text-[#F8FAFC]/78',
                        )}
                      >
                        <span className="font-mono text-[10px] opacity-80">{idx + 1}.</span>
                        <span>{label}</span>
                      </span>
                      {idx < steps.length - 1 && (
                        <ArrowRight className="hidden sm:block h-3 w-3 shrink-0 text-[#C4B5FD]/55" aria-hidden="true" />
                      )}
                    </div>
                  )
                })}
              </div>

              {/* 1-Tap Topics */}
              <div className="relative z-10 space-y-1.5">
                <p className="text-xs text-[#F8FAFC]/68">Pick a quick topic or type below:</p>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_SCOPES.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => {
                        setPrompt(item.prompt)
                        void runScope(item.prompt)
                      }}
                      className="rounded-lg border border-[#FAF8F4]/18 bg-[#242040]/85 px-3 py-1.5 text-xs font-medium text-[#F8FAFC] hover:border-[#A78BFA] hover:text-[#C4B5FD] transition-colors cursor-pointer"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Input + High-Contrast CTA */}
              <form onSubmit={handleSubmit} className="relative z-10 space-y-2.5">
                <div className="flex h-12 items-center gap-2.5 rounded-[10px] border border-[#FAF8F4]/25 bg-[#131124] px-3.5 focus-within:border-[#A78BFA] transition-colors">
                  <Terminal className="h-4 w-4 shrink-0 text-[#C4B5FD]" />
                  <input
                    ref={inputRef}
                    type="text"
                    value={prompt}
                    onChange={(e) => {
                      setPrompt(e.target.value)
                      if (promptHint) setPromptHint(false)
                    }}
                    placeholder="e.g., 5-page clinic site or Android entry app..."
                    aria-label="Describe your requirement for instant starter estimate"
                    className="w-full bg-transparent text-sm text-[#F8FAFC] placeholder:text-[#F8FAFC]/50 focus:outline-none"
                  />
                </div>
                {promptHint && (
                  <p className="text-xs text-[#C4B5FD]">
                    Write one line above or pick a topic button to generate a starter estimate.
                  </p>
                )}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full h-11 inline-flex items-center justify-center gap-2 rounded-[10px] bg-[#17142B] px-5 text-sm font-semibold text-[#131124] hover:bg-[#8B5CF6] transition-colors cursor-pointer shadow-sm"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Generating Starter Estimate...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4 text-[#A78BFA]" />
                      Get Starter Scope &amp; Estimate
                    </>
                  )}
                </button>
              </form>

              {/* Result Box with Estimate Disclaimer */}
              <AnimatePresence>
                {(result || error) && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.24, ease: MOTION_EASE }}
                    className="relative z-10 overflow-hidden"
                  >
                    <div className="rounded-xl border border-[#A78BFA]/40 bg-[#131124] p-4 space-y-3">
                      {error ? (
                        <p className="text-xs font-medium text-rose-300">{error}</p>
                      ) : (
                        <>
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#C4B5FD]">
                              STARTER SCOPE ESTIMATE
                            </span>
                            <button
                              type="button"
                              onClick={handleCopyScope}
                              className="inline-flex items-center gap-1 text-xs font-medium text-[#F8FAFC]/80 hover:text-[#C4B5FD] cursor-pointer"
                            >
                              {copiedScope ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                              {copiedScope ? 'Copied' : 'Copy'}
                            </button>
                          </div>
                          <p className="text-xs sm:text-sm leading-relaxed text-[#F8FAFC]/92">
                            {result?.reply}
                          </p>
                          {activeSpec && (
                            <div className="grid grid-cols-3 gap-2 rounded-lg border border-[#FAF8F4]/12 bg-[#242040]/70 p-2.5 text-xs">
                              <div>
                                <span className="block text-[11px] text-[#F8FAFC]/60">Service</span>
                                <span className="font-semibold text-[#F8FAFC] line-clamp-1">
                                  {activeSpec.service}
                                </span>
                              </div>
                              <div>
                                <span className="block text-[11px] text-[#F8FAFC]/60">Timeline</span>
                                <span className="font-semibold text-[#F8FAFC]">{activeSpec.timeline}</span>
                              </div>
                              <div>
                                <span className="block text-[11px] text-[#F8FAFC]/60">Starts at</span>
                                <span className="font-semibold text-[#C4B5FD]">{activeSpec.estimate}</span>
                              </div>
                            </div>
                          )}
                          <p className="text-[11px] text-[#F8FAFC]/60">
                            Note: Starter estimate only. Final quote is confirmed by our Pune team (9:00 AM – 9:00 PM IST).
                          </p>
                          <button
                            type="button"
                            onClick={handleProceedToContact}
                            className="w-full h-10 inline-flex items-center justify-center gap-1.5 rounded-[8px] border border-[#A78BFA]/45 bg-[#242040] px-4 text-xs font-semibold text-[#F8FAFC] hover:bg-[#8B5CF6] hover:text-[#131124] transition-colors cursor-pointer"
                          >
                            Continue to Enquiry Form
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        </>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </ClipMaskReveal>
        </div>
      </div>
    </section>
  )
}
