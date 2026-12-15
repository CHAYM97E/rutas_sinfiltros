
"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Compass,
  Globe2,
  Heart,
  MapPin,
  Mountain,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  Waves,
  Quote,
  Route,
  Sun,
} from "lucide-react"

const WHATSAPP = "https://wa.me/212682986510"

const values = [
  {
    icon: ShieldCheck,
    number: "01",
    title: "Confianza y tranquilidad",
    text: "Organizamos cada etapa con atención personalizada, comunicación clara y un equipo local que conoce las rutas.",
  },
  {
    icon: Globe2,
    number: "02",
    title: "Marruecos auténtico",
    text: "Descubre las tradiciones, los paisajes y la vida cotidiana a través de una mirada local.",
  },
  {
    icon: Sparkles,
    number: "03",
    title: "Viajes a tu medida",
    text: "Adaptamos las rutas a tus fechas, tus intereses y tu ritmo para que cada viaje tenga su propia personalidad.",
  },
  {
    icon: Mountain,
    number: "04",
    title: "Raíces amazigh",
    text: "Compartimos la cultura, la hospitalidad y las historias de nuestra tierra con respeto y cercanía.",
  },
]

const services = [
  {
    icon: Sun,
    title: "Aventuras en el Sahara",
    text: "Explora las dunas de Merzouga, contempla la puesta de sol y descubre la magia de una noche en el desierto.",
    image: "/excursion/merzouga/merzouga3.webp",
    number: "01",
  },
  {
    icon: Compass,
    title: "Rutas privadas",
    text: "Recorre Marruecos con itinerarios flexibles, paradas panorámicas y tiempo para disfrutar de cada lugar.",
    image: "/excursion/hero exu.webp",
    number: "02",
  },
  {
    icon: Globe2,
    title: "Ciudades y cultura",
    text: "Descubre medinas históricas, zocos, arquitectura tradicional y la diversidad de las ciudades imperiales.",
    image: "/excursion/meknes/meknes2.webp",
    number: "03",
  },
  {
    icon: Mountain,
    title: "Naturaleza y Atlas",
    text: "Conoce valles, montañas, pueblos tradicionales y paisajes que muestran otra cara de Marruecos.",
    image: "/excursion/azrou/azrou1.webp",
    number: "04",
  },
  {
    icon: Heart,
    title: "Escapadas especiales",
    text: "Creamos propuestas para parejas, familias y viajeros que buscan compartir momentos inolvidables.",
    image: "/excursion/agafay/agafay3.webp",
    number: "05",
  },
  {
    icon: ShieldCheck,
    title: "Transporte privado",
    text: "Organizamos desplazamientos privados para que disfrutes del recorrido con comodidad y flexibilidad.",
    image: "/tourpic/Privatecar.webp",
    number: "06",
  },
]

const milestones = [
  {
    year: "2014",
    title: "Nuestras raíces",
    text: "La historia comienza en Merzouga, entre el paisaje del Sahara y la cultura amazigh.",
  },
  {
    year: "2018",
    title: "Compartimos nuestra tierra",
    text: "Empezamos a recibir viajeros y a descubrir juntos los lugares que hacen especial a Marruecos.",
  },
  {
    year: "2020",
    title: "Nace Ruta Sin Filtros",
    text: "Tomamos forma como proyecto para ofrecer una manera más cercana y personal de viajar.",
  },
  {
    year: "Hoy",
    title: "Seguimos explorando",
    text: "Continuamos creando rutas personalizadas y compartiendo nuestra pasión por Marruecos.",
  },
]

const team = [
  {
    name: "Ibrahim",
    role: "Fundador y guía principal",
    initials: "IB",
    image: "",
    text: "Nacido en Merzouga, apasionado por compartir la cultura, la hospitalidad y los paisajes de su tierra.",
  },
  {
    name: "Youssef",
    role: "Guía del Sahara",
    initials: "YO",
    image: "",
    text: "Conoce el entorno del desierto y ayuda a los viajeros a descubrirlo desde una perspectiva local.",
  },
  {
    name: "Mohamed",
    role: "Coordinación de viajes",
    initials: "MO",
    image: "",
    text: "Colabora en la organización de rutas para que cada etapa del viaje tenga sentido.",
  },
]

