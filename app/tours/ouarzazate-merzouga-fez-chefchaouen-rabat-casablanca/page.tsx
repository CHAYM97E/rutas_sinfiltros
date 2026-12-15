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
  Clock,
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

/* ══ MAP SVG — Route: Ouarzazate → Merzouga → Fes → Chefchaouen → Rabat → Casablanca ══ */
const MAP_STOPS = [
  { num: 1, name: "Ouarzazate", x: 38, y: 72 },
  { num: 2, name: "Todra Gorge", x: 50, y: 68 },
  { num: 3, name: "Merzouga", x: 68, y: 68 },
  { num: 4, name: "Ziz Valley", x: 60, y: 55 },
  { num: 5, name: "Fes", x: 54, y: 36 },
  { num: 6, name: "Chefchaouen", x: 48, y: 20 },
  { num: 7, name: "Rabat", x: 32, y: 35 },
  { num: 8, name: "Casablanca", x: 26, y: 44 },
]

const ROUTE_ORDER = [1, 2, 3, 4, 5, 6, 7, 8]
const ALL_STOPS = [
  "Ouarzazate",
  "Rose Valley & Dades",
  "Todra Gorge",
  "Merzouga (Erg Chebbi)",
  "Ziz Valley & Midelt",
  "Cedar Forest & Azrou",
  "Fes Medina",
  "Chefchaouen",
  "Rabat",
  "Casablanca",
]

const mapFullUrl = `https://www.google.com/maps/dir/${[
  "Ouarzazate",
  "Todra Gorge",
  "Merzouga",
  "Ziz Valley",
  "Fes",
  "Chefchaouen",
  "Rabat",
  "Casablanca",
].map((s) => encodeURIComponent(s)).join("/")}`

