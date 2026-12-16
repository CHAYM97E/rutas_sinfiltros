/**
 * Paletas del mapa interactivo. Cada tema reproduce los colores que usaba la
 * ilustración SVG anterior de ese grupo de páginas, para que el mapa real
 * conserve la identidad visual de cada tour.
 */
export type TourMapTheme = "emerald" | "forest" | "amber" | "terracotta"

export interface TourMapThemeTokens {
  /** Fondo mientras cargan las teselas (y si no cargan). */
  background: string
  routeColor: string
  routeCasing: string
  routeCasingOpacity: number
  routeWeight: number
  routeDash?: string
  markerFill: string
  markerBorder: string
  markerText: string
  markerActiveFill: string
  markerActiveText: string
  labelText: string
  labelHalo: string
  /** Filtro CSS aplicado solo a las teselas del mapa base. */
  tileFilter: string
}

const DARK_TILE_FILTER =
  "invert(1) hue-rotate(180deg) brightness(0.92) contrast(0.88) saturate(0.45)"

export const TOUR_MAP_THEMES: Record<TourMapTheme, TourMapThemeTokens> = {
  // Mapas claros con marcadores verdes (tours de M'Hamid, Nomadic, Tánger…)
  emerald: {
    background: "#ECFDF5",
    routeColor: "#10B981",
    routeCasing: "#ffffff",
    routeCasingOpacity: 0.9,
    routeWeight: 3,
    routeDash: "8 6",
    markerFill: "#059669",
    markerBorder: "#ffffff",
    markerText: "#ffffff",
    markerActiveFill: "#047857",
    markerActiveText: "#ffffff",
    labelText: "#1f2937",
    labelHalo: "#ffffff",
    tileFilter: "saturate(0.85)",
  },
  // Tarjeta oscura verde (Gran Ruta Atlántica, Casablanca, Fez…)
  forest: {
    background: "#10251f",
    routeColor: "#fbbf24",
    routeCasing: "#34d399",
    routeCasingOpacity: 0.25,
    routeWeight: 3,
    routeDash: "8 6",
    markerFill: "#10251f",
    markerBorder: "#6ee7b7",
    markerText: "#d1fae5",
    markerActiveFill: "#6ee7b7",
    markerActiveText: "#10251f",
    labelText: "#f0fdf4",
    labelHalo: "#18352b",
    tileFilter: DARK_TILE_FILTER,
  },
  // Tarjeta oscura ámbar (Gran Tour de 15 días)
  amber: {
    background: "#101b1b",
    routeColor: "#f59e0b",
    routeCasing: "#f59e0b",
    routeCasingOpacity: 0.2,
    routeWeight: 3.5,
    routeDash: "10 8",
    markerFill: "#172923",
    markerBorder: "#fbbf24",
    markerText: "#fbbf24",
    markerActiveFill: "#fbbf24",
    markerActiveText: "#172923",
    labelText: "#f3ead7",
    labelHalo: "#172923",
    tileFilter: DARK_TILE_FILTER,
  },
  // Tarjeta clara arena/naranja (componente RouteMap, Marrakech → Fez)
  terracotta: {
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
    tileFilter: "sepia(0.3) saturate(0.85) brightness(1.02)",
  },
}
