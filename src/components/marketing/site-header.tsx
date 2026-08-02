import Link from 'next/link'
import { Wordmark } from './primitives'
import { buttonClass } from '@/components/ui/button'

/* ── Site header ───────────────────────────────────────────────
   The one sticky navigation bar for every token-surface page —
   landing, sign in, sign up. Sticky so the primary action is never
   more than one glance away on a long evaluation page, and so the
   auth pages keep the same 66px bar the landing page sets up.

   The parent must not be a scroll container (`overflow-x-clip`, not
   `-hidden`) or `sticky` silently stops working. */

export type SiteNavLink = {
  label: string
  href: string
  /** Drop below `sm`, where a long label would push the 66px bar wider than
   *  the viewport. Only for links that have another route on mobile — the
   *  wordmark already goes home. */
  hideOnMobile?: boolean
}

/* Landing anchors. Only rendered on a page that actually has them —
   an auth page passes `sections={null}`. */
export const SITE_SECTIONS: readonly SiteNavLink[] = [
  { label: 'Modules', href: '#modules' },
  { label: 'Product tour', href: '#tour' },
  { label: 'Security', href: '#security' },
  { label: 'FAQ', href: '#faq' },
]

interface SiteHeaderProps {
  /** Anchor nav shown from `lg` up. `null` on pages without in-page sections. */
  sections?: readonly SiteNavLink[] | null
  /** Quiet text link — "Sign in" on the landing page, "Back to home" on auth. */
  secondary?: SiteNavLink
  /** Filled primary action. */
  primary?: SiteNavLink
}

export function SiteHeader({
  sections = SITE_SECTIONS,
  secondary = { label: 'Sign in', href: '/login' },
  primary = { label: 'Book a walkthrough', href: '/signup' },
}: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-paper/90 backdrop-blur-md border-b border-rule">
      <div className="max-w-[1180px] mx-auto px-6 lg:px-12">
        <div className="flex items-center h-[66px] gap-4 lg:gap-[18px]">
          <Link href="/" className="shrink-0">
            <Wordmark />
          </Link>

          {sections && sections.length > 0 && (
            <nav className="hidden lg:flex items-center gap-5 ml-4" aria-label="Sections">
              {sections.map(item => (
                <a
                  key={item.label}
                  href={item.href}
                  className="link-line text-[13.5px] text-ink-soft hover:text-ink transition-colors duration-300"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          )}

          <div className="flex-1" />

          <div className="flex items-center gap-3.5 shrink-0">
            <Link
              href={secondary.href}
              className={`${
                secondary.hideOnMobile ? 'hidden sm:inline' : 'inline'
              } text-[13.5px] font-medium text-ink-soft hover:text-ink transition-colors duration-300 whitespace-nowrap`}
            >
              {secondary.label}
            </Link>
            <Link
              href={primary.href}
              className={buttonClass()}
            >
              {primary.label}
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}
