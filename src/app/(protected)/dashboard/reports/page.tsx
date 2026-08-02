import { requireRole } from '@/lib/proxy'
import { getAllowedRoles } from '@/config/nav'
import { getReportsData } from '@/features/reports/actions'
import { PageHeader } from '@/components/dashboard/page-header'
import { Panel } from '@/components/dashboard/panel'
import { StatCard } from '@/components/ui/stat-card'
import { EmptyState } from '@/components/ui/empty-state'
import { ColLabel } from '@/components/marketing/primitives'
import { BarChart3 } from 'lucide-react'

export default async function ReportsPage() {
    await requireRole(getAllowedRoles('/dashboard/reports'))

    const { overview, enrollmentBreakdown, attendanceBreakdown, topCourses } = await getReportsData()

    const attendanceTotal = attendanceBreakdown.present + attendanceBreakdown.absent + attendanceBreakdown.late
    const attendanceRate = attendanceTotal ? Math.round((attendanceBreakdown.present / attendanceTotal) * 100) : 0

    const chartCourses = topCourses.slice(0, 6)
    const maxEnrolment = Math.max(...chartCourses.map(c => c.enrollmentCount), 1)

    return (
        <div className="space-y-8">
            <PageHeader
                eyebrow="Reports & insight"
                title="Where the institution stands."
                description="Retention, results and teaching load read from the same records your staff work in — no overnight sync, no separate export."
            />

            {/* Overview — eight figures, no icons: the numbers are the content */}
            <section>
                <ColLabel className="block mb-3">Platform overview</ColLabel>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    <StatCard size="sm" label="Students" value={overview.totalStudents} />
                    <StatCard size="sm" label="Faculty" value={overview.totalFaculty} />
                    <StatCard size="sm" label="Courses" value={overview.totalCourses} />
                    <StatCard size="sm" label="Departments" value={overview.totalDepartments} />
                    <StatCard size="sm" label="Enrolments" value={overview.totalEnrollments} />
                    <StatCard
                        size="sm"
                        label="Pending"
                        value={overview.pendingEnrollments}
                        tone={overview.pendingEnrollments > 0 ? 'brick' : 'ink'}
                    />
                    <StatCard size="sm" label="Assignments" value={overview.totalAssignments} />
                    <StatCard size="sm" label="Submissions" value={overview.totalSubmissions} />
                </div>
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-2.5">
                <Panel title="Enrolment breakdown" padded>
                    <div className="space-y-3.5">
                        {[
                            { label: 'Approved', value: enrollmentBreakdown.approved, fill: 'bg-good' },
                            { label: 'Pending', value: enrollmentBreakdown.pending, fill: 'bg-warn' },
                            { label: 'Completed', value: enrollmentBreakdown.completed, fill: 'bg-chart-bar' },
                            { label: 'Rejected', value: enrollmentBreakdown.rejected, fill: 'bg-brick' },
                        ].map(item => (
                            <Meter key={item.label} {...item} total={overview.totalEnrollments} />
                        ))}
                    </div>
                </Panel>

                <Panel title="Attendance summary" padded>
                    <div className="flex items-baseline gap-2.5 mb-4">
                        <p className="display-num text-[30px] tabular-nums">{attendanceRate}%</p>
                        <p className="font-data text-[10.5px] text-muted">present overall</p>
                    </div>
                    <div className="space-y-3.5">
                        {[
                            { label: 'Present', value: attendanceBreakdown.present, fill: 'bg-good' },
                            { label: 'Late', value: attendanceBreakdown.late, fill: 'bg-chart-amber' },
                            { label: 'Absent', value: attendanceBreakdown.absent, fill: 'bg-brick' },
                        ].map(item => (
                            <Meter key={item.label} {...item} total={attendanceTotal} />
                        ))}
                    </div>
                </Panel>

                {/* Courses by enrolment — the landing page's bar chart, with the
                    busiest course marked in brick and everything else neutral. */}
                <Panel className="lg:col-span-2" title="Courses by enrolment" padded>
                    {chartCourses.length === 0 ? (
                        <EmptyState icon={BarChart3} title="No course data yet" description="Figures appear once students are enrolled" />
                    ) : (
                        <div className="overflow-x-auto">
                            <div className="min-w-[520px]">
                                <div className="flex items-end gap-[22px] h-[190px] border-b border-rule-strong">
                                    {chartCourses.map((c, i) => {
                                        const isTop = c.enrollmentCount === maxEnrolment
                                        return (
                                            <div key={c.id} className="flex-1 flex flex-col justify-end items-center gap-2 h-full">
                                                <p className={`font-data text-[11px] tabular-nums ${isTop ? 'text-brick font-medium' : 'text-ink-soft'}`}>
                                                    {c.enrollmentCount}
                                                </p>
                                                <div
                                                    className={`w-full max-w-[60px] rounded-t-[4px] animate-grow-y animate-delay-${(i + 1) * 100} ${isTop ? 'bg-brick' : 'bg-chart-bar'}`}
                                                    style={{ height: `${(c.enrollmentCount / maxEnrolment) * 100}%` }}
                                                />
                                            </div>
                                        )
                                    })}
                                </div>
                                <div className="flex gap-[22px] mt-2.5">
                                    {chartCourses.map(c => {
                                        const isTop = c.enrollmentCount === maxEnrolment
                                        return (
                                            <div key={c.id} className="flex-1 min-w-0 text-center">
                                                <p className={`font-data text-[10.5px] truncate ${isTop ? 'text-brick font-medium' : 'text-muted'}`}>
                                                    {c.code}
                                                </p>
                                                <p className="text-[11.5px] leading-[1.45] text-ink-soft truncate mt-1">{c.title}</p>
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>
                        </div>
                    )}
                </Panel>
            </div>
        </div>
    )
}

/** A labelled share of a total. Track is a recessed ground; the fill carries the tone. */
function Meter({ label, value, total, fill }: { label: string; value: number; total: number; fill: string }) {
    const pct = total ? Math.round((value / total) * 100) : 0

    return (
        <div>
            <div className="flex items-baseline justify-between gap-3 mb-1.5">
                <span className="text-[12.5px] text-ink-soft">{label}</span>
                <span className="font-data text-[11px] tabular-nums text-muted">
                    {value} · {pct}%
                </span>
            </div>
            <div className="h-1.5 rounded-full bg-surface-alt overflow-hidden">
                <div className={`h-full rounded-full ${fill}`} style={{ width: `${pct}%` }} />
            </div>
        </div>
    )
}
