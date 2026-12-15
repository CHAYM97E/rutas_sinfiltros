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
  Waves,
  X,
} from "lucide-react"
import { BookingForm } from "@/components/booking-form"
import { TourFaq } from "@/components/tour-faq"

/* ══ Mapa SVG propio — Ruta Marrakech → Zagora → Merzouga → Dades ══ */
const MAP_STOPS = [
  { num: 1, name: "Marrakech", x: 30, y: 62 },
  { num: 2, name: "Tizi n'Tichka", x: 38, y: 65 },
  { num: 3, name: "Ait Ben Haddou", x: 36, y: 71 },
  { num: 4, name: "Ouarzazate", x: 41, y: 73 },
  { num: 5, name: "Valle del Draa", x: 45, y: 78 },
  { num: 6, name: "Zagora", x: 50, y: 85 },
  { num: 7, name: "Alnif", x: 62, y: 78 },
  { num: 8, name: "Merzouga", x: 70, y: 70 },
  { num: 9, name: "Todra Gorge", x: 55, y: 64 },
  { num: 10, name: "Valle del Dades", x: 50, y: 67 },
]
const ROUTE_ORDER = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
const ALL_STOPS = MAP_STOPS.map((s) => s.name)
const mapFullUrl = `https://www.google.com/maps/dir/${[
  "Marrakech", "Tizi n'Tichka", "Ait Ben Haddou", "Ouarzazate", "Valle del Draa", "Zagora", "Alnif", "Merzouga", "Todra Gorge", "Valle del Dades",
].map((s) => encodeURIComponent(s)).join("/")}`

function RouteMap() {
  const points = ROUTE_ORDER.map((n) => MAP_STOPS.find((s) => s.num === n)!)
  const pathD = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ")
  return (
    <svg viewBox="0 0 100 100" className="mx-auto w-full max-w-[540px]" role="img" aria-label="Mapa ilustrado de la ruta">
      <text x="8" y="42" fontSize="3" fontStyle="italic" fill="#CBD5E1" transform="rotate(-64 8 42)">Océano Atlántico</text>
      <text x="86" y="42" fontSize="2.6" fontStyle="italic" fill="#CBD5E1">Argelia</text>
      <path
        d="M52 2 L62 8 L81 12 L90 20 L85 35 L97 55 L80 62 L72 70 L60 78 L40 88 L22 98 L8 96 L12 82 L20 68 L28 52 L34 35 L42 28 L48 15 Z"
        fill="#ECFDF5" stroke="#A7F3D0" strokeWidth="0.6" strokeLinejoin="round"
      />
      <path d={pathD} fill="none" stroke="#10B981" strokeWidth="0.8" strokeDasharray="2 1.6" strokeLinecap="round" strokeLinejoin="round" />
      {MAP_STOPS.map((s) => (
        <g key={s.num} className="cursor-pointer">
          <title>{`${s.num}. ${s.name}`}</title>
          <circle cx={s.x} cy={s.y} r="2.7" fill="#059669" stroke="#ffffff" strokeWidth="0.7" />
          <text x={s.x} y={s.y} dominantBaseline="central" textAnchor="middle" fontSize="2.7" fontWeight="700" fill="#ffffff">
            {s.num}
          </text>
        </g>
      ))}
    </svg>
  )
}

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
      aria-label="Volver arriba"
    >
      <ArrowUp className="h-5 w-5" />
    </button>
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

