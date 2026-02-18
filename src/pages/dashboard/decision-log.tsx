import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FileCheck } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import type { Decision, DecisionStatus } from '@/types'
import { cn } from '@/lib/utils'

const MOCK_DECISIONS: Decision[] = [
  {
    id: '1',
    projectId: '1',
    title: 'Fixture schedule – Option A vs B',
    description: 'Client to select fixture package for main bathroom.',
    status: 'pending',
    options: [],
    costDelta: 2500,
    createdAt: '2025-02-10T09:00:00Z',
    updatedAt: '2025-02-10T09:00:00Z',
    lastActivityAt: '2025-02-10T14:30:00Z',
  },
  {
    id: '2',
    projectId: '1',
    title: 'Exterior material selection',
    description: 'Siding and trim materials with cost comparison.',
    status: 'approved',
    options: [],
    approvedAt: '2025-02-08T11:00:00Z',
    createdAt: '2025-02-01T09:00:00Z',
    updatedAt: '2025-02-08T11:00:00Z',
  },
]

const STATUS_OPTIONS: { value: DecisionStatus | ''; label: string }[] = [
  { value: '', label: 'All' },
  { value: 'pending', label: 'Pending' },
  { value: 'approved', label: 'Approved' },
  { value: 'changes_requested', label: 'Changes requested' },
  { value: 'draft', label: 'Draft' },
]

export function DecisionLogPage() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<DecisionStatus | ''>('')
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const filtered = MOCK_DECISIONS.filter((d) => {
    const matchSearch =
      !search || d.title.toLowerCase().includes(search.toLowerCase())
    const matchStatus = !statusFilter || d.status === statusFilter
    return matchSearch && matchStatus
  })

  const selected = selectedId ? MOCK_DECISIONS.find((d) => d.id === selectedId) : null

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Decision Log</h1>
          <p className="mt-1 text-muted-foreground">
            Structured decision cards with approval controls and audit trail
          </p>
        </div>
        <Link to="/dashboard/decisions/new">
          <Button className="gap-2">
            <FileCheck className="h-4 w-4" />
            New decision
          </Button>
        </Link>
      </div>

      <div className="flex flex-col gap-4 lg:flex-row">
        {/* List */}
        <Card className="flex-1 lg:max-w-md">
          <CardContent className="p-4">
            <div className="flex gap-2">
              <Input
                placeholder={'Search decisions...'}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="h-10 flex-1"
              />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as DecisionStatus | '')}
                className="h-10 rounded-lg border border-input bg-background px-3 text-sm"
              >
                {STATUS_OPTIONS.map((o) => (
                  <option key={o.value || 'all'} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
            <ul className="mt-4 space-y-2">
              {filtered.map((d) => (
                <li key={d.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedId(d.id)}
                    className={cn(
                      'flex w-full items-center gap-3 rounded-lg border p-3 text-left transition-colors',
                      selectedId === d.id
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:bg-muted/50'
                    )}
                  >
                    <div className="h-12 w-12 shrink-0 rounded-lg bg-muted flex items-center justify-center">
                      <FileCheck className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-medium truncate">{d.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {d.lastActivityAt
                          ? `Updated ${new Date(d.lastActivityAt).toLocaleDateString()}`
                          : `Created ${new Date(d.createdAt).toLocaleDateString()}`}
                      </p>
                    </div>
                    <Badge
                      variant={
                        d.status === 'approved'
                          ? 'success'
                          : d.status === 'pending'
                            ? 'pending'
                            : 'secondary'
                      }
                    >
                      {d.status}
                    </Badge>
                  </button>
                </li>
              ))}
            </ul>
            {filtered.length === 0 && (
              <p className="py-8 text-center text-sm text-muted-foreground">
                No decisions match your filters.
              </p>
            )}
          </CardContent>
        </Card>

        {/* Detail panel */}
        <Card className="flex-1 min-w-0">
          <CardContent className="p-4">
            {selected ? (
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-semibold">{selected.title}</h2>
                    <Badge variant={selected.status === 'approved' ? 'success' : 'pending'} className="mt-2">
                      {selected.status}
                    </Badge>
                  </div>
                </div>
                {selected.description && (
                  <p className="text-sm text-muted-foreground">{selected.description}</p>
                )}
                {selected.costDelta != null && (
                  <p className="text-sm">
                    Cost impact: <span className="font-medium">+${selected.costDelta.toLocaleString()}</span>
                  </p>
                )}
                <div className="rounded-lg border border-border p-4 text-sm text-muted-foreground">
                  <p>Approval controls, version history, and related items would appear here.</p>
                  <Link
                    to={`/dashboard/decisions/${selected.id}`}
                    className="mt-2 inline-block font-medium text-primary hover:underline"
                  >
                    Open full detail →
                  </Link>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-16 text-center text-muted-foreground">
                <FileCheck className="h-12 w-12 mb-4 opacity-50" />
                <p className="text-sm">Select a decision to view details</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
