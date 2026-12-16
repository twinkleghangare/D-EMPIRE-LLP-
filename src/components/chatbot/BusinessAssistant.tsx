import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ArrowUpRight, Bot, MessageCircle, Send, Sparkles, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { Button, Card, Input, Select } from '@/components/ui'
import { SERVICES } from '@/data/services'
import { trackEvent } from '@/lib/analytics'
import { sendAssistantMessage, type ChatHistoryItem } from '@/services/assistantApi'
import { submitLead } from '@/services/leadsApi'

interface UiMessage extends ChatHistoryItem {
  id: string
}

type QualificationStep = 'idle' | 'service' | 'requirement' | 'timeline' | 'contact' | 'done'

const INITIAL_SUGGESTIONS = [
  'Website pricing packages',
  'NFC Business Cards',
  'Start a project enquiry',
]

export function BusinessAssistant() {
  const [open, setOpen] = useState(false)
  const [hideOnFormFocus, setHideOnFormFocus] = useState(false)
  const [messages, setMessages] = useState<UiMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content:
        'Hello! I am the D EMPIRE LLP Project Assistant. Ask me about our services, pricing, or start a quick project enquiry.',
    },
  ])
  const [suggestions, setSuggestions] = useState<string[]>(INITIAL_SUGGESTIONS)
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)

  // Progressive Lead Qualification state
  const [qualStep, setQualStep] = useState<QualificationStep>('idle')
  const [qualService, setQualService] = useState(SERVICES[0].title)
  const [qualReq, setQualReq] = useState('')
  const [qualTimeline, setQualTimeline] = useState('1 month')
  const [qualName, setQualName] = useState('')
  const [qualEmail, setQualEmail] = useState('')
  const [qualPhone, setQualPhone] = useState('')
  const [qualSubmitting, setQualSubmitting] = useState(false)

  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onOpen = () => setOpen(true)
    const onFocusIn = (e: FocusEvent) => {
      const target = e.target as HTMLElement | null
      if (target && target.closest('#contact-form') && window.innerWidth < 640) {
        setHideOnFormFocus(true)
      }
    }
    const onFocusOut = () => {
      window.setTimeout(() => {
        const active = document.activeElement as HTMLElement | null
        if (!active || !active.closest('#contact-form')) {
          setHideOnFormFocus(false)
        }
      }, 120)
    }
    window.addEventListener('de-open-assistant', onOpen)
    document.addEventListener('focusin', onFocusIn)
    document.addEventListener('focusout', onFocusOut)
    return () => {
      window.removeEventListener('de-open-assistant', onOpen)
      document.removeEventListener('focusin', onFocusIn)
      document.removeEventListener('focusout', onFocusOut)
    }
  }, [])

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, typing, qualStep])

  const appendMessage = (role: 'user' | 'assistant', content: string) => {
    setMessages((prev) => [...prev, { id: `${Date.now()}-${Math.random()}`, role, content }])
  }

  const handlePrompt = async (text: string) => {
    const trimmed = text.trim()
    if (!trimmed || typing) return

    if (trimmed.toLowerCase() === 'start a project enquiry') {
      appendMessage('user', trimmed)
      appendMessage('assistant', 'Great — let us scope your requirement in 4 quick steps. Which service are you looking for?')
      setQualStep('service')
      return
    }

    if (trimmed.toLowerCase() === 'chat on whatsapp') {
      window.open('https://wa.me/919226681570', '_blank', 'noopener,noreferrer')
      return
    }

    appendMessage('user', trimmed)
    setInput('')
    setTyping(true)

    try {
      const history: ChatHistoryItem[] = messages.slice(-6).map(({ role, content }) => ({ role, content }))
      const res = await sendAssistantMessage(trimmed, history)
      appendMessage('assistant', res.reply)
      setSuggestions(res.suggestions)
      if (res.triggerQualification) {
        setQualStep('service')
      }
    } catch (err) {
      appendMessage(
        'assistant',
        err instanceof Error
          ? err.message
          : 'Could not reach the assistant server. You can still message us on WhatsApp (+91 92266 81570).',
      )
    } finally {
      setTyping(false)
    }
  }

  const handleSubmitChat = (e: FormEvent) => {
    e.preventDefault()
    void handlePrompt(input)
  }

  const handleQualificationSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (qualSubmitting) return
    setQualSubmitting(true)
    const payload = {
      clientRequestId: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`,
      fullName: qualName,
      email: qualEmail.trim(),
      phone: qualPhone,
      service: qualService,
      description: `[Timeline: ${qualTimeline}] ${qualReq}`,
      source: 'ai_assistant' as const,
    }
    try {
      const result = await submitLead(payload)
      appendMessage('assistant', result.message)
      trackEvent('chatbot_lead_submit', { service: qualService })
      trackEvent('form_submit', { source: 'ai_assistant', service: qualService })
      setQualStep('done')
      setQualReq('')
      setQualName('')
      setQualEmail('')
      setQualPhone('')
    } catch (err) {
      try {
        const existing = JSON.parse(localStorage.getItem('de_pending_leads') || '[]') as unknown[]
        existing.push({ ...payload, savedAt: new Date().toISOString() })
        localStorage.setItem('de_pending_leads', JSON.stringify(existing.slice(-10)))
      } catch {
        // Ignore storage quota errors
      }
      const msg = err instanceof Error ? err.message : 'Please check your contact details and try again.'
      appendMessage(
        'assistant',
        `${msg} Your details are backed up — tap WhatsApp below to send your enquiry straight to our Pune team.`,
      )
    } finally {
      setQualSubmitting(false)
    }
  }

  return (
    <div
      className={`fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3 transition-opacity duration-200 ${
        hideOnFormFocus && !open ? 'opacity-0 pointer-events-none sm:opacity-100 sm:pointer-events-auto' : ''
      }`}
    >
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            className="origin-bottom-right"
          >
            <Card
              variant="glass"
              role="dialog"
              aria-label="D EMPIRE LLP Project Assistant"
              className="w-[calc(100vw-2.5rem)] sm:w-[390px] max-h-[80vh] p-0 flex flex-col overflow-hidden bg-[var(--bg-glass-strong)]"
            >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-4 py-3">
            <div className="flex items-center gap-2.5">
              <div className="grid h-8 w-8 place-items-center rounded-[var(--radius-sm)] bg-[var(--accent-primary)] text-[var(--text-on-accent)]">
                <Bot className="h-4 w-4" />
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-sm font-semibold">
                  <span>Project Assistant</span>
                  <Sparkles className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
                </div>
                <p className="text-[11px] text-[var(--text-muted)]">D EMPIRE LLP · Pune</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <a
                href="https://wa.me/919226681570?text=Hello%20D%20EMPIRE%20LLP%2C%20I%20would%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noreferrer"
                title="Chat on WhatsApp"
                aria-label="Chat with D EMPIRE LLP on WhatsApp"
                className="inline-flex h-8 items-center gap-1 rounded-full bg-emerald-600 px-2.5 text-[11px] font-medium text-white hover:bg-emerald-500 transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>WhatsApp</span>
              </a>
              <Button
                variant="ghost"
                size="sm"
                aria-label="Close assistant"
                onClick={() => setOpen(false)}
                className="h-8 w-8 px-0"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3 text-sm">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-[var(--radius-md)] px-3.5 py-2.5 leading-relaxed ${
                    m.role === 'user'
                      ? 'bg-[var(--accent-primary)] text-[var(--text-on-accent)]'
                      : 'bg-[var(--bg-subtle)] text-[var(--text-primary)] border border-[var(--border-subtle)]'
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}

            {typing && (
              <div className="text-xs text-[var(--text-muted)] font-mono-label">Thinking...</div>
            )}

            {/* Progressive Qualification Card */}
            {qualStep === 'service' && (
              <div className="rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-3.5 space-y-3">
                <p className="text-xs font-medium text-[var(--text-secondary)]">Step 1/4 · Select service</p>
                <Select
                  value={qualService}
                  onChange={(e) => setQualService(e.target.value)}
                  aria-label="Select service"
                >
                  {SERVICES.map((s) => (
                    <option key={s.slug} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                </Select>
                <Button size="sm" className="w-full" onClick={() => setQualStep('requirement')}>
                  Next: Requirement
                </Button>
              </div>
            )}

            {qualStep === 'requirement' && (
              <div className="rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-3.5 space-y-3">
                <p className="text-xs font-medium text-[var(--text-secondary)]">
                  Step 2/4 · Briefly describe your requirement
                </p>
                <Input
                  value={qualReq}
                  onChange={(e) => setQualReq(e.target.value)}
                  placeholder="e.g., 5-page business website with WhatsApp leads"
                />
                <Button
                  size="sm"
                  className="w-full"
                  disabled={qualReq.trim().length < 10}
                  onClick={() => setQualStep('timeline')}
                >
                  Next: Timeline
                </Button>
              </div>
            )}

            {qualStep === 'timeline' && (
              <div className="rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-3.5 space-y-3">
                <p className="text-xs font-medium text-[var(--text-secondary)]">
                  Step 3/4 · Expected timeline
                </p>
                <Select
                  value={qualTimeline}
                  onChange={(e) => setQualTimeline(e.target.value)}
                  aria-label="Expected timeline"
                >
                  <option value="ASAP (1–2 weeks)">ASAP (1–2 weeks)</option>
                  <option value="1 month">1 month</option>
                  <option value="Flexible">Flexible</option>
                </Select>
                <Button size="sm" className="w-full" onClick={() => setQualStep('contact')}>
                  Next: Contact details
                </Button>
              </div>
            )}

            {qualStep === 'contact' && (
              <form
                onSubmit={handleQualificationSubmit}
                className="rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-3.5 space-y-2.5"
              >
                <p className="text-xs font-medium text-[var(--text-secondary)]">
                  Step 4/4 · Where should our team reach you?
                </p>
                <Input
                  required
                  value={qualName}
                  onChange={(e) => setQualName(e.target.value)}
                  placeholder="Full name"
                  aria-label="Full name"
                />
                <Input
                  type="email"
                  inputMode="email"
                  value={qualEmail}
                  onChange={(e) => setQualEmail(e.target.value)}
                  placeholder="Email address (optional)"
                  aria-label="Email address (optional)"
                />
                <Input
                  required
                  type="tel"
                  inputMode="tel"
                  value={qualPhone}
                  onChange={(e) => setQualPhone(e.target.value)}
                  placeholder="Phone / WhatsApp *"
                  aria-label="Phone or WhatsApp"
                />
                <Button type="submit" size="sm" className="w-full" disabled={qualSubmitting}>
                  {qualSubmitting ? 'Saving enquiry...' : 'Submit enquiry'}
                </Button>
              </form>
            )}
          </div>

          {/* Suggested Prompts & Human Handoff */}
          <div className="border-t border-[var(--border-subtle)] px-3 py-2 flex flex-wrap gap-1.5">
            {suggestions.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => void handlePrompt(s)}
                className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1 text-[11px] text-[var(--text-secondary)] hover:border-[var(--border-strong)] cursor-pointer"
              >
                {s}
              </button>
            ))}
            <a
              href="https://wa.me/919226681570"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] px-2.5 py-1 text-[11px] text-[var(--accent-primary)] hover:border-[var(--border-strong)]"
            >
              WhatsApp human <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleSubmitChat}
            className="border-t border-[var(--border-subtle)] p-2.5 flex items-center gap-2"
          >
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about services or pricing..."
              aria-label="Ask D EMPIRE LLP assistant"
              className="h-10 py-1.5 text-sm"
            />
            <Button
              type="submit"
              size="sm"
              aria-label="Send message"
              disabled={typing || !input.trim()}
              className="h-10 w-10 px-0 shrink-0"
            >
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Compact Pill Launcher (visible AI Assistant trigger without obscuring footer text) */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? 'Close project assistant' : 'Open AI project assistant'}
        title={open ? 'Close Assistant' : 'Ask D EMPIRE AI Assistant'}
        className="inline-flex h-12 items-center gap-2 rounded-full bg-[#7C3AED] border border-[#8B5CF6]/40 px-4 text-xs sm:text-sm font-semibold text-[#F8FAFC] shadow-[0_12px_30px_rgba(15,31,61,0.32)] hover:bg-[#8B5CF6] cursor-pointer"
      >
        {open ? (
          <>
            <X className="h-4 w-4" />
            <span>Close</span>
          </>
        ) : (
          <>
            <Bot className="h-4 w-4" />
            <span>AI Assistant</span>
          </>
        )}
      </motion.button>
    </div>
  )
}
