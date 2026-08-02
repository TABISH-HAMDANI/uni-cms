import Link from 'next/link'
import { ShieldX } from 'lucide-react'
import { SiteHeader } from '@/components/marketing/site-header'
import { SiteFooter } from '@/components/marketing/site-footer'
import { MessageCard } from '@/components/ui/message-card'
import { buttonClass } from '@/components/ui/button'

export default function UnauthorizedPage() {
    return (
        <div className="min-h-screen bg-paper font-ui text-ink flex flex-col overflow-x-clip">
            <SiteHeader sections={null} secondary={{ label: 'Back to home', href: '/' }} primary={{ label: 'Go to dashboard', href: '/dashboard' }} />

            <main className="flex-1 grid place-items-center px-6 py-16 lg:py-24">
                <MessageCard
                    icon={<ShieldX size={20} strokeWidth={1.5} />}
                    eyebrow="403 — Not your records"
                    title="This page belongs to someone else."
                    actions={
                        <>
                            <Link href="/dashboard" className={buttonClass({ size: 'lg' })}>
                                Back to dashboard
                            </Link>
                            <Link href="/login" className={buttonClass({ variant: 'secondary', size: 'lg' })}>
                                Switch account
                            </Link>
                        </>
                    }
                >
                    Your role doesn’t include access to this area. Nothing was shown, and the
                    request is in your institution’s own record of who asked for what. If you
                    think you should have access, your university administrator can grant it.
                </MessageCard>
            </main>

            <SiteFooter variant="compact" />
        </div>
    )
}
