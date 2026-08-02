import { cn } from '@/lib/utils'

/* ── Buttons ───────────────────────────────────────────────────
   src/design-tokens/recipes.md → Buttons. One table for every button
   in the app, on every surface — marketing, auth and dashboard.

   Before this existed the same six strings were re-typed at fourteen
   call sites and had already drifted apart (`py-3` against `py-[13px]`
   on the full-size fill, `px-3 py-1.5` against `px-3.5 py-2` on the
   in-panel action). Compose from here instead of retyping, and restyle
   by editing this table rather than at a call site.

   `buttonClass()` is the escape hatch for the elements that cannot be a
   <button>: a next/link <Link>, an <a>, or the submit inside
   FIELD_STYLES. Everything else should render <Button>. */

export type ButtonVariant =
    /** Filled ink. The default action of a view. */
    | 'primary'
    /** Hairline outline. Pairs with `primary`; never two fills side by side. */
    | 'secondary'
    /** Filled brick. The one action a row exists for — use sparingly. */
    | 'accent'
    /** Outline sized for a brick-soft alert card. */
    | 'quiet'
    /** Mono control — filter pill, export. */
    | 'mono'

export type ButtonSize =
    /** Hero, closing CTA, form submit. */
    | 'lg'
    /** Sticky-nav CTA, modal trigger, page-header action. */
    | 'md'
    /** In-panel action, table-row action. */
    | 'sm'
    /** Micro-control — export, "notify advisor" inside an alert card. */
    | 'xs'

const BASE =
    'inline-flex items-center justify-center gap-2 font-medium whitespace-nowrap transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed disabled:active:scale-100'

/* Radius tracks size, per radius.md: 8px full-size, 7px compact, 6px micro.
   `xs` merges what used to be two near-identical recipes — the mono export
   control and the quiet button on an alert card differed by 2px of padding
   and half a pixel of type, which is drift, not intent. */
const SIZE: Record<ButtonSize, string> = {
    lg: 'text-[14.5px] rounded-lg px-[22px] py-[13px]',
    md: 'text-[13.5px] rounded-[7px] px-4 py-[9px]',
    sm: 'text-[12.5px] rounded-[7px] px-3.5 py-2 gap-1.5',
    xs: 'text-[11px] rounded-md px-3 py-1.5 gap-1.5',
}

/* `active:scale-[0.99]` belongs to the filled variants only — an outline
   button that squeezes reads as a fill that lost its background. */
const VARIANT: Record<ButtonVariant, string> = {
    primary: 'bg-btn text-btn-ink hover:bg-btn-hover active:scale-[0.99]',
    secondary: 'text-ink border border-rule-strong hover:bg-surface-sub',
    accent: 'bg-brick text-btn-ink hover:bg-brick-strong active:scale-[0.99]',
    quiet: 'text-brick-strong border border-brick-line hover:bg-surface',
    mono: 'font-data bg-btn text-btn-ink hover:bg-btn-hover active:scale-[0.99]',
}

interface ButtonClassOptions {
    variant?: ButtonVariant
    size?: ButtonSize
    /** Fill the container — form submits and the buttons in a stacked pair. */
    block?: boolean
    className?: string
}

/** The composed class string, for elements that cannot be a <Button>. */
export function buttonClass({ variant = 'primary', size = 'md', block = false, className }: ButtonClassOptions = {}): string {
    return cn(BASE, SIZE[size], VARIANT[variant], block && 'w-full', className)
}

type ButtonProps = ButtonClassOptions & React.ButtonHTMLAttributes<HTMLButtonElement>

export function Button({ variant, size, block, className, type = 'button', ...props }: ButtonProps) {
    return <button type={type} className={buttonClass({ variant, size, block, className })} {...props} />
}
