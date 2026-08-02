'use client'

import { X } from 'lucide-react'
import { ColLabel } from '@/components/marketing/primitives'
import { Button } from '@/components/ui/button'

interface FormModalProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    trigger: { icon: React.ReactNode; label: string }
    title: string
    children: React.ReactNode
}

/* Trigger is the compact primary button recipe; the dialog is a 12px
   card with a recessed header, and the only shadow in the system that
   floats a surface off the page. */
export function FormModal({ open, onOpenChange, trigger, title, children }: FormModalProps) {
    return (
        <>
            <Button onClick={() => onOpenChange(true)}>
                {trigger.icon}
                {trigger.label}
            </Button>

            {open && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/40 backdrop-blur-sm">
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-label={title}
                        className="animate-panel-in w-full max-w-md rounded-xl border border-rule bg-surface overflow-hidden shadow-pop"
                    >
                        <div className="flex items-center justify-between gap-3 px-[18px] py-3 border-b border-rule bg-surface-alt">
                            <ColLabel>{title}</ColLabel>
                            <button
                                type="button"
                                onClick={() => onOpenChange(false)}
                                aria-label="Close"
                                className="text-muted hover:text-ink transition-colors duration-300"
                            >
                                <X size={15} />
                            </button>
                        </div>
                        <div className="p-5">{children}</div>
                    </div>
                </div>
            )}
        </>
    )
}
