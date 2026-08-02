import { SiteFooter } from '@/components/marketing/site-footer'

/* The auth pages share the landing page's shell: warm paper ground,
   IBM Plex Sans set once and inherited, ink text, and `overflow-x-clip`
   (never `-hidden`, which would make this a scroll container and break
   the sticky header). Each page renders its own <SiteHeader/> so it can
   point the primary action at the *other* auth page.

   Note: this layout still does not redirect an already-signed-in user
   away from /login and /signup — see CLAUDE.md §17. */
export default function AuthLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="min-h-screen flex flex-col bg-paper font-ui text-ink overflow-x-clip">
            {children}
            <SiteFooter variant="compact" />
        </div>
    )
}
