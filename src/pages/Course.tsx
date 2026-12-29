import { ListRow, SectionCard } from '@/components/shared/SectionCard'
import { syllabus } from '@/data'

export default function Course() {
  return (
    <div className="grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {syllabus.map(({ group, subjects }) => (
        <SectionCard key={group} title={group}>
          {subjects.map((s) => <ListRow key={s} label={s} />)}
        </SectionCard>
      ))}
    </div>
  )
}
