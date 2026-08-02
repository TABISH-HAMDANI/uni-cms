import { cache } from 'react'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import type { DbUser, UserRole } from '@/types'

// Single source of truth: auth.users.raw_app_meta_data — server-writable only.
//
// get_my_role() and get_my_university_id() are SECURITY DEFINER functions that
// read directly from auth.users, the same source RLS policies use. Calling them
// via rpc() means the app code and the database enforce the exact same values.
//
// React.cache() deduplicates within a single server render — layout, page, and
// any server component all share one result from one round-trip.
export const getDbUser = cache(async (): Promise<DbUser> => {
    const supabase = await createClient()

    const { data: { user }, error } = await supabase.auth.getUser()
    if (error || !user) redirect('/login')

    // Call the same SECURITY DEFINER functions that RLS policies use.
    // These read auth.users.raw_app_meta_data — never the JWT, never public.users.
    const [{ data: role }, { data: university_id }, { data: profile }] = await Promise.all([
        supabase.rpc('get_my_role'),
        supabase.rpc('get_my_university_id'),
        supabase.from('users').select('last_login').eq('id', user.id).single(),
    ])

    return {
        id: user.id,
        name: user.user_metadata?.name ?? user.email?.split('@')[0] ?? 'User',
        email: user.email!,
        role: (role ?? 'student') as UserRole,
        university_id: (university_id as string | null) ?? null,
        last_login: profile?.last_login ?? null,
        created_at: user.created_at,
    }
})

export async function requireRole(allowedRoles: UserRole[]): Promise<DbUser> {
    const dbUser = await getDbUser()
    if (!allowedRoles.includes(dbUser.role)) redirect('/unauthorized')
    return dbUser
}

/**
 * Non-redirecting role check for 'use server' mutations that return
 * { error } to a useActionState/useFormAction caller instead of navigating
 * away. RLS is still the actual enforcement boundary — this is the
 * server-action-layer check CLAUDE.md requires in addition to it.
 */
export function requireAnyRole(dbUser: DbUser, allowedRoles: UserRole[]): { error: string } | null {
    return allowedRoles.includes(dbUser.role) ? null : { error: 'Forbidden' }
}

/**
 * Applies the university tenant filter shared by every list query.
 *
 * Skipped for platform_admin — their university_id is null in app_metadata,
 * so the `?` guard below drops the filter entirely and they see every
 * tenant's rows unfiltered. For every other role, the query is restricted
 * to `university_id = dbUser.university_id`. This asymmetry is intentional,
 * not a bug: platform_admin is the one role meant to see across tenants.
 */
export function scopeToUniversity<T extends { eq(column: string, value: string): T }>(query: T, dbUser: DbUser): T {
    return dbUser.university_id ? query.eq('university_id', dbUser.university_id) : query
}
