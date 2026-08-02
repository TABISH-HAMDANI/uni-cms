import type { LucideIcon } from 'lucide-react'

/* Empty states take a lucide icon in a hairline tile — never an emoji,
   which would introduce a fifth type face and a palette of its own. */
export function EmptyState({ icon: Icon, title, description }: {
    icon?: LucideIcon
    title: string
    description?: string
}) {
    return (
        <div className="px-6 py-14 text-center">
            {Icon && (
                <span className="mx-auto mb-4 grid place-items-center w-11 h-11 rounded-lg border border-rule bg-surface-sub">
                    <Icon size={18} strokeWidth={1.5} className="text-muted" />
                </span>
            )}
            <p className="text-[14.5px] font-medium text-ink">{title}</p>
            {description && (
                <p className="text-[12.5px] leading-[1.5] text-muted mt-1.5 max-w-[44ch] mx-auto">{description}</p>
            )}
        </div>
    )
}
