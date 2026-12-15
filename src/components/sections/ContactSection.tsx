import { lazy, Suspense, useEffect, useState, type FormEvent } from 'react'
import { ArrowUpRight, Check, CheckCircle2, Copy, Mail, MapPin, Phone } from 'lucide-react'
import { Badge, Button, Card, Input, Select, Textarea } from '@/components/ui'
import { SERVICES } from '@/data/services'
import { use3DCapability } from '@/hooks/use3DCapability'
import { trackEvent } from '@/lib/analytics'
import { submitLead } from '@/services/leadsApi'

const ContactHaloCanvas = lazy(() => import('@/components/three/ContactHaloCanvas'))

interface FormErrors {
  fullName?: string
  email?: string
  phone?: string
  service?: string
  description?: string
}

export function ContactSection() {
  const { canRender3D } = use3DCapability()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [service, setService] = useState('')
  const [budget, setBudget] = useState('')
  const [description, setDescription] = useState('')
  const [companyWebsite, setCompanyWebsite] = useState('') // Honeypot

  const [errors, setErrors] = useState<FormErrors>({})
  const [submitting, setSubmitting] = useState(false)
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error'
    message: string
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
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.'
    }
    if (phone.replace(/\D/g, '').length < 10) {
      next.phone = 'Please enter a valid 10-digit phone or WhatsApp number.'
    }
    if (!service) next.service = 'Please select the service you are interested in.'
    if (description.trim().length < 10) {
      next.description = 'Please share at least a brief 10-character project description.'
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
    try {
      const params = new URLSearchParams(window.location.search)
      const result = await submitLead({
        fullName,
        email,
        phone,
        service,
        budget: budget || undefined,
        description,
        source: 'contact_form',
        utmSource: params.get('utm_source') || undefined,
        utmCampaign: params.get('utm_campaign') || undefined,
        companyWebsite,
      })
      setSubmitStatus({ type: 'success', message: result.message })
      trackEvent('contact_form_submit', { service })
      setFullName('')
      setEmail('')
      setPhone('')
      setService('')
      setBudget('')
      setDescription('')
      setErrors({})
    } catch (err) {
      setSubmitStatus({
        type: 'error',
        message: err instanceof Error ? err.message : 'Unable to send enquiry right now.',
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-[var(--border-subtle)] py-24 lg:py-32"
    >
      {canRender3D && (
        <Suspense fallback={null}>
          <ContactHaloCanvas />
        </Suspense>
      )}

      <div className="relative z-10 mx-auto max-w-[var(--container-max)] px-6 space-y-14">
        {/* Contact Finale Header */}
        <div className="text-center max-w-2xl mx-auto space-y-5">
          <p className="font-mono text-xs tracking-[0.22em] uppercase text-[var(--text-muted)]">
            START A CONVERSATION
          </p>
          <h2 className="text-[var(--text-4xl)] font-bold">
            Discuss your project with{' '}
            <span className="block text-[var(--accent-secondary)]">
              our Pune team.
            </span>
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            Share your requirement for a website, Android app, NFC cards, or custom billing
            software and receive a clear scope and timeline.
          </p>
          <div className="pt-1 flex justify-center">
            <a
              href="mailto:info@dempirellp.in"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-glass)] px-6 py-3 text-sm font-medium text-[var(--text-primary)] shadow-[var(--shadow-glass)] hover:border-[var(--accent-secondary)] transition-colors"
            >
              info@dempirellp.in
              <ArrowUpRight className="h-4 w-4 text-[var(--accent-secondary)]" />
            </a>
          </div>
        </div>

        {/* Keyboard-Safe Enquiry Portal */}
        <div className="rounded-[28px] border border-[var(--border-strong)] bg-[var(--bg-glass)]/75 p-6 sm:p-10 lg:p-12 backdrop-blur-md">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Info Column */}
            <div className="lg:col-span-5 space-y-6">
              <Badge variant="mono">09 // DIRECT ENQUIRY</Badge>
              <h3 className="text-2xl sm:text-3xl font-semibold">
                Ready to build something great?
              </h3>
            <p className="text-base leading-relaxed text-[var(--text-secondary)]">
              Share your requirement and our Pune team will respond with scope, timeline, and next
              steps. Prefer instant chat? Connect directly on WhatsApp.
            </p>

            <div className="space-y-4 pt-2 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 mt-1 shrink-0 text-[var(--accent-primary)]" />
                <span className="text-[var(--text-secondary)]">
                  Office-1, B6, Kalepadal, Hadapsar, Pune - 411028, Maharashtra
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                <a href="tel:+919226681570" className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]">
                  +91 92266 81570
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                <a href="mailto:info@dempirellp.in" className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]">
                  info@dempirellp.in
                </a>
              </div>
              <p className="text-xs text-[var(--text-muted)]">
                Office Hours: 10:00 AM – 7:00 PM IST
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => {
                  void navigator.clipboard?.writeText('info@dempirellp.in')
                  setCopiedEmail(true)
                  setTimeout(() => setCopiedEmail(false), 2000)
                }}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-secondary)] cursor-pointer transition-colors"
              >
                {copiedEmail ? <Check className="h-3.5 w-3.5 text-[var(--status-success)]" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copiedEmail ? 'Copied info@dempirellp.in' : 'Copy email'}</span>
              </button>
              <a href="https://wa.me/919226681570" target="_blank" rel="noreferrer">
                <Button variant="outline" size="sm" className="rounded-full">
                  WhatsApp
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Button>
              </a>
              <a href="https://www.linkedin.com/company/d-empire-llp/about/" target="_blank" rel="noreferrer">
                <Button variant="ghost" size="sm" className="rounded-full">
                  LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Button>
              </a>
              <a href="https://www.instagram.com/p/Cu_0vQGLxxT/" target="_blank" rel="noreferrer">
                <Button variant="ghost" size="sm" className="rounded-full">
                  Instagram
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Button>
              </a>
            </div>
          </div>

          {/* Right Keyboard-Safe Glass Form */}
          <div className="lg:col-span-7">
            <Card variant="glass" className="p-6 sm:p-8">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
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
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.fullName)}
                    />
                    {errors.fullName && (
                      <span className="block text-xs text-[var(--status-danger)]">{errors.fullName}</span>
                    )}
                  </label>

                  <label className="block space-y-1.5 text-sm font-medium">
                    <span>Email address *</span>
                    <Input
                      name="email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      aria-invalid={Boolean(errors.email)}
                    />
                    {errors.email && (
                      <span className="block text-xs text-[var(--status-danger)]">{errors.email}</span>
                    )}
                  </label>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="block space-y-1.5 text-sm font-medium">
                    <span>Phone / WhatsApp *</span>
                    <Input
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXXXXXXX"
                      aria-invalid={Boolean(errors.phone)}
                    />
                    {errors.phone && (
                      <span className="block text-xs text-[var(--status-danger)]">{errors.phone}</span>
                    )}
                  </label>

                  <label className="block space-y-1.5 text-sm font-medium">
                    <span>Interested service *</span>
                    <Select
                      name="service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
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
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Briefly describe your goals, timeline, or features needed..."
                    aria-invalid={Boolean(errors.description)}
                  />
                  {errors.description && (
                    <span className="block text-xs text-[var(--status-danger)]">{errors.description}</span>
                  )}
                </label>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-1">
                  <Button type="submit" variant="primary" size="lg" disabled={submitting}>
                    {submitting ? 'Sending enquiry...' : 'Send enquiry'}
                    <ArrowUpRight className="h-4 w-4" />
                  </Button>
                  <span className="text-xs text-[var(--text-muted)]">
                    Mobile keyboard-safe · Zero tracking blockers
                  </span>
                </div>

                {submitStatus && (
                  <div
                    role="status"
                    className={`flex items-start gap-2.5 rounded-[var(--radius-md)] border p-3.5 text-sm ${
                      submitStatus.type === 'success'
                        ? 'border-[var(--status-success)]/40 bg-[var(--status-success)]/10 text-[var(--text-primary)]'
                        : 'border-[var(--status-danger)]/40 bg-[var(--status-danger)]/10 text-[var(--status-danger)]'
                    }`}
                  >
                    {submitStatus.type === 'success' && (
                      <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0 text-[var(--status-success)]" />
                    )}
                    <span>{submitStatus.message}</span>
                  </div>
                )}
              </form>
            </Card>
          </div>
        </div>
        </div>
      </div>
    </section>
  )
}
