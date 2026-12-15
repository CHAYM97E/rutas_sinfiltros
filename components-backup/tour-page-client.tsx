"use client"

import Image from "next/image"
import { Fragment, type ReactNode, useEffect, useMemo, useState, useRef } from "react"
import {
  ArrowRight,
  Award,
  BedDouble,
  CalendarDays,
  Car,
  Check,
  Compass,
  Languages,
  MapPin,
  MessageCircle,
  Route,
  Sparkles,
  Star,
  Sun,
  Users,
  Utensils,
  X,
} from "lucide-react"
import { BookingForm } from "@/components/booking-form"
import { TourFaq } from "@/components/tour-faq"
import { Tour } from "@/lib/tours-data"

/* ══ Mapa SVG dinámico ══ */
const CITY_COORDS: Record<string, { x: number; y: number }> = {
  "Marrakech": { x: 30, y: 62 },
  "Fes": { x: 60, y: 28 },
  "Fez": { x: 60, y: 28 },
  "Casablanca": { x: 34, y: 35 },
  "Tanger": { x: 52, y: 4 },
  "Tánger": { x: 52, y: 4 },
  "Chefchaouen": { x: 57, y: 12 },
  "Merzouga": { x: 70, y: 70 },
  "Ouarzazate": { x: 41, y: 73 },
  "Ait Ben Haddou": { x: 36, y: 71 },
  "Valle del Dades": { x: 50, y: 67 },
  "Dades Valley": { x: 50, y: 67 },
  "Todra Gorge": { x: 55, y: 64 },
  "Gargantas del Todra": { x: 55, y: 64 },
  "Midelt": { x: 64, y: 47 },
  "Ifrane": { x: 62, y: 32 },
  "Azrou": { x: 60, y: 37 },
  "Rabat": { x: 42, y: 28 },
  "Agadir": { x: 14, y: 80 },
  "Essaouira": { x: 12, y: 65 },
  "Errachidia": { x: 68, y: 50 },
  "Valle del Ziz": { x: 68, y: 55 },
  "Ziz Valley": { x: 68, y: 55 },
  "Rissani": { x: 65, y: 75 },
  "Zagora": { x: 45, y: 85 },
  "M'Hamid": { x: 48, y: 92 },
  "M'Hamid El Ghizlane": { x: 48, y: 92 },
  "Dakhla": { x: 5, y: 95 },
  "Laguna de Dakhla": { x: 8, y: 92 },
  "Isla Blanca": { x: 3, y: 98 },
  "Volubilis": { x: 55, y: 25 },
  "Meknes": { x: 52, y: 30 },
  "Tizi n'Tichka": { x: 38, y: 65 },
  "Setti Fatma": { x: 35, y: 68 },
}

