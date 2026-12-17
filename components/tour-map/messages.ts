import type { Locale } from "@/lib/i18n/config"
import type { RouteStop } from "@/lib/geo/route"
import { es } from "@/locales/es/components/tour-map"
import { en } from "@/locales/en/components/tour-map"
import { STOP_NAMES_EN } from "@/locales/en/data/stop-names"

/** Textos propios del mapa interactivo (ver `locales/es/components/tour-map.ts` y su versión en inglés). */
export type TourMapMessages = typeof es

export const TOUR_MAP_MESSAGES: Record<Locale, TourMapMessages> = { es, en }

/** Compatibilidad: textos en español. */
export const TOUR_MAP_MESSAGES_ES: TourMapMessages = es

/** Nombre visible de una parada en el idioma indicado. */
export function localizeStopName(name: string, locale: Locale): string {
  return locale === "en" ? (STOP_NAMES_EN[name] ?? name) : name
}

/** Paradas con el nombre visible traducido (las coordenadas no cambian). */
export function localizeStops(stops: readonly RouteStop[], locale: Locale): RouteStop[] {
  return stops.map((stop) => ({ ...stop, name: localizeStopName(stop.name, locale) }))
}
