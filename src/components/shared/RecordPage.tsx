import { useState, type ReactNode } from 'react'
import { Pencil, Plus, Trash2 } from 'lucide-react'
import { ConfirmButton } from '@/components/shared/ConfirmButton'
import { DataTable, type Column } from '@/components/shared/DataTable'
import { RecordDialog, type Field } from '@/components/shared/RecordDialog'
import { SectionCard } from '@/components/shared/SectionCard'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

interface Props<T> {
  title: string
  noun: string
  items: T[]
  onChange: (items: T[]) => void
  fields: Field<T>[]
  columns: Column<T>[]
  searchText: (item: T) => string
  nameOf: (item: T) => string
  validate?: (item: T, others: T[]) => string | null
  filters?: ReactNode
  visible?: (item: T) => boolean
}

/** List, search, add, edit and remove for any kind of record. */
export function RecordPage<T extends { id: string }>({
  title, noun, items, onChange, fields, columns, searchText, nameOf, validate, filters, visible,
}: Props<T>) {
  const [query, setQuery] = useState('')
  const [editing, setEditing] = useState<T | 'new' | null>(null)

  const q = query.trim().toLowerCase()
  const rows = items.filter((i) => (!visible || visible(i)) && searchText(i).toLowerCase().includes(q))
  const current = editing === 'new' ? null : editing

  const save = (values: Record<string, string | number>) => {
    const item = { ...current, ...values, id: current?.id ?? crypto.randomUUID() } as T
    const problem = validate?.(item, items.filter((i) => i.id !== item.id))
    if (problem) return problem
    onChange(current ? items.map((i) => (i.id === item.id ? item : i)) : [item, ...items])
    return null
  }

  const actions: Column<T> = {
    header: 'Actions',
    className: 'text-right',
    cell: (item) => (
      <div className="flex justify-end gap-1">
        <Button variant="ghost" size="icon-sm" aria-label={`Edit ${nameOf(item)}`} onClick={() => setEditing(item)}>
          <Pencil />
        </Button>
        <ConfirmButton
          variant="ghost"
          size="icon-sm"
          aria-label={`Remove ${nameOf(item)}`}
          title={`Remove this ${noun}?`}
          description={`${nameOf(item)} will be removed. This cannot be undone.`}
          confirmLabel="Remove"
          onConfirm={() => onChange(items.filter((i) => i.id !== item.id))}
        >
          <Trash2 />
        </ConfirmButton>
      </div>
    ),
  }

  return (
    <SectionCard
      flush
      title={`${title} (${rows.length})`}
      action={
        <div className="flex w-full flex-wrap gap-2 sm:w-auto">
          {filters}
          <Input
            className="min-w-40 flex-1 sm:w-64"
            placeholder="Search"
            aria-label={`Search ${title}`}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <Button onClick={() => setEditing('new')}>
            <Plus /> Add {noun}
          </Button>
        </div>
      }
    >
      <DataTable rows={rows} rowKey={(r) => r.id} columns={[...columns, actions]} />
      {editing && (
        <RecordDialog
          title={current ? `Edit ${noun}` : `Add ${noun}`}
          fields={fields}
          record={current}
          onSave={save}
          onClose={() => setEditing(null)}
        />
      )}
    </SectionCard>
  )
}
