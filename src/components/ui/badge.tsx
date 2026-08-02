import { cn } from '@/lib/utils'

/* ── Status badge ──────────────────────────────────────────────
   src/design-tokens/recipes.md → Status badges. A soft ground with a
   matching hairline for ordinary states, and a solid brick fill only
   for the one state that needs acting on. Never a stock Tailwind
   colour — the tone names below are the whole vocabulary. */

export type BadgeTone =
    /** Present, approved, passing */
    | 'good'
    /** Late, pending, caution */
    | 'warn'
    /** The one state that needs acting on — solid fill, used sparingly */
    | 'attention'
    /** Finished / informational, carries no judgement */
    | 'info'
    /** No status at all */
    | 'neutral'

const TONE: Record<BadgeTone, string> = {
    good: 'bg-good-soft text-good border-good-line',
    warn: 'bg-warn-soft text-warn border-warn-line',
    attention: 'bg-brick text-btn-ink border-brick',
    info: 'bg-surface-alt text-ink-soft border-rule-strong',
    neutral: 'bg-surface-alt text-muted border-rule',
}

const SIZE = {
    sm: 'text-[10px] px-2 py-[2px]',
    md: 'text-[11px] px-2.5 py-[3px]',
} as const

interface BadgeProps {
    label: string
    tone?: BadgeTone
    size?: keyof typeof SIZE
    hideBelowSm?: boolean
    className?: string
}

export function Badge({ label, tone = 'neutral', size = 'md', hideBelowSm = false, className }: BadgeProps) {
    return (
        <span
            className={cn(
                hideBelowSm ? 'hidden sm:inline-flex' : 'inline-flex',
                'items-center capitalize font-medium rounded-full border whitespace-nowrap',
                SIZE[size],
                TONE[tone],
                className,
            )}
        >
            {label}
        </span>
    )
}
