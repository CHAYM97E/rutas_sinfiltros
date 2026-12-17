"use client"

import Image from "next/image"
import { Fragment, type ReactNode, useEffect, useState, useRef } from "react"
import { 

  ArrowRight,
  ArrowUpRight,
  Award,
  Backpack,
  BadgeCheck,
  BedDouble,
  Building2,
  CalendarDays,
  Car,
  Check,
  Clock,
  Compass,
  ExternalLink,
  Globe2,
  Heart,
  Hotel,
  Languages,
  Mail,
  MapPin,
  MessageCircle,
  Mountain,
  Phone,
  Route,
  ShieldCheck,
  Sparkles,
  Star,
  Sun,
  Tent,
  Users,
  Utensils,
  Wallet,
  Waves,
  X,
} from "lucide-react"
import { BookingForm } from "@/components/booking-form"
import { TourFaq } from "@/components/tour-faq"
import { RouteMap } from "@/components/route-map"
import { TOUR_ROUTES } from "@/lib/tour-routes"
import { localizeStopName } from "@/components/tour-map/messages"
import { useLocale, fmt, type Locale } from "@/lib/i18n"
import { es as messagesEs } from "@/locales/es/pages/tours/15-day-maroc-tour"
import { en as messagesEn } from "@/locales/en/pages/tours/15-day-maroc-tour"

const MAP_STOPS = TOUR_ROUTES["15-day-maroc-tour"]

const ALL_STOPS = MAP_STOPS.map((stop) => stop.name)

const mapFullUrl = `https://www.google.com/maps/dir/${ALL_STOPS.map((stop) => encodeURIComponent(stop)).join("/")}`

function InfoCell({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center gap-2.5 px-4 py-3">
      <span className="shrink-0 text-emerald-600">{icon}</span>
      <div>
        <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">{label}</p>
        <p className="text-xs font-bold leading-tight text-gray-800">{value}</p>
      </div>
    </div>
  )
}

function Head({ num, title, sub }: { num: string; title: string; sub?: string }) {
  return (
    <div className="max-w-2xl">
      <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-1.5 text-xs font-bold text-emerald-700">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> {num}
      </span>
      <h2 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">{title}</h2>
      {sub && <p className="mt-3 leading-relaxed text-gray-500">{sub}</p>}
    </div>
  )
}

