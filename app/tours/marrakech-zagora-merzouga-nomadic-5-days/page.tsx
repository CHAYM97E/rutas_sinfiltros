"use client"

import Image from "next/image"
import { Fragment, type ReactNode, useEffect, useState, useRef } from "react"
import {
  ArrowRight,
  ArrowUpRight,
  ArrowUp,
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
  X,
} from "lucide-react"
import { BookingForm } from "@/components/booking-form"
import { TourFaq } from "@/components/tour-faq"
import { RouteMap } from "@/components/route-map"
import { TOUR_ROUTES } from "@/lib/tour-routes"
import { localizeStopName } from "@/components/tour-map/messages"
import { useLocale, fmt, type Locale } from "@/lib/i18n"
import { es as messagesEs } from "@/locales/es/pages/tours/marrakech-zagora-merzouga-nomadic-5-days"
import { en as messagesEn } from "@/locales/en/pages/tours/marrakech-zagora-merzouga-nomadic-5-days"

/* ══ Mapa real de la ruta (paradas en lib/tour-routes.ts) ══ */
const MAP_STOPS = TOUR_ROUTES["marrakech-zagora-merzouga-nomadic-5-days"]
const ALL_STOPS = MAP_STOPS.map((s) => s.name)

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

function AnimatedSection({ children, className = "" }: { children: ReactNode; className?: string }) {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -100px 0px" }
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"} ${className}`}
    >
      {children}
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

export default function MarrakechZagoraMerzougaNomadicClient() {
  const __locale = useLocale()
  const msg = MESSAGES[__locale]
  const { navLinks, jsonLd, BackToTop, tour, whatsappUrl, mapFullUrl } = CONTENT[__locale]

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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <BackToTop />

      {/* Scroll Progress Bar */}
      <div className="fixed left-0 top-0 z-50 h-1 w-full bg-gray-100">
        <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-150" style={{ width: `${scrollProgress}%` }} />
      </div>

      {/* Sticky Navigation */}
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
                  isActive ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/30 scale-105" : "text-gray-600 hover:bg-emerald-50 hover:text-emerald-700 hover:scale-105"
                }`}
                aria-current={isActive ? "page" : undefined}
              >
                {l.label}
                {isActive && <span className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-emerald-600" />}
              </a>
            )
          })}
        </nav>
      </div>

      {/* HERO */}
      <AnimatedSection>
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
                  { icon: <Users className="h-4 w-4" />, label: msg.type1 },
                  { icon: <MapPin className="h-4 w-4" />, label: fmt(msg.label21, tour.departure) },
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
                  {["E", "D", "M", "L"].map((c, i) => (
                    <span key={c} className={`flex h-9 w-9 items-center justify-center rounded-full border-2 border-white text-xs font-bold text-white ${["bg-emerald-500", "bg-teal-500", "bg-amber-500", "bg-rose-400"][i]}`}>
                      {c}
                    </span>
                  ))}
                </div>
                <p className="text-sm text-gray-500">
                  <span className="font-bold text-gray-900">5.0★</span> {" "}{msg.p1}</p>
              </div>
            </div>

            <div className="relative mb-10 lg:mb-0">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl">
                <Image src={tour.heroImage} alt={tour.title} fill priority sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
              </div>
              <div className="absolute -left-5 top-8 hidden rounded-2xl border border-gray-100 bg-white p-4 shadow-xl sm:block">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />)}
                </div>
                <p className="mt-1.5 text-xl font-extrabold">5.0</p>
                <p className="text-xs text-gray-500">{msg.p2}</p>
              </div>
              <div className="absolute -bottom-8 right-6 flex items-center gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-xl">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-amber-100 text-amber-600">
                  <Tent className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-bold">{msg.p3}</p>
                  <p className="text-xs text-gray-500">{msg.p4}</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* STATS */}
      <AnimatedSection>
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
      </AnimatedSection>

      {/* TRUST */}
      <AnimatedSection>
        <section className="mx-auto max-w-7xl px-6 py-14">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: <Award className="h-5 w-5" />, title: msg.title17, text: msg.text17 },
              { icon: <Hotel className="h-5 w-5" />, title: msg.title18, text: msg.text18 },
              { icon: <ShieldCheck className="h-5 w-5" />, title: msg.title19, text: msg.text19 },
              { icon: <Heart className="h-5 w-5" />, title: msg.title20, text: msg.text20 },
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
      </AnimatedSection>

      {/* MAIN CONTENT */}
      <div className="mx-auto max-w-7xl px-6 pb-24">
        <div className="grid gap-16 lg:grid-cols-3">
          <div className="space-y-24 lg:col-span-2">
            <AnimatedSection>
              <section id="resumen" className="scroll-mt-32">
                <Head num={msg.num1} title={msg.title21} />
                <div className="mt-6 space-y-4 text-base leading-relaxed text-gray-600">
                  {tour.overview.split("\n\n").map((p, i) => <p key={i}>{p}</p>)}
                </div>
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
            </AnimatedSection>

            <AnimatedSection>
              <section id="ruta" className="scroll-mt-32">
                <Head num={msg.num2} title={msg.title22} sub={msg.sub1} />
                <div className="mt-8 flex flex-wrap items-center gap-x-2 gap-y-2 rounded-2xl border border-gray-200 bg-gray-50 p-4">
                  {[msg.text1, msg.text2, msg.text3, msg.text4, msg.text5, msg.text6, msg.text8, msg.text21, msg.text22].map((stop, i, arr) => (
                    <Fragment key={stop}>
                      <span className="text-sm font-bold text-gray-800">{stop}</span>
                      {i < arr.length - 1 && <ArrowRight className="h-3.5 w-3.5 shrink-0 text-emerald-500" />}
                    </Fragment>
                  ))}
                  <span className="ml-auto rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-bold text-emerald-700">{msg.span2}</span>
                </div>
                <div className="mt-6 grid gap-6 lg:grid-cols-5">
                  <div className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 shadow-sm lg:col-span-3">
                    <div className="flex items-center justify-between border-b border-gray-100 px-5 py-3">
                      <p className="flex items-center gap-2 text-sm font-bold">
                        <MapPin className="h-4 w-4 text-emerald-600" /> {" "}{msg.p5}</p>
                      <span className="text-xs text-gray-400">{msg.span3}</span>
                    </div>
                    <div className="flex-1 bg-white p-6"><RouteMap stops={MAP_STOPS} subtitle={tour.subtitle} mapFullUrl={mapFullUrl} /></div>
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
                        <h3 className="font-bold">{msg.span2}</h3>
                        <p className="text-xs text-gray-500">{msg.p6}</p>
                      </div>
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                        <Route className="h-4 w-4" />
                      </span>
                    </div>
                    <ol className="max-h-[380px] flex-1 space-y-0.5 overflow-y-auto p-3">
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
            </AnimatedSection>

            <AnimatedSection>
              <section id="itinerario" className="scroll-mt-32">
                <Head num={msg.num3} title={msg.title23} sub={msg.sub2} />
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
                                  {day.description.map((p, i) => <p key={i}>{p}</p>)}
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
                                <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">{msg.p7}</p>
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
            </AnimatedSection>

            <AnimatedSection>
              <section id="experiencias" className="scroll-mt-32">
                <Head num={msg.num4} title={msg.title24} />
                <div className="mt-10 grid gap-6 sm:grid-cols-2">
                  {tour.experiences.map((e) => (
                    <article key={e.title} className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:shadow-xl hover:-translate-y-1 duration-300">
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <Image src={e.image} alt={e.title} fill loading="lazy" sizes="(max-width:640px) 100vw, 50vw" className="object-cover transition duration-700 group-hover:scale-110" />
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
            </AnimatedSection>

            <AnimatedSection>
              <section id="galeria" className="scroll-mt-32">
                <Head num={msg.num5} title={msg.title25} />
                <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3">
                  {tour.gallery.map((g) => (
                    <div key={g.src} className="group relative aspect-[4/3] overflow-hidden rounded-2xl">
                      <Image src={g.src} alt={g.alt} fill loading="lazy" sizes="33vw" className="object-cover transition duration-700 group-hover:scale-110" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
                      <p className="absolute inset-x-0 bottom-0 translate-y-4 p-3 text-sm font-bold text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">{g.alt}</p>
                    </div>
                  ))}
                </div>
              </section>
            </AnimatedSection>

            <AnimatedSection>
              <section id="incluido" className="scroll-mt-32">
                <Head num={msg.num6} title={msg.title26} />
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
                      {msg.h31}</h3>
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
            </AnimatedSection>

            <AnimatedSection>
              <section id="info" className="scroll-mt-32">
                <Head num={msg.num7} title={msg.title27} />
                <div className="mt-10 grid gap-6 lg:grid-cols-3">
                  <div className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm transition hover:shadow-lg">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-500">
                      <Sun className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 font-bold">{msg.h32}</h3>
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
                    <h3 className="mt-4 font-bold">{msg.h33}</h3>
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
                    <h3 className="mt-4 font-bold">{msg.h34}</h3>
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
            </AnimatedSection>

            <AnimatedSection>
              <section id="opiniones" className="scroll-mt-32">
                <Head num={msg.num8} title={msg.title28} />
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
                      <blockquote className="mt-4 leading-relaxed text-gray-700">&quot;{r.text}&quot;</blockquote>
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
            </AnimatedSection>

            <AnimatedSection>
              <section id="faq" className="scroll-mt-32">
                <Head num={msg.num9} title={msg.title29} />
                <div className="mt-10">
                  <TourFaq faq={tour.faq} />
                </div>
              </section>
            </AnimatedSection>
          </div>

          <aside className="lg:col-span-1">
            <div id="reservar" className="sticky top-28 scroll-mt-32 overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-xl shadow-gray-200/50">
              <div className="bg-gradient-to-br from-emerald-600 to-teal-600 px-7 py-6 text-center text-white">
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/80">{msg.p8}</p>
                <p className="mt-1.5 text-2xl font-extrabold">{msg.p9}</p>
                <p className="mt-1 text-xs text-white/80">{msg.p10}</p>
              </div>
              <div className="space-y-5 p-7">
                <div className="space-y-3 rounded-2xl bg-gray-50 p-4">
                  {[
                    { icon: <Clock className="h-4 w-4" />, label: msg.label24, value: tour.duration },
                    { icon: <MapPin className="h-4 w-4" />, label: msg.label14, value: `${tour.departure} → ${tour.arrival}` },
                    { icon: <Users className="h-4 w-4" />, label: msg.label25, value: msg.value11 },
                    { icon: <Sparkles className="h-4 w-4" />, label: msg.label12, value: msg.value12 },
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
                  <p className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-emerald-600" /> {" "}{msg.p11}</p>
                  <p className="flex items-center gap-2"><BadgeCheck className="h-4 w-4 text-emerald-600" /> {" "}{msg.p12}</p>
                  <p className="flex items-center gap-2"><Heart className="h-4 w-4 text-emerald-600" /> {" "}{msg.p13}</p>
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

      {/* CTA FINAL */}
      <AnimatedSection>
        <section className="bg-gradient-to-br from-emerald-600 via-teal-600 to-emerald-700">
          <div className="mx-auto max-w-4xl px-6 py-24 text-center lg:py-32">
            <p className="text-xs font-bold uppercase tracking-[0.4em] text-white/70">{msg.p14}</p>
            <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {msg.h21}</h2>
            <p className="mx-auto mt-6 max-w-xl text-lg text-white/80">
              {msg.p15}</p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a href="#reservar" className="group inline-flex items-center gap-2 rounded-full bg-white px-9 py-4 text-sm font-bold text-emerald-700 shadow-xl transition hover:bg-emerald-50 hover:shadow-2xl hover:-translate-y-0.5 duration-300">
                {msg.a7}<ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </a>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border-2 border-white/40 px-9 py-4 text-sm font-bold text-white transition hover:bg-white/10 hover:border-white/60 hover:-translate-y-0.5 duration-300">
                <MessageCircle className="h-4 w-4" /> {" "}{msg.a2}</a>
            </div>
            <div className="mt-14 flex flex-wrap items-center justify-center gap-8 text-sm text-white/70">
              <span className="flex items-center gap-2"><Award className="h-4 w-4" /> {" "}{msg.p12}</span>
              <span className="flex items-center gap-2"><Star className="h-4 w-4 fill-amber-300 text-amber-300" /> {" "}{msg.span6}</span>
              <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4" /> {" "}{msg.span7}</span>
            </div>
          </div>
        </section>
      </AnimatedSection>
    </div>
  )
}

// ===== Textos por idioma (locales/*/pages/tours/marrakech-zagora-merzouga-nomadic-5-days.ts) =====
type Messages = typeof messagesEs
const MESSAGES: Record<Locale, Messages> = { es: messagesEs, en: messagesEn }

function buildContent(msg: Messages) {
  const mapFullUrl = `https://www.google.com/maps/dir/${[
    msg.text1, msg.text2, msg.text3, msg.text4, msg.text5, msg.text6, msg.text7, msg.text8, msg.text9, msg.text10,
  ].map((s) => encodeURIComponent(s)).join("/")}`
  
  
  function BackToTop() {
    const [show, setShow] = useState(false)
  
    useEffect(() => {
      const handleScroll = () => setShow(window.scrollY > 500)
      window.addEventListener("scroll", handleScroll, { passive: true })
      return () => window.removeEventListener("scroll", handleScroll)
    }, [])
  
    if (!show) return null
  
    return (
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-8 right-8 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg shadow-emerald-600/30 transition-all duration-300 hover:bg-emerald-700 hover:scale-110 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-emerald-300"
        aria-label={msg.ariaLabel1}
      >
        <ArrowUp className="h-5 w-5" />
      </button>
    )
  }
  
  
  const tour = {
    title: msg.title1,
    subtitle: msg.subtitle1,
    departure: msg.text1,
    arrival: msg.text1,
    duration: msg.duration1,
    type: msg.type1,
    heroImage: "/tourpic/zagora.webp",
    shortDescription: msg.shortDescription1,
    overview: msg.overview1,
    stats: [
      { value: msg.value1, label: msg.label1 },
      { value: "10", label: msg.label2 },
      { value: "4", label: msg.label3 },
      { value: "5.0★", label: msg.label4 },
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
        icon: <Building2 className="h-4 w-4" />, title: msg.title2, days: msg.days1,
        content: [
          {
            day: 1, title: msg.title3,
            description: [
              msg.description1,
              msg.description2,
              msg.description3,
            ],
            stay: msg.stay1, km: msg.km1, drive: "6 h 30", meals: msg.meals1,
            activities: [msg.activities1, msg.text5, msg.activities2],
          },
        ],
      },
      {
        icon: <Tent className="h-4 w-4" />, title: msg.title4, days: msg.days2,
        content: [
          {
            day: 2, title: msg.title5,
            description: [
              msg.description4,
              msg.description5,
              msg.description6,
            ],
            stay: msg.stay2, km: msg.km2, drive: "5 h", meals: msg.meals2,
            activities: [msg.activities3, msg.activities4, msg.activities5],
          },
        ],
      },
      {
        icon: <Users className="h-4 w-4" />, title: msg.title6, days: msg.days3,
        content: [
          {
            day: 3, title: msg.title7,
            description: [
              msg.description7,
              msg.description8,
              msg.description9,
            ],
            stay: msg.stay3, km: msg.km3, drive: "4x4", meals: msg.meals3,
            activities: [msg.activities6, msg.activities7, msg.activities8],
          },
        ],
      },
      {
        icon: <Mountain className="h-4 w-4" />, title: msg.title8, days: msg.days4,
        content: [
          {
            day: 4, title: msg.title9,
            description: [
              msg.description10,
              msg.description11,
              msg.description12,
            ],
            stay: msg.stay4, km: msg.km4, drive: "4 h 30", meals: msg.meals4,
            activities: [msg.activities9, msg.activities10, msg.activities11],
          },
        ],
      },
      {
        icon: <Building2 className="h-4 w-4" />, title: msg.title10, days: msg.days5,
        content: [
          {
            day: 5, title: msg.title11,
            description: [
              msg.description13,
              msg.description14,
              msg.description15,
            ],
            stay: msg.stay5, km: msg.km5, drive: "6 h", meals: msg.meals5,
            activities: [msg.activities12, msg.activities13, msg.activities14],
          },
        ],
      },
    ],
    experiences: [
      { title: msg.title12, tag: msg.tag1, description: msg.description16, image: "/tours/zagora/NochedeEstrellas.webp" },
      { title: msg.title13, tag: msg.tag2, description: msg.description17, image: "/tours/zagora/nomad.webp" },
      { title: msg.text5, tag: msg.tag3, description: msg.description18, image: "/tours/zagora/draaa.webp" },
      { title: msg.text3, tag: msg.tag4, description: msg.description19, image: "/tours/zagora/aitbenhadou.webp" },
    ],
    gallery: [
      { src: "/tours/zagora/merzouga.webp", alt: msg.alt1 },
      { src: "/tours/zagora/zagorad.webp", alt: msg.alt2 },
      { src: "/tours/zagora/dades.webp", alt: msg.text10 },
      { src: "/tours/zagora/aitbenhaddou.webp", alt: msg.text3 },
      { src: "/tours/zagora/camp.webp", alt: msg.alt3 },
      { src: "/tours/zagora/tinghir.webp", alt: msg.activities9 },
    ],
    included: [
      msg.included1,
      msg.included2,
      msg.included3,
      msg.included4,
      msg.included5,
      msg.included6,
      msg.included7,
    ],
    notIncluded: [
      msg.notIncluded1,
      msg.notIncluded2,
      msg.notIncluded3,
      msg.notIncluded4,
      msg.notIncluded5,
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
    ],
    tips: [
      { title: msg.title14, text: msg.text11 },
      { title: msg.title15, text: msg.text12 },
      { title: msg.title16, text: msg.text13 },
    ],
    reviews: [
      { name: "Elena R.", country: msg.country1, trip: msg.trip1, date: msg.date1, rating: 5, text: msg.text14 },
      { name: "David M.", country: msg.country2, trip: msg.trip2, date: msg.date2, rating: 5, text: msg.text15 },
    ],
    faq: [
      { question: msg.question1, answer: msg.answer1 },
      { question: msg.question2, answer: msg.answer2 },
      { question: msg.question3, answer: msg.answer3 },
    ],
  }
  
  
  const whatsappUrl = `https://wa.me/212682986510?text=${encodeURIComponent(
    fmt(msg.text16, tour.title, tour.duration)
  )}`
  
  
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: `${tour.title} · ${tour.duration}`,
    description: tour.shortDescription,
    image: tour.heroImage,
    touristType: msg.touristType1,
    aggregateRating: { "@type": "AggregateRating", ratingValue: "5.0", reviewCount: "28" },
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

  return { mapFullUrl, BackToTop, tour, whatsappUrl, jsonLd, navLinks }
}
type Content = ReturnType<typeof buildContent>
const CONTENT: Record<Locale, Content> = { es: buildContent(MESSAGES.es), en: buildContent(MESSAGES.en) }
