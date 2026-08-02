import { requireRole } from '@/lib/proxy'
import { getAllowedRoles } from '@/config/nav'
import { getFacultyAssignments, getStudentAssignments, getAllAssignments } from '@/features/assignments/actions'
import { getFacultyCourses, getAllCourses } from '@/features/courses/actions'
import { CreateAssignmentForm } from '@/features/assignments/components/CreateAssignmentForm'
import { PageHeader } from '@/components/dashboard/page-header'
import { EmptyState } from '@/components/ui/empty-state'
import { ErrorBanner } from '@/components/ui/error-banner'
import { AssignmentStatusBadge } from '@/components/ui/assignment-status-badge'
import { ColLabel } from '@/components/marketing/primitives'
import { RuleField, RuleFieldItem, Card } from '@/components/ui/rule-field'
import { formatDate } from '@/lib/utils'
import { ClipboardList } from 'lucide-react'

export default async function AssignmentsPage() {
    const dbUser = await requireRole(getAllowedRoles('/dashboard/assignments'))
    const isAdmin = dbUser.role === 'admin' || dbUser.role === 'platform_admin'
    const isFaculty = dbUser.role === 'faculty'
    const canManage = isAdmin || isFaculty

    const [{ data, error }, coursesResult] = await Promise.all([
        isAdmin ? getAllAssignments() :
        isFaculty ? getFacultyAssignments(dbUser.id) :
        getStudentAssignments(dbUser.id),
        isAdmin ? getAllCourses() :
        isFaculty ? getFacultyCourses(dbUser.id) :
        Promise.resolve({ data: [], error: null }),
    ])

    const courses = coursesResult.data

    return (
        <div className="space-y-8">
            <PageHeader
                eyebrow="Assignments & grading"
                title={canManage ? 'Work set, work returned.' : 'What you owe, and when.'}
                description={canManage
                    ? 'Every piece of work you have set, with how many submissions are in and what is still waiting to be marked.'
                    : 'Every assignment across your enrolled courses, with your submission status and released grades.'}
                actions={canManage ? <CreateAssignmentForm courses={courses} /> : undefined}
            />

            {error && <ErrorBanner message="Failed to load assignments." hint="Try refreshing the page." />}

            {data.length === 0 ? (
                <Card>
                    <EmptyState
                        icon={ClipboardList}
                        title="No assignments yet"
                        description={canManage
                            ? 'Set your first piece of work for one of your courses'
                            : 'Work set by your lecturers appears here'}
                    />
                </Card>
            ) : (
                <RuleField>
                    {data.map(a => {
                        const course = a.course
                        const submission = a.submissions?.[0] ?? null
                        const isOverdue = new Date(a.due_date) < new Date() && !submission?.id
                        const submissionCount = a.submissions.filter(Boolean).length
                        const grade = submission?.grades?.[0]

                        return (
                            <RuleFieldItem key={a.id}>
                                <div className="flex items-start justify-between gap-4 flex-wrap">
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2.5 flex-wrap">
                                            <h2 className="text-[15px] font-semibold tracking-[-0.01em]">{a.title}</h2>
                                            {canManage
                                                ? (
                                                    <span className="font-data text-[10.5px] text-muted tabular-nums">
                                                        {submissionCount} submission{submissionCount !== 1 ? 's' : ''}
                                                    </span>
                                                )
                                                : <AssignmentStatusBadge submitted={!!submission?.id} overdue={isOverdue} />}
                                        </div>

                                        <p className="font-data text-[10.5px] text-muted mt-2">
                                            {course?.title} · {course?.code} · {a.total_marks} marks
                                        </p>

                                        {a.description && (
                                            <p className="text-[13px] leading-[1.55] text-ink-soft mt-2.5 max-w-[76ch] line-clamp-2">
                                                {a.description}
                                            </p>
                                        )}

                                        {!canManage && grade && (
                                            <p className="inline-flex items-center gap-2 mt-3 rounded-md border border-good-line bg-good-soft px-2.5 py-1 text-[11.5px] font-medium text-good">
                                                {grade.marks}/{a.total_marks} · {grade.grade}
                                            </p>
                                        )}
                                    </div>

                                    <div className="shrink-0 sm:text-right">
                                        <ColLabel className="block">Due</ColLabel>
                                        <p className={`font-data text-[11.5px] tabular-nums mt-1.5 ${isOverdue ? 'text-brick font-medium' : 'text-ink-soft'}`}>
                                            {formatDate(a.due_date, 'short')}
                                        </p>
                                    </div>
                                </div>
                            </RuleFieldItem>
                        )
                    })}
                </RuleField>
            )}
        </div>
    )
}
