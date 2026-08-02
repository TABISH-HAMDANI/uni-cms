import Link from 'next/link'
import { ColLabel } from '@/components/marketing/primitives'
import { cn } from '@/lib/utils'

/* ── Panel ─────────────────────────────────────────────────────
   The one container every dashboard block sits in: a 12px hairline
   card with a recessed header strip carrying a <ColLabel> title, an
   optional count, and one quiet link out. Matches the panels on the
   landing page (src/design-tokens/recipes.md → Cards / Split panel).

   `padded` adds the panel body padding. Leave it off for a table or a
   divided row list, which want to meet the panel edge. */

interface PanelProps {
    title: string
    /** Small mono figure beside the title — a row count, usually. */
    count?: number
    /** Quiet "view all" link on the right of the header strip. */
    action?: { label: string; href: string }
    padded?: boolean
    className?: string
    children: React.ReactNode
}

export function Panel({ title, count, action, padded = false, className, children }: PanelProps) {
    return (
        <div className={cn('rounded-xl border border-rule bg-surface overflow-hidden', className)}>
            <div className="flex items-center gap-3 px-[18px] py-3 border-b border-rule bg-surface-alt">
                <ColLabel className="flex-1 min-w-0 truncate">{title}</ColLabel>
                {count != null && (
                    <span className="font-data text-[10.5px] tabular-nums text-muted shrink-0">{count}</span>
                )}
                {action && (
                    <Link
                        href={action.href}
                        className="link-line font-data text-[10.5px] tracking-[0.06em] uppercase font-medium text-brick shrink-0"
                    >
                        {action.label}
                    </Link>
                )}
            </div>
            <div className={padded ? 'p-5 lg:px-5 lg:py-[18px]' : undefined}>{children}</div>
        </div>
    )
}

/** A list of rows inside an unpadded <Panel>, ruled by soft hairlines. */
export function PanelRows({ children }: { children: React.ReactNode }) {
    return <div className="divide-y divide-rule-soft">{children}</div>
}

/** One row of a <PanelRows> list. `align="start"` for rows of wrapping copy. */
export function PanelRow({ align = 'center', className, children }: {
    align?: 'center' | 'start'
    className?: string
    children: React.ReactNode
}) {
    return (
        <div
            className={cn(
                'flex gap-3 px-[18px] py-3 transition-colors duration-300 hover:bg-surface-sub',
                align === 'start' ? 'items-start' : 'items-center',
                className,
            )}
        >
            {children}
        </div>
    )
}
