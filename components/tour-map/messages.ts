/**
 * Textos propios del mapa interactivo. Están agrupados aquí para que la futura
 * internacionalización solo tenga que sustituir este objeto (o pasar otro por
 * la prop `messages` de `TourMap`).
 */
export interface TourMapMessages {
  /** Texto accesible del mapa. `{title}` se sustituye por el nombre de la ruta. */
  ariaLabel: string
  loading: string
  tilesUnavailable: string
  mapUnavailable: string
}

export const TOUR_MAP_MESSAGES_ES: TourMapMessages = {
  ariaLabel: "Mapa interactivo de la ruta: {title}",
  loading: "Cargando mapa…",
  tilesUnavailable: "El mapa base no está disponible en este momento. Las paradas y la ruta se muestran igualmente.",
  mapUnavailable: "No se ha podido cargar el mapa interactivo. Estas son las paradas de la ruta:",
}
