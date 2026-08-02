import { revalidatePath } from 'next/cache'
import type { SupabaseClient } from '@supabase/supabase-js'
import type { ZodType, z } from 'zod'

/**
 * Validates FormData/plain-object input against a Zod schema for mutations
 * that report a single `{ error: string }`, rather than the per-field
 * FormErrors shape `auth/schema` uses with useActionState. Returns the
 * parsed, coerced data on success, or the first issue's message on failure.
 */
export function validateInput<T extends ZodType>(
    schema: T,
    raw: unknown,
): { data: z.infer<T>; error: null } | { data: null; error: string } {
    const result = schema.safeParse(raw)
    if (!result.success) {
        return { data: null, error: result.error.issues[0]?.message ?? 'Invalid input' }
    }
    return { data: result.data, error: null }
}

/** Shared tail for 'use server' mutations: revalidate on success, normalize the error shape. */
export function settleMutation(error: { message: string } | null, revalidatePaths?: string | string[]) {
    if (!error && revalidatePaths) {
        (Array.isArray(revalidatePaths) ? revalidatePaths : [revalidatePaths]).forEach(path => revalidatePath(path))
    }
    return { error: error?.message ?? null }
}

/** Shared soft-delete mutation: sets deleted_at, then settles via settleMutation. */
export async function softDeleteRecord(supabase: SupabaseClient, table: string, id: string, revalidatePaths?: string | string[]) {
    const { error } = await supabase.from(table).update({ deleted_at: new Date().toISOString() }).eq('id', id)
    return settleMutation(error, revalidatePaths)
}
