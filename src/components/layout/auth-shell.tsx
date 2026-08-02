import { Eyebrow } from '@/components/marketing/primitives'

/* ── Auth shell ────────────────────────────────────────────────
   One layout for sign in and sign up, so the two pages cannot drift
   apart. It reuses the landing page's shell exactly: the 1180px
   container, the `px-6 lg:px-12` gutter, the `py-14 lg:py-[60px]`
   section rhythm, the hero grid bloom and the fade-up entrance.

   Both pages are a single centred column. This component used to take
   `aside` and `mirrored` props for a supporting panel beside the form —
   sign in with a night trust panel, sign up with module cards — but
   neither page has passed them for some time, so the branches and the
   two-column layout they selected have been removed. Bring them back
   from git history if the aside returns; a prop no call site sets is a
   layout nobody is testing. */

interface AuthShellProps {
  eyebrow: string
  title: React.ReactNode
  lead?: React.ReactNode
  /** The form. Rendered inside the standard card. */
  children: React.ReactNode
  /** Line under the card — the link to the other auth page. */
  foot?: React.ReactNode
}

export function AuthShell({ eyebrow, title, lead, children, foot }: AuthShellProps) {
  return (
    <section className="relative flex-1 flex overflow-hidden">
      <div className="absolute inset-0 bg-grid-hero pointer-events-none" aria-hidden="true" />

      {/* `my-auto` centres the column on a tall screen; the section padding
          still applies as a minimum once the content is taller. */}
      <div className="relative w-full my-auto max-w-[1180px] mx-auto px-6 lg:px-12 py-14 lg:py-[60px]">
        <div className="mx-auto w-full max-w-[440px] animate-fade-up">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="display text-[2rem] lg:text-[40px]">{title}</h1>
          {lead && <p className="text-base leading-[1.6] text-ink-soft mt-4">{lead}</p>}

          <div className="rounded-xl border border-rule bg-surface p-5 sm:p-[22px] mt-8">
            {children}
          </div>

          {foot && <div className="mt-5">{foot}</div>}
        </div>
      </div>
    </section>
  )
}
