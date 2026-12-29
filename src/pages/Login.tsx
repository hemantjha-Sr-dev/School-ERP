import { type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthLayout } from '@/components/layout/AuthLayout'
import { FormField } from '@/components/shared/FormField'
import { Button } from '@/components/ui/button'
import { signIn } from '@/lib/session'

export default function Login() {
  const navigate = useNavigate()

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const name = String(new FormData(e.currentTarget).get('userName')).trim()
    if (!name) return
    signIn(name)
    navigate('/main')
  }

  return (
    <AuthLayout title="Sign in">
      <form className="grid gap-3" onSubmit={submit}>
        <FormField name="userName" label="Username" autoComplete="username" />
        <FormField name="password" label="Password" type="password" autoComplete="current-password" />
        <Button type="submit">Sign in</Button>
        <p className="text-muted-foreground">This is a demo. Any username and password will work.</p>
        <p>New here? <Link className="text-primary hover:underline" to="/register">Create an account</Link></p>
      </form>
    </AuthLayout>
  )
}
