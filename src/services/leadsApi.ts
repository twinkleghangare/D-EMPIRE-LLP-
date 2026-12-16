export type LeadStatus = 'new' | 'contacted' | 'qualified' | 'closed'

export interface LeadRecord {
  id: string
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

export interface CreateLeadPayload {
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
  companyWebsite?: string
}

const API_BASE = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000').replace(/\/$/, '')

export async function submitLead(payload: CreateLeadPayload): Promise<{
  ok: boolean
  leadId?: string
  message: string
}> {
  let res: Response
  try {
    res = await fetch(`${API_BASE}/api/leads`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
  } catch {
    throw new Error('Unable to reach the server right now. Please try again or email info@dempirellp.in.')
  }

  let data: { ok?: boolean; leadId?: string; message?: string; error?: string } | null = null
  try {
    data = (await res.json()) as { ok?: boolean; leadId?: string; message?: string; error?: string }
  } catch {
    // Non-JSON response
  }

  if (!res.ok || !data) {
    throw new Error(data?.error || 'Could not submit enquiry. Please try again.')
  }
  return {
    ok: Boolean(data.ok),
    leadId: data.leadId,
    message: data.message || 'Enquiry submitted successfully.',
  }
}

export async function fetchAdminLeads(
  adminKey: string,
  filters?: { status?: string; service?: string; q?: string },
): Promise<LeadRecord[]> {
  const params = new URLSearchParams()
  if (filters?.status && filters.status !== 'all') params.set('status', filters.status)
  if (filters?.service && filters.service !== 'all') params.set('service', filters.service)
  if (filters?.q?.trim()) params.set('q', filters.q.trim())

  const res = await fetch(`${API_BASE}/api/leads?${params.toString()}`, {
    headers: { 'x-admin-key': adminKey },
  })
  const data = (await res.json()) as { leads?: LeadRecord[]; error?: string }
  if (!res.ok) {
    throw new Error(data.error || 'Failed to load leads.')
  }
  return data.leads ?? []
}

export async function updateAdminLead(
  adminKey: string,
  id: string,
  patch: { status?: LeadStatus; followUpNote?: string },
): Promise<LeadRecord> {
  const res = await fetch(`${API_BASE}/api/leads/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      'x-admin-key': adminKey,
    },
    body: JSON.stringify(patch),
  })
  const data = (await res.json()) as { lead?: LeadRecord; error?: string }
  if (!res.ok || !data.lead) {
    throw new Error(data.error || 'Failed to update lead.')
  }
  return data.lead
}

export async function downloadLeadsCsv(adminKey: string): Promise<void> {
  const res = await fetch(`${API_BASE}/api/leads/export.csv`, {
    headers: { 'x-admin-key': adminKey },
  })
  if (!res.ok) {
    throw new Error('Failed to export CSV.')
  }
  const blob = await res.blob()
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'dempire-leads.csv'
  a.click()
  URL.revokeObjectURL(url)
}