const gallery = [
  {
    src: "/excursion/agafay/agafay3.webp",
    alt: "Paisajes del desierto de Agafay",
    label: "El desierto",
    size: "large",
  },
  {
    src: "/excursion/ouzoud/ouzoud5.webp",
    alt: "Cascadas de Ouzoud",
    label: "Naturaleza",
    size: "small",
  },
  {
    src: "/excursion/chefchaouen/chefchaouen3.webp",
    alt: "Calles azules de Chefchaouen",
    label: "Cultura",
    size: "small",
  },
  {
    src: "/excursion/merzouga/merzouga3.webp",
    alt: "Dunas del Sahara en Merzouga",
    label: "Sahara",
    size: "wide",
  },
]

const faqs = [
  {
    q: "¿Qué es Ruta Sin Filtros?",
    a: "Somos un proyecto de viajes centrado en descubrir Marruecos a través de experiencias locales, rutas privadas y una atención cercana.",
  },
  {
    q: "¿Organizáis viajes privados y personalizados?",
    a: "Sí, podemos preparar una propuesta adaptada a tus fechas, el número de viajeros, tus intereses y el tiempo disponible. Los servicios concretos se confirman antes de reservar.",
  },
  {
    q: "¿Desde qué ciudades podemos empezar?",
    a: "Las posibilidades dependen de la ruta elegida. Podemos estudiar salidas desde destinos como Marrakech, Fez, Casablanca o Tánger, según el itinerario.",
  },
  {
    q: "¿Cuánto dura un viaje por Marruecos?",
    a: "Hay escapadas cortas y circuitos de varios días. Si quieres combinar ciudades, montañas y el Sahara, conviene reservar tiempo suficiente para disfrutar de los trayectos.",
  },
  {
    q: "¿Cómo puedo solicitar un presupuesto?",
    a: "Puedes escribirnos por WhatsApp o desde la página de contacto. Indícanos tus fechas, el número de personas y los lugares que te gustaría visitar.",
  },
]

function FadeIn({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    if (!("IntersectionObserver" in window)) {
  return
}

    let timer: ReturnType<typeof setTimeout> | undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          timer = setTimeout(() => setVisible(true), delay)
          observer.disconnect()
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    )

    observer.observe(element)

    return () => {
      observer.disconnect()
      if (timer) clearTimeout(timer)
    }
  }, [delay])

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  )
}