export default function Maroc15DayTourClient() {
  const __locale = useLocale()
  const msg = MESSAGES[__locale]
  const { navLinks, jsonLd, tour, whatsappUrl } = CONTENT[__locale]

  const [activeSection, setActiveSection] = useState("")
  const [scrollProgress, setScrollProgress] = useState(0)
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: "-30% 0px -70% 0px" }
    )

    navLinks.forEach(({ href }) => {
      const el = document.querySelector(href)
      if (el) observer.observe(el)
    })

    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = (window.scrollY / totalHeight) * 100
      setScrollProgress(progress)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener("scroll", handleScroll)
    }
  }, [navLinks])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    const target = document.querySelector(href)
    if (target) {
      const offset = 140
      const targetPosition = target.getBoundingClientRect().top + window.scrollY - offset
      window.scrollTo({ top: targetPosition, behavior: "smooth" })
    }
  }

  return (
    <div className="bg-white text-gray-900 antialiased">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="fixed left-0 top-0 z-50 h-1 w-full bg-gray-100">
        <div
          className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <div className="sticky top-[72px] z-40 border-b border-gray-100 bg-white/95 backdrop-blur-lg supports-[backdrop-filter]:bg-white/80 md:top-20">
        <nav ref={navRef} className="mx-auto flex max-w-7xl gap-1.5 overflow-x-auto px-4 py-2.5 [scrollbar-width:none] sm:px-6 [&::-webkit-scrollbar]:hidden">
          {navLinks.map((l) => {
            const isActive = activeSection === l.href.slice(1)
            return (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => handleNavClick(e, l.href)}
                className={`relative shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-300 sm:px-4 ${
                  isActive
                    ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/30 scale-105"
                    : "text-gray-600 hover:bg-emerald-50 hover:text-emerald-700 hover:scale-105"
                }`}
                aria-current={isActive ? "page" : undefined}
              >
                {l.label}
                {isActive && (
                  <span className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-emerald-600" />
                )}
              </a>
            )
          })}
        </nav>
      </div>

      <section className="mx-auto max-w-7xl px-6 pb-20 pt-14 lg:pt-20">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-4 py-1.5 text-xs font-bold text-emerald-700">
              <Sparkles className="h-3.5 w-3.5" /> {" "}{msg.span1}</span>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              {tour.title}
              <span className="mt-2 block text-emerald-600">{tour.subtitle}</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-500">{tour.shortDescription}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              {[
                { icon: <CalendarDays className="h-4 w-4" />, label: tour.duration },
                { icon: <Users className="h-4 w-4" />, label: msg.label21 },
                { icon: <MapPin className="h-4 w-4" />, label: `${tour.departure} → ${tour.arrival}` },
                { icon: <Route className="h-4 w-4" />, label: msg.value8 },
              ].map((c) => (
                <span key={c.label} className="flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-sm font-semibold text-gray-700">
                  <span className="text-emerald-600">{c.icon}</span> {c.label}
                </span>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap gap-4">
              <a href="#reservar" className="group inline-flex items-center gap-2 rounded-full bg-emerald-600 px-8 py-4 text-sm font-bold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700 hover:shadow-xl hover:shadow-emerald-600/30">
                {msg.a1}<ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </a>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-8 py-4 text-sm font-bold text-gray-800 transition hover:border-emerald-300 hover:text-emerald-700 hover:shadow-lg">
                <MessageCircle className="h-4 w-4 text-emerald-500" /> {" "}{msg.a2}</a>
            </div>

            <div className="mt-9 flex items-center gap-4">
              <div className="flex -space-x-2.5">
                {["L", "E", "S", "M"].map((c, i) => (
                  <span key={c} className={`flex h-9 w-9 items-center justify-center rounded-full border-2 border-white text-xs font-bold text-white ${["bg-emerald-500", "bg-teal-500", "bg-amber-500", "bg-rose-400"][i]}`}>
                    {c}
                  </span>
                ))}
              </div>
              <p className="text-sm text-gray-500">
                <span className="font-bold text-gray-900">4.9★</span> {" "}{msg.p1}</p>
            </div>
          </div>

          <div className="relative mb-10 lg:mb-0">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl">
              <Image src={tour.heroImage} alt={tour.title} fill priority sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
            </div>
            <div className="absolute -left-5 top-8 hidden rounded-2xl border border-gray-100 bg-white p-4 shadow-xl sm:block">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="mt-1.5 text-xl font-extrabold">5.0</p>
              <p className="text-xs text-gray-500">{msg.p2}</p>
            </div>
            <div className="absolute -bottom-8 right-6 flex items-center gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-xl">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-amber-100 text-amber-600">
                <Tent className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-bold">{msg.title22}</p>
                <p className="text-xs text-gray-500">{msg.p3}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-gray-100 bg-gray-50">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-gray-100 md:grid-cols-4 md:divide-x">
          {tour.stats.map((s) => (
            <div key={s.label} className="px-6 py-9 text-center">
              <p className="text-3xl font-extrabold text-emerald-600 sm:text-4xl">{s.value}</p>
              <p className="mt-1.5 text-xs font-semibold uppercase tracking-wider text-gray-500">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: <Award className="h-5 w-5" />, title: msg.title31, text: msg.text11 },
            { icon: <Hotel className="h-5 w-5" />, title: msg.title32, text: msg.text12 },
            { icon: <ShieldCheck className="h-5 w-5" />, title: msg.title33, text: msg.text13 },
            { icon: <Heart className="h-5 w-5" />, title: msg.title34, text: msg.text14 },
          ].map((w) => (
            <div key={w.title} className="group flex gap-4 rounded-xl p-4 transition hover:bg-gray-50">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 transition group-hover:scale-110">
                {w.icon}
              </span>
              <div>
                <h3 className="font-bold">{w.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-gray-500">{w.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6 pb-24">
        <div className="grid gap-16 lg:grid-cols-3">
          <div className="space-y-24 lg:col-span-2">
            <section id="resumen" className="scroll-mt-32">
              <Head num={msg.num1} title={msg.title35} sub={tour.overview} />
              <dl className="mt-10 grid gap-x-10 sm:grid-cols-2">
                {tour.facts.map((f) => (
                  <div key={f.label} className="flex items-center justify-between gap-4 border-b border-gray-100 py-4">
                    <dt className="flex items-center gap-2.5 text-sm text-gray-500">
                      <span className="text-emerald-600">{f.icon}</span> {f.label}
                    </dt>
                    <dd className="text-right text-sm font-bold">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section id="ruta" className="scroll-mt-32">
              <Head num={msg.num2} title={msg.title36} sub={msg.sub1} />
              <div className="mt-8 flex flex-wrap items-center gap-x-2 gap-y-2 rounded-2xl border border-gray-200 bg-gray-50 p-4">
                {[msg.departure1, msg.text15, msg.text16, msg.text17, msg.text18, msg.alt2, msg.text19, msg.text20, msg.arrival1].map((stop, i, arr) => (
                  <Fragment key={stop}>
                    <span className="text-sm font-bold text-gray-800">{stop}</span>
                    {i < arr.length - 1 && <ArrowRight className="h-3.5 w-3.5 shrink-0 text-emerald-500" />}
                  </Fragment>
                ))}
                <span className="ml-auto rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-bold text-emerald-700">
                  {msg.span2}</span>
              </div>
              <div className="mt-6 grid gap-6 lg:grid-cols-5">
                <div className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 shadow-sm lg:col-span-3">
                  <div className="flex items-center justify-between border-b border-gray-100 px-5 py-3">
                    <p className="flex items-center gap-2 text-sm font-bold">
                      <MapPin className="h-4 w-4 text-emerald-600" /> {" "}{msg.p4}</p>
                    <span className="text-xs text-gray-400">{msg.span3}</span>
                  </div>
                  <div className="flex-1 bg-white p-6">
                    <RouteMap stops={MAP_STOPS} subtitle={tour.subtitle} mapFullUrl={mapFullUrl} />
                  </div>
                  <div className="flex items-center justify-between gap-3 border-t border-gray-100 bg-gray-50 px-5 py-3">
                    <span className="text-xs text-gray-500">{msg.span4}</span>
                    <a href={mapFullUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 transition hover:text-emerald-700">
                      {msg.a3}{" "}<ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
                <div className="flex flex-col rounded-2xl border border-gray-200 bg-white shadow-sm lg:col-span-2">
                  <div className="flex items-center justify-between border-b border-gray-100 p-5">
                    <div>
                      <h3 className="font-bold">{msg.h31}</h3>
                      <p className="text-xs text-gray-500">{msg.p5}</p>
                    </div>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                      <Route className="h-4 w-4" />
                    </span>
                  </div>
                  <ol className="max-h-[420px] flex-1 space-y-0.5 overflow-y-auto p-3">
                    {ALL_STOPS.map((stop, i) => (
                      <li key={stop}>
                        <a href={`https://www.google.com/maps?q=${encodeURIComponent(stop)},Morocco`} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 rounded-lg px-3 py-2 transition hover:bg-emerald-50">
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-xs font-bold text-emerald-700 transition group-hover:bg-emerald-100">
                            {i + 1}
                          </span>
                          <span className="flex-1 text-sm font-semibold text-gray-700">{localizeStopName(stop, __locale)}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-gray-300 transition group-hover:text-emerald-600" />
                        </a>
                      </li>
                    ))}
                  </ol>
                  <div className="border-t border-gray-100 p-4">
                    <a href={mapFullUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-5 py-3 text-xs font-bold uppercase tracking-wider text-emerald-700 transition hover:bg-emerald-600 hover:text-white">
                      <ExternalLink className="h-3.5 w-3.5" /> {" "}{msg.a4}</a>
                  </div>
                </div>
              </div>
            </section>

            <section id="itinerario" className="scroll-mt-32">
              <Head num={msg.num3} title={msg.title37} sub={msg.sub2} />
              <div className="mt-10 space-y-12">
                {tour.regions.map((region) => (
                  <div key={region.title}>
                    <div className="flex items-center gap-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-4 text-white shadow-lg shadow-emerald-600/20">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
                        {region.icon}
                      </span>
                      <h3 className="flex-1 text-lg font-bold">{region.title}</h3>
                      <span className="rounded-full bg-white/20 px-4 py-1.5 text-xs font-bold backdrop-blur-sm">{region.days}</span>
                    </div>
                    <div className="mt-4 space-y-4">
                      {region.content.map((day) => (
                        <div key={day.day} className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:border-emerald-200 hover:shadow-lg">
                          <div className="flex gap-5 p-6 pb-5">
                            <div className="flex flex-col items-center gap-1">
                              <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">{msg.span5}</span>
                              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-emerald-600 to-teal-600 text-base font-extrabold text-white shadow-lg shadow-emerald-600/20">
                                {day.day}
                              </span>
                            </div>
                            <div className="flex-1">
                              <h4 className="text-base font-bold">{day.title}</h4>
                              <div className="mt-2 space-y-3 text-sm leading-relaxed text-gray-500">
                                {day.description.map((p, i) => (
                                  <p key={i}>{p}</p>
                                ))}
                              </div>
                            </div>
                          </div>
                          <div className="grid grid-cols-2 border-t border-gray-100 bg-gray-50 sm:grid-cols-4 sm:divide-x sm:divide-gray-100">
                            <InfoCell icon={<Car className="h-4 w-4" />} label={msg.label11} value={day.km ?? msg.value10} />
                            <InfoCell icon={<Clock className="h-4 w-4" />} label={msg.label22} value={day.drive ?? "—"} />
                            <InfoCell icon={<BedDouble className="h-4 w-4" />} label={msg.label23} value={day.stay} />
                            <InfoCell icon={<Utensils className="h-4 w-4" />} label={msg.label10} value={day.meals} />
                          </div>
                          {day.activities && (
                            <div className="border-t border-gray-100 px-6 py-4">
                              <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">{msg.p6}</p>
                              <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-1.5">
                                {day.activities.map((a) => (
                                  <li key={a} className="flex items-center gap-2 text-sm text-gray-600">
                                    <span className="text-emerald-600">✦</span> {a}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section id="experiencias" className="scroll-mt-32">
              <Head num={msg.num4} title={msg.title38} />
              <div className="mt-10 grid gap-6 sm:grid-cols-2">
                {tour.experiences.map((e) => (
                  <article key={e.title} className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:shadow-xl hover:-translate-y-1 duration-300">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image src={e.image} alt={e.title} fill sizes="(max-width:640px) 100vw, 50vw" className="object-cover transition duration-700 group-hover:scale-110" />
                      <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-700 shadow-sm backdrop-blur-sm">
                        {e.tag}
                      </span>
                    </div>
                    <div className="p-6">
                      <h3 className="text-lg font-bold">{e.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-gray-500">{e.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section id="galeria" className="scroll-mt-32">
              <Head num={msg.num5} title={msg.title39} />
              <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3">
                {tour.gallery.map((g) => (
                  <div key={g.src} className="group relative aspect-[4/3] overflow-hidden rounded-2xl">
                    <Image src={g.src} alt={g.alt} fill sizes="33vw" className="object-cover transition duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
                    <p className="absolute inset-x-0 bottom-0 translate-y-4 p-3 text-sm font-bold text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">{g.alt}</p>
                  </div>
                ))}
              </div>
            </section>

            <section id="incluido" className="scroll-mt-32">
              <Head num={msg.num6} title={msg.title40} />
              <div className="mt-10 grid gap-6 md:grid-cols-5">
                <div className="rounded-2xl border-2 border-emerald-200 bg-gradient-to-br from-emerald-50 to-teal-50 p-8 md:col-span-3 shadow-lg shadow-emerald-600/5">
                  <h3 className="flex items-center gap-2 text-lg font-bold">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg shadow-emerald-600/20">
                      <Check className="h-4 w-4" />
                    </span>
                    {msg.label18}</h3>
                  <ul className="mt-6 space-y-3">
                    {tour.included.map((i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-gray-700">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" /> {i}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-gray-200 bg-gray-50 p-8 md:col-span-2">
                  <h3 className="flex items-center gap-2 text-lg font-bold text-gray-700">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-300 text-gray-700">
                      <X className="h-4 w-4" />
                    </span>
                    {msg.h32}</h3>
                  <ul className="mt-6 space-y-3">
                    {tour.notIncluded.map((i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-gray-500">
                        <X className="mt-0.5 h-4 w-4 shrink-0" /> {i}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            <section id="info" className="scroll-mt-32">
              <Head num={msg.num7} title={msg.title41} />
              <div className="mt-10 grid gap-6 lg:grid-cols-3">
                <div className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm transition hover:shadow-lg">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-500">
                    <Sun className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-bold">{msg.h33}</h3>
                  <ul className="mt-4 divide-y divide-gray-100">
                    {tour.seasons.map((s) => (
                      <li key={s.name} className="py-3">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-bold">{s.name}</p>
                          <div className="flex gap-0.5">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className={`h-3.5 w-3.5 ${i < s.stars ? "fill-amber-400 text-amber-400" : "text-gray-200"}`} />
                            ))}
                          </div>
                        </div>
                        <p className="text-xs text-gray-500">{s.months} · {s.note}</p>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm transition hover:shadow-lg">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <Backpack className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-bold">{msg.h34}</h3>
                  <ul className="mt-4 space-y-2.5">
                    {tour.packing.map((p) => (
                      <li key={p} className="flex items-start gap-2.5 text-sm text-gray-500">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" /> {p}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm transition hover:shadow-lg">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
                    <Wallet className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-bold">{msg.h35}</h3>
                  <ul className="mt-4 space-y-3">
                    {tour.tips.map((t) => (
                      <li key={t.title} className="text-sm text-gray-500">
                        <span className="font-bold text-gray-900">{t.title}:</span> {t.text}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            <section id="opiniones" className="scroll-mt-32">
              <Head num={msg.num8} title={msg.title42} />
              <div className="mt-10 grid gap-6 md:grid-cols-2">
                {tour.reviews.map((r) => (
                  <figure key={r.name} className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm transition hover:shadow-lg hover:-translate-y-1 duration-300">
                    <div className="flex items-center justify-between">
                      <div className="flex gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`h-4 w-4 ${i < r.rating ? "fill-amber-400 text-amber-400" : "text-gray-200"}`} />
                        ))}
                      </div>
                      <BadgeCheck className="h-5 w-5 text-emerald-500" />
                    </div>
                    <blockquote className="mt-4 leading-relaxed text-gray-700">
                      &quot;{r.text}&quot;
                    </blockquote>
                    <figcaption className="mt-6 flex items-center gap-3 border-t border-gray-100 pt-5">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-emerald-600 to-teal-600 font-bold text-white shadow-lg shadow-emerald-600/20">
                        {r.name.charAt(0)}
                      </span>
                      <div>
                        <p className="text-sm font-bold">{r.name}</p>
                        <p className="text-xs text-gray-500">{r.country} · {r.trip} · {r.date}</p>
                      </div>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>

            <section id="faq" className="scroll-mt-32">
              <Head num={msg.num9} title={msg.title43} />
              <div className="mt-10">
                <TourFaq faq={tour.faq} />
              </div>
            </section>
          </div>

          <aside className="lg:col-span-1">
            <div id="reservar" className="sticky top-28 scroll-mt-32 overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-xl shadow-gray-200/50">
              <div className="bg-gradient-to-br from-emerald-600 to-teal-600 px-7 py-6 text-center text-white">
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/80">{msg.p7}</p>
                <p className="mt-1.5 text-2xl font-extrabold">{msg.p8}</p>
                <p className="mt-1 text-xs text-white/80">{msg.p9}</p>
              </div>
              <div className="space-y-5 p-7">
                <div className="space-y-3 rounded-2xl bg-gray-50 p-4">
                  {[
                    { icon: <Clock className="h-4 w-4" />, label: msg.label24, value: tour.duration },
                    { icon: <MapPin className="h-4 w-4" />, label: msg.label14, value: `${tour.departure} → ${tour.arrival}` },
                    { icon: <Users className="h-4 w-4" />, label: msg.label25, value: msg.value11 },
                    { icon: <Sparkles className="h-4 w-4" />, label: msg.label26, value: msg.value12 },
                  ].map((f) => (
                    <div key={f.label} className="flex items-center justify-between text-sm">
                      <span className="flex items-center gap-2 text-gray-500">
                        <span className="text-emerald-600">{f.icon}</span> {f.label}
                      </span>
                      <span className="font-bold">{f.value}</span>
                    </div>
                  ))}
                </div>

                <BookingForm tourTitle={`${tour.title} · ${tour.duration}`} />

                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-emerald-700 hover:shadow-lg hover:shadow-emerald-600/20">
                  <MessageCircle className="h-4 w-4" /> {" "}{msg.a5}</a>

                <div className="space-y-2.5 border-t border-gray-100 pt-5 text-xs text-gray-500">
                  <p className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-emerald-600" /> {" "}{msg.p10}</p>
                  <p className="flex items-center gap-2"><BadgeCheck className="h-4 w-4 text-emerald-600" /> {" "}{msg.p11}</p>
                  <p className="flex items-center gap-2"><Heart className="h-4 w-4 text-emerald-600" /> {" "}{msg.p12}</p>
                </div>

                <div className="flex items-center justify-between border-t border-gray-100 pt-4 text-xs font-semibold text-gray-500">
                  <a href="tel:+212682986510" className="flex items-center gap-1.5 transition hover:text-emerald-600">
                    <Phone className="h-3.5 w-3.5" /> +212 682 986 510
                  </a>
                  <a href="mailto:hola@atlasysahara.com" className="flex items-center gap-1.5 transition hover:text-emerald-600">
                    <Mail className="h-3.5 w-3.5" /> {" "}{msg.a6}</a>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <section className="bg-gradient-to-br from-emerald-600 via-teal-600 to-emerald-700">
        <div className="mx-auto max-w-4xl px-6 py-24 text-center lg:py-32">
          <p className="text-xs font-bold uppercase tracking-[0.4em] text-white/70">{msg.p13}</p>
          <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {msg.h21}</h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-white/80">
            {msg.p14}</p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a href="#reservar" className="group inline-flex items-center gap-2 rounded-full bg-white px-9 py-4 text-sm font-bold text-emerald-700 shadow-xl transition hover:bg-emerald-50 hover:shadow-2xl hover:-translate-y-0.5 duration-300">
              {msg.a7}<ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </a>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border-2 border-white/40 px-9 py-4 text-sm font-bold text-white transition hover:bg-white/10 hover:border-white/60 hover:-translate-y-0.5 duration-300">
              <MessageCircle className="h-4 w-4" /> {" "}{msg.a2}</a>
          </div>
          <div className="mt-14 flex flex-wrap items-center justify-center gap-8 text-sm text-white/70">
            <span className="flex items-center gap-2"><Award className="h-4 w-4" /> {" "}{msg.p11}</span>
            <span className="flex items-center gap-2"><Star className="h-4 w-4 fill-amber-300 text-amber-300" /> {" "}{msg.span6}</span>
            <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4" /> {" "}{msg.span7}</span>
          </div>
        </div>
      </section>
    </div>
  )
}

// ===== Textos por idioma (locales/*/pages/tours/15-day-maroc-tour.ts) =====
type Messages = typeof messagesEs
const MESSAGES: Record<Locale, Messages> = { es: messagesEs, en: messagesEn }

function buildContent(msg: Messages) {
  
  const tour = {
    title: msg.title1,
    subtitle: msg.subtitle1,
    departure: msg.departure1,
    arrival: msg.arrival1,
    duration: msg.duration1,
    type: msg.type1,
    heroImage: "/tourpic/morocco15days.webp",
    shortDescription:
      msg.shortDescription1,
    overview:
      msg.overview1,
  
    stats: [
      { value: msg.value1, label: msg.label1 },
      { value: "13", label: msg.label2 },
      { value: "15", label: msg.label3 },
      { value: "4.9★", label: msg.label4 },
    ],
  
    facts: [
      { icon: <CalendarDays className="h-4 w-4" />, label: msg.label5, value: msg.value2 },
      { icon: <Users className="h-4 w-4" />, label: msg.label6, value: msg.value3 },
      { icon: <Languages className="h-4 w-4" />, label: msg.label7, value: msg.value4 },
      { icon: <Car className="h-4 w-4" />, label: msg.label8, value: msg.value5 },
      { icon: <BedDouble className="h-4 w-4" />, label: msg.label9, value: msg.value6 },
      { icon: <Utensils className="h-4 w-4" />, label: msg.label10, value: msg.value7 },
      { icon: <Route className="h-4 w-4" />, label: msg.label11, value: msg.value8 },
      { icon: <Compass className="h-4 w-4" />, label: msg.label12, value: msg.value9 },
    ],
  
    regions: [
      {
        icon: <Waves className="h-4 w-4" />, title: msg.title2, days: msg.days1,
        content: [
          {
            day: 1, title: msg.title3,
            description: [
              msg.description1,
              msg.description2,
              msg.description3,
            ],
            stay: msg.stay1, km: msg.km1, drive: msg.drive1, meals: "—",
            activities: [msg.activities1, msg.activities2, msg.activities3],
          },
          {
            day: 2, title: msg.title4,
            description: [
              msg.description4,
              msg.description5,
              msg.description6,
            ],
            stay: msg.stay1, meals: msg.meals1,
            activities: [msg.activities4, msg.activities5, msg.activities6],
          },
          {
            day: 3, title: msg.title5,
            description: [
              msg.description7,
              msg.description8,
              msg.description9,
            ],
            stay: msg.stay2, km: msg.km2, drive: "6 h 30", meals: msg.meals1,
            activities: [msg.activities7, msg.activities8, msg.activities9],
          },
        ],
      },
      {
        icon: <Tent className="h-4 w-4" />, title: msg.title6, days: msg.days2,
        content: [
          {
            day: 4, title: msg.title7,
            description: [
              msg.description10,
              msg.description11,
              msg.description12,
            ],
            stay: msg.stay3, km: msg.km3, drive: "6 h", meals: msg.meals2,
            activities: [msg.activities10, msg.activities11, msg.activities12, msg.activities13],
          },
          {
            day: 5, title: msg.title8,
            description: [
              msg.description13,
              msg.description14,
              msg.description15,
            ],
            stay: msg.stay3, meals: msg.meals2,
            activities: [msg.activities14, msg.activities15, msg.activities16],
          },
          {
            day: 6, title: msg.title9,
            description: [
              msg.description16,
              msg.description17,
              msg.description18,
            ],
            stay: msg.stay3, km: msg.km4, drive: "1 h 30", meals: msg.meals2,
            activities: [msg.activities17, msg.activities18, msg.activities19],
          },
          {
            day: 7, title: msg.title10,
            description: [
              msg.description19,
              msg.description20,
              msg.description21,
            ],
            stay: msg.stay4, km: msg.km5, drive: "4 h 30", meals: msg.meals1,
            activities: [msg.activities20, msg.activities21, msg.activities22],
          },
        ],
      },
      {
        icon: <Building2 className="h-4 w-4" />, title: msg.title11, days: msg.days3,
        content: [
          {
            day: 8, title: msg.title12,
            description: [
              msg.description22,
              msg.description23,
              msg.description24,
            ],
            stay: msg.stay5, km: msg.km6, drive: "3 h", meals: msg.meals1,
            activities: [msg.activities23, msg.activities24, msg.activities25],
          },
          {
            day: 9, title: msg.title13,
            description: [
              msg.description25,
              msg.description26,
              msg.description27,
            ],
            stay: msg.stay5, meals: msg.meals1,
            activities: [msg.activities26, msg.activities27, msg.activities28, msg.activities29],
          },
        ],
      },
      {
        icon: <Mountain className="h-4 w-4" />, title: msg.title14, days: msg.days4,
        content: [
          {
            day: 10, title: msg.title15,
            description: [
              msg.description28,
              msg.description29,
              msg.description30,
            ],
            stay: msg.stay6, km: msg.km7, drive: "4 h", meals: msg.meals1,
            activities: [msg.activities30, msg.activities31, msg.activities32],
          },
          {
            day: 11, title: msg.title16,
            description: [
              msg.description31,
              msg.description32,
              msg.description33,
            ],
            stay: msg.stay6, km: msg.km8, drive: "1 h", meals: msg.meals1,
            activities: [msg.activities33, msg.activities34, msg.activities35],
          },
          {
            day: 12, title: msg.title17,
            description: [
              msg.description34,
              msg.description35,
              msg.description36,
            ],
            stay: msg.stay7, km: msg.km9, drive: "2 h", meals: msg.meals1,
            activities: [msg.activities36, msg.activities37, msg.activities38],
          },
        ],
      },
      {
        icon: <Globe2 className="h-4 w-4" />, title: msg.title18, days: msg.days5,
        content: [
          {
            day: 13, title: msg.title19,
            description: [
              msg.description37,
              msg.description38,
              msg.description39,
            ],
            stay: msg.stay8, km: msg.km10, drive: "4 h", meals: msg.meals1,
            activities: [msg.activities39, msg.activities40, msg.activities41],
          },
          {
            day: 14, title: msg.title20,
            description: [
              msg.description40,
              msg.description41,
              msg.description42,
            ],
            stay: msg.stay9, km: msg.km11, drive: "2 h 30", meals: msg.meals1,
            activities: [msg.activities42, msg.activities43, msg.activities44],
          },
          {
            day: 15, title: msg.title21,
            description: [
              msg.description43,
              msg.description44,
              msg.description45,
            ],
            stay: msg.stay10, meals: msg.meals1,
            activities: [msg.activities45, msg.activities46, msg.activities47],
          },
        ],
      },
    ],
  
    experiences: [
      { title: msg.title22, tag: msg.tag1, description: msg.description46, image: "/tours/6/b 1.webp" },
      { title: msg.title23, tag: msg.tag2, description: msg.description47, image: "/tours/6/b 2.webp" },
      { title: msg.title24, tag: msg.tag3, description: msg.description48, image: "/tours/6/b 3.webp" },
      { title: msg.title25, tag: msg.tag4, description: msg.description49, image: "/tours/6/b 4.webp" },
    ],
  
    gallery: [
      { src: "/tours/6/b 1.webp", alt: msg.title8 },
      { src: "/tours/6/b 5.webp", alt: msg.alt1 },
      { src: "/tours/6/b 3.webp", alt: msg.alt2 },
      { src: "/tours/6/b 2.webp", alt: msg.alt3 },
      { src: "/tours/6/b 6.webp", alt: msg.arrival1 },
      { src: "/tours/6/b 4.webp", alt: msg.title25 },
    ],
  
    included: [
      msg.included1,
      msg.included2,
      msg.included3,
      msg.included4,
      msg.included5,
      msg.included6,
      msg.included7,
      msg.included8,
      msg.included9,
      msg.included10,
    ],
    notIncluded: [
      msg.notIncluded1,
      msg.notIncluded2,
      msg.notIncluded3,
      msg.notIncluded4,
      msg.notIncluded5,
      msg.notIncluded6,
      msg.notIncluded7,
    ],
  
    seasons: [
      { name: msg.litName1, months: msg.months1, note: msg.note1, stars: 5 },
      { name: msg.litName2, months: msg.months2, note: msg.note2, stars: 3 },
      { name: msg.litName3, months: msg.months3, note: msg.note3, stars: 5 },
      { name: msg.litName4, months: msg.months4, note: msg.note4, stars: 4 },
    ],
  
    packing: [
      msg.packing1,
      msg.packing2,
      msg.packing3,
      msg.packing4,
      msg.packing5,
      msg.packing6,
    ],
  
    tips: [
      { title: msg.title26, text: msg.text1 },
      { title: msg.title27, text: msg.text2 },
      { title: msg.title28, text: msg.text3 },
      { title: msg.title29, text: msg.text4 },
      { title: msg.title30, text: msg.text5 },
    ],
  
    reviews: [
      { name: msg.litName5, country: msg.country1, trip: msg.trip1, date: msg.date1, rating: 5, text: msg.text6 },
      { name: "Emma & Tom", country: msg.country2, trip: msg.trip2, date: msg.date2, rating: 5, text: msg.text7 },
      { name: msg.litName6, country: msg.country3, trip: msg.trip3, date: msg.date3, rating: 5, text: msg.text8 },
      { name: "Sofía Martín", country: msg.country4, trip: msg.trip4, date: msg.date4, rating: 5, text: msg.text9 },
    ],
  
    faq: [
      { question: msg.question1, answer: msg.answer1 },
      { question: msg.question2, answer: msg.answer2 },
      { question: msg.question3, answer: msg.answer3 },
      { question: msg.question4, answer: msg.answer4 },
      { question: msg.question5, answer: msg.answer5 },
      { question: msg.question6, answer: msg.answer6 },
    ],
  }
  
  
  const whatsappUrl = `https://wa.me/212682986510?text=${encodeURIComponent(
    fmt(msg.text10, tour.title, tour.duration)
  )}`
  
  
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: `${tour.title} · ${tour.duration}`,
    description: tour.shortDescription,
    image: tour.heroImage,
    touristType: msg.touristType1,
    aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", reviewCount: "47" },
  }
  
  
  const navLinks = [
    { href: "#resumen", label: msg.label13 },
    { href: "#ruta", label: msg.label14 },
    { href: "#itinerario", label: msg.label15 },
    { href: "#experiencias", label: msg.label16 },
    { href: "#galeria", label: msg.label17 },
    { href: "#incluido", label: msg.label18 },
    { href: "#info", label: msg.label19 },
    { href: "#opiniones", label: msg.label20 },
    { href: "#faq", label: "FAQ" },
  ]

  return { tour, whatsappUrl, jsonLd, navLinks }
}
type Content = ReturnType<typeof buildContent>
const CONTENT: Record<Locale, Content> = { es: buildContent(MESSAGES.es), en: buildContent(MESSAGES.en) }