const tour = {
  title: "Marrakech, Zagora y Merzouga",
  subtitle: "5 días de inmersión nómada y desiertos",
  departure: "Marrakech",
  arrival: "Marrakech",
  duration: "5 Días",
  type: "Privado Premium",
  heroImage: "/excursion/zagora/zagora1.png",
  shortDescription: "Una inmersión profunda en el sur de Marruecos: desde el Valle del Draa hasta las dunas de Merzouga y la vida nómada auténtica.",
  overview: "Este exclusivo tour de 5 días está diseñado para quienes buscan una conexión real con Marruecos. Combinamos la belleza de los valles del sur, la mística de Zagora y la inmensidad de Merzouga con una experiencia de convivencia nómada que te permitirá descubrir la verdadera esencia de la cultura Amazigh.\n\nA diferencia de los tours exprés, este itinerario permite un ritmo relajado, disfrutando de las Gargantas del Todra, el Valle del Dades y la auténtica hospitalidad bereber en un campamento de lujo bajo las estrellas del Sahara.\n\nEl recorrido puede personalizarse para incluir más días en el desierto, visitas a talleres locales o ajustes en los alojamientos según tus preferencias.",
  stats: [
    { value: "1.200 km", label: "De ruta" },
    { value: "10", label: "Destinos clave" },
    { value: "4", label: "Noches premium" },
    { value: "5.0★", label: "Valoración media" },
  ],
  facts: [
    { icon: <CalendarDays className="h-4 w-4" />, label: "Disponibilidad", value: "Todo el año" },
    { icon: <Users className="h-4 w-4" />, label: "Grupo", value: "Privado (1-12 pax)" },
    { icon: <Languages className="h-4 w-4" />, label: "Idiomas", value: "ES · EN · FR · AR" },
    { icon: <Car className="h-4 w-4" />, label: "Vehículo", value: "4x4 de alta gama" },
    { icon: <BedDouble className="h-4 w-4" />, label: "Alojamiento", value: "Riad Premium + Campamento" },
    { icon: <Utensils className="h-4 w-4" />, label: "Comidas", value: "Desayunos y Cenas" },
    { icon: <Route className="h-4 w-4" />, label: "Distancia", value: "± 1.200 km" },
    { icon: <Compass className="h-4 w-4" />, label: "Estilo", value: "Cultural y Lujo" },
  ],
  regions: [
    {
      icon: <Building2 className="h-4 w-4" />, title: "Valle del Draa y Puerta del Sur", days: "Día 1",
      content: [
        {
          day: 1, title: "Marrakech → Tizi n'Tichka → Valle del Draa → Zagora",
          description: [
            "Salida desde Marrakech cruzando el Alto Atlas por el espectacular paso de Tizi n'Tichka (2.260m). Disfrutaremos de vistas panorámicas y aldeas bereberes colgadas de las montañas.",
            "Descenso hacia Ouarzazate y entrada al exuberante Valle del Draa, el palmeral más largo de Marruecos. Visitaremos antiguas kasbahs de adobe y conoceremos la historia de las caravanas comerciales.",
            "Llegada a Zagora al atardecer. Cena y alojamiento en un riad con encanto, oasis de paz en la puerta del desierto.",
          ],
          stay: "Riad con encanto en Zagora", km: "360 km", drive: "6 h 30", meals: "Cena",
          activities: ["Paso Tizi n'Tichka", "Valle del Draa", "Visita a Kasbahs tradicionales"],
        },
      ],
    },
    {
      icon: <Tent className="h-4 w-4" />, title: "Camino al Gran Desierto", days: "Día 2",
      content: [
        {
          day: 2, title: "Zagora → Alnif → Merzouga (Erg Chebbi)",
          description: [
            "Atravesamos paisajes lunares y volcánicos por la ruta de Alnif. Realizaremos un picnic escénico en plena naturaleza, rodeados de la inmensidad del sur marroquí.",
            "Llegada a Merzouga, donde las dunas doradas de Erg Chebbi nos dan la bienvenida. Al atardecer, paseo en dromedario para contemplar la puesta de sol sobre el mar de arena.",
            "Noche mágica en un campamento de lujo (Glamping) con baño privado, cena tradicional bereber y música bajo el manto de estrellas más brillante que hayas visto.",
          ],
          stay: "Luxury Desert Camp (Glamping)", km: "300 km", drive: "5 h", meals: "Desayuno + Picnic + Cena",
          activities: ["Ruta escénica Alnif", "Picnic en la naturaleza", "Dromedario al atardecer"],
        },
      ],
    },
    {
      icon: <Users className="h-4 w-4" />, title: "Esencia Nómada", days: "Día 3",
      content: [
        {
          day: 3, title: "Inmersión Cultural y Vida Nómada",
          description: [
            "Día dedicado a descubrir el desierto profundo. Visitaremos a familias nómadas que aún conservan su estilo de vida ancestral bajo jaimas. Compartiremos un té y conoceremos su hospitalidad y tradiciones.",
            "Exploración de los pueblos locales como Khamlia, famoso por su música Gnawa (patrimonio UNESCO), y las minas de fósiles. Almuerzo de 'Pizza Bereber' en un pueblo tradicional.",
            "Segunda noche en el desierto, esta vez en un riad premium a pie de duna o regresando al campamento, para disfrutar de la paz absoluta del Sahara.",
          ],
          stay: "Premium Riad o Luxury Camp", km: "50 km", drive: "4x4", meals: "Desayuno + Almuerzo + Cena",
          activities: ["Convivencia con nómadas", "Música Gnawa en Khamlia", "Exploración de dunas en 4x4"],
        },
      ],
    },
    {
      icon: <Mountain className="h-4 w-4" />, title: "Gargantas y Valles", days: "Día 4",
      content: [
        {
          day: 4, title: "Merzouga → Gargantas del Todra → Valle del Dades",
          description: [
            "Despedida del desierto y rumbo a las Gargantas del Todra. Caminaremos por este cañón natural con paredes de granito de 300 metros de altura, un espectáculo de la naturaleza.",
            "Continuación hacia el Valle del Dades, conocido como el valle de las mil kasbahs. Admiraremos las formaciones rocosas de los 'dedos de mono' y las sinuosas curvas de la carretera.",
            "Cena y noche en un riad premium en el valle, disfrutando de la gastronomía local y las vistas a las montañas.",
          ],
          stay: "Riad Premium en Valle del Dades", km: "280 km", drive: "4 h 30", meals: "Desayuno + Cena",
          activities: ["Gargantas del Todra", "Ruta de las Mil Kasbahs", "Atardecer en el Dades"],
        },
      ],
    },
    {
      icon: <Building2 className="h-4 w-4" />, title: "Retorno a la Ciudad Roja", days: "Día 5",
      content: [
        {
          day: 5, title: "Dades → Ouarzazate → Ait Ben Haddou → Marrakech",
          description: [
            "Salida hacia Ouarzazate, visitando el Valle de las Rosas en Kelaat M'gouna. Parada en el estudio de cine Atlas (opcional).",
            "Visita estrella a la Kasbah de Ait Ben Haddou, Patrimonio de la Humanidad por la UNESCO y escenario de películas como Gladiator o Lawrence de Arabia.",
            "Cruce final del Atlas y llegada a Marrakech por la tarde. Traslado a vuestro riad o aeropuerto. Fin de una experiencia inolvidable.",
          ],
          stay: "Fin del tour (Marrakech)", km: "320 km", drive: "6 h", meals: "Desayuno",
          activities: ["Ait Ben Haddou (UNESCO)", "Valle de las Rosas", "Cruce del Alto Atlas"],
        },
      ],
    },
  ],
  experiences: [
    { title: "Noche de Estrellas", tag: "Premium", description: "Lujo y silencio en el corazón del Sahara.", image: "/tours/zagora/NochedeEstrellas.webp" },
    { title: "Vida Nómada", tag: "Auténtico", description: "Encuentro real con familias Amazigh.", image: "/tours/zagora/nomad.webp" },
    { title: "Valle del Draa", tag: "Paisajes", description: "El oasis de palmeras más grande del mundo.", image: "/tours/zagora/draaa.webp" },
    { title: "Ait Ben Haddou", tag: "Cultura", description: "La kasbah más famosa y cinematográfica.", image: "/tours/zagora/aitbenhadou.webp" },
  ],
  gallery: [
    { src: "/tours/zagora/merzouga.webp", alt: "Dunas de Merzouga" },
    { src: "/tours/zagora/zagorad.webp", alt: "Desierto de Zagora" },
    { src: "/tours/zagora/dades.webp", alt: "Valle del Dades" },
    { src: "/tours/zagora/aitbenhaddou.webp", alt: "Ait Ben Haddou" },
    { src: "/tours/zagora/camp.webp", alt: "Campamento de lujo" },
    { src: "/tours/zagora/tinghir.webp", alt: "Gargantas del Todra" },
  ],
  included: [
    "Vehículo 4x4 de alta gama con A/C",
    "Conductor-guía profesional en español",
    "4 noches en alojamientos Premium/Lujo",
    "Paseo en dromedario al atardecer",
    "Desayunos y cenas (Picnic incluido Día 2)",
    "Agua embotellada y snacks en el vehículo",
    "Seguro de transporte y asistencia 24/7",
  ],
  notIncluded: [
    "Vuelos internacionales",
    "Almuerzos (excepto Picnic Día 2)",
    "Bebidas en las cenas",
    "Entradas a museos y monumentos",
    "Propinas y gastos personales",
  ],
  seasons: [
    { name: "Primavera", months: "Mar - Mayo", note: "Temperatura ideal y valles verdes", stars: 5 },
    { name: "Verano", months: "Jun - Ago", note: "Calor intenso en el desierto", stars: 3 },
    { name: "Otoño", months: "Sep - Nov", note: "Clima perfecto para el Sahara", stars: 5 },
    { name: "Invierno", months: "Dic - Feb", note: "Días soleados, noches frías", stars: 4 },
  ],
  packing: [
    "Ropa ligera para el día y algo de abrigo para la noche",
    "Zapatos cómodos para caminar y sandalias",
    "Protector solar, gafas de sol y pañuelo/turbante",
    "Batería externa para el campamento desértico",
  ],
  tips: [
    { title: "Moneda", text: "Dirham (MAD). Recomendamos llevar algo de efectivo para compras en aldeas." },
    { title: "Clima", text: "En el desierto la amplitud térmica es alta. Capas de ropa son clave." },
    { title: "Fotografía", text: "Pide permiso antes de fotografiar personas en mercados locales." },
  ],
  reviews: [
    { name: "Elena R.", country: "España", trip: "Pareja", date: "Octubre 2026", rating: 5, text: "La experiencia nómada superó nuestras expectativas. No fue solo ver paisajes, sino sentir el país. El campamento en Merzouga es de otro planeta." },
    { name: "David M.", country: "México", trip: "Amigos", date: "Septiembre 2026", rating: 5, text: "Organización impecable. El 4x4 era muy cómodo y nuestro guía nos explicó historias fascinantes que no salen en las guías." },
  ],
  faq: [
    { question: "¿Cómo es el campamento de lujo?", answer: "Son jaimas amplias con camas reales, sábanas de alta calidad, electricidad y baño privado con ducha dentro de la jaima." },
    { question: "¿Es seguro para viajar con niños?", answer: "Totalmente. Es un viaje seguro y educativo. Los niños disfrutan mucho de los dromedarios y del espacio en el desierto." },
    { question: "¿Se puede personalizar el menú?", answer: "Sí, avisadnos al reservar sobre alergias, dietas vegetarianas o veganas." },
  ],
}

