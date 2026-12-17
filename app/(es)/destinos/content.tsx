"use client"

import Image from "next/image"
import Link from "@/components/localized-link"
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Camera,
  Check,
  Clock3,
  Compass,
  Heart,
  MapPin,
  Mountain,
  ShieldCheck,
  Sparkles,
  Sun,
  Utensils,
  Waves,
  Wind,
  Star,
  Route,
  Coffee,
  Backpack,
  CircleHelp,
  Car,
  Languages,
  MessageCircle,
  Landmark,
  Palmtree,
  TentTree,
} from "lucide-react"
import { useTourData } from "@/lib/use-tour-data"
import { useLocale, fmt, type Locale } from "@/lib/i18n"
import { es as messagesEs } from "@/locales/es/pages/destinos"
import { en as messagesEn } from "@/locales/en/pages/destinos"

export default function DestinosPage() {
  const __locale = useLocale()
  const msg = MESSAGES[__locale]
  const { categorias, destinos, temporadas, consejos, preguntas } = CONTENT[__locale]

  const { tours } = useTourData()
  const toursDestacados = tours.slice(0, 3)

  return (
    <main className="min-h-screen overflow-hidden bg-[#faf8f4] text-[#24211d]">
      {/* HERO */}
      <section className="relative flex min-h-[620px] items-center overflow-hidden bg-[#171512] md:min-h-[760px]">
        <Image
          src="/images/marrakech.webp"
          alt={msg.alt1}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-20 pt-32 sm:px-8 md:pb-28 lg:px-12">
          <div className="max-w-3xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-white backdrop-blur-md sm:text-sm">
              <Compass className="h-4 w-4 text-orange-400" />
              {msg.div1}</div>

            <h1 className="text-5xl font-semibold leading-[1.04] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl">
              {msg.h11}<br />
              <span className="font-light italic text-orange-300">
                {msg.span1}</span>
              <br />
              {msg.h12}</h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-white/80 sm:text-lg md:text-xl">
              {msg.p1}</p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="#todos-los-destinos"
                className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#ff7a00] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#e66d00]"
              >
                {msg.link1}<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="#rutas"
                className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full border border-white/40 bg-white/10 px-7 py-4 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/20"
              >
                {msg.link2}<ArrowDown className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap gap-x-7 gap-y-4 text-sm text-white/80">
              <span className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-orange-300" />
                {msg.span2}</span>
              <span className="flex items-center gap-2">
                <Heart className="h-4 w-4 text-orange-300" />
                {msg.span3}</span>
              <span className="flex items-center gap-2">
                <Route className="h-4 w-4 text-orange-300" />
                {msg.span4}</span>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 right-0 hidden h-40 w-40 rounded-tl-full border-l border-t border-white/15 bg-white/5 backdrop-blur-sm lg:block" />
      </section>

      {/* INTRO */}
      <section className="px-5 py-20 sm:px-8 md:py-28 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <p className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.2em] text-[#d86b12]">
              <span className="h-px w-8 bg-[#d86b12]" />
              {msg.p2}</p>
            <h2 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              {msg.h21}<br />
              <span className="font-light italic text-[#c97a2b]">
                {msg.span5}</span>
              <br />
              {msg.h22}</h2>
          </div>

          <div>
            <p className="text-lg leading-8 text-stone-600">
              {msg.p3}</p>
            <p className="mt-5 leading-7 text-stone-500">
              {msg.p4}</p>
          </div>
        </div>
      </section>

      {/* CATEGORÍAS */}
      <section className="border-y border-stone-200 bg-white px-5 py-14 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-9 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#d86b12]">
                {msg.p5}</p>
              <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
                {msg.h23}</h2>
            </div>
            <p className="max-w-xl text-sm leading-6 text-stone-500">
              {msg.p6}</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categorias.map((categoria) => {
              const Icon = categoria.icon

              return (
                <Link
                  key={categoria.title}
                  href={categoria.href}
                  className="group rounded-2xl border border-stone-200 bg-[#faf8f4] p-6 transition duration-300 hover:-translate-y-1 hover:border-orange-300 hover:bg-white hover:shadow-xl hover:shadow-stone-900/5"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-[#d86b12] transition group-hover:bg-[#ff7a00] group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold">
                    {categoria.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-stone-500">
                    {categoria.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#c96b19]">
                    {msg.span6}<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* DESTINOS */}
      <section
        id="todos-los-destinos"
        className="scroll-mt-24 px-5 py-20 sm:px-8 md:py-28 lg:px-12"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#d86b12]">
              {msg.p7}</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
              {msg.h24}</h2>
            <p className="mt-5 text-base leading-8 text-stone-500 sm:text-lg">
              {msg.p8}</p>
          </div>

          <div className="space-y-12">
            {destinos.map((destino, index) => {
              const Icon = destino.icon
              const reversed = index % 2 !== 0

              return (
                <article
                  id={destino.id}
                  key={destino.id}
                  className="scroll-mt-28 overflow-hidden rounded-[28px] border border-stone-200 bg-white shadow-sm transition hover:shadow-xl hover:shadow-stone-900/5"
                >
                  <div
                    className={`grid lg:grid-cols-2 ${
                      reversed ? "lg:[&>*:first-child]:order-2" : ""
                    }`}
                  >
                    <div className="relative min-h-[320px] overflow-hidden sm:min-h-[420px] lg:min-h-[560px]">
                      <Image
                        src={destino.image}
                        alt={destino.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover transition duration-700 hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/15" />

                      <div className="absolute left-5 top-5 flex flex-wrap gap-2 sm:left-7 sm:top-7">
                        <span className="rounded-full border border-white/30 bg-black/25 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md">
                          {destino.category}
                        </span>
                      </div>

                      <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8 sm:right-8">
                        <div className="mb-3 flex items-center gap-2 text-sm font-medium text-orange-200">
                          <MapPin className="h-4 w-4" />
                          {destino.subtitle}
                        </div>
                        <h3 className="text-4xl font-semibold text-white sm:text-5xl">
                          {destino.name}
                        </h3>
                        <p className="mt-3 max-w-lg text-sm leading-6 text-white/85 sm:text-base">
                          {destino.intro}
                        </p>
                      </div>
                    </div>

                    <div className="p-6 sm:p-9 lg:p-10">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-[#c96b19]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#c96b19]">
                            {msg.p9}</p>
                          <p className="mt-1 text-sm text-stone-500">
                            {msg.p10}</p>
                        </div>
                      </div>

                      <p className="mt-6 text-sm leading-7 text-stone-600 sm:text-base">
                        {destino.description}
                      </p>

                      <div className="mt-7 grid grid-cols-2 gap-3">
                        <div className="rounded-xl bg-[#faf8f4] p-4">
                          <CalendarDays className="h-5 w-5 text-[#c96b19]" />
                          <p className="mt-3 text-xs text-stone-500">
                            {msg.p11}</p>
                          <p className="mt-1 text-sm font-semibold leading-5">
                            {destino.bestTime}
                          </p>
                        </div>
                        <div className="rounded-xl bg-[#faf8f4] p-4">
                          <Clock3 className="h-5 w-5 text-[#c96b19]" />
                          <p className="mt-3 text-xs text-stone-500">
                            {msg.p12}</p>
                          <p className="mt-1 text-sm font-semibold">
                            {destino.duration}
                          </p>
                        </div>
                      </div>

                      <div className="mt-7">
                        <h4 className="flex items-center gap-2 text-base font-bold">
                          <Sparkles className="h-4 w-4 text-[#d86b12]" />
                          {msg.h41}</h4>
                        <div className="mt-4 grid gap-3 sm:grid-cols-2">
                          {destino.highlights.map((highlight) => (
                            <div
                              key={highlight}
                              className="flex items-start gap-2.5 text-sm leading-5 text-stone-600"
                            >
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#d86b12]" />
                              {highlight}
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-7 border-t border-stone-100 pt-6">
                        <h4 className="flex items-center gap-2 text-base font-bold">
                          <Compass className="h-4 w-4 text-[#d86b12]" />
                          {msg.h42}</h4>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {destino.experiences.map((experience) => (
                            <span
                              key={experience}
                              className="rounded-full border border-stone-200 px-3 py-2 text-xs leading-4 text-stone-600"
                            >
                              {experience}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-7 rounded-2xl border border-orange-100 bg-orange-50/70 p-5">
                        <div className="flex items-start gap-3">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#c96b19]">
                            <Coffee className="h-4 w-4" />
                          </div>
                          <div>
                            <h4 className="font-bold">{msg.h43}</h4>
                            <p className="mt-2 text-sm leading-6 text-stone-600">
                              {destino.food.join(" · ")}
                            </p>
                          </div>
                        </div>
                      </div>

                      <details className="group mt-5 rounded-2xl border border-stone-200">
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-4 text-sm font-bold">
                          {msg.summary1}<span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-stone-100 transition group-open:rotate-45">
                            <ArrowRight className="h-4 w-4" />
                          </span>
                        </summary>

                        <div className="space-y-5 px-4 pb-5">
                          <div>
                            <p className="text-xs font-bold uppercase tracking-wider text-[#c96b19]">
                              {msg.p13}</p>
                            <p className="mt-2 text-sm leading-6 text-stone-600">
                              {destino.tip}
                            </p>
                          </div>

                          <div>
                            <p className="text-xs font-bold uppercase tracking-wider text-[#c96b19]">
                              {msg.p14}</p>
                            <p className="mt-2 text-sm leading-6 text-stone-600">
                              {destino.localTip}
                            </p>
                          </div>

                          <div>
                            <p className="text-xs font-bold uppercase tracking-wider text-[#c96b19]">
                              {msg.p15}</p>
                            <p className="mt-2 text-sm leading-6 text-stone-600">
                              {destino.gettingAround}
                            </p>
                          </div>

                          <div>
                            <p className="text-xs font-bold uppercase tracking-wider text-[#c96b19]">
                              {msg.p16}</p>
                            <div className="mt-3 flex flex-wrap gap-2">
                              {destino.nearby.map((place) => (
                                <span
                                  key={place}
                                  className="rounded-full bg-stone-100 px-3 py-2 text-xs text-stone-600"
                                >
                                  {place}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div>
                            <p className="text-xs font-bold uppercase tracking-wider text-[#c96b19]">
                              {msg.p17}</p>
                            <div className="mt-3 flex flex-wrap gap-2">
                              {destino.idealFor.map((interest) => (
                                <span
                                  key={interest}
                                  className="rounded-full border border-orange-200 px-3 py-2 text-xs text-stone-600"
                                >
                                  {interest}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </details>

                      <Link
                        href="/contacto"
                        className="group mt-7 inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#25221e] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#ff7a00]"
                      >
                        {msg.link3}<ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* GASTRONOMÍA */}
      <section className="bg-[#201d19] px-5 py-20 text-white sm:px-8 md:py-24 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.2em] text-orange-300">
              <Utensils className="h-4 w-4" />
              {msg.p18}</p>
            <h2 className="mt-5 text-4xl font-semibold leading-tight sm:text-5xl">
              {msg.h25}<br />
              <span className="font-light italic text-orange-300">
                {msg.span7}</span>
            </h2>
            <p className="mt-6 leading-8 text-white/65">
              {msg.p19}</p>
            <Link
              href="/actividades"
              className="mt-8 inline-flex items-center gap-3 rounded-full border border-white/20 px-6 py-3.5 text-sm font-semibold transition hover:border-orange-300 hover:bg-white/5"
            >
              {msg.link4}<ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                title: msg.food1,
                description:
                  msg.description21,
                icon: Utensils,
              },
              {
                title: msg.food2,
                description:
                  msg.description22,
                icon: Coffee,
              },
              {
                title: msg.food4,
                description:
                  msg.description23,
                icon: Sparkles,
              },
              {
                title: msg.food9,
                description:
                  msg.description24,
                icon: Heart,
              },
            ].map((item) => {
              const Icon = item.icon

              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition hover:border-orange-300/40 hover:bg-white/[0.07]"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-400/15 text-orange-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-white/60">
                    {item.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* TEMPORADAS */}
      <section className="px-5 py-20 sm:px-8 md:py-24 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#d86b12]">
              {msg.p20}</p>
            <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">
              {msg.h26}</h2>
            <p className="mt-5 leading-7 text-stone-500">
              {msg.p21}</p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {temporadas.map((temporada) => {
              const Icon = temporada.icon

              return (
                <article
                  key={temporada.name}
                  className="rounded-2xl border border-stone-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-[#c96b19]">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="text-xs font-semibold text-stone-400">
                      {temporada.months}
                    </span>
                  </div>
                  <h3 className="mt-6 text-xl font-bold">{temporada.name}</h3>
                  <p className="mt-3 text-sm leading-7 text-stone-500">
                    {temporada.description}
                  </p>
                </article>
              )
            })}
          </div>

          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-orange-200 bg-orange-50 p-5">
            <CircleHelp className="mt-0.5 h-5 w-5 shrink-0 text-[#c96b19]" />
            <p className="text-sm leading-6 text-stone-600">
              {msg.p22}</p>
          </div>
        </div>
      </section>

      {/* CONSEJOS */}
      <section className="border-y border-stone-200 bg-white px-5 py-20 sm:px-8 md:py-24 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#d86b12]">
              {msg.p23}</p>
            <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">
              {msg.h27}</h2>
            <p className="mx-auto mt-5 max-w-2xl leading-7 text-stone-500">
              {msg.p24}</p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {consejos.map((consejo) => {
              const Icon = consejo.icon

              return (
                <article
                  key={consejo.title}
                  className="rounded-2xl border border-stone-200 p-6 transition hover:border-orange-200 hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#25221e] text-orange-300">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold">{consejo.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-stone-500">
                    {consejo.description}
                  </p>
                </article>
              )
            })}
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="flex items-start gap-4 rounded-2xl bg-[#faf8f4] p-5">
              <Sun className="h-5 w-5 shrink-0 text-[#c96b19]" />
              <div>
                <h3 className="font-bold">{msg.h31}</h3>
                <p className="mt-1 text-sm leading-6 text-stone-500">
                  {msg.p25}</p>
              </div>
            </div>
            <div className="flex items-start gap-4 rounded-2xl bg-[#faf8f4] p-5">
              <Wind className="h-5 w-5 shrink-0 text-[#c96b19]" />
              <div>
                <h3 className="font-bold">{msg.h32}</h3>
                <p className="mt-1 text-sm leading-6 text-stone-500">
                  {msg.p26}</p>
              </div>
            </div>
            <div className="flex items-start gap-4 rounded-2xl bg-[#faf8f4] p-5">
              <MapPin className="h-5 w-5 shrink-0 text-[#c96b19]" />
              <div>
                <h3 className="font-bold">{msg.h33}</h3>
                <p className="mt-1 text-sm leading-6 text-stone-500">
                  {msg.p27}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RUTAS */}
      <section
        id="rutas"
        className="scroll-mt-24 px-5 py-20 sm:px-8 md:py-28 lg:px-12"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#d86b12]">
                {msg.p28}</p>
              <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">
                {msg.h28}</h2>
              <p className="mt-5 max-w-2xl leading-7 text-stone-500">
                {msg.p29}</p>
            </div>
            <Link
              href="/tours"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-[#c96b19] transition hover:text-[#a84d0b]"
            >
              {msg.link5}<ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {toursDestacados.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {toursDestacados.map((tour) => (
                <article
                  key={tour.slug}
                  className="group overflow-hidden rounded-2xl border border-stone-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-stone-900/5"
                >
                  <Link
                    href={`/tours/${tour.slug}`}
                    className="block"
                    aria-label={fmt(msg.ariaLabel1, tour.title)}
                  >
                    <div className="relative h-64 overflow-hidden bg-stone-200">
                      <Image
                        src={tour.image}
                        alt={tour.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                      <span className="absolute bottom-5 left-5 rounded-full border border-white/30 bg-black/25 px-3 py-2 text-xs font-semibold text-white backdrop-blur-md">
                        {tour.duration}
                      </span>
                      <div className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white text-stone-900 transition group-hover:bg-[#ff7a00] group-hover:text-white">
                        <ArrowUpRight className="h-5 w-5" />
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#c96b19]">
                        <Route className="h-4 w-4" />
                        {msg.div2}</div>
                      <h3 className="mt-3 text-xl font-bold leading-snug">
                        {tour.title}
                      </h3>
                      <p className="mt-3 line-clamp-3 text-sm leading-6 text-stone-500">
                        {tour.shortDescription}
                      </p>
                      <div className="mt-6 flex items-center justify-between border-t border-stone-100 pt-5">
                        <span className="text-sm font-semibold text-stone-700">
                          {msg.span8}</span>
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-50 text-[#c96b19] transition group-hover:bg-[#ff7a00] group-hover:text-white">
                          <ArrowRight className="h-4 w-4" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-stone-200 bg-white p-8 text-center">
              <Route className="mx-auto h-8 w-8 text-[#c96b19]" />
              <p className="mt-4 font-semibold">
                {msg.p30}</p>
              <Link
                href="/contacto"
                className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#c96b19]"
              >
                {msg.link6}<ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white px-5 py-20 sm:px-8 md:py-24 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.2em] text-[#d86b12]">
              <CircleHelp className="h-4 w-4" />
              {msg.p31}</p>
            <h2 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
              {msg.h29}</h2>
            <p className="mt-5 leading-7 text-stone-500">
              {msg.p32}</p>

            <div className="mt-8 rounded-2xl bg-[#faf8f4] p-6">
              <MessageCircle className="h-6 w-6 text-[#c96b19]" />
              <h3 className="mt-4 font-bold">{msg.h34}</h3>
              <p className="mt-2 text-sm leading-6 text-stone-500">
                {msg.p33}</p>
              <Link
                href="/contacto"
                className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#c96b19]"
              >
                {msg.link7}<ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="space-y-3">
            {preguntas.map((item) => (
              <details
                key={item.question}
                className="group rounded-2xl border border-stone-200 bg-[#faf8f4] transition open:bg-white"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-semibold sm:p-6">
                  <span className="text-sm leading-6 sm:text-base">
                    {item.question}
                  </span>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-stone-200 transition group-open:rotate-45 group-open:border-orange-200 group-open:bg-orange-50">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </summary>
                <div className="px-5 pb-6 sm:px-6">
                  <p className="text-sm leading-7 text-stone-500">
                    {item.answer}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="px-5 py-16 sm:px-8 md:py-24 lg:px-12">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[30px] bg-[#25211d] px-6 py-14 text-center sm:px-12 sm:py-20">
          <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full border border-white/10" />
          <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full border border-white/10" />
          <div className="absolute right-12 top-12 h-28 w-28 rounded-full bg-orange-500/10 blur-3xl" />

          <div className="relative z-10 mx-auto max-w-3xl">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-400/15 text-orange-300">
              <Compass className="h-7 w-7" />
            </div>
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.22em] text-orange-300 sm:text-sm">
              {msg.p34}</p>
            <h2 className="mt-4 text-4xl font-semibold leading-tight text-white sm:text-5xl md:text-6xl">
              {msg.h210}<br />
              <span className="font-light italic text-orange-300">
                {msg.span9}</span>
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/65 sm:text-lg">
              {msg.p35}</p>

            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/contacto"
                className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#ff7a00] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#e66d00]"
              >
                {msg.link8}<ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/tours"
                className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full border border-white/25 px-8 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                {msg.link5}<Route className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs text-white/55 sm:text-sm">
              <span className="flex items-center gap-2">
                <Check className="h-4 w-4 text-orange-300" />
                {msg.span10}</span>
              <span className="flex items-center gap-2">
                <Check className="h-4 w-4 text-orange-300" />
                {msg.span11}</span>
              <span className="flex items-center gap-2">
                <Check className="h-4 w-4 text-orange-300" />
                {msg.span12}</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}


// ===== Textos por idioma (locales/*/pages/destinos.ts) =====
type Messages = typeof messagesEs
const MESSAGES: Record<Locale, Messages> = { es: messagesEs, en: messagesEn }

function buildContent(msg: Messages) {
  
  const destinos = [
    {
      id: "marrakech",
      name: "Marrakech",
      subtitle: msg.subtitle1,
      category: msg.category1,
      image: "/images/marrakech.webp",
      imageAlt: msg.imageAlt1,
      icon: Landmark,
      intro:
        msg.intro1,
      description:
        msg.description1,
      highlights: [
        msg.highlights1,
        msg.highlights2,
        msg.highlights3,
        msg.highlights4,
        msg.highlights5,
        msg.highlights6,
      ],
      experiences: [
        msg.experiences1,
        msg.experiences2,
        msg.experiences3,
        msg.experiences4,
        msg.experiences5,
      ],
      food: [msg.food1, msg.food2, msg.food3, msg.food4, msg.food5],
      bestTime: msg.bestTime1,
      duration: msg.duration1,
      tip: msg.tip1,
      localTip:
        msg.localTip1,
      gettingAround:
        msg.gettingAround1,
      nearby: [msg.nearby1, msg.nearby2, msg.nearby3, msg.nearby4],
      idealFor: [msg.idealFor1, msg.idealFor2, msg.idealFor3, msg.idealFor4],
      color: "from-orange-500/20 to-amber-300/5",
    },
    {
      id: "fez",
      name: "Fez",
      subtitle: msg.subtitle2,
      category: msg.category1,
      image: "/images/fes.webp",
      imageAlt: msg.imageAlt2,
      icon: Landmark,
      intro:
        msg.intro2,
      description:
        msg.description2,
      highlights: [
        msg.highlights7,
        msg.highlights8,
        msg.highlights9,
        msg.highlights10,
        msg.highlights11,
        msg.highlights12,
      ],
      experiences: [
        msg.experiences6,
        msg.experiences7,
        msg.experiences8,
        msg.experiences9,
        msg.experiences10,
      ],
      food: [msg.food5, msg.food2, msg.food6, msg.food1, msg.food7],
      bestTime: msg.bestTime1,
      duration: msg.duration2,
      tip: msg.tip2,
      localTip:
        msg.localTip2,
      gettingAround:
        msg.gettingAround2,
      nearby: [msg.nearby5, msg.nearby6, msg.nearby7, msg.nearby8],
      idealFor: [msg.idealFor5, msg.idealFor6, msg.idealFor1, msg.idealFor7],
      color: "from-amber-500/20 to-yellow-300/5",
    },
    {
      id: "merzouga",
      name: "Merzouga",
      subtitle: msg.subtitle3,
      category: msg.category2,
      image: "/images/merzouga.webp",
      imageAlt: msg.imageAlt3,
      icon: TentTree,
      intro:
        msg.intro3,
      description:
        msg.description3,
      highlights: [
        msg.highlights13,
        msg.highlights14,
        msg.highlights15,
        msg.highlights16,
        msg.highlights17,
        msg.highlights18,
      ],
      experiences: [
        msg.experiences11,
        msg.experiences12,
        msg.experiences13,
        msg.experiences14,
        msg.experiences15,
      ],
      food: [msg.food8, msg.food9, msg.food2, msg.food4, msg.food10],
      bestTime: msg.bestTime2,
      duration: msg.duration3,
      tip: msg.tip3,
      localTip:
        msg.localTip3,
      gettingAround:
        msg.gettingAround3,
      nearby: [msg.nearby9, msg.nearby10, msg.nearby11, msg.nearby12],
      idealFor: [msg.idealFor8, msg.idealFor9, msg.idealFor7, msg.idealFor10],
      color: "from-amber-500/25 to-orange-400/5",
    },
    {
      id: "chefchaouen",
      name: "Chefchaouen",
      subtitle: msg.subtitle4,
      category: msg.category3,
      image: "/excursion/chefchaouen/chefchaouen99.webp",
      imageAlt: msg.imageAlt4,
      icon: Mountain,
      intro:
        msg.intro4,
      description:
        msg.description4,
      highlights: [
        msg.highlights19,
        msg.highlights20,
        msg.highlights21,
        msg.highlights22,
        msg.highlights23,
        msg.highlights24,
      ],
      experiences: [
        msg.experiences16,
        msg.experiences17,
        msg.experiences18,
        msg.experiences19,
        msg.experiences20,
      ],
      food: [msg.food1, msg.food11, msg.food9, msg.food12, msg.food4],
      bestTime: msg.bestTime3,
      duration: msg.duration2,
      tip: msg.tip4,
      localTip:
        msg.localTip4,
      gettingAround:
        msg.gettingAround4,
      nearby: [msg.nearby13, msg.nearby14, msg.nearby15, msg.nearby16],
      idealFor: [msg.idealFor7, msg.idealFor11, msg.idealFor12, msg.idealFor13],
      color: "from-sky-500/20 to-blue-300/5",
    },
    {
      id: "essaouira",
      name: "Essaouira",
      subtitle: msg.subtitle5,
      category: msg.category4,
      image: "/excursion/essaouira/essaouira3.webp",
      imageAlt: msg.imageAlt5,
      icon: Waves,
      intro:
        msg.intro5,
      description:
        msg.description5,
      highlights: [
        msg.highlights25,
        msg.highlights26,
        msg.highlights27,
        msg.highlights28,
        msg.highlights29,
        msg.highlights30,
      ],
      experiences: [
        msg.experiences21,
        msg.experiences22,
        msg.experiences23,
        msg.experiences24,
        msg.experiences25,
      ],
      food: [msg.food13, msg.food14, msg.food15, msg.food1, msg.food4],
      bestTime: msg.bestTime3,
      duration: msg.duration2,
      tip: msg.tip5,
      localTip:
        msg.localTip5,
      gettingAround:
        msg.gettingAround5,
      nearby: [msg.nearby17, msg.nearby18, msg.nearby19, msg.nearby20],
      idealFor: [msg.idealFor14, msg.idealFor2, msg.idealFor15, msg.idealFor16],
      color: "from-cyan-500/20 to-teal-300/5",
    },
    {
      id: "ouarzazate",
      name: "Ouarzazate",
      subtitle: msg.subtitle6,
      category: msg.category2,
      image: "/excursion/Ouarzazate/ouarzazate6.webp",
      imageAlt: msg.imageAlt6,
      icon: Camera,
      intro:
        msg.intro6,
      description:
        msg.description6,
      highlights: [
        msg.highlights31,
        msg.highlights32,
        msg.highlights33,
        msg.highlights34,
        msg.highlights35,
        msg.highlights36,
      ],
      experiences: [
        msg.experiences26,
        msg.experiences27,
        msg.experiences28,
        msg.experiences29,
        msg.experiences30,
      ],
      food: [msg.food1, msg.food2, msg.food9, msg.food16, msg.food4],
      bestTime: msg.bestTime1,
      duration: msg.duration2,
      tip: msg.tip6,
      localTip:
        msg.localTip6,
      gettingAround:
        msg.gettingAround6,
      nearby: [msg.nearby4, msg.nearby21, msg.highlights34, msg.nearby22],
      idealFor: [msg.idealFor5, msg.idealFor17, msg.idealFor7, msg.idealFor18],
      color: "from-red-500/20 to-orange-300/5",
    },
    {
      id: "rabat",
      name: "Rabat",
      subtitle: msg.subtitle7,
      category: msg.category1,
      image: "/images/marrakech.webp",
      imageAlt: msg.imageAlt7,
      icon: Landmark,
      intro:
        msg.intro7,
      description:
        msg.description7,
      highlights: [
        msg.highlights37,
        msg.highlights38,
        msg.highlights39,
        msg.highlights40,
        msg.highlights41,
        msg.highlights42,
      ],
      experiences: [
        msg.experiences31,
        msg.experiences32,
        msg.experiences33,
        msg.experiences34,
        msg.experiences35,
      ],
      food: [msg.food1, msg.food2, msg.food17, msg.food5, msg.food4],
      bestTime: msg.bestTime4,
      duration: msg.duration2,
      tip: msg.tip7,
      localTip:
        msg.localTip7,
      gettingAround:
        msg.gettingAround7,
      nearby: [msg.nearby23, msg.nearby24, msg.nearby25, msg.nearby19],
      idealFor: [msg.idealFor19, msg.idealFor20, msg.idealFor21, msg.idealFor22],
      color: "from-emerald-500/20 to-teal-300/5",
    },
    {
      id: "dades",
      name: msg.highlights43,
      subtitle: msg.subtitle8,
      category: msg.category3,
      image: "/excursion/Ouarzazate/ouarzazate6.webp",
      imageAlt: msg.imageAlt8,
      icon: Mountain,
      intro:
        msg.intro8,
      description:
        msg.description8,
      highlights: [
        msg.highlights43,
        msg.highlights44,
        msg.highlights45,
        msg.highlights46,
        msg.highlights47,
        msg.highlights48,
      ],
      experiences: [
        msg.experiences36,
        msg.experiences37,
        msg.experiences38,
        msg.experiences39,
        msg.experiences40,
      ],
      food: [msg.food1, msg.food2, msg.food9, msg.food18, msg.food4],
      bestTime: msg.bestTime1,
      duration: msg.duration2,
      tip: msg.tip8,
      localTip:
        msg.localTip8,
      gettingAround:
        msg.gettingAround8,
      nearby: [msg.nearby26, msg.nearby22, msg.nearby27, msg.nearby12],
      idealFor: [msg.idealFor9, msg.highlights44, msg.idealFor7, msg.idealFor23],
      color: "from-stone-500/20 to-amber-300/5",
    },
  ]
  
  
  const categorias = [
    {
      title: msg.category1,
      description: msg.description9,
      icon: Landmark,
      href: "#marrakech",
    },
    {
      title: msg.category2,
      description: msg.description10,
      icon: TentTree,
      href: "#merzouga",
    },
    {
      title: msg.category3,
      description: msg.description11,
      icon: Mountain,
      href: "#chefchaouen",
    },
    {
      title: msg.category4,
      description: msg.description12,
      icon: Waves,
      href: "#essaouira",
    },
  ]
  
  
  const temporadas = [
    {
      name: msg.litName1,
      months: msg.months1,
      description:
        msg.description13,
      icon: Sun,
    },
    {
      name: msg.litName2,
      months: msg.months2,
      description:
        msg.description14,
      icon: Palmtree,
    },
    {
      name: msg.litName3,
      months: msg.months3,
      description:
        msg.description15,
      icon: Wind,
    },
    {
      name: msg.litName4,
      months: msg.months4,
      description:
        msg.description16,
      icon: Mountain,
    },
  ]
  
  
  const consejos = [
    {
      icon: Backpack,
      title: msg.title1,
      description:
        msg.description17,
    },
    {
      icon: Car,
      title: msg.title2,
      description:
        msg.description18,
    },
    {
      icon: Languages,
      title: msg.title3,
      description:
        msg.description19,
    },
    {
      icon: ShieldCheck,
      title: msg.title4,
      description:
        msg.description20,
    },
  ]
  
  
  const preguntas = [
    {
      question: msg.question1,
      answer:
        msg.answer1,
    },
    {
      question: msg.question2,
      answer:
        msg.answer2,
    },
    {
      question: msg.question3,
      answer:
        msg.answer3,
    },
    {
      question: msg.question4,
      answer:
        msg.answer4,
    },
    {
      question: msg.question5,
      answer:
        msg.answer5,
    },
  ]

  return { destinos, categorias, temporadas, consejos, preguntas }
}
type Content = ReturnType<typeof buildContent>
const CONTENT: Record<Locale, Content> = { es: buildContent(MESSAGES.es), en: buildContent(MESSAGES.en) }
