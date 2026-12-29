// Saara data kalpanik (dummy) hai. Backend aane par ye file API calls se badal jayegi.
import type { Exam, Fee, Holiday, Mark, Notice, Route, Student } from '../types'
import { isoDay } from '../lib/format'

export const classes = Array.from({ length: 12 }, (_, i) => `Class ${i + 1}`)

const first = ['Aarav', 'Ananya', 'Vivaan', 'Diya', 'Aditya', 'Ishita', 'Arjun', 'Kavya', 'Rohan', 'Saanvi', 'Kabir', 'Meera', 'Yash', 'Priya', 'Dev', 'Nisha']
const last = ['Sharma', 'Verma', 'Gupta', 'Singh', 'Yadav', 'Mishra', 'Khan', 'Jain', 'Chauhan', 'Pandey', 'Kumar']
const fathers = ['Rajesh', 'Suresh', 'Amit', 'Sanjay', 'Imran', 'Manoj', 'Deepak', 'Vinod']
const PER_CLASS = 8

export const students: Student[] = classes.flatMap((className, c) =>
  Array.from({ length: PER_CLASS }, (_, i) => {
    const n = c * PER_CLASS + i
    const surname = last[(n * 7) % last.length]
    return {
      id: `s${n + 1}`,
      name: `${first[(n * 5 + c) % first.length]} ${surname}`,
      rollNo: i + 1,
      className,
      father: `${fathers[(n * 3) % fathers.length]} ${surname}`,
      mobile: `90000${String(n + 1).padStart(5, '0')}`,
      admissionDate: `${2026 - (n % 5)}-04-${String((n % 20) + 1).padStart(2, '0')}`,
    }
  }),
)

// Pichhle 30 din ki attendance (Sunday chhod kar). Aaj khaali hai taaki demo mein lagayi ja sake.
export const attendance: Record<string, Mark> = {}
for (let back = 1; back <= 30; back++) {
  const d = new Date()
  d.setDate(d.getDate() - back)
  if (d.getDay() === 0) continue
  students.forEach((s, n) => {
    attendance[`${s.id}:${isoDay(d)}`] = (n * 13 + back * 7) % 17 === 0 ? 'A' : 'P'
  })
}

const feeTypes = ['Tuition Fee', 'Transport Fee', 'Exam Fee']
export const fees: Fee[] = students
  .filter((_, n) => n % 4 === 0)
  .map((s, n) => ({
    id: `f${n + 1}`,
    student: s.name,
    className: s.className,
    type: feeTypes[n % 3],
    amount: [2500, 1200, 500][n % 3] + Number(s.className.slice(6)) * 100,
    dueDate: '2027-01-10',
    status: n % 3 === 1 ? 'Pending' : 'Paid',
  }))

const examRow = (id: number, name: string, className: string, subject: string, date: string): Exam =>
  ({ id: `e${id}`, name, className, subject, date, time: '10:00 AM - 12:00 PM' })

export const exams: Exam[] = [
  examRow(1, 'Unit Test', 'Class 8', 'Mathematics', '2027-01-18'),
  examRow(2, 'Unit Test', 'Class 8', 'Science', '2027-01-19'),
  examRow(3, 'Pre-Board', 'Class 10', 'English', '2027-01-25'),
  examRow(4, 'Pre-Board', 'Class 12', 'Physics', '2027-01-28'),
  examRow(5, 'Annual Exam', 'Class 5', 'Hindi', '2027-03-08'),
  examRow(6, 'Annual Exam', 'Class 9', 'Social Science', '2027-03-12'),
]

// Tyohaar ki dates chaand par nirbhar hain: client ko dene se pehle school calendar se milaayein.
const holiday = (id: number, title: string, type: string, start: string, end = start): Holiday =>
  ({ id: `h${id}`, title, type, start, end })

export const holidays: Holiday[] = [
  holiday(1, 'Republic Day', 'National', '2027-01-26'),
  holiday(2, 'Eid-ul-Fitr', 'Festival', '2027-03-10'),
  holiday(3, 'Holi', 'Festival', '2027-03-22'),
  holiday(4, 'Summer Vacation', 'Vacation', '2027-05-17', '2027-06-30'),
  holiday(5, 'Independence Day', 'National', '2027-08-15'),
  holiday(6, 'Raksha Bandhan', 'Festival', '2027-08-17'),
  holiday(7, 'Janmashtami', 'Festival', '2027-08-25'),
  holiday(8, 'Gandhi Jayanti', 'National', '2027-10-02'),
  holiday(9, 'Dussehra', 'Festival', '2027-10-09'),
  holiday(10, 'Diwali', 'Festival', '2027-10-28', '2027-10-31'),
  holiday(11, 'Christmas', 'Festival', '2027-12-25'),
]

export const routes: Route[] = [
  { id: 'r1', route: 'Jangpura - School', vehicle: 'DL 01 PA 1234', driver: 'Ramesh Kumar', phone: '9000000101', pickup: '07:10' },
  { id: 'r2', route: 'Lodhi Road - School', vehicle: 'DL 01 PB 5678', driver: 'Salim Khan', phone: '9000000102', pickup: '07:20' },
  { id: 'r3', route: 'Lajpat Nagar - School', vehicle: 'DL 01 PC 9012', driver: 'Harpreet Singh', phone: '9000000103', pickup: '07:00' },
  { id: 'r4', route: 'Saket - School', vehicle: 'DL 01 PD 3456', driver: 'Mahesh Yadav', phone: '9000000104', pickup: '06:45' },
]

export const notices: Notice[] = [
  { id: 'n1', date: '2026-12-28', author: 'Principal', text: 'Parent-teacher meeting will be held on Saturday, 9 January, from 9 AM to 12 noon.' },
  { id: 'n2', date: '2026-12-24', author: 'Office', text: 'Please submit the pending fees before 10 January.' },
  { id: 'n3', date: '2026-12-21', author: 'Sports teacher', text: 'Annual sports day practice starts next week. Students should come in sports uniform.' },
]

export const syllabus: { group: string; subjects: string[] }[] = [
  { group: 'Class 1 to 5', subjects: ['English', 'Hindi', 'Mathematics', 'Environmental Studies', 'Computer Basics', 'Art'] },
  { group: 'Class 6 to 8', subjects: ['English', 'Hindi', 'Mathematics', 'Science', 'Social Science', 'Sanskrit', 'Computer'] },
  { group: 'Class 9 and 10', subjects: ['English', 'Hindi', 'Mathematics', 'Science', 'Social Science', 'Information Technology'] },
  { group: 'Class 11 and 12 (Science)', subjects: ['English', 'Physics', 'Chemistry', 'Mathematics or Biology', 'Computer Science'] },
  { group: 'Class 11 and 12 (Commerce)', subjects: ['English', 'Accountancy', 'Business Studies', 'Economics', 'Mathematics'] },
]
