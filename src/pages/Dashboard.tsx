import { Link } from 'react-router-dom'
import { ClipboardCheck, Megaphone, UserPlus } from 'lucide-react'
import { DataTable } from '@/components/shared/DataTable'
import { ListRow, SectionCard } from '@/components/shared/SectionCard'
import { Stats } from '@/components/shared/Stats'
import { Button } from '@/components/ui/button'
import { classes } from '@/data'
import { formatDate, isoDay, money } from '@/lib/format'
import { getUser } from '@/lib/session'
import { useAttendance, useFees, useHolidays, useNotices, useStudents } from '@/lib/useData'
import { countMarks } from '@/lib/attendance'

const quickActions = [
  { to: '/attendance', label: 'Take attendance', icon: ClipboardCheck, variant: 'default' },
  { to: '/students', label: 'Add student', icon: UserPlus, variant: 'outline' },
  { to: '/notification', label: 'Send notice', icon: Megaphone, variant: 'outline' },
] as const

const seeAll = (to: string, label = 'See all') => (
  <Link to={to} className="text-primary hover:underline">{label}</Link>
)

export default function Dashboard() {
  const [students] = useStudents()
  const [notices] = useNotices()
  const [marks] = useAttendance()
  const [holidays] = useHolidays()
  const [fees] = useFees()

  const today = isoDay()
  const totals = countMarks(students, marks, today)
  const pendingFees = fees.filter((f) => f.status === 'Pending').reduce((t, f) => t + f.amount, 0)
  const byClass = classes.map((name) => {
    const inClass = students.filter((s) => s.className === name)
    return { name, total: inClass.length, ...countMarks(inClass, marks, today) }
  })
  const upcoming = holidays.filter((h) => h.end >= today).sort((a, b) => a.start.localeCompare(b.start)).slice(0, 4)

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-semibold">Hello, {getUser()}</h2>
          <p className="text-muted-foreground">Here is today at your school.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {quickActions.map(({ to, label, icon: Icon, variant }) => (
            <Button key={to} variant={variant} asChild>
              <Link to={to}><Icon /> {label}</Link>
            </Button>
          ))}
        </div>
      </div>

      <Stats
        items={[
          { label: 'Total students', value: students.length },
          { label: 'Present today', value: totals.present },
          { label: 'Absent today', value: totals.absent },
          { label: 'Not marked', value: totals.unmarked },
          { label: 'Pending fees', value: money(pendingFees) },
        ]}
      />

      <div className="grid items-start gap-4 lg:grid-cols-3">
        <SectionCard flush title="Attendance by class" action={seeAll('/attendance', 'Open attendance')}>
          <DataTable
            rows={byClass}
            rowKey={(c) => c.name}
            columns={[
              { header: 'Class', cell: (c) => c.name },
              { header: 'Students', cell: (c) => c.total },
              { header: 'Present', cell: (c) => c.present },
              { header: 'Absent', cell: (c) => c.absent },
            ]}
          />
        </SectionCard>

        <SectionCard title="Latest notices" action={seeAll('/notification')}>
          {notices.slice(0, 3).map((n) => (
            <article key={n.id} className="border-b py-2 last:border-0">
              <p>{n.text}</p>
              <small className="text-muted-foreground">{n.author}, {formatDate(n.date)}</small>
            </article>
          ))}
        </SectionCard>

        <SectionCard title="Upcoming holidays" action={seeAll('/holidays')}>
          {upcoming.length === 0 && <p className="text-muted-foreground">No upcoming holidays in the list.</p>}
          {upcoming.map((h) => <ListRow key={h.id} label={h.title} value={formatDate(h.start)} />)}
        </SectionCard>
      </div>
    </>
  )
}
