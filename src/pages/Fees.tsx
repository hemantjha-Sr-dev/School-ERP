import { useState } from 'react'
import { ClassSelect } from '@/components/shared/ClassSelect'
import { RecordPage } from '@/components/shared/RecordPage'
import { Stats } from '@/components/shared/Stats'
import { Badge } from '@/components/ui/badge'
import { classes } from '@/data'
import { formatDate, money } from '@/lib/format'
import { useFees } from '@/lib/useData'

export default function Fees() {
  const [list, setList] = useFees()
  const [className, setClassName] = useState('')

  const shown = list.filter((f) => !className || f.className === className)
  const sum = (status?: string) => shown.filter((f) => !status || f.status === status).reduce((t, f) => t + f.amount, 0)

  return (
    <>
      <Stats
        items={[
          { label: 'Total fees', value: money(sum()) },
          { label: 'Collected', value: money(sum('Paid')) },
          { label: 'Pending', value: money(sum('Pending')) },
        ]}
      />
      <RecordPage
        title="Fee records"
        noun="fee"
        items={list}
        onChange={setList}
        filters={<ClassSelect allowAll value={className} onChange={setClassName} />}
        visible={(f) => !className || f.className === className}
        searchText={(f) => `${f.student} ${f.type} ${f.status}`}
        nameOf={(f) => `${f.type} of ${f.student}`}
        fields={[
          { key: 'student', label: 'Student name' },
          { key: 'className', label: 'Class', options: classes },
          { key: 'type', label: 'Fee type', options: ['Tuition Fee', 'Transport Fee', 'Exam Fee', 'Admission Fee'] },
          { key: 'amount', label: 'Amount (₹)', type: 'number' },
          { key: 'dueDate', label: 'Due date', type: 'date' },
          { key: 'status', label: 'Status', options: ['Pending', 'Paid'] },
        ]}
        columns={[
          { header: 'Student', cell: (f) => f.student, sortBy: (f) => f.student },
          { header: 'Class', cell: (f) => f.className, sortBy: (f) => classes.indexOf(f.className) },
          { header: 'Fee type', cell: (f) => f.type },
          { header: 'Due date', cell: (f) => formatDate(f.dueDate), sortBy: (f) => f.dueDate },
          { header: 'Amount', cell: (f) => money(f.amount), sortBy: (f) => f.amount },
          {
            header: 'Status',
            cell: (f) => (
              <Badge
                asChild
                variant="outline"
                className={f.status === 'Paid' ? 'border-success/30 bg-success/10 text-success' : 'border-warning/30 bg-amber-50 text-warning'}
              >
                <button
                  title="Click to change"
                  onClick={() => setList(list.map((x) => (x.id === f.id ? { ...x, status: x.status === 'Paid' ? 'Pending' : 'Paid' } : x)))}
                >
                  {f.status}
                </button>
              </Badge>
            ),
            sortBy: (f) => f.status,
          },
        ]}
      />
    </>
  )
}
