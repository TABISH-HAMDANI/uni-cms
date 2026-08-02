import { cn } from '@/lib/utils'

/* ── Rule field ────────────────────────────────────────────────
   src/design-tokens/elevation.md → .rule-field. A grid whose 1px gaps
   *are* the rules: the container paints --rule, each cell paints its own
   ground on top, and the gaps show through as one continuous ruled frame.
   Cleaner than per-cell borders, which double up at every seam.

   Four dashboard pages had re-typed this wrapper — two as a column of
   records (announcements, assignments) and two as a card grid
   (departments, universities) — along with the plain bordered card each
   of them falls back to when the list is empty. Both shapes live here.

   Every child must paint its own background, or the rule colour shows
   through the whole cell. `overflow-hidden` is required to clip the
   cells to the radius. */

interface RuleFieldProps {
    /** `column` = a stack of records. `grid` = the responsive card grid. */
    layout?: 'column' | 'grid'
    className?: string
    children: React.ReactNode
}

const LAYOUT = {
    column: 'flex flex-col',
    grid: 'grid sm:grid-cols-2 xl:grid-cols-3',
} as const

export function RuleField({ layout = 'column', className, children }: RuleFieldProps) {
    return (
        <div className={cn('rule-field border border-rule rounded-xl overflow-hidden', LAYOUT[layout], className)}>
            {children}
        </div>
    )
}

/** One cell of a <RuleField>. Paints its own ground, as the field requires. */
export function RuleFieldItem({ className, children }: { className?: string; children: React.ReactNode }) {
    return (
        <article className={cn('group bg-surface px-5 py-[18px] hover:bg-surface-sub transition-colors duration-300', className)}>
            {children}
        </article>
    )
}

/**
 * The plain hairline card a rule field collapses to when it has nothing to
 * show — the frame stays, so an empty page keeps the same silhouette as a
 * full one instead of losing its structure.
 */
export function Card({ className, children }: { className?: string; children: React.ReactNode }) {
    return <div className={cn('rounded-xl border border-rule bg-surface', className)}>{children}</div>
}
