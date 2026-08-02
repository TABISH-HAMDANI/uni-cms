import { cn } from '@/lib/utils'

/* ── Tab rail ──────────────────────────────────────────────────
   src/design-tokens/recipes.md → Tabs. A segmented control: the rail
   sits on the recessed ground and the selected chip lifts out of it
   onto a pale card.

   Style only. The chip is used by two different controls — the landing
   page's tour (real <button role="tab">s with roving focus) and the
   users page's role filter (real <Link>s, one URL per filter) — so the
   markup and the keyboard contract belong to the caller. Sharing the
   classes is what keeps the two from drifting; sharing the element
   would force one of them into the wrong semantics.

   The `-mx-1 px-1 pb-1` on the scroller is load-bearing: without it
   `overflow-x-auto` clips the active chip's shadow. */

export function TabRailScroller({ className, children }: { className?: string; children: React.ReactNode }) {
    return <div className={cn('overflow-x-auto -mx-1 px-1 pb-1', className)}>{children}</div>
}

/** The trough. Give it `role="tablist"` only if the chips are real tabs. */
export function TabRail(props: React.HTMLAttributes<HTMLDivElement>) {
    return (
        <div
            {...props}
            className={cn('inline-flex gap-1 rounded-[13px] border border-rule bg-surface-alt p-[5px]', props.className)}
        />
    )
}

/**
 * Chip classes. `border-transparent` when inactive reserves the border box,
 * so a chip does not shift by 1px when it becomes active (elevation.md).
 * The focus ring is restated because `transition-all` on the same element
 * would otherwise animate the global outline in.
 */
export function tabChipClass(active: boolean, className?: string): string {
    return cn(
        'shrink-0 whitespace-nowrap text-[13.5px] font-medium rounded-[9px] px-4 py-2 border transition-all duration-300',
        'focus-visible:outline-2 focus-visible:outline-brick focus-visible:outline-offset-2',
        active
            ? 'bg-surface text-ink border-rule shadow-chip'
            : 'bg-transparent text-muted border-transparent hover:text-ink-soft',
        className,
    )
}
