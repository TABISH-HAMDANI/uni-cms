import { Eyebrow } from '@/components/marketing/primitives'

/* ── Page header ───────────────────────────────────────────────
   Every dashboard page opens the same way the landing page opens a
   section: a brick eyebrow, a Newsreader heading, one line of lead
   copy, and the page's actions on the right. One component so the
   type sizes and the rhythm below the rule cannot drift page to page. */

interface PageHeaderProps {
    /** The module this page belongs to — the brick kicker above the title. */
    eyebrow?: string
    title: string
    description?: string
    /** Primary/secondary actions, right-aligned from `sm` up. */
    actions?: React.ReactNode
}

export function PageHeader({ eyebrow, title, description, actions }: PageHeaderProps) {
    return (
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 pb-6 border-b border-rule">
            <div className="min-w-0">
                {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
                <h1 className="display text-[1.75rem] lg:text-[32px]">{title}</h1>
                {description && (
                    <p className="text-[14.5px] leading-[1.6] text-ink-soft mt-2.5 max-w-[68ch]">{description}</p>
                )}
            </div>
            {actions && <div className="flex flex-wrap items-center gap-2.5 shrink-0">{actions}</div>}
        </div>
    )
}
