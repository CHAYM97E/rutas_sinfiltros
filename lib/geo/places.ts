/**
 * Registro único de lugares geográficos usados en los mapas de los tours.
 *
 * Reglas:
 * - Cada coordenada procede de una fuente verificable (Wikidata, propiedad
 *   P625 "coordenadas geográficas"), indicada en `source`.
 * - Cuando el lugar es una región (un valle), se usa un punto representativo
 *   documentado en `note` en lugar de inventar un punto aproximado.
 * - `name` es solo el nombre canónico interno; el texto visible de cada tour
 *   se define en `lib/tour-routes.ts`, para poder traducirlo más adelante sin
 *   tocar las coordenadas.
 *
 * Este archivo no importa nada: se puede ejecutar directamente en Node para
 * los tests (`npm test`).
 */

export interface GeoPlace {
  /** Nombre canónico interno (no es el texto mostrado al usuario). */
  name: string
  /** Latitud WGS84 en grados decimales. */
  lat: number
  /** Longitud WGS84 en grados decimales. */
  lng: number
  /** Fuente de la coordenada, p. ej. "wikidata:Q101625". */
  source: string
  /** Aclaración cuando el punto representa una región o un lugar cercano. */
  note?: string
}

export const PLACES = {
  marrakech: { name: "Marrakech", lat: 31.62947, lng: -7.98108, source: "wikidata:Q101625" },
  casablanca: { name: "Casablanca", lat: 33.599167, lng: -7.62, source: "wikidata:Q7903" },
  rabat: { name: "Rabat", lat: 34.021111, lng: -6.841389, source: "wikidata:Q3551" },
  fez: { name: "Fez", lat: 34.043333, lng: -5.003333, source: "wikidata:Q80985" },
  tangier: { name: "Tánger", lat: 35.769491, lng: -5.804468, source: "wikidata:Q126148" },
  chefchaouen: { name: "Chefchaouen", lat: 35.168775, lng: -5.268345, source: "wikidata:Q676778" },
  ifrane: { name: "Ifrane", lat: 33.533333, lng: -5.116667, source: "wikidata:Q1001887" },
  azrou: { name: "Azrou", lat: 33.436187, lng: -5.221804, source: "wikidata:Q794128" },
  midelt: { name: "Midelt", lat: 32.68, lng: -4.74, source: "wikidata:Q2501809" },
  zizValley: {
    name: "Valle del Ziz",
    lat: 31.931944,
    lng: -4.424444,
    source: "wikidata:Q1980885",
    note: "Región: se usa Errachidia, ciudad principal del valle del Ziz, situada en la N13 entre las gargantas del Ziz / presa Hassan Addakhil y los palmerales del Tafilalet.",
  },
  errachidia: { name: "Errachidia", lat: 31.931944, lng: -4.424444, source: "wikidata:Q1980885" },
  merzouga: { name: "Merzouga", lat: 31.099167, lng: -4.011667, source: "wikidata:Q1922278" },
  ergChebbi: { name: "Erg Chebbi", lat: 31.166667, lng: -3.983333, source: "wikidata:Q146219" },
  rissani: { name: "Rissani", lat: 31.284167, lng: -4.264167, source: "wikidata:Q27536174" },
  alnif: { name: "Alnif", lat: 31.11689, lng: -5.173731, source: "wikidata:Q984312" },
  tinghir: { name: "Tinghir", lat: 31.514722, lng: -5.532778, source: "wikidata:Q335141" },
  todraGorge: { name: "Gargantas del Todra", lat: 31.5883, lng: -5.5934, source: "wikidata:Q3111026" },
  dadesValley: {
    name: "Valle del Dades",
    lat: 31.583333,
    lng: -5.9,
    source: "wikidata:Q901124",
    note: "Región: se usan las Gargantas del Dades, el punto que visitan los tours.",
  },
  boumalneDades: { name: "Boumalne Dades", lat: 31.37384, lng: -5.995581, source: "wikidata:Q2435851" },
  skoura: { name: "Skoura", lat: 31.038083, lng: -6.578944, source: "wikidata:Q986666" },
  ouarzazate: { name: "Ouarzazate", lat: 30.916667, lng: -6.916667, source: "wikidata:Q505208" },
  aitBenHaddou: { name: "Ait Ben Haddou", lat: 31.05, lng: -7.133333, source: "wikidata:Q309436" },
  tiziNTichka: { name: "Tizi n'Tichka", lat: 31.285833, lng: -7.380833, source: "wikidata:Q2737891" },
  agdz: { name: "Agdz", lat: 30.697778, lng: -6.449722, source: "wikidata:Q2717415" },
  draaValley: {
    name: "Valle del Draa",
    lat: 30.68,
    lng: -6.38806,
    source: "wikidata:Q7681625",
    note: "Región: se usa la kasbah de Tamnougalt, en pleno valle del Draa a la salida de Agdz hacia Zagora.",
  },
  zagora: { name: "Zagora", lat: 30.331611, lng: -5.837569, source: "wikidata:Q140354" },
  tamegroute: { name: "Tamegroute", lat: 30.261907, lng: -5.679509, source: "wikidata:Q3110024" },
  mhamid: { name: "M'Hamid El Ghizlane", lat: 29.827329, lng: -5.723878, source: "wikidata:Q1014625" },
  ergChigaga: { name: "Erg Chigaga", lat: 29.827778, lng: -6.25, source: "wikidata:Q15615066" },
  foumZguid: { name: "Foum Zguid", lat: 30.086111, lng: -6.873611, source: "wikidata:Q3079930" },
  tata: { name: "Tata", lat: 29.742778, lng: -7.9725, source: "wikidata:Q1780997" },
  taliouine: { name: "Taliouine", lat: 30.532778, lng: -7.925556, source: "wikidata:Q1001873" },
  taroudant: { name: "Taroudant", lat: 30.4711, lng: -8.8778, source: "wikidata:Q762727" },
  agadir: { name: "Agadir", lat: 30.421389, lng: -9.583056, source: "wikidata:Q170525" },
  taghazout: { name: "Taghazout", lat: 30.545597, lng: -9.709699, source: "wikidata:Q621472" },
  imsouane: { name: "Imsouane", lat: 30.843374, lng: -9.818566, source: "wikidata:Q3149573" },
  essaouira: { name: "Essaouira", lat: 31.513023, lng: -9.768696, source: "wikidata:Q216939" },
} as const satisfies Record<string, GeoPlace>

