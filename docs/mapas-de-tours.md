# Mapas de los tours

Los mapas de las páginas `app/tours/*` son mapas reales e interactivos
(Leaflet + teselas de OpenStreetMap), generados a partir de datos.

## Piezas

| Archivo | Para qué sirve |
| --- | --- |
| `lib/geo/places.ts` | Registro único de lugares con coordenadas WGS84 y su fuente (Wikidata P625). |
| `lib/geo/route.ts` | Construye la ruta numerada y utilidades (distancias, límites de Marruecos). |
| `lib/tour-routes.ts` | Itinerario de cada tour, en orden de viaje, con el texto visible de cada parada. |
| `lib/geo/road-legs.ts` | Trazado por carretera de cada etapa (generado con OSRM, datos de OpenStreetMap). |
| `lib/geo/road-route.ts` | Une las etapas por carretera en una sola línea. |
| `components/tour-map/tour-map.tsx` | Componente público `TourMap` (carga diferida, placeholder y lista de respaldo). |
| `components/tour-map/tour-map-leaflet.tsx` | Implementación con Leaflet (solo navegador). |
| `components/route-map.tsx` | Tarjeta "Ruta Sin Filtros" usada por todos los tours. |
| `components/tour-map/map-style.ts` | Estilo único: mapa claro, ruta y marcadores naranjas. |
| `components/tour-map/messages.ts` | Textos propios del mapa (preparados para traducción). |
| `components/tour-map/map-config.ts` | Proveedor de teselas y atribución. |

## Añadir o cambiar un itinerario

1. Si falta un lugar, añádelo a `PLACES` en `lib/geo/places.ts` con su
   coordenada de Wikidata (propiedad P625) y el identificador en `source`.
   No se aproximan ni se inventan coordenadas.
2. Declara la ruta en `TOUR_ROUTE_ENTRIES` (`lib/tour-routes.ts`) con la clave
   igual a la carpeta de la página.
3. En la página: `const MAP_STOPS = TOUR_ROUTES["mi-tour"]` y
   `<RouteMap stops={MAP_STOPS} subtitle={tour.subtitle} mapFullUrl={mapFullUrl} />`.
4. Si hay etapas nuevas, añade su trazado a `lib/geo/road-legs.ts`: consulta
   `https://router.project-osrm.org/route/v1/driving/<lng,lat;lng,lat…>?overview=full&geometries=polyline`
   con las coordenadas de las paradas, separa la geometría por etapas,
   simplifícala y guárdala con la clave `origen>destino`. Sin datos, la etapa
   se dibuja en línea recta.
5. `npm test` comprueba coordenadas, orden, distancias y que cada tramo por
   carretera empieza y acaba en sus paradas.

## Proveedor de teselas

Por defecto se usan las teselas estándar de OpenStreetMap, gratuitas y sin
clave, con la atribución obligatoria visible. Su política de uso no permite
tráfico intensivo: si el sitio crece, define `NEXT_PUBLIC_MAP_TILE_URL` y
`NEXT_PUBLIC_MAP_TILE_ATTRIBUTION` en el entorno de build para usar otro
proveedor compatible. Si las teselas no cargan, el mapa sigue mostrando la ruta
y las paradas con un aviso.

La línea de la ruta sigue las carreteras reales (datos estáticos, sin
consultas en tiempo real). Al ser datos derivados de OpenStreetMap (ODbL), la
atribución "© OpenStreetMap contributors" debe seguir visible en el mapa.
