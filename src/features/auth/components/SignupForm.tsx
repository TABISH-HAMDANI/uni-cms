'use client'

import { useActionState, useEffect } from 'react'
import { signup } from '../actions'
import { FormWrapper } from '@/components/form/form-wrapper'
import { InputField } from '@/components/form/input-field'
import { PasswordInput } from '@/components/form/password-input'
import { SelectField } from '@/components/form/select-field'
import { SubmitButton } from '@/components/form/submit-button'
import { FieldHelp } from '@/components/form/field-parts'
import type { University } from '@/types'

type Props = {
    universities: Pick<University, 'id' | 'name' | 'domain'>[]
}

export function SignupForm({ universities }: Props) {
    const [state, formAction] = useActionState(signup, null)

    useEffect(() => {
        if (state?.redirect) {
            window.location.href = state.redirect
        }
    }, [state])

    const universityOptions = universities.map(u => ({
        value: u.id,
        label: u.name,
        description: `Requires an @${u.domain} email address`,
    }))

    return (
        <form action={formAction}>
            <FormWrapper error={state?.errors?.general}>
                <SelectField
                    id="university_id"
                    label="Your university"
                    options={universityOptions}
                    error={state?.errors?.university_id}
                />
                <InputField
                    id="name"
                    label="Full name"
                    type="text"
                    placeholder="Nadia Halvorsen"
                    autoComplete="name"
                    error={state?.errors?.name}
                />
                <InputField
                    id="email"
                    label="University email"
                    type="email"
                    placeholder="you@university.edu"
                    autoComplete="email"
                    error={state?.errors?.email}
                />
                <PasswordInput
                    id="password"
                    label="Password"
                    placeholder="At least 8 characters"
                    autoComplete="new-password"
                    error={state?.errors?.password}
                />
                <FieldHelp>
                    Use your institutional address — it has to match the domain of the
                    university you picked, which is how we know the account is yours.
                </FieldHelp>
                <SubmitButton label="Create account" loadingLabel="Creating account…" />
            </FormWrapper>
        </form>
    )
}
