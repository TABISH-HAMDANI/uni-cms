import { ColLabel } from '@/components/marketing/primitives'
import { cn } from '@/lib/utils'

/* ── Figure card ───────────────────────────────────────────────
   The landing page's statistic treatment: a small-caps mono label above
   a serif figure, on a hairline card. No icon tile and no coloured
   ground — the number is the content, and colour is reserved for the
   one figure worth acting on (`tone="brick"`). */

const SIZE = {
    sm: { box: 'px-[13px] py-3', value: 'text-[22px]' },
    md: { box: 'px-[18px] py-4', value: 'text-[28px] sm:text-[30px]' },
} as const

interface StatCardProps {
    label: string
    value: string | number
    /** Supporting line under the figure — what it counts, or over what period. */
    caption?: string
    /** `brick` marks the figure that needs acting on. Use it on at most one card per row. */
    tone?: 'ink' | 'brick'
    size?: keyof typeof SIZE
}

export function StatCard({ label, value, caption, tone = 'ink', size = 'md' }: StatCardProps) {
    const s = SIZE[size]

    return (
        <div className={cn('rounded-xl border border-rule bg-surface min-w-0', s.box)}>
            <ColLabel className="block truncate">{label}</ColLabel>
            <p
                className={cn(
                    'display-num tabular-nums mt-1.5',
                    s.value,
                    tone === 'brick' ? 'text-brick' : 'text-ink',
                )}
            >
                {value}
            </p>
            {caption && (
                <p className="font-data text-[10.5px] leading-[1.45] text-muted mt-2 truncate">{caption}</p>
            )}
        </div>
    )
}
