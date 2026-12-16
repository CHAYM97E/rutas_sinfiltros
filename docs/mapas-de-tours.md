# Mapas de los tours

Los mapas de las páginas `app/tours/*` son mapas reales e interactivos
(Leaflet + teselas de OpenStreetMap), generados a partir de datos.

## Piezas

| Archivo | Para qué sirve |
| --- | --- |
| `lib/geo/places.ts` | Registro único de lugares con coordenadas WGS84 y su fuente (Wikidata P625). |
| `lib/geo/route.ts` | Construye la ruta numerada y utilidades (distancias, límites de Marruecos). |
| `lib/tour-routes.ts` | Itinerario de cada tour, en orden de viaje, con el texto visible de cada parada. |
| `components/tour-map/tour-map.tsx` | Componente público `TourMap` (carga diferida, placeholder y lista de respaldo). |
| `components/tour-map/tour-map-leaflet.tsx` | Implementación con Leaflet (solo navegador). |
| `components/tour-map/tour-map-frame.tsx` | Tarjeta oscura de las páginas "Private Journey" / "Grand Route". |
| `components/route-map.tsx` | Tarjeta clara "Ruta Sin Filtros". |
| `components/tour-map/map-themes.ts` | Colores de cada familia de páginas. |
| `components/tour-map/messages.ts` | Textos propios del mapa (preparados para traducción). |
| `components/tour-map/map-config.ts` | Proveedor de teselas y atribución. |

## Añadir o cambiar un itinerario

1. Si falta un lugar, añádelo a `PLACES` en `lib/geo/places.ts` con su
   coordenada de Wikidata (propiedad P625) y el identificador en `source`.
   No se aproximan ni se inventan coordenadas.
2. Declara la ruta en `TOUR_ROUTE_ENTRIES` (`lib/tour-routes.ts`) con la clave
   igual a la carpeta de la página.
3. En la página: `const MAP_STOPS = TOUR_ROUTES["mi-tour"]` y
   `<TourMap stops={MAP_STOPS} title="…" className="aspect-square" />`.
4. `npm test` comprueba coordenadas, orden y distancias entre etapas.

## Proveedor de teselas

Por defecto se usan las teselas estándar de OpenStreetMap, gratuitas y sin
clave, con la atribución obligatoria visible. Su política de uso no permite
tráfico intensivo: si el sitio crece, define `NEXT_PUBLIC_MAP_TILE_URL` y
`NEXT_PUBLIC_MAP_TILE_ATTRIBUTION` en el entorno de build para usar otro
proveedor compatible. Si las teselas no cargan, el mapa sigue mostrando la ruta
y las paradas con un aviso.

La línea de la ruta une las paradas en línea recta, en orden de viaje; no sigue
el trazado de las carreteras.
