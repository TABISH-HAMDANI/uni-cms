'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { Field, FieldLabel, FieldError, FieldHelp, normalizeFieldError, useControlClass } from './field-parts'
import { FIELD_STYLES } from './field-surface'

interface SelectOption {
    value: string
    label: string
    description?: string
}

interface SelectFieldProps {
    id: string
    label: string
    options: SelectOption[]
    defaultValue?: string
    error?: string | string[]
}

export function SelectField({ id, label, options, defaultValue, error }: SelectFieldProps) {
    const errorMessage = normalizeFieldError(error)
    const hasError = !!errorMessage
    const initialValue = defaultValue ?? options[0]?.value
    const [selectedValue, setSelectedValue] = useState(initialValue)
    const selectedDescription = options.find(opt => opt.value === selectedValue)?.description
    const controlClass = useControlClass(hasError, 'appearance-none pr-10')

    return (
        <Field>
            <FieldLabel htmlFor={id} hasError={hasError}>{label}</FieldLabel>
            <div className="relative">
                <select
                    id={id}
                    name={id}
                    defaultValue={initialValue}
                    onChange={(e) => setSelectedValue(e.target.value)}
                    required
                    aria-invalid={hasError || undefined}
                    className={controlClass}
                >
                    {options.map(opt => (
                        <option key={opt.value} value={opt.value}>
                            {opt.label}
                        </option>
                    ))}
                </select>
                <ChevronDown
                    size={15}
                    className={`pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 ${FIELD_STYLES.adornment}`}
                />
            </div>
            {selectedDescription && <FieldHelp>{selectedDescription}</FieldHelp>}
            <FieldError message={errorMessage} />
        </Field>
    )
}
