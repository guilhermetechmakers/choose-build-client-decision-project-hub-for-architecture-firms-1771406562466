import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'

const STEPS = [
  { id: 'info', title: 'Info', description: 'Title and description' },
  { id: 'options', title: 'Options', description: 'Comparison options and media' },
  { id: 'cost', title: 'Cost & recommendation', description: 'Cost deltas and recommendation' },
  { id: 'audience', title: 'Audience & publish', description: 'Approvers and schedule' },
]

export function CreateDecisionPage() {
  const [step, setStep] = useState(0)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const navigate = useNavigate()

  const currentStep = STEPS[step]
  const isLast = step === STEPS.length - 1

  function handleNext() {
    if (isLast) {
      navigate('/dashboard/decisions')
      return
    }
    setStep((s) => s + 1)
  }

  return (
    <div className="mx-auto max-w-2xl space-y-8 animate-fade-in">
      <div className="flex items-center gap-4">
        <Link to="/dashboard/decisions">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Create decision</h1>
          <p className="text-sm text-muted-foreground">
            Step {step + 1} of {STEPS.length}: {currentStep.title}
          </p>
        </div>
      </div>

      {/* Progress */}
      <div className="flex gap-2">
        {STEPS.map((s, i) => (
          <div
            key={s.id}
            className={cn(
              'h-1 flex-1 rounded-full transition-colors',
              i <= step ? 'bg-primary' : 'bg-muted'
            )}
          />
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{currentStep.title}</CardTitle>
          <CardDescription>{currentStep.description}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {step === 0 && (
            <>
              <div className="space-y-2">
                <Label htmlFor="title">Decision title</Label>
                <Input
                  id="title"
                  placeholder="e.g. Fixture schedule – Option A vs B"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="h-11"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description (optional)</Label>
                <textarea
                  id="description"
                  placeholder="Brief context for the client"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="flex min-h-[100px] w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
                />
              </div>
            </>
          )}
          {step === 1 && (
            <div className="rounded-lg border border-dashed border-border py-12 text-center text-muted-foreground">
              <p className="text-sm">Option uploader and comparison fields will go here.</p>
            </div>
          )}
          {step === 2 && (
            <div className="rounded-lg border border-dashed border-border py-12 text-center text-muted-foreground">
              <p className="text-sm">Cost deltas and recommendation selector will go here.</p>
            </div>
          )}
          {step === 3 && (
            <div className="rounded-lg border border-dashed border-border py-12 text-center text-muted-foreground">
              <p className="text-sm">Audience picker and publish schedule will go here.</p>
            </div>
          )}

          <div className="flex justify-between pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              disabled={step === 0}
            >
              Back
            </Button>
            <Button type="button" onClick={handleNext} className="gap-2">
              {isLast ? 'Publish' : 'Next'}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
