import {
  BookOpen, Bus, CalendarDays, ClipboardCheck, FileText, House,
  IndianRupee, Megaphone, Users,
} from 'lucide-react'

// Menu aur routes ke titles ek hi jagah.
export const navigation = [
  {
    label: 'Daily work',
    items: [
      { to: '/main', title: 'Home', icon: House },
      { to: '/attendance', title: 'Attendance', icon: ClipboardCheck },
      { to: '/students', title: 'Students', icon: Users },
      { to: '/notification', title: 'Notices', icon: Megaphone },
    ],
  },
  {
    label: 'School information',
    items: [
      { to: '/schedule', title: 'Exam dates', icon: FileText },
      { to: '/holidays', title: 'Holidays', icon: CalendarDays },
      { to: '/fees', title: 'Fees', icon: IndianRupee },
      { to: '/course', title: 'Syllabus', icon: BookOpen },
      { to: '/transport', title: 'School bus', icon: Bus },
    ],
  },
]
