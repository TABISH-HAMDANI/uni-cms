import { requireRole } from '@/lib/proxy'
import { getAllowedRoles } from '@/config/nav'
import { getAllCourses, getFacultyCourses, getAllCoursesForStudent, getAllEnrollments } from '@/features/courses/actions'
import { EnrollButton } from '@/features/courses/components/EnrollButton'
import { EnrollmentActions } from '@/features/courses/components/EnrollmentActions'
import { PageHeader } from '@/components/dashboard/page-header'
import { Panel } from '@/components/dashboard/panel'
import { EnrollmentBadge } from '@/components/ui/enrollment-badge'
import { EmptyState } from '@/components/ui/empty-state'
import { ErrorBanner } from '@/components/ui/error-banner'
import { TableShell, Thead, Th, Tbody, Tr, Td } from '@/components/ui/data-table'
import { IconBox } from '@/components/ui/icon-box'
import { formatDate } from '@/lib/utils'
import { BookOpen, ClipboardList } from 'lucide-react'

export default async function CoursesPage() {
    const dbUser = await requireRole(getAllowedRoles('/dashboard/courses'))

    const isAdmin = dbUser.role === 'admin'
    const isFaculty = dbUser.role === 'faculty'
    const isStudent = dbUser.role === 'student'

    const [{ data, error }, enrollmentsResult] = await Promise.all([
        isAdmin
            ? getAllCourses()
            : isFaculty
            ? getFacultyCourses(dbUser.id)
            : getAllCoursesForStudent(dbUser.id),
        isAdmin ? getAllEnrollments() : Promise.resolve({ data: [], error: null }),
    ])

    const allEnrollments = enrollmentsResult.data
    const pendingCount = allEnrollments.filter(e => e.status === 'pending').length

    const { title, description } = isStudent
        ? {
            title: 'The catalogue.',
            description: 'Everything on offer this semester. Request a place and your registrar picks it up from here.',
        }
        : isFaculty
        ? {
            title: 'Courses you teach.',
            description: 'The courses assigned to you this semester, with the department and cohort behind each one.',
        }
        : {
            title: 'Every course on the books.',
            description: 'Your whole catalogue in one place, with the faculty member and department responsible for each course.',
        }

    return (
        <div className="space-y-8">
            <PageHeader eyebrow="Courses & enrolment" title={title} description={description} />

            {error && <ErrorBanner message="Failed to load courses." hint="Try refreshing the page." />}

            <Panel title={isStudent ? 'Available courses' : 'Courses'} count={data.length || undefined}>
                {data.length === 0 ? (
                    <EmptyState
                        icon={BookOpen}
                        title="No courses found"
                        description="Courses appear here once your registrar publishes the catalogue"
                    />
                ) : (
                    <TableShell minW="min-w-[760px]">
                        <Thead>
                            <Th>Course</Th>
                            <Th>Code</Th>
                            <Th>Credits</Th>
                            {isAdmin && <Th>Faculty</Th>}
                            {(isAdmin || isFaculty) && <Th>Department</Th>}
                            <Th>Semester</Th>
                            {isStudent && <Th>Enrolment</Th>}
                        </Thead>
                        <Tbody>
                            {data.map(item => (
                                <Tr key={item.id}>
                                    <Td>
                                        <div className="flex items-center gap-3">
                                            <IconBox size="sm">
                                                <BookOpen size={14} strokeWidth={1.6} />
                                            </IconBox>
                                            <div className="min-w-0">
                                                <p className="text-[13px] font-medium">{item.title}</p>
                                                {item.description && (
                                                    <p className="text-[11.5px] leading-[1.45] text-muted mt-[3px] line-clamp-1 max-w-[34ch]">
                                                        {item.description}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    </Td>
                                    <Td variant="data">{item.code}</Td>
                                    <Td variant="data">{item.credits}</Td>
                                    {isAdmin && <Td>{item.faculty?.name ?? '—'}</Td>}
                                    {(isAdmin || isFaculty) && <Td>{item.department?.name ?? '—'}</Td>}
                                    <Td variant="meta">
                                        {item.semester ? `Sem ${item.semester}` : '—'}
                                        {item.academic_year ? ` · ${item.academic_year}` : ''}
                                    </Td>
                                    {isStudent && (
                                        <Td>
                                            {item.enrollmentStatus
                                                ? <EnrollmentBadge status={item.enrollmentStatus} />
                                                : <EnrollButton courseId={item.id} />}
                                        </Td>
                                    )}
                                </Tr>
                            ))}
                        </Tbody>
                    </TableShell>
                )}
            </Panel>

            {/* Enrolment requests — admin only */}
            {isAdmin && (
                <Panel title="Enrolment requests" count={allEnrollments.length || undefined}>
                    {allEnrollments.length === 0 ? (
                        <EmptyState
                            icon={ClipboardList}
                            title="No enrolments yet"
                            description="Student requests land here for approval"
                        />
                    ) : (
                        <>
                            {pendingCount > 0 && (
                                <p className="px-[18px] py-2.5 border-b border-rule-soft font-data text-[10.5px] tracking-[0.06em] uppercase text-brick bg-brick-soft">
                                    {pendingCount} waiting on you
                                </p>
                            )}
                            <TableShell minW="min-w-[720px]">
                                <Thead>
                                    <Th>Student</Th>
                                    <Th>Course</Th>
                                    <Th>Requested</Th>
                                    <Th>Status</Th>
                                    <Th>Actions</Th>
                                </Thead>
                                <Tbody>
                                    {allEnrollments.map(enrollment => (
                                        <Tr key={enrollment.id} marked={enrollment.status === 'pending'}>
                                            <Td>
                                                <p className="text-[13px] font-medium">{enrollment.student?.name ?? '—'}</p>
                                                <p className="font-data text-[10.5px] text-muted mt-[3px]">{enrollment.student?.email ?? ''}</p>
                                            </Td>
                                            <Td>
                                                <p className="text-[13px] font-medium">{enrollment.course?.title ?? '—'}</p>
                                                <p className="font-data text-[10.5px] text-muted mt-[3px]">{enrollment.course?.code ?? ''}</p>
                                            </Td>
                                            <Td variant="meta">{formatDate(enrollment.enrolled_at, 'short')}</Td>
                                            <Td><EnrollmentBadge status={enrollment.status} /></Td>
                                            <Td>
                                                {enrollment.status === 'pending'
                                                    ? <EnrollmentActions enrollmentId={enrollment.id} />
                                                    : <span className="font-data text-[11px] text-muted">—</span>}
                                            </Td>
                                        </Tr>
                                    ))}
                                </Tbody>
                            </TableShell>
                        </>
                    )}
                </Panel>
            )}
        </div>
    )
}
