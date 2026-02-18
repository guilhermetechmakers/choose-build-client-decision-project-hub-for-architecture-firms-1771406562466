import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, FileCheck, MessageSquare, Shield } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <header className="relative overflow-hidden border-b border-border bg-gradient-to-b from-primary/5 to-background">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgb(var(--primary)/0.15),transparent)]" />
        <nav className="relative mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2 font-semibold text-primary">
            <span className="text-xl">Choose & Build</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link to="/login">
              <Button variant="ghost">Log in</Button>
            </Link>
            <Link to="/signup">
              <Button>Get started</Button>
            </Link>
          </div>
        </nav>
        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="font-hero font-bold tracking-tight text-foreground">
              Client decisions,{' '}
              <span className="bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
                one source of truth
              </span>
            </h1>
            <p className="mt-6 text-lg leading-7 text-muted-foreground">
              Centralize project management and client approvals for architecture firms. From kickoff to handover—every decision timestamped and audit-ready.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link to="/signup">
                <Button size="lg" className="min-w-[180px] gap-2">
                  Start free trial
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/login">
                <Button size="lg" variant="outline" className="min-w-[180px]">
                  Sign in
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Features bento */}
      <section className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-8">
        <h2 className="text-center text-2xl font-bold tracking-tight sm:text-3xl">
          Built for architecture firms
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
          Reduce scope creep and approval latency with a polished client portal and immutable decision log.
        </p>
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: FileCheck,
              title: 'Decision Log',
              description: 'Structured decision cards with options, cost deltas, and recommendations. Immutable versions and audit trail.',
            },
            {
              icon: MessageSquare,
              title: 'Contextual messaging',
              description: 'Threads tied to decisions, files, and tasks—no more scattered email chains.',
            },
            {
              icon: Shield,
              title: 'Audit-ready records',
              description: 'Timestamped approvals and version history for legal-grade accountability.',
            },
          ].map((item, i) => (
            <div
              key={item.title}
              className={cn(
                'rounded-xl border border-border bg-card p-6 shadow-card transition-all duration-300 hover:shadow-card-hover',
                i === 0 && 'sm:col-span-2 lg:col-span-1'
              )}
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <item.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="border-t border-border bg-muted/30 py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-bold tracking-tight sm:text-3xl">
            How it works
          </h2>
          <div className="mt-16 flex flex-col gap-12 md:flex-row md:items-center md:justify-between">
            {[
              { step: 1, title: 'Publish decisions', text: 'Create comparison cards with options, cost impact, and your recommendation.' },
              { step: 2, title: 'Clients approve', text: 'Clients review and approve or request changes—all in one place.' },
              { step: 3, title: 'Audit trail', text: 'Every approval is timestamped and stored for handover and compliance.' },
            ].map(({ step, title, text }) => (
              <div key={step} className="flex flex-1 flex-col items-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-accent-foreground font-semibold">
                  {step}
                </div>
                <h3 className="mt-4 font-semibold">{title}</h3>
                <p className="mt-2 max-w-xs text-sm text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border py-24">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <div className="flex justify-center">
            <CheckCircle2 className="h-12 w-12 text-success" />
          </div>
          <h2 className="mt-6 text-2xl font-bold tracking-tight sm:text-3xl">
            Ready to streamline client decisions?
          </h2>
          <p className="mt-4 text-muted-foreground">
            Join architecture firms that ship faster with fewer disputes and clear audit trails.
          </p>
          <Link to="/signup" className="mt-8 inline-block">
            <Button size="lg" className="min-w-[200px]">
              Get started free
            </Button>
          </Link>
        </div>
      </section>

      <footer className="border-t border-border py-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <span className="text-sm text-muted-foreground">© Choose & Build</span>
            <div className="flex gap-6">
              <Link to="/privacy" className="text-sm text-muted-foreground hover:text-foreground">
                Privacy
              </Link>
              <Link to="/terms" className="text-sm text-muted-foreground hover:text-foreground">
                Terms
              </Link>
              <Link to="/help" className="text-sm text-muted-foreground hover:text-foreground">
                Help
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
