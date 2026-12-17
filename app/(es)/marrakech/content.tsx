"use client"

import { ToursGrid } from "@/components/tours-grid"
import Image from "next/image"
import Link from "@/components/localized-link"
import { Shield, Heart, Star, Compass, Users, Award, ArrowRight } from "lucide-react"
import { useLocale, type Locale } from "@/lib/i18n"
import { es as messagesEs } from "@/locales/es/pages/marrakech"
import { en as messagesEn } from "@/locales/en/pages/marrakech"

export default function AboutPage() {
  const __locale = useLocale()
  const msg = MESSAGES[__locale]
  const { services } = CONTENT[__locale]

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
            {msg.p1}</p>
          <h1 className="mb-4 text-4xl font-bold text-[#fff] lg:text-5xl text-balance">
            {msg.h11}</h1>
          <p className="text-base text-[#fff]/80 lg:text-lg">
            {msg.p2}</p>
        </div>
      </section>

      {/* Nuestra Historia */}
      <section className="bg-background py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                {msg.p3}</p>
              <h2 className="mb-6 text-3xl font-bold text-foreground lg:text-4xl text-balance">
                {msg.h21}</h2>
              <div className="flex flex-col gap-4 text-base leading-relaxed text-muted-foreground">
                <p>
                  {msg.p4}</p>
                <p>
                {msg.p5}</p>
                <p>
                  {msg.p6}</p>
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
              <Image
                src="/tourpic/merzouga.webp"
                alt={msg.alt1}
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
            {msg.p7}</p>
          <h2 className="mb-6 text-3xl font-bold text-foreground lg:text-4xl text-balance">
            {msg.h22}</h2>
          <p className="text-base leading-relaxed text-muted-foreground lg:text-lg">
            {msg.p8}</p>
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
                alt={msg.alt2}
                fill
                className="object-cover"
              />
            </div>
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                {msg.p9}</p>
              <h2 className="mb-6 text-3xl font-bold text-foreground lg:text-4xl text-balance">
                {msg.h23}</h2>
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
                {msg.link1}{" "}<ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Por Qué Viajar Con Nosotros */}
      <section className="bg-primary py-20 lg:py-28">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="mb-6 text-3xl font-bold text-primary-foreground lg:text-4xl text-balance">
            {msg.h24}</h2>
          <p className="mb-8 text-base leading-relaxed text-primary-foreground/80 lg:text-lg">
            {msg.p10}</p>
          <Link
            href="/contacto"
            className="inline-flex items-center gap-2 rounded-full bg-background px-8 py-3 text-sm font-semibold text-foreground transition-opacity hover:opacity-90"
          >
            {msg.link2}{" "}<ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  )
}


// ===== Textos por idioma (locales/*/pages/marrakech.ts) =====
type Messages = typeof messagesEs
const MESSAGES: Record<Locale, Messages> = { es: messagesEs, en: messagesEn }

function buildContent(msg: Messages) {
  
  
  const services = [
    msg.services1,
    msg.services2,
    msg.services3,
    msg.services4,
    msg.services5,
    msg.services6,
    msg.services7,
    msg.services8,
  ]

  return { services }
}
type Content = ReturnType<typeof buildContent>
const CONTENT: Record<Locale, Content> = { es: buildContent(MESSAGES.es), en: buildContent(MESSAGES.en) }
