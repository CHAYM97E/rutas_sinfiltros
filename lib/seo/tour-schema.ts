/**
 * Datos estructurados de una página de tour, a partir del contenido visible:
 * itinerario día a día, paradas del mapa, incluido / no incluido y FAQ.
 * Sin valoraciones, reseñas ni precios: la página de tour no muestra precio
 * y las opiniones no se pueden verificar.
 * Módulo ligero: se importa desde componentes de cliente.
 */
import type { Locale } from "../i18n/config.ts"
import { localizePath } from "../i18n/routes.ts"
import type { RouteStop } from "../geo/route.ts"
import { STOP_NAMES_EN } from "../../locales/en/data/stop-names.ts"
import { IN_LANGUAGE, ORGANIZATION_ID, type Json } from "./schema-ids.ts"
import { absoluteUrl } from "./site.ts"

export type TourPageData = {
  title: string
  subtitle?: string
  shortDescription: string
  heroImage: string
  duration: string
  regions: readonly { content: readonly { day: number; title: string }[] }[]
  included: readonly string[]
  notIncluded: readonly string[]
  faq: readonly { question: string; answer: string }[]
}

/** TouristTrip (itinerario día a día y paradas del mapa) + preguntas frecuentes. */
export function tourJsonLd(slug: string, locale: Locale, tour: TourPageData, stops: readonly RouteStop[]): Json {
  const url = absoluteUrl(localizePath(`/tours/${slug}/`, locale))
  const days = tour.regions.flatMap((region) => region.content)
  const dayLabel = locale === "es" ? "Día" : "Day"
  const trip: Json = {
    "@type": "TouristTrip",
    "@id": `${url}#trip`,
    name: tour.title,
    description: tour.shortDescription,
    url,
    image: absoluteUrl(tour.heroImage),
    inLanguage: IN_LANGUAGE[locale],
    provider: { "@id": ORGANIZATION_ID },
    touristType: locale === "es" ? "Viaje privado" : "Private trip",
    subjectOf: { "@id": `${url}#webpage` },
    itinerary: {
      "@type": "ItemList",
      name: locale === "es" ? `Itinerario de ${tour.duration}` : `${tour.duration} itinerary`,
      numberOfItems: days.length,
      itemListElement: days.map((day, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: `${dayLabel} ${day.day}: ${day.title}`,
      })),
    },
    contentLocation: stops.map((stop) => ({
      "@type": "Place",
      name: locale === "en" ? (STOP_NAMES_EN[stop.name] ?? stop.name) : stop.name,
      geo: { "@type": "GeoCoordinates", latitude: stop.lat, longitude: stop.lng },
    })),
    additionalProperty: [
      ...tour.included.map((item) => ({
        "@type": "PropertyValue",
        name: locale === "es" ? "Incluido" : "Included",
        value: item,
      })),
      ...tour.notIncluded.map((item) => ({
        "@type": "PropertyValue",
        name: locale === "es" ? "No incluido" : "Not included",
        value: item,
      })),
    ],
  }
  const graph: Json[] = [trip]
  if (tour.faq.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      inLanguage: IN_LANGUAGE[locale],
      mainEntity: tour.faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    })
  }
  return { "@context": "https://schema.org", "@graph": graph }
}
