/* ── Marketing primitives ──────────────────────────────────────
   The small, repeated pieces of the design-token surface: the mark,
   the three label treatments, the drawn module glyphs and the trust
   rows. Extracted from app/page.tsx so the landing page and the
   auth pages render the *same* components rather than two copies of
   the same utility strings.

   Documented in src/design-tokens/typography.md (labels) and
   recipes.md (chips, night rows). Tokens only — no slate/indigo here. */

/* ── Mark ── the brand glyph: an ink square holding one brick dot */
export function Mark({ size = 'md' }: { size?: 'sm' | 'md' }) {
  const box = size === 'sm' ? 'w-6 h-6 rounded-[5px]' : 'w-[26px] h-[26px] rounded-[5px]'
  const dot = size === 'sm' ? 'w-[9px] h-[9px]' : 'w-2.5 h-2.5'
  return (
    <span className={`${box} border-[1.5px] border-ink grid place-items-center shrink-0`}>
      <span className={`${dot} rounded-[2px] bg-brick`} />
    </span>
  )
}

/* ── Wordmark ── mark + name, the one lockup used in nav and footer */
export function Wordmark({ size = 'md' }: { size?: 'sm' | 'md' }) {
  return (
    <span className="flex items-center gap-2.5">
      <Mark size={size} />
      <span className={`${size === 'sm' ? 'text-[15px]' : 'text-base'} font-semibold tracking-[-0.02em]`}>
        UniCMS
      </span>
    </span>
  )
}

/* ── Eyebrow ── section kicker above a heading */
export function Eyebrow({
  children,
  tone = 'brick',
  className = '',
}: {
  children: React.ReactNode
  tone?: 'brick' | 'night'
  className?: string
}) {
  return (
    <p className={`font-data text-[10.5px] tracking-[0.16em] uppercase mb-3.5 ${
      tone === 'brick' ? 'text-brick' : 'text-night-brick'
    } ${className}`}>
      {children}
    </p>
  )
}

/* ── ColLabel ── small caps label: table headers, panel titles, field labels */
export function ColLabel({
  children,
  tone = 'light',
  className = '',
}: {
  children: React.ReactNode
  tone?: 'light' | 'night'
  className?: string
}) {
  return (
    <span className={`font-data text-[9.5px] tracking-[0.11em] uppercase ${
      tone === 'light' ? 'text-muted' : 'text-night-muted'
    } ${className}`}>
      {children}
    </span>
  )
}

/* ── Chip ── feature tag */
export function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-data text-[10px] text-ink-soft border border-rule-strong rounded px-[7px] py-[3px]">
      {children}
    </span>
  )
}

/* ── Module icons ──────────────────────────────────────────────
   Two-tone line drawings: the ink strokes describe the object, and
   a single brick-filled element marks the part the module acts on.
   Drawn rather than imported so the accent placement is deliberate
   and the weights stay identical across all six. */

const ICON_PATHS = {
  courses: (
    <>
      <rect x="1" y="6" width="20" height="14" rx="2" className="stroke-ink" strokeWidth="1.4" />
      <rect x="9" y="14" width="20" height="14" rx="2" className="fill-brick-soft stroke-brick" strokeWidth="1.4" />
      <path d="M13 21h12M13 24.5h7" className="stroke-brick" strokeWidth="1.2" />
    </>
  ),
  attendance: (
    <>
      <rect x="2" y="8" width="6" height="18" rx="1.5" className="fill-brick-soft stroke-brick" strokeWidth="1.3" />
      <rect x="11" y="13" width="6" height="13" rx="1.5" className="stroke-ink" strokeWidth="1.3" />
      <rect x="20" y="4" width="6" height="22" rx="1.5" className="stroke-ink" strokeWidth="1.3" />
      <path d="M1 29h30" className="stroke-ink" strokeWidth="1.3" />
    </>
  ),
  grading: (
    <>
      <rect x="5" y="3" width="19" height="25" rx="2" className="stroke-ink" strokeWidth="1.4" />
      <path d="M10 11h9M10 16h9M10 21h5" className="stroke-ink" strokeWidth="1.2" />
      <circle cx="24" cy="24" r="7" className="fill-brick-soft stroke-brick" strokeWidth="1.4" />
      <path d="M21 24l2 2 4-4.5" className="stroke-brick" strokeWidth="1.5" />
    </>
  ),
  announcements: (
    <>
      <path d="M3 12h6l9-6v20l-9-6H3z" className="fill-brick-soft stroke-brick" strokeWidth="1.4" />
      <path d="M23 10c2.6 2.2 2.6 9.6 0 12M27 6.5c4.4 4 4.4 15 0 19" className="stroke-ink" strokeWidth="1.3" />
    </>
  ),
  departments: (
    <>
      <rect x="12" y="2" width="10" height="8" rx="1.5" className="fill-brick-soft stroke-brick" strokeWidth="1.4" />
      <rect x="2" y="22" width="10" height="8" rx="1.5" className="stroke-ink" strokeWidth="1.3" />
      <rect x="22" y="22" width="10" height="8" rx="1.5" className="stroke-ink" strokeWidth="1.3" />
      <path d="M17 10v6m0 0H7v6m10-6h10v6" className="stroke-ink" strokeWidth="1.3" />
    </>
  ),
  reports: (
    <>
      <path d="M2 26L11 16l6 5 8-13" className="stroke-brick" strokeWidth="1.6" />
      <circle cx="25" cy="8" r="3" className="fill-brick-soft stroke-brick" strokeWidth="1.4" />
      <path d="M2 3v27h30" className="stroke-ink" strokeWidth="1.3" />
    </>
  ),
} as const

