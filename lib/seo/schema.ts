/**
 * Datos estructurados (JSON-LD, Schema.org). Solo describen lo que la página
 * muestra: sin valoraciones, reseñas ni precios que no aparezcan en ella.
 */
import type { Locale } from "../i18n/config.ts"
import { localizePath } from "../i18n/routes.ts"
import { getSeoPage, type SeoPage } from "./pages.ts"
import { fullTitle, pageUrl } from "./metadata.ts"
import { absoluteUrl, CONTACT, LOGO_PATH, SAME_AS, SITE_NAME, SITE_URL } from "./site.ts"

import { IN_LANGUAGE, ORGANIZATION_ID, WEBSITE_ID, type Json } from "./schema-ids.ts"

export { ORGANIZATION_ID, WEBSITE_ID, serializeJsonLd } from "./schema-ids.ts"
export { tourJsonLd, type TourPageData } from "./tour-schema.ts"

/** Empresa: datos de contacto que aparecen en el pie de página y en Contacto. */
export function organizationJsonLd(locale: Locale): Json {
  return {
    "@type": "TravelAgency",
    "@id": ORGANIZATION_ID,
    name: SITE_NAME,
    url: absoluteUrl(localizePath("/", locale)),
    logo: absoluteUrl(LOGO_PATH),
    image: absoluteUrl(LOGO_PATH),
    email: CONTACT.email,
    telephone: CONTACT.telephone,
    address: {
      "@type": "PostalAddress",
      addressLocality: CONTACT.addressLocality,
      addressRegion: CONTACT.addressRegion,
      addressCountry: CONTACT.addressCountry,
    },
    areaServed: { "@type": "Country", name: locale === "es" ? "Marruecos" : "Morocco" },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: CONTACT.telephone,
      email: CONTACT.email,
      availableLanguage: ["es", "en"],
    },
    sameAs: [...SAME_AS],
  }
}

export function websiteJsonLd(locale: Locale): Json {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE_NAME,
    url: SITE_URL + "/",
    inLanguage: ["es", "en"],
    publisher: { "@id": ORGANIZATION_ID },
    description:
      locale === "es"
        ? "Tours privados por Marruecos y el desierto del Sahara con un equipo local de Merzouga."
        : "Private tours around Morocco and the Sahara desert with a local team from Merzouga.",
  }
}

/** Datos del sitio que van en todas las páginas. */
export function siteJsonLd(locale: Locale): Json {
  return { "@context": "https://schema.org", "@graph": [organizationJsonLd(locale), websiteJsonLd(locale)] }
}

function breadcrumbs(page: SeoPage, locale: Locale): Json {
  const chain: SeoPage[] = []
  for (let current: SeoPage | undefined = page; current; current = current.parent ? getSeoPage(current.parent) : undefined) {
    chain.unshift(current)
  }
  return {
    "@type": "BreadcrumbList",
    "@id": `${pageUrl(page, locale)}#breadcrumb`,
    itemListElement: chain.map((p, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: (p.crumb ?? p.title)[locale],
      item: pageUrl(p, locale),
    })),
  }
}

const WEB_PAGE_TYPE: Record<SeoPage["kind"], string> = {
  home: "WebPage",
  listing: "CollectionPage",
  city: "CollectionPage",
  tour: "WebPage",
  excursion: "WebPage",
  about: "AboutPage",
  contact: "ContactPage",
  page: "WebPage",
}

/** WebPage + migas de pan (y la excursión con sus precios, si los muestra). */
export function pageJsonLd(id: string, locale: Locale): Json {
  const page = getSeoPage(id)
  const url = pageUrl(page, locale)
  const graph: Json[] = [
    {
      "@type": WEB_PAGE_TYPE[page.kind],
      "@id": `${url}#webpage`,
      url,
      name: fullTitle(page, locale),
      description: page.description[locale],
      inLanguage: IN_LANGUAGE[locale],
      isPartOf: { "@id": WEBSITE_ID },
      about: page.kind === "home" || page.kind === "about" ? { "@id": ORGANIZATION_ID } : undefined,
      primaryImageOfPage: { "@type": "ImageObject", url: absoluteUrl(page.image) },
      breadcrumb: page.kind === "home" ? undefined : { "@id": `${url}#breadcrumb` },
    },
  ]
  if (page.kind !== "home") graph.push(breadcrumbs(page, locale))
  if (page.kind === "excursion") {
    graph.push({
      "@type": "TouristTrip",
      "@id": `${url}#trip`,
      name: page.title[locale],
      description: page.description[locale],
      url,
      image: absoluteUrl(page.image),
      inLanguage: IN_LANGUAGE[locale],
      provider: { "@id": ORGANIZATION_ID },
      offers: page.offers?.map((offer) => ({
        "@type": "Offer",
        name: `${offer.name[locale]} (${offer.unit[locale]})`,
        price: offer.price,
        priceCurrency: "EUR",
        url,
        seller: { "@id": ORGANIZATION_ID },
      })),
    })
  }
  return { "@context": "https://schema.org", "@graph": graph.map(dropUndefined) }
}

/** Lo que una página de tour muestra y se usa en sus datos estructurados. */
function dropUndefined(value: Json): Json {
  return Object.fromEntries(Object.entries(value).filter(([, v]) => v !== undefined))
}
