type ClassValue = string | false | null | undefined

export function cn(...classes: ClassValue[]): string {
    return classes.filter(Boolean).join(' ')
}

type DateFormatStyle = 'long' | 'short' | 'weekday'

const DATE_FORMAT_OPTIONS: Record<DateFormatStyle, Intl.DateTimeFormatOptions> = {
    long: { month: 'long', day: 'numeric', year: 'numeric' },
    short: { month: 'short', day: 'numeric', year: 'numeric' },
    weekday: { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' },
}

export function formatDate(date: string | Date, style: DateFormatStyle = 'long'): string {
    return new Date(date).toLocaleDateString('en-US', DATE_FORMAT_OPTIONS[style])
}

export function unwrapJoin<T>(value: T | T[] | null | undefined): T | null {
    if (Array.isArray(value)) return value[0] ?? null
    return value ?? null
}
