import { LayoutTemplate } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

type PlaceholderPageProps = {
  title: string
  description: string
  icon?: React.ComponentType<{ className?: string }>
}

export function PlaceholderPage({ title, description, icon: Icon = LayoutTemplate }: PlaceholderPageProps) {
  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h1>
        <p className="mt-1 text-muted-foreground">{description}</p>
      </div>
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-24 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted text-muted-foreground">
            <Icon className="h-8 w-8" />
          </div>
          <p className="mt-4 text-sm text-muted-foreground">This section is coming soon.</p>
        </CardContent>
      </Card>
    </div>
  )
}