function RouteMap({ stops }: { stops: { name: string }[] }) {
  const points = stops.map((s) => ({
    name: s.name,
    ...(CITY_COORDS[s.name] || { x: 50, y: 50 }),
  }))

  const pathD = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`)
    .join(" ")

  return (
    <svg
      viewBox="0 0 100 100"
      className="mx-auto w-full max-w-[540px]"
      role="img"
      aria-label="Mapa ilustrado de la ruta"
    >
      <text
        x="8"
        y="42"
        fontSize="3"
        fontStyle="italic"
        fill="#CBD5E1"
        transform="rotate(-64 8 42)"
      >
        Océano Atlántico
      </text>

      <text
        x="86"
        y="42"
        fontSize="2.6"
        fontStyle="italic"
        fill="#CBD5E1"
      >
        Argelia
      </text>

      <path
        d="M52 2 L62 8 L81 12 L90 20 L85 35 L97 55 L80 62 L72 70 L60 78 L40 88 L22 98 L8 96 L12 82 L20 68 L28 52 L34 35 L42 28 L48 15 Z"
        fill="#ECFDF5"
        stroke="#A7F3D0"
        strokeWidth="0.6"
        strokeLinejoin="round"
      />

      <path
        d={pathD}
        fill="none"
        stroke="#10B981"
        strokeWidth="0.8"
        strokeDasharray="2 1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {points.map((p, i) => (
        <g key={i} className="cursor-pointer">
          <title>{`${i + 1}. ${p.name}`}</title>

          <circle
            cx={p.x}
            cy={p.y}
            r="2.7"
            fill="#059669"
            stroke="#ffffff"
            strokeWidth="0.7"
          />

          <text
            x={p.x}
            y={p.y}
            dominantBaseline="central"
            textAnchor="middle"
            fontSize="2.7"
            fontWeight="700"
            fill="#ffffff"
          >
            {i + 1}
          </text>
        </g>
      ))}
    </svg>
  )
}

function Head({
  num,
  title,
  sub,
}: {
  num: string
  title: string
  sub?: string
}) {
  return (
    <div className="max-w-2xl">
      <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-1.5 text-xs font-bold text-emerald-700">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
        {num}
      </span>

      <h2 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
        {title}
      </h2>

      {sub && (
        <p className="mt-3 leading-relaxed text-gray-500">
          {sub}
        </p>
      )}
    </div>
  )
}

export default function TourPageClient({ tour }: { tour: Tour }) {
  const [activeSection, setActiveSection] = useState("")
  const [scrollProgress, setScrollProgress] = useState(0)
  const navRef = useRef<HTMLElement>(null)

  /* ══ Navigation links ══ */
  const navLinks = useMemo(
    () => [
      { href: "#resumen", label: "Resumen" },
      { href: "#ruta", label: "Ruta" },
      { href: "#itinerario", label: "Itinerario" },
      { href: "#incluido", label: "Incluido" },
      { href: "#info", label: "Info" },
      { href: "#faq", label: "FAQ" },
    ],
    []
  )

  /* ══ Scroll / Intersection Observer ══ */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      {
        rootMargin: "-30% 0px -70% 0px",
      }
    )

    navLinks.forEach(({ href }) => {
      const el = document.querySelector(href)

      if (el) {
        observer.observe(el)
      }
    })

    const handleScroll = () => {
      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight

      const progress =
        totalHeight > 0
          ? (window.scrollY / totalHeight) * 100
          : 0

      setScrollProgress(progress)
    }

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    })

    return () => {
      observer.disconnect()
      window.removeEventListener("scroll", handleScroll)
    }
  }, [navLinks])

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault()

    const target = document.querySelector(href)

    if (target) {
      const offset = 140

      const targetPosition =
        target.getBoundingClientRect().top +
        window.scrollY -
        offset

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      })
    }
  }

  const whatsappUrl = `https://wa.me/212682986510?text=${encodeURIComponent(
    `Hola, me interesa el "${tour.title} · ${tour.duration}". ¿Me enviáis presupuesto y disponibilidad?`
  )}`

  const facts = [
    {
      icon: <CalendarDays className="h-4 w-4" />,
      label: "Disponibilidad",
      value: "Todo el año",
    },
    {
      icon: <Users className="h-4 w-4" />,
      label: "Grupo",
      value: "1 – 16 personas",
    },
    {
      icon: <Languages className="h-4 w-4" />,
      label: "Idiomas",
      value: "ES · EN · FR",
    },
    {
      icon: <Car className="h-4 w-4" />,
      label: "Vehículo",
      value: "4x4 o minibús con A/C",
    },
    {
      icon: <BedDouble className="h-4 w-4" />,
      label: "Alojamiento",
      value: "Hoteles 4★ y Riads",
    },
    {
      icon: <Utensils className="h-4 w-4" />,
      label: "Comidas",
      value: "Según itinerario",
    },
    {
      icon: <Route className="h-4 w-4" />,
      label: "Tipo",
      value: tour.type,
    },
    {
      icon: <Compass className="h-4 w-4" />,
      label: "Salida",
      value: tour.departure,
    },
  ]

  const seasons = [
    {
      name: "Primavera",
      months: "Mar – May",
      note: "Clima ideal, valles verdes",
      stars: 5,
    },
    {
      name: "Verano",
      months: "Jun – Ago",
      note: "Calor en el interior, costa fresca",
      stars: 3,
    },
    {
      name: "Otoño",
      months: "Sep – Nov",
      note: "Perfecto para desierto y ciudades",
      stars: 5,
    },
    {
      name: "Invierno",
      months: "Dic – Feb",
      note: "Días soleados, noches frías",
      stars: 4,
    },
  ]

  return (
    <div className="bg-white text-gray-900 antialiased">
      {/* Scroll Progress Bar */}
      <div className="fixed left-0 top-0 z-50 h-1 w-full bg-gray-100">
        <div
          className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Navigation */}
      <div className="sticky top-[72px] z-40 border-b border-gray-100 bg-white/95 backdrop-blur-lg supports-[backdrop-filter]:bg-white/80 md:top-20">
        <nav
          ref={navRef}
          className="mx-auto flex max-w-7xl gap-1.5 overflow-x-auto px-4 py-2.5 [scrollbar-width:none] sm:px-6 [&::-webkit-scrollbar]:hidden"
        >
          {navLinks.map((l) => {
            const isActive =
              activeSection === l.href.slice(1)

            return (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => handleNavClick(e, l.href)}
                className={`relative shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-300 sm:px-4 ${
                  isActive
                    ? "scale-105 bg-emerald-600 text-white shadow-md shadow-emerald-600/30"
                    : "text-gray-600 hover:scale-105 hover:bg-emerald-50 hover:text-emerald-700"
                }`}
              >
                {l.label}
              </a>
            )
          })}
        </nav>
      </div>

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-6 pb-20 pt-14 lg:pt-20">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-4 py-1.5 text-xs font-bold text-emerald-700">
              <Sparkles className="h-3.5 w-3.5" />
              Tour privado · 100% personalizable
            </span>

            <h1 className="mt-6 text-4xl font-extrabold uppercase leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              {tour.title}

              <span className="mt-2 block text-emerald-600">
                {tour.duration}
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-500">
              {tour.shortDescription}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <span className="flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-sm font-semibold text-gray-700">
                <CalendarDays className="h-4 w-4 text-emerald-600" />
                {tour.duration}
              </span>

              <span className="flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-sm font-semibold text-gray-700">
                <Users className="h-4 w-4 text-emerald-600" />
                {tour.type}
              </span>

              <span className="flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-sm font-semibold text-gray-700">
                <MapPin className="h-4 w-4 text-emerald-600" />
                {tour.departure}
              </span>
            </div>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#reservar"
                className="group inline-flex items-center gap-2 rounded-full bg-emerald-600 px-8 py-4 text-sm font-bold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700"
              >
                Solicitar presupuesto

                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-8 py-4 text-sm font-bold text-gray-800 transition hover:border-emerald-300 hover:text-emerald-700"
              >
                <MessageCircle className="h-4 w-4 text-emerald-500" />
                WhatsApp
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl">
              <Image
                src={tour.image}
                alt={tour.title}
                fill
                priority
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-6 pb-24">
        <div className="grid gap-16 lg:grid-cols-3">
          <div className="space-y-24 lg:col-span-2">
            {/* Resumen */}
            <section
              id="resumen"
              className="scroll-mt-32"
            >
              <Head
                num="01 · Resumen"
                title="Un viaje a tu medida"
                sub={tour.overview}
              />

              <dl className="mt-10 grid gap-x-10 sm:grid-cols-2">
                {facts.map((f) => (
                  <div
                    key={f.label}
                    className="flex items-center justify-between gap-4 border-b border-gray-100 py-4"
                  >
                    <dt className="flex items-center gap-2.5 text-sm text-gray-500">
                      <span className="text-emerald-600">
                        {f.icon}
                      </span>
                      {f.label}
                    </dt>

                    <dd className="text-right text-sm font-bold">
                      {f.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            {/* Ruta */}
            <section
              id="ruta"
              className="scroll-mt-32"
            >
              <Head
                num="02 · Ruta"
                title="Itinerario sugerido"
                sub="Mapa interactivo con las paradas principales."
              />

              <div className="mt-8 flex flex-wrap items-center gap-x-2 gap-y-2 rounded-2xl border border-gray-200 bg-gray-50 p-4">
                {tour.stops?.map((stop, i, arr) => (
                  <Fragment key={i}>
                    <span className="text-sm font-bold text-gray-800">
                      {stop.name}
                    </span>

                    {i < arr.length - 1 && (
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                    )}
                  </Fragment>
                ))}
              </div>

              <div className="mt-6 overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <RouteMap stops={tour.stops || []} />
              </div>
            </section>

            {/* Itinerario */}
            <section
              id="itinerario"
              className="scroll-mt-32"
            >
              <Head
                num="03 · Itinerario"
                title="Crónica del viaje"
                sub="Detalle día a día de tu aventura."
              />

              <div className="mt-10 space-y-4">
                {tour.itinerary.map((day) => (
                  <div
                    key={day.day}
                    className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:border-emerald-200 hover:shadow-lg"
                  >
                    <div className="flex gap-5 p-6 pb-5">
                      <div className="flex flex-col items-center gap-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                          Día
                        </span>

                        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-emerald-600 to-teal-600 text-base font-extrabold text-white shadow-lg shadow-emerald-600/20">
                          {day.day}
                        </span>
                      </div>

                      <div className="flex-1">
                        <h4 className="text-base font-bold">
                          {day.title}
                        </h4>

                        <p className="mt-2 text-sm leading-relaxed text-gray-500">
                          {day.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Incluido */}
            <section
              id="incluido"
              className="scroll-mt-32"
            >
              <Head
                num="04 · Incluido"
                title="Qué incluye tu viaje"
              />

              <div className="mt-10 grid gap-6 md:grid-cols-2">
                <div className="rounded-2xl border border-emerald-100 bg-emerald-50/50 p-8 shadow-sm">
                  <h3 className="flex items-center gap-2 text-lg font-bold">
                    <Check className="h-5 w-5 text-emerald-600" />
                    Incluido
                  </h3>

                  <ul className="mt-6 space-y-3">
                    {tour.included.map((i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm text-gray-700"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        {i}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-gray-200 bg-gray-50 p-8 shadow-sm">
                  <h3 className="flex items-center gap-2 text-lg font-bold text-gray-700">
                    <X className="h-5 w-5 text-gray-400" />
                    No incluido
                  </h3>

                  <ul className="mt-6 space-y-3">
                    {tour.notIncluded.map((i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm text-gray-500"
                      >
                        <X className="mt-0.5 h-4 w-4 shrink-0 text-gray-400" />
                        {i}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* Info */}
            <section
              id="info"
              className="scroll-mt-32"
            >
              <Head
                num="05 · Info práctica"
                title="Todo lo que necesitas saber"
              />

              <div className="mt-10 grid gap-6 lg:grid-cols-2">
                <div className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm transition hover:shadow-lg">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-500">
                    <Sun className="h-5 w-5" />
                  </span>

                  <h3 className="mt-4 font-bold">
                    Mejor época
                  </h3>

                  <ul className="mt-4 divide-y divide-gray-100">
                    {seasons.map((s) => (
                      <li
                        key={s.name}
                        className="py-3"
                      >
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-bold">
                            {s.name}
                          </p>

                          <div className="flex gap-0.5">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`h-3.5 w-3.5 ${
                                  i < s.stars
                                    ? "fill-amber-400 text-amber-400"
                                    : "text-gray-200"
                                }`}
                              />
                            ))}
                          </div>
                        </div>

                        <p className="text-xs text-gray-500">
                          {s.months} · {s.note}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm transition hover:shadow-lg">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <Award className="h-5 w-5" />
                  </span>

                  <h3 className="mt-4 font-bold">
                    Garantía Atlas y Sahara
                  </h3>

                  <p className="mt-2 text-sm text-gray-500">
                    Expertos locales con más de 10 años de experiencia
                    diseñando sueños en Marruecos.
                  </p>
                </div>
              </div>
            </section>

            {/* FAQ */}
            <section
              id="faq"
              className="scroll-mt-32"
            >
              <Head
                num="06 · FAQ"
                title="Preguntas frecuentes"
              />

              <div className="mt-10">
                <TourFaq faq={tour.faq} />
              </div>
            </section>
          </div>

          {/* Booking Sidebar */}
          <aside className="lg:col-span-1">
            <div
              id="reservar"
              className="sticky top-28 scroll-mt-32 overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-xl shadow-gray-200/50"
            >
              <div className="bg-gradient-to-br from-emerald-600 to-teal-600 px-7 py-6 text-center text-white">
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/80">
                  Reserva tu viaje
                </p>

                <p className="mt-1.5 text-2xl font-extrabold">
                  Presupuesto a medida
                </p>

                <p className="mt-1 text-xs text-white/80">
                  Respuesta en &lt; 24 h · Sin compromiso
                </p>
              </div>

              <div className="space-y-5 p-7">
                <BookingForm
                  tourTitle={`${tour.title} · ${tour.duration}`}
                />

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-emerald-700"
                >
                  <MessageCircle className="h-4 w-4" />
                  Consultar por WhatsApp
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}