import { INTL_LOCALE, type Locale } from "./config.ts"

/** Sustituye {0}, {1}… por los valores indicados. */
export function fmt(template: string, ...values: unknown[]): string {
  return template.replace(/\{(\d+)\}/g, (match, index: string) => {
    const value = values[Number(index)]
    return value === undefined || value === null ? "" : String(value)
  })
}

export function formatNumber(value: number, locale: Locale, options?: Intl.NumberFormatOptions): string {
  return new Intl.NumberFormat(INTL_LOCALE[locale], options).format(value)
}

export function formatCurrency(value: number, locale: Locale, currency = "EUR"): string {
  return new Intl.NumberFormat(INTL_LOCALE[locale], {
    style: "currency",
    currency,
    maximumFractionDigits: Number.isInteger(value) ? 0 : 2,
  }).format(value)
}

export function formatDate(value: Date | string | number, locale: Locale, options: Intl.DateTimeFormatOptions = { dateStyle: "long" }): string {
  const date = value instanceof Date ? value : new Date(value)
  return new Intl.DateTimeFormat(INTL_LOCALE[locale], options).format(date)
}
