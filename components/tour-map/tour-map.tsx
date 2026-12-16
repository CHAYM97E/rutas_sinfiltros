"use client"

import { Component, type ReactNode } from "react"
import dynamic from "next/dynamic"

import type { RouteStop } from "@/lib/geo/route"
import { cn } from "@/lib/utils"
import { TOUR_MAP_THEMES, type TourMapTheme } from "./map-themes"
import { TOUR_MAP_MESSAGES_ES, type TourMapMessages } from "./messages"

export interface TourMapProps {
  /** Paradas en orden de viaje (ver `lib/tour-routes.ts`). */
  stops: readonly RouteStop[]
  /** Paleta: reproduce los colores de cada familia de páginas. */
  theme?: TourMapTheme
  /** Nombre de la ruta, para la etiqueta accesible del mapa. */
  title: string
  /**
   * Clases del contenedor. Debe fijar una altura o una proporción
   * (por ejemplo `aspect-square`), porque Leaflet necesita un alto definido.
   */
  className?: string
  /** Textos de interfaz; por defecto, español. */
  messages?: TourMapMessages
}

function MapPlaceholder() {
  // Hereda fondo y color del contenedor de `TourMap` (según el tema).
  return (
    <div className="flex h-full w-full items-center justify-center">
      <span className="text-xs font-semibold opacity-70">{TOUR_MAP_MESSAGES_ES.loading}</span>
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
  theme,
  messages,
}: {
  stops: readonly RouteStop[]
  theme: TourMapTheme
  messages: TourMapMessages
}) {
  const tokens = TOUR_MAP_THEMES[theme]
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
  theme = "emerald",
  title,
  className,
  messages = TOUR_MAP_MESSAGES_ES,
}: TourMapProps) {
  return (
    // `isolate` + `z-0`: los paneles de Leaflet usan z-index altos; así no
    // pueden quedar por encima del menú fijo ni de los modales del sitio.
    <div
      className={cn("relative isolate z-0 w-full overflow-hidden", className)}
      style={{ background: TOUR_MAP_THEMES[theme].background, color: TOUR_MAP_THEMES[theme].labelText }}
    >
      <TourMapErrorBoundary
        fallback={<StopsFallback stops={stops} theme={theme} messages={messages} />}
      >
        <TourMapLeaflet stops={stops} theme={theme} messages={messages} title={title} />
      </TourMapErrorBoundary>
    </div>
  )
}
