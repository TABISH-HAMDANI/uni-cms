import { Badge, type BadgeTone } from './badge'

/* Rejected is the one enrolment state a registrar has to act on, so it
   takes the solid brick fill (src/design-tokens/color.md → Semantic status,
   which is also why there is no red here). */
const STATUS_TONES: Record<string, BadgeTone> = {
    approved: 'good',
    pending: 'warn',
    rejected: 'attention',
    completed: 'info',
}

export function EnrollmentBadge({ status }: { status: string }) {
    return <Badge label={status} tone={STATUS_TONES[status] ?? 'neutral'} />
}