const whatsappUrl = `https://wa.me/212682986510?text=${encodeURIComponent(
  `Hola, me interesa el tour Premium "${tour.title} · ${tour.duration}". ¿Podéis enviarme presupuesto?`
)}`

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "TouristTrip",
  name: `${tour.title} · ${tour.duration}`,
  description: tour.shortDescription,
  image: tour.heroImage,
  touristType: "Tour privado Premium",
  aggregateRating: { "@type": "AggregateRating", ratingValue: "5.0", reviewCount: "28" },
}

const navLinks = [
  { href: "#resumen", label: "Resumen" },
  { href: "#ruta", label: "Ruta" },
  { href: "#itinerario", label: "Itinerario" },
  { href: "#experiencias", label: "Experiencias" },
  { href: "#galeria", label: "Galería" },
  { href: "#incluido", label: "Incluido" },
  { href: "#info", label: "Info" },
  { href: "#opiniones", label: "Opiniones" },
  { href: "#faq", label: "FAQ" },
]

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
  }, [])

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
                <Sparkles className="h-3.5 w-3.5" /> Private Premium Experience
              </span>
              <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
                {tour.title}
                <span className="mt-2 block text-emerald-600">{tour.subtitle}</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-500">{tour.shortDescription}</p>

              <div className="mt-8 flex flex-wrap gap-3">
                {[
                  { icon: <CalendarDays className="h-4 w-4" />, label: tour.duration },
                  { icon: <Users className="h-4 w-4" />, label: "Privado Premium" },
                  { icon: <MapPin className="h-4 w-4" />, label: `${tour.departure} → Desierto` },
                  { icon: <Route className="h-4 w-4" />, label: "± 1.200 km" },
                ].map((c) => (
                  <span key={c.label} className="flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-sm font-semibold text-gray-700">
                    <span className="text-emerald-600">{c.icon}</span> {c.label}
                  </span>
                ))}
              </div>

              <div className="mt-9 flex flex-wrap gap-4">
                <a href="#reservar" className="group inline-flex items-center gap-2 rounded-full bg-emerald-600 px-8 py-4 text-sm font-bold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700 hover:shadow-xl hover:shadow-emerald-600/30">
                  Solicitar presupuesto
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </a>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-8 py-4 text-sm font-bold text-gray-800 transition hover:border-emerald-300 hover:text-emerald-700 hover:shadow-lg">
                  <MessageCircle className="h-4 w-4 text-emerald-500" /> WhatsApp
                </a>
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
                  <span className="font-bold text-gray-900">5.0★</span> · 28 reseñas verificadas
                </p>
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
                <p className="text-xs text-gray-500">28 reseñas verificadas</p>
              </div>
              <div className="absolute -bottom-8 right-6 flex items-center gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-xl">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-amber-100 text-amber-600">
                  <Tent className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-bold">Erg Chebbi</p>
                  <p className="text-xs text-gray-500">Dunas doradas de Merzouga</p>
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
              { icon: <Award className="h-5 w-5" />, title: "Expertos locales", text: "Más de 10 años diseñando viajes por Marruecos." },
              { icon: <Hotel className="h-5 w-5" />, title: "Alojamientos selectos", text: "Riads con historia y campamentos auténticos." },
              { icon: <ShieldCheck className="h-5 w-5" />, title: "Viaja tranquilo", text: "Asistencia 24/7 en español y cancelación flexible." },
              { icon: <Heart className="h-5 w-5" />, title: "Turismo responsable", text: "Apoyamos cooperativas y familias nómadas." },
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
                <Head num="01 · Resumen" title="Un viaje a la esencia de Marruecos" />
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
                <Head num="02 · Ruta" title="El itinerario de los sentidos" sub="De las cumbres del Atlas a las dunas infinitas de Merzouga." />
                <div className="mt-8 flex flex-wrap items-center gap-x-2 gap-y-2 rounded-2xl border border-gray-200 bg-gray-50 p-4">
                  {["Marrakech", "Tizi n'Tichka", "Ait Ben Haddou", "Ouarzazate", "Valle del Draa", "Zagora", "Merzouga", "Todra", "Dades"].map((stop, i, arr) => (
                    <Fragment key={stop}>
                      <span className="text-sm font-bold text-gray-800">{stop}</span>
                      {i < arr.length - 1 && <ArrowRight className="h-3.5 w-3.5 shrink-0 text-emerald-500" />}
                    </Fragment>
                  ))}
                  <span className="ml-auto rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-bold text-emerald-700">10 paradas</span>
                </div>
                <div className="mt-6 grid gap-6 lg:grid-cols-5">
                  <div className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 shadow-sm lg:col-span-3">
                    <div className="flex items-center justify-between border-b border-gray-100 px-5 py-3">
                      <p className="flex items-center gap-2 text-sm font-bold">
                        <MapPin className="h-4 w-4 text-emerald-600" /> Mapa de la ruta
                      </p>
                      <span className="text-xs text-gray-400">Pasa el cursor por los números</span>
                    </div>
                    <div className="flex-1 bg-white p-6"><RouteMap /></div>
                    <div className="flex items-center justify-between gap-3 border-t border-gray-100 bg-gray-50 px-5 py-3">
                      <span className="text-xs text-gray-500">¿Quieres navegar la ruta real?</span>
                      <a href={mapFullUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 transition hover:text-emerald-700">
                        Abrir en Google Maps <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                  <div className="flex flex-col rounded-2xl border border-gray-200 bg-white shadow-sm lg:col-span-2">
                    <div className="flex items-center justify-between border-b border-gray-100 p-5">
                      <div>
                        <h3 className="font-bold">10 paradas</h3>
                        <p className="text-xs text-gray-500">Orden real de la ruta</p>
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
                            <span className="flex-1 text-sm font-semibold text-gray-700">{stop}</span>
                            <ArrowUpRight className="h-3.5 w-3.5 text-gray-300 transition group-hover:text-emerald-600" />
                          </a>
                        </li>
                      ))}
                    </ol>
                    <div className="border-t border-gray-100 p-4">
                      <a href={mapFullUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-5 py-3 text-xs font-bold uppercase tracking-wider text-emerald-700 transition hover:bg-emerald-600 hover:text-white">
                        <ExternalLink className="h-3.5 w-3.5" /> Abrir ruta completa
                      </a>
                    </div>
                  </div>
                </div>
              </section>
            </AnimatedSection>

            <AnimatedSection>
              <section id="itinerario" className="scroll-mt-32">
                <Head num="03 · Itinerario" title="Crónica de tu viaje" sub="Cada jornada contada al detalle: qué verás, qué harás, dónde comerás y dónde dormirás." />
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
                                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Día</span>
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
                              <InfoCell icon={<Car className="h-4 w-4" />} label="Distancia" value={day.km ?? "Día libre"} />
                              <InfoCell icon={<Clock className="h-4 w-4" />} label="Conducción" value={day.drive ?? "—"} />
                              <InfoCell icon={<BedDouble className="h-4 w-4" />} label="Noche" value={day.stay} />
                              <InfoCell icon={<Utensils className="h-4 w-4" />} label="Comidas" value={day.meals} />
                            </div>
                            {day.activities && (
                              <div className="border-t border-gray-100 px-6 py-4">
                                <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Hoy vivirás</p>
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
                <Head num="04 · Experiencias" title="Momentos que no olvidarás" />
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
                <Head num="05 · Galería" title="Un adelanto de tu viaje" />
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
                <Head num="06 · Incluido" title="Qué incluye tu viaje" />
                <div className="mt-10 grid gap-6 md:grid-cols-5">
                  <div className="rounded-2xl border-2 border-emerald-200 bg-gradient-to-br from-emerald-50 to-teal-50 p-8 md:col-span-3 shadow-lg shadow-emerald-600/5">
                    <h3 className="flex items-center gap-2 text-lg font-bold">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg shadow-emerald-600/20">
                        <Check className="h-4 w-4" />
                      </span>
                      Incluido
                    </h3>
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
                      No incluido
                    </h3>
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
                <Head num="07 · Info práctica" title="Todo lo que necesitas saber" />
                <div className="mt-10 grid gap-6 lg:grid-cols-3">
                  <div className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm transition hover:shadow-lg">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-500">
                      <Sun className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 font-bold">Mejor época</h3>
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
                    <h3 className="mt-4 font-bold">Qué llevar</h3>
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
                    <h3 className="mt-4 font-bold">Bueno saber</h3>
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
                <Head num="08 · Opiniones" title="Historias de nuestros viajeros" />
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
                <Head num="09 · FAQ" title="Preguntas frecuentes" />
                <div className="mt-10">
                  <TourFaq faq={tour.faq} />
                </div>
              </section>
            </AnimatedSection>
          </div>

          <aside className="lg:col-span-1">
            <div id="reservar" className="sticky top-28 scroll-mt-32 overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-xl shadow-gray-200/50">
              <div className="bg-gradient-to-br from-emerald-600 to-teal-600 px-7 py-6 text-center text-white">
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/80">Reserva tu viaje</p>
                <p className="mt-1.5 text-2xl font-extrabold">Presupuesto a medida</p>
                <p className="mt-1 text-xs text-white/80">Respuesta en &lt; 24 h · Sin compromiso</p>
              </div>
              <div className="space-y-5 p-7">
                <div className="space-y-3 rounded-2xl bg-gray-50 p-4">
                  {[
                    { icon: <Clock className="h-4 w-4" />, label: "Duración", value: tour.duration },
                    { icon: <MapPin className="h-4 w-4" />, label: "Ruta", value: `${tour.departure} → ${tour.arrival}` },
                    { icon: <Users className="h-4 w-4" />, label: "Modalidad", value: "Privado · 1-12" },
                    { icon: <Sparkles className="h-4 w-4" />, label: "Estilo", value: "100% a medida" },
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
                  <MessageCircle className="h-4 w-4" /> Consultar por WhatsApp
                </a>

                <div className="space-y-2.5 border-t border-gray-100 pt-5 text-xs text-gray-500">
                  <p className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-emerald-600" /> Cancelación gratis hasta 7 días antes</p>
                  <p className="flex items-center gap-2"><BadgeCheck className="h-4 w-4 text-emerald-600" /> Operador local certificado</p>
                  <p className="flex items-center gap-2"><Heart className="h-4 w-4 text-emerald-600" /> Turismo responsable y seguro</p>
                </div>

                <div className="flex items-center justify-between border-t border-gray-100 pt-4 text-xs font-semibold text-gray-500">
                  <a href="tel:+212682986510" className="flex items-center gap-1.5 transition hover:text-emerald-600">
                    <Phone className="h-3.5 w-3.5" /> +212 682 986 510
                  </a>
                  <a href="mailto:hola@atlasysahara.com" className="flex items-center gap-1.5 transition hover:text-emerald-600">
                    <Mail className="h-3.5 w-3.5" /> Email
                  </a>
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
            <p className="text-xs font-bold uppercase tracking-[0.4em] text-white/70">✦ Tu aventura empieza aquí ✦</p>
            <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              El Sahara auténtico te espera.
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg text-white/80">
              Cuéntanos cómo sueñas tu viaje y recibe una propuesta personalizada en menos de 24 horas.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a href="#reservar" className="group inline-flex items-center gap-2 rounded-full bg-white px-9 py-4 text-sm font-bold text-emerald-700 shadow-xl transition hover:bg-emerald-50 hover:shadow-2xl hover:-translate-y-0.5 duration-300">
                Diseñar mi viaje
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </a>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border-2 border-white/40 px-9 py-4 text-sm font-bold text-white transition hover:bg-white/10 hover:border-white/60 hover:-translate-y-0.5 duration-300">
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
            </div>
            <div className="mt-14 flex flex-wrap items-center justify-center gap-8 text-sm text-white/70">
              <span className="flex items-center gap-2"><Award className="h-4 w-4" /> Operador local certificado</span>
              <span className="flex items-center gap-2"><Star className="h-4 w-4 fill-amber-300 text-amber-300" /> 5.0/5 · 28 reseñas</span>
              <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4" /> Garantía de satisfacción</span>
            </div>
          </div>
        </section>
      </AnimatedSection>
    </div>
  )
}