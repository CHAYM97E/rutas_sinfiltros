"use client"

import { Component, useMemo, type ReactNode } from "react"
import dynamic from "next/dynamic"

import type { RouteStop } from "@/lib/geo/route"
import { cn } from "@/lib/utils"
import { TOUR_MAP_STYLE } from "./map-style"
import { useLocale } from "@/lib/i18n"
import { localizeStops, TOUR_MAP_MESSAGES, type TourMapMessages } from "./messages"

export interface TourMapProps {
  /** Paradas en orden de viaje (ver `lib/tour-routes.ts`). */
  stops: readonly RouteStop[]
  /** Nombre de la ruta, para la etiqueta accesible del mapa. */
  title: string
  /**
   * Clases del contenedor. Debe fijar una altura o una proporción
   * (por ejemplo `aspect-square`), porque Leaflet necesita un alto definido.
   */
  className?: string
  /** Textos de interfaz; por defecto, los del idioma activo. */
  messages?: TourMapMessages
}

function MapPlaceholder() {
  // Hereda fondo y color del contenedor de `TourMap`.
  const messages = TOUR_MAP_MESSAGES[useLocale()]
  return (
    <div className="flex h-full w-full items-center justify-center">
      <span className="text-xs font-semibold opacity-70">{messages.loading}</span>
    </div>
  )
}

// Leaflet usa `window`: se carga solo en el navegador. La página estática
// sigue generándose completa y el mapa aparece al hidratar.
const TourMapLeaflet = dynamic(() => import("./tour-map-leaflet"), {
  ssr: false,
  loading: () => <MapPlaceholder />,
})

interface BoundaryProps {
  fallback: ReactNode
  children: ReactNode
}

/** Si el mapa falla (script bloqueado, error de Leaflet…), muestra la lista de paradas. */
class TourMapErrorBoundary extends Component<BoundaryProps, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error: unknown) {
    console.error("TourMap:", error)
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

function StopsFallback({
  stops,
  messages,
}: {
  stops: readonly RouteStop[]
  messages: TourMapMessages
}) {
  const tokens = TOUR_MAP_STYLE
  return (
    <div
      className="h-full w-full overflow-auto p-4 text-sm"
      style={{ background: tokens.background, color: tokens.labelText }}
    >
      <p className="mb-3 text-xs font-medium opacity-80">{messages.mapUnavailable}</p>
      <ol className="space-y-1">
        {stops.map((stop) => (
          <li key={stop.num} className="flex items-center gap-2">
            <span
              className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold"
              style={{ background: tokens.markerFill, color: tokens.markerText }}
            >
              {stop.num}
            </span>
            <span className="font-semibold">{stop.name}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}

/**
 * Mapa real e interactivo de un itinerario por Marruecos (Leaflet +
 * OpenStreetMap). Recibe las paradas por props, así que sirve para cualquier
 * tour: basta con declarar su ruta en `lib/tour-routes.ts`.
 */
export function TourMap({
  stops,
  title,
  className,
  messages: messagesProp,
}: TourMapProps) {
  const locale = useLocale()
  const messages = messagesProp ?? TOUR_MAP_MESSAGES[locale]
  // Nombres de las paradas en el idioma activo (mismas coordenadas).
  const localizedStops = useMemo(() => localizeStops(stops, locale), [stops, locale])
  return (
    // `isolate` + `z-0`: los paneles de Leaflet usan z-index altos; así no
    // pueden quedar por encima del menú fijo ni de los modales del sitio.
    <div
      className={cn("relative isolate z-0 w-full overflow-hidden", className)}
      style={{ background: TOUR_MAP_STYLE.background, color: TOUR_MAP_STYLE.labelText }}
    >
      <TourMapErrorBoundary
        fallback={<StopsFallback stops={localizedStops} messages={messages} />}
      >
        <TourMapLeaflet stops={localizedStops} messages={messages} title={title} />
      </TourMapErrorBoundary>
    </div>
  )
}
