'use client'

import { useTransition } from 'react'

/**
 * Wraps a server action expecting a FormData payload: builds the FormData
 * from a plain fields object and fires the action inside a transition.
 */
export function useFormAction(action: (formData: FormData) => Promise<{ error: string | null }>) {
    const [isPending, startTransition] = useTransition()

    function run(fields: Record<string, string>) {
        startTransition(async () => {
            const fd = new FormData()
            for (const [key, value] of Object.entries(fields)) fd.set(key, value)
            await action(fd)
        })
    }

    return { isPending, run }
}
