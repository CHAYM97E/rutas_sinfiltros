/**
 * Punto único de configuración de idioma.
 *
 * Hoy el sitio solo existe en español y no hay selector de idioma. Este
 * archivo deja preparado el sitio para añadir otros idiomas más adelante:
 * - `DEFAULT_LOCALE` alimenta `<html lang>` y `openGraph.locale`.
 * - Los textos de componentes reutilizables viven en objetos de mensajes
 *   (p. ej. `components/tour-map/messages.ts`) en lugar de estar dispersos.
 * - Los nombres visibles de las paradas (`lib/tour-routes.ts`) están separados
 *   de las coordenadas (`lib/geo/places.ts`).
 */
export const SUPPORTED_LOCALES = ["es"] as const

export type Locale = (typeof SUPPORTED_LOCALES)[number]

export const DEFAULT_LOCALE: Locale = "es"

/** Código de idioma y región para Open Graph. */
export const OPEN_GRAPH_LOCALE: Record<Locale, string> = {
  es: "es_ES",
}
