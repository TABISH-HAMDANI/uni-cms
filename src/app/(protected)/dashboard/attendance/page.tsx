import { requireRole } from '@/lib/proxy'
import { getAllowedRoles } from '@/config/nav'
import { getAllAttendance, getFacultyAttendance, getStudentAttendance } from '@/features/attendance/actions'
import { PageHeader } from '@/components/dashboard/page-header'
import { Panel } from '@/components/dashboard/panel'
import { StatCard } from '@/components/ui/stat-card'
import { UserAvatar } from '@/components/ui/user-avatar'
import { EmptyState } from '@/components/ui/empty-state'
import { ErrorBanner } from '@/components/ui/error-banner'
import { TableShell, Thead, Th, Tbody, Tr, Td } from '@/components/ui/data-table'
import { AttendanceBadge } from '@/components/ui/attendance-badge'
import { formatDate } from '@/lib/utils'
import { CalendarDays } from 'lucide-react'

export default async function AttendancePage() {
    const dbUser = await requireRole(getAllowedRoles('/dashboard/attendance'))
    const isAdmin = dbUser.role === 'admin' || dbUser.role === 'platform_admin'
    const isFaculty = dbUser.role === 'faculty'

    if (isAdmin || isFaculty) {
        const { courses, records, error } = isAdmin
            ? await getAllAttendance()
            : await getFacultyAttendance(dbUser.id)

        const presentRate = records.length
            ? Math.round((records.filter(r => r.status === 'present').length / records.length) * 100)
            : null

        return (
            <div className="space-y-8">
                <PageHeader
                    eyebrow="Attendance"
                    title="Who was in the room."
                    description={isAdmin
                        ? 'Every register taken across your university, with the students who need a conversation surfaced early.'
                        : 'Every register you have taken this semester, and how each of your courses is tracking.'}
                />

                {error && <ErrorBanner message="Failed to load attendance records." hint="Try refreshing the page." />}

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <StatCard label="Courses" value={courses.length} caption={isAdmin ? 'Across your university' : 'Assigned to you'} />
                    <StatCard label="Records" value={records.length} caption="Marks taken to date" />
                    <StatCard
                        label="Present rate"
                        value={presentRate != null ? `${presentRate}%` : '—'}
                        caption="Across all records"
                        tone={presentRate != null && presentRate < 75 ? 'brick' : 'ink'}
                    />
                </div>

                <Panel title="Recent records" count={records.length || undefined}>
                    {records.length === 0 ? (
                        <EmptyState
                            icon={CalendarDays}
                            title="No attendance records"
                            description="Records appear here as soon as a register is taken"
                        />
                    ) : (
                        <TableShell minW="min-w-[620px]">
                            <Thead>
                                <Th>Student</Th>
                                <Th>Course</Th>
                                <Th>Date</Th>
                                <Th>Status</Th>
                            </Thead>
                            <Tbody>
                                {records.map(r => {
                                    const student = r.student
                                    const course = courses.find(c => c.id === r.course_id)
                                    return (
                                        <Tr key={r.id} marked={r.status === 'absent'}>
                                            <Td>
                                                <div className="flex items-center gap-2.5">
                                                    <UserAvatar name={student?.name ?? '?'} size="sm" />
                                                    <div className="min-w-0">
                                                        <p className="text-[13px] font-medium truncate">{student?.name ?? '—'}</p>
                                                        <p className="font-data text-[10.5px] text-muted truncate mt-[3px]">{student?.email}</p>
                                                    </div>
                                                </div>
                                            </Td>
                                            <Td>
                                                <span className="text-[13px]">{course?.title ?? '—'}</span>
                                                <span className="font-data text-[11px] text-muted"> {course?.code ?? ''}</span>
                                            </Td>
                                            <Td variant="meta">{formatDate(r.attendance_date, 'short')}</Td>
                                            <Td><AttendanceBadge status={r.status} /></Td>
                                        </Tr>
                                    )
                                })}
                            </Tbody>
                        </TableShell>
                    )}
                </Panel>
            </div>
        )
    }

    // Student view
    const { records, summary, error } = await getStudentAttendance(dbUser.id)

    return (
        <div className="space-y-8">
            <PageHeader
                eyebrow="Attendance"
                title="Your attendance record."
                description="Every class you have been marked for, across all of your enrolled courses."
            />

            {error && <ErrorBanner message="Failed to load attendance." hint="Try refreshing the page." />}

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <StatCard size="sm" label="Total classes" value={summary.total} />
                <StatCard size="sm" label="Present" value={summary.present} />
                <StatCard
                    size="sm"
                    label="Absent"
                    value={summary.absent}
                    tone={summary.absent > 0 ? 'brick' : 'ink'}
                />
                <StatCard
                    size="sm"
                    label="Attendance"
                    value={`${summary.attendanceRate}%`}
                    tone={summary.attendanceRate < 75 ? 'brick' : 'ink'}
                />
            </div>

            <Panel title="Attendance history" count={records.length || undefined}>
                {records.length === 0 ? (
                    <EmptyState
                        icon={CalendarDays}
                        title="No attendance records yet"
                        description="Your record appears here once your first register is taken"
                    />
                ) : (
                    <TableShell minW="min-w-[480px]">
                        <Thead>
                            <Th>Course</Th>
                            <Th>Date</Th>
                            <Th>Status</Th>
                        </Thead>
                        <Tbody>
                            {records.map(r => (
                                <Tr key={r.id} marked={r.status === 'absent'}>
                                    <Td>
                                        <span className="text-[13px] font-medium">{r.course?.title ?? '—'}</span>
                                        <span className="font-data text-[11px] text-muted"> {r.course?.code ?? ''}</span>
                                    </Td>
                                    <Td variant="meta">{formatDate(r.attendance_date, 'weekday')}</Td>
                                    <Td><AttendanceBadge status={r.status} /></Td>
                                </Tr>
                            ))}
                        </Tbody>
                    </TableShell>
                )}
            </Panel>
        </div>
    )
}
