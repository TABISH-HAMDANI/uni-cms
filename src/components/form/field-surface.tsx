/* ── Field styling ────────────────────────────────────────────
   One table, one visual system. Every form control in the app — auth
   and dashboard alike — reads its classes from here, so a field can
   never be restyled at a call site.

   Every string below is composed from src/design-tokens/ (see
   recipes.md → Forms): the control is the landing page's closing-CTA
   email field, the submit button is the full-size primary button, and
   the label is the <ColLabel> treatment. Errors are drawn with brick,
   since the system has no separate danger token (color.md → Semantic
   status): an invalid field is marked by its ground and border, because
   the focus ring is brick on every field either way.

   This file used to hold two tables — a slate/indigo `app` surface for
   the dashboard and this one for the marketing pages. The dashboard now
   runs on the tokens too, so the seam is gone. It also used to spell out
   the submit and cancel buttons by hand; they now compose from
   components/ui/button.tsx, so there is one button table as well. */

import { buttonClass } from '@/components/ui/button'

interface FieldStyles {
    /** Vertical rhythm between the fields of one form */
    form: string
    /** Label → control → error, inside a single field */
    field: string
    label: string
    labelError: string
    /** Shared control base; the variants below add ground + border. */
    control: string
    controlIdle: string
    controlError: string
    /** Applied alongside `controlIdle` on a read-only field. */
    controlDisabled: string
    /** Eye toggle, select chevron */
    adornment: string
    help: string
    error: string
    banner: string
    bannerIcon: string
    bannerText: string
    submit: string
    /** Quiet button beside a submit — "Cancel" in a modal. */
    cancel: string
}

export const FIELD_STYLES: FieldStyles = {
    form: 'space-y-4',
    field: 'space-y-1.5',
    label: 'block font-data text-[9.5px] tracking-[0.11em] uppercase text-muted',
    labelError: 'block font-data text-[9.5px] tracking-[0.11em] uppercase text-brick',
    control:
        'w-full px-3.5 py-3 rounded-lg border text-[14.5px] text-ink placeholder:text-muted transition-all duration-300 focus:outline-none focus:ring-2',
    controlIdle: 'bg-field border-rule-strong focus:border-brick focus:ring-brick/15',
    controlError: 'bg-brick-soft border-brick focus:border-brick focus:ring-brick/15',
    controlDisabled: 'disabled:bg-surface-alt disabled:text-muted disabled:cursor-not-allowed',
    adornment: 'text-muted hover:text-ink',
    help: 'text-[11.5px] leading-[1.5] text-muted',
    error: 'font-data text-[11px] text-brick',
    banner: 'flex items-start gap-2.5 px-3.5 py-3 rounded-lg border border-brick-line bg-brick-soft',
    bannerIcon: 'text-brick',
    bannerText: 'text-[13px] leading-[1.5] text-brick-strong',
    // The submit and its Cancel are the full-size button pair, straight from
    // components/ui/button.tsx — a form must not own a second button recipe.
    submit: buttonClass({ variant: 'primary', size: 'lg', block: true }),
    cancel: buttonClass({ variant: 'secondary', size: 'lg', block: true }),
}
