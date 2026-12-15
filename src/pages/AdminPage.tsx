import { useCallback, useEffect, useState, type FormEvent } from 'react'
import { Download, Lock, RefreshCw, Search } from 'lucide-react'
import { Badge, Button, Card, Input, Select } from '@/components/ui'
import { SERVICES } from '@/data/services'
import {
  downloadLeadsCsv,
  fetchAdminLeads,
  updateAdminLead,
  type LeadRecord,
  type LeadStatus,
} from '@/services/leadsApi'

const SESSION_KEY = 'de-admin-key'

export function AdminPage() {
  const [adminKey, setAdminKey] = useState(() => sessionStorage.getItem(SESSION_KEY) || '')
  const [keyInput, setKeyInput] = useState('')
  const [leads, setLeads] = useState<LeadRecord[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [statusFilter, setStatusFilter] = useState('all')
  const [serviceFilter, setServiceFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  const loadLeads = useCallback(async () => {
    if (!adminKey) return
    setLoading(true)
    setError('')
    try {
      const data = await fetchAdminLeads(adminKey, {
        status: statusFilter,
        service: serviceFilter,
        q: searchQuery,
      })
      setLeads(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to fetch leads.')
    } finally {
      setLoading(false)
    }
  }, [adminKey, statusFilter, serviceFilter, searchQuery])

  useEffect(() => {
    if (!adminKey) return
    let cancelled = false
    fetchAdminLeads(adminKey, {
      status: statusFilter,
      service: serviceFilter,
      q: searchQuery,
    })
      .then((data) => {
        if (!cancelled) {
          setLeads(data)
          setError('')
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Unable to fetch leads.')
        }
      })
    return () => {
      cancelled = true
    }
  }, [adminKey, statusFilter, serviceFilter, searchQuery])

  const handleUnlock = (e: FormEvent) => {
    e.preventDefault()
    const trimmed = keyInput.trim()
    if (!trimmed) return
    sessionStorage.setItem(SESSION_KEY, trimmed)
    setAdminKey(trimmed)
  }

  const handleStatusChange = async (id: string, status: LeadStatus) => {
    try {
      const updated = await updateAdminLead(adminKey, id, { status })
      setLeads((prev) => prev.map((item) => (item.id === id ? updated : item)))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update status.')
    }
  }

  const newLeadsCount = leads.filter((l) => l.status === 'new').length

  if (!adminKey) {
    return (
      <div className="mx-auto max-w-md px-6 pt-36 pb-24">
        <Card variant="glass" className="space-y-5">
          <div className="flex items-center gap-2.5">
            <Lock className="h-5 w-5 text-[var(--accent-primary)]" />
            <h1 className="text-xl font-semibold">Admin Lead Management</h1>
          </div>
          <p className="text-sm text-[var(--text-muted)]">
            Enter your server <code>ADMIN_API_KEY</code> to view and manage enquiries.
          </p>
          <form onSubmit={handleUnlock} className="space-y-3">
            <Input
              type="password"
              value={keyInput}
              onChange={(e) => setKeyInput(e.target.value)}
              placeholder="Admin API Key"
              aria-label="Admin API Key"
              required
            />
            <Button type="submit" variant="primary" className="w-full">
              Unlock Dashboard
            </Button>
          </form>
        </Card>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-[var(--container-max)] px-6 pt-28 pb-20 space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <Badge variant="mono">ADMIN // LEAD PIPELINE</Badge>
          <h1 className="text-3xl font-semibold">Enquiries ({leads.length})</h1>
          <p className="text-sm text-[var(--text-muted)]">{newLeadsCount} new leads awaiting follow-up</p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Button variant="outline" size="sm" onClick={loadLeads} disabled={loading}>
            <RefreshCw className="h-4 w-4" />
            Refresh
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => downloadLeadsCsv(adminKey).catch((e) => setError(e.message))}
          >
            <Download className="h-4 w-4" />
            Export CSV
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              sessionStorage.removeItem(SESSION_KEY)
              setAdminKey('')
            }}
          >
            Lock
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card variant="elevated" className="grid grid-cols-1 gap-3 md:grid-cols-3 p-4">
        <div className="relative">
          <Search className="h-4 w-4 absolute left-3.5 top-3.5 text-[var(--text-muted)]" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search name, email, phone..."
            className="pl-9"
            aria-label="Search leads"
          />
        </div>
        <Select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          aria-label="Filter by status"
        >
          <option value="all">All statuses</option>
          <option value="new">New</option>
          <option value="contacted">Contacted</option>
          <option value="qualified">Qualified</option>
          <option value="closed">Closed</option>
        </Select>
        <Select
          value={serviceFilter}
          onChange={(e) => setServiceFilter(e.target.value)}
          aria-label="Filter by service"
        >
          <option value="all">All services</option>
          {SERVICES.map((s) => (
            <option key={s.slug} value={s.title}>
              {s.title}
            </option>
          ))}
        </Select>
      </Card>

      {error && (
        <div className="rounded-[var(--radius-md)] border border-[var(--status-danger)]/40 bg-[var(--status-danger)]/10 p-3.5 text-sm text-[var(--status-danger)]">
          {error}
        </div>
      )}

      {/* Lead Cards */}
      <div className="space-y-3">
        {leads.length === 0 ? (
          <Card variant="elevated" className="text-center py-12 text-sm text-[var(--text-muted)]">
            {loading ? 'Loading leads...' : 'No enquiries match the current filters.'}
          </Card>
        ) : (
          leads.map((lead) => (
            <Card key={lead.id} variant="elevated" className="p-5 space-y-3">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-lg font-semibold">{lead.fullName}</h2>
                    <Badge variant="accent">{lead.service}</Badge>
                    {lead.budget && <Badge variant="mono">{lead.budget}</Badge>}
                  </div>
                  <p className="text-sm text-[var(--text-muted)]">
                    {lead.email} · {lead.phone} · {new Date(lead.createdAt).toLocaleString()}
                  </p>
                </div>

                <div className="w-full sm:w-44">
                  <Select
                    value={lead.status}
                    onChange={(e) => handleStatusChange(lead.id, e.target.value as LeadStatus)}
                    aria-label={`Status for ${lead.fullName}`}
                  >
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                    <option value="qualified">Qualified</option>
                    <option value="closed">Closed</option>
                  </Select>
                </div>
              </div>
              <p className="text-sm text-[var(--text-secondary)]">{lead.description}</p>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
