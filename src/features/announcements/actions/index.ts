'use server'

import { createClient } from '@/lib/supabase/server'
import { getDbUser, requireAnyRole, scopeToUniversity } from '@/lib/proxy'
import { settleMutation, validateInput } from '@/lib/mutations'
import { unwrapJoin } from '@/lib/utils'
import { createAnnouncementSchema } from '../schema'

export interface AnnouncementRow {
    id: string
    title: string
    content: string
    target_role: string
    created_at: string
    author: { name: string } | null
}

export async function getAnnouncements() {
    const supabase = await createClient()
    const dbUser = await getDbUser()

    // The target-role filter always uses the authenticated caller's own
    // role — never a caller-supplied value — since this is a server action
    // callable directly with any argument, not just through the page.
    let query = supabase
        .from('announcements')
        .select('id, title, content, target_role, created_at, author:users!created_by(name)')
        .or(`target_role.eq.all,target_role.eq.${dbUser.role}`)
        .is('deleted_at', null)
        .order('created_at', { ascending: false })

    query = scopeToUniversity(query, dbUser)

    const { data, error } = await query
    const rows: AnnouncementRow[] = (data ?? []).map(a => ({ ...a, author: unwrapJoin(a.author) }))
    return { data: rows, error }
}

export async function createAnnouncement(formData: FormData) {
    const supabase = await createClient()
    const dbUser = await getDbUser()
    const authError = requireAnyRole(dbUser, ['admin', 'faculty'])
    if (authError) return authError

    const validation = validateInput(createAnnouncementSchema, {
        title:       formData.get('title'),
        content:     formData.get('content'),
        target_role: formData.get('target_role') || undefined,
    })
    if (validation.error !== null) return { error: validation.error }
    const { title, content, target_role } = validation.data

    const { error } = await supabase
        .from('announcements')
        .insert({ title, content, target_role: target_role || 'all', created_by: dbUser.id, university_id: dbUser.university_id })

    return settleMutation(error, '/dashboard/announcements')
}
