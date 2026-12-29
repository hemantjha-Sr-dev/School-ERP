import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select'
import { classes } from '@/data'

export function ClassSelect({ value, onChange, allowAll }: { value: string; onChange: (v: string) => void; allowAll?: boolean }) {
  return (
    <NativeSelect aria-label="Class" value={value} onChange={(e) => onChange(e.target.value)}>
      {allowAll && <NativeSelectOption value="">All classes</NativeSelectOption>}
      {classes.map((c) => <NativeSelectOption key={c}>{c}</NativeSelectOption>)}
    </NativeSelect>
  )
}