export type PlaceId = keyof typeof PLACES

/**
 * Nombres con los que los lugares aparecen en los datos existentes
 * (`lib/tours-data.ts`) → identificador del registro. Permite resolver
 * datos que solo tienen un nombre de texto.
 */
const PLACE_ALIASES: Record<string, PlaceId> = {
  "marrakech": "marrakech",
  "marrakesh": "marrakech",
  "casablanca": "casablanca",
  "rabat": "rabat",
  "fez": "fez",
  "fes": "fez",
  "tanger": "tangier",
  "tangier": "tangier",
  "chefchaouen": "chefchaouen",
  "ifrane": "ifrane",
  "azrou": "azrou",
  "midelt": "midelt",
  "valle del ziz": "zizValley",
  "ziz valley": "zizValley",
  "errachidia": "errachidia",
  "merzouga": "merzouga",
  "erg chebbi": "ergChebbi",
  "rissani": "rissani",
  "alnif": "alnif",
  "tinghir": "tinghir",
  "todra gorge": "todraGorge",
  "gargantas del todra": "todraGorge",
  "valle del dades": "dadesValley",
  "dades valley": "dadesValley",
  "boumalne dades": "boumalneDades",
  "skoura": "skoura",
  "ouarzazate": "ouarzazate",
  "ait ben haddou": "aitBenHaddou",
  "tizi n'tichka": "tiziNTichka",
  "agdz": "agdz",
  "valle del draa": "draaValley",
  "draa valley": "draaValley",
  "zagora": "zagora",
  "tamegroute": "tamegroute",
  "m'hamid": "mhamid",
  "m'hamid el ghizlane": "mhamid",
  "erg chigaga": "ergChigaga",
  "foum zguid": "foumZguid",
  "tata": "tata",
  "taliouine": "taliouine",
  "taroudant": "taroudant",
  "agadir": "agadir",
  "taghazout": "taghazout",
  "imsouane": "imsouane",
  "essaouira": "essaouira",
}

/** Normaliza un nombre: minúsculas, sin acentos, apóstrofos tipográficos unificados. */
export function normalizePlaceName(name: string): string {
  return name
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[‘’ʼ`´]/g, "'")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase()
}

/** Devuelve el identificador de un lugar a partir de su nombre, o `undefined`. */
export function findPlaceIdByName(name: string): PlaceId | undefined {
  return PLACE_ALIASES[normalizePlaceName(name)]
}
