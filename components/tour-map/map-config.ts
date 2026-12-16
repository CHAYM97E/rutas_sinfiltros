/**
 * Configuración del mapa base (teselas).
 *
 * Por defecto se usan las teselas estándar de OpenStreetMap, que no necesitan
 * clave. Su política de uso (https://operations.osmfoundation.org/policies/tiles/)
 * exige mostrar la atribución y desaconseja un uso intensivo: si el tráfico del
 * sitio crece, se puede apuntar a otro proveedor compatible con Leaflet sin
 * tocar el código, definiendo en el entorno de build:
 *
 *   NEXT_PUBLIC_MAP_TILE_URL="https://…/{z}/{x}/{y}.png"
 *   NEXT_PUBLIC_MAP_TILE_ATTRIBUTION="© …"
 *
 * Son variables públicas (acaban en el JavaScript del navegador): nunca deben
 * contener una clave privada. Si el proveedor exige clave, debe ser una clave
 * pública restringida por dominio.
 */
const DEFAULT_TILE_URL = "https://tile.openstreetmap.org/{z}/{x}/{y}.png"
const DEFAULT_ATTRIBUTION =
  '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors'

function isValidTileUrl(url: string | undefined): url is string {
  return (
    typeof url === "string" &&
    url.startsWith("https://") &&
    url.includes("{z}") &&
    url.includes("{x}") &&
    url.includes("{y}")
  )
}

const envTileUrl = process.env.NEXT_PUBLIC_MAP_TILE_URL
const envAttribution = process.env.NEXT_PUBLIC_MAP_TILE_ATTRIBUTION

const useCustomTiles = isValidTileUrl(envTileUrl)

export const MAP_TILE_CONFIG = {
  url: useCustomTiles ? envTileUrl : DEFAULT_TILE_URL,
  attribution: useCustomTiles && envAttribution ? envAttribution : DEFAULT_ATTRIBUTION,
  maxZoom: 18,
} as const

/** Área máxima navegable: Marruecos con un margen alrededor. */
export const MAP_MAX_BOUNDS: [[number, number], [number, number]] = [
  [18.5, -20],
  [38.5, 2.5],
]
