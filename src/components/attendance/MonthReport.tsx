import { SectionCard } from '@/components/shared/SectionCard'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { daysInMonth, isSunday, markKey } from '@/lib/attendance'
import { cn } from '@/lib/utils'
import type { Mark, Student } from '@/types'

interface Props { title: string; students: Student[]; marks: Record<string, Mark>; month: string }

export function MonthReport({ title, students, marks, month }: Props) {
  const days = daysInMonth(month)
  return (
    <SectionCard flush title={title}>
      <p className="px-4 py-2 text-muted-foreground">P is present, A is absent. To change a mark, open “One day”.</p>
      <Table className="text-center">
        <TableHeader className="bg-muted/50">
          <TableRow>
            <TableHead className="sticky left-0 bg-muted px-4">Student</TableHead>
            {days.map((d) => <TableHead key={d} className="px-1.5 text-center">{Number(d.slice(8))}</TableHead>)}
            <TableHead className="px-4">Days present</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {students.map((s) => (
            <TableRow key={s.id}>
              <TableCell className="sticky left-0 bg-card px-4 text-left">{s.name}</TableCell>
              {days.map((d) => {
                const mark = marks[markKey(s.id, d)]
                return (
                  <TableCell
                    key={d}
                    className={cn('px-1.5', mark === 'P' && 'text-success', mark === 'A' && 'bg-destructive/10 font-semibold text-destructive')}
                  >
                    {mark ?? (isSunday(d) ? '–' : '')}
                  </TableCell>
                )
              })}
              <TableCell className="font-semibold">{days.filter((d) => marks[markKey(s.id, d)] === 'P').length}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </SectionCard>
  )
}
