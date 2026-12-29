import type { Mark, Student } from '@/types'

export const markKey = (studentId: string, date: string) => `${studentId}:${date}`
export const isSunday = (date: string) => new Date(`${date}T00:00:00`).getDay() === 0

export function countMarks(students: Student[], marks: Record<string, Mark>, date: string) {
  let present = 0
  let absent = 0
  for (const s of students) {
    const mark = marks[markKey(s.id, date)]
    if (mark === 'P') present++
    else if (mark === 'A') absent++
  }
  return { present, absent, unmarked: students.length - present - absent }
}

export function daysInMonth(month: string) {
  const [year, m] = month.split('-').map(Number)
  return Array.from({ length: new Date(year, m, 0).getDate() }, (_, i) => `${month}-${String(i + 1).padStart(2, '0')}`)
}
