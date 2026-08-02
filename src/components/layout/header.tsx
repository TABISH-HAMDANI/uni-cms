'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { Search, Bell, ChevronDown, LogOut } from 'lucide-react'
import type { DbUser } from '@/types'
import { UserAvatar } from '@/components/ui/user-avatar'
import { RoleBadge } from '@/components/ui/role-badge'
import { ColLabel } from '@/components/marketing/primitives'

/* ── Header ────────────────────────────────────────────────────
   The same 66px sticky bar the marketing site uses (see
   components/marketing/site-header.tsx): translucent paper ground,
   blurred, one hairline underneath. Keeping the height and the ground
   identical is what makes signing in feel like the same product. */

interface HeaderProps {
    dbUser: Pick<DbUser, 'name' | 'email' | 'role'>
}

export function Header({ dbUser }: HeaderProps) {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false)
    const router = useRouter()
    const supabase = createClient()

    const handleLogout = async () => {
        await supabase.auth.signOut()
        router.push('/login')
        router.refresh()
    }

    return (
        <header className="sticky top-0 z-30 h-[66px] shrink-0 bg-paper/90 backdrop-blur-md border-b border-rule">
            <div className="h-full flex items-center gap-3 pl-16 pr-6 lg:pl-6 lg:pr-10">

                {/* Search */}
                <div className="flex-1 min-w-0 max-w-[340px]">
                    <label htmlFor="dashboard-search" className="sr-only">Search</label>
                    <div className="relative">
                        <Search
                            size={14}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none"
                            aria-hidden="true"
                        />
                        <input
                            id="dashboard-search"
                            type="search"
                            placeholder="Search courses, people, records…"
                            className="w-full pl-9 pr-3.5 py-2 rounded-[7px] border border-rule-strong bg-surface text-[13px] text-ink placeholder:text-muted transition-all duration-300 focus:outline-none focus:border-brick focus:ring-2 focus:ring-brick/15"
                        />
                    </div>
                </div>

                <div className="flex-1" />

                <div className="flex items-center gap-3 shrink-0">
                    <RoleBadge role={dbUser.role} hideBelowSm />

                    <button
                        aria-label="Notifications"
                        className="grid place-items-center w-9 h-9 rounded-[7px] text-muted hover:bg-surface hover:text-ink transition-colors duration-300"
                    >
                        <Bell size={16} strokeWidth={1.6} />
                    </button>

                    {/* User menu */}
                    <div className="relative">
                        <button
                            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                            aria-expanded={isDropdownOpen}
                            className="flex items-center gap-2.5 pl-1.5 pr-2.5 py-1.5 rounded-[7px] border border-transparent hover:border-rule hover:bg-surface transition-colors duration-300"
                        >
                            <UserAvatar name={dbUser.name} />
                            <span className="hidden sm:block text-[13px] font-medium text-ink-soft whitespace-nowrap">
                                {dbUser.name}
                            </span>
                            <ChevronDown
                                size={14}
                                className={`hidden sm:block text-muted transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`}
                            />
                        </button>

                        {isDropdownOpen && (
                            <>
                                {/* Click-away overlay */}
                                <div className="fixed inset-0 z-10" onClick={() => setIsDropdownOpen(false)} />

                                <div className="animate-panel-in absolute right-0 mt-2 w-[236px] z-20 rounded-xl border border-rule bg-surface overflow-hidden shadow-pop">
                                    <div className="px-3.5 py-3 border-b border-rule bg-surface-alt">
                                        <ColLabel className="block">Signed in</ColLabel>
                                        <p className="text-[13px] font-medium text-ink truncate mt-1.5">{dbUser.name}</p>
                                        <p className="font-data text-[10.5px] text-muted truncate mt-0.5">{dbUser.email}</p>
                                    </div>
                                    <button
                                        onClick={handleLogout}
                                        className="w-full flex items-center gap-2.5 px-3.5 py-3 text-[13px] font-medium text-brick hover:bg-brick-soft transition-colors duration-300"
                                    >
                                        <LogOut size={15} strokeWidth={1.7} />
                                        Sign out
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </header>
    )
}
