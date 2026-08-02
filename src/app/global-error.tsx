'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { AlertCircle, RotateCcw } from 'lucide-react'
import { MessageCard } from '@/components/ui/message-card'
import { Button, buttonClass } from '@/components/ui/button'
import './globals.css'

interface ErrorProps {
    error: Error & { digest?: string }
    reset: () => void
}

/* This is `global-error.tsx`, not `error.tsx`, because it renders its own
   <html>/<body>. A route-level error.tsx renders *inside* the root layout,
   so emitting a second <html> there is invalid nesting — the file was
   already written to the global-error contract and is now named for it.

   Replacing the root layout means neither its stylesheet nor its next/font
   faces are inherited, so globals.css is imported here directly — that is
   what carries the tokens and .bg-grid-panel. The fonts are genuinely
   unavailable: `.display` falls back to Georgia, which is why this page
   stays plain. */
export default function GlobalError({ error, reset }: ErrorProps) {
    useEffect(() => {
        console.error('[Global Error]', error)
    }, [error])

    return (
        <html lang="en">
            <body className="min-h-screen bg-paper text-ink grid place-items-center px-6 py-16">
                <MessageCard
                    icon={<AlertCircle size={20} strokeWidth={1.5} />}
                    eyebrow="500 — Server error"
                    title="We couldn’t finish that request."
                    reference={error.digest}
                    actions={
                        <>
                            <Button size="lg" onClick={reset}>
                                <RotateCcw size={15} strokeWidth={1.7} />
                                Try again
                            </Button>
                            <Link href="/" className={buttonClass({ variant: 'secondary', size: 'lg' })}>
                                Go home
                            </Link>
                        </>
                    }
                >
                    Your records are untouched. Try again, or come back in a few minutes — if it
                    persists, quote the reference below to your administrator.
                </MessageCard>
            </body>
        </html>
    )
}
