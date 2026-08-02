import { Badge } from './badge'

export function AssignmentStatusBadge({ submitted, overdue }: { submitted: boolean; overdue: boolean }) {
    if (submitted) return <Badge label="Submitted" tone="good" />
    if (overdue) return <Badge label="Overdue" tone="attention" />
    return <Badge label="Pending" tone="warn" />
}
