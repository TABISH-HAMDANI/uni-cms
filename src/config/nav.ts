import {
    LayoutDashboard,
    Users,
    Building2,
    BookOpen,
    ClipboardList,
    CalendarDays,
    Megaphone,
    BarChart3,
    Settings,
    Globe2,
    type LucideIcon,
} from 'lucide-react'
import type { UserRole } from '@/types'

// ─── Types ────────────────────────────────────────────────────────────────────

export type NavGroup = 'main' | 'academic' | 'admin' | 'system'

export type NavItem = {
    key: string
    label: string
    href: string
    icon: LucideIcon
    roles: UserRole[]
    group: NavGroup
}

// ─── Group metadata ───────────────────────────────────────────────────────────

export const NAV_GROUP_LABELS: Record<NavGroup, string> = {
    main:     '',
    academic: 'Academic',
    admin:    'Management',
    system:   'System',
}

// Canonical render order
export const NAV_GROUP_ORDER: NavGroup[] = ['main', 'academic', 'admin', 'system']

// ─── Navigation items ─────────────────────────────────────────────────────────
// Single source of truth for:
//   1. Which routes exist
//   2. Which roles can see and access each route
//   3. How items are grouped in the sidebar

export const NAV_ITEMS: NavItem[] = [
    {
        key:   'dashboard',
        label: 'Dashboard',
        href:  '/dashboard',
        icon:  LayoutDashboard,
        roles: ['platform_admin', 'admin', 'faculty', 'student'],
        group: 'main',
    },
    {
        key:   'announcements',
        label: 'Announcements',
        href:  '/dashboard/announcements',
        icon:  Megaphone,
        roles: ['platform_admin', 'admin', 'faculty', 'student'],
        group: 'main',
    },
    {
        key:   'courses',
        label: 'Courses',
        href:  '/dashboard/courses',
        icon:  BookOpen,
        roles: ['platform_admin', 'admin', 'faculty', 'student'],
        group: 'academic',
    },
    {
        key:   'assignments',
        label: 'Assignments',
        href:  '/dashboard/assignments',
        icon:  ClipboardList,
        roles: ['platform_admin', 'admin', 'faculty', 'student'],
        group: 'academic',
    },
    {
        key:   'attendance',
        label: 'Attendance',
        href:  '/dashboard/attendance',
        icon:  CalendarDays,
        roles: ['platform_admin', 'admin', 'faculty', 'student'],
        group: 'academic',
    },
    {
        key:   'universities',
        label: 'Universities',
        href:  '/dashboard/universities',
        icon:  Globe2,
        roles: ['platform_admin'],
        group: 'admin',
    },
    {
        key:   'users',
        label: 'Users',
        href:  '/dashboard/users',
        icon:  Users,
        roles: ['platform_admin', 'admin'],
        group: 'admin',
    },
    {
        key:   'departments',
        label: 'Departments',
        href:  '/dashboard/departments',
        icon:  Building2,
        roles: ['platform_admin', 'admin'],
        group: 'admin',
    },
    {
        key:   'reports',
        label: 'Reports',
        href:  '/dashboard/reports',
        icon:  BarChart3,
        roles: ['platform_admin', 'admin'],
        group: 'admin',
    },
    {
        key:   'settings',
        label: 'Settings',
        href:  '/dashboard/settings',
        icon:  Settings,
        roles: ['platform_admin', 'admin'],
        group: 'system',
    },
]

// ─── Utilities ────────────────────────────────────────────────────────────────

/** Nav items visible to a role, in canonical order. Internal — the sidebar
 *  wants them grouped, and pages want getAllowedRoles(). */
function getNavForRole(role: UserRole): NavItem[] {
    return NAV_ITEMS.filter(item => item.roles.includes(role))
}

/**
 * Returns the roles allowed to access a route.
 * Use with requireRole() in page server components:
 *   await requireRole(getAllowedRoles('/dashboard/users'))
 */
export function getAllowedRoles(href: string): UserRole[] {
    return NAV_ITEMS.find(item => item.href === href)?.roles ?? []
}

/**
 * Returns nav items grouped for sidebar rendering.
 * Only includes groups that have at least one item for this role.
 */
export function getGroupedNavForRole(role: UserRole): Array<{
    group: NavGroup
    label: string
    items: NavItem[]
}> {
    const visible = getNavForRole(role)
    return NAV_GROUP_ORDER
        .map(group => ({
            group,
            label: NAV_GROUP_LABELS[group],
            items: visible.filter(item => item.group === group),
        }))
        .filter(g => g.items.length > 0)
}
