'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { getGroupedNavForRole } from '@/config/nav'
import type { DbUser } from '@/types'
import { Wordmark, ColLabel } from '@/components/marketing/primitives'
import { UserAvatar } from '@/components/ui/user-avatar'
import { RoleBadge } from '@/components/ui/role-badge'

/* ── Sidebar ───────────────────────────────────────────────────
   The nav rail from the landing page's dashboard preview, at full
   size: a `surface-sub` rail against the paper page, ink labels, and
   the active item on a brick-soft ground. Items and grouping come
   entirely from src/config/nav.ts. */

interface SidebarProps {
    dbUser: Pick<DbUser, 'name' | 'email' | 'role'>
}

export function Sidebar({ dbUser }: SidebarProps) {
    const [isOpen, setIsOpen] = useState(false)
    const pathname = usePathname()

    const groups = getGroupedNavForRole(dbUser.role)

    return (
        <>
            {/* Mobile toggle */}
            <div className="lg:hidden fixed top-3.5 left-4 z-50">
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle sidebar"
                    aria-expanded={isOpen}
                    className="grid place-items-center w-9 h-9 rounded-[7px] border border-rule-strong bg-surface text-ink-soft hover:bg-surface-sub hover:text-ink transition-colors duration-300"
                >
                    {isOpen ? <X size={17} /> : <Menu size={17} />}
                </button>
            </div>

            {/* Mobile backdrop */}
            {isOpen && (
                <div
                    className="lg:hidden fixed inset-0 bg-ink/40 backdrop-blur-sm z-40"
                    onClick={() => setIsOpen(false)}
                />
            )}

            {/* Rail */}
            <aside
                className={[
                    'fixed top-0 left-0 z-40 h-full w-[250px] bg-surface-sub border-r border-rule',
                    // One curve in the system (motion.md) — never Tailwind's ease-in-out.
                    'transition-transform duration-300 ease-[var(--ease)]',
                    // The page itself scrolls (not <main>), so the rail sticks to
                    // the viewport instead of scrolling away on a long table.
                    'lg:sticky lg:top-0 lg:left-auto lg:z-30 lg:h-screen lg:translate-x-0 lg:shrink-0',
                    isOpen ? 'translate-x-0' : '-translate-x-full',
                ].join(' ')}
            >
                <div className="flex flex-col h-full">

                    {/* Wordmark — the same lockup as the marketing nav and footer */}
                    <div className="flex items-center h-[66px] px-5 border-b border-rule shrink-0">
                        <Link href="/dashboard" onClick={() => setIsOpen(false)}>
                            <Wordmark size="sm" />
                        </Link>
                    </div>

                    {/* Nav — grouped by section */}
                    <nav className="flex-1 px-3 py-5 overflow-y-auto space-y-5">
                        {groups.map(({ group, label, items }) => (
                            <div key={group}>
                                {label && <ColLabel className="block px-2.5 mb-2">{label}</ColLabel>}
                                <div className="flex flex-col gap-0.5">
                                    {items.map(item => {
                                        const isActive = pathname === item.href
                                        const Icon = item.icon
                                        return (
                                            <Link
                                                key={item.href}
                                                href={item.href}
                                                onClick={() => setIsOpen(false)}
                                                aria-current={isActive ? 'page' : undefined}
                                                className={[
                                                    'group flex items-center gap-2.5 px-2.5 py-2 rounded-md text-[13.5px] transition-colors duration-300',
                                                    isActive
                                                        ? 'bg-brick-soft text-brick font-medium'
                                                        : 'text-ink-soft hover:bg-surface hover:text-ink',
                                                ].join(' ')}
                                            >
                                                <Icon
                                                    size={16}
                                                    strokeWidth={1.6}
                                                    className={[
                                                        'shrink-0 transition-colors duration-300',
                                                        isActive ? 'text-brick' : 'text-muted group-hover:text-ink-soft',
                                                    ].join(' ')}
                                                />
                                                <span className="truncate">{item.label}</span>
                                            </Link>
                                        )
                                    })}
                                </div>
                            </div>
                        ))}
                    </nav>

                    {/* Signed-in card — the "Your university" card from the preview */}
                    <div className="px-3 pb-4 pt-3 border-t border-rule shrink-0">
                        <div className="rounded-lg border border-rule bg-surface px-2.5 py-[9px]">
                            <ColLabel className="block">Signed in as</ColLabel>
                            <div className="flex items-center gap-2.5 mt-2">
                                <UserAvatar name={dbUser.name} size="sm" />
                                <div className="flex-1 min-w-0">
                                    <p className="text-[12.5px] font-medium truncate leading-tight">{dbUser.name}</p>
                                    <p className="font-data text-[10px] text-muted truncate mt-[3px]">{dbUser.email}</p>
                                </div>
                            </div>
                            <RoleBadge role={dbUser.role} size="sm" className="mt-2.5" />
                        </div>
                    </div>

                </div>
            </aside>
        </>
    )
}
