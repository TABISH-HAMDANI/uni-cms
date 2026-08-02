import Link from 'next/link'
import ProductTour from '@/components/marketing/product-tour'
import { SiteHeader } from '@/components/marketing/site-header'
import { SiteFooter } from '@/components/marketing/site-footer'
import {
  Chip,
  ColLabel,
  Eyebrow,
  ModuleIcon,
  TrustRows,
  TRUST_ROWS,
} from '@/components/marketing/primitives'
import { buttonClass } from '@/components/ui/button'
import { FIELD_STYLES } from '@/components/form/field-surface'

/* Primitives, the sticky header and the footer live in
   src/components/marketing/ so the auth pages render the same
   components rather than a second copy of the same utility strings. */

/* ── Page ──────────────────────────────────────────────────── */

// overflow-x-clip (not -hidden) on the root: `hidden` would make it a scroll
// container and silently break the sticky header and sticky FAQ column.
export default function Home() {
  return (
    <div className="min-h-screen bg-paper font-ui text-ink overflow-x-clip">

      {/* ══ Sticky navigation ══
          Stays available the whole scroll so the primary action is never
          more than one glance away on a long evaluation page. Shared with
          the auth pages — see components/marketing/site-header.tsx. */}
      <SiteHeader />

      <main>

        {/* ══ Hero ══
            Left-aligned rather than centred: a single ragged-right column
            gives the eye one fixed starting edge, so the claim, the
            explanation and the button read as one continuous thought. */}
        <section className="relative border-b border-rule overflow-hidden">
          <div className="absolute inset-0 bg-grid-hero pointer-events-none" aria-hidden="true" />
          <div className="relative max-w-[1180px] mx-auto px-6 lg:px-12 pt-14 lg:pt-16">

            <div className="animate-fade-up flex flex-wrap items-center gap-2.5 mb-[22px]">
              <span className="font-data text-[10.5px] tracking-[0.16em] uppercase text-brick bg-brick-soft border border-brick-line rounded-[5px] px-[9px] py-[5px]">
                One system for your whole campus
              </span>
              <span className="font-data text-[11px] text-muted">
                courses · people · attendance · results
              </span>
            </div>

            <h1 className="animate-fade-up animate-delay-100 display display-hero text-[2.5rem] sm:text-[3.25rem] lg:text-[58px] max-w-[16ch] mb-0">
              Less paperwork. More time for students.
            </h1>

            <p className="animate-fade-up animate-delay-200 text-[16.5px] leading-[1.6] text-ink-soft max-w-[62ch] mt-[22px]">
              UniCMS brings enrolment, attendance, grading, announcements, departments
              and reporting together in one place — so your staff stop stitching
              spreadsheets together and start seeing the whole picture of every student.
            </p>

            <div className="animate-fade-up animate-delay-300 flex flex-col sm:flex-row sm:flex-wrap gap-3 mt-7">
              <Link href="/signup" className={buttonClass({ size: 'lg' })}>
                Book a walkthrough
              </Link>
              <a href="#tour" className={buttonClass({ variant: 'secondary', size: 'lg' })}>
                See how it works
              </a>
            </div>

            <ul className="animate-fade-up animate-delay-400 flex flex-wrap gap-x-[26px] gap-y-2 font-data text-[11.5px] text-muted mt-[26px]">
              <li>50+ institutions*</li>
              <li>Live in under a week*</li>
              <li>FERPA-aligned</li>
              <li>No spreadsheets to maintain</li>
            </ul>

            {/* Dashboard preview — a real screen, not an abstract illustration.
                Evaluators want to picture their own staff using it. */}
            <div className="animate-fade-up animate-delay-500 mt-10 rounded-t-xl border border-b-0 border-rule bg-surface overflow-hidden shadow-pop">

              {/* Browser chrome */}
              <div className="flex items-center gap-3 px-3.5 py-[11px] border-b border-rule bg-surface-alt">
                <div className="flex gap-[5px] shrink-0" aria-hidden="true">
                  <span className="w-[9px] h-[9px] rounded-full bg-rule-strong" />
                  <span className="w-[9px] h-[9px] rounded-full bg-rule-strong" />
                  <span className="w-[9px] h-[9px] rounded-full bg-rule-strong" />
                </div>
                <div className="flex-1 flex justify-center min-w-0">
                  <span className="font-data text-[11px] text-muted bg-surface border border-rule rounded-[5px] px-3 py-[3px] truncate">
                    app.unicms.edu / registrar
                  </span>
                </div>
                <span className="hidden sm:flex items-center gap-1.5 font-data text-[10px] text-status shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-status" aria-hidden="true" />
                  live
                </span>
              </div>

              {/* App body */}
              <div className="flex">

                {/* Sidebar */}
                <aside className="hidden md:flex w-[206px] shrink-0 flex-col p-3 border-r border-rule bg-surface-sub">
                  <div className="rounded-lg border border-rule bg-surface px-2.5 py-[9px] mb-4">
                    <ColLabel className="block">Your university</ColLabel>
                    <div className="flex items-center gap-[7px] mt-[5px]">
                      <span className="w-4 h-4 rounded-[4px] bg-chart-bar grid place-items-center shrink-0" aria-hidden="true">
                        <span className="w-[5px] h-[5px] rounded-[1px] bg-paper" />
                      </span>
                      <span className="text-[12.5px] font-medium">Riverbend University</span>
                    </div>
                    <p className="font-data text-[10px] text-brick mt-[5px]">Registrar&rsquo;s office</p>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    {[
                      { label: 'Overview', active: true },
                      { label: 'Courses' },
                      { label: 'Attendance' },
                      { label: 'Grades' },
                      { label: 'Announcements' },
                      { label: 'Departments' },
                      { label: 'Reports' },
                    ].map(item => (
                      <div
                        key={item.label}
                        className={`flex items-center gap-[9px] px-[9px] py-[7px] rounded-md text-[12.5px] ${
                          item.active
                            ? 'bg-brick-soft text-brick font-medium'
                            : 'text-ink-soft'
                        }`}
                      >
                        <span
                          className={`w-[11px] h-[11px] rounded-[3px] border-[1.5px] shrink-0 ${
                            item.active ? 'border-brick' : 'border-rule-strong'
                          }`}
                          aria-hidden="true"
                        />
                        {item.label}
                      </div>
                    ))}
                  </div>
                </aside>

                {/* Main panel */}
                <div className="flex-1 min-w-0 p-4 sm:px-[18px] sm:pt-4 sm:pb-[22px]">
                  <p className="font-data text-[10.5px] text-muted mb-3.5 truncate">
                    Registrar / Autumn 2026 / <span className="text-ink">BIO 240 — Cell Biology</span>
                  </p>

                  <div className="grid grid-cols-3 gap-2.5 mb-4">
                    {[
                      { label: 'Enrolled', value: '214', tone: 'text-ink' },
                      { label: 'Attendance', value: '93.2%', tone: 'text-ink' },
                      { label: 'To grade', value: '28', tone: 'text-brick' },
                    ].map(s => (
                      <div key={s.label} className="rounded-lg border border-rule bg-surface px-[11px] py-2.5">
                        <ColLabel className="block truncate">{s.label}</ColLabel>
                        <p className={`display-num text-[20px] sm:text-[25px] tabular-nums mt-0.5 ${s.tone}`}>{s.value}</p>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-lg border border-rule overflow-x-auto">
                    <table className="w-full min-w-[380px] text-left border-collapse">
                      <thead>
                        <tr className="bg-surface-alt">
                          {['Student', 'ID', 'Avg', 'Grade'].map(h => (
                            <th key={h} className="font-normal text-left px-3 py-2 border-b border-rule">
                              <ColLabel>{h}</ColLabel>
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          { n: 'Nadia Halvorsen', id: 'RBU-20418', avg: '92', g: 'A' },
                          { n: 'Tobias Okonkwo', id: 'RBU-20477', avg: '85', g: 'B+' },
                          { n: 'Elena Marchetti', id: 'RBU-20512', avg: '90', g: 'A−', hot: true },
                          { n: 'Samuel Adeyemi', id: 'RBU-20536', avg: '74', g: 'C+' },
                        ].map((r, i, arr) => (
                          <tr
                            key={r.id}
                            className={`${i < arr.length - 1 ? 'border-b border-rule-soft' : ''} ${
                              r.hot ? 'bg-surface shadow-marker' : ''
                            }`}
                          >
                            <td className="text-[12.5px] px-3 py-[9px] whitespace-nowrap">{r.n}</td>
                            <td className="font-data text-[11.5px] text-muted px-3 py-[9px]">{r.id}</td>
                            <td className="text-[12.5px] tabular-nums px-3 py-[9px]">{r.avg}</td>
                            <td className="text-[12.5px] font-medium px-3 py-[9px]">{r.g}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ══ Modules ══
            Six equal cards in one hairline field. Sharing a single frame
            says "one system, six surfaces" — the opposite of the
            bolted-together tools most institutions are replacing. */}
        <section id="modules" className="scroll-mt-24 border-b border-rule">
          <div className="max-w-[1180px] mx-auto px-6 lg:px-12 py-14 lg:py-[60px]">
            <div className="max-w-[660px]">
              <Eyebrow>Every module included</Eyebrow>
              <h2 className="display text-[2rem] lg:text-[40px]">
                Everything your campus runs on, together.
              </h2>
              <p className="text-base leading-[1.6] text-ink-soft mt-4">
                No re-typing the same student into four different systems, and no waiting
                overnight for one to catch up with another. Enrolment, attendance, grades
                and reporting all read from the same record.
              </p>
            </div>

            {/* 1px gaps over a tinted ground give six cards one shared frame */}
            <div className="rule-field grid sm:grid-cols-2 border border-rule rounded-xl overflow-hidden mt-9">
              {[
                {
                  n: '01', icon: 'courses' as const,
                  title: 'Courses & enrolment',
                  desc: 'Publish your catalogue once, then let students enrol, join waitlists and change sections inside the rules you set — without a queue outside the registrar’s door.',
                  chips: ['Prerequisites', 'Waitlists'],
                },
                {
                  n: '02', icon: 'attendance' as const,
                  title: 'Attendance',
                  desc: 'Take a register in seconds from any device, record lateness and excused absence properly, and get an early warning the moment a student starts slipping.',
                  chips: ['Quick register', 'Early warnings'],
                },
                {
                  n: '03', icon: 'grading' as const,
                  title: 'Assignments & grading',
                  desc: 'Mark against your own criteria, moderate as a team, and release results to students only when the department is ready to stand behind them.',
                  chips: ['Marking guides', 'Release control'],
                },
                {
                  n: '04', icon: 'announcements' as const,
                  title: 'Announcements',
                  desc: 'Reach exactly the right people — one seminar group, one department, or every student on campus — and see who has actually read it.',
                  chips: ['Targeted sending', 'Read receipts'],
                },
                {
                  n: '05', icon: 'departments' as const,
                  title: 'Departments & people',
                  desc: 'Mirror the way your institution really reports, then give every dean, lecturer and student the right level of access automatically as they join or move on.',
                  chips: ['Org structure', 'Automatic access'],
                },
                {
                  n: '06', icon: 'reports' as const,
                  title: 'Reports & insight',
                  desc: 'See retention, results and teaching load at a glance, answer a governor’s question in the meeting, and export the packs your accreditors ask for.',
                  chips: ['Live dashboards', 'Accreditation packs'],
                },
              ].map(({ n, icon, title, desc, chips }) => (
                <article
                  key={n}
                  className="group bg-surface px-[22px] py-6 hover:bg-surface-sub transition-colors duration-300"
                >
                  <div className="flex items-center justify-between mb-[18px]">
                    <ModuleIcon name={icon} />
                    <span className="font-data text-[10px] text-muted tabular-nums">{n}</span>
                  </div>
                  <h3 className="text-[17px] font-semibold tracking-[-0.01em]">{title}</h3>
                  <p className="text-[14.5px] leading-[1.6] text-ink-soft mt-2.5">{desc}</p>
                  <div className="flex flex-wrap gap-1.5 mt-3.5">
                    {chips.map(c => <Chip key={c}>{c}</Chip>)}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ══ Statistics ══
            A dark band pulls the eye up short between two long light
            sections, and gives four proof numbers a page of their own. */}
        <section className="bg-night text-night-ink">
          <div className="max-w-[1180px] mx-auto px-6 lg:px-12 py-12 lg:py-[46px]">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
              {[
                { v: '50+', l: 'Universities running on UniCMS' },
                { v: '1.2M', l: 'Student records kept up to date' },
                { v: '99.98%', l: 'Uptime over the past twelve months' },
                { v: '6 hrs', l: 'Saved per staff member each week' },
              ].map(s => (
                <div key={s.l}>
                  <p className="display-num text-[2.25rem] lg:text-[44px] tabular-nums">
                    {s.v}<span className="text-night-brick align-super text-[0.5em]">*</span>
                  </p>
                  <p className="text-[13.5px] leading-[1.5] text-night-soft mt-2.5 max-w-[15rem]">{s.l}</p>
                </div>
              ))}
            </div>
            <p className="font-data text-[10.5px] tracking-[0.04em] text-night-muted mt-[26px]">
              * Placeholder figures for layout — replace with verified numbers before launch.
            </p>
          </div>
        </section>

        {/* ══ Product tour ══
            Organised by job, not by feature. Buyers picture a Tuesday
            morning, so each tab shows one task from start to finish with
            the supporting panel that makes the decision. The three jobs
            live behind a tab rail (<ProductTour/>) rather than stacked —
            the section stays one screen tall and the reader chooses. */}
        <section id="tour" className="scroll-mt-24 border-b border-rule">
          <div className="max-w-[1180px] mx-auto px-6 lg:px-12 py-14 lg:py-[60px]">
            <div className="max-w-[640px]">
              <Eyebrow>See it in action</Eyebrow>
              <h2 className="display text-[2rem] lg:text-[40px]">Three everyday jobs, end to end.</h2>
              <p className="text-base leading-[1.6] text-ink-soft mt-4">
                The tasks your registrars and lecturers actually spend their week on —
                shown as they appear on screen, with nothing hidden behind a login.
              </p>
            </div>

            <ProductTour />
          </div>
        </section>

        {/* ══ Security & trust ══
            Placed before the closing ask on purpose. For anyone buying a
            system that holds student records, "is this safe" is the
            question that has to be settled before "how do I start". */}
        <section id="security" className="scroll-mt-24 bg-night text-night-ink">
          <div className="max-w-[1180px] mx-auto px-6 lg:px-12 py-14 lg:py-[60px]">
            <div className="flex flex-col lg:flex-row gap-9 items-start">

              <div className="flex-1 min-w-0 lg:max-w-[520px]">
                <Eyebrow tone="night">Security &amp; trust</Eyebrow>
                <h2 className="display text-[2rem] lg:text-[40px]">Your records stay yours.</h2>
                <p className="text-base leading-[1.65] text-night-soft mt-4">
                  Student data is the most sensitive thing your institution holds.
                  Every university on UniCMS keeps its records in its own space —
                  separate from every other institution, and visible only to the
                  people you choose.
                </p>

                {/* Same rows, same wording, on /login — the copy lives in
                    TRUST_ROWS so the two surfaces cannot drift apart. */}
                <TrustRows items={TRUST_ROWS} className="mt-6" />
              </div>

              {/* Separation diagram — one platform, three institutions,
                  no shared shelf between them. */}
              <div className="flex-1 min-w-0 w-full rounded-xl border border-night-rule bg-night-panel p-5 lg:p-[22px]">
                <div className="rounded-lg border border-dashed border-night-rule-strong px-3.5 py-[11px] flex flex-wrap items-center justify-between gap-2">
                  <p className="font-data text-[10.5px] tracking-[0.1em] uppercase text-night-soft">UniCMS</p>
                  <p className="font-data text-[10px] text-night-muted">holds no student records</p>
                </div>

                <div className="flex justify-center py-2.5" aria-hidden="true">
                  <span className="w-px h-[22px] bg-night-rule-strong" />
                </div>

                <div className="grid grid-cols-3 gap-2.5">
                  {[
                    { n: 'Northgate University', s: 'Registrar · 248 staff', c: 'bg-chart-bar' },
                    { n: 'Ashfield State', s: 'Registrar · 610 staff', c: 'bg-chart-alt-a' },
                    { n: 'Portmoor Institute', s: 'Registrar · 92 staff', c: 'bg-chart-alt-b' },
                  ].map((t, ti) => (
                    <div key={t.n} className="rounded-[9px] border border-night-rule bg-night-deep px-[11px] py-3 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className={`w-3.5 h-3.5 rounded-[3px] ${t.c}`} aria-hidden="true" />
                        <span className="w-[9px] h-[11px] rounded-[2px] border-[1.2px] border-night-rule-strong" aria-hidden="true" />
                      </div>
                      <p className="text-[12.5px] font-medium leading-tight mt-2.5">{t.n}</p>
                      <p className="font-data text-[9.5px] text-night-muted mt-0.5 truncate">{t.s}</p>
                      <div className="flex gap-[3px] mt-2.5" aria-hidden="true">
                        {[0, 1, 2].map(d => (
                          <span
                            key={d}
                            className={`h-[3px] flex-1 rounded-full ${d === ti ? 'bg-night-brick' : 'bg-night-rule'}`}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="rounded-[9px] border border-night-rule bg-night-deep px-3.5 py-3.5 mt-3.5">
                  <ColLabel tone="night" className="!tracking-[0.12em]">
                    If someone asks for records that aren&rsquo;t theirs
                  </ColLabel>
                  <div className="flex items-center gap-2.5 mt-3">
                    <span className="font-data text-[10.5px] text-night-soft whitespace-nowrap">Ashfield State</span>
                    <span className="flex-1 relative h-4 min-w-0" aria-hidden="true">
                      {/* A dashed rule, drawn as a border rather than a repeating
                          gradient — the system has no gradients (CLAUDE.md §12). */}
                      <span className="absolute inset-x-0 top-[7.5px] border-t border-dashed border-night-rule-strong" />
                      <span className="absolute top-1 left-[40%] w-2 h-2 rounded-full bg-night-brick" />
                    </span>
                    <span className="w-0.5 h-[34px] rounded-full bg-brick shrink-0" aria-hidden="true" />
                    <span className="font-data text-[10.5px] text-night-soft whitespace-nowrap">Northgate</span>
                  </div>
                  <p className="font-data text-[10.5px] leading-[1.5] text-night-brick mt-3">
                    Blocked before it reaches anything — and written into your own record of who asked for what.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ══ Testimonials ══
            Three voices, one per role that has to say yes: the dean who
            approves it, the lecturer who uses it daily, the registrar who
            owns the outcome. Each quote names a saved cost, not a feeling. */}
        <section className="border-b border-rule">
          <div className="max-w-[1180px] mx-auto px-6 lg:px-12 py-14 lg:py-[60px]">
            <div className="max-w-[640px]">
              <Eyebrow>In their words</Eyebrow>
              <h2 className="display text-[2rem] lg:text-[40px]">
                Run by the people who run universities.
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-2.5 mt-9">
              {[
                {
                  q: 'Enrolment week used to mean twelve people and one shared spreadsheet nobody trusted. Last term it was three people and a lot less coffee.',
                  n: 'Dr Sarah Mitchell',
                  r: 'Dean of Academic Affairs',
                  u: 'Westbrook University',
                },
                {
                  q: 'I take the register on my phone before the lecture starts, and the students who need a conversation are flagged before I have left the room.',
                  n: 'Prof. James Okafor',
                  r: 'Senior Lecturer, Computer Science',
                  u: 'Northern Tech Institute',
                },
                {
                  q: 'Our accreditation pack used to cost me a month of evenings. This year I exported it in an afternoon and spent the rest of the week with students.',
                  n: 'Aisha Rahman',
                  r: 'University Registrar',
                  u: 'Atlantic State University',
                },
              ].map(t => (
                <figure
                  key={t.n}
                  className="lift rounded-xl border border-rule bg-surface p-[22px] flex flex-col hover:border-rule-strong"
                >
                  <blockquote className="display-quote text-[19px] flex-1">
                    &ldquo;{t.q}&rdquo;
                  </blockquote>
                  <figcaption className="pt-4 mt-5 border-t border-rule">
                    <p className="text-[13px] font-semibold">{t.n}</p>
                    <p className="font-data text-[10.5px] leading-[1.5] text-muted mt-1.5">
                      {t.r}<br />{t.u}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>

            <p className="font-data text-[10.5px] text-muted mt-5">
              * Illustrative quotes for layout — replace with approved customer quotes before launch.
            </p>
          </div>
        </section>

        {/* ══ FAQ ══
            The heading column stays put while the answers scroll, so the
            reader never loses the thread. Native disclosure elements keep
            it keyboard-operable and searchable without any scripting. */}
        <section id="faq" className="scroll-mt-24 border-b border-rule">
          <div className="max-w-[1180px] mx-auto px-6 lg:px-12 py-14 lg:py-[60px]">
            <div className="flex flex-col lg:flex-row gap-10">

              <div className="lg:w-[340px] shrink-0 lg:sticky lg:top-24 self-start">
                <Eyebrow>Common questions</Eyebrow>
                <h2 className="display text-[2rem] lg:text-[40px]">
                  What committees ask us first.
                </h2>
                <p className="text-[15px] leading-[1.6] text-ink-soft mt-3.5">
                  Something we haven&rsquo;t covered here? Ask us directly and
                  we&rsquo;ll answer in writing, on the record.
                </p>
                <Link
                  href="/signup"
                  className="link-line inline-block text-[13.5px] font-medium text-brick mt-3.5"
                >
                  Talk to our team →
                </Link>
              </div>

              <div className="faq flex-1 min-w-0 border-t border-rule-strong">
                {[
                  {
                    q: 'How long does it take to get up and running?',
                    a: 'Most institutions are live in under a week*. We import your catalogue, staff list and student records, you check a sample against what you already have, then one department goes live while everyone else carries on as normal.',
                  },
                  {
                    q: 'Can we move over without disrupting the current term?',
                    a: 'Yes. Most universities run one term side by side. Your existing system stays available to read while a single department works in UniCMS, and nothing is switched off until you say so.',
                  },
                  {
                    q: 'Who can see our students’ records?',
                    a: 'Only the people you give access to. If our support team ever needs to look at something to help you, someone at your institution has to approve it first, the access ends on its own, and it appears in your own records with exactly what was seen.',
                  },
                  {
                    q: 'Will it fit the way our university already works?',
                    a: 'Your grading scales, term dates, attendance rules, transcript templates and role names are all yours to set. Updates never quietly change a setting you chose, and your configuration is kept version by version so you can see what changed and when.',
                  },
                  {
                    q: 'What does it cost?',
                    a: 'Pricing is per student, billed annually, with every module included — there are no separate licences for reporting or attendance, and no charge per member of staff. We quote against your real enrolment numbers on the walkthrough, before any commitment.',
                  },
                  {
                    q: 'What happens to our data if we leave?',
                    a: 'You export everything — records, documents and history — in standard formats, whenever you want, without raising a ticket. When you close the account we delete your data and confirm the deletion in writing.',
                  },
                ].map(item => (
                  /* Every row open by default, as in the reference: the
                     answers are the substance of this section, and the
                     disclosure still collapses on click. */
                  <details key={item.q} open className="group border-b border-rule-strong">
                    <summary className="flex items-baseline justify-between gap-4 pt-4 text-[15.5px] font-medium hover:text-brick transition-colors duration-300">
                      <span className="min-w-0">{item.q}</span>
                      <span className="faq-arrow font-data text-[17px] leading-none text-brick" aria-hidden="true">
                        →
                      </span>
                    </summary>
                    <p className="faq-body text-[14.5px] leading-[1.65] text-ink-soft mt-2 pb-4 pr-0 lg:pr-[34px]">
                      {item.a}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ══ Final CTA ══
            One field, one button, and the three things people want to know
            before they hand over an email address. */}
        <section className="bg-paper">
          <div className="max-w-[1180px] mx-auto px-6 lg:px-12 py-14 lg:py-[60px]">
            <div className="relative rounded-[14px] border border-rule bg-surface overflow-hidden p-7 sm:p-11">
              <div className="absolute inset-0 bg-grid-panel pointer-events-none" aria-hidden="true" />
              <div className="relative max-w-[640px]">
                <h2 className="display text-[2.1rem] lg:text-[42px]">
                  See it with your own courses.
                </h2>
                <p className="text-base leading-[1.6] text-ink-soft mt-4">
                  Book 45 minutes with someone from our team and we&rsquo;ll walk through
                  UniCMS using your catalogue and your grading rules — not a canned
                  demo. Security and pricing details go out ahead of the call.
                </p>

                <form action="/signup" method="get" className="flex flex-col sm:flex-row gap-2.5 mt-6 max-w-[520px]">
                  <label htmlFor="cta-email" className="sr-only">Your work email address</label>
                  <input
                    id="cta-email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@university.edu"
                    /* The same control every form in the app renders — this
                       field is where that recipe came from, so it reads it
                       back rather than keeping a private copy. */
                    className={`flex-1 min-w-0 ${FIELD_STYLES.control} ${FIELD_STYLES.controlIdle}`}
                  />
                  <button type="submit" className={buttonClass({ size: 'lg' })}>
                    Book a walkthrough
                  </button>
                </form>

                <ul className="flex flex-wrap gap-x-[22px] gap-y-2 font-data text-[11px] text-muted mt-[18px]">
                  {['No commitment', 'Pricing sent in advance', 'Trial account within 48 hours*'].map(m => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ══ Footer ══
            Shared with the auth pages, which render the compact variant. */}
        <SiteFooter />

      </main>
    </div>
  )
}