function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
  light = false,
}: {
  eyebrow: string
  title: string
  accent: string
  description?: string
  light?: boolean
}) {
  return (
    <div className="max-w-3xl">
      <p
        className={`mb-5 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.28em] ${
          light ? "text-orange-200" : "text-[#b66a32]"
        }`}
      >
        <span className="h-px w-8 bg-current" />
        {eyebrow}
      </p>

      <h2
        className={`font-serif text-4xl font-normal leading-[1.12] tracking-tight sm:text-5xl md:text-6xl ${
          light ? "text-white" : "text-[#28251f]"
        }`}
      >
        {title}{" "}
        <span className={light ? "italic text-orange-200" : "italic text-[#b66a32]"}>
          {accent}
        </span>
      </h2>

      {description && (
        <p
          className={`mt-6 max-w-2xl text-base leading-8 ${
            light ? "text-white/65" : "text-stone-600"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  )
}

export default function AboutPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  return (
    <main className="overflow-hidden bg-[#faf8f4] font-sans text-[#28251f]">
      {/* HERO */}
      <section className="relative flex min-h-[720px] items-center overflow-hidden bg-[#30271e] md:min-h-[850px]">
        <Image
          src="/images/atlas-mountains.webp"
          alt="Paisajes de las montañas del Atlas en Marruecos"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#17140f]/85 via-[#17140f]/55 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#17140f]/70 via-transparent to-black/10" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-20 pt-36 sm:px-8 md:px-12">
          <FadeIn delay={100}>
            <div className="mb-8 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.32em] text-orange-200 md:text-xs">
              <span className="h-px w-10 bg-orange-300" />
              Una forma diferente de viajar
            </div>
          </FadeIn>

          <FadeIn delay={200}>
            <h1 className="max-w-5xl font-serif text-6xl font-normal leading-[0.98] tracking-tight text-white sm:text-7xl md:text-8xl lg:text-[110px]">
              Marruecos
              <br />
              <span className="italic text-orange-200">Sin Filtros.</span>
            </h1>
          </FadeIn>

          <FadeIn delay={350}>
            <p className="mt-8 max-w-2xl text-base leading-8 text-white/75 sm:text-lg md:text-xl">
              Somos un equipo local con raíces en Merzouga. Compartimos la
              cultura amazigh, los paisajes y la hospitalidad de Marruecos a
              través de viajes personales, auténticos y llenos de significado.
            </p>
          </FadeIn>

          <FadeIn delay={450}>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contacto"
                className="group inline-flex min-h-14 items-center justify-center gap-3 bg-[#d98b45] px-8 text-sm font-semibold text-white transition-colors hover:bg-[#bd7130]"
              >
                Diseña tu viaje
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-14 items-center justify-center gap-3 border border-white/35 bg-white/5 px-8 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/15"
              >
                <Phone className="h-4 w-4" />
                Hablemos por WhatsApp
              </a>
            </div>
          </FadeIn>

          <div className="mt-16 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/20 pt-7 text-xs tracking-wide text-white/70 sm:gap-x-12">
            <span className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-orange-200" />
              Raíces en Merzouga
            </span>
            <span className="flex items-center gap-2">
              <Compass className="h-4 w-4 text-orange-200" />
              Rutas personalizadas
            </span>
            <span className="flex items-center gap-2">
              <Heart className="h-4 w-4 text-orange-200" />
              Hospitalidad local
            </span>
          </div>
        </div>

        <div className="absolute bottom-8 right-6 hidden items-center gap-3 text-[9px] uppercase tracking-[0.3em] text-white/60 md:flex md:right-12">
          <span>Conoce nuestra historia</span>
          <div className="h-10 w-px bg-white/40" />
        </div>
      </section>

      {/* INTRODUCCIÓN */}
      <section className="px-5 py-24 sm:px-8 md:px-12 md:py-36">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-12 lg:gap-20">
          <FadeIn className="relative lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden bg-stone-200">
              <Image
                src="/images/ibra.webp"
                alt="Ibrahim, fundador de Ruta Sin Filtros"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover transition-transform duration-1000 hover:scale-105"
              />
            </div>

            <div className="absolute -bottom-6 right-3 max-w-[260px] bg-[#29251f] p-6 text-white shadow-xl sm:-right-6 sm:p-8">
              <Quote className="mb-4 h-6 w-6 text-orange-300" />
              <p className="font-serif text-xl italic leading-snug sm:text-2xl">
                No vendemos viajes, creamos recuerdos.
              </p>
              <p className="mt-4 text-[9px] uppercase tracking-[0.2em] text-white/50">
                Ibrahim · Fundador
              </p>
            </div>

            <div className="absolute -left-3 -top-3 -z-10 h-full w-full border border-[#d8b58e] sm:-left-5 sm:-top-5" />
          </FadeIn>

          <FadeIn delay={150} className="lg:col-span-7">
            <SectionHeading
              eyebrow="Nuestra historia"
              title="Un viaje que empieza"
              accent="en casa."
              description="Antes de ser una ruta, Marruecos es nuestro hogar."
            />

            <div className="mt-8 space-y-5 text-base leading-8 text-stone-600">
              <p>
                Ruta Sin Filtros nace de una conexión real con Merzouga y el
                sur de Marruecos. Crecimos rodeados de paisajes desérticos,
                tradiciones amazigh y una cultura donde recibir al viajero es
                mucho más que ofrecer un servicio.
              </p>
              <p>
                Queremos que conozcas el país más allá de las fotografías:
                sus personas, sus sabores, sus caminos y las pequeñas
                experiencias que terminan convirtiéndose en los mejores
                recuerdos.
              </p>
              <p>
                Por eso damos importancia a escuchar lo que buscas, diseñar
                itinerarios con sentido y compartir nuestra tierra con
                cercanía, respeto y atención a los detalles.
              </p>
            </div>

            <Link
              href="/tours"
              className="group mt-9 inline-flex items-center gap-3 border-b border-[#b66a32] pb-2 text-sm font-semibold text-[#8c512b] transition-colors hover:text-[#bd7130]"
            >
              Explora nuestros viajes
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <div className="mt-12 grid grid-cols-2 gap-6 border-t border-stone-200 pt-8">
              <div>
                <Heart className="mb-4 h-6 w-6 text-[#b66a32]" />
                <h3 className="font-serif text-xl">Trato cercano</h3>
                <p className="mt-2 text-sm leading-6 text-stone-500">
                  Escuchamos tus ideas y tus preferencias.
                </p>
              </div>
              <div>
                <Compass className="mb-4 h-6 w-6 text-[#b66a32]" />
                <h3 className="font-serif text-xl">Rutas con sentido</h3>
                <p className="mt-2 text-sm leading-6 text-stone-500">
                  Más tiempo para descubrir, no solo para desplazarte.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* FILOSOFÃA */}
      <section className="bg-[#29251f] px-5 py-24 text-white sm:px-8 md:px-12 md:py-32">
        <div className="mx-auto max-w-7xl">
          <FadeIn>
            <SectionHeading
              eyebrow="Nuestra filosofía"
              title="Viajar es mucho más"
              accent="que llegar."
              description="Creemos en descubrir con curiosidad, viajar con respeto y dejar espacio para que cada lugar nos sorprenda."
              light
            />
          </FadeIn>

          <div className="mt-16 grid gap-px bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((item, index) => (
              <FadeIn key={item.number} delay={index * 80}>
                <article className="group h-full bg-[#29251f] p-7 transition-colors duration-500 hover:bg-[#393128] sm:p-8 lg:p-9">
                  <div className="flex items-center justify-between">
                    <item.icon className="h-7 w-7 text-orange-200 transition-transform duration-500 group-hover:-translate-y-1" />
                    <span className="font-serif text-sm text-white/30">
                      {item.number}
                    </span>
                  </div>
                  <h3 className="mt-10 font-serif text-2xl leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-white/55">
                    {item.text}
                  </p>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICIOS */}
      <section className="px-5 py-24 sm:px-8 md:px-12 md:py-36">
        <div className="mx-auto max-w-7xl">
          <FadeIn className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Qué hacemos"
              title="Experiencias creadas"
              accent="para ti."
              description="Distintas formas de descubrir Marruecos, con itinerarios que pueden adaptarse a tus intereses y al tiempo que tienes."
            />
            <Link
              href="/tours"
              className="group inline-flex shrink-0 items-center gap-2 self-start border-b border-stone-300 pb-2 text-sm font-semibold transition-colors hover:border-[#b66a32] md:self-auto"
            >
              Ver los tours
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </FadeIn>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <FadeIn key={service.number} delay={index * 70}>
                <article className="group h-full overflow-hidden border border-stone-200 bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-stone-900/5">
                  <div className="relative aspect-[5/3] overflow-hidden bg-stone-200">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <span className="absolute bottom-4 left-5 text-xs font-medium uppercase tracking-[0.2em] text-white">
                      {service.number}
                    </span>
                    <service.icon className="absolute bottom-4 right-5 h-5 w-5 text-white" />
                  </div>

                  <div className="p-6 sm:p-7">
                    <h3 className="font-serif text-2xl">{service.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-stone-600">
                      {service.text}
                    </p>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="bg-[#eee7dc] px-5 py-24 sm:px-8 md:px-12 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-12 lg:gap-20">
          <FadeIn className="lg:col-span-4">
            <SectionHeading
              eyebrow="Nuestro recorrido"
              title="Una historia"
              accent="en movimiento."
              description="Un proyecto que evoluciona con cada ruta, cada encuentro y cada viajero que descubre Marruecos con nosotros."
            />
          </FadeIn>

          <div className="relative lg:col-span-8">
            <div className="absolute bottom-4 left-[19px] top-4 w-px bg-[#c8b9a6] sm:left-[27px]" />

            <div className="space-y-8">
              {milestones.map((item, index) => (
                <FadeIn key={item.year} delay={index * 100}>
                  <article className="relative grid grid-cols-[40px_1fr] gap-5 sm:grid-cols-[56px_1fr] sm:gap-7">
                    <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#c8b9a6] bg-[#eee7dc] sm:h-14 sm:w-14">
                      <span className="h-2 w-2 rounded-full bg-[#b66a32]" />
                    </div>
                    <div className="border-b border-[#d7cbbc] pb-8">
                      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a15d30]">
                        {item.year}
                      </span>
                      <h3 className="mt-2 font-serif text-2xl sm:text-3xl">
                        {item.title}
                      </h3>
                      <p className="mt-3 max-w-xl text-sm leading-7 text-stone-600 sm:text-base">
                        {item.text}
                      </p>
                    </div>
                  </article>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* GALERÃA */}
      <section className="px-5 py-24 sm:px-8 md:px-12 md:py-36">
        <div className="mx-auto max-w-7xl">
          <FadeIn className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Marruecos en imágenes"
              title="Lugares que se"
              accent="quedan contigo."
              description="Una pequeña muestra de los paisajes y destinos que inspiran nuestras rutas."
            />
            <Link
              href="/excursions"
              className="group inline-flex items-center gap-2 self-start text-sm font-semibold text-[#8c512b] md:self-auto"
            >
              Descubre más lugares
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </FadeIn>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:grid-rows-[230px_230px] md:gap-4">
            {gallery.map((item, index) => (
              <FadeIn
                key={item.src}
                delay={index * 70}
                className={
                  item.size === "large"
                    ? "col-span-2 row-span-2"
                    : item.size === "wide"
                      ? "col-span-2"
                      : ""
                }
              >
                <div
                  className={`group relative h-full min-h-[190px] overflow-hidden bg-stone-200 ${
                    item.size === "large"
                      ? "min-h-[390px] md:min-h-0"
                      : item.size === "wide"
                        ? "min-h-[190px] md:min-h-0"
                        : "min-h-[190px] md:min-h-0"
                  }`}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 50vw, 50vw"
                    className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-6">
                    <div>
                      <p className="text-[9px] uppercase tracking-[0.22em] text-white/70">
                        {item.label}
                      </p>
                      <h3 className="mt-2 font-serif text-lg text-white sm:text-2xl">
                        {item.alt}
                      </h3>
                    </div>
                    <ArrowUpRight className="mb-1 h-5 w-5 shrink-0 text-white transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* EQUIPO */}
      <section className="bg-white px-5 py-24 sm:px-8 md:px-12 md:py-32">
        <div className="mx-auto max-w-7xl">
          <FadeIn>
            <SectionHeading
              eyebrow="Personas detrás de la ruta"
              title="Un equipo local,"
              accent="una misma pasión."
              description="Personas que conocen la tierra, valoran sus tradiciones y trabajan para que descubras Marruecos de una forma más cercana."
            />
          </FadeIn>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member, index) => (
              <FadeIn key={member.name} delay={index * 100}>
                <article className="group border border-stone-200 p-6 transition-colors hover:border-[#d4a579] sm:p-8">
                  <div className="relative mx-auto mb-7 flex aspect-square max-w-[230px] items-center justify-center overflow-hidden rounded-full bg-[#eee7dc]">
                    {member.image ? (
                      <Image
                        src={member.image}
                        alt={member.name}
                        fill
                        sizes="230px"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <span className="font-serif text-5xl text-[#a56b3d]">
                        {member.initials}
                      </span>
                    )}
                  </div>

                  <div className="text-center">
                    <h3 className="font-serif text-2xl">{member.name}</h3>
                    <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#a15d30]">
                      {member.role}
                    </p>
                    <p className="mx-auto mt-5 max-w-sm text-sm leading-7 text-stone-600">
                      {member.text}
                    </p>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#f2ede5] px-5 py-24 sm:px-8 md:px-12 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12 lg:gap-20">
          <FadeIn className="lg:col-span-4">
            <SectionHeading
              eyebrow="Preguntas frecuentes"
              title="Antes de"
              accent="empezar."
              description="Aquí encontrarás algunas respuestas para preparar tu próxima aventura por Marruecos."
            />

            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-3 text-sm font-semibold text-[#8c512b] hover:text-[#bd7130]"
            >
              <Phone className="h-4 w-4" />
              ¿Tienes otra pregunta?
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </FadeIn>

          <div className="lg:col-span-8">
            <div className="border-t border-stone-300">
              {faqs.map((faq, index) => {
                const isOpen = openFaq === index

                return (
                  <div
                    key={faq.q}
                    className="border-b border-stone-300"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      className="flex w-full items-center justify-between gap-5 py-6 text-left sm:py-7"
                    >
                      <span className="font-serif text-lg sm:text-xl">
                        {faq.q}
                      </span>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-stone-300">
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-300 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </span>
                    </button>

                    <div
                      className={`grid transition-all duration-300 ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="max-w-3xl pb-7 pr-8 text-sm leading-7 text-stone-600 sm:text-base">
                          {faq.a}
                        </p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="relative isolate overflow-hidden bg-[#29251f] px-5 py-28 text-white sm:px-8 md:px-12 md:py-40">
        <Image
          src="/images/hero-desert.webp"
          alt="Paisaje del Sahara al atardecer"
          fill
          sizes="100vw"
          className="-z-20 object-cover opacity-30"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#29251f]/95 via-[#29251f]/80 to-[#5c3b25]/80" />

        <FadeIn className="relative mx-auto max-w-5xl text-center">
          <p className="mb-7 flex items-center justify-center gap-3 text-[10px] font-semibold uppercase tracking-[0.32em] text-orange-200">
            <span className="h-px w-8 bg-orange-200" />
            Tu historia puede empezar aquí
            <span className="h-px w-8 bg-orange-200" />
          </p>

          <h2 className="font-serif text-5xl font-normal leading-[1.08] sm:text-6xl md:text-8xl">
            Marruecos te espera.
            <br />
            <span className="italic text-orange-200">¿Nos vamos?</span>
          </h2>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-white/65 sm:text-lg">
            Cuéntanos qué te gustaría descubrir. Juntos podemos dar forma a
            una ruta que se adapte a ti y a tu manera de viajar.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/contacto"
              className="group inline-flex min-h-14 items-center justify-center gap-3 bg-[#d98b45] px-9 text-sm font-semibold text-white transition-colors hover:bg-[#bd7130]"
            >
              Hablemos de tu viaje
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-14 items-center justify-center gap-3 border border-white/30 px-9 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              <Phone className="h-4 w-4" />
              Contactar por WhatsApp
            </a>
          </div>

          <div className="mt-12 flex items-center justify-center gap-2 text-xs text-white/50">
            <MapPin className="h-4 w-4" />
            Merzouga · Marruecos
          </div>
        </FadeIn>
      </section>
    </main>
  )
}
