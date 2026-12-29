import { RecordPage } from '@/components/shared/RecordPage'
import { formatDate } from '@/lib/format'
import { useHolidays } from '@/lib/useData'

export default function Holidays() {
  const [list, setList] = useHolidays()
  return (
    <RecordPage
      title="Holidays"
      noun="holiday"
      items={list}
      onChange={setList}
      searchText={(h) => `${h.title} ${h.type}`}
      nameOf={(h) => h.title}
      validate={(h) => (h.end < h.start ? 'End date cannot be before the start date.' : null)}
      fields={[
        { key: 'title', label: 'Holiday name' },
        { key: 'type', label: 'Type', options: ['National', 'Festival', 'Vacation', 'Other'] },
        { key: 'start', label: 'Start date', type: 'date' },
        { key: 'end', label: 'End date', type: 'date' },
      ]}
      columns={[
        { header: 'Holiday', cell: (h) => h.title, sortBy: (h) => h.title },
        { header: 'Type', cell: (h) => h.type, sortBy: (h) => h.type },
        { header: 'Start date', cell: (h) => formatDate(h.start), sortBy: (h) => h.start },
        { header: 'End date', cell: (h) => formatDate(h.end) },
      ]}
    />
  )
}
