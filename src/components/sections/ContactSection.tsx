import { useEffect, useState, type FormEvent } from 'react'
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { MOTION_EASE } from '@/components/motion/easings'
import { SplitTextMask } from '@/components/motion/SplitTextMask'
import { Badge, Button, Card, Input, Select, Textarea } from '@/components/ui'
import { SERVICES } from '@/data/services'
import { trackEvent } from '@/lib/analytics'
import { submitLead, type CreateLeadPayload } from '@/services/leadsApi'

interface FormErrors {
  fullName?: string
  email?: string
  phone?: string
  service?: string
  description?: string
}

function consumePendingPrefill(): { service: string; description: string } {
  try {
    const raw = sessionStorage.getItem('de-pending-prefill')
    if (raw) {
      sessionStorage.removeItem('de-pending-prefill')
      const parsed = JSON.parse(raw) as { service?: string; description?: string }
      return {
        service: parsed.service || '',
        description: parsed.description || '',
      }
    }
  } catch {
    // Ignore storage access errors
  }
  return { service: '', description: '' }
}

function backupFailedLead(payload: CreateLeadPayload) {
  try {
    const existing = JSON.parse(localStorage.getItem('de_pending_leads') || '[]') as unknown[]
    existing.push({ ...payload, savedAt: new Date().toISOString() })
    localStorage.setItem('de_pending_leads', JSON.stringify(existing.slice(-10)))
  } catch {
    // Ignore localStorage quota/privacy mode errors
  }
}

