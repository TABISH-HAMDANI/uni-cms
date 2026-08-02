'use client'

import { useFormStatus } from 'react-dom'
import { Loader2 } from 'lucide-react'
import { FIELD_STYLES } from './field-surface'

interface SubmitButtonProps {
  label: string
  loadingLabel?: string
}

/* Reads `useFormStatus()`, so it must render *inside* the <form> it submits. */
export function SubmitButton({ label, loadingLabel = 'Please wait...' }: SubmitButtonProps) {
  const { pending } = useFormStatus()

  return (
    <button type="submit" disabled={pending} className={FIELD_STYLES.submit}>
      {pending && <Loader2 size={15} className="animate-spin" />}
      {pending ? loadingLabel : label}
    </button>
  )
}
