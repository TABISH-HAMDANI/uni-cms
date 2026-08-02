import { getDbUser } from '@/lib/proxy'
import { Sidebar } from '@/components/layout/sidebar'
import { Header } from '@/components/layout/header'

export default async function ProtectedLayout({
    children,
}: {
    children: React.ReactNode
}) {
    // Role is read from the database — not from the JWT or any client-side state.
    // getDbUser() redirects to /login if session is missing or DB record not found.
    const dbUser = await getDbUser()

    return (
        // Same shell as the landing page: warm paper ground, IBM Plex Sans set
        // once and inherited, and `overflow-x-clip` (not -hidden) so the sticky
        // header keeps working. See src/design-tokens/.
        <div className="min-h-screen bg-paper font-ui text-ink flex overflow-x-clip">
            <Sidebar dbUser={dbUser} />
            <div className="flex-1 flex flex-col min-w-0">
                <Header dbUser={dbUser} />
                <main className="flex-1 px-6 py-8 lg:px-10 lg:py-10 min-w-0">
                    {children}
                </main>
            </div>
        </div>
    )
}
