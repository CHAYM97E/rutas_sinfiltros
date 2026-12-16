/**
 * Tests de los datos geográficos de los mapas de tours.
 * Se ejecutan con el test runner nativo de Node: `npm test`.
 */
import { test } from "node:test"
import assert from "node:assert/strict"
import { existsSync, readdirSync } from "node:fs"

import { findPlaceIdByName, normalizePlaceName, PLACES, type GeoPlace } from "../lib/geo/places.ts"
import { buildRoute, buildRouteFromNames, haversineKm, isInsideMorocco } from "../lib/geo/route.ts"
import { TOUR_ROUTES } from "../lib/tour-routes.ts"
import { tours } from "../lib/tours-data.ts"
import { labelDirections } from "../components/tour-map/label-layout.ts"

/** Etapa más larga razonable entre dos paradas consecutivas, en línea recta. */
const MAX_LEG_KM = 450

test("cada lugar tiene coordenadas válidas dentro de Marruecos y una fuente", () => {
  for (const [id, place] of Object.entries(PLACES)) {
    assert.ok(Number.isFinite(place.lat) && Number.isFinite(place.lng), `${id}: coordenadas no numéricas`)
    assert.ok(isInsideMorocco(place.lat, place.lng), `${id}: fuera de Marruecos (${place.lat}, ${place.lng})`)
    assert.match(place.source, /^wikidata:Q\d+$/, `${id}: fuente ausente o con formato inesperado`)
  }
})

test("lugares distintos no comparten coordenadas salvo los alias documentados", () => {
  const seen = new Map<string, string>()
  const places: Record<string, GeoPlace> = PLACES
  for (const [id, place] of Object.entries(places)) {
    const key = `${place.lat},${place.lng}`
    const other = seen.get(key)
    if (other) {
      // Valle del Ziz usa Errachidia como punto representativo (ver `note`).
      assert.ok(
        places[id].note || places[other].note,
        `${id} y ${other} comparten coordenadas sin explicación`,
      )
    }
    seen.set(key, id)
  }
})

test("referencias geográficas conocidas: orden norte-sur y este-oeste", () => {
  assert.ok(PLACES.tangier.lat > PLACES.fez.lat)
  assert.ok(PLACES.fez.lat > PLACES.marrakech.lat)
  assert.ok(PLACES.marrakech.lat > PLACES.mhamid.lat)
  assert.ok(PLACES.essaouira.lng < PLACES.marrakech.lng)
  assert.ok(PLACES.merzouga.lng > PLACES.ouarzazate.lng)
  // Distancias en línea recta conocidas (±15 %).
  const near = (km: number, expected: number) => Math.abs(km - expected) / expected < 0.15
  assert.ok(near(haversineKm(PLACES.marrakech, PLACES.casablanca), 220))
  assert.ok(near(haversineKm(PLACES.fez, PLACES.rabat), 175))
  assert.ok(near(haversineKm(PLACES.marrakech, PLACES.agadir), 210))
})

test("las rutas de los tours están numeradas en orden y sin saltos imposibles", () => {
  for (const [slug, stops] of Object.entries(TOUR_ROUTES)) {
    assert.ok(stops.length >= 2, `${slug}: ruta demasiado corta`)
    stops.forEach((stop, index) => {
      assert.equal(stop.num, index + 1, `${slug}: numeración fuera de orden`)
      assert.ok(stop.name.trim().length > 0, `${slug}: parada sin nombre`)
    })
    for (let i = 1; i < stops.length; i++) {
      const km = haversineKm(stops[i - 1], stops[i])
      assert.ok(km < MAX_LEG_KM, `${slug}: ${stops[i - 1].name} → ${stops[i].name} mide ${km.toFixed(0)} km`)
      assert.ok(km > 0, `${slug}: parada repetida seguida (${stops[i].name})`)
    }
  }
})

test("cada ruta corresponde a una página de tour existente", () => {
  const pages = new Set(readdirSync(new URL("../app/tours/", import.meta.url)))
  for (const slug of Object.keys(TOUR_ROUTES)) {
    assert.ok(pages.has(slug), `no existe app/tours/${slug}`)
    assert.ok(existsSync(new URL(`../app/tours/${slug}/page.tsx`, import.meta.url)))
  }
})

test("inicio y final de cada itinerario", () => {
  const ends = (slug: keyof typeof TOUR_ROUTES) => {
    const stops = TOUR_ROUTES[slug]
    return [stops[0].placeId, stops[stops.length - 1].placeId]
  }
  assert.deepEqual(ends("15-day-maroc-tour"), ["agadir", "marrakech"])
  assert.deepEqual(ends("LA-GRAN-RUTA-ATLANTICA-DE-MARRUECOS"), ["marrakech", "agadir"])
  assert.deepEqual(ends("casablanca-a-desierto-4-dias"), ["casablanca", "merzouga"])
  assert.deepEqual(ends("fes-desierto-dades-marrakech-5-days"), ["fez", "marrakech"])
  assert.deepEqual(ends("fes-merzouga-zagora-mhamid-agadir-5-days"), ["fez", "agadir"])
  assert.deepEqual(ends("fes-to-marrakech-via-sahara-3-days"), ["fez", "marrakech"])
  assert.deepEqual(ends("marrakech-to-fes-via-merzouga-3-days"), ["marrakech", "fez"])
  assert.deepEqual(ends("marrakech-to-mhamid-el-ghizlane-4-days"), ["marrakech", "mhamid"])
  assert.deepEqual(ends("marrakech-zagora-merzouga-nomadic-5-days"), ["marrakech", "dadesValley"])
  assert.deepEqual(ends("ouarzazate-merzouga-fez-chefchaouen-rabat-casablanca"), ["ouarzazate", "casablanca"])
  assert.deepEqual(ends("tanger-a-marrakech-via-merzouga-5-dias"), ["tangier", "marrakech"])
})

test("los nombres de paradas de lib/tours-data.ts se resuelven a lugares reales", () => {
  for (const tour of tours) {
    for (const stop of tour.stops ?? []) {
      assert.ok(findPlaceIdByName(stop.name), `${tour.slug}: sin coordenadas para "${stop.name}"`)
    }
  }
})

test("normalización de nombres y construcción desde nombres", () => {
  assert.equal(normalizePlaceName("  Tánger "), "tanger")
  assert.equal(normalizePlaceName("M’Hamid El Ghizlane"), "m'hamid el ghizlane")
  assert.equal(findPlaceIdByName("FES"), "fez")
  const route = buildRouteFromNames(["Marrakech", "Lugar inventado", "Fez"])
  assert.deepEqual(route.map((s) => [s.num, s.name]), [[1, "Marrakech"], [2, "Fez"]])
  assert.throws(() => buildRoute([{ place: "noExiste" as never }]))
})

test("las etiquetas de paradas muy cercanas van a lados opuestos", () => {
  const stops = TOUR_ROUTES["marrakech-to-fes-via-merzouga-3-days"]
  const sides = labelDirections(stops)
  assert.equal(sides.length, stops.length)
  const azrou = stops.findIndex((s) => s.placeId === "azrou")
  const ifrane = stops.findIndex((s) => s.placeId === "ifrane")
  assert.notEqual(sides[azrou], sides[ifrane])
  assert.deepEqual(labelDirections([]), [])
})
