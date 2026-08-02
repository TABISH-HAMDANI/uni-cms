import { ROLE_LABELS, ROLE_DOT_COLORS } from '@/types'
import { cn } from '@/lib/utils'

/* ── Role chip ─────────────────────────────────────────────────
   A mono label with one coloured dot — the same device the landing
   page uses to tell three tenants apart (the security panel in
   app/page.tsx). A role is an identity, not a status, so it never
   borrows a status ground: only the dot carries the colour. */

const SIZE = {
    sm: 'text-[9.5px] tracking-[0.11em] px-[7px] py-[2px] gap-1.5',
    md: 'text-[10px] tracking-[0.1em] px-2 py-[3px] gap-[7px]',
} as const

interface RoleBadgeProps {
    role: string
    size?: keyof typeof SIZE
    hideBelowSm?: boolean
    className?: string
}

export function RoleBadge({ role, size = 'md', hideBelowSm = false, className }: RoleBadgeProps) {
    const dot = ROLE_DOT_COLORS[role as keyof typeof ROLE_DOT_COLORS] ?? 'bg-muted'
    const label = ROLE_LABELS[role as keyof typeof ROLE_LABELS] ?? role

    return (
        <span
            className={cn(
                hideBelowSm ? 'hidden sm:inline-flex' : 'inline-flex',
                'items-center font-data uppercase text-ink-soft border border-rule-strong rounded-full whitespace-nowrap',
                SIZE[size],
                className,
            )}
        >
            <span className={cn('w-[5px] h-[5px] rounded-full shrink-0', dot)} aria-hidden="true" />
            {label}
        </span>
    )
}
