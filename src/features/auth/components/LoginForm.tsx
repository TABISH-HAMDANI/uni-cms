'use client'

import { useActionState, useEffect } from 'react'
import Link from 'next/link'
import { login } from '../actions'
import { FormWrapper } from '@/components/form/form-wrapper'
import { InputField } from '@/components/form/input-field'
import { PasswordInput } from '@/components/form/password-input'
import { SubmitButton } from '@/components/form/submit-button'

export function LoginForm() {
    const [state, formAction] = useActionState(login, null)

    useEffect(() => {
        if (state?.redirect) {
            window.location.href = state.redirect
        }
    }, [state])

    return (
        <form action={formAction}>
            <FormWrapper error={state?.errors?.general}>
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
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    error={state?.errors?.password}
                />
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                        <input
                            type="checkbox"
                            name="remember"
                            className="w-4 h-4 rounded-[4px] border border-rule-strong accent-brick"
                        />
                        <span className="text-[13px] text-ink-soft">Keep me signed in</span>
                    </label>
                    <Link
                        href="/forgot-password"
                        className="link-line text-[13px] font-medium text-brick"
                    >
                        Forgot password?
                    </Link>
                </div>
                <SubmitButton label="Sign in" loadingLabel="Signing in…" />
            </FormWrapper>
        </form>
    )
}
