import { requireRole } from '@/lib/proxy'
import { getAllowedRoles } from '@/config/nav'
import { getPlatformAdminStats, getAdminStats, getFacultyStats, getStudentStats } from '@/features/dashboard/actions'
import { PageHeader } from '@/components/dashboard/page-header'
import { Panel, PanelRows, PanelRow } from '@/components/dashboard/panel'
import { StatCard } from '@/components/ui/stat-card'
import { UserAvatar } from '@/components/ui/user-avatar'
import { RoleBadge } from '@/components/ui/role-badge'
import { EnrollmentBadge } from '@/components/ui/enrollment-badge'
import { EmptyState } from '@/components/ui/empty-state'
import { IconBox } from '@/components/ui/icon-box'
import { ROLE_LABELS } from '@/types'
import { formatDate } from '@/lib/utils'
import { BookOpen, Globe2, Megaphone, Users } from 'lucide-react'

export default async function DashboardPage() {
    const dbUser = await requireRole(getAllowedRoles('/dashboard'))

    const hour = new Date().getHours()
    const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'

    const header = (description: string) => (
        <PageHeader
            eyebrow={ROLE_LABELS[dbUser.role]}
            title={`${greeting}, ${dbUser.name.split(' ')[0]}.`}
            description={description}
        />
    )

    if (dbUser.role === 'platform_admin') {
        const stats = await getPlatformAdminStats()

        return (
            <div className="space-y-8">
                {header('Every institution running on UniCMS, and how much of the platform each one is using.')}

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <StatCard label="Universities" value={stats.totalUniversities} caption="Registered institutions" />
                    <StatCard label="Total users" value={stats.totalUsers} caption="Across all universities" />
                    <StatCard label="Total courses" value={stats.totalCourses} caption="Across all universities" />
                </div>

                <Panel title="Recent universities" action={{ label: 'View all', href: '/dashboard/universities' }}>
                    {stats.recentUniversities.length ? (
                        <PanelRows>
                            {stats.recentUniversities.map(u => (
                                <PanelRow key={u.id}>
                                    <IconBox size="sm">
                                        <Globe2 size={14} strokeWidth={1.6} />
                                    </IconBox>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-[13px] font-medium truncate">{u.name}</p>
                                        <p className="font-data text-[10.5px] text-muted truncate mt-[3px]">@{u.domain}</p>
                                    </div>
                                    <span className="font-data text-[10.5px] text-muted shrink-0">{u.slug}</span>
                                </PanelRow>
                            ))}
                        </PanelRows>
                    ) : (
                        <EmptyState icon={Globe2} title="No universities yet" description="Add your first institution to get started" />
                    )}
                </Panel>
            </div>
        )
    }

    if (dbUser.role === 'admin') {
        const stats = await getAdminStats(dbUser.university_id!, dbUser.id)

        return (
            <div className="space-y-8">
                {header('Your university at a glance — people, courses and the requests waiting on you.')}

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2.5">
                    <StatCard label="Total users" value={stats.totalUsers} caption="All registered accounts" />
                    <StatCard label="Active courses" value={stats.totalCourses} caption="Running this semester" />
                    <StatCard label="Departments" value={stats.totalDepartments} caption="Academic departments" />
                    <StatCard label="Enrolments" value={stats.totalEnrollments} caption="Student enrolments" />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-2.5">
                    <Panel className="lg:col-span-2" title="Recent users" action={{ label: 'View all', href: '/dashboard/users' }}>
                        {stats.recentUsers.length ? (
                            <PanelRows>
                                {stats.recentUsers.map(u => (
                                    <PanelRow key={u.id}>
                                        <UserAvatar name={u.name} />
                                        <div className="flex-1 min-w-0">
                                            <p className="text-[13px] font-medium truncate">{u.name}</p>
                                            <p className="font-data text-[10.5px] text-muted truncate mt-[3px]">{u.email}</p>
                                        </div>
                                        <RoleBadge role={u.role} size="sm" />
                                    </PanelRow>
                                ))}
                            </PanelRows>
                        ) : (
                            <EmptyState icon={Users} title="No users yet" description="Accounts appear here as staff and students join" />
                        )}
                    </Panel>
                    <AnnouncementsPanel announcements={stats.recentAnnouncements} />
                </div>
            </div>
        )
    }

    if (dbUser.role === 'faculty') {
        const stats = await getFacultyStats(dbUser.id)

        return (
            <div className="space-y-8">
                {header('Your teaching load this semester, and the work waiting to be marked.')}

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <StatCard label="My courses" value={stats.myCourses} caption="Assigned to you" />
                    <StatCard label="Assignments" value={stats.myAssignments} caption="Created by you" />
                    <StatCard
                        label="Pending grading"
                        value={stats.pendingGrading}
                        caption="Submissions to mark"
                        tone={stats.pendingGrading > 0 ? 'brick' : 'ink'}
                    />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-2.5">
                    <Panel className="lg:col-span-2" title="My courses" action={{ label: 'View all', href: '/dashboard/courses' }}>
                        {stats.courses.length ? (
                            <PanelRows>
                                {stats.courses.map(c => (
                                    <PanelRow key={c.id}>
                                        <IconBox size="sm">
                                            <BookOpen size={14} strokeWidth={1.6} />
                                        </IconBox>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-[13px] font-medium truncate">{c.title}</p>
                                            <p className="font-data text-[10.5px] text-muted truncate mt-[3px]">
                                                {c.code} · {c.credits} credits
                                            </p>
                                        </div>
                                    </PanelRow>
                                ))}
                            </PanelRows>
                        ) : (
                            <EmptyState icon={BookOpen} title="No courses assigned" description="Your department admin assigns courses to you" />
                        )}
                    </Panel>
                    <AnnouncementsPanel announcements={stats.recentAnnouncements} />
                </div>
            </div>
        )
    }

    // student
    const stats = await getStudentStats(dbUser.id)

    return (
        <div className="space-y-8">
            {header('Your courses, your results and anything your university needs you to read.')}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <StatCard label="Enrolled courses" value={stats.enrolledCourses} caption="Active enrolments" />
                <StatCard label="Announcements" value={stats.recentAnnouncements.length} caption="Recent notices" />
                <StatCard
                    label="Average grade"
                    value={stats.avgGrade != null ? `${stats.avgGrade}%` : '—'}
                    caption="Across graded work"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-2.5">
                <Panel className="lg:col-span-2" title="My enrolments" action={{ label: 'View all', href: '/dashboard/courses' }}>
                    {stats.enrollments.length ? (
                        <PanelRows>
                            {stats.enrollments.map(e => (
                                <PanelRow key={e.id}>
                                    <IconBox size="sm">
                                        <BookOpen size={14} strokeWidth={1.6} />
                                    </IconBox>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-[13px] font-medium truncate">{e.course?.title ?? '—'}</p>
                                        <p className="font-data text-[10.5px] text-muted truncate mt-[3px]">
                                            {e.course?.code} · {e.course?.credits} credits
                                        </p>
                                    </div>
                                    <EnrollmentBadge status={e.status} />
                                </PanelRow>
                            ))}
                        </PanelRows>
                    ) : (
                        <EmptyState icon={BookOpen} title="Not enrolled in any courses" description="Browse the catalogue to request a place" />
                    )}
                </Panel>
                <AnnouncementsPanel announcements={stats.recentAnnouncements} />
            </div>
        </div>
    )
}

function AnnouncementsPanel({ announcements }: { announcements: { id: string; title: string; created_at: string }[] }) {
    return (
        <Panel title="Announcements" action={{ label: 'View all', href: '/dashboard/announcements' }}>
            {announcements.length ? (
                <PanelRows>
                    {announcements.map(a => (
                        <PanelRow key={a.id} align="start">
                            <div className="min-w-0">
                                <p className="text-[13px] leading-[1.45] line-clamp-2">{a.title}</p>
                                <p className="font-data text-[10.5px] text-muted mt-1.5">
                                    {formatDate(a.created_at, 'short')}
                                </p>
                            </div>
                        </PanelRow>
                    ))}
                </PanelRows>
            ) : (
                <EmptyState icon={Megaphone} title="No announcements" description="Notices from your university appear here" />
            )}
        </Panel>
    )
}
