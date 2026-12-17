"use client"

import Image from "next/image"
import { Fragment, type ReactNode, useEffect, useState, useRef } from "react"
import {
  ArrowRight,
  ArrowUpRight,
  ArrowUp,
  Award,
  BedDouble,
  Building2,
  CalendarDays,
  Car,
  Check,
  Compass,
  ExternalLink,
  Heart,
  Hotel,
  Languages,
  MapPin,
  MessageCircle,
  Mountain,
  Route,
  ShieldCheck,
  Sparkles,
  Star,
  Tent,
  Users,
  Utensils,
  X,
  Camera,
  Landmark,
} from "lucide-react"
import { BookingForm } from "@/components/booking-form"
import { TourFaq } from "@/components/tour-faq"
import { RouteMap } from "@/components/route-map"
import { TOUR_ROUTES } from "@/lib/tour-routes"
import { localizeStopName } from "@/components/tour-map/messages"
import { useLocale, fmt, type Locale } from "@/lib/i18n"
import { es as messagesEs } from "@/locales/es/pages/tours/ouarzazate-merzouga-fez-chefchaouen-rabat-casablanca"
import { en as messagesEn } from "@/locales/en/pages/tours/ouarzazate-merzouga-fez-chefchaouen-rabat-casablanca"

/* ══ Mapa real de la ruta (paradas en lib/tour-routes.ts) ══ */
const MAP_STOPS = TOUR_ROUTES["ouarzazate-merzouga-fez-chefchaouen-rabat-casablanca"]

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

