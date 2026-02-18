export type DecisionStatus = 'draft' | 'pending' | 'approved' | 'changes_requested'

export type DecisionOption = {
  id: string
  title: string
  description?: string
  imageUrl?: string
  costDelta?: number
  isRecommended?: boolean
}

export type Decision = {
  id: string
  projectId: string
  title: string
  description?: string
  status: DecisionStatus
  options: DecisionOption[]
  costDelta?: number
  requiredApprovers?: string[]
  publishedAt?: string
  approvedAt?: string
  approvedBy?: string
  createdAt: string
  updatedAt: string
  lastActivityAt?: string
}

export type ProjectPhase =
  | 'kickoff'
  | 'concept'
  | 'schematic'
  | 'dd'
  | 'permitting'
  | 'ca'
  | 'handover'

export type Project = {
  id: string
  name: string
  clientName?: string
  phase: ProjectPhase
  phaseProgress?: number
  status: 'active' | 'on_hold' | 'completed'
  pendingApprovalsCount?: number
  createdAt: string
  updatedAt: string
}

export type User = {
  id: string
  email: string
  name: string
  avatarUrl?: string
  role: string
}

export type ActivityItem = {
  id: string
  type: 'decision' | 'approval' | 'comment' | 'file' | 'meeting'
  title: string
  description?: string
  timestamp: string
  projectId?: string
  decisionId?: string
}
