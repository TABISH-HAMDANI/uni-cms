export type UserRole = 'platform_admin' | 'admin' | 'faculty' | 'student'

export type EnrollmentStatus = 'pending' | 'approved' | 'rejected' | 'completed'

export type AttendanceStatus = 'present' | 'absent' | 'late'

export interface DbUser {
    id: string
    name: string
    email: string
    role: UserRole
    university_id: string | null   // null for platform_admin
    last_login: string | null
    created_at: string
}

export interface University {
    id: string
    name: string
    slug: string
    domain: string
    motto: string | null
    logo_url: string | null
    created_at: string
}

export const ROLE_LABELS: Record<UserRole, string> = {
    platform_admin: 'Platform Admin',
    admin: 'Admin',
    faculty: 'Faculty',
    student: 'Student',
}

/**
 * The dot colour on a <RoleBadge>. Brick for the role that sits above every
 * university; the three neutral chart series for the roles inside one — the
 * same set the landing page uses to distinguish tenants. Status tokens are
 * deliberately absent: a role is an identity, not a state.
 */
export const ROLE_DOT_COLORS: Record<UserRole, string> = {
    platform_admin: 'bg-brick',
    admin: 'bg-chart-bar',
    faculty: 'bg-chart-alt-a',
    student: 'bg-chart-alt-b',
}

/** Roles an admin can assign to an existing user — excludes platform_admin (assigned outside the app). */
export const ASSIGNABLE_ROLES: UserRole[] = ['student', 'faculty', 'admin']
