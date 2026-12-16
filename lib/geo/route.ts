/**
 * Utilidades para construir y validar el itinerario geográfico de un tour.
 * Sin dependencias de React ni de Leaflet: se usa en los componentes, en
 * `lib/tour-routes.ts` y en los tests de Node.
 */
import { findPlaceIdByName, PLACES, type PlaceId } from "./places.ts"

/** Una entrada del itinerario tal como se declara en los datos del tour. */
export interface RouteEntry {
  place: PlaceId
  /** Texto mostrado al usuario. Si se omite, se usa el nombre canónico. */
  label?: string
}

/** Parada lista para pintarse en el mapa. */
export interface RouteStop {
  /** Número de orden en el itinerario, empezando en 1. */
  num: number
  /** Texto visible de la parada. */
  name: string
  placeId: PlaceId
  lat: number
  lng: number
}

/** Rectángulo que contiene Marruecos (incluido el Sáhara Occidental). */
export const MOROCCO_BOUNDS = {
  south: 20.7,
  west: -17.2,
  north: 35.95,
  east: -0.95,
} as const

export function buildRoute(entries: readonly RouteEntry[]): RouteStop[] {
  return entries.map((entry, index) => {
    const place = PLACES[entry.place]
    if (!place) {
      throw new Error(`Lugar desconocido en el itinerario: ${String(entry.place)}`)
    }
    return {
      num: index + 1,
      name: entry.label ?? place.name,
      placeId: entry.place,
      lat: place.lat,
      lng: place.lng,
    }
  })
}

/**
 * Construye la ruta a partir de nombres libres (p. ej. `tour.stops` de
 * `lib/tours-data.ts`). Los nombres sin coordenadas verificadas se omiten en
 * lugar de colocarse en una posición inventada.
 */
export function buildRouteFromNames(names: readonly string[]): RouteStop[] {
  const entries: RouteEntry[] = []
  for (const name of names) {
    const place = findPlaceIdByName(name)
    if (place) entries.push({ place, label: name })
  }
  return buildRoute(entries)
}

export function isInsideMorocco(lat: number, lng: number): boolean {
  return (
    lat >= MOROCCO_BOUNDS.south &&
    lat <= MOROCCO_BOUNDS.north &&
    lng >= MOROCCO_BOUNDS.west &&
    lng <= MOROCCO_BOUNDS.east
  )
}

/** Distancia ortodrómica en kilómetros (fórmula del haversine). */
export function haversineKm(
  a: { lat: number; lng: number },
  b: { lat: number; lng: number },
): number {
  const R = 6371
  const toRad = (deg: number) => (deg * Math.PI) / 180
  const dLat = toRad(b.lat - a.lat)
  const dLng = toRad(b.lng - a.lng)
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2
  return 2 * R * Math.asin(Math.sqrt(h))
}
