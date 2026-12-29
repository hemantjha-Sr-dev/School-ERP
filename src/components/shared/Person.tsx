import { Avatar, AvatarFallback } from '@/components/ui/avatar'

export function PersonAvatar({ name }: { name: string }) {
  const initials = name.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase()
  return (
    <Avatar size="sm" aria-hidden="true">
      <AvatarFallback className="bg-accent font-semibold text-accent-foreground">{initials}</AvatarFallback>
    </Avatar>
  )
}

export function Person({ name }: { name: string }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="hidden sm:contents">
        <PersonAvatar name={name} />
      </span>
      <span className="font-medium">{name}</span>
    </div>
  )
}
