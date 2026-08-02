import { Wordmark } from './primitives'

/* ── Site footer ───────────────────────────────────────────────
   Full version on the landing page. `variant="compact"` keeps only
   the legal bar, which is all an auth page needs below a short form —
   same container, same hairline, same type, no second layout. */

const COLUMNS = [
  { h: 'Product', links: ['Modules', 'Product tour', 'Security', 'Pricing'] },
  { h: 'For institutions', links: ['Getting started', 'Moving your data', 'Accessibility', 'Support'] },
  { h: 'Company', links: ['About', 'Contact', 'Careers', 'Status'] },
] as const

const LEGAL = ['Privacy', 'Terms', 'Cookies'] as const

function LegalBar({ bordered }: { bordered: boolean }) {
  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-x-6 gap-y-2.5 ${
        bordered ? 'mt-8 pt-[18px] border-t border-rule' : ''
      }`}
    >
      <p className="font-data text-[10.5px] text-muted">
        © {new Date().getFullYear()} UniCMS · Figures marked * are placeholders
      </p>
      <ul className="flex flex-wrap items-center gap-[18px]">
        {LEGAL.map(l => (
          <li key={l}>
            <a href="#" className="link-line font-data text-[10.5px] text-muted hover:text-ink transition-colors duration-300">
              {l}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function SiteFooter({ variant = 'full' }: { variant?: 'full' | 'compact' }) {
  if (variant === 'compact') {
    return (
      <footer className="bg-paper-alt border-t border-rule">
        <div className="max-w-[1180px] mx-auto px-6 lg:px-12 py-5">
          <LegalBar bordered={false} />
        </div>
      </footer>
    )
  }

  return (
    <footer className="bg-paper-alt border-t border-rule">
      <div className="max-w-[1180px] mx-auto px-6 lg:px-12 pt-11 pb-7">
        <div className="flex flex-wrap gap-8 lg:gap-10">

          <div className="flex-[1.2] min-w-[220px]">
            <Wordmark size="sm" />
            <p className="text-[13.5px] leading-[1.6] text-ink-soft mt-3 max-w-[32ch]">
              One place to run courses, enrolment, attendance, grading and
              reporting for your whole institution.
            </p>
            <span className="inline-flex items-center gap-[7px] font-data text-[10.5px] text-ink-soft border border-rule-strong bg-surface-sub rounded-full px-[11px] py-[5px] mt-3.5">
              <span className="w-1.5 h-1.5 rounded-full bg-status" aria-hidden="true" />
              All systems operational
            </span>
          </div>

          {COLUMNS.map(col => (
            <div key={col.h} className="flex-1 min-w-[120px]">
              <p className="font-data text-[10px] tracking-[0.14em] uppercase text-muted mb-3">{col.h}</p>
              <ul className="flex flex-col gap-2">
                {col.links.map(l => (
                  <li key={l}>
                    <a href="#" className="link-line text-[13.5px] text-ink-soft hover:text-ink transition-colors duration-300">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <LegalBar bordered />
      </div>
    </footer>
  )
}
