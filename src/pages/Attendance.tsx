import { useState } from 'react'
import { MarkToggle } from '@/components/attendance/MarkToggle'
import { MonthReport } from '@/components/attendance/MonthReport'
import { ClassSelect } from '@/components/shared/ClassSelect'
import { DataTable } from '@/components/shared/DataTable'
import { Person } from '@/components/shared/Person'
import { SectionCard } from '@/components/shared/SectionCard'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { countMarks, isSunday, markKey } from '@/lib/attendance'
import { isoDay } from '@/lib/format'
import { useAttendance, useStudents } from '@/lib/useData'

export default function Attendance() {
  const [students] = useStudents()
  const [marks, setMarks] = useAttendance()
  const [className, setClassName] = useState('Class 1')
  const [date, setDate] = useState(() => isoDay())
  const [view, setView] = useState('day')

  const list = students.filter((s) => s.className === className).sort((a, b) => a.rollNo - b.rollNo)
  const month = date.slice(0, 7)
  const totals = countMarks(list, marks, date)

  // Only fills the blanks, so an "Absent" already recorded is never overwritten.
  const markRest = () => {
    const next = { ...marks }
    for (const s of list) next[markKey(s.id, date)] ??= 'P'
    setMarks(next)
  }

  return (
    <Tabs value={view} onValueChange={setView} className="gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <TabsList>
          <TabsTrigger value="day">One day</TabsTrigger>
          <TabsTrigger value="month">Month report</TabsTrigger>
        </TabsList>
        <div className="flex flex-wrap gap-2">
          <ClassSelect value={className} onChange={setClassName} />
          {view === 'day' ? (
            <Input type="date" aria-label="Date" className="w-40 bg-card" value={date} onChange={(e) => e.target.value && setDate(e.target.value)} />
          ) : (
            <Input type="month" aria-label="Month" className="w-44 bg-card" value={month} onChange={(e) => e.target.value && setDate(`${e.target.value}-01`)} />
          )}
        </div>
      </div>

      <TabsContent value="day">
        <SectionCard
          flush
          title={`${className}: ${totals.present} present, ${totals.absent} absent`}
          action={!isSunday(date) && <Button onClick={markRest}>Mark the rest present</Button>}
        >
          {isSunday(date) ? (
            <p className="p-4">This is a Sunday. Choose another date to take attendance.</p>
          ) : (
            <DataTable
              rows={list}
              rowKey={(s) => s.id}
              empty="No students in this class yet."
              columns={[
                { header: 'Student', cell: (s) => <Person name={s.name} /> },
                { header: 'Roll No', cell: (s) => s.rollNo, className: 'hidden sm:table-cell' },
                {
                  header: 'Attendance',
                  className: 'text-right',
                  cell: (s) => (
                    <MarkToggle
                      name={s.name}
                      value={marks[markKey(s.id, date)]}
                      onChange={(mark) => setMarks({ ...marks, [markKey(s.id, date)]: mark })}
                    />
                  ),
                },
              ]}
            />
          )}
          <p className="border-t px-4 py-2 text-muted-foreground">Changes are saved automatically.</p>
        </SectionCard>
      </TabsContent>

      <TabsContent value="month">
        <MonthReport title={`${className}: month report`} students={list} marks={marks} month={month} />
      </TabsContent>
    </Tabs>
  )
}
