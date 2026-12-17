import type { MetadataRoute } from "next"
import { SUPPORTED_LOCALES } from "@/lib/i18n/config"
import { alternateUrls, pageUrl } from "@/lib/seo/metadata"
import { allSeoPages } from "@/lib/seo/pages"

export const dynamic = "force-static"

/**
 * Sitemap XML: una entrada por página e idioma (español y /en/), cada una con
 * sus alternativas hreflang. Las páginas marcadas noindex no aparecen.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return allSeoPages()
    .filter((page) => !page.noindex)
    .flatMap((page) => {
      const alternates = alternateUrls(page)
      return SUPPORTED_LOCALES.map((locale) => ({
        url: pageUrl(page, locale),
        changeFrequency: page.kind === "home" ? ("weekly" as const) : ("monthly" as const),
        priority: page.kind === "home" ? 1 : page.kind === "tour" || page.kind === "excursion" ? 0.8 : 0.6,
        alternates: { languages: { es: alternates.es, en: alternates.en, "x-default": alternates["x-default"] } },
      }))
    })
}
