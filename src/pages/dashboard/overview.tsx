import { Link } from 'react-router-dom'
import {
  FolderKanban,
  FileCheck,
  TrendingUp,
  ArrowRight,
  Calendar,
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import type { Project, ActivityItem } from '@/types'

// Mock data for MVP
const MOCK_PROJECTS: Project[] = [
  {
    id: '1',
    name: 'Riverside Residence',
    clientName: 'Acme Corp',
    phase: 'schematic',
    phaseProgress: 60,
    status: 'active',
    pendingApprovalsCount: 3,
    createdAt: '2025-01-15',
    updatedAt: '2025-02-10',
  },
  {
    id: '2',
    name: 'Downtown Office Fit-out',
    clientName: 'Beta LLC',
    phase: 'dd',
    phaseProgress: 20,
    status: 'active',
    pendingApprovalsCount: 1,
    createdAt: '2025-02-01',
    updatedAt: '2025-02-14',
  },
]

const MOCK_ACTIVITY: ActivityItem[] = [
  {
    id: '1',
    type: 'approval',
    title: 'Fixture schedule approved',
    description: 'Riverside Residence',
    timestamp: new Date(Date.now() - 3600000).toISOString(),
    projectId: '1',
    decisionId: 'd1',
  },
  {
    id: '2',
    type: 'decision',
    title: 'New decision published',
    description: 'Material selection – Downtown Office',
    timestamp: new Date(Date.now() - 7200000).toISOString(),
    projectId: '2',
  },
]

export function DashboardOverviewPage() {
  const isLoading = false

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Dashboard</h1>
        <p className="mt-1 text-muted-foreground">
          Overview of your projects and pending approvals
        </p>
      </div>

      {/* KPI tiles */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            title: 'Active projects',
            value: MOCK_PROJECTS.length,
            icon: FolderKanban,
            trend: null,
            href: '/dashboard/projects',
          },
          {
            title: 'Pending approvals',
            value: MOCK_PROJECTS.reduce((s, p) => s + (p.pendingApprovalsCount ?? 0), 0),
            icon: FileCheck,
            trend: '3',
            href: '/dashboard/decisions?status=pending',
          },
          {
            title: 'Decisions this week',
            value: '5',
            icon: TrendingUp,
            trend: null,
            href: '/dashboard/decisions',
          },
          {
            title: 'Upcoming meetings',
            value: '2',
            icon: Calendar,
            trend: null,
            href: '/dashboard/meetings',
          },
        ].map((item) => (
          <Card
            key={item.title}
            className="transition-all duration-300 hover:shadow-card-hover"
          >
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {item.title}
              </CardTitle>
              <item.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <Skeleton className="h-8 w-16" />
              ) : (
                <>
                  <div className="text-2xl font-bold">{item.value}</div>
                  {item.href && (
                    <Link
                      to={item.href}
                      className="mt-1 inline-flex items-center text-xs font-medium text-primary hover:underline"
                    >
                      View <ArrowRight className="ml-1 h-3 w-3" />
                    </Link>
                  )}
                </>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Projects */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Projects</CardTitle>
              <CardDescription>Recent active projects</CardDescription>
            </div>
            <Link to="/dashboard/projects">
              <Button variant="ghost" size="sm">
                View all
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-3">
                {[1, 2].map((i) => (
                  <Skeleton key={i} className="h-16 w-full rounded-lg" />
                ))}
              </div>
            ) : (
              <ul className="space-y-3">
                {MOCK_PROJECTS.map((project) => (
                  <li key={project.id}>
                    <Link
                      to={`/dashboard/projects/${project.id}`}
                      className="flex items-center justify-between rounded-lg border border-border p-4 transition-colors hover:bg-muted/50"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="font-medium truncate">{project.name}</p>
                        <p className="text-sm text-muted-foreground">{project.clientName}</p>
                      </div>
                      <div className="ml-4 flex items-center gap-2">
                        {project.pendingApprovalsCount ? (
                          <Badge variant="pending">{project.pendingApprovalsCount} pending</Badge>
                        ) : null}
                        <Badge variant="secondary">{project.phase}</Badge>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>

        {/* Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Activity</CardTitle>
            <CardDescription>Latest updates across projects</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-14 w-full rounded-lg" />
                ))}
              </div>
            ) : (
              <ul className="space-y-4">
                {MOCK_ACTIVITY.map((item) => (
                  <li key={item.id} className="flex gap-4 border-b border-border pb-4 last:border-0 last:pb-0">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <FileCheck className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-medium">{item.title}</p>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {new Date(item.timestamp).toLocaleString()}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