export default function OuarzazateMerzougaFesChefchaouenRabatCasablancaClient() {
  const __locale = useLocale()
  const msg = MESSAGES[__locale]
  const { navLinks, jsonLd, BackToTop, tour, whatsappUrl, mapFullUrl, ALL_STOPS } = CONTENT[__locale]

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

      {/* Progress Bar */}
      <div className="fixed left-0 top-0 z-50 h-1 w-full bg-gray-100">
        <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-150" style={{ width: `${scrollProgress}%` }} />
      </div>

      {/* Navigation */}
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
                  {["A", "M", "S", "R"].map((c, i) => (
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
                <p className="mt-1.5 text-xl font-extrabold">5.0 / 5</p>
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
              { icon: <Award className="h-5 w-5" />, title: msg.title20, text: msg.text10 },
              { icon: <Hotel className="h-5 w-5" />, title: msg.title21, text: msg.text11 },
              { icon: <ShieldCheck className="h-5 w-5" />, title: msg.title22, text: msg.text12 },
              { icon: <Heart className="h-5 w-5" />, title: msg.title23, text: msg.text13 },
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
            {/* 01. RESUMEN */}
            <AnimatedSection>
              <section id="resumen" className="scroll-mt-32">
                <Head num={msg.num1} title={msg.title24} />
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

            {/* 02. RUTA */}
            <AnimatedSection>
              <section id="ruta" className="scroll-mt-32">
                <Head num={msg.num2} title={msg.title25} sub={msg.sub1} />
                <div className="mt-8 flex flex-wrap items-center gap-x-2 gap-y-2 rounded-2xl border border-gray-200 bg-gray-50 p-4">
                  {[msg.aLLSTOPS1, msg.text1, msg.text3, msg.aLLSTOPS8, msg.aLLSTOPS9, msg.aLLSTOPS10].map((stop, i, arr) => (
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
                        <h3 className="font-bold">{msg.h31}</h3>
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
                  </div>
                </div>
              </section>
            </AnimatedSection>

            {/* 03. ITINERARIO */}
            <AnimatedSection>
              <section id="itinerario" className="scroll-mt-32">
                <Head num={msg.num3} title={msg.title26} sub={msg.sub2} />
                <div className="mt-10 space-y-12">
                  {tour.regions.map((reg) => (
                    <div key={reg.title} className="space-y-6">
                      <div className="flex items-center gap-3 border-b border-gray-200 pb-3">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">{reg.icon}</span>
                        <h3 className="text-xl font-extrabold text-gray-900">{reg.title}</h3>
                        <span className="ml-auto text-xs font-bold uppercase tracking-wider text-emerald-600">{reg.days}</span>
                      </div>
                      <div className="space-y-8">
                        {reg.content.map((item) => (
                          <div key={item.day} className="relative pl-6 border-l-2 border-emerald-500/30 space-y-4">
                            <span className="absolute -left-[9px] top-0.5 h-4 w-4 rounded-full bg-emerald-600 border-2 border-white" />
                            <div>
                              <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">{msg.span5}{" "}{item.day}</span>
                              <h4 className="text-lg font-bold text-gray-900">{item.title}</h4>
                            </div>
                            <div className="space-y-2 text-sm leading-relaxed text-gray-600">
                              {item.description.map((p, idx) => (
                                <p key={idx}>{p}</p>
                              ))}
                            </div>
                            <div className="flex flex-wrap gap-2 pt-2">
                              {item.activities.map((act) => (
                                <span key={act} className="inline-flex items-center gap-1.5 rounded-md bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-700">
                                  <Check className="h-3 w-3 text-emerald-600" /> {act}
                                </span>
                              ))}
                            </div>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 text-xs bg-gray-50 p-3 rounded-xl border border-gray-100">
                              <div><span className="text-gray-400 block">{msg.span6}</span> <span className="font-bold text-gray-800">{item.stay}</span></div>
                              <div><span className="text-gray-400 block">{msg.span7}</span> <span className="font-bold text-gray-800">{item.km}</span></div>
                              <div><span className="text-gray-400 block">{msg.span8}</span> <span className="font-bold text-gray-800">{item.drive}</span></div>
                              <div><span className="text-gray-400 block">{msg.span9}</span> <span className="font-bold text-gray-800">{item.meals}</span></div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </AnimatedSection>

            {/* 04. EXPERIENCIAS */}
            <AnimatedSection>
              <section id="experiencias" className="scroll-mt-32">
                <Head num={msg.num4} title={msg.title27} />
                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                  {tour.experiences.map((exp) => (
                    <div key={exp.title} className="group relative overflow-hidden rounded-2xl border border-gray-100 shadow-md">
                      <div className="relative aspect-[4/3]">
                        <Image src={exp.image} alt={exp.title} fill className="object-cover transition duration-500 group-hover:scale-105" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                        <span className="absolute left-4 top-4 rounded-full bg-white/90 backdrop-blur-md px-3 py-1 text-xs font-bold text-gray-900">
                          {exp.tag}
                        </span>
                        <div className="absolute bottom-4 left-4 right-4 text-white">
                          <h3 className="text-lg font-bold">{exp.title}</h3>
                          <p className="mt-1 text-xs text-gray-200">{exp.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </AnimatedSection>

            {/* 05. GALERÍA */}
            <AnimatedSection>
              <section id="galeria" className="scroll-mt-32">
                <Head num={msg.num5} title={msg.title28} />
                <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
                  {tour.gallery.map((img, i) => (
                    <div key={i} className="relative aspect-square overflow-hidden rounded-2xl bg-gray-100">
                      <Image src={img.src} alt={img.alt} fill className="object-cover transition duration-300 hover:scale-105" />
                    </div>
                  ))}
                </div>
              </section>
            </AnimatedSection>

            {/* 06. INCLUIDO / NO INCLUIDO */}
            <AnimatedSection>
              <section id="incluido" className="scroll-mt-32">
                <Head num={msg.num6} title={msg.title29} />
                <div className="mt-8 grid gap-8 sm:grid-cols-2">
                  <div className="rounded-2xl border border-emerald-100 bg-emerald-50/50 p-6">
                    <h3 className="flex items-center gap-2 font-bold text-emerald-900">
                      <Check className="h-5 w-5 text-emerald-600" /> {" "}{msg.h32}</h3>
                    <ul className="mt-4 space-y-3 text-sm text-gray-700">
                      {tour.included.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-2xl border border-rose-100 bg-rose-50/50 p-6">
                    <h3 className="flex items-center gap-2 font-bold text-rose-900">
                      <X className="h-5 w-5 text-rose-600" /> {" "}{msg.h33}</h3>
                    <ul className="mt-4 space-y-3 text-sm text-gray-700">
                      {tour.notIncluded.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>
            </AnimatedSection>

            {/* 07. INFO PRÁCTICA */}
            <AnimatedSection>
              <section id="info" className="scroll-mt-32 space-y-8">
                <Head num={msg.num7} title={msg.title30} />
                <div className="grid gap-4 sm:grid-cols-2">
                  {tour.tips.map((tip) => (
                    <div key={tip.title} className="rounded-xl border border-gray-100 bg-gray-50 p-4">
                      <h4 className="font-bold text-gray-900 text-sm">{tip.title}</h4>
                      <p className="mt-1 text-xs leading-relaxed text-gray-600">{tip.text}</p>
                    </div>
                  ))}
                </div>
              </section>
            </AnimatedSection>

            {/* 08. OPINIONES */}
            <AnimatedSection>
              <section id="opiniones" className="scroll-mt-32">
                <Head num={msg.num8} title={msg.title31} />
                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                  {tour.reviews.map((rev, i) => (
                    <div key={i} className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-bold text-gray-900">{rev.name}</p>
                          <p className="text-xs text-gray-400">{rev.country} · {rev.trip}</p>
                        </div>
                        <div className="flex items-center gap-0.5">
                          {[...Array(rev.rating)].map((_, idx) => (
                            <Star key={idx} className="h-4 w-4 fill-amber-400 text-amber-400" />
                          ))}
                        </div>
                      </div>
                      <p className="mt-4 text-sm leading-relaxed text-gray-600">{rev.text}</p>
                      <span className="mt-3 block text-right text-[10px] text-gray-400">{rev.date}</span>
                    </div>
                  ))}
                </div>
              </section>
            </AnimatedSection>

            {/* 09. FAQ */}
            <AnimatedSection>
              <section id="faq" className="scroll-mt-32">
                <Head num={msg.num9} title={msg.title32} />
                <div className="mt-6">
                  <TourFaq faq={tour.faq} />
                </div>
              </section>
            </AnimatedSection>
          </div>

          {/* SIDEBAR BOOKING FORM */}
          <div className="lg:col-span-1">
            <div id="reservar" className="sticky top-32 rounded-3xl border border-gray-100 bg-white p-6 shadow-xl">
              <h3 className="text-xl font-bold text-gray-900">{msg.h34}</h3>
              <p className="mt-1 text-xs text-gray-500">{msg.p7}</p>
              <div className="mt-6">
                <BookingForm tourTitle={tour.title} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}


// ===== Textos por idioma (locales/*/pages/tours/ouarzazate-merzouga-fez-chefchaouen-rabat-casablanca.ts) =====
type Messages = typeof messagesEs
const MESSAGES: Record<Locale, Messages> = { es: messagesEs, en: messagesEn }

function buildContent(msg: Messages) {
  
  const ALL_STOPS = [
    msg.aLLSTOPS1,
    msg.aLLSTOPS2,
    msg.aLLSTOPS3,
    msg.aLLSTOPS4,
    msg.aLLSTOPS5,
    msg.aLLSTOPS6,
    msg.aLLSTOPS7,
    msg.aLLSTOPS8,
    msg.aLLSTOPS9,
    msg.aLLSTOPS10,
  ]
  
  
  const mapFullUrl = `https://www.google.com/maps/dir/${[
    msg.aLLSTOPS1,
    msg.aLLSTOPS3,
    msg.text1,
    msg.text2,
    msg.text3,
    msg.aLLSTOPS8,
    msg.aLLSTOPS9,
    msg.aLLSTOPS10,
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
    departure: msg.aLLSTOPS1,
    arrival: msg.aLLSTOPS10,
    duration: msg.duration1,
    type: msg.type1,
    heroImage: "/tourpic/ouarzazate.webp",
    shortDescription:
      msg.shortDescription1,
    overview:
      msg.overview1,
    stats: [
      { value: msg.value1, label: msg.label1 },
      { value: "8", label: msg.label2 },
      { value: "5", label: msg.label3 },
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
        icon: <Tent className="h-4 w-4" />,
        title: msg.title2,
        days: msg.days1,
        content: [
          {
            day: 1,
            title: msg.title3,
            description: [
              msg.description1,
              msg.description2,
              msg.description3,
              msg.description4,
            ],
            stay: msg.stay1,
            km: msg.km1,
            drive: msg.drive1,
            meals: msg.meals1,
            activities: [msg.activities1, msg.activities2, msg.activities3],
          },
        ],
      },
      {
        icon: <Mountain className="h-4 w-4" />,
        title: msg.title4,
        days: msg.days2,
        content: [
          {
            day: 2,
            title: msg.title5,
            description: [
              msg.description5,
              msg.description6,
              msg.description7,
            ],
            stay: msg.stay2,
            km: msg.km2,
            drive: "7 h",
            meals: msg.meals2,
            activities: [msg.activities4, msg.activities5, msg.activities6],
          },
        ],
      },
      {
        icon: <Building2 className="h-4 w-4" />,
        title: msg.title6,
        days: msg.days3,
        content: [
          {
            day: 3,
            title: msg.title7,
            description: [
              msg.description8,
              msg.description9,
              msg.description10,
            ],
            stay: msg.stay2,
            km: msg.km3,
            drive: msg.drive2,
            meals: msg.meals3,
            activities: [msg.activities7, msg.activities8, msg.activities9],
          },
        ],
      },
      {
        icon: <Camera className="h-4 w-4" />,
        title: msg.title8,
        days: msg.days4,
        content: [
          {
            day: 4,
            title: msg.title9,
            description: [
              msg.description11,
              msg.description12,
              msg.description13,
            ],
            stay: msg.stay3,
            km: msg.km4,
            drive: msg.drive3,
            meals: msg.meals3,
            activities: [msg.activities10, msg.activities11, msg.activities12],
          },
        ],
      },
      {
        icon: <Landmark className="h-4 w-4" />,
        title: msg.title10,
        days: msg.days5,
        content: [
          {
            day: 5,
            title: msg.title11,
            description: [
              msg.description14,
              msg.description15,
              msg.description16,
            ],
            stay: msg.stay4,
            km: msg.km5,
            drive: "4 h",
            meals: msg.meals3,
            activities: [msg.activities13, msg.activities14, msg.activities15],
          },
        ],
      },
      {
        icon: <Building2 className="h-4 w-4" />,
        title: msg.title12,
        days: msg.days6,
        content: [
          {
            day: 6,
            title: msg.title13,
            description: [
              msg.description17,
              msg.description18,
              msg.description19,
            ],
            stay: msg.stay5,
            km: msg.km6,
            drive: msg.drive4,
            meals: msg.meals3,
            activities: [msg.activities16, msg.activities17, msg.activities18],
          },
        ],
      },
    ],
    experiences: [
      { title: msg.title14, tag: msg.tag1, description: msg.description20, image: "/tours/ouarzazate/merzouga.webp" },
      { title: msg.title15, tag: msg.tag2, description: msg.description21, image: "/tours/ouarzazate/fesmedina.webp" },
      { title: msg.title16, tag: msg.tag3, description: msg.description22, image: "/tours/ouarzazate/Chefchaouen.webp" },
      { title: msg.activities16, tag: msg.tag4, description: msg.description23, image: "/tours/ouarzazate/Arquitectura.webp" },
    ],
    gallery: [
      { src: "/tours/ouarzazate/merzouga.webp", alt: msg.alt1 },
      { src: "/tours/ouarzazate/ouarzazate.webp", alt: msg.alt2 },
      { src: "/tours/ouarzazate/Arquitectura.webp", alt: msg.alt3 },
      { src: "/tours/ouarzazate/Chefchaouen.webp", alt: msg.alt4 },
      { src: "/tours/ouarzazate/rabata.webp", alt: msg.alt5 },
      { src: "/tours/ouarzazate/fesmedina.webp", alt: msg.activities1 },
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
      { title: msg.title17, text: msg.text4 },
      { title: msg.title18, text: msg.text5 },
      { title: msg.title19, text: msg.text6 },
    ],
    reviews: [
      { name: "Carlos G.", country: msg.country1, trip: msg.trip1, date: msg.date1, rating: 5, text: msg.text7 },
      { name: "Mariana L.", country: msg.country2, trip: msg.trip2, date: msg.date2, rating: 5, text: msg.text8 },
    ],
    faq: [
      { question: msg.question1, answer: msg.answer1 },
      { question: msg.question2, answer: msg.answer2 },
      { question: msg.question3, answer: msg.answer3 },
    ],
  }
  
  
  const whatsappUrl = `https://wa.me/212682986510?text=${encodeURIComponent(
    fmt(msg.text9, tour.title, tour.duration)
  )}`
  
  
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: `${tour.title} · ${tour.duration}`,
    description: tour.shortDescription,
    image: tour.heroImage,
    touristType: msg.touristType1,
    aggregateRating: { "@type": "AggregateRating", ratingValue: "5.0", reviewCount: "34" },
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

  return { ALL_STOPS, mapFullUrl, BackToTop, tour, whatsappUrl, jsonLd, navLinks }
}
type Content = ReturnType<typeof buildContent>
const CONTENT: Record<Locale, Content> = { es: buildContent(MESSAGES.es), en: buildContent(MESSAGES.en) }
