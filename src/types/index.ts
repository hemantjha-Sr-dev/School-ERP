export interface Student {
  id: string
  name: string
  rollNo: number
  className: string
  father: string
  mobile: string
  admissionDate: string
}
export interface Exam { id: string; name: string; subject: string; className: string; date: string; time: string }
export interface Fee { id: string; student: string; className: string; type: string; amount: number; dueDate: string; status: 'Paid' | 'Pending' }
export interface Holiday { id: string; title: string; type: string; start: string; end: string }
export interface Route { id: string; route: string; vehicle: string; driver: string; phone: string; pickup: string }
export interface Notice { id: string; date: string; text: string; author: string }
export type Mark = 'P' | 'A'
