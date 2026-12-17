/**
 * Registro SEO de todas las páginas públicas: dirección, título y descripción
 * en cada idioma, imagen para compartir y migas de pan.
 *
 * Los textos resumen lo que muestra cada página (no añaden datos nuevos).
 * Títulos: unos 60 caracteres con " | Ruta Sin Filtros". Descripciones: unos 155.
 */
import type { Locale } from "../i18n/config.ts"
import { TOURS_ES } from "../tours-data.ts"

type Localized = Readonly<Record<Locale, string>>

export type PageKind = "home" | "listing" | "tour" | "excursion" | "city" | "about" | "contact" | "page"

/** Paquete con precio visible en la página (para `Offer`). */
export type VisibleOffer = {
  name: Localized
  /** Precio en euros, tal como aparece en la página. */
  price: number
  /** Texto bajo el precio en la página ("por persona"…). */
  unit: Localized
}

export type SeoPage = {
  id: string
  kind: PageKind
  /** Dirección en español; la inglesa se calcula con `localizePath`. */
  path: string
  title: Localized
  /** Título completo sin la plantilla " | Ruta Sin Filtros" (solo la portada). */
  absoluteTitle?: boolean
  description: Localized
  image: string
  /** Página padre en las migas de pan. */
  parent?: string
  /** Nombre corto en las migas de pan (por defecto, el título). */
  crumb?: Localized
  offers?: readonly VisibleOffer[]
  /** Páginas sin contenido propio: se excluyen del sitemap y llevan noindex. */
  noindex?: boolean
}

const PER_PERSON: Localized = { es: "por persona", en: "per person" }
const PER_COUPLE: Localized = { es: "por pareja", en: "per couple" }
const UP_TO_SIX: Localized = { es: "hasta 6 personas", en: "up to 6 people" }

/** Paquetes Individual / Pareja / Privado de las excursiones de un día. */
function standardOffers(single: number, couple: number, group: number): VisibleOffer[] {
  return [
    { name: { es: "Individual", en: "Individual" }, price: single, unit: PER_PERSON },
    { name: { es: "Pareja", en: "Couple" }, price: couple, unit: PER_COUPLE },
    { name: { es: "Privado", en: "Private" }, price: group, unit: UP_TO_SIX },
  ]
}

