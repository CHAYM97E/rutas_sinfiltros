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

/* ══ PREMIUM RESPONSIVE SVG MAP ══ */
const MAP_STOPS = [
  { num: 1, name: "Casablanca", x: 34, y: 35, labelX: 30, labelY: 35, labelAnchor: "end" },
  { num: 2, name: "Marrakech", x: 30, y: 62, labelX: 26, labelY: 62, labelAnchor: "end" },
  { num: 3, name: "Tizi n'Tichka", x: 38, y: 65, labelX: 42, labelY: 65, labelAnchor: "start" },
  { num: 4, name: "Ait Ben Haddou", x: 36, y: 71, labelX: 32, labelY: 71, labelAnchor: "end" },
  { num: 5, name: "Ouarzazate", x: 41, y: 73, labelX: 45, labelY: 73, labelAnchor: "start" },
  { num: 6, name: "Valle del Dades", x: 50, y: 67, labelX: 54, labelY: 67, labelAnchor: "start" },
  { num: 7, name: "Todra Gorge", x: 55, y: 64, labelX: 59, labelY: 64, labelAnchor: "start" },
  { num: 8, name: "Merzouga", x: 70, y: 70, labelX: 74, labelY: 70, labelAnchor: "start" },
]

const ROUTE_ORDER = [1, 2, 3, 4, 5, 6, 7, 8]
const ALL_STOPS = MAP_STOPS.map((s) => s.name)

const mapFullUrl = `https://www.google.com/maps/dir/${[
  "Casablanca", "Marrakech", "Ouarzazate", "Dades Valley", "Merzouga",
].map((s) => encodeURIComponent(s)).join("/")}`

