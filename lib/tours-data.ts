
import type { Locale } from "./i18n/config.ts"
import { es as messagesEs } from "../locales/es/data/tours.ts"
import { en as messagesEn } from "../locales/en/data/tours.ts"
import { STOP_NAMES_EN } from "../locales/en/data/stop-names.ts"

export interface Tour {
  slug: string
  title: string
  departure: string
  duration: string
  type: string
  price: number
  image: string
  mapUrl: string
  shortDescription: string
  overview: string
  highlights: string[]
  itinerary: {
    day: number
    title: string
    description: string
  }[]
  included: string[]
  notIncluded: string[]
  faq: {
    question: string
    answer: string
  }[]
  stops?: {
    name: string
    url: string
  }[]
}



// ===== Textos por idioma (locales/*/data/tours.ts) =====
type Messages = typeof messagesEs
const MESSAGES: Record<Locale, Messages> = { es: messagesEs, en: messagesEn }

function buildContent(msg: Messages, locale: Locale) {
  /** Nombre de lugar en el idioma de la página (los datos están en español). */
  const place = (name: string) => (locale === "en" ? (STOP_NAMES_EN[name] ?? name) : name)

  
  const tours: Tour[] = [
    {
      slug: "marrakech-zagora-merzouga-nomadic-5-days",
      title: msg.title1,
      departure: msg.departure1,
      duration: msg.duration1,
      type: msg.type1,
      price: 580,
      image: "/tourpic/zagora.webp",
      mapUrl: "https://www.google.com/maps?q=Marrakech,Zagora,Merzouga,Dades+Valley,Marrakech&output=embed",
      stops: [
        { name: place("Marrakech"), url: "https://www.google.com/maps?q=Marrakech" },
        { name: place("Zagora"), url: "https://www.google.com/maps?q=Zagora" },
        { name: place("Merzouga"), url: "https://www.google.com/maps?q=Merzouga" },
        { name: place("Valle del Dades"), url: "https://www.google.com/maps?q=Dades+Valley" },
      ],
      shortDescription:
        msg.shortDescription1,
      overview:
        msg.overview1,
      highlights: [
        msg.highlights1,
        msg.highlights2,
        msg.highlights3,
        msg.highlights4,
        msg.highlights5,
      ],
      itinerary: [
        {
          day: 1,
          title: msg.title2,
          description:
            msg.description1,
        },
        {
          day: 2,
          title: msg.title3,
          description:
            msg.description2,
        },
        {
          day: 3,
          title: msg.title4,
          description:
            msg.description3,
        },
        {
          day: 4,
          title: msg.title5,
          description:
            msg.description4,
        },
        {
          day: 5,
          title: msg.title6,
          description:
            msg.description5,
        },
      ],
      included: [
        msg.included1,
        msg.included2,
        msg.included3,
        msg.included4,
        msg.included5,
      ],
      notIncluded: [
        msg.notIncluded1,
        msg.notIncluded2,
        msg.notIncluded3,
        msg.notIncluded4,
      ],
      faq: [
        {
          question: msg.question1,
          answer:
            msg.answer1,
        },
        {
          question: msg.question2,
          answer:
            msg.answer2,
        },
      ],
    },
    {
      slug: "marrakech-to-fes-via-merzouga-3-days",
      title: msg.title7,
      departure: msg.departure1,
      duration: msg.duration2,
      type: msg.type2,
      price: 360,
      image: "/tourpic/merzouga.webp",
      mapUrl:
        "https://www.google.com/maps?q=Marrakech,Tizi%20n%27Tichka,Ait%20Ben%20Haddou,Ouarzazate,Dades%20Valley,Todra%20Gorge,Merzouga,Ziz%20Valley,Midelt,Azrou,Ifrane,Fes&output=embed",
      stops: [
        { name: place("Marrakech"), url: "https://www.google.com/maps?q=Marrakech" },
        { name: place("Ait Ben Haddou"), url: "https://www.google.com/maps?q=Ait+Ben+Haddou" },
        { name: place("Valle del Dades"), url: "https://www.google.com/maps?q=Dades+Valley" },
        { name: place("Merzouga"), url: "https://www.google.com/maps?q=Merzouga" },
        { name: place("Fez"), url: "https://www.google.com/maps?q=Fez" },
      ],
      shortDescription:
        msg.shortDescription2,
      overview:
        msg.overview2,
      highlights: [
        msg.highlights6,
        msg.highlights7,
        msg.highlights8,
        msg.highlights9,
        msg.highlights10,
      ],
      itinerary: [
        {
          day: 1,
          title: msg.title8,
          description:
            msg.description6,
        },
        {
          day: 2,
          title: msg.title9,
          description:
            msg.description7,
        },
        {
          day: 3,
          title: msg.title10,
          description:
            msg.description8,
        },
      ],
      included: [
        msg.included6,
        msg.included7,
        msg.included8,
        msg.included9,
        msg.included5,
      ],
      notIncluded: [
        msg.notIncluded1,
        msg.notIncluded2,
        msg.notIncluded3,
        msg.notIncluded4,
      ],
      faq: [
        {
          question: msg.question3,
          answer:
            msg.answer3,
        },
        {
          question: msg.question4,
          answer:
            msg.answer4,
        },
      ],
    },
    {
      slug: "marrakech-to-mhamid-el-ghizlane-4-days",
      title: msg.title11,
      departure: msg.departure1,
      duration: msg.duration3,
      type: msg.type2,
      price: 450,
      image: "/tourpic/mhamid.webp",
      mapUrl:
        "https://www.google.com/maps?q=Marrakech,Tizi%20n%27Tichka,Ait%20Ben%20Haddou,Ouarzazate,Agdz,Zagora,M%27Hamid%20El%20Ghizlane&output=embed",
      stops: [
        { name: place("Marrakech"), url: "https://www.google.com/maps?q=Marrakech" },
        { name: place("Ait Ben Haddou"), url: "https://www.google.com/maps?q=Ait+Ben+Haddou" },
        { name: place("Ouarzazate"), url: "https://www.google.com/maps?q=Ouarzazate" },
        { name: place("Zagora"), url: "https://www.google.com/maps?q=Zagora" },
        { name: place("M'Hamid El Ghizlane"), url: "https://www.google.com/maps?q=M'Hamid+El+Ghizlane" },
      ],
      shortDescription:
        msg.shortDescription3,
      overview:
        msg.overview3,
      highlights: [
        msg.highlights11,
        msg.highlights7,
        msg.highlights12,
        msg.highlights13,
        msg.highlights14,
      ],
      itinerary: [
        {
          day: 1,
          title: msg.title12,
          description:
            msg.description9,
        },
        {
          day: 2,
          title: msg.title13,
          description:
            msg.description10,
        },
        {
          day: 3,
          title: msg.title14,
          description:
            msg.description11,
        },
        {
          day: 4,
          title: msg.title15,
          description:
            msg.description12,
        },
      ],
      included: [
        msg.included6,
        msg.included2,
        msg.included10,
        msg.included4,
        msg.included11,
      ],
      notIncluded: [
        msg.notIncluded5,
        msg.notIncluded6,
        msg.notIncluded2,
        msg.notIncluded4,
      ],
      faq: [
        {
          question: msg.question5,
          answer:
            msg.answer5,
        },
        {
          question: msg.question6,
          answer:
            msg.answer6,
        },
      ],
    },
    {
      slug: "LA-GRAN-RUTA-ATLANTICA-DE-MARRUECOS",
      title: msg.title16,
      departure: msg.departure1,
      duration: msg.duration4,
      type: msg.type2,
      price: 799,
      image: "/tourpic/costaatlantica.webp",
      mapUrl:
        "https://www.google.com/maps?q=Marrakech,Essaouira,Imsouane,Taghazout,Agadir&output=embed",
      stops: [
        { name: place("Marrakech"), url: "https://www.google.com/maps?q=Marrakech" },
        { name: place("Essaouira"), url: "https://www.google.com/maps?q=Essaouira" },
        { name: place("Imsouane"), url: "https://www.google.com/maps?q=Imsouane" },
        { name: place("Taghazout"), url: "https://www.google.com/maps?q=Taghazout" },
        { name: place("Agadir"), url: "https://www.google.com/maps?q=Agadir" },
      ],
      shortDescription:
        msg.shortDescription4,
      overview:
        msg.overview4,
      highlights: [
        msg.highlights15,
        msg.highlights16,
        msg.highlights17,
        msg.highlights18,
        msg.highlights19,
      ],
      itinerary: [
        {
          day: 1,
          title: msg.title17,
          description:
            msg.description13,
        },
        {
          day: 2,
          title: msg.title18,
          description:
            msg.description14,
        },
        {
          day: 3,
          title: msg.title19,
          description:
            msg.description15,
        },
        {
          day: 4,
          title: msg.title20,
          description:
            msg.description16,
        },
        {
          day: 5,
          title: msg.title21,
          description:
            msg.description17,
        },
        {
          day: 6,
          title: msg.title22,
          description:
            msg.description18,
        },
      ],
      included: [
        msg.included12,
        msg.included13,
        msg.included2,
        msg.included14,
        msg.included15,
        msg.included8,
      ],
      notIncluded: [
        msg.notIncluded7,
        msg.notIncluded8,
        msg.notIncluded6,
        msg.notIncluded9,
        msg.notIncluded10,
      ],
      faq: [
        {
          question: msg.question7,
          answer:
            msg.answer7,
        },
        {
          question: msg.question2,
          answer:
            msg.answer8,
        },
      ],
    },
    {
      slug: "fes-to-marrakech-via-sahara-3-days",
      title: msg.title23,
      departure: msg.departure2,
      duration: msg.duration2,
      type: msg.type2,
      price: 319,
      image: "/tourpic/fes.webp",
      mapUrl:
        "https://www.google.com/maps?q=Fes,Ifrane,Azrou,Midelt,Ziz%20Valley,Merzouga,Todra%20Gorge,Dades%20Valley,Ouarzazate,Ait%20Ben%20Haddou,Tizi%20n%27Tichka,Marrakech&output=embed",
      stops: [
        { name: place("Fez"), url: "https://www.google.com/maps?q=Fez" },
        { name: place("Ifrane"), url: "https://www.google.com/maps?q=Ifrane" },
        { name: place("Azrou"), url: "https://www.google.com/maps?q=Azrou" },
        { name: place("Merzouga"), url: "https://www.google.com/maps?q=Merzouga" },
        { name: place("Valle del Dades"), url: "https://www.google.com/maps?q=Dades+Valley" },
        { name: place("Marrakech"), url: "https://www.google.com/maps?q=Marrakech" },
      ],
      shortDescription:
        msg.shortDescription5,
      overview:
        msg.overview5,
      highlights: [
        msg.highlights20,
        msg.highlights21,
        msg.highlights22,
        msg.highlights23,
        msg.highlights5,
      ],
      itinerary: [
        {
          day: 1,
          title: msg.title24,
          description:
            msg.description19,
        },
        {
          day: 2,
          title: msg.title5,
          description:
            msg.description20,
        },
        {
          day: 3,
          title: msg.title6,
          description:
            msg.description21,
        },
      ],
      included: [
        msg.included6,
        msg.included7,
        msg.included8,
        msg.included16,
        msg.included17,
      ],
      notIncluded: [
        msg.notIncluded1,
        msg.notIncluded2,
        msg.notIncluded3,
        msg.notIncluded4,
      ],
      faq: [
        {
          question: msg.question8,
          answer:
            msg.answer9,
        },
        {
          question: msg.question9,
          answer:
            msg.answer10,
        },
      ],
    },
    {
      slug: "casablanca-a-desierto-4-dias",
      title: msg.title25,
      departure: msg.departure3,
      duration: msg.duration3,
      type: msg.type2,
      price: 499,
      image: "/tourpic/casablanca.webp",
      mapUrl:
        "https://www.google.com/maps/dir/Casablanca/Marrakech/Tizi+n'Tichka/Ait+Ben+Haddou/Ouarzazate/Dades+Valley/Todra+Gorge/Merzouga",
      stops: [
        { name: place("Casablanca"), url: "https://www.google.com/maps?q=Casablanca" },
        { name: place("Marrakech"), url: "https://www.google.com/maps?q=Marrakech" },
        { name: place("Ait Ben Haddou"), url: "https://www.google.com/maps?q=Ait+Ben+Haddou" },
        { name: place("Valle del Dades"), url: "https://www.google.com/maps?q=Dades+Valley" },
        { name: place("Merzouga"), url: "https://www.google.com/maps?q=Merzouga" },
      ],
      shortDescription:
        msg.shortDescription6,
      overview:
        msg.overview6,
      highlights: [
        msg.highlights24,
        msg.highlights25,
        msg.highlights11,
        msg.highlights26,
        msg.highlights22,
      ],
      itinerary: [
        {
          day: 1,
          title: msg.title26,
          description:
            msg.description22,
        },
        {
          day: 2,
          title: msg.title8,
          description:
            msg.description23,
        },
        {
          day: 3,
          title: msg.title9,
          description:
            msg.description24,
        },
        {
          day: 4,
          title: msg.title27,
          description:
            msg.description25,
        },
      ],
      included: [
        msg.included13,
        msg.included10,
        msg.included8,
        msg.included18,
        msg.included19,
      ],
      notIncluded: [
        msg.notIncluded1,
        msg.notIncluded2,
        msg.notIncluded3,
        msg.notIncluded4,
        msg.notIncluded10,
      ],
      faq: [
        {
          question: msg.question10,
          answer:
            msg.answer11,
        },
        {
          question: msg.question11,
          answer:
            msg.answer12,
        },
      ],
    },
    {
      slug: "15-day-maroc-tour",
      title: msg.title28,
      departure: msg.departure3,
      duration: msg.duration5,
      type: msg.type2,
      price: 2999,
      image: "/tourpic/morocco15days.webp",
      mapUrl:
        "https://www.google.com/maps?q=Casablanca,Rabat,Fes,Chefchaouen,Tanger,Meknes,Merzouga,Ouarzazate,Marrakech&output=embed",
      stops: [
        { name: place("Casablanca"), url: "https://www.google.com/maps?q=Casablanca" },
        { name: place("Rabat"), url: "https://www.google.com/maps?q=Rabat" },
        { name: place("Fez"), url: "https://www.google.com/maps?q=Fez" },
        { name: place("Chefchaouen"), url: "https://www.google.com/maps?q=Chefchaouen" },
        { name: place("Tánger"), url: "https://www.google.com/maps?q=Tangier" },
        { name: place("Merzouga"), url: "https://www.google.com/maps?q=Merzouga" },
        { name: place("Marrakech"), url: "https://www.google.com/maps?q=Marrakech" },
      ],
      shortDescription:
        msg.shortDescription7,
      overview:
        msg.overview7,
      highlights: [
        msg.highlights27,
        msg.highlights28,
        msg.highlights29,
        msg.highlights30,
        msg.highlights31,
        msg.highlights32,
      ],
      itinerary: [
        {
          day: 1,
          title: msg.title29,
          description:
            msg.description26,
        },
        {
          day: 2,
          title: msg.title30,
          description:
            msg.description27,
        },
        {
          day: 3,
          title: msg.title31,
          description:
            msg.description28,
        },
        {
          day: 4,
          title: msg.title32,
          description:
            msg.description29,
        },
        {
          day: 5,
          title: msg.title33,
          description:
            msg.description30,
        },
        {
          day: 6,
          title: msg.title34,
          description:
            msg.description31,
        },
        {
          day: 7,
          title: msg.title35,
          description:
            msg.description32,
        },
        {
          day: 8,
          title: msg.title36,
          description:
            msg.description33,
        },
        {
          day: 9,
          title: msg.title37,
          description:
            msg.description34,
        },
        {
          day: 10,
          title: msg.title38,
          description:
            msg.description35,
        },
        {
          day: 11,
          title: msg.title39,
          description:
            msg.description36,
        },
        {
          day: 12,
          title: msg.title18,
          description:
            msg.description37,
        },
        {
          day: 13,
          title: msg.title40,
          description:
            msg.description38,
        },
        {
          day: 14,
          title: msg.title41,
          description:
            msg.description39,
        },
        {
          day: 15,
          title: msg.title42,
          description:
            msg.description40,
        },
      ],
      included: [
        msg.included13,
        msg.included20,
        msg.included8,
        msg.included18,
        msg.included19,
        msg.included21,
      ],
      notIncluded: [
        msg.notIncluded1,
        msg.notIncluded11,
        msg.notIncluded3,
        msg.notIncluded4,
        msg.notIncluded10,
      ],
      faq: [
        {
          question: msg.question12,
          answer:
            msg.answer13,
        },
        {
          question: msg.question13,
          answer:
            msg.answer14,
        },
      ],
    },
    {
      slug: "tanger-a-marrakech-via-merzouga-5-dias",
      title: msg.title43,
      departure: msg.departure4,
      duration: msg.duration1,
      type: msg.type2,
      price: 699,
      image: "/tourpic/tangier.webp",
      mapUrl:
        "https://www.google.com/maps/dir/Tanger/Chefchaouen/Fes/Ifrane/Azrou/Midelt/Ziz+Valley/Merzouga/Todra+Gorge/Dades+Valley/Ouarzazate/Ait+Ben+Haddou/Tizi+n'Tichka/Marrakech",
      stops: [
        { name: place("Tánger"), url: "https://www.google.com/maps?q=Tanger" },
        { name: place("Chefchaouen"), url: "https://www.google.com/maps?q=Chefchaouen" },
        { name: place("Fez"), url: "https://www.google.com/maps?q=Fez" },
        { name: place("Merzouga"), url: "https://www.google.com/maps?q=Merzouga" },
        { name: place("Valle del Dades"), url: "https://www.google.com/maps?q=Dades+Valley" },
        { name: place("Marrakech"), url: "https://www.google.com/maps?q=Marrakech" },
      ],
      shortDescription:
        msg.shortDescription8,
      overview:
        msg.overview8,
      highlights: [
        msg.highlights33,
        msg.highlights34,
        msg.highlights35,
        msg.highlights22,
        msg.highlights5,
      ],
      itinerary: [
        {
          day: 1,
          title: msg.title44,
          description:
            msg.description41,
        },
        {
          day: 2,
          title: msg.title45,
          description:
            msg.description42,
        },
        {
          day: 3,
          title: msg.title46,
          description:
            msg.description43,
        },
        {
          day: 4,
          title: msg.title5,
          description:
            msg.description44,
        },
        {
          day: 5,
          title: msg.title6,
          description:
            msg.description45,
        },
      ],
      included: [
        msg.included13,
        msg.included3,
        msg.included8,
        msg.included18,
        msg.included19,
      ],
      notIncluded: [
        msg.notIncluded1,
        msg.notIncluded2,
        msg.notIncluded3,
        msg.notIncluded10,
      ],
      faq: [
        {
          question: msg.question14,
          answer:
            msg.answer15,
        },
        {
          question: msg.question15,
          answer:
            msg.answer16,
        },
      ],
    },
    {
      slug: "ouarzazate-merzouga-fez-chefchaouen-rabat-casablanca",
      title: msg.title47,
      departure: msg.departure5,
      duration: msg.duration6,
      type: msg.type1,
      price: 0,
      image: "/tourpic/ouarzazate.webp",
      mapUrl: "https://www.google.com/maps/dir/Ouarzazate/Merzouga/Fes/Chefchaouen/Rabat/Casablanca",
      shortDescription: msg.shortDescription9,
      overview: msg.overview9,
      highlights: [
        msg.highlights36,
        msg.highlights34,
        msg.highlights37,
        msg.highlights38
      ],
      itinerary: [
        { day: 1, title: msg.title48, description: msg.description46 },
        { day: 2, title: msg.title49, description: msg.description47 },
        { day: 3, title: msg.title10, description: msg.description48 },
        { day: 4, title: msg.title50, description: msg.description49 },
        { day: 5, title: msg.title51, description: msg.description50 },
        { day: 6, title: msg.title52, description: msg.description51 }
      ],
      included: [
        msg.included6,
        msg.included22,
        msg.included23
      ],
      notIncluded: [
        msg.notIncluded1,
        msg.notIncluded2,
        msg.notIncluded4,
        msg.notIncluded12
      ],
      faq: [
        { question: msg.question8, answer: msg.answer17 },
        { question: msg.question2, answer: msg.answer18 }
      ]
    },
      {
      slug: "fes-desierto-dades-marrakech-5-days",
      title: msg.title53,
      departure: msg.departure2,
      duration: msg.duration1,
      type: msg.type2,
      price: 599,
      image: "/tourpic/fes1.webp",
      mapUrl:
        "https://www.google.com/maps/dir/Fes/Merzouga/Dades+Valley/Marrakech",
      shortDescription:
        msg.shortDescription10,
      overview:
        msg.overview10,
      highlights: [
        msg.highlights39,
        msg.highlights40,
        msg.highlights41,
        msg.highlights42,
        msg.highlights43,
      ],
      itinerary: [
        {
          day: 1,
          title: msg.title54,
          description: msg.description52,
        },
        {
          day: 2,
          title: msg.title55,
          description: msg.description53,
        },
        {
          day: 3,
          title: msg.title5,
          description: msg.description54,
        },
        {
          day: 4,
          title: msg.title56,
          description: msg.description55,
        },
        {
          day: 5,
          title: msg.title57,
          description: msg.description56,
        },
      ],
      included: [
        msg.included6,
        msg.included22,
        msg.included24,
      ],
      notIncluded: [
        msg.notIncluded1,
        msg.notIncluded2,
        msg.notIncluded4,
      ],
      faq: [
        {
          question: msg.question14,
          answer: msg.answer9,
        },
        {
          question: msg.question2,
          answer: msg.answer19,
        },
      ],
    },
    {
    slug: "fes-merzouga-zagora-mhamid-agadir-5-days",
    title: msg.title58,
    departure: msg.departure2,
    duration: msg.duration1,
    type: msg.type2,
    price: 0, // Cambia este precio por el precio الحقيقي
    image: "/tourpic/agadir.webp",
    mapUrl:
      "https://www.google.com/maps/dir/Fez/Ifrane/Azrou/Midelt/Merzouga/Rissani/Alnif/Zagora/Tamegroute/M'Hamid+El+Ghizlane/Erg+Chigaga/Foum+Zguid/Tata/Taroudant/Agadir",
    stops: [
      { name: place("Fez"), url: "https://www.google.com/maps?q=Fez" },
      { name: place("Ifrane"), url: "https://www.google.com/maps?q=Ifrane" },
      { name: place("Azrou"), url: "https://www.google.com/maps?q=Azrou" },
      { name: place("Midelt"), url: "https://www.google.com/maps?q=Midelt" },
      { name: place("Merzouga"), url: "https://www.google.com/maps?q=Merzouga" },
      { name: place("Rissani"), url: "https://www.google.com/maps?q=Rissani" },
      { name: place("Alnif"), url: "https://www.google.com/maps?q=Alnif" },
      { name: place("Zagora"), url: "https://www.google.com/maps?q=Zagora" },
      { name: place("Tamegroute"), url: "https://www.google.com/maps?q=Tamegroute" },
      { name: place("M’Hamid El Ghizlane"), url: "https://www.google.com/maps?q=Mhamid+El+Ghizlane" },
      { name: place("Erg Chigaga"), url: "https://www.google.com/maps?q=Erg+Chigaga" },
      { name: place("Foum Zguid"), url: "https://www.google.com/maps?q=Foum+Zguid" },
      { name: place("Tata"), url: "https://www.google.com/maps?q=Tata+Morocco" },
      { name: place("Taroudant"), url: "https://www.google.com/maps?q=Taroudant" },
      { name: place("Agadir"), url: "https://www.google.com/maps?q=Agadir" },
    ],
    shortDescription:
      msg.shortDescription11,
    overview:
      msg.overview11,
    highlights: [
      msg.highlights44,
      msg.highlights45,
      msg.highlights46,
      msg.highlights47,
      msg.highlights48,
      msg.highlights49,
    ],
    itinerary: [
      {
        day: 1,
        title: msg.title59,
        description:
          msg.description57,
      },
      {
        day: 2,
        title: msg.title60,
        description:
          msg.description58,
      },
      {
        day: 3,
        title: msg.title61,
        description:
          msg.description59,
      },
      {
        day: 4,
        title: msg.title62,
        description:
          msg.description60,
      },
      {
        day: 5,
        title: msg.title63,
        description:
          msg.description61,
      },
    ],
    included: [
      msg.included6,
      msg.included25,
      msg.included3,
      msg.included8,
      msg.included26,
      msg.included27,
    ],
    notIncluded: [
      msg.notIncluded1,
      msg.notIncluded13,
      msg.notIncluded14,
      msg.notIncluded3,
      msg.notIncluded4,
      msg.notIncluded10,
    ],
    faq: [
      {
        question: msg.question16,
        answer:
          msg.answer20,
      },
      {
        question: msg.question17,
        answer:
          msg.answer21,
      },
      {
        question: msg.question18,
        answer:
          msg.answer22,
      },
      {
        question: msg.question19,
        answer:
          msg.answer23,
      },
    ],
  },
  
  
  
  ]
  
  
  const destinos = [
    {
      slug: "marrakech",
      name: place("Marrakech"),
      image: "/images/marrakech.webp",
      description:
        msg.description62,
    },
    {
      slug: "fez",
      name: place("Fez"),
      image: "/images/fes.webp",
      description:
        msg.description63,
    },
    {
      slug: "merzouga",
      name: place("Merzouga (Erg Chebbi)"),
      image: "/images/merzouga.webp",
      description:
        msg.description64,
    },
    {
      slug: "zagora",
      name: place("Zagora"),
      image: "/images/zagora.webp",
      description:
        msg.description65,
    },
    {
      slug: "ait-ben-haddou",
      name: place("Ait Ben Haddou"),
      image: "/images/ait-benhaddou.webp",
      description:
        msg.description66,
    },
    {
      slug: "dades-valle",
      name: place("Valle del Dades"),
      image: "/images/dades-valley.webp",
      description:
        msg.description67,
    },
    {
      slug: "todra-gorges",
      name: place("Gargantas del Todra"),
      image: "/images/todra-gorges.webp",
      description:
        msg.description68,
    },
    {
      slug: "tangier",
      name: place("Tánger"),
      image: "/tourpic/tangier.webp",
      description:
        msg.description69,
    },
    {
      slug: "essaouira",
      name: place("Essaouira"),
      image: "/excursion/essaouira/essaouira.webp",
      description:
        msg.description70,
    },
    {
      slug: "taghazout",
      name: place("Taghazout"),
      image: "/images/taghazout.webp",
      description:
        msg.description71,
    },
    {
      slug: "rabat",
      name: place("Rabat"),
      image: "/images/rabatt.webp",
      description:
        msg.description72,
    },
    {
      slug: "casablanca",
      name: place("Casablanca"),
      image: "/images/casablanca2.webp",
      description:
        msg.description73,
    },
    {
      slug: "ifrane",
      name: place("Ifrane"),
      image: "/images/ifrane.webp",
      description:
        msg.description74,
    },
    {
      slug: "meknes",
      name: place("Meknes"),
      image: "/excursion/meknes/meknes.webp",
      description:
        msg.description75,
    },
    {
      slug: "ouarzazate",
      name: place("Ouarzazate"),
      image: "/images/ouarzazate.webp",
      description:
        msg.description76,
    },
    {
      slug: "chefchaouen",
      name: place("Chefchaouen"),
      image: "/excursion/chefchaouen/chefchaouen.webp",
      description:
        msg.description77,
    },
    {
      slug: "dakhla",
      name: place("Dakhla"),
      image: "/images/dakhla.webp",
      description:
        msg.description78,
    },
    {
      slug: "agadir",
      name: place("Agadir"),
      image: "/images/agadir.webp",
      description:
        msg.description79,
    },
    
    
    
  ]

  return { tours, destinos }
}
type Content = ReturnType<typeof buildContent>
const CONTENT: Record<Locale, Content> = { es: buildContent(MESSAGES.es, "es"), en: buildContent(MESSAGES.en, "en") }

/** Datos traducidos para un idioma concreto. */
export function getLocalizedContent(locale: Locale): Content {
  return CONTENT[locale]
}


/** Tours y destinos en español, para generar rutas estáticas. */
export const TOURS_ES = CONTENT.es.tours