const STATIC_PAGES: SeoPage[] = [
  {
    id: "home",
    kind: "home",
    path: "/",
    absoluteTitle: true,
    title: {
      es: "Ruta Sin Filtros | Tours privados por Marruecos y el Sahara",
      en: "Ruta Sin Filtros | Private Morocco Tours and Sahara Trips",
    },
    description: {
      es: "Tours privados por Marruecos con un equipo local de Merzouga: desierto del Sahara, Marrakech, Fez y el Atlas. Itinerarios de 3 a 15 días adaptados a ti.",
      en: "Private Morocco tours with a local team from Merzouga: the Sahara desert, Marrakech, Fez and the Atlas. Itineraries from 3 to 15 days tailored to you.",
    },
    crumb: { es: "Inicio", en: "Home" },
    image: "/images/hero-desert.webp",
  },
  {
    id: "tours",
    kind: "listing",
    path: "/tours/",
    parent: "home",
    title: {
      es: "Tours por Marruecos y excursiones",
      en: "Morocco Tours, Desert Trips and Excursions",
    },
    description: {
      es: "Tours privados por Marruecos de 3 a 15 días: desierto de Merzouga, Marrakech, Fez, Chefchaouen y la costa atlántica, y excursiones desde Marrakech.",
      en: "Private Morocco tours from 3 to 15 days: the Merzouga desert, Marrakech, Fez, Chefchaouen and the Atlantic coast, plus excursions from Marrakech.",
    },
    crumb: { es: "Tours", en: "Tours" },
    image: "/tourpic/merzouga.webp",
  },
  {
    id: "destinos",
    kind: "listing",
    path: "/destinos/",
    parent: "home",
    title: {
      es: "Destinos en Marruecos: ciudades y desierto",
      en: "Morocco Destinations: Cities and Desert",
    },
    description: {
      es: "Guía de destinos en Marruecos: Marrakech, Fez, Chefchaouen, Essaouira, el desierto de Merzouga, el Valle del Dades y más, con los tours que los visitan.",
      en: "A guide to Morocco's destinations: Marrakech, Fez, Chefchaouen, Essaouira, the Merzouga desert, the Dades Valley and more, with the tours that visit them.",
    },
    crumb: { es: "Destinos", en: "Destinations" },
    image: "/images/fes.webp",
  },
  {
    id: "excursions",
    kind: "listing",
    path: "/excursions/",
    parent: "home",
    title: {
      es: "Excursiones en Marruecos con guías locales",
      en: "Morocco Excursions with Local Guides",
    },
    description: {
      es: "Excursiones por Marruecos con guías locales: desierto de Agafay y Merzouga, cascadas de Ouzoud, Valle de Ourika, Imlil, Essaouira, Chefchaouen y más.",
      en: "Morocco excursions with local guides: the Agafay and Merzouga deserts, Ouzoud waterfalls, the Ourika Valley, Imlil, Essaouira, Chefchaouen and more.",
    },
    crumb: { es: "Excursiones", en: "Excursions" },
    image: "/excursion/agafay/agafay.webp",
  },
  {
    id: "actividades",
    kind: "page",
    path: "/actividades/",
    parent: "home",
    title: {
      es: "Actividades y experiencias en Marruecos",
      en: "Things to Do in Morocco",
    },
    description: {
      es: "Actividades para tu viaje a Marruecos: aventuras en el desierto, cultura local, rutas por la montaña y momentos de calma, adaptadas por nuestro equipo local.",
      en: "Activities for your trip to Morocco: desert adventures, local culture, mountain routes and quiet moments, tailored by our local team.",
    },
    crumb: { es: "Actividades", en: "Activities" },
    image: "/images/hero.webp",
  },
  {
    id: "sobre",
    kind: "about",
    path: "/sobre/",
    parent: "home",
    title: {
      es: "Sobre nosotros: equipo local de Merzouga",
      en: "About Us: A Local Team from Merzouga",
    },
    description: {
      es: "Ruta Sin Filtros es un equipo local con raíces en Merzouga que organiza viajes privados por Marruecos y comparte la cultura amazigh y la hospitalidad del sur.",
      en: "Ruta Sin Filtros is a local team with roots in Merzouga that organises private trips around Morocco and shares Amazigh culture and southern hospitality.",
    },
    crumb: { es: "Sobre nosotros", en: "About us" },
    image: "/images/hero-desert.webp",
  },
  {
    id: "contacto",
    kind: "contact",
    path: "/contacto/",
    parent: "home",
    title: {
      es: "Contacto: planifica tu viaje a Marruecos",
      en: "Contact Us: Plan Your Trip to Morocco",
    },
    description: {
      es: "Escríbenos por WhatsApp (+212 682 986 510) o por correo y nuestro equipo en Merzouga te ayudará a diseñar tu viaje por Marruecos a tu medida.",
      en: "Message us on WhatsApp (+212 682 986 510) or by email and our team in Merzouga will help you design your trip around Morocco.",
    },
    crumb: { es: "Contacto", en: "Contact" },
    image: "/images/hero-desert.webp",
  },
  {
    id: "marrakech",
    kind: "about",
    path: "/marrakech/",
    parent: "home",
    title: {
      es: "Quiénes somos y nuestros tours por Marruecos",
      en: "Who We Are and Our Morocco Tours",
    },
    description: {
      es: "Conoce al equipo amazigh de Merzouga detrás de Ruta Sin Filtros, su forma de viajar por Marruecos y los tours privados por el desierto que organiza.",
      en: "Meet the Amazigh team from Merzouga behind Ruta Sin Filtros, how they travel around Morocco and the private desert tours they organise.",
    },
    crumb: { es: "Quiénes somos", en: "Who we are" },
    image: "/images/hero-desert.webp",
    /*
     * Versión corta de /sobre/ (mismo H1 «Sobre Ruta Sin Filtros») sin ningún
     * enlace interno que lleve a ella: se deja fuera del índice para no competir
     * con /sobre/. Quitar esta línea si se decide enlazarla y darle contenido propio.
     */
    noindex: true,
  },
]

type TourSeo = { slug: string; image: string; title: Localized; description: Localized }

