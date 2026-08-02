'use client'

import { Field, FieldLabel, FieldError, normalizeFieldError, useControlClass } from './field-parts'

interface TextareaFieldProps {
    id: string
    label: string
    placeholder?: string
    rows?: number
    defaultValue?: string
    error?: string | string[]
    /** Rendered after the label, e.g. "(optional)". */
    hint?: string
}

/** Multi-line counterpart to <InputField>. Same control styling, no resize. */
export function TextareaField({ id, label, placeholder, rows = 3, defaultValue, error, hint }: TextareaFieldProps) {
    const errorMessage = normalizeFieldError(error)
    const hasError = !!errorMessage
    const controlClass = useControlClass(hasError, 'resize-none leading-[1.55]')

    return (
        <Field>
            <FieldLabel htmlFor={id} hasError={hasError}>
                {label}
                {hint && <span className="normal-case tracking-normal"> {hint}</span>}
            </FieldLabel>
            <textarea
                id={id}
                name={id}
                rows={rows}
                placeholder={placeholder}
                defaultValue={defaultValue}
                aria-invalid={hasError || undefined}
                className={controlClass}
            />
            <FieldError message={errorMessage} />
        </Field>
    )
}
