
"use client"

import { useMemo, useState } from "react"
import Link from "@/components/localized-link"
import {
  MapPin,
  Clock3,
  Star,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  Search,
  Users,
  ShieldCheck,
  Heart,
  Sparkles,
  Mountain,
  Compass,
  Camera,
  Sun,
  CalendarDays,
  MessageCircle,
  CircleHelp,
  Wind,
  Waves,
  Utensils,
  Tent,
  Route,
  Bike,
  Coffee,
  X,
  ArrowUpRight,
  BadgeCheck,
  Info,
  Footprints,
  CarFront,
  Moon,
  Trees,
  Globe,
} from "lucide-react"

import type { LucideIcon } from "lucide-react"
import { useLocale, fmt, type Locale } from "@/lib/i18n"
import { es as messagesEs } from "@/locales/es/pages/actividades"
import { en as messagesEn } from "@/locales/en/pages/actividades"

// =====================================================
// CONFIGURACIA“N
// =====================================================

const WHATSAPP_NUMBER = "212682986510"

type Category = "aventura" | "cultura" | "relax" | "naturaleza"
type Difficulty = "Facil" | "Moderado" | "Avanzado" | "Extremo"
type Badge = "popular" | "nuevo" | "oferta"

type Activity = {
  id: string
  title: string
  location: string
  duration: string
  rating: string
  reviews: number
  image: string
  category: Category
  difficulty: Difficulty
  badge?: Badge
  icon: LucideIcon
  description: string
  longDescription: string
  includes: string[]
  whatToBring: string[]
  meetingPoint: string
  cancellation: string
  idealFor: string
  practicalInfo: string[]
}

