'use client'

import { AlertCircle } from 'lucide-react'
import { FIELD_STYLES } from './field-surface'

interface FormWrapperProps {
  children: React.ReactNode
  error?: string
}

/* Sets the vertical rhythm for a form and renders its top-level error.
   Styling comes from FIELD_STYLES — see components/form/field-surface.tsx. */
export function FormWrapper({ children, error }: FormWrapperProps) {
  const s = FIELD_STYLES

  return (
    <div className={s.form}>
      {error && (
        <div className={s.banner} role="alert">
          <AlertCircle size={15} className={`${s.bannerIcon} mt-0.5 shrink-0`} />
          <p className={s.bannerText}>{error}</p>
        </div>
      )}
      {children}
    </div>
  )
}
