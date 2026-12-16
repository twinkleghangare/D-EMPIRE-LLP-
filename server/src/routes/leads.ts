import { Router, type NextFunction, type Request, type Response } from 'express'
import rateLimit from 'express-rate-limit'
import { z } from 'zod'
import { createLead, listLeads, updateLead, type LeadStatus } from '../store/leadStore.js'
import { sendLeadNotification } from '../utils/mailer.js'

export const leadsRouter = Router()

const createLeadSchema = z.object({
  clientRequestId: z.string().trim().min(8).max(80).optional(),
  fullName: z.string().trim().min(2, 'Full name is required').max(120),
  email: z
    .string()
    .trim()
    .max(160)
    .refine((v) => v === '' || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v), 'Please enter a valid email address')
    .optional(),
  phone: z
    .string()
    .trim()
    .refine((v) => v.replace(/\D/g, '').length >= 10, 'Phone / WhatsApp number must have at least 10 digits'),
  service: z.string().trim().min(2, 'Please select a service').max(120),
  budget: z.string().trim().max(80).optional(),
  description: z.string().trim().min(10, 'Please share a short requirement (min 10 chars)').max(2000),
  source: z.enum(['contact_form', 'ai_assistant']).optional(),
  utmSource: z.string().trim().max(80).optional(),
  utmCampaign: z.string().trim().max(80).optional(),
  companyWebsite: z.string().optional(), // Honeypot field
})

const updateLeadSchema = z.object({
  status: z.enum(['new', 'contacted', 'qualified', 'closed']).optional(),
  followUpNote: z.string().trim().max(1000).optional(),
})

const submitLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many enquiries submitted. Please try again in a few minutes.' },
})

function requireAdmin(req: Request, res: Response, next: NextFunction) {
  const configuredKey = process.env.ADMIN_API_KEY
  if (!configuredKey) {
    res.status(503).json({ error: 'Admin access is not configured on the server.' })
    return
  }
  const provided = req.header('x-admin-key')
  if (!provided || provided !== configuredKey) {
    res.status(401).json({ error: 'Unauthorized admin request.' })
    return
  }
  next()
}

leadsRouter.post('/', submitLimiter, async (req: Request, res: Response) => {
  const parsed = createLeadSchema.safeParse(req.body)
  if (!parsed.success) {
    res.status(400).json({
      error: parsed.error.issues[0]?.message || 'Invalid enquiry data.',
      issues: parsed.error.issues,
    })
    return
  }

  // Silent honeypot drop for automated bots
  if (parsed.data.companyWebsite && parsed.data.companyWebsite.trim().length > 0) {
    res.status(201).json({ ok: true, message: 'Enquiry received.' })
    return
  }

  const { duplicate, idempotentReplay, lead } = await createLead(parsed.data)
  if (idempotentReplay) {
    res.status(200).json({
      ok: true,
      leadId: lead.id,
      message: 'Your enquiry is already saved. Our Pune team will reply on WhatsApp during office hours.',
    })
    return
  }
  if (duplicate) {
    res.status(409).json({
      error: 'An enquiry for this service with your contact details was already received recently.',
      leadId: lead.id,
    })
    return
  }

  // Non-blocking email notification
  sendLeadNotification(lead).catch((err) => {
    console.error('Email notification failed:', err)
  })

  res.status(201).json({
    ok: true,
    leadId: lead.id,
    message: 'Enquiry saved. Our Pune team will reply on WhatsApp or call during office hours.',
  })
})

leadsRouter.get('/', requireAdmin, async (req: Request, res: Response) => {
  const leads = await listLeads({
    status: typeof req.query.status === 'string' ? req.query.status : undefined,
    service: typeof req.query.service === 'string' ? req.query.service : undefined,
    q: typeof req.query.q === 'string' ? req.query.q : undefined,
  })
  res.json({ leads })
})

leadsRouter.patch('/:id', requireAdmin, async (req: Request, res: Response) => {
  const parsed = updateLeadSchema.safeParse(req.body)
  if (!parsed.success) {
    res.status(400).json({ error: 'Invalid update payload.' })
    return
  }
  const leadId = String(req.params.id)
  const updated = await updateLead(leadId, {
    status: parsed.data.status as LeadStatus | undefined,
    followUpNote: parsed.data.followUpNote,
  })
  if (!updated) {
    res.status(404).json({ error: 'Lead not found.' })
    return
  }
  res.json({ lead: updated })
})

leadsRouter.get('/export.csv', requireAdmin, async (_req: Request, res: Response) => {
  const leads = await listLeads()
  const headers = [
    'ID',
    'Full Name',
    'Email',
    'Phone',
    'Service',
    'Budget',
    'Status',
    'Source',
    'Created At',
    'Description',
    'Follow-up Note',
  ]
  const escapeCsv = (val: string | undefined) =>
    `"${String(val ?? '').replace(/"/g, '""')}"`

  const rows = leads.map((l) =>
    [
      l.id,
      l.fullName,
      l.email,
      l.phone,
      l.service,
      l.budget,
      l.status,
      l.source,
      l.createdAt,
      l.description,
      l.followUpNote,
    ]
      .map(escapeCsv)
      .join(','),
  )

  res.setHeader('Content-Type', 'text/csv; charset=utf-8')
  res.setHeader('Content-Disposition', 'attachment; filename="dempire-leads.csv"')
  res.send([headers.join(','), ...rows].join('\n'))
})
