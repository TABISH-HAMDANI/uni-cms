import { requireRole } from '@/lib/proxy'
import { getAllowedRoles } from '@/config/nav'
import { PageHeader } from '@/components/dashboard/page-header'
import { Panel } from '@/components/dashboard/panel'
import { UserAvatar } from '@/components/ui/user-avatar'
import { RoleBadge } from '@/components/ui/role-badge'
import { ColLabel } from '@/components/marketing/primitives'
import { InputField } from '@/components/form/input-field'
import { Button } from '@/components/ui/button'

export default async function SettingsPage() {
    const dbUser = await requireRole(getAllowedRoles('/dashboard/settings'))

    return (
        <div className="space-y-8">
            <PageHeader
                eyebrow="System"
                title="Settings."
                description="Your profile and the platform-wide switches. Configuration changes are recorded, so your team can always see what changed and when."
            />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-2.5 items-start">

                <div className="lg:col-span-2 space-y-2.5">
                    <Panel title="Your profile">
                        <div className="flex items-center gap-5 px-5 py-[18px] border-b border-rule-soft">
                            <UserAvatar name={dbUser.name} size="xl" />
                            <div className="min-w-0">
                                <p className="text-[17px] font-semibold tracking-[-0.01em] truncate">{dbUser.name}</p>
                                <p className="font-data text-[11px] text-muted truncate mt-1.5">{dbUser.email}</p>
                                <RoleBadge role={dbUser.role} className="mt-2.5" />
                            </div>
                        </div>
                        <div className="p-5 lg:px-5 lg:py-[18px] space-y-4">
                            <InputField
                                id="settings-name"
                                label="Full name"
                                type="text"
                                defaultValue={dbUser.name}
                                placeholder="Your full name"
                            />
                            <InputField
                                id="settings-email"
                                label="Email address"
                                type="email"
                                defaultValue={dbUser.email}
                                placeholder="you@university.edu"
                                disabled
                            />
                        </div>
                    </Panel>

                    <Panel title="Platform configuration" padded>
                        <div className="space-y-5">
                            <ToggleSetting
                                label="Email notifications"
                                description="Send email alerts for new enrolments, submissions and announcements"
                                defaultChecked
                            />
                            <ToggleSetting
                                label="Audit logging"
                                description="Record every admin action to the audit log table"
                                defaultChecked
                            />
                            <ToggleSetting
                                label="Student self-enrolment"
                                description="Let students enrol in courses without registrar approval"
                            />
                            <ToggleSetting
                                label="Maintenance mode"
                                description="Temporarily close access for everyone except admins"
                            />
                        </div>
                    </Panel>
                </div>

                <div className="space-y-2.5">
                    <Panel title="System info" padded>
                        <div className="space-y-2.5">
                            <InfoRow label="Platform" value="UniCMS" />
                            <InfoRow label="Version" value="1.0.0" />
                            <InfoRow label="Database" value="PostgreSQL / Supabase" />
                            <InfoRow label="Framework" value="Next.js 16" />
                            <InfoRow label="Auth" value="Supabase Auth (SSR)" />
                        </div>
                    </Panel>

                    <Panel title="Danger zone" padded>
                        <p className="text-[12.5px] leading-[1.5] text-ink-soft">
                            These actions cannot be undone. Not yet wired to a server action.
                        </p>
                        <div className="space-y-2 mt-3.5">
                            <DangerAction label="Purge soft-deleted records" />
                            <DangerAction label="Reset all enrolments" />
                        </div>
                    </Panel>
                </div>
            </div>
        </div>
    )
}

function ToggleSetting({ label, description, defaultChecked = false }: {
    label: string
    description: string
    defaultChecked?: boolean
}) {
    return (
        <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
                <p className="text-[13.5px] font-medium">{label}</p>
                <p className="text-[11.5px] leading-[1.5] text-muted mt-1">{description}</p>
            </div>
            <button
                type="button"
                role="switch"
                aria-checked={defaultChecked}
                aria-label={label}
                className={[
                    'relative inline-flex w-10 h-[22px] shrink-0 rounded-full border transition-colors duration-300',
                    defaultChecked ? 'bg-brick border-brick' : 'bg-surface-alt border-rule-strong',
                ].join(' ')}
            >
                <span
                    className={[
                        'pointer-events-none absolute top-[2px] w-4 h-4 rounded-full bg-surface transition-transform duration-300',
                        defaultChecked ? 'translate-x-[20px]' : 'translate-x-[2px]',
                    ].join(' ')}
                />
            </button>
        </div>
    )
}

function InfoRow({ label, value }: { label: string; value: string }) {
    return (
        <div className="flex items-baseline justify-between gap-3">
            <ColLabel>{label}</ColLabel>
            <span className="font-data text-[11px] text-ink-soft text-right">{value}</span>
        </div>
    )
}

/* The most severe state in the system is drawn with brick on a brick-soft
   ground — there is no danger token (src/design-tokens/color.md). */
function DangerAction({ label }: { label: string }) {
    return (
        <Button variant="quiet" size="sm" block disabled className="justify-start bg-brick-soft">
            {label}
        </Button>
    )
}
