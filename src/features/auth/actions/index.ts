'use server'

import { z } from 'zod'
import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { signupSchema, loginSchema, FormState } from '../schema'

export async function signup(_prevState: FormState | null, formData: FormData): Promise<FormState> {
    const raw = {
        name:          formData.get('name') as string,
        email:         formData.get('email') as string,
        password:      formData.get('password') as string,
        university_id: formData.get('university_id') as string,
    }

    const validatedFields = signupSchema.safeParse(raw)

    if (!validatedFields.success) {
        return { errors: z.flattenError(validatedFields.error).fieldErrors }
    }

    const { name, email, password, university_id } = validatedFields.data

    // Verify admin client is available before creating the user — prevents
    // orphaned accounts when the service role key is missing.
    let admin: ReturnType<typeof createAdminClient>
    try {
        admin = createAdminClient()
    } catch {
        return { errors: { general: 'Server configuration error. Please contact support.' } }
    }

    // Validate email domain matches selected university
    const { data: university, error: uniError } = await admin
        .from('universities')
        .select('domain, name')
        .eq('id', university_id)
        .is('deleted_at', null)
        .single()

    if (uniError || !university) {
        return { errors: { university_id: ['Selected university not found'] } }
    }

    const emailDomain = email.split('@')[1]?.toLowerCase()
    if (emailDomain !== university.domain.toLowerCase()) {
        return { errors: { email: [`${university.name} requires a @${university.domain} email address`] } }
    }

    const supabase = await createClient()
    const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { name } },
    })

    if (error) {
        return { errors: { general: error.message } }
    }

    // Write role + university_id to app_metadata via service-role client.
    if (data.user) {
        const { error: metaError } = await admin.auth.admin.updateUserById(data.user.id, {
            app_metadata: { role: 'student', university_id },
        })
        if (metaError) {
            await admin.auth.admin.deleteUser(data.user.id).catch(() => null)
            return { errors: { general: 'Account could not be created. Please try again.' } }
        }
    }

    return { redirect: '/dashboard' }
}

export async function login(_prevState: FormState | null, formData: FormData): Promise<FormState> {
    const supabase = await createClient()

    const email = formData.get('email') as string
    const password = formData.get('password') as string

    const validatedFields = loginSchema.safeParse({ email, password })

    if (!validatedFields.success) {
        return {
            errors: z.flattenError(validatedFields.error).fieldErrors,
        }
    }

    const { error } = await supabase.auth.signInWithPassword({ email, password })

    if (error) {
        return {
            errors: {
                general: error.message,
            },
        }
    }

    return { redirect: '/dashboard' }
}
