import { useState, type FormEvent } from 'react'
import { ConfirmButton } from '@/components/shared/ConfirmButton'
import { SectionCard } from '@/components/shared/SectionCard'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { formatDate, isoDay } from '@/lib/format'
import { getUser } from '@/lib/session'
import { useNotices } from '@/lib/useData'

export default function Notices() {
  const [list, setList] = useNotices()
  const [text, setText] = useState('')

  const post = (e: FormEvent) => {
    e.preventDefault()
    if (!text.trim()) return
    setList([{ id: crypto.randomUUID(), date: isoDay(), text: text.trim(), author: getUser() ?? 'Admin' }, ...list])
    setText('')
  }

  return (
    <SectionCard title="Notice board">
      <form className="flex gap-2" onSubmit={post}>
        <Input placeholder="Type your notice here" aria-label="New notice" value={text} onChange={(e) => setText(e.target.value)} />
        <Button type="submit">Send notice</Button>
      </form>
      {list.map((n) => (
        <article key={n.id} className="flex items-start justify-between gap-3 border-b py-3 last:border-0">
          <div>
            <p>{n.text}</p>
            <small className="text-muted-foreground">{n.author}, {formatDate(n.date)}</small>
          </div>
          <ConfirmButton
            variant="ghost"
            size="sm"
            title="Remove this notice?"
            description="It will be removed from the notice board."
            confirmLabel="Remove"
            onConfirm={() => setList(list.filter((x) => x.id !== n.id))}
          >
            Remove
          </ConfirmButton>
        </article>
      ))}
    </SectionCard>
  )
}
