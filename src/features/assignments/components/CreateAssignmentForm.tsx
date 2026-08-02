'use client'

import { Plus } from 'lucide-react'
import { createAssignment } from '@/features/assignments/actions'
import { InputField } from '@/components/form/input-field'
import { SelectField } from '@/components/form/select-field'
import { TextareaField } from '@/components/form/textarea-field'
import { SubmitButton } from '@/components/form/submit-button'
import { FormWrapper } from '@/components/form/form-wrapper'
import { FIELD_STYLES } from '@/components/form/field-surface'
import { FormModal } from '@/components/ui/form-modal'
import { useDisclosureForm } from '@/lib/use-disclosure-form'

interface Course {
    id: string
    title: string
    code: string
}

export function CreateAssignmentForm({ courses }: { courses: Course[] }) {
    const { open, setOpen, state, formAction, formRef } = useDisclosureForm(createAssignment, { error: null })

    return (
        <FormModal
            open={open}
            onOpenChange={setOpen}
            trigger={{ icon: <Plus size={15} strokeWidth={1.7} />, label: 'New assignment' }}
            title="New assignment"
        >
            <form ref={formRef} action={formAction}>
                <FormWrapper error={state.error ?? undefined}>
                    <InputField id="title" label="Title" type="text" placeholder="e.g. Midterm report" />

                    <SelectField
                        id="course_id"
                        label="Course"
                        options={courses.map(c => ({ value: c.id, label: `${c.title} (${c.code})` }))}
                    />

                    <TextareaField
                        id="description"
                        label="Description"
                        hint="(optional)"
                        placeholder="What the work asks for, and how it will be marked…"
                    />

                    <div className="grid grid-cols-2 gap-4">
                        <InputField id="total_marks" label="Total marks" type="number" min={1} defaultValue={100} />
                        <InputField id="due_date" label="Due date" type="date" />
                    </div>

                    <div className="flex items-center gap-2.5 pt-1">
                        <button type="button" onClick={() => setOpen(false)} className={FIELD_STYLES.cancel}>
                            Cancel
                        </button>
                        <SubmitButton label="Create assignment" loadingLabel="Creating…" />
                    </div>
                </FormWrapper>
            </form>
        </FormModal>
    )
}
