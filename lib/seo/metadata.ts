/**
 * Metadatos de cada página (título, descripción, canonical, hreflang,
 * Open Graph y Twitter) a partir del registro de `lib/seo/pages.ts`.
 */
import type { Metadata } from "next"
import { OPEN_GRAPH_LOCALE, type Locale } from "../i18n/config.ts"
import { localizePath } from "../i18n/routes.ts"
import { getSeoPage, type SeoPage } from "./pages.ts"
import { absoluteUrl, BING_SITE_VERIFICATION, GOOGLE_SITE_VERIFICATION, SITE_NAME, SITE_URL } from "./site.ts"

/** Direcciones de las dos versiones de una página, para hreflang. */
export function alternateUrls(page: SeoPage): { es: string; en: string; "x-default": string } {
  const es = absoluteUrl(localizePath(page.path, "es"))
  const en = absoluteUrl(localizePath(page.path, "en"))
  return { es, en, "x-default": es }
}

export function pageUrl(page: SeoPage, locale: Locale): string {
  return absoluteUrl(localizePath(page.path, locale))
}

export function fullTitle(page: SeoPage, locale: Locale): string {
  return page.absoluteTitle ? page.title[locale] : `${page.title[locale]} | ${SITE_NAME}`
}

export function pageMetadata(id: string, locale: Locale): Metadata {
  const page = getSeoPage(id)
  const url = pageUrl(page, locale)
  const title = fullTitle(page, locale)
  const description = page.description[locale]
  const image = absoluteUrl(page.image)
  const other: Locale = locale === "es" ? "en" : "es"
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: url,
      languages: alternateUrls(page),
    },
    openGraph: {
      type: "website",
      url,
      siteName: SITE_NAME,
      title,
      description,
      locale: OPEN_GRAPH_LOCALE[locale],
      alternateLocale: [OPEN_GRAPH_LOCALE[other]],
      images: [{ url: image, alt: page.title[locale] }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    robots: page.noindex ? { index: false, follow: true } : { index: true, follow: true },
  }
}

/** Metadatos comunes a todas las páginas de un idioma (layout raíz). */
export function siteMetadata(locale: Locale): Metadata {
  return {
    metadataBase: new URL(SITE_URL),
    applicationName: SITE_NAME,
    title: {
      default: getSeoPage("home").title[locale],
      template: `%s | ${SITE_NAME}`,
    },
    description: getSeoPage("home").description[locale],
    authors: [{ name: SITE_NAME, url: SITE_URL }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    formatDetection: { telephone: false, email: false, address: false },
    icons: {
      icon: [
        { url: "/icon-light-32x32.webp", media: "(prefers-color-scheme: light)" },
        { url: "/icon-dark-32x32.webp", media: "(prefers-color-scheme: dark)" },
        { url: "/icon.svg", type: "image/svg+xml" },
      ],
      apple: "/apple-icon.webp",
    },
    verification: {
      google: GOOGLE_SITE_VERIFICATION,
      other: BING_SITE_VERIFICATION ? { "msvalidate.01": BING_SITE_VERIFICATION } : undefined,
    },
  }
}