function SectionLabel({
  children,
  dark = false,
}: {
  children: React.ReactNode
  dark?: boolean
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[11px] font-bold uppercase tracking-[0.22em] ${
        dark
          ? "border-amber-300/20 bg-amber-300/10 text-amber-300"
          : "border-amber-700/15 bg-amber-700/[0.06] text-amber-800"
      }`}
    >
      <Sparkles size={14} />
      {children}
    </span>
  )
}

// =====================================================
// PAGINA PRINCIPAL
// =====================================================

export default function ActividadesPage() {
  const __locale = useLocale()
  const { Hero, TrustSection, ActivitiesSection, ToursSection, LocalExperienceSection, FaqSection, CTASection } = CONTENT[__locale]

  return (
    <main className="min-h-screen overflow-x-clip bg-white text-stone-900">
      <Hero />
      <TrustSection />
      <ActivitiesSection />
      <ToursSection />
      <LocalExperienceSection />
      <FaqSection />
      <CTASection />
    </main>
  )
}



// ===== Textos por idioma (locales/*/pages/actividades.ts) =====
type Messages = typeof messagesEs
const MESSAGES: Record<Locale, Messages> = { es: messagesEs, en: messagesEn }

function buildContent(msg: Messages) {
  function difficultyLabel(d: Difficulty): string {
    return { Facil: msg.difficulty2, Moderado: msg.difficulty1, Avanzado: msg.difficulty3, Extremo: msg.difficulty4 }[d]
  }

  
  const ACTIVIDADES: Activity[] = [
    {
      id: "quad-marrakech",
      title: msg.title1,
      location: msg.location1,
      duration: msg.duration1,
      rating: "4.9",
      reviews: 342,
      image: "/images/quad.webp",
      category: "aventura",
      difficulty: "Moderado",
      badge: "popular",
      icon: Bike,
      description:
        msg.description1,
      longDescription:
        msg.longDescription1,
      includes: [
        msg.includes1,
        msg.includes2,
        msg.includes3,
        msg.includes4,
        msg.includes5,
        msg.includes6,
      ],
      whatToBring: [
        msg.whatToBring1,
        msg.whatToBring2,
        msg.whatToBring3,
        msg.whatToBring4,
        msg.whatToBring5,
      ],
      meetingPoint: msg.meetingPoint1,
      cancellation:
        msg.cancellation1,
      idealFor: msg.idealFor1,
      practicalInfo: [
        msg.practicalInfo1,
        msg.practicalInfo2,
        msg.practicalInfo3,
      ],
    },
    {
      id: "camello-marrakech",
      title: msg.title2,
      location: msg.location2,
      duration: msg.duration2,
      rating: "4.8",
      reviews: 521,
      image: "/images/cml.webp",
      category: "cultura",
      difficulty: "Facil",
      badge: "popular",
      icon: Compass,
      description:
        msg.description2,
      longDescription:
        msg.longDescription2,
      includes: [
        msg.includes7,
        msg.includes8,
        msg.includes9,
        msg.includes10,
        msg.includes11,
        msg.includes12,
      ],
      whatToBring: [
        msg.whatToBring1,
        msg.whatToBring2,
        msg.whatToBring3,
        msg.whatToBring6,
      ],
      meetingPoint: msg.meetingPoint2,
      cancellation:
        msg.cancellation2,
      idealFor: msg.idealFor2,
      practicalInfo: [
        msg.practicalInfo4,
        msg.practicalInfo5,
        msg.practicalInfo6,
      ],
    },
    {
      id: "globo-marrakech",
      title: msg.title3,
      location: msg.location3,
      duration: msg.duration3,
      rating: "5.0",
      reviews: 189,
      image: "/images/GLOBO.webp",
      category: "aventura",
      difficulty: "Facil",
      badge: "oferta",
      icon: Wind,
      description:
        msg.description3,
      longDescription:
        msg.longDescription3,
      includes: [
        msg.includes13,
        msg.includes14,
        msg.includes15,
        msg.includes16,
        msg.includes17,
        msg.includes18,
      ],
      whatToBring: [
        msg.whatToBring7,
        msg.whatToBring8,
        msg.whatToBring9,
        msg.whatToBring10,
      ],
      meetingPoint: msg.meetingPoint3,
      cancellation:
        msg.cancellation3,
      idealFor: msg.idealFor3,
      practicalInfo: [
        msg.practicalInfo7,
        msg.practicalInfo8,
        msg.practicalInfo9,
      ],
    },
    {
      id: "cocina-fez",
      title: msg.title4,
      location: msg.location4,
      duration: msg.duration4,
      rating: "4.9",
      reviews: 267,
      image: "/images/COSINA FES.webp",
      category: "cultura",
      difficulty: "Facil",
      icon: Utensils,
      description:
        msg.description4,
      longDescription:
        msg.longDescription4,
      includes: [
        msg.includes19,
        msg.includes20,
        msg.includes21,
        msg.includes22,
        msg.includes23,
        msg.includes24,
      ],
      whatToBring: [
        msg.whatToBring1,
        msg.whatToBring11,
        msg.whatToBring12,
      ],
      meetingPoint: msg.meetingPoint4,
      cancellation:
        msg.cancellation4,
      idealFor: msg.idealFor4,
      practicalInfo: [
        msg.practicalInfo10,
        msg.practicalInfo11,
        msg.practicalInfo12,
      ],
    },
    {
      id: "surf-essaouira",
      title: msg.title5,
      location: msg.location5,
      duration: msg.duration5,
      rating: "4.7",
      reviews: 198,
      image: "/images/ESA SURF.webp",
      category: "aventura",
      difficulty: "Moderado",
      badge: "nuevo",
      icon: Waves,
      description:
        msg.description5,
      longDescription:
        msg.longDescription5,
      includes: [
        msg.includes25,
        msg.includes26,
        msg.includes27,
        msg.includes28,
        msg.includes29,
        msg.includes30,
      ],
      whatToBring: [
        msg.whatToBring13,
        msg.whatToBring14,
        msg.whatToBring3,
        msg.whatToBring10,
        msg.whatToBring15,
      ],
      meetingPoint: msg.meetingPoint5,
      cancellation:
        msg.cancellation5,
      idealFor: msg.idealFor5,
      practicalInfo: [
        msg.practicalInfo13,
        msg.practicalInfo14,
        msg.practicalInfo15,
      ],
    },
    {
      id: "senderismo-atlas",
      title: msg.title6,
      location: msg.location6,
      duration: msg.duration6,
      rating: "4.9",
      reviews: 412,
      image: "/images/ATLAS.webp",
      category: "naturaleza",
      difficulty: "Moderado",
      icon: Footprints,
      description:
        msg.description6,
      longDescription:
        msg.longDescription6,
      includes: [
        msg.includes31,
        msg.includes32,
        msg.includes33,
        msg.includes34,
        msg.includes35,
        msg.includes36,
      ],
      whatToBring: [
        msg.whatToBring16,
        msg.whatToBring17,
        msg.whatToBring3,
        msg.whatToBring10,
        msg.whatToBring18,
      ],
      meetingPoint: msg.meetingPoint6,
      cancellation:
        msg.cancellation6,
      idealFor: msg.idealFor6,
      practicalInfo: [
        msg.practicalInfo16,
        msg.practicalInfo17,
        msg.practicalInfo18,
      ],
    },
    {
      id: "spa-marrakech",
      title: msg.title7,
      location: msg.location7,
      duration: msg.duration5,
      rating: "4.8",
      reviews: 634,
      image: "/images/SPA.webp",
      category: "relax",
      difficulty: "Facil",
      badge: "popular",
      icon: Heart,
      description:
        msg.description7,
      longDescription:
        msg.longDescription7,
      includes: [
        msg.includes37,
        msg.includes38,
        msg.includes39,
        msg.includes40,
        msg.includes41,
        msg.includes42,
      ],
      whatToBring: [
        msg.whatToBring1,
        msg.whatToBring19,
        msg.whatToBring20,
      ],
      meetingPoint: msg.meetingPoint7,
      cancellation:
        msg.cancellation7,
      idealFor: msg.idealFor7,
      practicalInfo: [
        msg.practicalInfo19,
        msg.practicalInfo20,
        msg.practicalInfo21,
      ],
    },
    {
      id: "buggy-agafay",
      title: msg.title8,
      location: msg.location8,
      duration: msg.duration4,
      rating: "5.0",
      reviews: 287,
      image: "/images/buggy.webp",
      category: "aventura",
      difficulty: "Avanzado",
      badge: "popular",
      icon: CarFront,
      description:
        msg.description8,
      longDescription:
        msg.longDescription8,
      includes: [
        msg.includes43,
        msg.includes44,
        msg.includes45,
        msg.includes46,
        msg.includes47,
        msg.includes48,
      ],
      whatToBring: [
        msg.whatToBring21,
        msg.whatToBring2,
        msg.whatToBring22,
        msg.whatToBring4,
        msg.whatToBring3,
      ],
      meetingPoint: msg.meetingPoint8,
      cancellation:
        msg.cancellation8,
      idealFor: msg.idealFor8,
      practicalInfo: [
        msg.practicalInfo22,
        msg.practicalInfo23,
        msg.practicalInfo24,
      ],
    },
    {
      id: "quad-merzouga",
      title: msg.title9,
      location: msg.location9,
      duration: msg.duration1,
      rating: "5.0",
      reviews: 156,
      image: "/images/merzouga-buggy.webp",
      category: "aventura",
      difficulty: "Moderado",
      icon: Bike,
      description:
        msg.description9,
      longDescription:
        msg.longDescription9,
      includes: [
        msg.includes49,
        msg.includes50,
        msg.includes51,
        msg.includes52,
        msg.includes53,
        msg.includes54,
      ],
      whatToBring: [
        msg.whatToBring1,
        msg.whatToBring2,
        msg.whatToBring23,
        msg.whatToBring4,
        msg.whatToBring3,
      ],
      meetingPoint: msg.meetingPoint9,
      cancellation:
        msg.cancellation9,
      idealFor: msg.idealFor9,
      practicalInfo: [
        msg.practicalInfo25,
        msg.practicalInfo26,
        msg.practicalInfo27,
      ],
    },
    {
      id: "picnic-agafay",
      title: msg.title10,
      location: msg.location8,
      duration: msg.duration7,
      rating: "4.9",
      reviews: 203,
      image: "/images/alnif-picnic.webp",
      category: "relax",
      difficulty: "Facil",
      badge: "nuevo",
      icon: Coffee,
      description:
        msg.description10,
      longDescription:
        msg.longDescription10,
      includes: [
        msg.includes55,
        msg.includes56,
        msg.includes57,
        msg.includes34,
        msg.includes58,
        msg.includes59,
      ],
      whatToBring: [
        msg.whatToBring1,
        msg.whatToBring9,
        msg.whatToBring3,
        msg.whatToBring24,
      ],
      meetingPoint: msg.meetingPoint10,
      cancellation:
        msg.cancellation10,
      idealFor: msg.idealFor10,
      practicalInfo: [
        msg.practicalInfo28,
        msg.practicalInfo29,
        msg.practicalInfo30,
      ],
    },
  ]
  
  
  // =====================================================
  // TOURS DE VARIOS DAAS
  // =====================================================
  
  const TOURS = [
    {
      title: msg.title11,
      subtitle: msg.subtitle1,
      duration: msg.duration8,
      image: "/tourpic/merzouga.webp",
      icon: Tent,
      highlights: [msg.highlights1, msg.highlights2, msg.highlights3],
      description:
        msg.description11,
      href: "/tours/marrakech-to-fes-via-merzouga-3-days",
    },
    {
      title: msg.title12,
      subtitle: msg.subtitle2,
      duration: msg.duration9,
      image: "/tourpic/mhamid.webp",
      icon: Mountain,
      highlights: [msg.highlights4, msg.highlights5, msg.highlights6],
      description:
        msg.description12,
      href: "/tours/marrakech-to-mhamid-el-ghizlane-4-days",
    },
    {
      title: msg.title13,
      subtitle: msg.subtitle3,
      duration: msg.duration10,
      image: "/tourpic/costaatlantica.webp",
      icon: Waves,
      highlights: [msg.highlights7, msg.highlights8, msg.highlights9],
      description:
        msg.description13,
      href: "/tours/LA-GRAN-RUTA-ATLANTICA-DE-MARRUECOS",
    },
    {
      title: msg.title14,
      subtitle: msg.subtitle4,
      duration: msg.duration8,
      image: "/tourpic/fes.webp",
      icon: Route,
      highlights: [msg.location4, msg.highlights10, msg.highlights11],
      description:
        msg.description14,
      href: "/tours/fes-to-marrakech-via-sahara-3-days",
    },
    {
      title: msg.title15,
      subtitle: msg.subtitle5,
      duration: msg.duration9,
      image: "/tourpic/casablanca.webp",
      icon: Compass,
      highlights: [msg.highlights12, msg.highlights13, msg.highlights14],
      description:
        msg.description15,
      href: "/tours/casablanca-a-desierto-4-dias",
    },
    {
      title: msg.title16,
      subtitle: msg.subtitle6,
      duration: msg.duration11,
      image: "/tourpic/tangier.webp",
      icon: Globe,
      highlights: [msg.highlights15, msg.highlights16, msg.highlights17],
      description:
        msg.description16,
      href: "/tours/tanger-a-marrakech-via-merzouga-5-dias",
    },
  ]
  
  
  const CATEGORIES: {
    id: "all" | Category
    label: string
    icon: LucideIcon
  }[] = [
    { id: "all", label: msg.label1, icon: Sparkles },
    { id: "aventura", label: msg.label2, icon: Bike },
    { id: "cultura", label: msg.label3, icon: Globe },
    { id: "relax", label: msg.label4, icon: Heart },
    { id: "naturaleza", label: msg.label5, icon: Trees },
  ]
  
  
  const FAQS = [
    {
      q: msg.q1,
      a: msg.a1,
    },
    {
      q: msg.q2,
      a: msg.a2,
    },
    {
      q: msg.q3,
      a: msg.a3,
    },
    {
      q: msg.q4,
      a: msg.a4,
    },
    {
      q: msg.q5,
      a: msg.a5,
    },
    {
      q: msg.q6,
      a: msg.a6,
    },
  ]
  
  
  function makeWhatsAppUrl(activity: Activity) {
    const message = [
      msg.text1,
      ``,
      fmt(msg.text2, activity.title),
      fmt(msg.text3, activity.location),
      fmt(msg.text4, activity.duration),
      msg.text5, 
      ``,
      msg.text6,
      msg.text7,
      msg.text8,
      ``,
      msg.text9,
    ].join("\n")
  
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
  }
  
  
  function makeTourWhatsAppUrl(title: string) {
    const message = [
      msg.text10,
      "",
      fmt(msg.text11, title),
      msg.text12,
      msg.text13,
      msg.text14,
      "",
      msg.text15,
    ].join("\n")
  
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
  }
  
  
  // =====================================================
  // HERO
  // =====================================================
  
  function Hero() {
    return (
      <section className="relative isolate flex min-h-[680px] items-center overflow-hidden bg-[#211a14] pt-28 sm:min-h-[760px]">
        <img
          src="/images/hero.webp"
          alt={msg.alt1}
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
  
        <div className="absolute inset-0 bg-gradient-to-r from-[#19130f]/95 via-[#21180f]/70 to-[#21180f]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#19130f] via-transparent to-black/20" />
  
        <div className="relative mx-auto w-full max-w-7xl px-5 pb-24 pt-14 sm:px-8 lg:px-12">
          <div className="max-w-4xl">
            <SectionLabel dark>{msg.sectionLabel1}</SectionLabel>
  
            <h1 className="mt-8 font-serif text-5xl font-normal leading-[1.08] tracking-tight text-white sm:text-7xl lg:text-[92px]">
              {msg.h11}<br />
              <span className="italic text-[#e8bd7a]">{msg.span1}</span>
            </h1>
  
            <p className="mt-7 max-w-2xl text-base leading-8 text-white/75 sm:text-lg">
              {msg.p1}</p>
  
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#actividades"
                className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#d7a45e] px-7 py-4 text-sm font-bold text-[#21180f] transition hover:bg-[#edc68f]"
              >
                {msg.a7}<ArrowRight size={18} />
              </a>
  
              <a
                href="#tours"
                className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full border border-white/30 bg-white/[0.06] px-7 py-4 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/15"
              >
                {msg.a8}<Compass size={18} />
              </a>
            </div>
  
            <div className="mt-12 grid max-w-2xl grid-cols-2 gap-x-6 gap-y-5 border-t border-white/20 pt-7 sm:grid-cols-4">
              {[
                { icon: Mountain, label: msg.label5, sub: msg.sub1 },
                { icon: Bike, label: msg.label2, sub: msg.sub2 },
                { icon: Coffee, label: msg.label3, sub: msg.sub3 },
                { icon: Route, label: msg.label6, sub: msg.sub4 },
              ].map((item) => {
                const Icon = item.icon
  
                return (
                  <div key={item.label} className="flex items-start gap-3">
                    <Icon className="mt-1 shrink-0 text-[#e8bd7a]" size={20} />
                    <div>
                      <p className="text-sm font-semibold text-white">
                        {item.label}
                      </p>
                      <p className="mt-1 text-xs leading-5 text-white/55">
                        {item.sub}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
  
        <div className="pointer-events-none absolute bottom-0 right-0 hidden h-72 w-72 translate-x-1/4 translate-y-1/4 rounded-full border border-white/10 lg:block" />
      </section>
    )
  }
  
  
  // =====================================================
  // BARRA DE CONFIANZA
  // =====================================================
  
  function TrustSection() {
    const items = [
      {
        icon: Compass,
        title: msg.title17,
        description: msg.description17,
      },
      {
        icon: MessageCircle,
        title: msg.title18,
        description: msg.description18,
      },
      {
        icon: Route,
        title: msg.title19,
        description: msg.description19,
      },
      {
        icon: ShieldCheck,
        title: msg.title20,
        description: msg.description20,
      },
    ]
  
    return (
      <section className="relative z-10 border-b border-stone-200 bg-[#fbf8f2]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-stone-200 px-5 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:px-8">
          {items.map((item, i) => {
            const Icon = item.icon
  
            return (
              <div
                key={item.title}
                className={`flex items-center gap-4 py-6 sm:px-5 ${
                  i >= 2 ? "lg:border-l lg:border-stone-200" : ""
                }`}
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-amber-900/10 bg-white text-amber-800">
                  <Icon size={22} />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-stone-900">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-xs leading-5 text-stone-500">
                    {item.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </section>
    )
  }
  
  
  // =====================================================
  // TARJETA DE ACTIVIDAD
  // =====================================================
  
  function ActivityCard({
    activity,
    index,
    isOpen,
    onToggle,
  }: {
    activity: Activity
    index: number
    isOpen: boolean
    onToggle: () => void
  }) {
    const [liked, setLiked] = useState(false)
    const Icon = activity.icon
  
    const difficultyStyles: Record<Difficulty, string> = {
      Facil: "bg-emerald-50 text-emerald-800",
      Moderado: "bg-amber-50 text-amber-900",
      Avanzado: "bg-orange-50 text-orange-800",
      Extremo: "bg-rose-50 text-rose-800",
    }
  
    const badgeStyles: Record<Badge, string> = {
      popular: "bg-[#33251a] text-white",
      nuevo: "bg-[#e9dfcc] text-[#443421]",
      oferta: "bg-[#c99650] text-[#20160c]",
    }
  
    const badgeLabels: Record<Badge, string> = {
      popular: msg.popular1,
      nuevo: msg.nuevo1,
      oferta: msg.oferta1,
    }
  
    return (
      <article
        className="group flex min-w-0 flex-col overflow-hidden rounded-[26px] border border-stone-200/80 bg-white shadow-[0_10px_35px_-25px_rgba(45,31,19,0.28)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_25px_60px_-30px_rgba(45,31,19,0.35)]"
        style={{ animation: fmt(msg.animation1, Math.min(index, 8) * 0.04) }}
      >
        <div className="relative h-[260px] overflow-hidden sm:h-[310px]">
          <img
            src={activity.image}
            alt={activity.title}
            loading="lazy"
            className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.06]"
          />
  
          <div className="absolute inset-0 bg-gradient-to-t from-[#1c140e]/90 via-[#1c140e]/15 to-black/10" />
  
          <div className="absolute left-4 top-4 flex max-w-[75%] flex-wrap gap-2">
            {activity.badge && (
              <span
                className={`rounded-full px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider ${badgeStyles[activity.badge]}`}
              >
                {badgeLabels[activity.badge]}
              </span>
            )}
  
            <span
              className={`rounded-full px-3 py-1.5 text-[10px] font-bold ${difficultyStyles[activity.difficulty]}`}
            >
              {difficultyLabel(activity.difficulty)}
            </span>
          </div>
  
          <button
            type="button"
            aria-label={liked ? msg.ariaLabel1 : msg.ariaLabel2}
            aria-pressed={liked}
            onClick={() => setLiked((value) => !value)}
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-stone-800 shadow-lg transition hover:scale-105"
          >
            <Heart
              size={18}
              className={liked ? "fill-rose-500 text-rose-500" : ""}
            />
          </button>
  
          <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
            <div className="mb-2 flex items-center gap-2 text-xs font-medium text-white/80">
              <MapPin size={14} className="text-[#e8bd7a]" />
              {activity.location}
            </div>
  
            <h3 className="font-serif text-3xl leading-tight text-white sm:text-4xl">
              {activity.title}
            </h3>
  
            <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
              <div className="flex items-center gap-2 text-sm text-white/80">
                <Clock3 size={15} className="text-[#e8bd7a]" />
                {activity.duration}
              </div>
  
            </div>
          </div>
        </div>
  
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-stone-50 px-3 py-2 text-xs font-semibold text-stone-700">
              <Icon size={15} className="text-amber-800" />
              {activity.category === "aventura"
                ? msg.label2
                : activity.category === "cultura"
                  ? msg.label3
                  : activity.category === "relax"
                    ? msg.label4
                    : msg.label5}
            </span>
  
            <span className="inline-flex items-center gap-1.5 rounded-full bg-stone-50 px-3 py-2 text-xs text-stone-600">
              <Star size={14} className="fill-amber-500 text-amber-500" />
              <strong className="text-stone-900">{activity.rating}</strong>
              <span>({activity.reviews})</span>
            </span>
          </div>
  
          <p className="text-sm leading-7 text-stone-600">
            {activity.description}
          </p>
  
          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-stone-100 bg-[#faf8f4] p-3">
              <MapPin size={17} className="mb-2 text-amber-800" />
              <p className="text-[10px] uppercase tracking-wider text-stone-500">
                {msg.p2}</p>
              <p className="mt-1 text-xs font-semibold leading-5 text-stone-800">
                {activity.location}
              </p>
            </div>
  
            <div className="rounded-2xl border border-stone-100 bg-[#faf8f4] p-3">
              <CalendarDays size={17} className="mb-2 text-amber-800" />
              <p className="text-[10px] uppercase tracking-wider text-stone-500">
                {msg.p3}</p>
              <p className="mt-1 text-xs font-semibold leading-5 text-stone-800">
                {msg.p4}</p>
            </div>
          </div>
  
          <div className="mt-5 flex flex-wrap gap-2">
            {activity.includes.slice(0, 3).map((item) => (
              <span
                key={item}
                className="inline-flex items-start gap-1.5 text-xs leading-5 text-stone-600"
              >
                <CheckCircle2
                  size={14}
                  className="mt-0.5 shrink-0 text-emerald-700"
                />
                {item}
              </span>
            ))}
          </div>
  
          <div className="mt-auto pt-6">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={onToggle}
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-stone-200 px-4 py-3 text-sm font-bold text-stone-800 transition hover:border-amber-700/40 hover:bg-[#faf7f0]"
            >
              {isOpen ? msg.text16 : msg.text17}
              {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </button>
  
            {isOpen && (
              <div className="mt-5 space-y-6 border-t border-stone-200 pt-5">
                <div>
                  <h4 className="mb-2 flex items-center gap-2 text-sm font-bold text-stone-900">
                    <Info size={17} className="text-amber-800" />
                    {msg.h41}</h4>
                  <p className="text-sm leading-7 text-stone-600">
                    {activity.longDescription}
                  </p>
                </div>
  
                <div>
                  <h4 className="mb-3 flex items-center gap-2 text-sm font-bold text-stone-900">
                    <CheckCircle2 size={17} className="text-emerald-700" />
                    {msg.h42}</h4>
                  <ul className="space-y-2">
                    {activity.includes.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm leading-6 text-stone-600"
                      >
                        <CheckCircle2
                          size={15}
                          className="mt-1 shrink-0 text-emerald-700"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 rounded-xl bg-amber-50 p-3 text-xs leading-6 text-amber-950">
                    {msg.p5}</p>
                </div>
  
                <div>
                  <h4 className="mb-3 flex items-center gap-2 text-sm font-bold text-stone-900">
                    <Camera size={17} className="text-amber-800" />
                    {msg.h43}</h4>
                  <div className="flex flex-wrap gap-2">
                    {activity.whatToBring.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-stone-200 bg-white px-3 py-2 text-xs text-stone-700"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
  
                <div className="rounded-2xl bg-[#f8f5ef] p-4">
                  <h4 className="mb-2 text-sm font-bold text-stone-900">
                    {msg.h44}</h4>
                  <p className="text-sm leading-6 text-stone-600">
                    {activity.idealFor}
                  </p>
  
                  <h4 className="mb-2 mt-4 text-sm font-bold text-stone-900">
                    {msg.h45}</h4>
                  <ul className="space-y-2">
                    {activity.practicalInfo.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-6 text-stone-600"
                      >
                        <CheckCircle2
                          size={14}
                          className="mt-1 shrink-0 text-amber-800"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
  
                <div className="flex items-start gap-3 rounded-xl border border-stone-200 p-4">
                  <MapPin size={18} className="mt-0.5 shrink-0 text-amber-800" />
                  <div>
                    <p className="text-xs font-semibold text-stone-900">
                      {msg.p6}</p>
                    <p className="mt-1 text-sm leading-6 text-stone-600">
                      {activity.meetingPoint}
                    </p>
                  </div>
                </div>
  
                <div className="flex items-start gap-3 rounded-xl border border-stone-200 p-4">
                  <ShieldCheck
                    size={18}
                    className="mt-0.5 shrink-0 text-emerald-700"
                  />
                  <div>
                    <p className="text-xs font-semibold text-stone-900">
                      {msg.p7}</p>
                    <p className="mt-1 text-sm leading-6 text-stone-600">
                      {activity.cancellation}
                    </p>
                  </div>
                </div>
  
                <a
                  href={makeWhatsAppUrl(activity)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-14 w-full items-center justify-center gap-2 rounded-xl bg-[#236b46] px-4 py-4 text-sm font-bold text-white transition hover:bg-[#195437]"
                >
                  <MessageCircle size={19} />
                  {msg.a9}<ArrowUpRight size={16} />
                </a>
              </div>
            )}
  
            {!isOpen && (
              <a
                href={makeWhatsAppUrl(activity)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#2b2118] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#4b3826]"
              >
                <MessageCircle size={17} />
                {msg.a10}<ArrowUpRight size={15} />
              </a>
            )}
          </div>
        </div>
      </article>
    )
  }
  
  
  // =====================================================
  // ACTIVIDADES + BÚSQUEDA Y FILTROS
  // =====================================================
  
  function ActivitiesSection() {
    const [category, setCategory] = useState<"all" | Category>("all")
    const [search, setSearch] = useState("")
    const [openId, setOpenId] = useState<string | null>(null)
  
    const filtered = useMemo(() => {
      const query = search.trim().toLocaleLowerCase("es")
  
      const result = ACTIVIDADES.filter((activity) => {
        const matchesCategory =
          category === "all" || activity.category === category
  
        const searchable = [
          activity.title,
          activity.location,
          activity.description,
          activity.longDescription,
          difficultyLabel(activity.difficulty),
          ...activity.includes,
        ]
          .join(" ")
          .toLocaleLowerCase("es")
  
        return matchesCategory && searchable.includes(query)
      })
  
  
      return result
    }, [category, search])
  
    function resetFilters() {
      setCategory("all")
      setSearch("")
      setOpenId(null)
    }
  
    return (
      <section id="actividades" className="scroll-mt-24 bg-[#fbf9f5] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="mb-12 max-w-3xl">
            <SectionLabel>{msg.sectionLabel2}</SectionLabel>
            <h2 className="mt-6 font-serif text-4xl leading-tight text-stone-900 sm:text-6xl">
              {msg.h21}<br />
              <span className="italic text-[#ae7b3e]">
                {msg.span2}</span>
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-stone-600 sm:text-base sm:leading-8">
              {msg.p8}</p>
          </div>
  
          <div className="mb-8 rounded-3xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6">
            <div className="flex flex-col gap-4 lg:flex-row">
              <div className="relative min-w-0 flex-1">
                <Search
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400"
                />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={msg.placeholder1}
                  aria-label={msg.ariaLabel3}
                  className="min-h-12 w-full rounded-xl border border-stone-200 bg-[#faf9f6] py-3 pl-12 pr-4 text-sm text-stone-900 outline-none transition placeholder:text-stone-400 focus:border-amber-700 focus:ring-2 focus:ring-amber-700/10"
                />
              </div>
  
            </div>
  
            <div className="mt-5 flex gap-2 overflow-x-auto pb-1">
              {CATEGORIES.map((cat) => {
                const Icon = cat.icon
                const selected = category === cat.id
  
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategory(cat.id)}
                    aria-pressed={selected}
                    className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-3 text-xs font-bold transition ${
                      selected
                        ? "border-[#302319] bg-[#302319] text-white"
                        : "border-stone-200 bg-white text-stone-600 hover:border-amber-700/40 hover:text-stone-900"
                    }`}
                  >
                    <Icon size={15} />
                    {cat.label}
                  </button>
                )
              })}
            </div>
  
            {(search || category !== "all") && (
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-amber-900 hover:underline"
              >
                <X size={14} />
                {msg.button1}</button>
            )}
          </div>
  
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-stone-600">
              <strong className="text-stone-900">{filtered.length}</strong>{" "}
              {filtered.length === 1 ? msg.text18 : msg.text19}
            </p>
            <p className="inline-flex items-center gap-2 text-xs text-stone-500">
              <ShieldCheck size={15} />
              {msg.p9}</p>
          </div>
  
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2 xl:gap-8">
              {filtered.map((activity, index) => (
                <ActivityCard
                  key={activity.id}
                  activity={activity}
                  index={index}
                  isOpen={openId === activity.id}
                  onToggle={() =>
                    setOpenId((current) =>
                      current === activity.id ? null : activity.id
                    )
                  }
                />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-stone-300 bg-white px-5 py-16 text-center">
              <Search size={35} className="mx-auto text-stone-400" />
              <h3 className="mt-5 font-serif text-3xl text-stone-900">
                {msg.h31}</h3>
              <p className="mt-3 text-sm leading-6 text-stone-500">
                {msg.p10}</p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 rounded-full bg-[#302319] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#59412c]"
              >
                {msg.button2}</button>
            </div>
          )}
        </div>
      </section>
    )
  }
  
  
  // =====================================================
  // TOURS
  // =====================================================
  
  function ToursSection() {
    return (
      <section id="tours" className="scroll-mt-24 bg-[#211a14] py-20 text-white sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <SectionLabel dark>{msg.sectionLabel3}</SectionLabel>
              <h2 className="mt-6 font-serif text-4xl leading-tight sm:text-6xl">
                {msg.h22}<br />
                <span className="italic text-[#e8bd7a]">
                  {msg.span3}</span>
              </h2>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-white/65 sm:text-base sm:leading-8">
                {msg.p11}</p>
            </div>
  
            <Link
              href="/tours"
              className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 self-start rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10 lg:self-auto"
            >
              {msg.link1}<ArrowRight size={17} />
            </Link>
          </div>
  
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {TOURS.map((tour) => {
              const Icon = tour.icon
  
              return (
                <article
                  key={tour.title}
                  className="group flex min-w-0 flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.045] transition duration-500 hover:-translate-y-1 hover:border-[#e8bd7a]/40 hover:bg-white/[0.07]"
                >
                  <Link
                    href={tour.href}
                    aria-label={fmt(msg.ariaLabel4, tour.title)}
                    className="relative block h-60 overflow-hidden"
                  >
                    <img
                      src={tour.image}
                      alt={tour.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#211a14]/90 via-black/10 to-transparent" />
  
                    <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/30 px-3 py-2 text-xs font-semibold text-white backdrop-blur-md">
                      <Clock3 size={14} />
                      {tour.duration}
                    </span>
  
                    <span className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#e8bd7a] text-[#211a14] transition group-hover:rotate-45">
                      <ArrowUpRight size={21} />
                    </span>
                  </Link>
  
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#e8bd7a]">
                      <Icon size={16} />
                      {msg.div1}</div>
  
                    <h3 className="mt-4 font-serif text-3xl leading-tight text-white">
                      {tour.title}
                    </h3>
  
                    <p className="mt-2 text-sm text-white/50">
                      {tour.subtitle}
                    </p>
  
                    <p className="mt-4 text-sm leading-7 text-white/70">
                      {tour.description}
                    </p>
  
                    <div className="mt-5 flex flex-wrap gap-2">
                      {tour.highlights.map((highlight) => (
                        <span
                          key={highlight}
                          className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-[11px] text-white/75"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
  
                    <div className="mt-auto grid grid-cols-1 gap-3 pt-6">
                      <Link
                        href={tour.href}
                        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#e8bd7a] px-4 py-3 text-sm font-bold text-[#211a14] transition hover:bg-[#f1d3a5]"
                      >
                        {msg.link2}<ArrowRight size={17} />
                      </Link>
  
                      <a
                        href={makeTourWhatsAppUrl(tour.title)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/20 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                      >
                        <MessageCircle size={17} />
                        {msg.a11}</a>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>
    )
  }
  
  
  // =====================================================
  // EXPERIENCIA LOCAL
  // =====================================================
  
  function LocalExperienceSection() {
    const features = [
      {
        icon: Mountain,
        title: msg.title21,
        text: msg.text20,
      },
      {
        icon: Coffee,
        title: msg.title22,
        text: msg.text21,
      },
      {
        icon: Moon,
        title: msg.title23,
        text: msg.text22,
      },
    ]
  
    return (
      <section className="bg-[#f3ede2] py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-12">
          <div className="relative min-w-0">
            <div className="absolute -left-3 -top-3 h-28 w-28 rounded-tl-[40px] border-l border-t border-amber-800/40 sm:-left-5 sm:-top-5" />
            <img
              src="/tourpic/ibra.webp"
              alt={msg.alt2}
              loading="lazy"
              className="relative h-[340px] w-full rounded-[26px] object-cover sm:h-[470px]"
            />
            <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-white/20 bg-[#211a14]/80 p-4 backdrop-blur-md sm:bottom-6 sm:left-6 sm:right-6 sm:p-5">
              <p className="text-xs uppercase tracking-[0.2em] text-[#e8bd7a]">
                {msg.p12}</p>
              <p className="mt-2 font-serif text-2xl text-white sm:text-3xl">
                {msg.p13}</p>
            </div>
          </div>
  
          <div>
            <SectionLabel>{msg.sectionLabel4}</SectionLabel>
  
            <h2 className="mt-6 font-serif text-4xl leading-tight text-stone-900 sm:text-5xl">
              {msg.h23}<br />
              <span className="italic text-[#ae7b3e]">
                {msg.span4}</span>
            </h2>
  
            <p className="mt-5 text-sm leading-8 text-stone-600 sm:text-base">
              {msg.p14}</p>
  
            <div className="mt-8 space-y-6">
              {features.map((feature) => {
                const Icon = feature.icon
  
                return (
                  <div key={feature.title} className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-amber-900/10 bg-white text-amber-800">
                      <Icon size={22} />
                    </div>
                    <div>
                      <h3 className="font-bold text-stone-900">
                        {feature.title}
                      </h3>
                      <p className="mt-1 text-sm leading-7 text-stone-600">
                        {feature.text}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
  
            <Link
              href="/contacto"
              className="mt-9 inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#302319] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#59412c]"
            >
              {msg.link3}<ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    )
  }
  
  
  // =====================================================
  // FAQ
  // =====================================================
  
  function FaqSection() {
    const [openFaq, setOpenFaq] = useState<number | null>(0)
  
    return (
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-12">
          <div>
            <SectionLabel>{msg.sectionLabel5}</SectionLabel>
            <h2 className="mt-6 font-serif text-4xl leading-tight text-stone-900 sm:text-5xl">
              {msg.h24}<br />
              <span className="italic text-[#ae7b3e]">{msg.span5}</span>
            </h2>
            <p className="mt-5 text-sm leading-7 text-stone-600">
              {msg.p15}</p>
  
            <div className="mt-7 rounded-2xl border border-stone-200 bg-[#faf8f4] p-5">
              <div className="flex items-center gap-3">
                <CircleHelp size={22} className="text-amber-800" />
                <h3 className="font-bold text-stone-900">
                  {msg.h32}</h3>
              </div>
              <p className="mt-3 text-sm leading-7 text-stone-600">
                {msg.p16}</p>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg.text23)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-amber-900 hover:underline"
              >
                {msg.a12}<ArrowRight size={16} />
              </a>
            </div>
          </div>
  
          <div className="space-y-3">
            {FAQS.map((faq, index) => {
              const isOpen = openFaq === index
  
              return (
                <div
                  key={faq.q}
                  className={`overflow-hidden rounded-2xl border transition ${
                    isOpen
                      ? "border-amber-800/25 bg-[#faf8f4]"
                      : "border-stone-200 bg-white"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="flex min-h-16 w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                  >
                    <span className="text-sm font-bold leading-6 text-stone-900">
                      {faq.q}
                    </span>
                    <span className="shrink-0 text-amber-800">
                      {isOpen ? (
                        <ChevronUp size={19} />
                      ) : (
                        <ChevronDown size={19} />
                      )}
                    </span>
                  </button>
  
                  {isOpen && (
                    <div className="px-5 pb-5 sm:px-6 sm:pb-6">
                      <p className="border-t border-stone-200 pt-4 text-sm leading-7 text-stone-600">
                        {faq.a}
                      </p>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>
    )
  }
  
  
  // =====================================================
  // CTA FINAL
  // =====================================================
  
  function CTASection() {
    const message = encodeURIComponent(
      msg.text24
    )
  
    return (
      <section className="relative isolate overflow-hidden bg-[#211a14] py-20 sm:py-28">
        <img
          src="/images/hero.webp"
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 -z-20 h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#211a14] via-[#211a14]/95 to-[#211a14]/75" />
  
        <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
          <SectionLabel dark>{msg.sectionLabel6}</SectionLabel>
  
          <h2 className="mt-7 font-serif text-4xl leading-tight text-white sm:text-6xl">
            {msg.h25}<br />
            <span className="italic text-[#e8bd7a]">{msg.span6}</span>
          </h2>
  
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-white/70 sm:text-base">
            {msg.p17}</p>
  
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#e8bd7a] px-8 py-4 text-sm font-bold text-[#211a14] transition hover:bg-[#f1d3a5]"
            >
              <MessageCircle size={19} />
              {msg.a13}<ArrowUpRight size={17} />
            </a>
  
            <Link
              href="/contacto"
              className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full border border-white/25 px-8 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              {msg.link4}<ArrowRight size={18} />
            </Link>
          </div>
  
          <p className="mt-7 text-xs text-white/45">
            {msg.p18}</p>
        </div>
      </section>
    )
  }

  return { ACTIVIDADES, TOURS, CATEGORIES, FAQS, makeWhatsAppUrl, makeTourWhatsAppUrl, Hero, TrustSection, ActivityCard, ActivitiesSection, ToursSection, LocalExperienceSection, FaqSection, CTASection }
}
type Content = ReturnType<typeof buildContent>
const CONTENT: Record<Locale, Content> = { es: buildContent(MESSAGES.es), en: buildContent(MESSAGES.en) }