/** Tours de varios días (`app/(es)/tours/<slug>`). */
export const TOUR_PAGES: readonly TourSeo[] = [
  {
    slug: "marrakech-to-fes-via-merzouga-3-days",
    image: "/tourpic/merzouga.webp",
    title: { es: "Tour de 3 días de Marrakech a Fez vía Merzouga", en: "3-Day Marrakech to Fez Tour via Merzouga" },
    description: {
      es: "De Marrakech a Fez en 3 días cruzando el Alto Atlas, las dunas de Merzouga, el Valle del Ziz y los cedros del Medio Atlas. Itinerario día a día y qué incluye.",
      en: "From Marrakech to Fez in 3 days across the High Atlas, the Merzouga dunes, the Ziz Valley and the Middle Atlas cedar forests. Day-by-day itinerary and inclusions.",
    },
  },
  {
    slug: "fes-to-marrakech-via-sahara-3-days",
    image: "/tourpic/fes.webp",
    title: { es: "Tour de 3 días de Fez a Marrakech por el Sahara", en: "3-Day Fez to Marrakech Tour via the Sahara" },
    description: {
      es: "De Fez a Marrakech en 3 días por Ifrane, el Valle del Ziz, las dunas de Merzouga, las Gargantas del Todra y Ait Ben Haddou, con una noche en el desierto.",
      en: "From Fez to Marrakech in 3 days via Ifrane, the Ziz Valley, the Merzouga dunes, the Todra Gorges and Ait Ben Haddou, with a night in the desert.",
    },
  },
  {
    slug: "casablanca-a-desierto-4-dias",
    image: "/tourpic/casablanca.webp",
    title: { es: "Tour de 4 días de Casablanca a Merzouga", en: "4-Day Casablanca to Merzouga Desert Tour" },
    description: {
      es: "De Casablanca a Merzouga en 4 días por Marrakech, el Alto Atlas, Ait Ben Haddou, el Valle del Dades y las Gargantas del Todra, durmiendo bajo las estrellas.",
      en: "From Casablanca to Merzouga in 4 days via Marrakech, the High Atlas, Ait Ben Haddou, the Dades Valley and the Todra Gorges, sleeping under the Sahara stars.",
    },
  },
  {
    slug: "marrakech-to-mhamid-el-ghizlane-4-days",
    image: "/tourpic/mhamid.webp",
    title: { es: "Tour de 4 días de Marrakech a M'Hamid", en: "4-Day Marrakech to M'Hamid Desert Tour" },
    description: {
      es: "4 días de Marrakech a M'Hamid El Ghizlane por el Alto Atlas y el Valle del Draa, puerta de las dunas de Erg Chigaga y del Sahara más salvaje de Marruecos.",
      en: "4 days from Marrakech to M'Hamid El Ghizlane via the High Atlas and the Draa Valley, gateway to the Erg Chigaga dunes and Morocco's wildest Sahara.",
    },
  },
  {
    slug: "marrakech-zagora-merzouga-nomadic-5-days",
    image: "/tourpic/zagora.webp",
    title: { es: "Tour de 5 días: Marrakech, Zagora y Merzouga", en: "5-Day Tour: Marrakech, Zagora and Merzouga" },
    description: {
      es: "Tour de 5 días desde Marrakech por el Valle del Draa, Zagora y las dunas de Merzouga, con inmersión en la vida nómada. Itinerario, qué incluye y preguntas.",
      en: "5-day tour from Marrakech through the Draa Valley, Zagora and the Merzouga dunes, with an immersion in nomad life. Itinerary, inclusions and FAQs.",
    },
  },
  {
    slug: "fes-desierto-dades-marrakech-5-days",
    image: "/tourpic/fesdesertdadesmarrakech.webp",
    title: { es: "Tour de 5 días de Fez a Marrakech", en: "5-Day Fez to Marrakech Desert Tour" },
    description: {
      es: "5 días de Fez a Marrakech por el Medio Atlas, las dunas de Erg Chebbi en Merzouga, las Gargantas del Todra, el Valle del Dades y Ait Ben Haddou.",
      en: "5 days from Fez to Marrakech through the Middle Atlas, the Erg Chebbi dunes at Merzouga, the Todra Gorges, the Dades Valley and Ait Ben Haddou.",
    },
  },
  {
    slug: "fes-merzouga-zagora-mhamid-agadir-5-days",
    image: "/tourpic/agadir.webp",
    title: { es: "Tour de 5 días de Fez a Agadir por el Sahara", en: "5-Day Fez to Agadir Tour via the Sahara" },
    description: {
      es: "5 días de norte a sur: de Fez a Agadir por Merzouga, Zagora y el desierto salvaje de M'Hamid El Ghizlane, con Ouarzazate, Ait Ben Haddou y Taroudant.",
      en: "5 days from north to south: Fez to Agadir via Merzouga, Zagora and the wild desert of M'Hamid El Ghizlane, with Ouarzazate, Ait Ben Haddou and Taroudant.",
    },
  },
  {
    slug: "tanger-a-marrakech-via-merzouga-5-dias",
    image: "/tourpic/tangier.webp",
    title: { es: "Tour de Tánger a Marrakech en 5 días", en: "5-Day Tangier to Marrakech Tour via Merzouga" },
    description: {
      es: "De Tánger a Marrakech en 5 días: Chefchaouen, la medina de Fez, las dunas de Merzouga, el Valle del Dades, Ait Ben Haddou y el Alto Atlas.",
      en: "From Tangier to Marrakech in 5 days: Chefchaouen, the Fez medina, the Merzouga dunes, the Dades Valley, Ait Ben Haddou and the High Atlas.",
    },
  },
  {
    slug: "LA-GRAN-RUTA-ATLANTICA-DE-MARRUECOS",
    image: "/tourpic/costaatlantica.webp",
    title: { es: "Costa atlántica de Marruecos: tour de 6 días", en: "Morocco Atlantic Coast Tour: 6 Days" },
    description: {
      es: "Circuito de 6 días por la costa atlántica de Marruecos: Marrakech, Essaouira, Imsouane, Taghazout y Agadir. Surf, playas, medinas y gastronomía marinera.",
      en: "6-day tour of Morocco's Atlantic coast: Marrakech, Essaouira, Imsouane, Taghazout and Agadir. Surf, wild beaches, coastal medinas and seafood.",
    },
  },
  {
    slug: "ouarzazate-merzouga-fez-chefchaouen-rabat-casablanca",
    image: "/tourpic/ouarzazate.webp",
    title: { es: "Tour de 6 días de Ouarzazate a Casablanca", en: "6-Day Ouarzazate to Casablanca Tour" },
    description: {
      es: "6 días de Ouarzazate a Casablanca por las Gargantas del Todra, las dunas de Merzouga, la medina de Fez, la ciudad azul de Chefchaouen y Rabat.",
      en: "6 days from Ouarzazate to Casablanca via the Todra Gorges, the Merzouga dunes, the Fez medina, the blue city of Chefchaouen and Rabat.",
    },
  },
  {
    slug: "15-day-maroc-tour",
    image: "/tourpic/morocco15days.webp",
    title: { es: "Gran tour privado de 15 días por Marruecos", en: "15-Day Private Grand Tour of Morocco" },
    description: {
      es: "15 días por Marruecos: Agadir, el Atlas, Ouarzazate, las dunas de Merzouga, Fez, Chefchaouen, Tánger, Rabat, Casablanca y Marrakech, a tu ritmo.",
      en: "15 days around Morocco: Agadir, the Atlas, Ouarzazate, the Merzouga dunes, Fez, Chefchaouen, Tangier, Rabat, Casablanca and Marrakech, at your own pace.",
    },
  },
]

