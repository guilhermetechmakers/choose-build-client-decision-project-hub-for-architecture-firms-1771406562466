import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import type { ProjectPhase } from '@/types'
import { cn } from '@/lib/utils'

const PHASES: { id: ProjectPhase; label: string }[] = [
  { id: 'kickoff', label: 'Kickoff' },
  { id: 'concept', label: 'Concept' },
  { id: 'schematic', label: 'Schematic' },
  { id: 'dd', label: 'DD' },
  { id: 'permitting', label: 'Permitting' },
  { id: 'ca', label: 'CA' },
  { id: 'handover', label: 'Handover' },
]

const MOCK_PROJECT = {
  id: '1',
  name: 'Riverside Residence',
  phase: 'schematic' as ProjectPhase,
  phaseProgress: 60,
}

export function ProjectBoardPage() {
  const [selectedPhase, setSelectedPhase] = useState<ProjectPhase | null>(null)
  const currentIndex = PHASES.findIndex((p) => p.id === MOCK_PROJECT.phase)

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Project Board</h1>
          <p className="mt-1 text-muted-foreground">
            Timeline and phase milestones for Riverside Residence
          </p>
        </div>
        <div className="flex gap-2">
          <Link to="/dashboard/decisions/new">
            <span className="inline-flex h-10 items-center rounded-lg bg-accent px-4 text-sm font-medium text-accent-foreground hover:opacity-90">
              New decision
            </span>
          </Link>
        </div>
      </div>

      {/* Horizontal phase timeline */}
      <Card>
        <CardContent className="p-4 sm:p-6">
          <div className="overflow-x-auto pb-2">
            <div className="flex min-w-max gap-0">
              {PHASES.map((phase, i) => {
                const isActive = phase.id === MOCK_PROJECT.phase
                const isPast = i < currentIndex
                const isSelected = selectedPhase === phase.id
                return (
                  <div key={phase.id} className="flex items-center">
                    <button
                      type="button"
                      onClick={() => setSelectedPhase(phase.id)}
                      className={cn(
                        'flex flex-col items-center rounded-lg px-4 py-3 transition-all duration-200 min-w-[100px] sm:min-w-[120px]',
                        isActive && 'bg-primary/10 ring-2 ring-primary',
                        isPast && 'opacity-80',
                        isSelected && !isActive && 'bg-muted'
                      )}
                    >
                      <span
                        className={cn(
                          'text-xs font-medium uppercase tracking-wide',
                          isActive ? 'text-primary' : 'text-muted-foreground'
                        )}
                      >
                        {phase.label}
                      </span>
                      {phase.id === MOCK_PROJECT.phase && (
                        <span className="mt-1 block h-1.5 w-full max-w-[60px] overflow-hidden rounded-full bg-muted">
                          <span
                            className="block h-full rounded-full bg-primary"
                            style={{ width: `${MOCK_PROJECT.phaseProgress}%` }}
                          />
                        </span>
                      )}
                    </button>
                    {i < PHASES.length - 1 && (
                      <ChevronRight className="mx-1 h-4 w-4 shrink-0 text-muted-foreground" />
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Decision checkpoints placeholder */}
      <Card>
        <CardHeader className="pb-2">
          <h2 className="text-lg font-semibold">Decision checkpoints</h2>
          <p className="text-sm text-muted-foreground">
            Decisions linked to this phase
          </p>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border border-dashed border-border py-8 text-center text-muted-foreground">
            <p className="text-sm">No decision checkpoints in this phase yet.</p>
            <Link
              to="/dashboard/decisions/new"
              className="mt-2 inline-block text-sm font-medium text-primary hover:underline"
            >
              Create decision
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
