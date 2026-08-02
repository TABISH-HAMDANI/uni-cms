import Link from 'next/link'
import { requireRole } from '@/lib/proxy'
import { getAllowedRoles } from '@/config/nav'
import { getUsers, updateUserRole, softDeleteUser } from '@/features/users/actions'
import { CreateUserForm } from '@/features/users/components/CreateUserForm'
import { ROLE_LABELS } from '@/types'
import { RoleSelect } from './RoleSelect'
import { DeleteUserButton } from './DeleteUserButton'
import { PageHeader } from '@/components/dashboard/page-header'
import { Panel } from '@/components/dashboard/panel'
import { UserAvatar } from '@/components/ui/user-avatar'
import { RoleBadge } from '@/components/ui/role-badge'
import { EmptyState } from '@/components/ui/empty-state'
import { ErrorBanner } from '@/components/ui/error-banner'
import { TableShell, Thead, Th, Tbody, Tr, Td } from '@/components/ui/data-table'
import { TabRail, TabRailScroller, tabChipClass } from '@/components/ui/tab-rail'
import { formatDate } from '@/lib/utils'
import { Users } from 'lucide-react'

export default async function UsersPage({
    searchParams,
}: {
    searchParams: Promise<{ role?: string }>
}) {
    const dbUser = await requireRole(getAllowedRoles('/dashboard/users'))
    const { role: roleFilter } = await searchParams

    const { data: users, error } = await getUsers(roleFilter)

    return (
        <div className="space-y-8">
            <PageHeader
                eyebrow="Departments & people"
                title="Everyone with an account."
                description="Deans, lecturers and students in one list. Change someone's role and their access follows on their next request — no permissions to hand-manage."
                actions={<CreateUserForm />}
            />

            {error && <ErrorBanner message="Failed to load users." hint="Try refreshing the page." />}

            <div>
                <RoleFilter active={roleFilter} />

                <Panel className="mt-5" title="All users" count={users.length || undefined}>
                    {users.length === 0 ? (
                        <EmptyState
                            icon={Users}
                            title="No users found"
                            description={roleFilter
                                ? `No ${ROLE_LABELS[roleFilter as keyof typeof ROLE_LABELS] ?? roleFilter} accounts yet`
                                : 'Accounts appear here as staff and students join'}
                        />
                    ) : (
                        <TableShell minW="min-w-[860px]">
                            <Thead>
                                <Th>User</Th>
                                <Th>Email</Th>
                                <Th>Role</Th>
                                <Th>Created by</Th>
                                <Th>Last login</Th>
                                <Th>Joined</Th>
                                <Th />
                            </Thead>
                            <Tbody>
                                {users.map(user => (
                                    <Tr key={user.id}>
                                        <Td>
                                            <div className="flex items-center gap-3">
                                                <UserAvatar name={user.name} />
                                                <span className="text-[13px] font-medium">{user.name}</span>
                                            </div>
                                        </Td>
                                        <Td variant="meta">{user.email}</Td>
                                        <Td>
                                            {user.id === dbUser.id
                                                ? <RoleBadge role={user.role} />
                                                : <RoleSelect userId={user.id} currentRole={user.role} action={updateUserRole} />}
                                        </Td>
                                        <Td variant="meta">{user.creator?.name ?? '—'}</Td>
                                        <Td variant="meta">
                                            {user.last_login ? formatDate(user.last_login, 'short') : 'Never'}
                                        </Td>
                                        <Td variant="meta">{formatDate(user.created_at, 'short')}</Td>
                                        <Td align="right">
                                            {user.id !== dbUser.id && (
                                                <DeleteUserButton userId={user.id} action={softDeleteUser} />
                                            )}
                                        </Td>
                                    </Tr>
                                ))}
                            </Tbody>
                        </TableShell>
                    )}
                </Panel>
            </div>
        </div>
    )
}

/* The tab-rail recipe (src/design-tokens/recipes.md → Tabs) as links: a
   recessed trough holding chips, with the active chip lifted out onto a
   pale ground. Server-rendered, so each filter is a real URL. */
function RoleFilter({ active }: { active?: string }) {
    const filters = [
        { value: 'all', label: 'All', href: '/dashboard/users' },
        { value: 'student', label: 'Students', href: '/dashboard/users?role=student' },
        { value: 'faculty', label: 'Faculty', href: '/dashboard/users?role=faculty' },
        { value: 'admin', label: 'Admins', href: '/dashboard/users?role=admin' },
    ]

    return (
        <TabRailScroller>
            <TabRail>
                {filters.map(f => {
                    const on = f.value === 'all' ? !active : active === f.value
                    return (
                        <Link
                            key={f.value}
                            href={f.href}
                            aria-current={on ? 'page' : undefined}
                            className={tabChipClass(on)}
                        >
                            {f.label}
                        </Link>
                    )
                })}
            </TabRail>
        </TabRailScroller>
    )
}
