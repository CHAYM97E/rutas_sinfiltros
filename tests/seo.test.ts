/**
 * SEO: registro de páginas, metadatos por idioma, hreflang y datos estructurados.
 * Las pruebas sobre el HTML generado (out/) se ejecutan solo si existe el build.
 */
import { test } from "node:test"
import assert from "node:assert/strict"
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs"
import { join } from "node:path"
import { localeFromPath, localizePath, toSpanishPath } from "../lib/i18n/routes.ts"
import { allSeoPages, CITY_PAGES, EXCURSION_PAGES, TOUR_PAGES } from "../lib/seo/pages.ts"
import { alternateUrls, fullTitle, pageMetadata, pageUrl } from "../lib/seo/metadata.ts"
import { pageJsonLd, serializeJsonLd, siteJsonLd, tourJsonLd } from "../lib/seo/schema.ts"
import { TOUR_ROUTES } from "../lib/tour-routes.ts"
import { SITE_URL } from "../lib/seo/site.ts"

const LOCALES = ["es", "en"] as const

test("localizePath traduce las secciones y vuelve al español sin perder nada", () => {
  const cases: [string, string][] = [
    ["/", "/en/"],
    ["/destinos", "/en/destinations/"],
    ["/actividades/", "/en/activities/"],
    ["/sobre/", "/en/about/"],
    ["/contacto/#form", "/en/contact/#form"],
    ["/tours/fez/?a=1", "/en/tours/fez/?a=1"],
    ["/excursions/agafay/", "/en/excursions/agafay/"],
  ]
  for (const [es, en] of cases) {
    assert.equal(localizePath(es, "en"), en, es)
    assert.equal(localeFromPath(en), "en")
    assert.equal(localizePath(en, "es"), localizePath(es, "es"), en)
    assert.equal(toSpanishPath(new URL(en, "https://x.test").pathname), localizePath(es, "es").split(/[?#]/)[0])
  }
  // Enlaces externos, anclas y API no se tocan
  for (const href of ["https://wa.me/1", "#faq", "mailto:a@b.c", "/api/contact", "/images/logo.webp", "//cdn.test/x"]) {
    assert.equal(localizePath(href, "en"), href)
  }
})

test("cada ruta de app/ tiene su entrada SEO y viceversa", () => {
  const pages = allSeoPages()
  const paths = new Set(pages.map((p) => p.path))
  for (const dir of readdirSync("app/(es)/tours")) {
    if (dir.startsWith("[") || !statSync(join("app/(es)/tours", dir)).isDirectory()) continue
    assert.ok(paths.has(`/tours/${dir}/`), `falta /tours/${dir}/`)
    assert.ok(existsSync(join("app/(en)/en/tours", dir, "page.tsx")), `falta versión inglesa de ${dir}`)
  }
  for (const dir of readdirSync("app/(es)/excursions")) {
    if (!statSync(join("app/(es)/excursions", dir)).isDirectory()) continue
    assert.ok(paths.has(`/excursions/${dir}/`), `falta /excursions/${dir}/`)
    assert.ok(existsSync(join("app/(en)/en/excursions", dir, "page.tsx")), `falta versión inglesa de ${dir}`)
  }
  assert.equal(TOUR_PAGES.length, 11)
  assert.equal(EXCURSION_PAGES.length, 12)
  assert.ok(Object.keys(CITY_PAGES).length >= 6)
  assert.equal(new Set(pages.map((p) => p.id)).size, pages.length, "ids duplicados")
})

test("títulos y descripciones únicos, en su idioma y de longitud razonable", () => {
  for (const locale of LOCALES) {
    const titles = new Map<string, string>()
    const descriptions = new Map<string, string>()
    for (const page of allSeoPages()) {
      const title = fullTitle(page, locale)
      const description = page.description[locale]
      assert.ok(!titles.has(title), `título repetido (${locale}): ${title} — ${page.id} y ${titles.get(title)}`)
      assert.ok(!descriptions.has(description), `descripción repetida (${locale}): ${page.id}`)
      titles.set(title, page.id)
      descriptions.set(description, page.id)
      assert.ok(title.length >= 15 && title.length <= 70, `título (${locale}, ${title.length}): ${title}`)
      assert.ok(description.length >= 70 && description.length <= 170, `descripción (${locale}, ${description.length}): ${page.id}`)
    }
  }
  for (const page of allSeoPages()) {
    assert.notEqual(page.title.es, page.title.en, `título sin traducir: ${page.id}`)
    assert.notEqual(page.description.es, page.description.en, `descripción sin traducir: ${page.id}`)
  }
})

test("metadatos: canonical propio, hreflang es/en/x-default y robots coherente", () => {
  for (const page of allSeoPages()) {
    const alternates = alternateUrls(page)
    for (const locale of LOCALES) {
      const meta = pageMetadata(page.id, locale)
      const url = pageUrl(page, locale)
      assert.equal(meta.alternates?.canonical, url)
      assert.deepEqual(meta.alternates?.languages, alternates)
      assert.ok(url.startsWith(SITE_URL) && url.endsWith("/"), url)
      assert.equal(locale === "en", new URL(url).pathname.startsWith("/en/") || new URL(url).pathname === "/en/")
      const robots = meta.robots as { index?: boolean }
      assert.equal(robots.index, !page.noindex, page.id)
    }
  }
})

test("datos estructurados: sin valoraciones inventadas y precios solo donde se muestran", () => {
  for (const page of allSeoPages()) {
    for (const locale of LOCALES) {
      const json = serializeJsonLd(pageJsonLd(page.id, locale))
      assert.ok(!/aggregateRating|"Review"/i.test(json), page.id)
      if (page.kind !== "excursion") assert.ok(!json.includes('"Offer"'), `oferta sin precio visible: ${page.id}`)
    }
  }
  for (const exc of EXCURSION_PAGES) {
    assert.ok(exc.offers && exc.offers.length > 0, `excursión sin precios: ${exc.slug}`)
    const source = readFileSync(join("app/(es)/excursions", exc.slug, "content.tsx"), "utf8")
    for (const offer of exc.offers) {
      assert.ok(source.includes(String(offer.price)), `el precio ${offer.price} € no aparece en ${exc.slug}`)
    }
  }
  const site = serializeJsonLd(siteJsonLd("es"))
  assert.ok(site.includes('"TravelAgency"') && site.includes('"WebSite"'))
  assert.ok(!site.includes("</"), "JSON-LD debe escapar </")
})

test("JSON-LD de tour: itinerario, paradas con coordenadas y FAQ", () => {
  const slug = "marrakech-to-fes-via-merzouga-3-days"
  const tour = {
    title: "Tour",
    shortDescription: "Desc",
    heroImage: "/x.webp",
    duration: "3 días",
    regions: [{ content: [{ day: 1, title: "A" }, { day: 2, title: "B" }] }],
    included: ["Transporte"],
    notIncluded: ["Vuelos"],
    faq: [{ question: "¿Q?", answer: "R" }],
  }
  const data = tourJsonLd(slug, "en", tour, TOUR_ROUTES[slug]) as { "@graph": Record<string, unknown>[] }
  const [trip, faq] = data["@graph"]
  assert.equal(trip["@type"], "TouristTrip")
  assert.equal(trip.url, `${SITE_URL}/en/tours/${slug}/`)
  assert.equal((trip.itinerary as { numberOfItems: number }).numberOfItems, 2)
  const places = trip.contentLocation as { geo: { latitude: number } }[]
  assert.equal(places.length, TOUR_ROUTES[slug].length)
  assert.ok(places.every((p) => typeof p.geo.latitude === "number"))
  assert.equal(faq["@type"], "FAQPage")
  assert.ok(!JSON.stringify(data).includes("aggregateRating"))
})

const OUT = "out"
const built = existsSync(join(OUT, "index.html")) && existsSync(join(OUT, "en", "index.html"))

test("HTML generado: lang, canonical, hreflang y JSON-LD válido en cada página", { skip: !built && "sin build (npm run build)" }, () => {
  const files: string[] = []
  const walk = (dir: string) => {
    for (const name of readdirSync(dir)) {
      const full = join(dir, name)
      if (statSync(full).isDirectory()) {
        if (!name.startsWith("_") && name !== "404") walk(full)
      } else if (name === "index.html") files.push(full)
    }
  }
  walk(OUT)
  assert.ok(files.length >= 70, `solo ${files.length} páginas`)
  for (const file of files) {
    const html = readFileSync(file, "utf8")
    const path = "/" + file.slice(OUT.length + 1).replace(/index\.html$/, "")
    const locale = path.startsWith("/en/") ? "en" : "es"
    assert.match(html, new RegExp(`<html lang="${locale}"`), file)
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1]
    assert.equal(canonical, `${SITE_URL}${path}`, file)
    for (const lang of ["es", "en", "x-default"]) {
      assert.match(html, new RegExp(`<link rel="alternate" hrefLang="${lang}" href="https://`), `${file} sin hreflang ${lang}`)
    }
    assert.equal((html.match(/<h1[\s>]/g) ?? []).length, 1, `${file}: número de H1`)
    const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1])
    assert.ok(blocks.length >= 2, `${file}: JSON-LD`)
    for (const block of blocks) JSON.parse(block)
  }
  const sitemap = readFileSync(join(OUT, "sitemap.xml"), "utf8")
  assert.equal((sitemap.match(/<url>/g) ?? []).length, allSeoPages().filter((p) => !p.noindex).length * 2)
  assert.match(sitemap, /hreflang="en" href="[^"]+\/en\/"/)
  const robots = readFileSync(join(OUT, "robots.txt"), "utf8")
  assert.match(robots, /User-Agent: \*\nAllow: \//)
  assert.match(robots, /OAI-SearchBot/)
  assert.match(robots, /Sitemap: https:\/\/.+\/sitemap\.xml/)
  assert.ok(!/Disallow: \/\n/.test(robots), "robots.txt no debe bloquear el sitio")
  assert.ok(existsSync(join(OUT, "404.html")))
  assert.match(readFileSync(join(OUT, "404.html"), "utf8"), /noindex/)
})
