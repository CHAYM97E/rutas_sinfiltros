import { notFound } from "next/navigation"
import { TOURS_ES } from "@/lib/tours-data"
import CityToursContent from "./content"

const CITIES = ["marrakech", "fez", "casablanca", "tanger", "errachidia", "ouarzazate"]

export async function generateStaticParams() {
  return CITIES.map((city) => ({
    city: city,
  }))
}

export default async function CityToursPage({ params }: { params: Promise<{ city: string }> }) {
  const { city: rawCity } = await params
  const city = rawCity.toLowerCase()

  // Tours que salen de la ciudad (se normalizan acentos y mayúsculas).
  const slugs = TOURS_ES.filter(
    (tour) => tour.departure.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "") === city
  ).map((tour) => tour.slug)

  if (slugs.length === 0 && !CITIES.includes(city)) {
    notFound()
  }

  return <CityToursContent city={city} slugs={slugs} />
}
