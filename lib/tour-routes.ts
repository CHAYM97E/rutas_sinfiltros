/**
 * Itinerario geográfico de cada tour: el orden de las paradas que se dibujan
 * en el mapa interactivo. Las coordenadas viven en `lib/geo/places.ts`; aquí
 * solo se declara qué lugar es cada parada y con qué texto se muestra.
 *
 * La clave es el slug de la ruta (`app/tours/<slug>`).
 */
import { buildRoute, type RouteEntry, type RouteStop } from "./geo/route.ts"

const TOUR_ROUTE_ENTRIES = {
  "15-day-maroc-tour": [
    { place: "agadir", label: "Agadir" },
    { place: "taroudant", label: "Taroudant" },
    { place: "aitBenHaddou", label: "Ait Ben Haddou" },
    { place: "ouarzazate", label: "Ouarzazate" },
    { place: "boumalneDades", label: "Boumalne Dades" },
    { place: "tinghir", label: "Tinghir" },
    { place: "merzouga", label: "Merzouga" },
    { place: "midelt", label: "Midelt" },
    { place: "fez", label: "Fes" },
    { place: "chefchaouen", label: "Chefchaouen" },
    { place: "tangier", label: "Tánger" },
    { place: "rabat", label: "Rabat" },
    { place: "casablanca", label: "Casablanca" },
    { place: "marrakech", label: "Marrakech" },
  ],
  "LA-GRAN-RUTA-ATLANTICA-DE-MARRUECOS": [
    { place: "marrakech", label: "Marrakech" },
    { place: "essaouira", label: "Essaouira" },
    { place: "imsouane", label: "Imsouane" },
    { place: "taghazout", label: "Taghazout" },
    { place: "agadir", label: "Agadir" },
  ],
  "casablanca-a-desierto-4-dias": [
    { place: "casablanca", label: "Casablanca" },
    { place: "marrakech", label: "Marrakech" },
    { place: "tiziNTichka", label: "Tizi n'Tichka" },
    { place: "aitBenHaddou", label: "Ait Ben Haddou" },
    { place: "ouarzazate", label: "Ouarzazate" },
    { place: "dadesValley", label: "Valle del Dades" },
    { place: "todraGorge", label: "Gargantas del Todra" },
    { place: "merzouga", label: "Merzouga" },
  ],
  "fes-desierto-dades-marrakech-5-days": [
    { place: "fez", label: "Fez" },
    { place: "ifrane", label: "Ifrane" },
    { place: "azrou", label: "Azrou" },
    { place: "midelt", label: "Midelt" },
    { place: "zizValley", label: "Valle del Ziz" },
    { place: "merzouga", label: "Merzouga" },
    { place: "rissani", label: "Rissani" },
    { place: "todraGorge", label: "Gargantas del Todra" },
    { place: "dadesValley", label: "Valle del Dades" },
    { place: "ouarzazate", label: "Ouarzazate" },
    { place: "aitBenHaddou", label: "Ait Ben Haddou" },
    { place: "marrakech", label: "Marrakech" },
  ],
  "fes-merzouga-zagora-mhamid-agadir-5-days": [
    { place: "fez", label: "Fez" },
    { place: "ifrane", label: "Ifrane" },
    { place: "azrou", label: "Azrou" },
    { place: "midelt", label: "Midelt" },
    { place: "zizValley", label: "Valle del Ziz" },
    { place: "merzouga", label: "Merzouga" },
    { place: "zagora", label: "Zagora" },
    { place: "mhamid", label: "M'hamid" },
    { place: "ouarzazate", label: "Ouarzazate" },
    { place: "aitBenHaddou", label: "Ait Ben Haddou" },
    { place: "taroudant", label: "Taroudant" },
    { place: "agadir", label: "Agadir" },
  ],
  "fes-to-marrakech-via-sahara-3-days": [
    { place: "fez", label: "Fez" },
    { place: "ifrane", label: "Ifrane" },
    { place: "azrou", label: "Azrou" },
    { place: "midelt", label: "Midelt" },
    { place: "zizValley", label: "Valle del Ziz" },
    { place: "merzouga", label: "Merzouga" },
    { place: "todraGorge", label: "Gargantas del Todra" },
    { place: "dadesValley", label: "Valle del Dades" },
    { place: "ouarzazate", label: "Ouarzazate" },
    { place: "aitBenHaddou", label: "Ait Ben Haddou" },
    { place: "tiziNTichka", label: "Tizi n'Tichka" },
    { place: "marrakech", label: "Marrakech" },
  ],
  "marrakech-to-fes-via-merzouga-3-days": [
    { place: "marrakech", label: "Marrakech" },
    { place: "tiziNTichka", label: "Tizi n'Tichka" },
    { place: "aitBenHaddou", label: "Ait Ben Haddou" },
    { place: "ouarzazate", label: "Ouarzazate" },
    { place: "dadesValley", label: "Valle del Dades" },
    { place: "todraGorge", label: "Gargantas del Todra" },
    { place: "merzouga", label: "Merzouga" },
    { place: "midelt", label: "Midelt" },
    { place: "azrou", label: "Azrou" },
    { place: "ifrane", label: "Ifrane" },
    { place: "fez", label: "Fez" },
  ],
  "marrakech-to-mhamid-el-ghizlane-4-days": [
    { place: "marrakech", label: "Marrakech" },
    { place: "tiziNTichka", label: "Tizi n'Tichka" },
    { place: "aitBenHaddou", label: "Ait Ben Haddou" },
    { place: "ouarzazate", label: "Ouarzazate" },
    { place: "agdz", label: "Agdz" },
    { place: "draaValley", label: "Valle del Draa" },
    { place: "zagora", label: "Zagora" },
    { place: "mhamid", label: "M'Hamid El Ghizlane" },
  ],
  "marrakech-zagora-merzouga-nomadic-5-days": [
    { place: "marrakech", label: "Marrakech" },
    { place: "tiziNTichka", label: "Tizi n'Tichka" },
    { place: "aitBenHaddou", label: "Ait Ben Haddou" },
    { place: "ouarzazate", label: "Ouarzazate" },
    { place: "draaValley", label: "Valle del Draa" },
    { place: "zagora", label: "Zagora" },
    { place: "alnif", label: "Alnif" },
    { place: "merzouga", label: "Merzouga" },
    { place: "todraGorge", label: "Gargantas del Todra" },
    { place: "dadesValley", label: "Valle del Dades" },
  ],
  "ouarzazate-merzouga-fez-chefchaouen-rabat-casablanca": [
    { place: "ouarzazate", label: "Ouarzazate" },
    { place: "todraGorge", label: "Gargantas del Todra" },
    { place: "merzouga", label: "Merzouga" },
    { place: "zizValley", label: "Valle del Ziz" },
    { place: "fez", label: "Fes" },
    { place: "chefchaouen", label: "Chefchaouen" },
    { place: "rabat", label: "Rabat" },
    { place: "casablanca", label: "Casablanca" },
  ],
  "tanger-a-marrakech-via-merzouga-5-dias": [
    { place: "tangier", label: "Tánger" },
    { place: "chefchaouen", label: "Chefchaouen" },
    { place: "fez", label: "Fez" },
    { place: "ifrane", label: "Ifrane" },
    { place: "azrou", label: "Azrou" },
    { place: "midelt", label: "Midelt" },
    { place: "zizValley", label: "Valle del Ziz" },
    { place: "merzouga", label: "Merzouga" },
    { place: "todraGorge", label: "Gargantas del Todra" },
    { place: "dadesValley", label: "Valle del Dades" },
    { place: "ouarzazate", label: "Ouarzazate" },
    { place: "aitBenHaddou", label: "Ait Ben Haddou" },
    { place: "tiziNTichka", label: "Tizi n'Tichka" },
    { place: "marrakech", label: "Marrakech" },
  ],
} as const satisfies Record<string, readonly RouteEntry[]>

export type TourRouteSlug = keyof typeof TOUR_ROUTE_ENTRIES

export const TOUR_ROUTES: Record<TourRouteSlug, RouteStop[]> = Object.fromEntries(
  Object.entries(TOUR_ROUTE_ENTRIES).map(([slug, entries]) => [slug, buildRoute(entries)]),
) as Record<TourRouteSlug, RouteStop[]>

export function getTourRoute(slug: TourRouteSlug): RouteStop[] {
  return TOUR_ROUTES[slug]
}
