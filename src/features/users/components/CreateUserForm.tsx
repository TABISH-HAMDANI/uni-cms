'use client'

import { createUser } from '@/features/users/actions'
import { InputField } from '@/components/form/input-field'
import { PasswordInput } from '@/components/form/password-input'
import { SelectField } from '@/components/form/select-field'
import { SubmitButton } from '@/components/form/submit-button'
import { FormWrapper } from '@/components/form/form-wrapper'
import { FIELD_STYLES } from '@/components/form/field-surface'
import { FormModal } from '@/components/ui/form-modal'
import { useDisclosureForm } from '@/lib/use-disclosure-form'
import { UserPlus } from 'lucide-react'

const ROLE_OPTIONS = [
    { value: 'faculty', label: 'Faculty', description: 'Manage courses, set assignments, take the register' },
    { value: 'admin', label: 'Admin', description: 'Full access within your university: people, departments, reports' },
]

export function CreateUserForm() {
    const { open, setOpen, state, formAction, formRef } = useDisclosureForm(createUser, { error: null })

    return (
        <FormModal
            open={open}
            onOpenChange={setOpen}
            trigger={{ icon: <UserPlus size={15} strokeWidth={1.7} />, label: 'Create user' }}
            title="Create user account"
        >
            <form ref={formRef} action={formAction}>
                <FormWrapper error={state?.error ?? undefined}>
                    <InputField id="name" label="Full name" type="text" placeholder="Jane Smith" />
                    <InputField id="email" label="Email" type="email" placeholder="jane@university.edu" />
                    <PasswordInput id="password" label="Temporary password" placeholder="At least 8 characters" />
                    <SelectField id="role" label="Role" options={ROLE_OPTIONS} defaultValue="faculty" />

                    <p className={FIELD_STYLES.help}>
                        The account is created with email confirmation bypassed, and inherits your
                        university. The user can change their password after first sign-in.
                    </p>

                    <div className="flex items-center gap-2.5 pt-1">
                        <button type="button" onClick={() => setOpen(false)} className={FIELD_STYLES.cancel}>
                            Cancel
                        </button>
                        <SubmitButton label="Create account" loadingLabel="Creating…" />
                    </div>
                </FormWrapper>
            </form>
        </FormModal>
    )
}
