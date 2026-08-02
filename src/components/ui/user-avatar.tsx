import { cn } from '@/lib/utils'

/* Initials on a hairline disc. No gradient — the system has none, and a
   gradient here would be a second accent competing with brick. */

const SIZE = {
    sm: 'w-7 h-7 text-[9.5px]',
    md: 'w-8 h-8 text-[10px]',
    lg: 'w-10 h-10 text-[11.5px]',
    xl: 'w-14 h-14 text-[15px]',
} as const

export function UserAvatar({ name, size = 'md' }: { name: string; size?: keyof typeof SIZE }) {
    const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)

    return (
        <span
            className={cn(
                'grid place-items-center shrink-0 rounded-full border border-rule bg-surface-alt',
                'font-data tracking-[0.04em] text-ink-soft',
                SIZE[size],
            )}
            aria-hidden="true"
        >
            {initials}
        </span>
    )
}
