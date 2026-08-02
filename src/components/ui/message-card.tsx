import { cn } from '@/lib/utils'

/* ── Message card ──────────────────────────────────────────────
   The full-page notice behind every dead end: 500, 403, and the
   dashboard's own error boundary. All three were separate copies of
   the same card and had drifted — the heading was 32px, 34px and 36px
   on the three pages, the padding `sm:p-10` on two and `sm:p-11` on
   the third, and the grid wash was missing from one. One component so
   a fourth dead end cannot introduce a fourth size.

   Composed from src/design-tokens/recipes.md → Cards (the closing-CTA
   panel) and Buttons. The caller supplies its own page wrapper, since
   a global error boundary renders its own <body> and the dashboard
   boundary sits inside the app shell. */

interface MessageCardProps {
    /** Hairline tile at the top. `warn` for recoverable, `brick` for refused. */
    tone?: 'brick' | 'warn'
    icon: React.ReactNode
    /** Mono kicker — "403 — Not your records". */
    eyebrow: string
    title: string
    /** Rendered as <h1>; the dashboard boundary passes 'h2', since the
     *  page it replaces already sits under the shell's heading order. */
    as?: 'h1' | 'h2'
    children: React.ReactNode
    /** Error digest, or any other mono reference line. */
    reference?: string
    /** The action row — buttons and links, primary first. */
    actions: React.ReactNode
}

const TONE = {
    brick: 'border-brick-line bg-brick-soft text-brick',
    warn: 'border-warn-line bg-warn-soft text-warn',
} as const

export function MessageCard({
    tone = 'brick',
    icon,
    eyebrow,
    title,
    as: Heading = 'h1',
    children,
    reference,
    actions,
}: MessageCardProps) {
    return (
        <div className="relative w-full max-w-[560px] rounded-[14px] border border-rule bg-surface overflow-hidden p-7 sm:p-10">
            <div className="absolute inset-0 bg-grid-panel pointer-events-none" aria-hidden="true" />
            <div className="relative">
                <span className={cn('grid place-items-center w-11 h-11 rounded-lg border', TONE[tone])}>
                    {icon}
                </span>

                <p className="font-data text-[10.5px] tracking-[0.16em] uppercase text-brick mt-6">
                    {eyebrow}
                </p>

                <Heading className="display text-[2rem] lg:text-[34px] mt-3.5">{title}</Heading>

                <p className="text-[15px] leading-[1.6] text-ink-soft mt-4 max-w-[54ch]">{children}</p>

                {reference && (
                    <p className="font-data text-[11px] text-muted mt-3.5">Reference: {reference}</p>
                )}

                <div className="flex flex-col sm:flex-row gap-2.5 mt-7">{actions}</div>
            </div>
        </div>
    )
}
