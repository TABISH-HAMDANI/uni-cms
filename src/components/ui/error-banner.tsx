import { AlertCircle } from 'lucide-react'

/* Errors are drawn with brick, not a red — the system has no danger
   token (src/design-tokens/color.md → Semantic status). Same shape as
   the form-level error banner in field-surface.tsx. */
export function ErrorBanner({ message, hint }: { message: string; hint?: string }) {
    return (
        <div role="alert" className="flex items-start gap-2.5 px-3.5 py-3 rounded-lg border border-brick-line bg-brick-soft">
            <AlertCircle size={15} className="text-brick mt-0.5 shrink-0" />
            <div className="min-w-0">
                <p className="text-[13px] leading-[1.5] text-brick-strong">{message}</p>
                {hint && <p className="font-data text-[11px] leading-[1.5] text-brick mt-1">{hint}</p>}
            </div>
        </div>
    )
}
