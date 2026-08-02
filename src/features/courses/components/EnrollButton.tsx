'use client'

import { useFormStatus } from 'react-dom'
import { enrollInCourse } from '@/features/courses/actions'
import { Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

/* The accent in-panel action from src/design-tokens/recipes.md — brick,
   because requesting a place is the one thing a student does from this row. */
function SubmitBtn() {
    const { pending } = useFormStatus()
    return (
        <Button type="submit" variant="accent" size="sm" disabled={pending}>
            {pending && <Loader2 size={12} className="animate-spin" />}
            {pending ? 'Enrolling…' : 'Enrol'}
        </Button>
    )
}

export function EnrollButton({ courseId }: { courseId: string }) {
    return (
        <form action={async (formData: FormData) => { await enrollInCourse(formData) }}>
            <input type="hidden" name="course_id" value={courseId} />
            <SubmitBtn />
        </form>
    )
}
