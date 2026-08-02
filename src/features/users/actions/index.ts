'use server'

import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { getDbUser, requireAnyRole, scopeToUniversity } from '@/lib/proxy'
import { settleMutation, softDeleteRecord, validateInput } from '@/lib/mutations'
import { unwrapJoin } from '@/lib/utils'
import { createUserSchema, updateUserRoleSchema } from '../schema'
import type { UserRole } from '@/types'

export interface UserListRow {
    id: string
    name: string
    email: string
    role: UserRole
    last_login: string | null
    created_at: string
    creator: { name: string } | null
}

export async function createUser(_prevState: { error: string | null }, formData: FormData) {
    const caller = await getDbUser()
    const authError = requireAnyRole(caller, ['admin'])
    if (authError) return authError

    const validation = validateInput(createUserSchema, {
        name:     formData.get('name'),
        email:    formData.get('email'),
        password: formData.get('password'),
        role:     formData.get('role'),
    })
    if (validation.error !== null) return { error: validation.error }
    const { name, email, password, role } = validation.data

    const admin = createAdminClient()
    const { data, error } = await admin.auth.admin.createUser({
        email,
        password,
        user_metadata:  { name },
        app_metadata:   { role, university_id: caller.university_id },
        email_confirm:  true,
    })

    if (error) return { error: error.message }
    if (!data.user) return { error: 'Failed to create user' }

    // Set university_id and created_by — the trigger doesn't set university_id on INSERT
    await admin.from('users').update({
        university_id: caller.university_id,
        created_by: caller.id,
    }).eq('id', data.user.id)

    return settleMutation(null, '/dashboard/users')
}

export async function getUsers(role?: string) {
    const supabase = await createClient()
    const dbUser = await getDbUser()
    const authError = requireAnyRole(dbUser, ['platform_admin', 'admin'])
    if (authError) return { data: [], error: authError }

    let query = supabase
        .from('users')
        .select('id, name, email, role, last_login, created_at, creator:users!created_by(name)')
        .neq('id', dbUser.id)
        .is('deleted_at', null)
        .order('created_at', { ascending: false })

    if (role) query = query.eq('role', role)
    query = scopeToUniversity(query, dbUser)

    const { data, error } = await query
    const rows: UserListRow[] = (data ?? []).map(u => ({ ...u, creator: unwrapJoin(u.creator) }))
    return { data: rows, error }
}

export async function updateUserRole(formData: FormData) {
    const caller = await getDbUser()
    const authError = requireAnyRole(caller, ['admin'])
    if (authError) return authError

    const supabase = await createClient()

    const validation = validateInput(updateUserRoleSchema, {
        user_id: formData.get('user_id'),
        role:    formData.get('role'),
    })
    if (validation.error !== null) return { error: validation.error }
    const { user_id: userId, role } = validation.data

    // Verify the target user belongs to the caller's university — an admin
    // must not be able to reach into another tenant's user by id.
    const { data: targetUser } = await supabase
        .from('users')
        .select('id, university_id')
        .eq('id', userId)
        .single()

    if (!targetUser || targetUser.university_id !== caller.university_id) {
        return { error: 'User not found or access denied' }
    }

    const admin = createAdminClient()
    const { error: metaError } = await admin.auth.admin.updateUserById(userId, { app_metadata: { role } })
    if (metaError) return { error: metaError.message }

    const { error } = await supabase
        .from('users')
        .update({ role, updated_at: new Date().toISOString() })
        .eq('id', userId)

    return settleMutation(error, '/dashboard/users')
}

export async function softDeleteUser(formData: FormData) {
    const caller = await getDbUser()
    const authError = requireAnyRole(caller, ['admin'])
    if (authError) return authError

    const supabase = await createClient()

    const userId = formData.get('user_id') as string
    if (!userId) return { error: 'Missing user ID' }
    if (userId === caller.id) return { error: 'Cannot delete your own account' }

    // Verify the target user belongs to the caller's university before
    // soft-deleting — prevents an admin from removing another tenant's user.
    const { data: targetUser } = await supabase
        .from('users')
        .select('id, university_id')
        .eq('id', userId)
        .single()

    if (!targetUser || targetUser.university_id !== caller.university_id) {
        return { error: 'User not found or access denied' }
    }

    return softDeleteRecord(supabase, 'users', userId, '/dashboard/users')
}
