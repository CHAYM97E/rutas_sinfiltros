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

/* ══ Mapa SVG propio — Ruta Marrakech → M'Hamid El Ghizlane ══ */
const MAP_STOPS = [
  { num: 1, name: "Marrakech", x: 30, y: 62 },
  { num: 2, name: "Tizi n'Tichka", x: 38, y: 65 },
  { num: 3, name: "Ait Ben Haddou", x: 36, y: 71 },
  { num: 4, name: "Ouarzazate", x: 41, y: 73 },
  { num: 5, name: "Agdz", x: 46, y: 76 },
  { num: 6, name: "Valle del Draa", x: 51, y: 79 },
  { num: 7, name: "Zagora", x: 57, y: 83 },
  { num: 8, name: "M'Hamid El Ghizlane", x: 64, y: 87 },
]
const ROUTE_ORDER = [1, 2, 3, 4, 5, 6, 7, 8]
const ALL_STOPS = MAP_STOPS.map((s) => s.name)
const mapFullUrl = `https://www.google.com/maps/dir/${[
  "Marrakech", "Ait Ben Haddou", "Ouarzazate", "Agdz", "Zagora", "M'Hamid El Ghizlane",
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
  title: "Marrakech a M'Hamid El Ghizlane",
  subtitle: "4 días al Sahara auténtico y Erg Chigaga",
  departure: "Marrakech",
  arrival: "Marrakech",
  duration: "4 Días",
  type: "Privado",
  heroImage: "/tourpic/mhamid.webp",
  shortDescription:
    "Descubre el Sahara más salvaje y auténtico de Marruecos. Cruza el Alto Atlas, atraviesa el legendario Valle del Draa y llega a M'Hamid El Ghizlane, puerta de las grandes dunas de Erg Chigaga.",
  overview:
    "Este fascinante recorrido te lleva desde Marrakech hasta M'Hamid El Ghizlane, el último pueblo antes del inmenso desierto del Sahara. Cruza las montañas del Alto Atlas por el espectacular puerto de Tizi n'Tichka, visita antiguas kasbahs Patrimonio de la UNESCO y explora el exuberante Valle del Draa, con sus dos millones de palmeras datileras.\n\nA diferencia de Merzouga, M'Hamid ofrece una experiencia mucho más auténtica y menos turística: las dunas de Erg Chigaga son más salvajes, más altas y menos visitadas. Disfruta de un paseo en dromedario, una noche inolvidable en un campamento de lujo en las dunas y la auténtica hospitalidad bereber y nómada.\n\nEl tour puede ampliarse a 5 o 6 días para incluir Erg Chigaga profundo, Tamegroute y su biblioteca coránica, o incluso una extensión hasta Zagora y Foum Zguid.",

  stats: [
    { value: "1.200 km", label: "De ruta" },
    { value: "8", label: "Destinos únicos" },
    { value: "3", label: "Noches selectas" },
    { value: "4.9★", label: "Valoración media" },
  ],

  facts: [
    { icon: <CalendarDays className="h-4 w-4" />, label: "Disponibilidad", value: "Todo el año" },
    { icon: <Users className="h-4 w-4" />, label: "Grupo", value: "1 – 16 personas" },
    { icon: <Languages className="h-4 w-4" />, label: "Idiomas", value: "ES · EN · FR" },
    { icon: <Car className="h-4 w-4" />, label: "Vehículo", value: "4x4 con A/C" },
    { icon: <BedDouble className="h-4 w-4" />, label: "Alojamiento", value: "Riads y campamento lujo" },
    { icon: <Utensils className="h-4 w-4" />, label: "Comidas", value: "3 desayunos + cena desierto" },
    { icon: <Route className="h-4 w-4" />, label: "Distancia", value: "± 1.200 km" },
    { icon: <Compass className="h-4 w-4" />, label: "Ritmo", value: "Auténtico y relajado" },
  ],

  regions: [
    {
      icon: <Building2 className="h-4 w-4" />, title: "Alto Atlas y Ruta de las Mil Kasbahs", days: "Día 1",
      content: [
        {
          day: 1, title: "Marrakech → Valle del Draa",
          description: [
            "Salida temprana desde Marrakech cruzando el espectacular puerto de Tizi n'Tichka, a 2.260 m de altitud: una de las carreteras más impresionantes del país, con curvas vertiginosas, aldeas bereberes de adobe colgadas de las laderas y vistas al Atlas nevado. Paradas fotográficas en los miradores más espectaculares.",
            "En el descenso, visita a la joya del día: la Kasbah de Ait Ben Haddou, Patrimonio de la UNESCO desde 1987 y escenario de Gladiator, Juego de Tronos, Lawrence de Arabia y La Momia. Cruzamos el puente del río Ounila y subimos al granero para la panorámica más famosa de Marruecos.",
            "Continuamos por Ouarzazate, la «Hollywood de África», y cruzamos Agdz, puerta del Draa, donde comienza el legendario Valle del Draa con sus dos millones de palmeras datileras. Llegada a un riad tradicional en el valle con vistas al oasis. Cena y noche en el Draa.",
          ],
          stay: "Riad en el Valle del Draa", km: "330 km", drive: "6 h", meals: "Desayuno + cena",
          activities: ["Tizi n'Tichka (2.260 m)", "Ait Ben Haddou (UNESCO)", "Agdz, puerta del Draa", "Atardecer en el oasis"],
        },
      ],
    },
    {
      icon: <Waves className="h-4 w-4" />, title: "Valle del Draa y Ruta de las Caravanas", days: "Día 2",
      content: [
        {
          day: 2, title: "Valle del Draa → M'Hamid El Ghizlane",
          description: [
            "Mañana dedicada a recorrer el Valle del Draa, uno de los más largos del mundo con más de 1.100 km. Paradas en los oasis de Tamnougalt, antigua capital caravana, y en los ksours fortificados de adobe que salpican el río: sus murallas y kasbahs centenarias parecen detenidas en el tiempo.",
            "Continuamos hasta Tamegroute, famoso por su biblioteca coránica subterránea que conserva manuscritos del siglo XI con tintas de oro, azafrán y plata, y por sus cerámicas verdes elaboradas con arcilla local. Parada para visitar los talleres y llevar una pieza única.",
            "Por la tarde llegamos a Zagora, la «puerta del Sahara», con su famoso cartel «Tombuctú 52 días» que recuerda las antiguas caravanas. Seguimos hasta M'Hamid El Ghizlane, el último pueblo antes del desierto. Al atardecer, paseo en dromedario hasta el campamento de lujo en las dunas. Cena bereber, música gnawa y cielo estrellado.",
          ],
          stay: "Campamento de lujo en las dunas", km: "270 km", drive: "4 h", meals: "Desayuno + cena",
          activities: ["Oasis de Tamnougalt", "Biblioteca de Tamegroute (s. XI)", "Cartel Tombuctú en Zagora", "Dromedario al atardecer"],
        },
      ],
    },
    {
      icon: <Tent className="h-4 w-4" />, title: "Desierto de Erg Chigaga", days: "Días 3 – 4",
      content: [
        {
          day: 3, title: "Exploración del desierto",
          description: [
            "Hoy el despertador es el amanecer: sube a la duna más alta y contempla cómo el sol tiñe de oro las crestas de Erg Chigaga, las dunas más salvajes y menos visitadas de Marruecos. Desayuno tranquilo en el campamento con vistas al infinito.",
            "Mañana libre en 4x4 para descubrir el desierto profundo: visita a familias nómadas en sus jaimas de pelo de camello, donde te enseñarán a hacer pan sobre la arena y té con tres servicios. Recorrido por los lagos fósiles, huellas del antiguo mar que cubría el Sahara hace millones de años.",
            "Tarde para sandboard en las dunas, fotografía, lectura en silencio o simplemente contemplar la inmensidad. Segunda noche en el campamento con cena bereber y tambores gnawa. Si hay suerte, contemplarás la Vía Láctea como en muy pocos lugares del planeta.",
          ],
          stay: "Campamento de lujo en Erg Chigaga", km: "60 km", drive: "4x4", meals: "Desayuno + cena",
          activities: ["Amanecer en Erg Chigaga", "Familia nómada bereber", "Lagos fósiles", "Noche bereber con música gnawa"],
        },
        {
          day: 4, title: "M'Hamid → Marrakech",
          description: [
            "Último amanecer en las dunas y desayuno tranquilo en el campamento. Regreso en 4x4 a M'Hamid El Ghizlane para ducha y check-out. Inicio del viaje de vuelta siguiendo el mismo camino hacia el norte.",
            "Nueva travesía del Valle del Draa, con tiempo para alguna parada que nos quedó pendiente el día anterior. Parada para almorzar (no incluido) en Ouarzazate, donde puedes visitar los estudios de cine Atlas o la Kasbah de Taourirt si el tiempo lo permite.",
            "Cruzamos nuevamente el Alto Atlas por Tizi n'Tichka y descendemos hasta Marrakech. Llegada al final de la tarde a tu riad o al aeropuerto, según tu horario. ¡Bslama, hasta pronto! Si lo prefieres, podemos alargar el tour y volver por Essaouira o terminar en Fez.",
          ],
          stay: "Fin del viaje (Marrakech)", km: "600 km", drive: "9 h", meals: "Desayuno",
          activities: ["Último amanecer en las dunas", "Paradas fotográficas del Draa", "Ouarzazate (opcional)", "Regreso a Marrakech"],
        },
      ],
    },
  ],

  experiences: [
    { title: "Erg Chigaga salvaje", tag: "Sahara auténtico", description: "Las dunas más grandes y menos visitadas de Marruecos.", image: "/tours/3/m 1.webp" },
    { title: "Ait Ben Haddou", tag: "Patrimonio UNESCO", description: "Kasbah de adobe, escenario de Gladiator y Juego de Tronos.", image: "/tours/3/m 2.webp" },
    { title: "Biblioteca de Tamegroute", tag: "Cultura ancestral", description: "Manuscritos del siglo XI con tintas de oro y azafrán.", image: "/tours/3/m 3.webp" },
    { title: "Valle del Draa", tag: "Oasis infinito", description: "Dos millones de palmeras datileras en el valle más largo.", image: "/tours/3/M 4.webp" },
  ],

  gallery: [
    { src: "/tours/3/m 1.webp", alt: "Dunas de Erg Chigaga" },
    { src: "/tours/3/m 2.webp", alt: "Ait Ben Haddou" },
    { src: "/tours/3/M 4.webp", alt: "Valle del Draa" },
    { src: "/tours/3/m 3.webp", alt: "Tamegroute" },
    { src: "/tours/3/M 5.webp", alt: "Zagora" },
    { src: "/tours/3/M 6.webp", alt: "Alto Atlas" },
  ],

  included: [
    "Vehículo 4x4 privado con aire acondicionado",
    "Conductor-guía profesional multilingüe",
    "3 noches: 2 en riads + 1 en campamento de lujo",
    "3 desayunos + cena especial en el desierto",
    "Paseo en dromedario al atardecer",
    "Excursión en 4x4 a Erg Chigaga",
    "Agua mineral a bordo cada día",
    "Asistencia 24/7 en español",
  ],
  notIncluded: [
    "Vuelos internacionales",
    "Almuerzos y bebidas",
    "Entradas a monumentos no especificados",
    "Actividades opcionales (sandboard, quad)",
    "Propinas (opcionales)",
    "Seguro de viaje (recomendado)",
    "Gastos personales",
  ],

  seasons: [
    { name: "Primavera", months: "Mar – May", note: "Clima ideal, valles verdes", stars: 5 },
    { name: "Verano", months: "Jun – Ago", note: "Calor intenso en el desierto (45°C)", stars: 2 },
    { name: "Otoño", months: "Sep – Nov", note: "Perfecto para desierto", stars: 5 },
    { name: "Invierno", months: "Dic – Feb", note: "Días suaves, noches frías en dunas", stars: 4 },
  ],

  packing: [
    "Ropa ligera y transpirable",
    "Chaqueta o forro polar (noches de desierto)",
    "Calzado cómodo para medinas y dunas",
    "Protector solar, gafas y sombrero",
    "Pañuelo tipo cheche (opcional, se compra allí)",
    "Cámara y batería externa",
  ],

  tips: [
    { title: "Moneda", text: "Dirham marroquí (MAD). Cambia en oficinas oficiales; tarjetas aceptadas en hoteles." },
    { title: "Vestimenta", text: "Ligera pero respetuosa en medinas y zonas rurales." },
    { title: "Regateo", text: "Parte de la cultura en los zocos: con sonrisa y paciencia." },
    { title: "Electricidad", text: "Enchufes tipo C/E, 220 V · GMT+1." },
    { title: "Cerámica de Tamegroute", text: "Compra la verde auténtica directamente en los talleres." },
  ],

  reviews: [
    { name: "María y Javier", country: "España", trip: "Pareja", date: "Abril 2026", rating: 5, text: "Buscábamos algo auténtico lejos de Merzouga y M'Hamid superó todas las expectativas. Erg Chigaga, desierto de verdad, sin turistas." },
    { name: "Tom & Emma", country: "Reino Unido", trip: "Amigos", date: "Marzo 2026", rating: 5, text: "La biblioteca de Tamegroute fue una sorpresa increíble. El Valle del Draa es espectacular. El campamento, de lujo pero con alma." },
    { name: "Familia Dubois", country: "Francia", trip: "Familia", date: "Febrero 2026", rating: 5, text: "Nuestros hijos aprendieron más en 4 días que en un año de escuela. La familia nómada, inolvidable." },
    { name: "Lucía Fernández", country: "Argentina", trip: "Soltera", date: "Enero 2026", rating: 5, text: "Si buscas Sahara real, elige M'Hamid sobre Merzouga. La Vía Láctea sobre Erg Chigaga, la mejor imagen de mi vida." },
  ],

  faq: [
    { question: "¿Qué diferencia hay entre Merzouga y M'Hamid?", answer: "M'Hamid ofrece una experiencia mucho más auténtica y menos turística que Merzouga. Sus dunas (Erg Chigaga) son más salvajes, más altas y más alejadas de las rutas convencionales, ideales para quienes buscan tranquilidad y naturaleza pura." },
    { question: "¿Es posible personalizar el recorrido?", answer: "Sí, podemos adaptar el itinerario: añadir noches en Erg Chigaga, incluir una extensión a Essaouira o Fez, visitar los estudios de cine Atlas en Ouarzazate, o alargar el tour a 5 o 6 días." },
    { question: "¿Qué tipo de vehículo se utiliza?", answer: "Vehículos 4x4 Toyota Land Cruiser o minibuses privados con aire acondicionado, adaptados al tamaño del grupo, con conductor profesional. El tramo a Erg Chigaga siempre es en 4x4." },
    { question: "¿Qué tan exigente es el paseo en dromedario?", answer: "Dura aproximadamente 1,5 horas al atardecer y es apto para todos. Los dromedarios son dóciles y hay opción de subir en 4x4 hasta el campamento si lo prefieres." },
    { question: "¿Qué hace especial a Erg Chigaga?", answer: "Es el segundo gran erg de Marruecos después de Erg Chebbi, pero mucho menos visitado. Sus dunas alcanzan los 300 m de altura y ofrecen una experiencia de desierto auténtico, con silencio absoluto y cielos sin contaminación lumínica." },
    { question: "¿Qué pasa si tengo restricciones alimentarias?", answer: "Avísanos al reservar: vegetariano, vegano, sin gluten, halal... La cocina bereber y marroquí es muy flexible y se adapta fácilmente." },
  ],
}

const whatsappUrl = `https://wa.me/212682986510?text=${encodeURIComponent(
  `Hola, me interesa el "${tour.title} · ${tour.duration}". ¿Me enviáis presupuesto y disponibilidad?`
)}`

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "TouristTrip",
  name: `${tour.title} · ${tour.duration}`,
  description: tour.shortDescription,
  image: tour.heroImage,
  touristType: "Tour privado",
  aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", reviewCount: "47" },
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

export default function MarrakechToMhamidElGhizlaneClient() {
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
                <Sparkles className="h-3.5 w-3.5" /> Tour privado · Sahara auténtico
              </span>
              <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
                {tour.title}
                <span className="mt-2 block text-emerald-600">{tour.subtitle}</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-500">{tour.shortDescription}</p>

              <div className="mt-8 flex flex-wrap gap-3">
                {[
                  { icon: <CalendarDays className="h-4 w-4" />, label: tour.duration },
                  { icon: <Users className="h-4 w-4" />, label: "Privado · 1-16 pax" },
                  { icon: <MapPin className="h-4 w-4" />, label: `${tour.departure} → ${tour.arrival}` },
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
                  {["M", "T", "D", "L"].map((c, i) => (
                    <span key={c} className={`flex h-9 w-9 items-center justify-center rounded-full border-2 border-white text-xs font-bold text-white ${["bg-emerald-500", "bg-teal-500", "bg-amber-500", "bg-rose-400"][i]}`}>
                      {c}
                    </span>
                  ))}
                </div>
                <p className="text-sm text-gray-500">
                  <span className="font-bold text-gray-900">4.9★</span> · 47 reseñas verificadas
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
                <p className="mt-1.5 text-xl font-extrabold">4.9</p>
                <p className="text-xs text-gray-500">47 reseñas verificadas</p>
              </div>
              <div className="absolute -bottom-8 right-6 flex items-center gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-xl">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-amber-100 text-amber-600">
                  <Tent className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-bold">Erg Chigaga</p>
                  <p className="text-xs text-gray-500">Sahara auténtico y salvaje</p>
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
                <Head num="01 · Resumen" title="El Sahara más auténtico de Marruecos" />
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
                <Head num="02 · Ruta" title="1.200 km al corazón del Sahara" sub="Mapa ilustrado con las 8 paradas en orden. Toca cualquier parada del panel para verla en Google Maps." />
                <div className="mt-8 flex flex-wrap items-center gap-x-2 gap-y-2 rounded-2xl border border-gray-200 bg-gray-50 p-4">
                  {["Marrakech", "Ait Ben Haddou", "Ouarzazate", "Agdz", "Draa", "Zagora", "M'Hamid"].map((stop, i, arr) => (
                    <Fragment key={stop}>
                      <span className="text-sm font-bold text-gray-800">{stop}</span>
                      {i < arr.length - 1 && <ArrowRight className="h-3.5 w-3.5 shrink-0 text-emerald-500" />}
                    </Fragment>
                  ))}
                  <span className="ml-auto rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-bold text-emerald-700">+1 parada</span>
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
                        <h3 className="font-bold">8 paradas</h3>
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
                <Head num="03 · Itinerario" title="La crónica completa del viaje" sub="Cada jornada contada al detalle: qué verás, qué harás, dónde comerás y dónde dormirás." />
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
                    { icon: <Users className="h-4 w-4" />, label: "Modalidad", value: "Privado · 1-16" },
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
              <span className="flex items-center gap-2"><Star className="h-4 w-4 fill-amber-300 text-amber-300" /> 4.9/5 · 47 reseñas</span>
              <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4" /> Garantía de satisfacción</span>
            </div>
          </div>
        </section>
      </AnimatedSection>
    </div>
  )
}