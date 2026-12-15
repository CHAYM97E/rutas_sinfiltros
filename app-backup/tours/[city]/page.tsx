import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { tours } from "@/lib/tours-data"
import { MapPin, Clock, ArrowRight, Shield, Star, Users } from "lucide-react"

export async function generateStaticParams() {
  const cities = ["marrakech", "fez", "casablanca", "tanger", "errachidia", "ouarzazate"]
  return cities.map((city) => ({
    city: city,
  }))
}

export default async function CityToursPage({ params }: { params: Promise<{ city: string }> }) {
  const { city: rawCity } = await params
  const city = rawCity.toLowerCase()
  
  // Filter tours by departure city
  // We normalize strings to handle potential accents or case differences
  const filteredTours = tours.filter(
    (tour) => tour.departure.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "") === city
  )

  if (filteredTours.length === 0 && !["marrakech", "fez", "casablanca", "tanger", "errachidia", "ouarzazate"].includes(city)) {
    notFound()
  }

  const cityName = city.charAt(0).toUpperCase() + city.slice(1)

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden bg-gray-900">
        <Image
          src={`/images/destinos-banner.webp`} // Generic banner or specific if available
          alt={`Tours desde ${cityName}`}
          fill
          className="object-cover opacity-60"
          priority
        />
        <div className="relative z-10 text-center px-6">
          <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight uppercase">
            Tours desde <span className="text-orange-500">{cityName}</span>
          </h1>
          <p className="mt-4 text-lg text-gray-200 max-w-2xl mx-auto">
            Explora las mejores rutas y experiencias privadas con salida desde {cityName}.
          </p>
        </div>
      </section>

      {/* Tours Grid */}
      <section className="py-24 px-6">
        <div className="mx-auto max-w-7xl">
          {filteredTours.length > 0 ? (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredTours.map((tour) => (
                <Link
                  key={tour.slug}
                  href={`/tours/${tour.slug}`}
                  className="group flex flex-col overflow-hidden rounded-[28px] bg-white shadow-sm ring-1 ring-gray-100 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
                >
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <Image
                      src={tour.image}
                      alt={tour.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    
                    <div className="absolute top-4 left-4 flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-gray-900 backdrop-blur-md">
                      <Clock className="h-3 w-3" />
                      {tour.duration}
                    </div>

                    <div className="absolute bottom-0 p-6 w-full">
                      <h3 className="mb-2 text-xl font-bold text-white leading-tight">
                        {tour.title}
                      </h3>
                      <p className="mb-4 text-sm text-white/85 line-clamp-2">
                        {tour.shortDescription}
                      </p>
                      <div className="flex items-end justify-between border-t border-white/20 pt-4">
                        <div>
                          <p className="text-[10px] uppercase tracking-wider text-white/70">Desde</p>
                          <p className="text-2xl font-bold text-white">
                            {tour.price}€
                          </p>
                        </div>
                        <span className="rounded-full bg-orange-500 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                          {tour.type}
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-gray-50 rounded-[32px]">
              <p className="text-xl text-gray-500">No hay tours disponibles desde {cityName} en este momento.</p>
              <Link href="/tours" className="mt-6 inline-flex items-center gap-2 text-orange-500 font-semibold">
                Ver todos los tours <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Trust Bar */}
      <section className="bg-gray-50 py-16 border-y border-gray-100">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="flex flex-col items-center text-center gap-3">
              <div className="h-12 w-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-600">
                <Star className="h-6 w-6" />
              </div>
              <p className="font-bold text-gray-900">Guías Locales</p>
              <p className="text-sm text-gray-500">Expertos que aman su tierra</p>
            </div>
            <div className="flex flex-col items-center text-center gap-3">
              <div className="h-12 w-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-600">
                <Shield className="h-6 w-6" />
              </div>
              <p className="font-bold text-gray-900">Pago Seguro</p>
              <p className="text-sm text-gray-500">Reserva con total confianza</p>
            </div>
            <div className="flex flex-col items-center text-center gap-3">
              <div className="h-12 w-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-600">
                <Users className="h-6 w-6" />
              </div>
              <p className="font-bold text-gray-900">Tours Privados</p>
              <p className="text-sm text-gray-500">Experiencias a tu medida</p>
            </div>
            <div className="flex flex-col items-center text-center gap-3">
              <div className="h-12 w-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-600">
                <MapPin className="h-6 w-6" />
              </div>
              <p className="font-bold text-gray-900">Salidas Diarias</p>
              <p className="text-sm text-gray-500">Flexibilidad total de fechas</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
