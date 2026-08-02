import { ColLabel } from '@/components/marketing/primitives'
import { cn } from '@/lib/utils'

/* ── Data table ────────────────────────────────────────────────
   src/design-tokens/recipes.md → Data tables. Header cells are
   `font-normal` with a <ColLabel> inside — the small-caps mono label
   *is* the emphasis, so bold would double it. Numeric cells are
   `font-data tabular-nums` so columns align between rows.

   Always wrap in `overflow-x-auto` with a `min-w-[…]` floor, so a wide
   table scrolls inside itself and the page body never scrolls sideways.
   `minW` takes a literal class string so Tailwind can see it at build
   time — e.g. <TableShell minW="min-w-[760px]">. */

export function TableShell({ minW = 'min-w-[560px]', children }: { minW?: string; children: React.ReactNode }) {
    return (
        <div className="overflow-x-auto">
            <table className={cn('w-full text-left border-collapse', minW)}>{children}</table>
        </div>
    )
}

export function Thead({ children }: { children: React.ReactNode }) {
    return (
        <thead>
            <tr className="bg-surface-alt">{children}</tr>
        </thead>
    )
}

export function Th({ children, align = 'left' }: { children?: React.ReactNode; align?: 'left' | 'right' }) {
    return (
        <th className={cn('font-normal px-[18px] py-2.5 border-b border-rule whitespace-nowrap', align === 'right' ? 'text-right' : 'text-left')}>
            <ColLabel>{children}</ColLabel>
        </th>
    )
}

export function Tbody({ children }: { children: React.ReactNode }) {
    return <tbody>{children}</tbody>
}

/**
 * `marked` draws the attention row: an inset 2px brick edge rather than a
 * border, so the row does not shift by 2px when it becomes active.
 */
export function Tr({ children, marked = false }: { children: React.ReactNode; marked?: boolean }) {
    return (
        <tr
            className={cn(
                'border-b border-rule-soft last:border-b-0 transition-colors duration-300',
                marked ? 'bg-surface shadow-marker' : 'hover:bg-surface-sub',
            )}
        >
            {children}
        </tr>
    )
}

const VARIANT = {
    text: 'text-[13px] text-ink',
    data: 'font-data text-[12px] tabular-nums text-ink-soft',
    meta: 'font-data text-[11px] text-muted',
} as const

export function Td({ children, variant = 'text', align = 'left', className }: {
    children?: React.ReactNode
    /** `data` = mono tabular figures, IDs and codes. `meta` = muted secondary copy. */
    variant?: keyof typeof VARIANT
    align?: 'left' | 'right'
    className?: string
}) {
    return (
        <td
            className={cn(
                'px-[18px] py-[11px] align-middle',
                VARIANT[variant],
                align === 'right' && 'text-right',
                className,
            )}
        >
            {children}
        </td>
    )
}
