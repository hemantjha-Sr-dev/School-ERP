import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthLayout } from '@/components/layout/AuthLayout'
import { FormField } from '@/components/shared/FormField'
import { Button } from '@/components/ui/button'
import { signIn } from '@/lib/session'

const fields = [
  { name: 'name', label: 'Name' },
  { name: 'mobile', label: 'Mobile', type: 'tel', pattern: '[0-9]{10}', title: '10 digit number' },
  { name: 'userName', label: 'Username' },
  { name: 'email', label: 'Email', type: 'email' },
  { name: 'password', label: 'Password', type: 'password', minLength: 8 },
  { name: 'confirm', label: 'Confirm password', type: 'password' },
]

export default function Register() {
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    if (data.get('password') !== data.get('confirm')) {
      setError('The two passwords do not match. Type them again.')
      return
    }
    signIn(String(data.get('userName')))
    navigate('/main')
  }

  return (
    <AuthLayout title="Create account">
      <form className="grid gap-3" onSubmit={submit}>
        {fields.map((f) => <FormField key={f.name} {...f} />)}
        {error && <p role="alert" className="text-destructive">{error}</p>}
        <Button type="submit">Create account</Button>
        <p>Already have an account? <Link className="text-primary hover:underline" to="/">Sign in</Link></p>
      </form>
    </AuthLayout>
  )
}
