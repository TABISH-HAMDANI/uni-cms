'use client'

import { ChevronDown, Loader2 } from 'lucide-react'
import { ASSIGNABLE_ROLES, ROLE_LABELS, ROLE_DOT_COLORS } from '@/types'
import { useFormAction } from '@/lib/use-form-action'

type Props = {
    userId: string
    currentRole: string
    action: (formData: FormData) => Promise<{ error: string | null }>
}

/* An editable <RoleBadge>: the same mono chip geometry and the same
   coloured dot, with a native select doing the work. Colour stays on the
   dot so the control reads as a chip and not as a status. */
export function RoleSelect({ userId, currentRole, action }: Props) {
    const { isPending, run } = useFormAction(action)

    function handleChange(e: React.ChangeEvent<HTMLSelectElement>) {
        run({ user_id: userId, role: e.target.value })
    }

    const dot = ROLE_DOT_COLORS[currentRole as keyof typeof ROLE_DOT_COLORS] ?? 'bg-muted'

    return (
        <span className="relative inline-flex items-center gap-[7px] rounded-full border border-rule-strong bg-surface pl-2 pr-[22px] py-[3px] transition-colors duration-300 hover:border-brick-line">
            <span className={`w-[5px] h-[5px] rounded-full shrink-0 ${dot}`} aria-hidden="true" />
            <select
                defaultValue={currentRole}
                onChange={handleChange}
                disabled={isPending}
                aria-label="Change role"
                className="appearance-none bg-transparent font-data text-[10px] tracking-[0.1em] uppercase text-ink-soft cursor-pointer focus:outline-none disabled:opacity-60 disabled:cursor-not-allowed"
            >
                {ASSIGNABLE_ROLES.map(r => (
                    <option key={r} value={r}>{ROLE_LABELS[r]}</option>
                ))}
            </select>
            <span className="pointer-events-none absolute right-1.5 top-1/2 -translate-y-1/2 text-muted">
                {isPending
                    ? <Loader2 size={11} className="animate-spin" />
                    : <ChevronDown size={11} />}
            </span>
        </span>
    )
}