type ExcursionSeo = { slug: string; image: string; title: Localized; description: Localized; offers: VisibleOffer[] }

/** Excursiones (`app/(es)/excursions/<slug>`), con los precios que muestra cada página. */
export const EXCURSION_PAGES: readonly ExcursionSeo[] = [
  {
    slug: "agafay",
    image: "/excursion/agafay/agafay.webp",
    title: { es: "Excursión al desierto de Agafay", en: "Agafay Desert Excursion" },
    description: {
      es: "Desierto de Agafay cerca de Marrakech: atardecer, paseo en camello, cena bajo las estrellas y noche bereber en un campamento. Desde 65 € por persona.",
      en: "The Agafay Desert near Marrakech: sunset, a camel ride, dinner under the stars and a Berber night at a camp. From €65 per person.",
    },
    offers: standardOffers(65, 120, 220),
  },
  {
    slug: "merzouga",
    image: "/excursion/merzouga/merzouga.webp",
    title: { es: "Excursión al desierto de Merzouga (Erg Chebbi)", en: "Merzouga Desert Trip (Erg Chebbi)" },
    description: {
      es: "El Sahara en Merzouga: dunas de Erg Chebbi de hasta 150 m, paseo en camello al atardecer y noche en un campamento bereber. Desde 120 € por persona.",
      en: "The Sahara at Merzouga: Erg Chebbi dunes up to 150 m high, a sunset camel ride and a night at a Berber camp. From €120 per person.",
    },
    offers: [
      { name: { es: "Estándar", en: "Standard" }, price: 120, unit: PER_PERSON },
      { name: { es: "Premium", en: "Premium" }, price: 180, unit: PER_PERSON },
      { name: { es: "Privado", en: "Private" }, price: 350, unit: { es: "por persona (mín. 2)", en: "per person (min. 2)" } },
    ],
  },
  {
    slug: "zagora",
    image: "/excursion/zagora/zagora.webp",
    title: { es: "Excursión a Zagora y el Valle del Draa", en: "Zagora and Draa Valley Desert Trip" },
    description: {
      es: "Cruza el Alto Atlas hasta el Valle del Draa y Zagora y duerme bajo las estrellas en un campamento tradicional del desierto. Desde 75 € por persona.",
      en: "Cross the High Atlas to the Draa Valley and Zagora and sleep under the stars at a traditional desert camp. From €75 per person.",
    },
    offers: standardOffers(75, 140, 250),
  },
  {
    slug: "ait-ben-haddou",
    image: "/excursion/aitbenhadou/aitbenhaddou.webp",
    title: { es: "Excursión a Ait Ben Haddou", en: "Ait Ben Haddou Excursion" },
    description: {
      es: "El ksar de Ait Ben Haddou, Patrimonio de la Humanidad por la UNESCO y escenario de Gladiator y Juego de Tronos, con guía. Desde 55 € por persona.",
      en: "The ksar of Ait Ben Haddou, a UNESCO World Heritage Site and filming location for Gladiator and Game of Thrones, with a guide. From €55 per person.",
    },
    offers: standardOffers(55, 100, 180),
  },
  {
    slug: "ouarzazate",
    image: "/excursion/Ouarzazate/ouarzazater.webp",
    title: { es: "Excursión a Ouarzazate, la ciudad del cine", en: "Ouarzazate Excursion: Morocco's Film City" },
    description: {
      es: "Ouarzazate, la ciudad del cine marroquí: kasbahs, los estudios Atlas Film y el ksar de Ait Ben Haddou, Patrimonio de la Humanidad. Desde 60 € por persona.",
      en: "Ouarzazate, Morocco's film city: kasbahs, the Atlas Film studios and the ksar of Ait Ben Haddou, a World Heritage Site. From €60 per person.",
    },
    offers: standardOffers(60, 110, 180),
  },
  {
    slug: "ourika",
    image: "/excursion/OURIKA/ourika8.webp",
    title: { es: "Excursión al Valle de Ourika", en: "Ourika Valley Excursion" },
    description: {
      es: "El Valle de Ourika, cerca de Marrakech: cascadas, pueblos bereberes y paisajes de las montañas del Atlas. Desde 45 € por persona.",
      en: "The Ourika Valley near Marrakech: waterfalls, Berber villages and Atlas Mountains scenery. From €45 per person.",
    },
    offers: standardOffers(45, 80, 150),
  },
  {
    slug: "imlil",
    image: "/excursion/imlil/imlila.webp",
    title: { es: "Excursión a Imlil y las montañas del Atlas", en: "Imlil and Atlas Mountains Excursion" },
    description: {
      es: "Imlil, pueblo bereber del Alto Atlas: paseos por valles verdes, cascadas y vistas panorámicas de las montañas. Desde 55 € por persona.",
      en: "Imlil, a Berber village in the High Atlas: walks through green valleys, waterfalls and panoramic mountain views. From €55 per person.",
    },
    offers: standardOffers(55, 95, 160),
  },
  {
    slug: "ouzoud",
    image: "/excursion/ouzoud/ouzoud1.webp",
    title: { es: "Excursión a las cascadas de Ouzoud", en: "Ouzoud Waterfalls Excursion" },
    description: {
      es: "Las cascadas de Ouzoud, de las más espectaculares de Marruecos, con monos en libertad y vistas del Atlas Medio. Desde 55 € por persona.",
      en: "The Ouzoud waterfalls, among the most spectacular in Morocco, with wild monkeys and views of the Middle Atlas. From €55 per person.",
    },
    offers: standardOffers(55, 100, 180),
  },
  {
    slug: "essaouira",
    image: "/excursion/essaouira/essaouira7.webp",
    title: { es: "Excursión a Essaouira", en: "Essaouira Excursion" },
    description: {
      es: "Essaouira, la antigua Mogador: murallas frente al Atlántico, una medina llena de arte y música y su puerto pesquero azul. Desde 50 € por persona.",
      en: "Essaouira, ancient Mogador: walls facing the Atlantic, a medina full of art and music, and its blue fishing port. From €50 per person.",
    },
    offers: standardOffers(50, 90, 160),
  },
  {
    slug: "chefchaouen",
    image: "/excursion/chefchaouen/chefchaouen2.webp",
    title: { es: "Excursión a Chefchaouen, la ciudad azul", en: "Chefchaouen Blue City Excursion" },
    description: {
      es: "Chefchaouen, la ciudad azul del Rif: calles pintadas de azul, montañas y un ambiente único en Marruecos. Desde 85 € por persona.",
      en: "Chefchaouen, the blue city of the Rif: blue-washed streets, mountains and an atmosphere unique in Morocco. From €85 per person.",
    },
    offers: standardOffers(85, 160, 280),
  },
  {
    slug: "meknes",
    image: "/excursion/meknes/meknes.webp",
    title: { es: "Excursión a Meknes, ciudad imperial", en: "Meknes Imperial City Excursion" },
    description: {
      es: "Meknes, una de las ciudades imperiales de Marruecos, con sus puertas monumentales, sus murallas y su patrimonio histórico. Desde 60 € por persona.",
      en: "Meknes, one of Morocco's imperial cities, with its monumental gates, walls and historic heritage. From €60 per person.",
    },
    offers: standardOffers(60, 110, 200),
  },
  {
    slug: "azrou",
    image: "/excursion/azrou/azrou.webp",
    title: { es: "Excursión al bosque de cedros de Azrou", en: "Azrou Cedar Forest Excursion" },
    description: {
      es: "El bosque de cedros de Azrou en el Medio Atlas, hogar de los monos de Berbería, y sus paisajes naturales. Desde 50 € por persona.",
      en: "The Azrou cedar forest in the Middle Atlas, home to the Barbary macaques, and its natural landscapes. From €50 per person.",
    },
    offers: standardOffers(50, 90, 170),
  },
]