export function ContactSection() {
  const prefersReduced = useReducedMotion()
  const [initialPrefill] = useState(consumePendingPrefill)
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [service, setService] = useState(initialPrefill.service)
  const [budget, setBudget] = useState('')
  const [description, setDescription] = useState(initialPrefill.description)
  const [companyWebsite, setCompanyWebsite] = useState('') // Honeypot
  const [requestId, setRequestId] = useState(() =>
    typeof crypto !== 'undefined' && crypto.randomUUID
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random()}`,
  )

  const [errors, setErrors] = useState<FormErrors>({})
  const [submitting, setSubmitting] = useState(false)
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error'
    message: string
    leadId?: string
    submittedService?: string
    fallbackWaText?: string
  } | null>(null)

  useEffect(() => {
    const onPrefill = (e: Event) => {
      const detail = (e as CustomEvent<{ service?: string; description?: string }>).detail
      if (detail?.service) setService(detail.service)
      if (detail?.description) setDescription(detail.description)
    }
    window.addEventListener('de-prefill-contact', onPrefill)
    return () => window.removeEventListener('de-prefill-contact', onPrefill)
  }, [])

  const validate = (): boolean => {
    const next: FormErrors = {}
    if (fullName.trim().length < 2) next.fullName = 'Please enter your full name.'
    if (email.trim() && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address or leave blank.'
    }
    if (phone.replace(/\D/g, '').length < 10) {
      next.phone = 'Please enter a 10-digit Phone or WhatsApp number.'
    }
    if (!service) next.service = 'Please choose the service you are interested in.'
    if (description.trim().length < 10) {
      next.description = 'Please write at least 10 characters about your project.'
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (submitting) return
    setSubmitStatus(null)

    if (!validate()) return

    setSubmitting(true)
    const params = new URLSearchParams(window.location.search)
    const payload: CreateLeadPayload = {
      clientRequestId: requestId,
      fullName,
      email: email.trim(),
      phone,
      service,
      budget: budget || undefined,
      description,
      source: 'contact_form',
      utmSource: params.get('utm_source') || undefined,
      utmCampaign: params.get('utm_campaign') || undefined,
      companyWebsite,
    }

    try {
      const result = await submitLead(payload)
      setSubmitStatus({
        type: 'success',
        message: result.message,
        leadId: result.leadId,
        submittedService: service,
      })
      trackEvent('contact_form_submit', { service })
      trackEvent('form_submit', { source: 'contact_form', service })
      setFullName('')
      setEmail('')
      setPhone('')
      setService('')
      setBudget('')
      setDescription('')
      setErrors({})
      setRequestId(
        typeof crypto !== 'undefined' && crypto.randomUUID
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.random()}`,
      )
    } catch (err) {
      backupFailedLead(payload)
      const waSummary = `Namaste D EMPIRE LLP, my name is ${fullName.trim()} (${phone.trim()}). Requirement for ${service}: ${description.trim()}`
      setSubmitStatus({
        type: 'error',
        message:
          err instanceof Error
            ? `${err.message} Your details are saved locally—you can send directly on WhatsApp below.`
            : 'Unable to reach our server. Your enquiry details are saved locally for instant WhatsApp handoff.',
        fallbackWaText: waSummary,
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section
      id="contact"
      className="relative z-10 overflow-x-clip bg-[#1C1933]/82 backdrop-blur-[1px] py-12 lg:py-16 text-[#F8FAFC]"
    >
      <div id="contact-form" className="site-container relative z-10 space-y-8">
        <div className="max-w-xl space-y-2">
          <p className="font-mono text-xs font-semibold tracking-[0.2em] uppercase text-[#A78BFA]">
            CONTACT US
          </p>
          <h2 className="text-[var(--text-4xl)] font-semibold leading-tight text-[#F8FAFC]">
            <SplitTextMask lines={['Talk with our', 'Pune engineering team.']} />
          </h2>
          <p className="text-sm text-[#94A3B8]">
            Websites, Android apps, NFC smart cards, or custom billing software.
          </p>
        </div>

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.14 }}
          transition={{ duration: 0.4, ease: MOTION_EASE }}
          className="arch-frame rounded-2xl p-6 sm:p-8 lg:p-9"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Info Column */}
            <div className="lg:col-span-5 space-y-6">
              <Badge variant="mono">DIRECT ENQUIRY</Badge>
              <h3 className="text-2xl sm:text-3xl font-semibold text-[#F8FAFC]">
                Ready to start your project?
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-[#CBD5E1]">
                Share your requirement in 30 seconds or message us directly on WhatsApp for scope,
                timeline, and quote details.
              </p>

              <div className="space-y-3.5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 mt-1 shrink-0 text-[#A78BFA]" />
                  <span className="text-[#CBD5E1]">
                    Office-1, B6, Kalepadal, Hadapsar, Pune - 411028, Maharashtra
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-[#A78BFA]" />
                  <a
                    href="tel:+919226681570"
                    className="font-medium text-[#F8FAFC] underline decoration-[#7A5716]/45 underline-offset-4 hover:text-[#A78BFA]"
                  >
                    +91 92266 81570
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-[#A78BFA]" />
                  <a
                    href="mailto:info@dempirellp.in"
                    className="font-medium text-[#F8FAFC] underline decoration-[#7A5716]/45 underline-offset-4 hover:text-[#A78BFA]"
                  >
                    info@dempirellp.in
                  </a>
                </div>
                <p className="text-xs text-[#94A3B8]">WhatsApp &amp; Office Hours: 9:00 AM – 9:00 PM IST</p>
              </div>

              {/* Single Primary WhatsApp CTA (supports English / मराठी / हिंदी) */}
              <div className="space-y-3 pt-1">
                <a
                  href="https://wa.me/919226681570?text=Namaste%20D%20EMPIRE%20LLP%2C%20I%20would%20like%20to%20discuss%20a%20project."
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { location: 'contact_primary' })}
                  className="inline-flex h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-[10px] bg-emerald-700 px-5 text-sm font-semibold text-white hover:bg-emerald-600 transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp Us (English / मराठी / हिंदी)</span>
                </a>

                {/* Uniform Responsive Secondary Social Links */}
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      void navigator.clipboard?.writeText('info@dempirellp.in')
                      setCopiedEmail(true)
                      setTimeout(() => setCopiedEmail(false), 2000)
                    }}
                    className="inline-flex h-9 flex-1 min-w-[105px] items-center justify-center gap-1.5 rounded-lg border border-white/12 bg-[#17142B] px-3 text-xs font-medium text-[#F8FAFC] hover:border-[#8B5CF6] cursor-pointer transition-colors"
                  >
                    {copiedEmail ? (
                      <Check className="h-3.5 w-3.5 text-emerald-700" />
                    ) : (
                      <Copy className="h-3.5 w-3.5 text-[#A78BFA]" />
                    )}
                    <span>{copiedEmail ? 'Copied' : 'Copy Email'}</span>
                  </button>
                  <a
                    href="https://www.linkedin.com/company/d-empire-llp/about/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-9 flex-1 min-w-[92px] items-center justify-center gap-1 rounded-lg border border-white/12 bg-[#17142B] px-3 text-xs font-medium text-[#F8FAFC] hover:border-[#8B5CF6] transition-colors"
                  >
                    LinkedIn
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#A78BFA]" />
                  </a>
                  <a
                    href="https://www.instagram.com/p/Cu_0vQGLxxT/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-9 flex-1 min-w-[96px] items-center justify-center gap-1 rounded-lg border border-white/12 bg-[#17142B] px-3 text-xs font-medium text-[#F8FAFC] hover:border-[#8B5CF6] transition-colors"
                  >
                    Instagram
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#A78BFA]" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Clean Mobile-Friendly Form */}
            <div className="lg:col-span-7">
              <Card variant="glass" className="p-5 sm:p-7">
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  {/* Honeypot field hidden from real users */}
                  <input
                    type="text"
                    name="companyWebsite"
                    value={companyWebsite}
                    onChange={(e) => setCompanyWebsite(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="hidden"
                  />

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="block space-y-1.5 text-sm font-medium">
                      <span>Full name *</span>
                      <Input
                        name="fullName"
                        autoComplete="name"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value)
                          if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }))
                        }}
                        placeholder="Your full name"
                        aria-invalid={Boolean(errors.fullName)}
                      />
                      {errors.fullName && (
                        <span className="block text-xs text-[var(--status-danger)]">{errors.fullName}</span>
                      )}
                    </label>

                    <label className="block space-y-1.5 text-sm font-medium">
                      <span>Phone / WhatsApp *</span>
                      <Input
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value)
                          if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }))
                        }}
                        placeholder="+91 98XXXXXXXX"
                        aria-invalid={Boolean(errors.phone)}
                      />
                      {errors.phone && (
                        <span className="block text-xs text-[var(--status-danger)]">{errors.phone}</span>
                      )}
                    </label>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="block space-y-1.5 text-sm font-medium">
                      <span>Email address (optional)</span>
                      <Input
                        name="email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value)
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }))
                        }}
                        placeholder="you@company.com"
                        aria-invalid={Boolean(errors.email)}
                      />
                      {errors.email && (
                        <span className="block text-xs text-[var(--status-danger)]">{errors.email}</span>
                      )}
                    </label>

                    <label className="block space-y-1.5 text-sm font-medium">
                      <span>Interested service *</span>
                      <Select
                        name="service"
                        value={service}
                        onChange={(e) => {
                          setService(e.target.value)
                          if (errors.service) setErrors((prev) => ({ ...prev, service: undefined }))
                        }}
                        aria-invalid={Boolean(errors.service)}
                      >
                        <option value="">Choose a service</option>
                        {SERVICES.map((item) => (
                          <option key={item.slug} value={item.title}>
                            {item.title}
                          </option>
                        ))}
                      </Select>
                      {errors.service && (
                        <span className="block text-xs text-[var(--status-danger)]">{errors.service}</span>
                      )}
                    </label>
                  </div>

                  <label className="block space-y-1.5 text-sm font-medium">
                    <span>Project budget (optional)</span>
                    <Select name="budget" value={budget} onChange={(e) => setBudget(e.target.value)}>
                      <option value="">Prefer to discuss</option>
                      <option value="Under ₹15,000">Under ₹15,000</option>
                      <option value="₹15,000 – ₹35,000">₹15,000 – ₹35,000</option>
                      <option value="₹35,000 – ₹75,000">₹35,000 – ₹75,000</option>
                      <option value="₹75,000+">₹75,000+</option>
                    </Select>
                  </label>

                  <label className="block space-y-1.5 text-sm font-medium">
                    <span>Project description *</span>
                    <Textarea
                      name="description"
                      value={description}
                      onChange={(e) => {
                        setDescription(e.target.value)
                        if (errors.description) setErrors((prev) => ({ ...prev, description: undefined }))
                      }}
                      placeholder="Briefly describe what you need and your target timeline..."
                      aria-invalid={Boolean(errors.description)}
                    />
                    {errors.description && (
                      <span className="block text-xs text-[var(--status-danger)]">{errors.description}</span>
                    )}
                  </label>

                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-1">
                    <Button type="submit" variant="primary" size="lg" disabled={submitting}>
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Sending enquiry...
                        </>
                      ) : (
                        <>
                          Send enquiry
                          <ArrowUpRight className="h-4 w-4" />
                        </>
                      )}
                    </Button>
                    <span className="text-xs text-[#94A3B8]">
                      We reply on WhatsApp between 9:00 AM – 9:00 PM IST.
                    </span>
                  </div>

                  <p className="text-[11px] text-[#94A3B8]">
                    Privacy note: Your contact details are used solely to respond to your project
                    enquiry via WhatsApp, phone, or email—never shared with third parties.
                  </p>

                  <AnimatePresence mode="wait">
                    {submitStatus && (
                      <motion.div
                        key={`${submitStatus.type}-${submitStatus.leadId ?? submitStatus.message}`}
                        role="status"
                        initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                        transition={{ duration: 0.25, ease: MOTION_EASE }}
                        className={`flex flex-col gap-2.5 rounded-[var(--radius-md)] border p-4 text-sm ${
                          submitStatus.type === 'success'
                            ? 'border-emerald-700/35 bg-emerald-50 text-[#F8FAFC]'
                            : 'border-rose-700/35 bg-rose-50 text-rose-900'
                        }`}
                      >
                        <div className="flex items-start gap-2.5">
                          {submitStatus.type === 'success' && (
                            <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0 text-emerald-700" />
                          )}
                          <div>
                            <span>{submitStatus.message}</span>
                            {submitStatus.leadId && (
                              <p className="mt-1 font-mono text-xs text-[#94A3B8]">
                                Reference ID: {submitStatus.leadId.slice(0, 8).toUpperCase()}
                              </p>
                            )}
                          </div>
                        </div>
                        {submitStatus.type === 'success' && (
                          <a
                            href={`https://wa.me/919226681570?text=${encodeURIComponent(
                              `Hello D EMPIRE LLP, I just submitted an enquiry for ${
                                submitStatus.submittedService || 'a project'
                              }${submitStatus.leadId ? ` (Ref: ${submitStatus.leadId.slice(0, 8).toUpperCase()})` : ''}.`,
                            )}`}
                            target="_blank"
                            rel="noreferrer"
                            onClick={() => trackEvent('whatsapp_click', { location: 'contact_success' })}
                            className="inline-flex w-fit items-center gap-1.5 rounded-full bg-emerald-700 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-emerald-600 transition-colors"
                          >
                            Fast-track on WhatsApp
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                        {submitStatus.type === 'error' && submitStatus.fallbackWaText && (
                          <a
                            href={`https://wa.me/919226681570?text=${encodeURIComponent(submitStatus.fallbackWaText)}`}
                            target="_blank"
                            rel="noreferrer"
                            onClick={() => trackEvent('whatsapp_click', { location: 'contact_fallback' })}
                            className="inline-flex w-fit items-center gap-1.5 rounded-full bg-emerald-700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-600 transition-colors"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            Send Enquiry Directly on WhatsApp Now
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </form>
              </Card>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
