
import Link from "next/link"
import Image from "next/image"
import {
  ArrowRight,
  Shield,
  Star,
  Users,
  CheckCircle2,
  MapPin,
  Clock,
} from "lucide-react"

import { tours, destinos } from "@/lib/tours-data"
import Testimonials from "@/components/testimonials-carousel"
import { StatsCounter } from "@/components/stats-counter"
import { HeroSection } from "@/components/hero-section"

export default function HomePage() {
  // Mostrar solo 4 tours y 6 destinos destacados
  const popularTours = tours.slice(0, 4)
  const featuredDestinos = destinos.slice(0, 6)

  return (
    <>
      {/* 1. HERO SECTION */}
      <HeroSection />

      {/* 2. TRUST BAR */}
      <section className="border-y bg-white">
        <div className="mx-auto max-w-7xl px-6 py-5">
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-muted-foreground md:gap-8">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#FF7A00]" />
              <span>Tours Privados</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-[#FF7A00]" />
              <span>Reserva Segura</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="h-4 w-4 text-[#FF7A00]" />
              <span>5 Estrellas</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-[#FF7A00]" />
              <span>Guías Locales</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ABOUT SECTION */}
      <section className="bg-[#faf7f2] py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#FF7A00]">
              BIENVENIDO A RUTA SIN FILTROS
            </p>
            <h2 className="mb-6 text-4xl font-bold leading-tight text-foreground lg:text-5xl">
              Descubre el alma auténtica de Marruecos
            </h2>
            <p className="mb-6 text-lg leading-relaxed text-muted-foreground">
              Somos un equipo local amazigh nacido en el corazón del Sahara,
              apasionado por compartir la verdadera esencia de nuestro país.
              Creamos experiencias privadas y personalizadas para que vivas
              Marruecos de una forma única, cómoda y auténtica.
            </p>
            <p className="mb-8 text-muted-foreground">
              Desde las dunas doradas de Merzouga hasta las ciudades imperiales,
              los pueblos de montaña y la costa atlántica, cada viaje está
              diseñado para acercarte a la cultura, las tradiciones y los
              paisajes que hacen de Marruecos un destino inolvidable.
            </p>
            <Link
              href="/sobre"
              className="inline-flex items-center gap-2 rounded-full bg-[#FF7A00] px-7 py-3 text-sm font-semibold text-white transition-all duration-300 hover:scale-105 hover:bg-[#E66A00]"
            >
              Conoce más
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] border border-gray-100 shadow-2xl">
              <Image
                src="/images/baner-img.webp"
                alt="Equipo local en Marruecos"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 rounded-3xl border border-gray-100 bg-white p-6 shadow-xl">
              <p className="text-4xl font-bold text-[#FF7A00]">10+</p>
              <p className="text-sm font-medium text-muted-foreground">
                Años de experiencia
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. TOURS SECTION */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-14 text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#FF7A00]">
              EXPERIENCIAS
            </p>
            <h2 className="text-4xl font-bold text-foreground lg:text-5xl">
              Tours Populares
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {popularTours.map((tour) => (
              <Link
                key={tour.slug}
                href={`/tours/${tour.slug}`}
                className="group flex flex-col overflow-hidden rounded-[28px] bg-white shadow-sm ring-1 ring-gray-100 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={tour.image}
                    alt={`Tour: ${tour.title}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  {/* Tour duration */}
                  <div className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-gray-900 backdrop-blur-md">
                    <Clock className="h-3 w-3" />
                    {tour.duration}
                  </div>

                  <div className="absolute bottom-0 w-full p-6">
                    <h3 className="mb-2 text-xl font-bold leading-tight text-white">
                      {tour.title}
                    </h3>
                    <p className="mb-4 line-clamp-2 text-sm text-white/85">
                      {tour.shortDescription}
                    </p>
                    <div className="flex items-end justify-between border-t border-white/20 pt-4">
                      <div>
                       
                        
                      </div>
                      <span className="rounded-full bg-[#FF7A00] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                        {tour.type}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Link
              href="/tours"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#FF7A00] px-8 py-3.5 text-sm font-semibold text-[#FF7A00] transition-all duration-300 hover:bg-[#FF7A00] hover:text-white"
            >
              Ver todos los tours
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. WHY US SECTION */}
      <section className="bg-[#faf7f2] py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
          <div className="relative order-2 lg:order-1">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[36px] shadow-2xl">
              <Image
                src="/images/why-us.webp"
                alt="Experiencia de lujo en el Sahara"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8 rounded-3xl bg-white/95 p-6 shadow-xl backdrop-blur-md">
                <p className="text-4xl font-bold text-[#FF7A00]">10+</p>
                <p className="mt-1 text-sm font-medium text-muted-foreground">
                  Años creando experiencias
                </p>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#FF7A00]">
              POR QUÉ ELEGIRNOS
            </p>
            <h2 className="mb-6 text-4xl font-bold leading-tight text-foreground lg:text-5xl">
              Descubre Marruecos con quienes realmente lo conocen
            </h2>
            <p className="mb-8 text-lg leading-8 text-muted-foreground">
              Somos un equipo local nacido en el desierto de Merzouga.
              Diseñamos experiencias auténticas para que descubras Marruecos
              de una forma diferente, segura y totalmente personalizada.
            </p>

            <div className="grid gap-5 sm:grid-cols-2">
              {[
                {
                  title: "Expertos Locales",
                  desc: "Conocemos cada rincón del país.",
                },
                {
                  title: "Tours Privados",
                  desc: "Viajes hechos completamente a medida.",
                },
                {
                  title: "Hoteles Premium",
                  desc: "Riads y campamentos seleccionados.",
                },
                {
                  title: "Soporte 24/7",
                  desc: "Te acompañamos antes y durante el viaje.",
                },
                {
                  title: "Sin Costes Ocultos",
                  desc: "Precios claros y totalmente transparentes.",
                },
                {
                  title: "Experiencias Únicas",
                  desc: "Mucho más que un simple tour turístico.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100 transition-shadow hover:shadow-md"
                >
                  <div className="mt-1 flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-[#FF7A00]/10">
                    <CheckCircle2 className="h-5 w-5 text-[#FF7A00]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-muted-foreground">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <Link
              href="/sobre"
              className="mt-10 inline-flex items-center gap-2 rounded-full bg-[#FF7A00] px-8 py-4 font-semibold text-white shadow-lg shadow-orange-500/20 transition-all duration-300 hover:bg-[#E66A00] hover:shadow-orange-500/40"
            >
              Planifica tu viaje
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. DESTINATIONS SECTION */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-14 text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#FF7A00]">
              DESTINOS
            </p>
            <h2 className="text-4xl font-bold text-foreground lg:text-5xl">
              Explora Marruecos
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredDestinos.map((dest) => (
              <Link
                key={dest.slug}
                href="/destinos"
                className="group relative aspect-[4/5] overflow-hidden rounded-[32px] shadow-md transition-all duration-500 hover:shadow-2xl"
              >
                <Image
                  src={dest.image}
                  alt={`Destino: ${dest.name}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-80 transition-opacity group-hover:opacity-90" />

                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <div className="mb-2 flex items-center gap-2 text-white/80">
                    <MapPin className="h-4 w-4" />
                    <span className="text-sm font-medium uppercase tracking-wider">
                      Marruecos
                    </span>
                  </div>
                  <h3 className="mb-3 text-3xl font-bold text-white">
                    {dest.name}
                  </h3>
                  <p className="line-clamp-2 text-sm text-white/80 transition-all duration-300 group-hover:line-clamp-none">
                    {dest.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIALS */}
      <section className="bg-[#faf7f2] py-24">
        <div className="mx-auto max-w-7xl px-6">
          <Testimonials />
        </div>
      </section>

      {/* 8. STATS */}
      <section className="relative overflow-hidden py-28">
        <Image
         src="/images/hero-desert.webp"
          alt="Estadísticas de Ruta sin filtros"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/70" />
        <div className="relative mx-auto max-w-7xl px-6">
          <StatsCounter />
        </div>
      </section>

      {/* 9. FINAL CTA */}
      <section className="relative overflow-hidden py-32">
        <Image
          src="/images/sahara-sunset.webp"
          alt="Atardecer en el Sahara"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/70" />

        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-[#FF7A00]">
            Tu aventura empieza aquí
          </p>
          <h2 className="mb-6 text-4xl font-bold text-white lg:text-6xl">
            Descubre Marruecos sin filtros
          </h2>
          <p className="mb-10 text-lg text-white/80">
            Creamos experiencias privadas e inolvidables para viajeros que
            buscan algo auténtico.
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/contacto"
              className="inline-flex items-center gap-2 rounded-full bg-[#FF7A00] px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-orange-500/30 transition-all duration-300 hover:scale-105 hover:bg-[#E66A00]"
            >
              Planifica Tu Viaje
              <ArrowRight className="h-4 w-4" />
            </Link>

            <a
              href="https://wa.me/212682986510"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border-2 border-white/30 bg-white/10 px-8 py-4 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:bg-white hover:text-black"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