/** Ciudades de salida (`app/(es)/tours/[city]`) y su nombre visible. */
export const CITY_PAGES: Readonly<Record<string, Localized>> = {
  marrakech: { es: "Marrakech", en: "Marrakech" },
  fez: { es: "Fez", en: "Fez" },
  casablanca: { es: "Casablanca", en: "Casablanca" },
  tanger: { es: "Tánger", en: "Tangier" },
  errachidia: { es: "Errachidia", en: "Errachidia" },
  ouarzazate: { es: "Ouarzazate", en: "Ouarzazate" },
}

function cityPage(city: string, name: Localized, tourCount: number): SeoPage {
  return {
    id: `city:${city}`,
    kind: "city",
    path: `/tours/${city}/`,
    parent: "tours",
    title: { es: `Tours por Marruecos desde ${name.es}`, en: `Morocco Tours from ${name.en}` },
    description: {
      es: `Tours privados por Marruecos con salida desde ${name.es}: rutas de varios días por el desierto del Sahara, las ciudades imperiales y el Atlas.`,
      en: `Private Morocco tours departing from ${name.en}: multi-day routes through the Sahara desert, the imperial cities and the Atlas.`,
    },
    crumb: { es: `Desde ${name.es}`, en: `From ${name.en}` },
    image: "/tourpic/merzouga.webp",
    noindex: tourCount === 0,
  }
}

