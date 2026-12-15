import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ArrowUpRight, Bot, MessageCircle, Send, Sparkles, X } from 'lucide-react'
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
    window.addEventListener('de-open-assistant', onOpen)
    return () => window.removeEventListener('de-open-assistant', onOpen)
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
    try {
      const result = await submitLead({
        fullName: qualName,
        email: qualEmail,
        phone: qualPhone,
        service: qualService,
        description: `[Timeline: ${qualTimeline}] ${qualReq}`,
        source: 'ai_assistant',
      })
      appendMessage('assistant', result.message)
      trackEvent('chatbot_lead_submit', { service: qualService })
      setQualStep('done')
      setQualReq('')
      setQualName('')
      setQualEmail('')
      setQualPhone('')
    } catch (err) {
      appendMessage(
        'assistant',
        err instanceof Error ? err.message : 'Please check your contact details and try again.',
      )
    } finally {
      setQualSubmitting(false)
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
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
                  required
                  type="email"
                  inputMode="email"
                  value={qualEmail}
                  onChange={(e) => setQualEmail(e.target.value)}
                  placeholder="Email address"
                  aria-label="Email address"
                />
                <Input
                  required
                  type="tel"
                  inputMode="tel"
                  value={qualPhone}
                  onChange={(e) => setQualPhone(e.target.value)}
                  placeholder="Phone / WhatsApp"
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
      )}

      {/* Floating Launcher Dock: WhatsApp Owner + AI Assistant */}
      <div className="flex items-center gap-2.5">
        <a
          href="https://wa.me/919226681570?text=Hello%20D%20EMPIRE%20LLP%2C%20I%20would%20like%20to%20discuss%20a%20project."
          target="_blank"
          rel="noreferrer"
          aria-label="Chat with D EMPIRE LLP Owner on WhatsApp"
          className="inline-flex h-12 items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-600/90 px-4 text-sm font-medium text-white shadow-[0_8px_28px_rgba(16,185,129,0.35)] hover:bg-emerald-500 transition-colors"
        >
          <MessageCircle className="h-4 w-4" />
          <span className="hidden sm:inline">WhatsApp Owner</span>
        </a>

        <Button
          variant="primary"
          size="lg"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label={open ? 'Close project assistant' : 'Open project assistant'}
          className="rounded-full shadow-[var(--shadow-glass)]"
        >
          <Bot className="h-5 w-5" />
          <span className="hidden sm:inline">{open ? 'Close Assistant' : 'Project Assistant'}</span>
        </Button>
      </div>
    </div>
  )
}
