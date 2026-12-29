import { useState, type ReactNode } from 'react'
import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { cn } from '@/lib/utils'

export interface Column<T> {
  header: string
  cell: (row: T) => ReactNode
  sortBy?: (row: T) => string | number
  /** Applied to both the header and body cells. */
  className?: string
}

interface Props<T> {
  columns: Column<T>[]
  rows: T[]
  rowKey: (row: T) => string
  empty?: string
}

export function DataTable<T>({ columns, rows, rowKey, empty = 'Nothing found. Try a different search.' }: Props<T>) {
  const [sort, setSort] = useState<{ header: string; dir: 1 | -1 } | null>(null)

  const sortKey = columns.find((c) => c.header === sort?.header)?.sortBy
  const sorted =
    sort && sortKey
      ? [...rows].sort((a, b) => {
          const x = sortKey(a)
          const y = sortKey(b)
          return sort.dir * (typeof x === 'number' ? x - (y as number) : x.localeCompare(y as string))
        })
      : rows

  return (
    <Table>
      <TableHeader className="bg-muted/50">
        <TableRow>
          {columns.map((c) => {
            const active = sort?.header === c.header ? sort.dir : null
            const Icon = active === 1 ? ArrowUp : active === -1 ? ArrowDown : ArrowUpDown
            return (
              <TableHead key={c.header} className={cn('px-4 text-xs text-muted-foreground', c.className)}>
                {c.sortBy ? (
                  <button
                    className="inline-flex items-center gap-1"
                    onClick={() => setSort({ header: c.header, dir: active === 1 ? -1 : 1 })}
                  >
                    {c.header} <Icon className="size-3" />
                  </button>
                ) : (
                  c.header
                )}
              </TableHead>
            )
          })}
        </TableRow>
      </TableHeader>
      <TableBody>
        {sorted.map((row) => (
          <TableRow key={rowKey(row)}>
            {columns.map((c) => (
              <TableCell key={c.header} className={cn('px-4', c.className)}>
                {c.cell(row)}
              </TableCell>
            ))}
          </TableRow>
        ))}
        {sorted.length === 0 && (
          <TableRow>
            <TableCell colSpan={columns.length} className="px-4 text-muted-foreground">{empty}</TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  )
}
