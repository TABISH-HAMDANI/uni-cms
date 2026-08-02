import Link from 'next/link'
import { SignupForm } from '@/features/auth/components/SignupForm'
import { ErrorBanner } from '@/components/ui/error-banner'
import { getUniversitiesForSignup } from '@/features/universities/actions'
import { AuthShell } from '@/components/layout/auth-shell'
import { SiteHeader } from '@/components/marketing/site-header'

/* ── Sign up ───────────────────────────────────────────────────
   A single-column registration form — no aside, no marketing copy.
   Kept intentionally minimal: pick a university, fill in the four
   essential fields, submit. */

export default async function SignupPage() {
  const { data: universities } = await getUniversitiesForSignup()

  return (
    <>
      <SiteHeader
        sections={null}
        secondary={{ label: 'Back to home', href: '/', hideOnMobile: true }}
        primary={{ label: 'Sign in', href: '/login' }}
      />

      <AuthShell
        eyebrow="Sign up"
        title="Create your account."
        foot={
          <p className="text-[13px] text-muted">
            Already have an account?{' '}
            <Link href="/login" className="link-line font-medium text-brick">
              Sign in instead
            </Link>
          </p>
        }
      >
        {universities.length > 0 ? (
          <SignupForm universities={universities} />
        ) : (
          <ErrorBanner
            message="No universities are registered yet, so new accounts can’t be created. Check back once your institution has been added."
            hint="If you expected to see one here, check the public-read policy on the universities table."
          />
        )}
      </AuthShell>
    </>
  )
}
