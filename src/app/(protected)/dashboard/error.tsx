'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { AlertTriangle, RotateCcw } from 'lucide-react'
import { MessageCard } from '@/components/ui/message-card'
import { Button, buttonClass } from '@/components/ui/button'

interface ErrorProps {
    error: Error & { digest?: string }
    reset: () => void
}

export default function DashboardError({ error, reset }: ErrorProps) {
    useEffect(() => {
        console.error('[Dashboard Error]', error)
    }, [error])

    return (
        <div className="grid place-items-center py-16 lg:py-24">
            <MessageCard
                tone="warn"
                icon={<AlertTriangle size={20} strokeWidth={1.5} />}
                eyebrow="Something went wrong"
                title="This page didn’t load."
                as="h2"
                reference={error.digest}
                actions={
                    <>
                        <Button size="lg" onClick={reset}>
                            <RotateCcw size={15} strokeWidth={1.7} />
                            Try again
                        </Button>
                        <Link href="/dashboard" className={buttonClass({ variant: 'secondary', size: 'lg' })}>
                            Go to dashboard
                        </Link>
                    </>
                }
            >
                No data was changed. This is usually temporary — try again, and if it keeps
                happening, send your administrator the reference below.
            </MessageCard>
        </div>
    )
}
