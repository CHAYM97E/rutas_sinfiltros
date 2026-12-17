"use client"

import Image from "next/image"
import { Fragment, useEffect, useMemo, useState, useRef } from "react"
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
import { RouteMap } from "@/components/route-map"
import { buildRouteFromNames } from "@/lib/geo/route"
import { useLocale, fmt, type Locale } from "@/lib/i18n"
import { es as messagesEs } from "@/locales/es/components/tour-page-client"
import { en as messagesEn } from "@/locales/en/components/tour-page-client"

/* ══ Mapa real de la ruta: la misma tarjeta que el resto de tours ══ */
function TourRouteMap({ tour }: { tour: Tour }) {
  const route = useMemo(() => buildRouteFromNames((tour.stops ?? []).map((s) => s.name)), [tour.stops])
  if (route.length === 0) return null
  return <RouteMap stops={route} subtitle={tour.duration} mapFullUrl={tour.mapUrl.replace("&output=embed", "")} />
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
  const __locale = useLocale()
  const msg = MESSAGES[__locale]

  const [activeSection, setActiveSection] = useState("")
  const [scrollProgress, setScrollProgress] = useState(0)
  const navRef = useRef<HTMLElement>(null)

  /* ══ Navigation links ══ */
  const navLinks = useMemo(
    () => [
      { href: "#resumen", label: msg.label1 },
      { href: "#ruta", label: msg.label2 },
      { href: "#itinerario", label: msg.label3 },
      { href: "#incluido", label: msg.label4 },
      { href: "#info", label: msg.label5 },
      { href: "#faq", label: "FAQ" },
    ],
    [msg]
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
    fmt(msg.text1, tour.title, tour.duration)
  )}`

  const facts = [
    {
      icon: <CalendarDays className="h-4 w-4" />,
      label: msg.label6,
      value: msg.value1,
    },
    {
      icon: <Users className="h-4 w-4" />,
      label: msg.label7,
      value: msg.value2,
    },
    {
      icon: <Languages className="h-4 w-4" />,
      label: msg.label8,
      value: msg.value3,
    },
    {
      icon: <Car className="h-4 w-4" />,
      label: msg.label9,
      value: msg.value4,
    },
    {
      icon: <BedDouble className="h-4 w-4" />,
      label: msg.label10,
      value: msg.value5,
    },
    {
      icon: <Utensils className="h-4 w-4" />,
      label: msg.label11,
      value: msg.value6,
    },
    {
      icon: <Route className="h-4 w-4" />,
      label: msg.label12,
      value: tour.type,
    },
    {
      icon: <Compass className="h-4 w-4" />,
      label: msg.label13,
      value: tour.departure,
    },
  ]

  const seasons = [
    {
      name: msg.litName1,
      months: msg.months1,
      note: msg.note1,
      stars: 5,
    },
    {
      name: msg.litName2,
      months: msg.months2,
      note: msg.note2,
      stars: 3,
    },
    {
      name: msg.litName3,
      months: msg.months3,
      note: msg.note3,
      stars: 5,
    },
    {
      name: msg.litName4,
      months: msg.months4,
      note: msg.note4,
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
              {msg.span1}</span>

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
                {msg.a1}<ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-8 py-4 text-sm font-bold text-gray-800 transition hover:border-emerald-300 hover:text-emerald-700"
              >
                <MessageCircle className="h-4 w-4 text-emerald-500" />
                {msg.a2}</a>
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
                num={msg.num1}
                title={msg.title1}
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
                num={msg.num2}
                title={msg.title2}
                sub={msg.sub1}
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
                <TourRouteMap tour={tour} />
              </div>
            </section>

            {/* Itinerario */}
            <section
              id="itinerario"
              className="scroll-mt-32"
            >
              <Head
                num={msg.num3}
                title={msg.title3}
                sub={msg.sub2}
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
                          {msg.span2}</span>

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
                num={msg.num4}
                title={msg.title4}
              />

              <div className="mt-10 grid gap-6 md:grid-cols-2">
                <div className="rounded-2xl border border-emerald-100 bg-emerald-50/50 p-8 shadow-sm">
                  <h3 className="flex items-center gap-2 text-lg font-bold">
                    <Check className="h-5 w-5 text-emerald-600" />
                    {msg.label4}</h3>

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
                    {msg.h31}</h3>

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
                num={msg.num5}
                title={msg.title5}
              />

              <div className="mt-10 grid gap-6 lg:grid-cols-2">
                <div className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm transition hover:shadow-lg">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-500">
                    <Sun className="h-5 w-5" />
                  </span>

                  <h3 className="mt-4 font-bold">
                    {msg.h32}</h3>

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
                    {msg.h33}</h3>

                  <p className="mt-2 text-sm text-gray-500">
                    {msg.p1}</p>
                </div>
              </div>
            </section>

            {/* FAQ */}
            <section
              id="faq"
              className="scroll-mt-32"
            >
              <Head
                num={msg.num6}
                title={msg.title6}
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
                  {msg.p2}</p>

                <p className="mt-1.5 text-2xl font-extrabold">
                  {msg.p3}</p>

                <p className="mt-1 text-xs text-white/80">
                  {msg.p4}</p>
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
                  {msg.a3}</a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}

// ===== Textos por idioma (locales/*/components/tour-page-client.ts) =====
type Messages = typeof messagesEs
const MESSAGES: Record<Locale, Messages> = { es: messagesEs, en: messagesEn }
