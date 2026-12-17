/**
 * Une las etapas por carretera de una ruta en una sola línea.
 */
import { decodePolyline } from "./polyline.ts"
import { ROAD_LEGS } from "./road-legs.ts"
import type { RouteStop } from "./route.ts"

export function roadLegKey(from: Pick<RouteStop, "placeId">, to: Pick<RouteStop, "placeId">): string {
  return `${from.placeId}>${to.placeId}`
}

/**
 * Devuelve la línea [lat, lng] de toda la ruta: por carretera donde hay datos
 * de la etapa y en línea recta donde no los hay. Siempre pasa por todas las
 * paradas, en orden.
 */
export function buildRoadPath(stops: readonly RouteStop[]): [number, number][] {
  const path: [number, number][] = []
  stops.forEach((stop, index) => {
    if (index === 0) {
      path.push([stop.lat, stop.lng])
      return
    }
    const encoded = ROAD_LEGS[roadLegKey(stops[index - 1], stop)]
    if (encoded) path.push(...decodePolyline(encoded))
    // La parada exacta cierra cada etapa (la carretera puede pasar a unos metros).
    path.push([stop.lat, stop.lng])
  })
  return path
}

/** Indica qué etapas no tienen trazado por carretera (se dibujan rectas). */
export function missingRoadLegs(stops: readonly RouteStop[]): string[] {
  const missing: string[] = []
  for (let i = 1; i < stops.length; i++) {
    const key = roadLegKey(stops[i - 1], stops[i])
    if (!ROAD_LEGS[key]) missing.push(key)
  }
  return missing
}
