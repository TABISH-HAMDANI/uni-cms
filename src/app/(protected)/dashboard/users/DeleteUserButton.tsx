'use client'

import { Trash2, Loader2 } from 'lucide-react'
import { useFormAction } from '@/lib/use-form-action'

type Props = {
    userId: string
    action: (formData: FormData) => Promise<{ error: string | null }>
}

export function DeleteUserButton({ userId, action }: Props) {
    const { isPending, run } = useFormAction(action)

    function handleClick() {
        if (!confirm('Delete this user? This cannot be undone.')) return
        run({ user_id: userId })
    }

    return (
        <button
            type="button"
            onClick={handleClick}
            disabled={isPending}
            title="Delete user"
            aria-label="Delete user"
            className="grid place-items-center w-7 h-7 rounded-md text-muted hover:text-brick hover:bg-brick-soft transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
            {isPending
                ? <Loader2 size={14} className="animate-spin" />
                : <Trash2 size={14} strokeWidth={1.6} />}
        </button>
    )
}