function RouteMap() {
  const points = ROUTE_ORDER.map((n) => MAP_STOPS.find((s) => s.num === n)!)
  const pathD = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ")

  return (
    <svg viewBox="0 0 100 100" className="mx-auto w-full max-w-[540px]" role="img" aria-label="Mapa ilustrado de la ruta">
      <text x="8" y="42" fontSize="3" fontStyle="italic" fill="#CBD5E1" transform="rotate(-64 8 42)">Océano Atlántico</text>
      <text x="84" y="42" fontSize="2.6" fontStyle="italic" fill="#CBD5E1">Argelia</text>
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
  title: "De Ouarzazate a Casablanca vía Desierto y Norte",
  subtitle: "6 Días cruzando dunas, ciudades imperiales y la joya azul",
  departure: "Ouarzazate",
  arrival: "Casablanca",
  duration: "6 Días",
  type: "Privado Premium",
  heroImage: "/tourpic/ouarzazate.webp",
  shortDescription:
    "Un gran viaje trasatlántico e imperial desde las puertas del desierto en Ouarzazate hasta el mar en Casablanca, recorriendo las dunas de Merzouga, la medina cultural de Fes, el encanto azul de Chefchaouen y la capital imperial de Rabat.",
  overview:
    "Este itinerario privado de 6 días conecta de punta a punta las regiones más fascinantes de Marruecos. Comenzando en Ouarzazate, viajarás hacia las imponentes dunas de Erg Chebbi en Merzouga para vivir una noche inolvidable bajo las estrellas en un campamento de lujo.\n\nDesde el Sahara, el viaje asciende atravesando el Valle del Ziz y el Atlas hasta llegar a Fes, la cuna cultural y espiritual del país. Continuaremos adentrándonos en las montañas del Rif para descubrir los tonos azules de Chefchaouen, antes de poner rumbo a la costa atlántica para explorar el patrimonio histórico de Rabat y finalizar frente a la imponente Mezquita Hassan II en Casablanca.\n\nUn recorrido completo con chófer privado, alojamientos con encanto y un ritmo perfectamente equilibrado.",
  stats: [
    { value: "1.450 km", label: "De ruta" },
    { value: "8", label: "Destinos clave" },
    { value: "5", label: "Noches premium" },
    { value: "5.0★", label: "Valoración media" },
  ],
  facts: [
    { icon: <CalendarDays className="h-4 w-4" />, label: "Disponibilidad", value: "Todo el año" },
    { icon: <Users className="h-4 w-4" />, label: "Grupo", value: "Privado (1-12 pax)" },
    { icon: <Languages className="h-4 w-4" />, label: "Idiomas", value: "ES · EN · FR" },
    { icon: <Car className="h-4 w-4" />, label: "Vehículo", value: "4x4 / Minivan de lujo" },
    { icon: <BedDouble className="h-4 w-4" />, label: "Alojamiento", value: "Riads Premium + Luxury Camp" },
    { icon: <Utensils className="h-4 w-4" />, label: "Comidas", value: "Desayunos y Cenas" },
    { icon: <Route className="h-4 w-4" />, label: "Distancia", value: "± 1.450 km" },
    { icon: <Compass className="h-4 w-4" />, label: "Estilo", value: "Gran Tour Cultural" },
  ],
  regions: [
    {
      icon: <Tent className="h-4 w-4" />,
      title: "Rumbo al Desierto del Sahara",
      days: "Día 1",
      content: [
        {
          day: 1,
          title: "Ouarzazate → Valle de las Rosas → Gargantas del Todra → Merzouga",
          description: [
            "Salida desde Ouarzazate recorriendo la Ruta de las Mil Kasbahs y el floreciente Valle de las Rosas en Kelaat M'gouna.",
            "Llegada a las impresionantes Gargantas del Todra para realizar un paseo a pie bajo sus espectaculares desfiladeros de roca de 300 metros.",
            "Continuación hacia Merzouga y las dunas de Erg Chebbi. Al atardecer, paseo en dromedario para contemplar la puesta de sol sobre el desierto.",
            "Noche mágica en un campamento de lujo con cena tradicional, fuego de campamento y música bereber bajo las estrellas.",
          ],
          stay: "Luxury Desert Camp (Merzouga)",
          km: "360 km",
          drive: "5 h 30 min",
          meals: "Cena",
          activities: ["Gargantas del Todra", "Paseo en Dromedario", "Noche de estrellas en el Sahara"],
        },
      ],
    },
    {
      icon: <Mountain className="h-4 w-4" />,
      title: "Cruce del Medio Atlas",
      days: "Día 2",
      content: [
        {
          day: 2,
          title: "Merzouga → Valle del Ziz → Midelt → Bosque de Cedros → Fes",
          description: [
            "Amanecer sobre las dunas y salida rumbo al norte cruzando el majestuoso Valle del Ziz con sus miles de palmeras.",
            "Atravesamos el Medio Atlas pasando por Midelt y visitando los frondosos bosques de cedros en Azrou, hogar de los monos de Berbería.",
            "Parada en Ifrane, conocida como la 'Suiza de Marruecos', antes de llegar al atardecer a la histórica ciudad de Fes.",
          ],
          stay: "Riad Premium en la Medina de Fes",
          km: "470 km",
          drive: "7 h",
          meals: "Desayuno y Cena",
          activities: ["Vistas del Valle del Ziz", "Bosque de Cedros en Azrou", "Llegada a Fes"],
        },
      ],
    },
    {
      icon: <Building2 className="h-4 w-4" />,
      title: "Capital Cultural",
      days: "Día 3",
      content: [
        {
          day: 3,
          title: "Visita Guiada en Fes",
          description: [
            "Día entero dedicado a explorar Fes el-Bali, la medina peatonal más grande y antigua del mundo, guiados por un experto local.",
            "Visita a la Madraza Bou Inania, la histórica Universidad de Al-Qarawiyyin, la famosa Tenería Chouara y las laberínticas calles de artesanos.",
            "Contemplaremos las puertas doradas del Palacio Real y las vistas panorámicas sobre la medina desde las Tumbas Meriníes.",
          ],
          stay: "Riad Premium en la Medina de Fes",
          km: "Visita Local",
          drive: "Guiado",
          meals: "Desayuno",
          activities: ["Medina UNESCO de Fes", "Tenería Chouara", "Universidad Al-Qarawiyyin"],
        },
      ],
    },
    {
      icon: <Camera className="h-4 w-4" />,
      title: "La Joya Azul del Rif",
      days: "Día 4",
      content: [
        {
          day: 4,
          title: "Fes → Montañas del Rif → Chefchaouen",
          description: [
            "Salida por la mañana desde Fes adentrándonos en los verdes y montañosos paisajes del Rif.",
            "Llegada a Chefchaouen, la famosa 'Perla Azul'. Tarde libre para perderse entre sus encantadoras calles pintadas de tonos azures y blancos.",
            "Disfruta del ambiente relajado de la Plaza Uta el-Hammam y sube a la Mezquita Española para admirar la puesta de sol sobre el pueblo.",
          ],
          stay: "Riad con Encanto en Chefchaouen",
          km: "200 km",
          drive: "3 h 30 min",
          meals: "Desayuno",
          activities: ["Paseo por las calles azules", "Plaza Uta el-Hammam", "Atardecer en la Mezquita Española"],
        },
      ],
    },
    {
      icon: <Landmark className="h-4 w-4" />,
      title: "Costa e Imperio",
      days: "Día 5",
      content: [
        {
          day: 5,
          title: "Chefchaouen → Rabat",
          description: [
            "Descenso desde las montañas del Rif hacia la costa atlántica hasta llegar a la capital administrativa e imperial de Marruecos, Rabat.",
            "Visita al emblemático Mausoleo de Mohamed V, la Torre Hassan y la fotogénica Kasbah de los Udayas con sus jardines andaluces sobre el océano.",
            "Tarde de paseo junto a la desembocadura del río Bou Regreg.",
          ],
          stay: "Riad o Hotel Boutique en Rabat",
          km: "250 km",
          drive: "4 h",
          meals: "Desayuno",
          activities: ["Torre Hassan", "Mausoleo Mohamed V", "Kasbah de los Udayas"],
        },
      ],
    },
    {
      icon: <Building2 className="h-4 w-4" />,
      title: "Desembocadura en la Metrópolis",
      days: "Día 6",
      content: [
        {
          day: 6,
          title: "Rabat → Casablanca",
          description: [
            "Breve trayecto por la costa atlántica desde Rabat hacia la capital económica de Marruecos, Casablanca.",
            "Visita a la majestuosa Mezquita Hassan II, una obra maestra arquitectónica construida sobre las aguas del océano Atlántico.",
            "Paseo por el pintoresco paseo marítimo de la Corniche y traslado al aeropuerto o a tu alojamiento en Casablanca. Fin del tour.",
          ],
          stay: "Fin del tour (Casablanca)",
          km: "90 km",
          drive: "1 h 15 min",
          meals: "Desayuno",
          activities: ["Mezquita Hassan II", "Paseo por La Corniche", "Traslado final"],
        },
      ],
    },
  ],
  experiences: [
    { title: "Sahara Noche Mágica", tag: "Exclusivo", description: "Campamento de lujo bajo el cielo estrellado de Erg Chebbi.", image: "/tours/ouarzazate/merzouga.webp" },
    { title: "Medina de Fes", tag: "Cultura UNESCO", description: "El mayor laberinto medieval vivo del mundo.", image: "/tours/ouarzazate/fesmedina.webp" },
    { title: "Chefchaouen Azul", tag: "Fotografía", description: "Paseo entre rincones de tonos azules en el Rif.", image: "/tours/ouarzazate/Chefchaouen.webp" },
    { title: "Mezquita Hassan II", tag: "Arquitectura", description: "La imponente mezquita al borde del Océano Atlántico.", image: "/tours/ouarzazate/Arquitectura.webp" },
  ],
  gallery: [
    { src: "/tours/ouarzazate/merzouga.webp", alt: "Dunas de Merzouga" },
    { src: "/tours/ouarzazate/ouarzazate.webp", alt: "Desierto Sahara" },
    { src: "/tours/ouarzazate/Arquitectura.webp", alt: "Valle y Gargantas" },
    { src: "/tours/ouarzazate/Chefchaouen.webp", alt: "Kasbahs históricas" },
    { src: "/tours/ouarzazate/rabata.webp", alt: "Campamento de Lujo" },
    { src: "/tours/ouarzazate/fesmedina.webp", alt: "Gargantas del Todra" },
  ],
  included: [
    "Vehículo privado 4x4 o Minivan de alta gama con A/C",
    "Chófer-guía profesional en español durante todo el viaje",
    "5 noches en Riads Premium y Luxury Desert Camp",
    "Paseo en dromedario al atardecer en Merzouga",
    "Guía local certificado en Fes para la visita de la Medina",
    "Desayunos diarios y Cenas en Merzouga, Fes y Dades",
    "Agua embotellada y asistencia personalizada 24/7",
  ],
  notIncluded: [
    "Vuelos internacionales",
    "Almuerzos y bebidas en las cenas",
    "Entradas a monumentos y museos (excepto lo especificado)",
    "Propinas y gastos personales",
  ],
  seasons: [
    { name: "Primavera", months: "Mar - Mayo", note: "Clima perfecto en el desierto y valles en flor", stars: 5 },
    { name: "Verano", months: "Jun - Ago", note: "Temperaturas altas en el Sahara; fresco en la costa", stars: 3 },
    { name: "Otoño", months: "Sep - Nov", note: "Temperatura ideal en todo el recorrido", stars: 5 },
    { name: "Invierno", months: "Dic - Feb", note: "Días soleados, noches frías en el Sahara y Atlas", stars: 4 },
  ],
  packing: [
    "Ropa cómoda y transpirable para el día",
    "Chaqueta o abrigo cálido para las noches en el desierto",
    "Calzado cómodo para caminar en las medinas",
    "Protector solar, gafas de sol y turbante o pañuelo",
  ],
  tips: [
    { title: "Moneda", text: "Dirham marroquí (MAD). Recomendamos llevar efectivo para souvenirs y compras locales." },
    { title: "Clima variado", text: "Atravesaremos desierto, montañas y costa. Vestir en capas es la mejor opción." },
    { title: "Respeto cultural", text: "Para la visita de la Mezquita Hassan II se requiere vestimenta respetuosa." },
  ],
  reviews: [
    { name: "Carlos G.", country: "España", trip: "Pareja", date: "Septiembre 2026", rating: 5, text: "Un viaje inolvidable. Pasar del desierto de Merzouga a la ciudad azul de Chefchaouen y acabar en Casablanca en solo 6 días fue una experiencia maravillosa." },
    { name: "Mariana L.", country: "México", trip: "Familia", date: "Agosto 2026", rating: 5, text: "Excelente organización por parte de Ruta Sin filtros. Nuestro chófer fue atentísimo y los alojamientos superaron nuestras expectativas." },
  ],
  faq: [
    { question: "¿Se puede finalizar el tour en el aeropuerto de Casablanca?", answer: "Sí, podemos adaptarnos a tu horario de vuelo para dejarte directamente en el Aeropuerto Internacional Mohamed V (CMN)." },
    { question: "¿El tour es totalmente privado?", answer: "Sí, todos nuestros tours son 100% privados para ti y tu grupo, garantizando flexibilidad de horarios y ritmo." },
    { question: "¿Es posible adaptar los alojamientos a categoría Superior?", answer: "Totalmente. Podemos personalizar el itinerario en categoría Luxury o Ultra Lujo según tus preferencias." },
  ],
}

const whatsappUrl = `https://wa.me/212682986510?text=${encodeURIComponent(
  `Hola, me interesa el tour "${tour.title} · ${tour.duration}". ¿Podéis enviarme un presupuesto personalizado?`
)}`

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "TouristTrip",
  name: `${tour.title} · ${tour.duration}`,
  description: tour.shortDescription,
  image: tour.heroImage,
  touristType: "Tour privado Premium",
  aggregateRating: { "@type": "AggregateRating", ratingValue: "5.0", reviewCount: "34" },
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

export default function OuarzazateMerzougaFesChefchaouenRabatCasablancaClient() {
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
                <Sparkles className="h-3.5 w-3.5" /> Ruta Sin Filtros· Private Tour
              </span>
              <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
                {tour.title}
                <span className="mt-2 block text-emerald-600">{tour.subtitle}</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-500">{tour.shortDescription}</p>

              <div className="mt-8 flex flex-wrap gap-3">
                {[
                  { icon: <CalendarDays className="h-4 w-4" />, label: tour.duration },
                  { icon: <Users className="h-4 w-4" />, label: "100% Privado" },
                  { icon: <MapPin className="h-4 w-4" />, label: `${tour.departure} → ${tour.arrival}` },
                  { icon: <Route className="h-4 w-4" />, label: "± 1.450 km" },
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
                  <MessageCircle className="h-4 w-4 text-emerald-500" /> WhatsApp Directo
                </a>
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
                  <span className="font-bold text-gray-900">5.0★</span> · 34 reseñas verificadas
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
                <p className="mt-1.5 text-xl font-extrabold">5.0 / 5</p>
                <p className="text-xs text-gray-500">Calificación Clientes</p>
              </div>
              <div className="absolute -bottom-8 right-6 flex items-center gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-xl">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-amber-100 text-amber-600">
                  <Tent className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-bold">Erg Chebbi & Fes</p>
                  <p className="text-xs text-gray-500">Desierto y Ciudad Imperial</p>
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
              { icon: <Award className="h-5 w-5" />, title: "Agencia Oficial", text: "Ruta Sin Filtroscon experiencia y guías locales." },
              { icon: <Hotel className="h-5 w-5" />, title: "Selección Premium", text: "Riads con encanto y campamentos Glamping en el Sahara." },
              { icon: <ShieldCheck className="h-5 w-5" />, title: "Garantía y Seguridad", text: "Vehículos modernos, asistencia 24/7 en español." },
              { icon: <Heart className="h-5 w-5" />, title: "Itinerario Flexible", text: "Adaptable a tu horario de llegada y ritmo deseado." },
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
                <Head num="01 · Resumen" title="De las Dunas del Sur al Atlántico Imperial" />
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
                <Head num="02 · Ruta" title="El Mapa del Viaje" sub="De Ouarzazate a Merzouga, Fes, Chefchaouen, Rabat y Casablanca." />
                <div className="mt-8 flex flex-wrap items-center gap-x-2 gap-y-2 rounded-2xl border border-gray-200 bg-gray-50 p-4">
                  {["Ouarzazate", "Merzouga", "Fes", "Chefchaouen", "Rabat", "Casablanca"].map((stop, i, arr) => (
                    <Fragment key={stop}>
                      <span className="text-sm font-bold text-gray-800">{stop}</span>
                      {i < arr.length - 1 && <ArrowRight className="h-3.5 w-3.5 shrink-0 text-emerald-500" />}
                    </Fragment>
                  ))}
                  <span className="ml-auto rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-bold text-emerald-700">8 paradas clave</span>
                </div>
                <div className="mt-6 grid gap-6 lg:grid-cols-5">
                  <div className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 shadow-sm lg:col-span-3">
                    <div className="flex items-center justify-between border-b border-gray-100 px-5 py-3">
                      <p className="flex items-center gap-2 text-sm font-bold">
                        <MapPin className="h-4 w-4 text-emerald-600" /> Mapa Ilustrado de la Ruta
                      </p>
                      <span className="text-xs text-gray-400">Pasa el cursor por los puntos</span>
                    </div>
                    <div className="flex-1 bg-white p-6"><RouteMap /></div>
                    <div className="flex items-center justify-between gap-3 border-t border-gray-100 bg-gray-50 px-5 py-3">
                      <span className="text-xs text-gray-500">¿Ver en Google Maps?</span>
                      <a href={mapFullUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 transition hover:text-emerald-700">
                        Abrir ruta en Google Maps <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                  <div className="flex flex-col rounded-2xl border border-gray-200 bg-white shadow-sm lg:col-span-2">
                    <div className="flex items-center justify-between border-b border-gray-100 p-5">
                      <div>
                        <h3 className="font-bold">Puntos Destacados</h3>
                        <p className="text-xs text-gray-500">Orden del recorrido</p>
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
                  </div>
                </div>
              </section>
            </AnimatedSection>

            {/* 03. ITINERARIO */}
            <AnimatedSection>
              <section id="itinerario" className="scroll-mt-32">
                <Head num="03 · Itinerario" title="Programa Día a Día" sub="Un itinerario detallado de 6 días diseñado por expertos locales." />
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
                              <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">Día {item.day}</span>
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
                              <div><span className="text-gray-400 block">Estancia:</span> <span className="font-bold text-gray-800">{item.stay}</span></div>
                              <div><span className="text-gray-400 block">Distancia:</span> <span className="font-bold text-gray-800">{item.km}</span></div>
                              <div><span className="text-gray-400 block">Tiempo trayecto:</span> <span className="font-bold text-gray-800">{item.drive}</span></div>
                              <div><span className="text-gray-400 block">Comidas:</span> <span className="font-bold text-gray-800">{item.meals}</span></div>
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
                <Head num="04 · Experiencias" title="Momentos Inolvidables" />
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
                <Head num="05 · Galería" title="Galería del Recorrido" />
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
                <Head num="06 · Servicios" title="¿Qué incluye tu viaje?" />
                <div className="mt-8 grid gap-8 sm:grid-cols-2">
                  <div className="rounded-2xl border border-emerald-100 bg-emerald-50/50 p-6">
                    <h3 className="flex items-center gap-2 font-bold text-emerald-900">
                      <Check className="h-5 w-5 text-emerald-600" /> Incluido en el paquete
                    </h3>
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
                      <X className="h-5 w-5 text-rose-600" /> No incluido
                    </h3>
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
                <Head num="07 · Info Útil" title="Consejos y Épocas del Año" />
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
                <Head num="08 · Opiniones" title="Lo que dicen nuestros viajeros" />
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
                <Head num="09 · FAQ" title="Preguntas Frecuentes" />
                <div className="mt-6">
                  <TourFaq faq={tour.faq} />
                </div>
              </section>
            </AnimatedSection>
          </div>

          {/* SIDEBAR BOOKING FORM */}
          <div className="lg:col-span-1">
            <div id="reservar" className="sticky top-32 rounded-3xl border border-gray-100 bg-white p-6 shadow-xl">
              <h3 className="text-xl font-bold text-gray-900">Reserva tu Tour Privado</h3>
              <p className="mt-1 text-xs text-gray-500">Ruta Sin Filtros· Salidas diarias garantizadas</p>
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
