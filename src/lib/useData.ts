// Ek hi jagah se data: backend aane par sirf ye hooks badalne honge.
import * as seed from '../data'
import { useStored } from './useStored'

export const useStudents = () => useStored('erp2.students', seed.students)
export const useAttendance = () => useStored('erp2.attendance', seed.attendance)
export const useFees = () => useStored('erp2.fees', seed.fees)
export const useExams = () => useStored('erp2.exams', seed.exams)
export const useHolidays = () => useStored('erp2.holidays', seed.holidays)
export const useRoutes = () => useStored('erp2.routes', seed.routes)
export const useNotices = () => useStored('erp2.notices', seed.notices)

export const resetDemoData = () => {
  Object.keys(localStorage)
    .filter((k) => k.startsWith('erp2.'))
    .forEach((k) => localStorage.removeItem(k))
  window.location.reload()
}
