import { Check, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { Mark } from '@/types'

const options = [
  { value: 'P', label: 'Present', icon: Check, active: 'aria-pressed:border-success/40 aria-pressed:bg-success/10 aria-pressed:text-success' },
  { value: 'A', label: 'Absent', icon: X, active: 'aria-pressed:border-destructive/40 aria-pressed:bg-destructive/10 aria-pressed:text-destructive' },
] as const

export function MarkToggle({ name, value, onChange }: { name: string; value?: Mark; onChange: (m: Mark) => void }) {
  return (
    <div className="inline-flex gap-1">
      {options.map(({ value: option, label, icon: Icon, active }) => (
        <Button
          key={option}
          variant="outline"
          size="sm"
          className={cn('min-w-9 text-muted-foreground sm:w-22', active)}
          aria-pressed={value === option}
          aria-label={`${name}: ${label}`}
          onClick={() => onChange(option)}
        >
          <Icon /> <span className="hidden sm:inline">{label}</span>
        </Button>
      ))}
    </div>
  )
}