export type ModuleIconName = keyof typeof ICON_PATHS

export function ModuleIcon({ name }: { name: ModuleIconName }) {
  return (
    <svg
      width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true"
      className="shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5"
    >
      {ICON_PATHS[name]}
    </svg>
  )
}

/* ── Trust rows ────────────────────────────────────────────────
   Line icons in the same drawn language, smaller, on a night ground.
   Shared by the landing security band and the sign-in aside so the
   security promise is worded identically in both places. */

const TRUST_ICONS = {
  shield: 'M11 1.5 3 4.6v6c0 5 3.4 8.2 8 9.4 4.6-1.2 8-4.4 8-9.4v-6L11 1.5Z',
  people: 'M8 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm0 0c-3.3 0-6 2-6 4.6V19h12v-3.4C14 13 11.3 11 8 11Zm8.5-6.6a3 3 0 0 1 0 5.9M17 19h4v-3.1c0-1.8-1.3-3.3-3.3-4',
  key: 'M13.5 8.5a4.5 4.5 0 1 1-3.2-4.3M20 2l-7 7M16.5 5.5 19 8',
  log: 'M5 2h9l4 4v14H5V2Zm9 0v4h4M8.5 11h7M8.5 15h4',
} as const

export type TrustIconName = keyof typeof TRUST_ICONS

export function TrustIcon({ name }: { name: TrustIconName }) {
  return (
    <svg
      width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true"
      className="shrink-0 mt-0.5 stroke-night-brick"
      strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"
    >
      <path d={TRUST_ICONS[name]} />
    </svg>
  )
}

export type TrustRow = { icon: TrustIconName; t: string; d: string }

/* The canonical wording. The landing band shows all four; the sign-in
   aside shows the first three. Edit here, not at a call site. */
export const TRUST_ROWS: readonly TrustRow[] = [
  {
    icon: 'shield',
    t: 'Separate by default',
    d: 'Your university’s records sit in their own space. No other institution’s staff, students or reports can reach them.',
  },
  {
    icon: 'people',
    t: 'Access that matches your org chart',
    d: 'Deans, lecturers and students each see only what their role allows, without anyone hand-managing permissions.',
  },
  {
    icon: 'key',
    t: 'Sign in with the accounts you already use',
    d: 'Staff and students use your existing university login, and people who join or leave are handled by your own directory.',
  },
  {
    icon: 'log',
    t: 'A full record of every change',
    d: 'Who changed a grade, who exported a report, who we spoke to in support — all of it visible to your team, whenever you look.',
  },
]

/* A 1px-gap field of night rows that reads as one ruled block. */
export function TrustRows({
  items,
  className = '',
}: {
  items: readonly TrustRow[]
  className?: string
}) {
  return (
    <div className={`rule-field flex flex-col rounded-[10px] overflow-hidden bg-night-rule ${className}`}>
      {items.map(({ icon, t, d }) => (
        <div
          key={t}
          className="flex gap-3.5 bg-night-surface px-4 py-3.5 hover:bg-night-panel transition-colors duration-300"
        >
          <TrustIcon name={icon} />
          <div className="min-w-0">
            <p className="text-[13.5px] font-semibold">{t}</p>
            <p className="text-[13px] leading-[1.5] text-night-soft mt-1">{d}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
