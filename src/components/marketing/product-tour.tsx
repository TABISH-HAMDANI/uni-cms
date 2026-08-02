'use client'

import { useRef, useState } from 'react'
import { ColLabel } from './primitives'
import { Button } from '@/components/ui/button'
import { Badge, type BadgeTone } from '@/components/ui/badge'
import { TabRail, TabRailScroller, tabChipClass } from '@/components/ui/tab-rail'

/* ── Product tour ──────────────────────────────────────────────
   Three everyday jobs behind one tab rail. Only the selected view
   is mounted, so the section stays the height of a single screen
   instead of scrolling past three of them.

   The rail is a real ARIA tablist: arrow keys move between tabs,
   Home/End jump to the ends, and only the active tab is in the tab
   order — the pattern a screen-reader user expects from tabs. */

const TABS = [
  { id: 'grading', label: 'Mark a class' },
  { id: 'attendance', label: 'Take attendance' },
  { id: 'reporting', label: 'Report across departments' },
] as const

type TabId = (typeof TABS)[number]['id']

export default function ProductTour() {
  const [active, setActive] = useState<TabId>('grading')
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({})

  function onKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    const i = TABS.findIndex(t => t.id === active)
    let next = i

    if (e.key === 'ArrowRight') next = (i + 1) % TABS.length
    else if (e.key === 'ArrowLeft') next = (i - 1 + TABS.length) % TABS.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = TABS.length - 1
    else return

    e.preventDefault()
    const id = TABS[next].id
    setActive(id)
    tabRefs.current[id]?.focus()
  }

  return (
    <>
      {/* ── Tab rail ──
          A segmented control, as in the reference: the whole rail sits on
          the recessed ground and the selected job lifts out of it on a
          pale card. Scrolls sideways on narrow screens rather than
          wrapping, so the three jobs always read as one control. */}
      <TabRailScroller className="mt-9">
        <TabRail role="tablist" aria-label="Product tour" onKeyDown={onKeyDown}>
          {TABS.map(t => {
            const on = t.id === active
            return (
              <button
                key={t.id}
                ref={el => { tabRefs.current[t.id] = el }}
                role="tab"
                id={`tour-tab-${t.id}`}
                aria-selected={on}
                /* Only the selected panel is mounted, so only the selected
                   tab may point at one — a dangling aria-controls is worse
                   than none. */
                aria-controls={on ? `tour-panel-${t.id}` : undefined}
                tabIndex={on ? 0 : -1}
                onClick={() => setActive(t.id)}
                className={tabChipClass(on)}
              >
                {t.label}
              </button>
            )
          })}
        </TabRail>
      </TabRailScroller>

      {/* ── Panels ──
          Keyed on the active id so React remounts on switch and the
          entry animation replays. */}
      <div
        key={active}
        role="tabpanel"
        id={`tour-panel-${active}`}
        aria-labelledby={`tour-tab-${active}`}
        tabIndex={0}
        className="animate-panel-in rounded-xl border border-rule bg-surface overflow-hidden mt-5 focus-visible:outline-2 focus-visible:outline-brick focus-visible:outline-offset-2"
      >

        {/* ── 01 Mark a class ── */}
        {active === 'grading' && (
          <div className="flex flex-col lg:flex-row">
            <div className="flex-1 min-w-0 p-5 lg:px-5 lg:py-[18px]">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-3.5">
                <div>
                  <h3 className="text-[15px] font-semibold">BIO 240 · Lab Report 3</h3>
                  <p className="font-data text-[11px] text-muted mt-[3px]">
                    4 criteria · 40 points · 28 of 214 left to mark
                  </p>
                </div>
                <Button variant="accent" size="sm">
                  Release results
                </Button>
              </div>

              <div className="rounded-lg border border-rule overflow-x-auto">
                <table className="w-full min-w-[460px] text-left border-collapse">
                  <thead>
                    <tr className="bg-surface-alt">
                      {['Student', 'Method', 'Analysis', 'Write-up', 'Total'].map(h => (
                        <th key={h} className="font-normal text-left px-3 py-2 border-b border-rule">
                          <ColLabel>{h}</ColLabel>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { n: 'Nadia Halvorsen', s: ['10', '9', '9'], t: '37' },
                      { n: 'Tobias Okonkwo', s: ['8', '8', '7'], t: '31' },
                      { n: 'Elena Marchetti', s: ['10', '10', '—'], t: 'marking', hot: true },
                      { n: 'Samuel Adeyemi', s: ['7', '6', '7'], t: '26' },
                      { n: 'Grace Lindqvist', s: ['9', '9', '10'], t: '36' },
                    ].map((r, i, arr) => (
                      <tr
                        key={r.n}
                        className={`${i < arr.length - 1 ? 'border-b border-rule-soft' : ''} ${
                          r.hot ? 'bg-surface shadow-marker' : ''
                        }`}
                      >
                        <td className={`text-[13px] px-3 py-[9px] whitespace-nowrap ${r.hot ? 'font-medium' : ''}`}>
                          {r.n}
                        </td>
                        {r.s.map((v, j) => (
                          <td
                            key={j}
                            className={`font-data text-[13px] tabular-nums px-3 py-[9px] ${v === '—' ? 'text-brick' : ''}`}
                          >
                            {v}
                          </td>
                        ))}
                        <td className={`px-3 py-[9px] tabular-nums ${
                          r.hot ? 'font-data text-[12px] text-muted' : 'text-[13px] font-semibold'
                        }`}>
                          {r.t}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <aside className="lg:w-[260px] shrink-0 border-t lg:border-t-0 lg:border-l border-rule bg-surface-sub p-5 lg:px-4 lg:py-[18px]">
              <ColLabel>Marking guide · Write-up</ColLabel>
              <div className="flex flex-col gap-2 mt-3">
                {[
                  { t: 'Excellent · 10', d: 'Argument, evidence and limitations all clearly stated.' },
                  { t: 'Solid · 8', d: 'Evidence is there, limitations only lightly covered.', on: true },
                  { t: 'Emerging · 6', d: 'Argument is not yet supported by the results shown.' },
                ].map(o => (
                  <div
                    key={o.t}
                    className={`rounded-[7px] border px-2.5 py-[9px] transition-colors duration-300 ${
                      o.on
                        ? 'border-[1.5px] border-brick bg-brick-soft'
                        : 'border-rule bg-surface hover:border-rule-strong'
                    }`}
                  >
                    <p className={`text-[12.5px] font-medium ${o.on ? 'text-brick-strong' : ''}`}>{o.t}</p>
                    <p className={`text-[11.5px] leading-[1.45] mt-0.5 ${o.on ? 'text-brick' : 'text-muted'}`}>{o.d}</p>
                  </div>
                ))}
              </div>
              <p className="text-[11.5px] leading-[1.5] text-muted mt-4 pt-3.5 border-t border-rule">
                Every mark is saved with the marker&rsquo;s name and the time it changed,
                so a query about a grade takes minutes to answer instead of days.
              </p>
            </aside>
          </div>
        )}

        {/* ── 02 Take attendance ── */}
        {active === 'attendance' && (
          <div className="flex flex-col lg:flex-row">
            <div className="flex-1 min-w-0 p-5 lg:px-5 lg:py-[18px]">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-3.5">
                <div>
                  <h3 className="text-[15px] font-semibold">CHM 118 · Session 14 · Wed 10:00</h3>
                  <p className="font-data text-[11px] text-muted mt-[3px]">
                    176 present · 7 late · 11 absent · 4 excused
                  </p>
                </div>
                <Button variant="accent" size="sm">
                  Close register
                </Button>
              </div>

              <ul className="flex flex-col gap-1.5">
                {([
                  { n: 'Nadia Halvorsen', id: 'RBU-20418', s: 'Present', tone: 'good' },
                  { n: 'Tobias Okonkwo', id: 'RBU-20477', s: 'Late · 6 min', tone: 'warn' },
                  { n: 'Samuel Adeyemi', id: 'RBU-20536', s: 'Absent · 4th', tone: 'attention', hot: true },
                  { n: 'Elena Marchetti', id: 'RBU-20512', s: 'Present', tone: 'good' },
                ] satisfies { n: string; id: string; s: string; tone: BadgeTone; hot?: boolean }[]).map(r => (
                  <li
                    key={r.id}
                    className={`flex items-center gap-3 rounded-lg border px-3 py-2.5 ${
                      r.hot ? 'border-[1.5px] border-brick bg-brick-soft' : 'border-rule bg-surface'
                    }`}
                  >
                    <span className={`text-[13px] flex-1 min-w-0 truncate ${r.hot ? 'font-medium' : ''}`}>{r.n}</span>
                    <span className={`font-data text-[11px] hidden sm:inline ${r.hot ? 'text-brick' : 'text-muted'}`}>
                      {r.id}
                    </span>
                    <Badge label={r.s} tone={r.tone} />
                  </li>
                ))}
              </ul>
            </div>

            <aside className="lg:w-[260px] shrink-0 border-t lg:border-t-0 lg:border-l border-rule bg-surface-sub p-5 lg:px-4 lg:py-[18px]">
              <ColLabel>Term pattern · Samuel Adeyemi</ColLabel>
              <p className="sr-only">
                Nine sessions this term: three attended, one late, five absent.
              </p>
              <div className="grid grid-cols-9 gap-1 mt-3" aria-hidden="true">
                {['good', 'good', 'warn', 'good', 'brick', 'brick', 'good', 'brick', 'brick'].map((t, i) => (
                  <span
                    key={i}
                    className={`h-[22px] rounded-[3px] ${
                      t === 'good' ? 'bg-good' : t === 'warn' ? 'bg-chart-amber' : 'bg-brick'
                    }`}
                  />
                ))}
              </div>

              <div className="rounded-lg border border-brick-line bg-brick-soft p-[11px] mt-3.5">
                <p className="text-[12.5px] font-semibold text-brick-strong">Worth a check-in</p>
                <p className="text-[11.5px] leading-[1.45] text-brick mt-1">
                  Your rule: a fourth unexplained absence lets the student&rsquo;s advisor know.
                </p>
                <Button variant="quiet" size="xs" className="mt-2.5">
                  Notify advisor
                </Button>
              </div>

              <p className="text-[11.5px] leading-[1.5] text-muted mt-3.5">
                You decide what counts as a concern and who hears about it —
                UniCMS watches for it every session, so nobody has to remember to check.
              </p>
            </aside>
          </div>
        )}

        {/* ── 03 Report across departments ── */}
        {active === 'reporting' && (
          <div className="p-5 lg:px-5 lg:py-[18px]">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div>
                <h3 className="text-[15px] font-semibold">Autumn 2026 · Withdrawal rate by department</h3>
                <p className="font-data text-[11px] text-muted mt-[3px]">6 departments · 1,842 sections</p>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-data text-[11px] text-ink-soft border border-rule-strong rounded-md px-2.5 py-1.5">
                  Autumn 2026
                </span>
                <span className="font-data text-[11px] text-ink-soft border border-rule-strong rounded-md px-2.5 py-1.5">
                  Undergraduate
                </span>
                <Button variant="mono" size="xs">
                  Export
                </Button>
              </div>
            </div>

            {/* Bar chart — the outlier carries the accent so the one
                number worth acting on is the one the eye lands on. */}
            <div className="overflow-x-auto pb-1">
              <div className="min-w-[520px]">
                <div className="flex items-end gap-[22px] h-[190px] border-b border-rule-strong">
                  {[
                    { d: 'Biology', v: 6.2 },
                    { d: 'Chemistry', v: 9.8 },
                    { d: 'Mathematics', v: 17.4, hot: true },
                    { d: 'Physics', v: 11.1 },
                    { d: 'History', v: 7.5 },
                    { d: 'Economics', v: 4.9 },
                  ].map((b, i) => (
                    <div key={b.d} className="flex-1 flex flex-col justify-end items-center gap-2 h-full">
                      <p className={`font-data text-[11px] tabular-nums ${b.hot ? 'text-brick font-medium' : 'text-ink-soft'}`}>
                        {b.v}%
                      </p>
                      <div
                        className={`w-full max-w-[60px] rounded-t-[4px] animate-grow-y animate-delay-${(i + 1) * 100} ${
                          b.hot ? 'bg-brick' : 'bg-chart-bar'
                        }`}
                        style={{ height: `${(b.v / 20) * 100}%` }}
                      />
                    </div>
                  ))}
                </div>
                <div className="flex gap-[22px] pt-2.5">
                  {['Biology', 'Chemistry', 'Mathematics', 'Physics', 'History', 'Economics'].map(d => (
                    <p
                      key={d}
                      className={`flex-1 text-center text-[11.5px] ${
                        d === 'Mathematics' ? 'text-brick font-medium' : 'text-muted'
                      }`}
                    >
                      {d}
                    </p>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-2.5 mt-[18px]">
              {[
                {
                  t: 'One module explains most of it',
                  d: 'MATH 141 accounts for 38% of the department’s withdrawals, concentrated in three large lectures.',
                },
                {
                  t: 'Shared modules only count once',
                  d: 'Students taking a module through two departments are counted once, so the totals reconcile.',
                },
                {
                  t: 'Accreditation pack ready',
                  d: 'The same figures, formatted the way your accreditors ask for them, in one download.',
                },
              ].map(c => (
                <div key={c.t} className="rounded-lg border border-rule bg-surface-sub p-3">
                  <p className="text-[12.5px] font-semibold">{c.t}</p>
                  <p className="text-[11.5px] leading-[1.5] text-muted mt-1">{c.d}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  )
}
