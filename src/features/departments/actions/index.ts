'use server'

import { createClient } from '@/lib/supabase/server'
import { getDbUser, requireAnyRole, scopeToUniversity } from '@/lib/proxy'
import { settleMutation, softDeleteRecord, validateInput } from '@/lib/mutations'
import { createDepartmentSchema } from '../schema'

export async function getDepartments() {
    const supabase = await createClient()
    const dbUser = await getDbUser()
    const authError = requireAnyRole(dbUser, ['platform_admin', 'admin'])
    if (authError) return { data: [], error: authError }

    let query = supabase
        .from('departments')
        .select('id, name, code, created_at')
        .is('deleted_at', null)
        .order('name', { ascending: true })

    query = scopeToUniversity(query, dbUser)

    const { data, error } = await query
    return { data: data ?? [], error }
}

export async function createDepartment(formData: FormData) {
    const supabase = await createClient()
    const dbUser = await getDbUser()
    const authError = requireAnyRole(dbUser, ['admin'])
    if (authError) return authError

    const validation = validateInput(createDepartmentSchema, {
        name: formData.get('name'),
        code: formData.get('code'),
    })
    if (validation.error !== null) return { error: validation.error }
    const { name, code } = validation.data

    const { error } = await supabase
        .from('departments')
        .insert({ name: name.trim(), code: code.trim().toUpperCase(), university_id: dbUser.university_id })

    return settleMutation(error, '/dashboard/departments')
}

export async function softDeleteDepartment(departmentId: string) {
    const supabase = await createClient()
    const dbUser = await getDbUser()
    const authError = requireAnyRole(dbUser, ['admin'])
    if (authError) return authError

    return softDeleteRecord(supabase, 'departments', departmentId, '/dashboard/departments')
}
