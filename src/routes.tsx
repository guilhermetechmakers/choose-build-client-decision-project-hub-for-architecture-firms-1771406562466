import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { useAuth } from '@/contexts/auth-context'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { LandingPage } from '@/pages/landing'
import { LoginPage } from '@/pages/login'
import { SignupPage } from '@/pages/signup'
import { PasswordResetPage } from '@/pages/password-reset'
import { DashboardOverviewPage } from '@/pages/dashboard/overview'
import { ProjectBoardPage } from '@/pages/dashboard/project-board'
import { DecisionLogPage } from '@/pages/dashboard/decision-log'
import { CreateDecisionPage } from '@/pages/dashboard/create-decision'
import { SettingsPage } from '@/pages/dashboard/settings'
import { PlaceholderPage } from '@/pages/dashboard/placeholder'
import { NotFoundPage } from '@/pages/not-found'
import { ErrorPage } from '@/pages/error-page'
import {
  MessageSquare,
  FileText,
  Calendar,
  LayoutTemplate,
  BarChart3,
  FolderKanban,
} from 'lucide-react'

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth()
  const location = useLocation()

  if (isLoading) {
    return null
  }
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }
  return <>{children}</>
}

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/password-reset" element={<PasswordResetPage />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<DashboardOverviewPage />} />
        <Route
          path="projects"
          element={
            <PlaceholderPage
              title="Projects"
              description="Project list and creation"
              icon={FolderKanban}
            />
          }
        />
        <Route path="projects/:projectId" element={<ProjectBoardPage />} />
        <Route path="decisions" element={<DecisionLogPage />} />
        <Route path="decisions/new" element={<CreateDecisionPage />} />
        <Route
          path="decisions/:decisionId"
          element={
            <PlaceholderPage
              title="Decision detail"
              description="View and manage decision"
            />
          }
        />
        <Route
          path="messages"
          element={
            <PlaceholderPage
              title="Messages"
              description="Contextual threads"
              icon={MessageSquare}
            />
          }
        />
        <Route
          path="files"
          element={
            <PlaceholderPage
              title="Files & Drawings"
              description="Project assets and versions"
              icon={FileText}
            />
          }
        />
        <Route
          path="meetings"
          element={
            <PlaceholderPage
              title="Meetings & Agendas"
              description="Schedule and minutes"
              icon={Calendar}
            />
          }
        />
        <Route
          path="templates"
          element={
            <PlaceholderPage
              title="Templates"
              description="Reusable project and decision templates"
              icon={LayoutTemplate}
            />
          }
        />
        <Route
          path="reports"
          element={
            <PlaceholderPage
              title="Reports & Analytics"
              description="KPIs and exports"
              icon={BarChart3}
            />
          }
        />
        <Route path="settings" element={<SettingsPage />} />
      </Route>
      <Route
        path="/privacy"
        element={<PlaceholderPage title="Privacy Policy" description="Privacy policy" />}
      />
      <Route
        path="/terms"
        element={<PlaceholderPage title="Terms of Service" description="Terms of service" />}
      />
      <Route path="/help" element={<PlaceholderPage title="Help" description="FAQs and support" />} />
      <Route path="/error" element={<ErrorPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}
