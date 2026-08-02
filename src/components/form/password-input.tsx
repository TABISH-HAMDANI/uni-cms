'use client'

import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { Field, FieldLabel, FieldError, normalizeFieldError, useControlClass } from './field-parts'
import { FIELD_STYLES } from './field-surface'

interface PasswordInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string
  error?: string | string[]
}

export function PasswordInput({ label, error, className = '', id, ...props }: PasswordInputProps) {
  const [showPassword, setShowPassword] = useState(false)
  const inputId = id || label.toLowerCase().replace(/\s+/g, '-')
  const errorMessage = normalizeFieldError(error)
  const hasError = !!errorMessage
  const controlClass = useControlClass(hasError, `pr-11 ${className}`)

  return (
    <Field>
      <FieldLabel htmlFor={inputId} hasError={hasError}>{label}</FieldLabel>
      <div className="relative">
        <input
          id={inputId}
          name={inputId}
          type={showPassword ? 'text' : 'password'}
          aria-invalid={hasError || undefined}
          className={controlClass}
          {...props}
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className={`absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md transition-colors duration-300 ${FIELD_STYLES.adornment}`}
          aria-label={showPassword ? 'Hide password' : 'Show password'}
        >
          {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      </div>
      <FieldError message={errorMessage} />
    </Field>
  )
}
