import { requireRole } from '@/lib/proxy'
import { getAllowedRoles } from '@/config/nav'
import { getDepartments } from '@/features/departments/actions'
import { PageHeader } from '@/components/dashboard/page-header'
import { EmptyState } from '@/components/ui/empty-state'
import { ErrorBanner } from '@/components/ui/error-banner'
import { ColLabel } from '@/components/marketing/primitives'
import { RuleField, RuleFieldItem, Card } from '@/components/ui/rule-field'
import { formatDate } from '@/lib/utils'
import { Building2 } from 'lucide-react'

export default async function DepartmentsPage() {
    await requireRole(getAllowedRoles('/dashboard/departments'))

    const { data: departments, error } = await getDepartments()

    return (
        <div className="space-y-8">
            <PageHeader
                eyebrow="Departments & people"
                title="How your institution reports."
                description="Mirror the structure your university actually runs on — every course, lecturer and student hangs off one of these."
            />

            {error && <ErrorBanner message="Failed to load departments." hint="Try refreshing the page." />}

            {departments.length === 0 ? (
                <Card>
                    <EmptyState
                        icon={Building2}
                        title="No departments yet"
                        description="Departments appear here once your registrar creates them"
                    />
                </Card>
            ) : (
                /* One hairline field, as on the landing page's module grid:
                   shared frame, 1px gaps, each cell painting its own ground. */
                <RuleField layout="grid">
                    {departments.map(dept => (
                        <RuleFieldItem key={dept.id}>
                            <div className="flex items-start justify-between gap-3">
                                <Building2 size={22} strokeWidth={1.4} className="text-ink-soft shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5" />
                                <span className="font-data text-[10px] text-muted">{dept.code}</span>
                            </div>
                            <h2 className="text-[15px] font-semibold tracking-[-0.01em] mt-3.5">{dept.name}</h2>
                            <ColLabel className="block mt-2.5">
                                Created {formatDate(dept.created_at, 'short')}
                            </ColLabel>
                        </RuleFieldItem>
                    ))}
                </RuleField>
            )}
        </div>
    )
}
