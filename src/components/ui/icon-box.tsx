import { cn } from '@/lib/utils'

/* A hairline tile for one lucide glyph. Lift comes from the ground tiers
   and the 1px rule, not from a coloured fill — `tone="brick"` is the
   accent case and should stay rare. */

const SIZE = {
    sm: 'w-7 h-7 rounded-md',
    md: 'w-9 h-9 rounded-lg',
    ml: 'w-10 h-10 rounded-lg',
    lg: 'w-11 h-11 rounded-lg',
} as const

const TONE = {
    neutral: 'border-rule bg-surface-sub text-ink-soft',
    brick: 'border-brick-line bg-brick-soft text-brick',
} as const

interface IconBoxProps {
    size?: keyof typeof SIZE
    tone?: keyof typeof TONE
    children: React.ReactNode
}

export function IconBox({ size = 'md', tone = 'neutral', children }: IconBoxProps) {
    return (
        <span className={cn('grid place-items-center shrink-0 border', SIZE[size], TONE[tone])}>
            {children}
        </span>
    )
}
