'use client'

import { Field, FieldLabel, FieldError, normalizeFieldError, useControlClass } from './field-parts'

interface InputFieldProps {
  id: string
  label: string
  type: string
  placeholder?: string
  error?: string | string[]
  required?: boolean
  defaultValue?: string | number
  value?: string | number
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  min?: string | number
  max?: string | number
  step?: string | number
  autoComplete?: string
  /** Read-only field — takes the recessed ground, not the white field one. */
  disabled?: boolean
}

export function InputField({ id, label, type, placeholder, error, required = true, defaultValue, value, onChange, min, max, step, autoComplete, disabled = false }: InputFieldProps) {
  const errorMessage = normalizeFieldError(error)
  const hasError = !!errorMessage
  const controlClass = useControlClass(hasError, '', disabled)

  return (
    <Field>
      <FieldLabel htmlFor={id} hasError={hasError}>{label}</FieldLabel>
      <input
        id={id}
        name={id}
        type={type}
        placeholder={placeholder}
        required={required}
        defaultValue={defaultValue}
        value={value}
        onChange={onChange}
        min={min}
        max={max}
        step={step}
        autoComplete={autoComplete}
        disabled={disabled}
        aria-invalid={hasError || undefined}
        className={controlClass}
      />
      <FieldError message={errorMessage} />
    </Field>
  )
}
