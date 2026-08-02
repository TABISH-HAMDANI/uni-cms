'use client'

import { useActionState, useEffect, useRef, useState } from 'react'

type ActionState = { error: string | null }

/**
 * Tracks an open/closed create-form panel (modal or inline) backed by a
 * useActionState server action, and closes + resets on the pending -> settled
 * transition when the action succeeds (no error) — not on every render after
 * first submit, which would close the form prematurely.
 */
export function useDisclosureForm(
    action: (state: ActionState, formData: FormData) => ActionState | Promise<ActionState>,
    initialState: ActionState,
    onSuccess?: () => void,
) {
    const [open, setOpen] = useState(false)
    const [state, formAction, isPending] = useActionState(action, initialState)
    const prevPending = useRef(false)
    const formRef = useRef<HTMLFormElement>(null)

    useEffect(() => {
        if (prevPending.current && !isPending && !state.error) {
            setOpen(false)
            formRef.current?.reset()
            onSuccess?.()
        }
        prevPending.current = isPending
        // onSuccess is intentionally excluded — callers pass an inline closure,
        // and only the pending/error transition should re-trigger this effect.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isPending, state.error])

    return { open, setOpen, state, formAction, isPending, formRef }
}
