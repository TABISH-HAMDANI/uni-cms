import Link from 'next/link'
import { LoginForm } from '@/features/auth/components/LoginForm'
import { AuthShell } from '@/components/layout/auth-shell'
import { SiteHeader } from '@/components/marketing/site-header'

/* ── Sign in ───────────────────────────────────────────────────
   A single-column sign-in form — no aside, no testimonial. */

export default function LoginPage() {
  return (
    <>
      <SiteHeader
        sections={null}
        secondary={{ label: 'Back to home', href: '/', hideOnMobile: true }}
        primary={{ label: 'Create account', href: '/signup' }}
      />

      <AuthShell
        eyebrow="Sign in"
        title="Welcome back."
        lead="Sign in with your university email address to continue."
        foot={
          <p className="text-[13px] text-muted">
            No account yet?{' '}
            <Link href="/signup" className="link-line font-medium text-brick">
              Create one for your university
            </Link>
          </p>
        }
      >
        <LoginForm />
      </AuthShell>
    </>
  )
}
