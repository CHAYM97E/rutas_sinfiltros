import type { Metadata } from "next"
import { ToursGrid } from "@/components/tours-grid"
import Image from "next/image"
import Link from "next/link"
import { Shield, Heart, Star, Compass, Users, Award, ArrowRight } from "lucide-react"

export const metadata: Metadata = {
  title: "Sobre nosotros",
  description:
    "Conoce a Sueños en Marruecos: un equipo local amazigh de Merzouga dedicado a compartir experiencias auténticas de Marruecos con viajeros de todo el mundo.",
}


const services = [
  "Tours privados de varios días por el desierto",
  "Tours guiados por las ciudades imperiales",
  "Excursiones y viajes de un día",
  "Traslados desde y hacia el aeropuerto",
  "Itinerarios personalizados",
  "Tours para grupos y familias",
  "Campamentos de lujo en el desierto",
  "Experiencias de inmersión cultural",
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex h-[50vh] min-h-[400px] items-center justify-center bg-foreground">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{ backgroundImage: "url(/images/atlas-mountains.webp)" }}
        />
        <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-gold">
            MARRAKECH
          </p>
          <h1 className="mb-4 text-4xl font-bold text-[#fff] lg:text-5xl text-balance">
            SOBRE RUTA SIN FILTROS
          </h1>
          <p className="text-base text-[#fff]/80 lg:text-lg">
            Un equipo local amazigh que comparte la magia de Marruecos con viajeros de todo el mundo desde 2012
          </p>
        </div>
      </section>

      {/* Nuestra Historia */}
      <section className="bg-background py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                Quiénes Somos
              </p>
              <h2 className="mb-6 text-3xl font-bold text-foreground lg:text-4xl text-balance">
                Nacidos en el Corazón del Sahara
              </h2>
              <div className="flex flex-col gap-4 text-base leading-relaxed text-muted-foreground">
                <p>
                  Ruta sin filtros fue creado por un equipo local amazigh de Merzouga,
                  un pequeño pueblo situado a las puertas de las impresionantes dunas de Erg Chebbi.
                  Crecer en el desierto del Sahara nos enseñó el arte de la vida en el desierto,
                  la hospitalidad tradicional amazigh y la profunda riqueza cultural que hace de Marruecos un destino único.
                </p>
                <p>
                Lo que comenzó como una pasión por compartir nuestra tierra con viajeros de todo el mundo,
                hoy se ha convertido en un proyecto dedicado a ofrecer experiencias auténticas y viajes personalizados por todo Marruecos.
                Desde las calles azules de Chefchaouen hasta las antiguas medinas de Fez y Marrakech,
                mostramos el país desde una perspectiva local y auténtica.
                </p>
                <p>
                  Hoy en día, nuestro equipo de guías y conductores locales continúa la tradición de la hospitalidad amazigh,
                  asegurando que cada viajero descubra la belleza,
                  la cultura y la calidez que hacen de Marruecos un lugar inolvidable.
                </p>
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
              <Image
                src="/tourpic/merzouga.webp"
                alt="Erg Chebbi sand dunes in Merzouga, Morocco"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Misión */}
      <section className="bg-sand/40 py-20 lg:py-28">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Nuestra Misión
          </p>
          <h2 className="mb-6 text-3xl font-bold text-foreground lg:text-4xl text-balance">
            Conectando Viajeros con la Magia de Marruecos

          </h2>
          <p className="text-base leading-relaxed text-muted-foreground lg:text-lg">
            En Ruta sin filtros, nuestra misión es que cada viaje sea una experiencia auténtica e inolvidable.
            Queremos que descubras Marruecos como un local,
            disfrutando de su cultura, tradiciones y paisajes de manera respetuosa y enriquecedora.

Cada tour que diseñamos apoya a las comunidades locales, preserva el patrimonio cultural y crea momentos que conectan viajeros y locales de forma genuina. Con nosotros, tu aventura no solo será un viaje… será un recuerdo que durará toda la vida.
          </p>
        </div>
      </section>
{/* Tours with filters */}
      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <ToursGrid />
        </div>
      </section>

      {/* Servicios */}
      <section className="bg-sand/40 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
              <Image
                src="/images/marrakech.webp"
                alt="Traditional Moroccan architecture in Marrakech"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                Qué Ofrecemos
              </p>
              <h2 className="mb-6 text-3xl font-bold text-foreground lg:text-4xl text-balance">
                Nuestros Servicios
              </h2>
              <ul className="grid gap-3 sm:grid-cols-2">
                {services.map((service) => (
                  <li key={service} className="flex items-center gap-3">
                    <Compass className="h-4 w-4 shrink-0 text-primary" />
                    <span className="text-sm text-foreground">{service}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/tours"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                Explora Nuestros Tours <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Por Qué Viajar Con Nosotros */}
      <section className="bg-primary py-20 lg:py-28">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="mb-6 text-3xl font-bold text-primary-foreground lg:text-4xl text-balance">
            Por Qué Viajar Con Nosotros?
          </h2>
          <p className="mb-8 text-base leading-relaxed text-primary-foreground/80 lg:text-lg">
            No somos solo una agencia de viajes.
            Somos tus amigos locales en Marruecos.
            Nuestro equipo vive y respira esta cultura todos los días,
            y estamos apasionados por compartirla contigo.
            Al viajar con Ruta sin filtros,
            disfrutarás de acceso exclusivo a experiencias auténticas,
            atención personalizada y recuerdos que durarán toda la vida.
          </p>
          <Link
            href="/contacto"
            className="inline-flex items-center gap-2 rounded-full bg-background px-8 py-3 text-sm font-semibold text-foreground transition-opacity hover:opacity-90"
          >
            Comienza a planear tu viaje hoy <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  )
}