function normalizeCity(value: string): string {
  return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
}

/** Slugs de los tours que salen de una ciudad (misma regla que la página). */
export function toursFromCity(city: string): string[] {
  return TOURS_ES.filter((tour) => normalizeCity(tour.departure) === city).map((tour) => tour.slug)
}

export function allSeoPages(): SeoPage[] {
  return [
    ...STATIC_PAGES,
    ...TOUR_PAGES.map((t): SeoPage => ({
      id: `tour:${t.slug}`,
      kind: "tour",
      path: `/tours/${t.slug}/`,
      parent: "tours",
      title: t.title,
      description: t.description,
      image: t.image,
    })),
    ...EXCURSION_PAGES.map((e): SeoPage => ({
      id: `excursion:${e.slug}`,
      kind: "excursion",
      path: `/excursions/${e.slug}/`,
      parent: "excursions",
      title: e.title,
      description: e.description,
      image: e.image,
      offers: e.offers,
    })),
    ...Object.entries(CITY_PAGES).map(([city, name]) => cityPage(city, name, toursFromCity(city).length)),
  ]
}

export function getSeoPage(id: string): SeoPage {
  const page = allSeoPages().find((p) => p.id === id)
  if (!page) throw new Error(`Página SEO desconocida: ${id}`)
  return page
}
