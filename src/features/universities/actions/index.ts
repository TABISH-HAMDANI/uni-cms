'use server'

import { createClient } from '@/lib/supabase/server'
import { getDbUser, requireAnyRole } from '@/lib/proxy'
import { settleMutation, softDeleteRecord, validateInput } from '@/lib/mutations'
import { unwrapJoin } from '@/lib/utils'
import { createUniversitySchema } from '../schema'

export interface UniversityStatsRow {
    id: string
    name: string
    slug: string
    domain: string
    created_at: string
    userCount: number
    courseCount: number
}

export async function getUniversities() {
    const supabase = await createClient()

    const { data, error } = await supabase
        .from('universities')
        .select('id, name, slug, domain, logo_url, created_at')
        .is('deleted_at', null)
        .order('name', { ascending: true })

    return { data: data ?? [], error }
}

export async function getUniversitiesForSignup() {
    const { createAdminClient } = await import('@/lib/supabase/admin')
    const supabase = createAdminClient()

    const { data, error } = await supabase
        .from('universities')
        .select('id, name, slug, domain, logo_url, created_at')
        .is('deleted_at', null)
        .order('name', { ascending: true })

    return { data: data ?? [], error }
}

export async function getUniversityStats() {
    const supabase = await createClient()

    const { data, error } = await supabase
        .from('universities')
        .select('id, name, slug, domain, created_at, users(count), courses(count)')
        .is('deleted_at', null)
        .order('name', { ascending: true })

    const rows: UniversityStatsRow[] = (data ?? []).map(u => ({
        id: u.id,
        name: u.name,
        slug: u.slug,
        domain: u.domain,
        created_at: u.created_at,
        userCount: unwrapJoin(u.users)?.count ?? 0,
        courseCount: unwrapJoin(u.courses)?.count ?? 0,
    }))
    return { data: rows, error }
}

export async function createUniversity(_prevState: { error: string | null }, formData: FormData) {
    const dbUser = await getDbUser()
    const authError = requireAnyRole(dbUser, ['platform_admin'])
    if (authError) return authError

    const validation = validateInput(createUniversitySchema, {
        name:   formData.get('name'),
        domain: formData.get('domain'),
        slug:   formData.get('slug'),
    })
    if (validation.error !== null) return { error: validation.error }
    const { name, domain, slug } = validation.data

    const supabase = await createClient()
    const { error } = await supabase
        .from('universities')
        .insert({ name, domain, slug })

    return settleMutation(error, '/dashboard/universities')
}

export async function softDeleteUniversity(formData: FormData) {
    const dbUser = await getDbUser()
    const authError = requireAnyRole(dbUser, ['platform_admin'])
    if (authError) return authError

    const university_id = formData.get('university_id') as string
    if (!university_id) return { error: 'Missing university ID' }

    const supabase = await createClient()
    return softDeleteRecord(supabase, 'universities', university_id, '/dashboard/universities')
}
