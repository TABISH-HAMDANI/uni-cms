'use client'

import { useFormStatus } from 'react-dom'
import { approveEnrollment, rejectEnrollment } from '@/features/courses/actions'
import { Check, X, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

/* Approve is the filled in-panel action; reject is the quiet outline beside
   it. Only one of the pair carries a fill, so the default is unambiguous. */
function ApproveBtn() {
    const { pending } = useFormStatus()
    return (
        <Button type="submit" size="sm" disabled={pending}>
            {pending ? <Loader2 size={12} className="animate-spin" /> : <Check size={12} strokeWidth={2} />}
            {pending ? 'Approving…' : 'Approve'}
        </Button>
    )
}

function RejectBtn() {
    const { pending } = useFormStatus()
    return (
        <Button type="submit" variant="secondary" size="sm" disabled={pending} className="text-ink-soft hover:text-brick">
            {pending ? <Loader2 size={12} className="animate-spin" /> : <X size={12} strokeWidth={2} />}
            {pending ? 'Rejecting…' : 'Reject'}
        </Button>
    )
}

export function EnrollmentActions({ enrollmentId }: { enrollmentId: string }) {
    return (
        <div className="flex items-center gap-2">
            <form action={async (formData: FormData) => { await approveEnrollment(formData) }}>
                <input type="hidden" name="enrollment_id" value={enrollmentId} />
                <ApproveBtn />
            </form>
            <form action={async (formData: FormData) => { await rejectEnrollment(formData) }}>
                <input type="hidden" name="enrollment_id" value={enrollmentId} />
                <RejectBtn />
            </form>
        </div>
    )
}