function RouteMap() {
  const points = ROUTE_ORDER.map((n) => MAP_STOPS.find((s) => s.num === n)!)
  const pathD = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`)
    .join(" ")

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-emerald-900/10 bg-[#10251f] shadow-xl">
      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-6">
        <div>
          <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-emerald-400">
            Morocco · Private Journey
          </p>
          <h3 className="mt-1 text-sm font-bold text-white sm:text-base">
            Casablanca to Merzouga
          </h3>
        </div>
        <span className="shrink-0 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-[10px] font-semibold text-emerald-300">
          8 Stops
        </span>
      </div>

      <div className="w-full px-2 py-3 sm:px-5 sm:py-5">
        <svg
          viewBox="0 0 100 100"
          className="mx-auto block h-auto w-full max-w-[680px]"
          role="img"
          aria-label="Mapa de la ruta desde Casablanca hasta Merzouga"
        >
          <defs>
            <linearGradient id="premiumLand" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#29483a" />
              <stop offset="100%" stopColor="#1b332b" />
            </linearGradient>
            <linearGradient id="premiumRoute" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#34d399" />
              <stop offset="100%" stopColor="#fbbf24" />
            </linearGradient>
            <pattern id="premiumTexture" width="5" height="5" patternUnits="userSpaceOnUse">
              <path d="M0 5L5 0" stroke="#ffffff" strokeOpacity=".035" strokeWidth=".2" />
            </pattern>
            <filter id="premiumGlow">
              <feGaussianBlur stdDeviation="1.2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <rect width="100" height="100" rx="3" fill="#142d35" />

          <path
            d="M52 2 L62 8 L81 12 L90 20 L85 35 L97 55 L80 62 L72 70 L60 78 L40 88 L22 98 L8 96 L12 82 L20 68 L28 52 L34 35 L42 28 L48 15 Z"
            fill="url(#premiumLand)"
            stroke="#8cae8d"
            strokeWidth=".65"
            strokeLinejoin="round"
          />
          <path
            d="M52 2 L62 8 L81 12 L90 20 L85 35 L97 55 L80 62 L72 70 L60 78 L40 88 L22 98 L8 96 L12 82 L20 68 L28 52 L34 35 L42 28 L48 15 Z"
            fill="url(#premiumTexture)"
          />

          <path
            d="M29 56 Q40 47 49 54 T70 57 M25 74 Q42 65 57 72 T78 75 M38 31 Q50 23 63 30"
            fill="none"
            stroke="#c4d7b7"
            strokeOpacity=".2"
            strokeWidth=".45"
          />

          <path
            d="M39 67 Q45 58 51 59 T63 66"
            fill="none"
            stroke="#d6b77a"
            strokeOpacity=".25"
            strokeWidth="2"
          />

          <text
            x="8"
            y="42"
            fontSize="3"
            fontStyle="italic"
            fill="#8ebbc5"
            transform="rotate(-64 8 42)"
          >
            Océano Atlántico
          </text>
          <text x="86" y="42" fontSize="2.6" fill="#8ebbc5" opacity=".8">
            Argelia
          </text>
          <text x="56" y="88" fontSize="3.2" fill="#d8b879" opacity=".45" letterSpacing=".8">
            SAHARA
          </text>
          <text x="43" y="48" fontSize="2.5" fill="#d8cba7" opacity=".5" letterSpacing=".5">
            ATLAS
          </text>

          <path
            d={pathD}
            fill="none"
            stroke="#34d399"
            strokeOpacity=".15"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#premiumGlow)"
          />
          <path
            d={pathD}
            fill="none"
            stroke="url(#premiumRoute)"
            strokeWidth=".9"
            strokeDasharray="2.2 1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {MAP_STOPS.map((s) => {
            const right = s.side === "right"
            const labelX = s.x + (right ? 3.8 : -3.8)

            return (
              <g key={s.num}>
                <title>{`${s.num}. ${s.name}`}</title>
                <circle cx={s.x} cy={s.y} r="3.8" fill="#34d399" opacity=".13" />
                <circle
                  cx={s.x}
                  cy={s.y}
                  r="2.6"
                  fill="#10251f"
                  stroke="#6ee7b7"
                  strokeWidth=".65"
                />
                <text
                  x={s.x}
                  y={s.y + .05}
                  dominantBaseline="central"
                  textAnchor="middle"
                  fontSize="2.5"
                  fontWeight="800"
                  fill="#d1fae5"
                >
                  {s.num}
                </text>
                <path
                  d={`M ${s.x + (right ? 2.7 : -2.7)} ${s.y} L ${labelX + (right ? -.5 : .5)} ${s.y}`}
                  stroke="#a7f3d0"
                  strokeOpacity=".65"
                  strokeWidth=".35"
                />
                <text
                  x={labelX}
                  y={s.y + .8}
                  textAnchor={right ? "start" : "end"}
                  fontSize="2.7"
                  fontWeight="700"
                  fill="#f0fdf4"
                  paintOrder="stroke"
                  stroke="#18352b"
                  strokeWidth=".8"
                  strokeLinejoin="round"
                >
                  {s.name}
                </text>
              </g>
            )
          })}

          <g transform="translate(87 12)">
            <circle r="4.5" fill="#ffffff" fillOpacity=".06" stroke="#ffffff" strokeOpacity=".25" strokeWidth=".3" />
            <path d="M0 -3 L1.3 1 L0 .3 L-1.3 1 Z" fill="#fbbf24" />
            <text x="0" y="-5.5" textAnchor="middle" fontSize="2" fill="#e5e7eb">N</text>
          </g>

          <text x="5" y="95" fontSize="2.2" fill="#a7c5b5" letterSpacing=".5">
            RUTA SIN FILTROS
          </text>
        </svg>
      </div>

      <div className="flex flex-col gap-3 border-t border-white/10 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex flex-wrap items-center gap-3 text-[10px] text-emerald-100/75">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Route stops
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-0.5 w-5 bg-amber-400" />
            Journey route
          </span>
        </div>
        <a
          href={mapFullUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2.5 text-xs font-semibold text-emerald-200 transition hover:bg-emerald-400/20"
        >
          Open route in Google Maps ↗
        </a>
      </div>
    </div>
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

const tour = {
  title: "De Casablanca al Desierto",
  subtitle: "4 días entre metrópolis, montañas y dunas",
  departure: "Casablanca",
  arrival: "Casablanca / Fes",
  duration: "4 Días",
  type: "Privado",
  heroImage: "/tourpic/casablanca.webp",
  shortDescription:
    "De la cosmopolita Casablanca a las doradas dunas de Merzouga. Cruza el Alto Atlas, descubre kasbahs milenarias y duerme bajo las estrellas del Sahara.",
  overview:
    "Esta aventura exprés te lleva del corazón urbano de Casablanca al silencio absoluto del Sahara en solo 4 días. Visitarás la Mezquita Hassan II, perderás el rumbo en los zocos de Marrakech, cruzarás el puerto de Tizi n'Tichka (2.260 m), caminarás entre kasbahs de adobe y terminarás cabalgando un dromedario hacia un campamento de lujo bajo un cielo repleto de estrellas.",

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
    { icon: <Car className="h-4 w-4" />, label: "Vehículo", value: "4x4 o minibús con A/C" },
    { icon: <BedDouble className="h-4 w-4" />, label: "Alojamiento", value: "Hoteles 4★ y campamento" },
    { icon: <Utensils className="h-4 w-4" />, label: "Comidas", value: "3 desayunos + cena desierto" },
    { icon: <Route className="h-4 w-4" />, label: "Distancia", value: "± 1.200 km" },
    { icon: <Compass className="h-4 w-4" />, label: "Ritmo", value: "Intenso pero disfrutable" },
  ],

  regions: [
    {
      icon: <Building2 className="h-4 w-4" />, title: "Ciudades Imperiales", days: "Días 1 – 2",
      content: [
        {
          day: 1, title: "De Casablanca a Marrakech",
          description: [
            "Tu aventura empieza en la moderna Casablanca. La visita estrella es la Mezquita Hassan II, una de las pocas abiertas a no musulmanes: su minarete de 210 m es el más alto del mundo, y su sala de oraciones, con capacidad para 25.000 personas, se abre sobre el océano Atlántico mediante un techo retráctil.",
            "Tras el almuerzo, autopista de 2 h 30 hacia Marrakech, la «ciudad roja». Al llegar, check-in en tu riad y tarde para tomar el pulso a la ciudad: la plaza Jemaa el-Fna, declarada Patrimonio Inmaterial de la Humanidad, empieza a llenarse de cuentacuentos, músicos gnaoua, encantadores de serpientes y puestos de caracoles.",
            "Te reservamos una cena en una terraza con vistas a la plaza iluminada: desde arriba, el espectáculo de cientos de personas, humo de especias y minaretes dorados es una postal que no olvidarás.",
          ],
          stay: "Riad en Marrakech", km: "240 km", drive: "2 h 30", meals: "Desayuno",
          activities: ["Mezquita Hassan II (210 m)", "Plaza Jemaa el-Fna al atardecer", "Cena en terraza con vistas"],
        },
        {
          day: 2, title: "De Marrakech al Valle del Dades",
          description: [
            "Salida temprana para cruzar el Alto Atlas por el puerto de Tizi n'Tichka, a 2.260 m de altitud: una de las carreteras más espectaculares del país, con curvas vertiginosas, aldeas bereberes colgadas de las laderas y vistas al Atlas nevado.",
            "En el descenso, parada imprescindible en Ait Ben Haddou, Patrimonio de la UNESCO desde 1987. Esta kasbah de adobe ha sido escenario de Gladiator, Lawrence de Arabia, Juego de Tronos y La Momia. Cruzamos el puente del río Ounila y subimos al granero para la mejor panorámica.",
            "Continuamos hacia Ouarzazate, la «Hollywood de África», y nos adentramos en el Valle del Dades: la «Ruta de las Mil Kasbahs» con sus palmerales, rosales y las curiosas formaciones rocosas llamadas «dedos de mono».",
          ],
          stay: "Hotel en Valle del Dades", km: "370 km", drive: "6 h", meals: "Desayuno",
          activities: ["Tizi n'Tichka (2.260 m)", "Ait Ben Haddou (UNESCO)", "Valle del Dades al atardecer"],
        },
      ],
    },
    {
      icon: <Tent className="h-4 w-4" />, title: "El Desierto del Sahara", days: "Días 3 – 4",
      content: [
        {
          day: 3, title: "Del Valle del Dades a Merzouga",
          description: [
            "Mañana dedicada a las gargantas: primero las del Dades, con sus estrechos cañones y palmerales; luego las del Todra, con paredes de granito de 300 m de altura que se estrechan hasta apenas 10 m, el paraíso de los escaladores.",
            "Continuamos por la ruta de las caravanas, pasando por Erfoud (capital de los fósiles) y Rissani, hasta llegar a Merzouga, a los pies de Erg Chebbi. Las dunas doradas de hasta 150 m se recortan contra el horizonte: el impacto visual es brutal.",
            "Al atardecer te esperan los dromedarios: una hora y media de cabalgada entre dunas hasta tu campamento de lujo. Cena bereber con tajín y cuscús, tambores alrededor del fuego y un cielo estrellado que no existe en las ciudades. Noche mágica.",
          ],
          stay: "Campamento de lujo en Merzouga", km: "300 km", drive: "4 h", meals: "Desayuno + cena",
          activities: ["Gargantas del Todra (300 m)", "Erg Chebbi al atardecer", "Dromedario y cena bereber"],
        },
        {
          day: 4, title: "De Merzouga a Casablanca (o Fes)",
          description: [
            "Hoy el despertador es el amanecer: sube a la duna más alta y contempla cómo el sol tiñe de naranja las dunas de Erg Chebbi. Desayuno tranquilo en el campamento y regreso en 4x4 hasta Merzouga para ducha y check-out.",
            "Iniciamos el viaje de regreso por el Valle del Ziz, uno de los palmerales más grandes del mundo, con paradas en el mirador de los Legionarios y el embalse de Hassan Addakhil. La carretera es larga pero el paisaje recompensa.",
            "Opción A: llegada a Casablanca por la tarde-noche (7 h de ruta). Opción B: finalizar en Fes (4 h desde Midelt), más cómodo si vuelas desde allí. Tu conductor te dejará donde nos indiques. ¡Bslama, hasta pronto!",
          ],
          stay: "Fin del viaje", km: "700 km", drive: "7-8 h", meals: "Desayuno",
          activities: ["Amanecer en Erg Chebbi", "Valle del Ziz y palmerales", "Regreso a Casablanca o Fes"],
        },
      ],
    },
  ],

  experiences: [
    { title: "Mezquita Hassan II", tag: "Icono de Casablanca", description: "Minarete de 210 m, la única mezquita abierta a no musulmanes.", image: "/tours/5/r 1.webp" },
    { title: "Noche en el Sahara", tag: "Experiencia estrella", description: "Campamento de lujo, tambores bereberes y cielo estrellado.", image: "/tours/5/r 2.webp" },
    { title: "Ait Ben Haddou", tag: "Patrimonio UNESCO", description: "Kasbah de adobe, escenario de Gladiator y Juego de Tronos.", image: "/tours/5/r 3.webp" },
    { title: "Jemaa el-Fna", tag: "Alma de Marrakech", description: "La plaza más famosa del mundo al atardecer.", image: "/tours/5/r 4.webp" },
  ],

  gallery: [
    { src: "/tours/5/r 1.webp", alt: "Mezquita Hassan II" },
    { src: "/tours/5/r 2.webp", alt: "Dunas de Erg Chebbi" },
    { src: "/tours/5/r 3.webp", alt: "Ait Ben Haddou" },
    { src: "/tours/5/r 4.webp", alt: "Marrakech" },
    { src: "/tours/5/r 5.webp", alt: "Gargantas del Todra" },
    { src: "/tours/5/r 6.webp", alt: "Montañas del Atlas" },
  ],

  included: [
    "Vehículo privado 4x4 o minibús con A/C",
    "Conductor-guía profesional multilingüe",
    "3 noches: hoteles 4★ y campamento de lujo",
    "3 desayunos + cena especial en el desierto",
    "Paseo en dromedario al atardecer",
    "Entrada a la Mezquita Hassan II",
    "Agua mineral a bordo cada día",
    "Asistencia 24/7 en español",
  ],
  notIncluded: [
    "Vuelos internacionales",
    "Almuerzos y cenas (salvo la del desierto)",
    "Bebidas durante las comidas",
    "Entradas no especificadas",
    "Propinas (opcionales)",
    "Seguro de viaje (recomendado)",
    "Gastos personales",
  ],

  seasons: [
    { name: "Primavera", months: "Mar – May", note: "Clima ideal, valles verdes", stars: 5 },
    { name: "Verano", months: "Jun – Ago", note: "Calor intenso en el desierto", stars: 3 },
    { name: "Otoño", months: "Sep – Nov", note: "Perfecto para desierto y ciudades", stars: 5 },
    { name: "Invierno", months: "Dic – Feb", note: "Días soleados, noches frías en dunas", stars: 4 },
  ],

  packing: [
    "Ropa ligera y transpirable",
    "Chaqueta o forro polar (noches de desierto)",
    "Calzado cómodo para medinas y dunas",
    "Protector solar, gafas y sombrero",
    "Cámara y batería externa",
    "Efectivo en dirhams para compras pequeñas",
  ],

  tips: [
    { title: "Moneda", text: "Dirham marroquí (MAD). Cambia en oficinas oficiales; tarjetas aceptadas en hoteles." },
    { title: "Vestimenta", text: "Ligera pero respetuosa en medinas, mezquitas y zonas rurales." },
    { title: "Regateo", text: "Parte de la cultura en los zocos: con sonrisa y paciencia." },
    { title: "Electricidad", text: "Enchufes tipo C/E, 220 V · GMT+1." },
    { title: "Fotografía", text: "Pide permiso antes de fotografiar a personas." },
  ],

  reviews: [
    { name: "María y Javier", country: "España", trip: "Pareja", date: "Abril 2026", rating: 5, text: "Solo teníamos 4 días y aprovechamos cada minuto. El conductor fue genial, la noche en el desierto inolvidable y Ait Ben Haddou impresionante." },
    { name: "Tom & Emma", country: "Reino Unido", trip: "Amigos", date: "Marzo 2026", rating: 5, text: "Itinerario intenso pero perfectamente organizado. El campamento de lujo superó nuestras expectativas. Totalmente recomendable." },
    { name: "Familia Dubois", country: "Francia", trip: "Familia", date: "Febrero 2026", rating: 5, text: "Viajamos con dos adolescentes y todo fue fácil. El guía supo adaptarse y el dromedario fue su momento favorito." },
    { name: "Lucía Fernández", country: "Argentina", trip: "Soltera", date: "Enero 2026", rating: 5, text: "Marruecos me enamoró. El guía conocía historia, gastronomía y rincones que no salen en las guías. Volveré seguro." },
  ],

  faq: [
    { question: "¿Puedo extender este tour?", answer: "¡Claro! Podemos añadir días para visitar Fes, Chefchaouen, pasar más tiempo en el desierto o personalizar la experiencia según tus intereses." },
    { question: "¿Qué tipo de vehículo se utiliza?", answer: "4x4 Toyota Land Cruiser o minibuses Mercedes con aire acondicionado, adaptados al tamaño del grupo, con conductor profesional." },
    { question: "¿Qué tan exigente es el paseo en dromedario?", answer: "Dura 1,5 h al atardecer y es apto para todos. Los dromedarios son dóciles y hay opción de subir en 4x4 si lo prefieres." },
    { question: "¿Cómo son los alojamientos?", answer: "Hoteles 4★ en ciudades y campamento de lujo en el desierto con cama real, baño privado y electricidad." },
    { question: "¿Es seguro viajar a Marruecos?", answer: "Es uno de los países más seguros del norte de África. Nuestro equipo local te acompaña 24/7 en cada etapa." },
    { question: "¿Y si tengo restricciones alimentarias?", answer: "Avísanos al reservar: vegetariano, vegano, sin gluten, halal... La cocina marroquí es muy flexible." },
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

export default function CasablancaToDesiertoClient() {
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Scroll Progress Bar */}
      <div className="fixed left-0 top-0 z-50 h-1 w-full bg-gray-100">
        <div
          className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* ⚠️ BLA HEADER DYALI — l'navbar dyal l'site (RutasSinFiltros) kayn f layout.tsx
          ✅ L'chips sticky ta7t l'navbar dyal l'site (ta7t logo + Viaja Ya) */}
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

      {/* ═════════ HERO ═════════ */}
      <section className="mx-auto max-w-7xl px-6 pb-20 pt-14 lg:pt-20">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-4 py-1.5 text-xs font-bold text-emerald-700">
              <Sparkles className="h-3.5 w-3.5" /> Tour privado · 4 días express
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
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="mt-1.5 text-xl font-extrabold">4.9</p>
              <p className="text-xs text-gray-500">47 reseñas verificadas</p>
            </div>
            <div className="absolute -bottom-8 right-6 flex items-center gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-xl">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-amber-100 text-amber-600">
                <Tent className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-bold">Noche en el Sahara</p>
                <p className="text-xs text-gray-500">Campamento de lujo incluido</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═════════ STATS ═════════ */}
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

      {/* ═════════ TRUST ═════════ */}
      <section className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: <Award className="h-5 w-5" />, title: "Expertos locales", text: "Más de 10 años diseñando viajes por Marruecos." },
            { icon: <Hotel className="h-5 w-5" />, title: "Alojamientos selectos", text: "Hoteles 4★ y campamentos probados por nuestro equipo." },
            { icon: <ShieldCheck className="h-5 w-5" />, title: "Viaja tranquilo", text: "Asistencia 24/7 en español y cancelación flexible." },
            { icon: <Heart className="h-5 w-5" />, title: "Turismo responsable", text: "Apoyamos cooperativas y familias locales." },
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

      {/* ═════════ CONTENIDO + SIDEBAR ═════════ */}
      <div className="mx-auto max-w-7xl px-6 pb-24">
        <div className="grid gap-16 lg:grid-cols-3">
          <div className="space-y-24 lg:col-span-2">
            <section id="resumen" className="scroll-mt-32">
              <Head num="01 · Resumen" title="Un viaje exprés inolvidable" sub={tour.overview} />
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
              <Head num="02 · Ruta" title="1.200 km trazados" sub="Mapa ilustrado con las 8 paradas en orden. Toca cualquier parada del panel para verla en Google Maps." />
              <div className="mt-8 flex flex-wrap items-center gap-x-2 gap-y-2 rounded-2xl border border-gray-200 bg-gray-50 p-4">
                {["Casablanca", "Marrakech", "Ait Ben Haddou", "Valle del Dades", "Merzouga"].map((stop, i, arr) => (
                  <Fragment key={stop}>
                    <span className="text-sm font-bold text-gray-800">{stop}</span>
                    {i < arr.length - 1 && <ArrowRight className="h-3.5 w-3.5 shrink-0 text-emerald-500" />}
                  </Fragment>
                ))}
                <span className="ml-auto rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-bold text-emerald-700">
                  +3 paradas intermedias
                </span>
              </div>
              <div className="mt-6 grid gap-6 lg:grid-cols-5">
                <div className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 shadow-sm lg:col-span-3">
                  <div className="flex items-center justify-between border-b border-gray-100 px-5 py-3">
                    <p className="flex items-center gap-2 text-sm font-bold">
                      <MapPin className="h-4 w-4 text-emerald-600" /> Mapa de la ruta
                    </p>
                    <span className="text-xs text-gray-400">Pasa el cursor por los números</span>
                  </div>
                  <div className="flex-1 bg-white p-6">
                    <RouteMap />
                  </div>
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
                  <ol className="max-h-[420px] flex-1 space-y-0.5 overflow-y-auto p-3">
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
                                {day.description.map((p, i) => (
                                  <p key={i}>{p}</p>
                                ))}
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

            <section id="experiencias" className="scroll-mt-32">
              <Head num="04 · Experiencias" title="Momentos que no olvidarás" />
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
              <Head num="05 · Galería" title="Un adelanto de tu viaje" />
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
              <Head num="09 · FAQ" title="Preguntas frecuentes" />
              <div className="mt-10">
                <TourFaq faq={tour.faq} />
              </div>
            </section>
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

      {/* ═════════ CTA FINAL ═════════ */}
      <section className="bg-gradient-to-br from-emerald-600 via-teal-600 to-emerald-700">
        <div className="mx-auto max-w-4xl px-6 py-24 text-center lg:py-32">
          <p className="text-xs font-bold uppercase tracking-[0.4em] text-white/70">✦ Tu aventura empieza aquí ✦</p>
          <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Marruecos te está esperando.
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
    </div>
  )
}