'use client'

import { FIELD_STYLES } from './field-surface'

export function normalizeFieldError(error?: string | string[]): string | undefined {
    return Array.isArray(error) ? error[0] : error
}

export function FieldLabel({ htmlFor, hasError, children }: { htmlFor: string; hasError: boolean; children: React.ReactNode }) {
    return (
        <label htmlFor={htmlFor} className={hasError ? FIELD_STYLES.labelError : FIELD_STYLES.label}>
            {children}
        </label>
    )
}

export function FieldError({ message }: { message?: string }) {
    if (!message) return null
    return <p className={FIELD_STYLES.error}>{message}</p>
}

/** Wrapper for one field: label, control, error. */
export function Field({ children }: { children: React.ReactNode }) {
    return <div className={FIELD_STYLES.field}>{children}</div>
}

/** Help text under a control. */
export function FieldHelp({ children }: { children: React.ReactNode }) {
    return <p className={FIELD_STYLES.help}>{children}</p>
}

/** Composed control classes. `disabled` adds the read-only ground. */
export function useControlClass(hasError: boolean, extra = '', disabled = false): string {
    return [
        FIELD_STYLES.control,
        hasError ? FIELD_STYLES.controlError : FIELD_STYLES.controlIdle,
        disabled ? FIELD_STYLES.controlDisabled : '',
        extra,
    ]
        .filter(Boolean)
        .join(' ')
}
