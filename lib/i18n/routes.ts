/**
 * Direcciones de cada idioma.
 *
 * - Español: las direcciones de siempre (`/tours/…`, `/destinos/`, `/sobre/`…).
 * - Inglés: las mismas páginas bajo `/en/`, con el nombre de la sección
 *   traducido cuando tiene sentido (`/en/destinations/`, `/en/about/`…).
 *   Los slugs de los tours y excursiones no cambian.
 *
 * Así cada idioma tiene su propia dirección indexable (hreflang + canonical).
 */
import type { Locale } from "./config.ts"

/** Primer segmento de la dirección en español → en inglés. */
export const SECTION_ES_TO_EN: Readonly<Record<string, string>> = {
  destinos: "destinations",
  actividades: "activities",
  sobre: "about",
  contacto: "contact",
}

const SECTION_EN_TO_ES: Readonly<Record<string, string>> = Object.fromEntries(
  Object.entries(SECTION_ES_TO_EN).map(([es, en]) => [en, es]),
)

/** Prefijo de las direcciones en inglés. */
export const EN_PREFIX = "/en"

function withTrailingSlash(path: string): string {
  return path.endsWith("/") ? path : `${path}/`
}

/** Idioma de una dirección del sitio (`/en/...` → inglés). */
export function localeFromPath(pathname: string): Locale {
  return pathname === EN_PREFIX || pathname.startsWith(`${EN_PREFIX}/`) ? "en" : "es"
}

/** Dirección en español (sin `/en`) de cualquier dirección del sitio. */
export function toSpanishPath(pathname: string): string {
  pathname = pathname.replace(/\/{2,}/g, "/")
  if (localeFromPath(pathname) === "es") return withTrailingSlash(pathname || "/")
  const rest = pathname.slice(EN_PREFIX.length) || "/"
  const [, first = "", ...others] = rest.split("/")
  const section = SECTION_EN_TO_ES[first] ?? first
  return withTrailingSlash(["", section, ...others].join("/") || "/")
}

/**
 * Dirección de una página en el idioma indicado. Acepta la dirección en
 * español o en inglés, con o sin `/` final, y conserva `?query` y `#ancla`.
 */
export function localizePath(href: string, locale: Locale): string {
  const match = /^([^?#]*)(.*)$/.exec(href)
  const path = match?.[1] ?? href
  const suffix = match?.[2] ?? ""
  // Externos, API y archivos (imágenes, PDF…) se dejan tal cual
  if (!isInternalPath(path) || /\.[a-z0-9]{2,5}$/i.test(path)) return href
  const spanish = toSpanishPath(path)
  if (locale === "es") return spanish + suffix
  const [, first = "", ...others] = spanish.split("/")
  const section = SECTION_ES_TO_EN[first] ?? first
  const english = [EN_PREFIX, section, ...others].join("/").replace(/\/+$/, "")
  return withTrailingSlash(english) + suffix
}

/** ¿Es un enlace interno del sitio (no `//cdn`, `mailto:`, `https:`…)? */
export function isInternalPath(href: string): boolean {
  return href.startsWith("/") && !href.startsWith("//") && !href.startsWith("/api/")
}
