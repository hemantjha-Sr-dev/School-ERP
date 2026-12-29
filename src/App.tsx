import { Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from '@/components/layout/AppLayout'
import Attendance from './pages/Attendance'
import Course from './pages/Course'
import Dashboard from './pages/Dashboard'
import Fees from './pages/Fees'
import Holidays from './pages/Holidays'
import Login from './pages/Login'
import Notices from './pages/Notices'
import Register from './pages/Register'
import Schedule from './pages/Schedule'
import Students from './pages/Students'
import Transport from './pages/Transport'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route element={<AppLayout />}>
        <Route path="/main" element={<Dashboard />} />
        <Route path="/course" element={<Course />} />
        <Route path="/students" element={<Students />} />
        <Route path="/attendance" element={<Attendance />} />
        <Route path="/schedule" element={<Schedule />} />
        <Route path="/fees" element={<Fees />} />
        <Route path="/holidays" element={<Holidays />} />
        <Route path="/transport" element={<Transport />} />
        <Route path="/notification" element={<Notices />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
