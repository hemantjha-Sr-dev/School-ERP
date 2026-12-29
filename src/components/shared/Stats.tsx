import { Card } from '@/components/ui/card'

export function Stats({ items }: { items: { label: string; value: string | number }[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-[repeat(auto-fit,minmax(150px,1fr))]">
      {items.map((s) => (
        <Card key={s.label} className="gap-0 px-4 py-3">
          <span className="text-xs text-muted-foreground">{s.label}</span>
          <span className="text-2xl font-semibold tabular-nums">{s.value}</span>
        </Card>
      ))}
    </div>
  )
}
