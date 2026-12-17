/** Identificadores y utilidades comunes de los datos estructurados (sin dependencias pesadas). */
import type { Locale } from "../i18n/config.ts"
import { SITE_URL } from "./site.ts"

export type Json = Record<string, unknown>

export const ORGANIZATION_ID = `${SITE_URL}/#organization`
export const WEBSITE_ID = `${SITE_URL}/#website`

export const IN_LANGUAGE: Record<Locale, string> = { es: "es", en: "en" }

/** JSON seguro dentro de `<script>` (evita cerrar la etiqueta con `</`). */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c")
}
