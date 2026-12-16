import crypto from 'node:crypto'
import fs from 'node:fs/promises'
import path from 'node:path'

export type LeadStatus = 'new' | 'contacted' | 'qualified' | 'closed'

export interface LeadRecord {
  id: string
  clientRequestId?: string
  fullName: string
  email: string
  phone: string
  service: string
  budget?: string
  description: string
  source: 'contact_form' | 'ai_assistant'
  utmSource?: string
  utmCampaign?: string
  status: LeadStatus
  followUpNote: string
  createdAt: string
  updatedAt: string
}

export interface CreateLeadInput {
  clientRequestId?: string
  fullName: string
  email?: string
  phone: string
  service: string
  budget?: string
  description: string
  source?: 'contact_form' | 'ai_assistant'
  utmSource?: string
  utmCampaign?: string
}

const DATA_DIR = path.resolve(process.cwd(), 'data')
const DATA_FILE = path.join(DATA_DIR, 'leads.json')

async function readLeads(): Promise<LeadRecord[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, 'utf8')
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as LeadRecord[]) : []
  } catch (err: unknown) {
    if ((err as NodeJS.ErrnoException).code === 'ENOENT') {
      return []
    }
    throw err
  }
}

async function writeLeads(leads: LeadRecord[]): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true })
  await fs.writeFile(DATA_FILE, JSON.stringify(leads, null, 2), 'utf8')
}

export async function listLeads(filters?: {
  status?: string
  service?: string
  q?: string
}): Promise<LeadRecord[]> {
  const leads = await readLeads()
  const q = filters?.q?.trim().toLowerCase()

  return leads
    .filter((lead) => {
      if (filters?.status && filters.status !== 'all' && lead.status !== filters.status) {
        return false
      }
      if (filters?.service && filters.service !== 'all' && lead.service !== filters.service) {
        return false
      }
      if (q) {
        const hay = `${lead.fullName} ${lead.email || ''} ${lead.phone} ${lead.service} ${lead.description}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
}

export async function createLead(
  input: CreateLeadInput,
): Promise<{ duplicate: boolean; idempotentReplay?: boolean; lead: LeadRecord }> {
  const leads = await readLeads()

  if (input.clientRequestId) {
    const replay = leads.find((item) => item.clientRequestId === input.clientRequestId)
    if (replay) {
      return { duplicate: false, idempotentReplay: true, lead: replay }
    }
  }

  const normalizedEmail = (input.email || '').trim().toLowerCase()
  const normalizedPhone = input.phone.replace(/\D/g, '')
  const cutoff = Date.now() - 24 * 60 * 60 * 1000

  const existing = leads.find((item) => {
    const emailMatch = Boolean(normalizedEmail && item.email && item.email.toLowerCase() === normalizedEmail)
    const phoneMatch = Boolean(normalizedPhone.length >= 10 && item.phone.replace(/\D/g, '') === normalizedPhone)
    const sameContact = emailMatch || phoneMatch
    const sameService = item.service === input.service
    const recent = new Date(item.createdAt).getTime() >= cutoff
    return sameContact && sameService && recent
  })

  if (existing) {
    return { duplicate: true, lead: existing }
  }

  const now = new Date().toISOString()
  const lead: LeadRecord = {
    id: crypto.randomUUID(),
    clientRequestId: input.clientRequestId,
    fullName: input.fullName.trim(),
    email: normalizedEmail,
    phone: input.phone.trim(),
    service: input.service.trim(),
    budget: input.budget?.trim() || undefined,
    description: input.description.trim(),
    source: input.source ?? 'contact_form',
    utmSource: input.utmSource,
    utmCampaign: input.utmCampaign,
    status: 'new',
    followUpNote: '',
    createdAt: now,
    updatedAt: now,
  }

  leads.push(lead)
  await writeLeads(leads)
  return { duplicate: false, lead }
}

export async function updateLead(
  id: string,
  patch: { status?: LeadStatus; followUpNote?: string },
): Promise<LeadRecord | null> {
  const leads = await readLeads()
  const idx = leads.findIndex((item) => item.id === id)
  if (idx === -1) return null

  const current = leads[idx]
  const updated: LeadRecord = {
    ...current,
    status: patch.status ?? current.status,
    followUpNote: patch.followUpNote ?? current.followUpNote,
    updatedAt: new Date().toISOString(),
  }
  leads[idx] = updated
  await writeLeads(leads)
  return updated
}
