/**
 * Estilo único del mapa de los tours: mapa claro, ruta y marcadores
 * naranjas con números blancos. Todos los tours usan exactamente este estilo.
 */
export const TOUR_MAP_STYLE = {
  /** Fondo mientras cargan las teselas (y si no cargan). */
  background: "#fbf8f2",
  routeColor: "#ea580c",
  routeCasing: "#ffffff",
  routeCasingOpacity: 0.95,
  routeWeight: 3.5,
  markerFill: "#ea580c",
  markerBorder: "#ffffff",
  markerText: "#ffffff",
  markerActiveFill: "#c2410c",
  markerActiveText: "#ffffff",
  labelText: "#30291f",
  labelHalo: "#fffaf0",
  /** Filtro CSS aplicado solo a las teselas del mapa base. */
  tileFilter: "sepia(0.3) saturate(0.85) brightness(1.02)",
} as const
