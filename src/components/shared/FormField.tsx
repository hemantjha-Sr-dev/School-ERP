import { useId, type ComponentProps } from 'react'
import { Input } from '@/components/ui/input'
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select'

type Props = ComponentProps<typeof Input> & { label: string; options?: string[] }

/** Label plus input, or a dropdown when `options` is given. */
export function FormField({ label, options, name, defaultValue, ...input }: Props) {
  const id = useId()
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="text-sm font-medium">{label}</label>
      {options ? (
        <NativeSelect id={id} name={name} defaultValue={defaultValue ?? options[0]} className="w-full">
          {options.map((o) => <NativeSelectOption key={o}>{o}</NativeSelectOption>)}
        </NativeSelect>
      ) : (
        <Input id={id} name={name} defaultValue={defaultValue} required {...input} />
      )}
    </div>
  )
}
