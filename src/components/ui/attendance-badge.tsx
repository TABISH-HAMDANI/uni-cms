import { Badge, type BadgeTone } from './badge'
import type { AttendanceStatus } from '@/types'

/* An unexplained absence is the state the landing page draws in brick —
   the same reading applies here. */
const ATTENDANCE_TONES: Record<AttendanceStatus, BadgeTone> = {
    present: 'good',
    late: 'warn',
    absent: 'attention',
}

export function AttendanceBadge({ status }: { status: AttendanceStatus }) {
    return <Badge label={status} tone={ATTENDANCE_TONES[status] ?? 'neutral'} />
}
