import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { JsonLd } from "@/components/json-ld"
import { pageMetadata } from "@/lib/seo/metadata"
import { CITY_PAGES, toursFromCity } from "@/lib/seo/pages"
import { pageJsonLd } from "@/lib/seo/schema"
import CityToursContent from "./content"

type Params = { params: Promise<{ city: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return Object.keys(CITY_PAGES).map((city) => ({ city }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { city } = await params
  return pageMetadata(`city:${city.toLowerCase()}`, "es")
}

/** Tours que salen de una ciudad (se normalizan acentos y mayúsculas). */
export default async function CityToursPage({ params }: Params) {
  const city = (await params).city.toLowerCase()
  if (!(city in CITY_PAGES)) notFound()
  return (
    <>
      <JsonLd data={pageJsonLd(`city:${city}`, "es")} />
      <CityToursContent city={city} slugs={toursFromCity(city)} />
    </>
  )
}
