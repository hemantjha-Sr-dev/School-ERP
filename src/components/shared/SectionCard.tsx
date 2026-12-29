import type { ReactNode } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface Props {
  title: string
  action?: ReactNode
  children: ReactNode
  /** Remove side padding, for tables that should touch the card edges. */
  flush?: boolean
}

export function SectionCard({ title, action, children, flush }: Props) {
  return (
    <Card className="gap-0 pb-0">
      <CardHeader className="flex flex-wrap items-center justify-between gap-2 border-b">
        <CardTitle className="text-sm font-semibold">{title}</CardTitle>
        {action}
      </CardHeader>
      <CardContent className={cn(flush ? 'px-0' : 'py-3')}>{children}</CardContent>
    </Card>
  )
}

/** A label on the left, a value on the right. */
export function ListRow({ label, value }: { label: ReactNode; value?: ReactNode }) {
  return (
    <div className="flex justify-between gap-3 border-b py-2 last:border-0">
      <span>{label}</span>
      <span className="text-muted-foreground">{value}</span>
    </div>
  )
}
