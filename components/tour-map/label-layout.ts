import { haversineKm, type RouteStop } from "../../lib/geo/route.ts"

/** Paradas más cercanas que esto alternan el lado de la etiqueta. */
export const CLOSE_STOPS_KM = 45

export type LabelSide = "left" | "right"

/**
 * Elige a qué lado del marcador va cada etiqueta: hacia fuera del itinerario
 * (oeste a la izquierda, este a la derecha) y alternando cuando dos paradas
 * están muy cerca, para que los nombres no se pisen.
 */
export function labelDirections(
  stops: readonly Pick<RouteStop, "lat" | "lng">[],
): LabelSide[] {
  if (stops.length === 0) return []
  const meanLng = stops.reduce((sum, stop) => sum + stop.lng, 0) / stops.length
  const sides: LabelSide[] = []
  stops.forEach((stop, index) => {
    let side: LabelSide = stop.lng < meanLng ? "left" : "right"
    const clash = stops
      .slice(0, index)
      .some((other, otherIndex) => sides[otherIndex] === side && haversineKm(stop, other) < CLOSE_STOPS_KM)
    if (clash) side = side === "left" ? "right" : "left"
    sides.push(side)
  })
  return sides
}
