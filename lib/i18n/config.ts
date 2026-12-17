/**
 * Configuración de idiomas del sitio.
 *
 * - El HTML estático se genera en español (`PRERENDER_LOCALE`), que es el
 *   contenido original del sitio.
 * - En el navegador se elige el idioma así: primero la elección manual
 *   guardada; si no hay, el idioma preferido del navegador (español → `es`,
 *   cualquier otro → `en`). El inglés es el idioma de reserva.
 */
export const SUPPORTED_LOCALES = ["es", "en"] as const

export type Locale = (typeof SUPPORTED_LOCALES)[number]

/** Idioma del HTML generado en el build. */
export const PRERENDER_LOCALE: Locale = "es"

/** Idioma que se usa cuando el navegador no prefiere español. */
export const FALLBACK_LOCALE: Locale = "en"

/** Mantiene compatibilidad con el código existente. */
export const DEFAULT_LOCALE: Locale = PRERENDER_LOCALE

/** Clave de localStorage donde se guarda la elección manual del usuario. */
export const LOCALE_STORAGE_KEY = "rsf-locale"

/** Código de idioma y región para Open Graph. */
export const OPEN_GRAPH_LOCALE: Record<Locale, string> = {
  es: "es_ES",
  en: "en_GB",
}

/** Etiqueta BCP 47 para formatear fechas, números y monedas. */
export const INTL_LOCALE: Record<Locale, string> = {
  es: "es-ES",
  en: "en-GB",
}

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (SUPPORTED_LOCALES as readonly string[]).includes(value)
}
