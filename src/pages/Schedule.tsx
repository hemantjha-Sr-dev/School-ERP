import { RecordPage } from '@/components/shared/RecordPage'
import { classes } from '@/data'
import { formatDate } from '@/lib/format'
import { useExams } from '@/lib/useData'

export default function Schedule() {
  const [list, setList] = useExams()
  return (
    <RecordPage
      title="Exams"
      noun="exam"
      items={list}
      onChange={setList}
      searchText={(e) => `${e.name} ${e.subject} ${e.className}`}
      nameOf={(e) => `${e.subject} ${e.name}`}
      fields={[
        { key: 'name', label: 'Exam name' },
        { key: 'className', label: 'Class', options: classes },
        { key: 'subject', label: 'Subject' },
        { key: 'date', label: 'Date', type: 'date' },
        { key: 'time', label: 'Time' },
      ]}
      columns={[
        { header: 'Date', cell: (e) => formatDate(e.date), sortBy: (e) => e.date },
        { header: 'Exam', cell: (e) => e.name },
        { header: 'Class', cell: (e) => e.className, sortBy: (e) => classes.indexOf(e.className) },
        { header: 'Subject', cell: (e) => e.subject, sortBy: (e) => e.subject },
        { header: 'Time', cell: (e) => e.time },
      ]}
    />
  )
}
