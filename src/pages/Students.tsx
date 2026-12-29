import { useState } from 'react'
import { ClassSelect } from '@/components/shared/ClassSelect'
import { Person } from '@/components/shared/Person'
import { RecordPage } from '@/components/shared/RecordPage'
import { classes } from '@/data'
import { formatDate } from '@/lib/format'
import { useStudents } from '@/lib/useData'

export default function Students() {
  const [list, setList] = useStudents()
  const [className, setClassName] = useState('')

  return (
    <RecordPage
      title="Students"
      noun="student"
      items={list}
      onChange={setList}
      filters={<ClassSelect allowAll value={className} onChange={setClassName} />}
      visible={(s) => !className || s.className === className}
      searchText={(s) => `${s.name} ${s.father} ${s.mobile} ${s.rollNo}`}
      nameOf={(s) => s.name}
      validate={(s, others) =>
        others.some((o) => o.className === s.className && o.rollNo === s.rollNo)
          ? `Roll number ${s.rollNo} is already used in ${s.className}.`
          : null
      }
      fields={[
        { key: 'name', label: 'Name' },
        { key: 'className', label: 'Class', options: classes },
        { key: 'rollNo', label: 'Roll No', type: 'number' },
        { key: 'father', label: "Father's name" },
        { key: 'mobile', label: 'Mobile', type: 'tel' },
        { key: 'admissionDate', label: 'Admission date', type: 'date' },
      ]}
      columns={[
        { header: 'Name', cell: (s) => <Person name={s.name} />, sortBy: (s) => s.name },
        { header: 'Class', cell: (s) => s.className, sortBy: (s) => classes.indexOf(s.className) },
        { header: 'Roll No', cell: (s) => s.rollNo, sortBy: (s) => s.rollNo },
        { header: "Father's name", cell: (s) => s.father },
        { header: 'Mobile', cell: (s) => s.mobile },
        { header: 'Admission date', cell: (s) => formatDate(s.admissionDate), sortBy: (s) => s.admissionDate },
      ]}
    />
  )
}
