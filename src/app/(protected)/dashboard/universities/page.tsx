import { requireRole } from '@/lib/proxy'
import { getAllowedRoles } from '@/config/nav'
import { getUniversityStats } from '@/features/universities/actions'
import { CreateUniversityForm } from '@/features/universities/components/CreateUniversityForm'
import { PageHeader } from '@/components/dashboard/page-header'
import { EmptyState } from '@/components/ui/empty-state'
import { ErrorBanner } from '@/components/ui/error-banner'
import { ColLabel } from '@/components/marketing/primitives'
import { RuleField, RuleFieldItem, Card } from '@/components/ui/rule-field'
import { Globe2 } from 'lucide-react'

export default async function UniversitiesPage() {
    await requireRole(getAllowedRoles('/dashboard/universities'))

    const { data: universities, error } = await getUniversityStats()

    return (
        <div className="space-y-8">
            <PageHeader
                eyebrow="Tenants"
                title="Every institution on the platform."
                description="Each university keeps its records in its own space — separate from every other institution, and visible only to the people it chooses."
                actions={<CreateUniversityForm />}
            />

            {error && <ErrorBanner message="Failed to load universities." hint="Try refreshing the page." />}

            {universities.length === 0 ? (
                <Card>
                    <EmptyState
                        icon={Globe2}
                        title="No universities yet"
                        description="Add your first institution to get started"
                    />
                </Card>
            ) : (
                <RuleField layout="grid">
                    {universities.map(u => (
                        <RuleFieldItem key={u.id}>
                            <div className="flex items-start justify-between gap-3">
                                <div className="min-w-0">
                                    <h2 className="text-[15px] font-semibold tracking-[-0.01em] truncate">{u.name}</h2>
                                    <p className="font-data text-[10.5px] text-muted truncate mt-1.5">@{u.domain}</p>
                                </div>
                                <span className="font-data text-[10px] text-ink-soft border border-rule-strong rounded px-[7px] py-[3px] shrink-0">
                                    {u.slug}
                                </span>
                            </div>

                            <div className="flex items-end gap-8 pt-3.5 mt-3.5 border-t border-rule-soft">
                                <div>
                                    <ColLabel className="block">Users</ColLabel>
                                    <p className="display-num text-[22px] tabular-nums mt-1">{u.userCount}</p>
                                </div>
                                <div>
                                    <ColLabel className="block">Courses</ColLabel>
                                    <p className="display-num text-[22px] tabular-nums mt-1">{u.courseCount}</p>
                                </div>
                            </div>
                        </RuleFieldItem>
                    ))}
                </RuleField>
            )}
        </div>
    )
}
