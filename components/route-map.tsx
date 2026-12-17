"use client"

import { ExternalLink, MapPin, Compass } from "lucide-react"

import { TourMap } from "@/components/tour-map"
import type { RouteStop } from "@/lib/geo/route"
import { localizeStopName } from "@/components/tour-map/messages"
import { useLocale, type Locale } from "@/lib/i18n"
import { es as messagesEs } from "@/locales/es/components/route-map"
import { en as messagesEn } from "@/locales/en/components/route-map"

interface RouteMapProps {
  /** Paradas en orden de viaje (ver `lib/tour-routes.ts`). */
  stops: readonly RouteStop[]
  /** Por defecto, "primera parada → última parada". */
  title?: string
  subtitle: string
  mapFullUrl: string
}

/**
 * Tarjeta "Ruta Sin Filtros" con el mapa real e interactivo del itinerario.
 * Es la misma tarjeta en todos los tours: solo cambian las paradas, el
 * título, el subtítulo y el enlace a Google Maps.
 */
export function RouteMap({ stops, title, subtitle, mapFullUrl }: RouteMapProps) {
  const __locale = useLocale()
  const msg = MESSAGES[__locale]

  const routeTitle =
    title ??
    (stops.length > 0
      ? `${localizeStopName(stops[0].name, __locale)} → ${localizeStopName(stops[stops.length - 1].name, __locale)}`
      : "")

  return (
    <div className="relative mx-auto w-full max-w-3xl overflow-hidden rounded-3xl border border-[#eadfce] bg-[#fbf8f2] shadow-[0_15px_45px_rgba(55,40,20,0.10)]">
      {/* Header */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#eee4d6] bg-white px-5 py-5 sm:px-7">
        <div className="min-w-0">
          <div className="mb-2 flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-orange-100 text-[#e87519]">
              <Compass className="h-4 w-4" />
            </span>
            <span className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#d97724]">
              {msg.span1}</span>
          </div>

          <h3 className="text-lg font-extrabold leading-tight text-[#29251f] sm:text-xl">
            {routeTitle}
          </h3>

          <p className="mt-1 text-xs font-medium text-[#898071] sm:text-sm">
            {subtitle}
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-[#f0e4d5] bg-[#fbf5eb] px-3 py-2">
          <MapPin className="h-4 w-4 text-[#e87519]" />
          <div>
            <p className="text-sm font-extrabold text-[#29251f]">
              {stops.length}
            </p>
            <p className="text-[9px] font-bold uppercase tracking-wider text-[#958a7b]">
              {msg.p1}</p>
          </div>
        </div>
      </div>

      {/* Map */}
      <div className="relative overflow-hidden bg-[#e8f0ef]">
        <TourMap stops={stops} title={routeTitle} className="aspect-square" />
      </div>

      {/* Footer */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#eee4d6] bg-white px-5 py-4 sm:px-7">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#f97316]" />
          <span className="text-xs font-semibold text-[#746b60]">
            {stops.length} {" "}{msg.span2}</span>
        </div>

        <a
          href={mapFullUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[#e87519] px-5 py-2.5 text-xs font-extrabold text-white shadow-md shadow-orange-900/10 transition hover:bg-[#c95e0b] hover:shadow-lg"
        >
          {msg.a1}<ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  )
}


// ===== Textos por idioma (locales/*/components/route-map.ts) =====
type Messages = typeof messagesEs
const MESSAGES: Record<Locale, Messages> = { es: messagesEs, en: messagesEn }
