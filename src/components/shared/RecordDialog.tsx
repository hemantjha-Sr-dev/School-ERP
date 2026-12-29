import { useState, type FormEvent } from 'react'
import { FormField } from '@/components/shared/FormField'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'

export interface Field<T> {
  key: keyof T & string
  label: string
  type?: 'text' | 'number' | 'date' | 'time' | 'tel'
  options?: string[]
}

interface Props<T> {
  title: string
  fields: Field<T>[]
  /** The record being edited, or null for a new one. */
  record: T | null
  onClose: () => void
  /** Return an error message to keep the dialog open. */
  onSave: (values: Record<string, string | number>) => string | null
}

export function RecordDialog<T>({ title, fields, record, onClose, onSave }: Props<T>) {
  const [error, setError] = useState<string | null>(null)

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const values = Object.fromEntries(
      fields.map((f) => {
        const raw = String(data.get(f.key)).trim()
        return [f.key, f.type === 'number' ? Number(raw) : raw]
      }),
    )
    const problem = onSave(values)
    if (problem) setError(problem)
    else onClose()
  }

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>Fill in all the fields and press Save.</DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="grid gap-3">
          <div className="grid gap-3 sm:grid-cols-2">
            {fields.map((f) => (
              <FormField
                key={f.key}
                name={f.key}
                label={f.label}
                options={f.options}
                type={f.type ?? 'text'}
                defaultValue={record ? String(record[f.key]) : undefined}
                min={f.type === 'number' ? 1 : undefined}
                pattern={f.type === 'tel' ? '[0-9]{10}' : undefined}
                title={f.type === 'tel' ? '10 digit number' : undefined}
              />
            ))}
          </div>
          {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
            <Button type="submit">Save</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
