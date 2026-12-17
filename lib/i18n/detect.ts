import { FALLBACK_LOCALE, isLocale, type Locale } from "./config.ts"

/**
 * Idioma según la preferencia del navegador: español si el idioma preferido
 * es español (es, es-ES, es-MX…); inglés para cualquier otro.
 */
export function detectBrowserLocale(languages: readonly (string | undefined | null)[]): Locale {
  const preferred = languages.find((l): l is string => typeof l === "string" && l.trim() !== "")
  if (preferred && preferred.trim().toLowerCase().split(/[-_]/)[0] === "es") return "es"
  return FALLBACK_LOCALE
}

/** La elección guardada manda; si no hay o no es válida, se detecta. */
export function resolveLocale(stored: string | null | undefined, languages: readonly (string | undefined | null)[]): Locale {
  if (isLocale(stored)) return stored
  return detectBrowserLocale(languages)
}
