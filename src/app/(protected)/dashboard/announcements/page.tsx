import { requireRole } from '@/lib/proxy'
import { getAllowedRoles } from '@/config/nav'
import { getAnnouncements } from '@/features/announcements/actions'
import { ROLE_LABELS } from '@/types'
import { PageHeader } from '@/components/dashboard/page-header'
import { EmptyState } from '@/components/ui/empty-state'
import { ErrorBanner } from '@/components/ui/error-banner'
import { Badge } from '@/components/ui/badge'
import { ColLabel } from '@/components/marketing/primitives'
import { RuleField, RuleFieldItem, Card } from '@/components/ui/rule-field'
import { formatDate } from '@/lib/utils'
import { Megaphone } from 'lucide-react'

const TARGET_ROLE_LABELS: Record<string, string> = {
    all: 'Everyone',
    student: 'Students',
    faculty: 'Faculty',
    admin: 'Admins',
}

export default async function AnnouncementsPage() {
    const dbUser = await requireRole(getAllowedRoles('/dashboard/announcements'))
    const canCreate = dbUser.role === 'admin'

    const { data: announcements, error } = await getAnnouncements()

    return (
        <div className="space-y-8">
            <PageHeader
                eyebrow="Announcements"
                title="What the campus needs to know."
                description={canCreate
                    ? 'Everything posted to your university, and exactly who each notice went to.'
                    : `Notices addressed to you as ${ROLE_LABELS[dbUser.role]}, newest first.`}
            />

            {error && <ErrorBanner message="Failed to load announcements." hint="Try refreshing the page." />}

            {announcements.length === 0 ? (
                <Card>
                    <EmptyState
                        icon={Megaphone}
                        title="No announcements yet"
                        description="Notices posted by your university appear here"
                    />
                </Card>
            ) : (
                /* 1px gaps over a tinted ground: every notice reads as part of
                   one ruled record rather than a stack of loose cards. */
                <RuleField>
                    {announcements.map(a => (
                        <RuleFieldItem key={a.id}>
                            <div className="flex items-start justify-between gap-4 flex-wrap">
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2.5 flex-wrap">
                                        <h2 className="text-[15px] font-semibold tracking-[-0.01em]">{a.title}</h2>
                                        <Badge
                                            label={TARGET_ROLE_LABELS[a.target_role] ?? a.target_role}
                                            tone="info"
                                            size="sm"
                                        />
                                    </div>
                                    <p className="text-[13.5px] leading-[1.6] text-ink-soft mt-2.5 max-w-[76ch]">{a.content}</p>
                                </div>
                                <div className="shrink-0 sm:text-right">
                                    <ColLabel className="block">{formatDate(a.created_at, 'long')}</ColLabel>
                                    {a.author?.name && (
                                        <p className="font-data text-[10.5px] text-muted mt-1.5">by {a.author.name}</p>
                                    )}
                                </div>
                            </div>
                        </RuleFieldItem>
                    ))}
                </RuleField>
            )}
        </div>
    )
}
