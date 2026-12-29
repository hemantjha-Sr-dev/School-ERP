import type { ReactNode } from 'react'
import { Card } from '@/components/ui/card'
import { school } from '@/config/school'

export function AuthLayout({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="grid min-h-screen place-items-center p-4">
      <Card className="grid w-full max-w-3xl gap-0 p-0 md:grid-cols-2">
        <div className="hidden flex-col justify-between bg-[#1b45b0] text-white md:flex">
          <div className="p-7 pb-0">
            <h2 className="text-lg font-semibold">{school.name}</h2>
            <p>Take attendance, find students and send notices.</p>
          </div>
          <img src="/login.png" alt="" className="mx-auto w-4/5" />
        </div>
        <div className="self-center p-8">
          <h1 className="mb-5 text-xl font-semibold">{title}</h1>
          {children}
        </div>
      </Card>
    </main>
  )
}
