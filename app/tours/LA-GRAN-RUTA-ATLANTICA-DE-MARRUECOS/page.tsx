"use client"

import Image from "next/image"
import { Fragment, type ReactNode, useEffect, useState, useRef } from "react"
import {
  Anchor,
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
  Heart,
  Hotel,
  Languages,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Route,
  ShieldCheck,
  Sparkles,
  Star,
  Sun,
  Users,
  Utensils,
  Wallet,
  Waves,
  X,
} from "lucide-react"
import { BookingForm } from "@/components/booking-form"
import { TourFaq } from "@/components/tour-faq"

/* ══ PREMIUM RESPONSIVE SVG MAP — RUTA COSTERA ATLÁNTICA ══ */

const MAP_STOPS = [
  { num: 1, name: "Marrakech", x: 30, y: 62, side: "right" },
  { num: 2, name: "Essaouira", x: 14, y: 62, side: "left" },
  { num: 3, name: "Imsouane", x: 12, y: 67, side: "left" },
  { num: 4, name: "Taghazout", x: 11, y: 76, side: "left" },
  { num: 5, name: "Agadir", x: 14, y: 80, side: "right" },
]

const ROUTE_ORDER = [1, 2, 3, 4, 5]
const ALL_STOPS = MAP_STOPS.map((s) => s.name)

const mapFullUrl = `https://www.google.com/maps/dir/${ALL_STOPS
  .map((s) => encodeURIComponent(s))
  .join("/")}`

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
            Marrakech to Agadir
          </h3>
        </div>
        <span className="shrink-0 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-[10px] font-semibold text-emerald-300">
          5 Stops
        </span>
      </div>

      <div className="w-full px-2 py-3 sm:px-5 sm:py-5">
        <svg
          viewBox="0 0 100 100"
          className="mx-auto block h-auto w-full max-w-[680px]"
          role="img"
          aria-label="Map of the Atlantic coastal route from Marrakech to Agadir"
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
  title: "Gran Ruta Atlántica",
  subtitle: "6 días entre medinas, surf y playas salvajes",
  departure: "Marrakech",
  arrival: "Agadir",
  duration: "6 Días / 5 Noches",
  type: "Privado",
  heroImage: "/tourpic/costaatlantica.webp",
  shortDescription:
    "De la ciudad roja de Marrakech a la costa atlántica: Essaouira, Imsouane, Taghazout y Agadir. Surf, playas salvajes, medinas costeras y gastronomía marinera.",
  overview:
    "Este tour de 6 días combina cultura, océano y relax en un recorrido completo por la costa atlántica de Marruecos. Comienza en Marrakech con una visita guiada profesional de la ciudad y continúa hacia Essaouira, Imsouane, Taghazout y Agadir.\n\nEs un viaje diseñado para disfrutar sin prisas: medinas históricas, pueblos de pescadores, surf, playas salvajes, gastronomía local y paisajes costeros espectaculares.\n\nEl tour finaliza en el aeropuerto de Agadir, ideal para conexiones internacionales o continuación del viaje.",

  stats: [
    { value: "360 km", label: "De ruta costera" },
    { value: "5", label: "Destinos únicos" },
    { value: "5", label: "Noches selectas" },
    { value: "4.9★", label: "Valoración media" },
  ],

  facts: [
    { icon: <CalendarDays className="h-4 w-4" />, label: "Disponibilidad", value: "Todo el año" },
    { icon: <Users className="h-4 w-4" />, label: "Grupo", value: "1 – 16 personas" },
    { icon: <Languages className="h-4 w-4" />, label: "Idiomas", value: "ES · EN · FR" },
    { icon: <Car className="h-4 w-4" />, label: "Vehículo", value: "4x4 o minibús con A/C" },
    { icon: <BedDouble className="h-4 w-4" />, label: "Alojamiento", value: "Hoteles y riads frente al mar" },
    { icon: <Utensils className="h-4 w-4" />, label: "Comidas", value: "5 desayunos incluidos" },
    { icon: <Route className="h-4 w-4" />, label: "Distancia", value: "± 360 km" },
    { icon: <Compass className="h-4 w-4" />, label: "Ritmo", value: "Tranquilo y playero" },
  ],

  regions: [
    {
      icon: <Building2 className="h-4 w-4" />, title: "Marrakech, la Ciudad Roja", days: "Día 1",
      content: [
        {
          day: 1, title: "Llegada a Marrakech + Visita Guiada",
          description: [
            "Bienvenida en el aeropuerto de Marrakech-Menara. Tu conductor te recibirá con un cartel personalizado y te llevará al riad seleccionado en el corazón de la medina, con tiempo para hacer el check-in con calma y tomar un té de menta de bienvenida en el patio.",
            "Por la tarde comienza la visita guiada privada con guía local experto. Empezamos por la plaza Jemaa el-Fna, declarada Patrimonio Inmaterial de la Humanidad, para continuar hacia la Mezquita Koutoubia, cuyo minarete del siglo XII es el icono de la ciudad y modelo de la Giralda sevillana.",
            "Entramos al Palacio Bahía, joya del arte alauí con sus patios de cedro, mosaicos y jardines, y nos perdemos por los zocos tradicionales: el de los tintoreros, los latoneros, las montañas de especias. Noche libre en Marrakech para cenar en una terraza con vistas a la plaza iluminada.",
          ],
          stay: "Riad en Marrakech", km: "Traslado", drive: "20 min", meals: "Desayuno al día siguiente",
          activities: ["Traslado privado al riad", "Plaza Jemaa el-Fna", "Koutoubia y Palacio Bahía", "Zocos tradicionales"],
        },
      ],
    },
    {
      icon: <Waves className="h-4 w-4" />, title: "Costa Atlántica Norte", days: "Días 2 – 3",
      content: [
        {
          day: 2, title: "Marrakech → Essaouira",
          description: [
            "Salida por la carretera N8 atravesando paisajes de argán, el árbol endémico de esta región y fuente del famoso aceite cosmético y culinario. Parada en una cooperativa bereber para ver cómo las mujeres extraen el aceite de forma tradicional y probar miel y almendras.",
            "Llegada a Essaouira, la «ciudad del viento» fundada por los portugueses en el siglo XVIII. Visita a la medina declarada Patrimonio de la UNESCO por su arquitectura militar y su trazado racional. Recorremos la Skala de la Kasbah con sus cañones del siglo XVIII apuntando al Atlántico.",
            "Tarde en el puerto pesquero, el más importante de Marruecos: cientos de barcos azules descargando sardinas, pulpos y merluza que cenarás esa misma noche en las parrillas del puerto. Tiempo libre en la playa y noche en un riad frente al mar.",
          ],
          stay: "Riad en Essaouira", km: "190 km", drive: "3 h", meals: "Desayuno",
          activities: ["Cooperativa de aceite de argán", "Medina UNESCO", "Skala de la Kasbah", "Puerto pesquero"],
        },
        {
          day: 3, title: "Essaouira → Imsouane",
          description: [
            "Mañana libre en Essaouira: puedes perderte por la medina, visitar las galerías de arte (Essaouira es conocida por sus pintores), pasear por la playa o probar el windsurf o kitesurf, ya que los vientos alisios la convierten en una meca mundial de estos deportes.",
            "A media mañana, salida por la costa hacia Imsouane, un pequeño pueblo de pescadores famoso entre los surfistas de todo el mundo. Sus dos olas, «The Cathedral» (una de las más largas de África, con derechas de hasta 800 m) y «The Bay», atraen a riders de todos los niveles.",
            "Tarde libre para playa, relax y atardecer sobre el Atlántico. Cena de marisco fresco en alguno de los restaurantes frente al puerto, donde el pescado llega directamente de las barcas. Noche en hotel con vistas al mar.",
          ],
          stay: "Hotel frente al mar en Imsouane", km: "85 km", drive: "1 h 15", meals: "Desayuno",
          activities: ["Medina y galerías de Essaouira", "Olas de Imsouane (800 m)", "Atardecer atlántico", "Marisco fresco"],
        },
      ],
    },
    {
      icon: <Anchor className="h-4 w-4" />, title: "Costa Atlántica Sur", days: "Días 4 – 6",
      content: [
        {
          day: 4, title: "Imsouane → Taghazout",
          description: [
            "Mañana tranquila en Imsouane con tiempo para un último baño o una clase de surf opcional en «The Bay», la ola ideal para principiantes. Almuerzo libre en el pueblo y salida hacia el sur siguiendo la espectacular carretera costera N1.",
            "Llegada a Taghazout, antiguo pueblo de pescadores convertido en capital marroquí del surf. Ambiente bohemio, cafés frente al mar, tiendas de surf y una playa perfecta para caminar. Parada en Banana Beach y Devil's Rock, dos rincones fotográficos imprescindibles.",
            "Tarde libre para playa, surf opcional, un hammam o simplemente leer en alguna terraza frente al océano. Cena en uno de los restaurantes con ambiente chill-out de Taghazout y noche en hotel con piscina y vistas al mar.",
          ],
          stay: "Hotel frente al mar en Taghazout", km: "60 km", drive: "1 h", meals: "Desayuno",
          activities: ["Surf en Imsouane (opcional)", "Banana Beach y Devil's Rock", "Taghazout surfista", "Atardecer chill-out"],
        },
        {
          day: 5, title: "Taghazout → Agadir",
          description: [
            "Mañana libre en Taghazout para última sesión de surf, clase de yoga en la playa o paseo por el pueblo. Almuerzo y traslado corto (25 min) hasta Agadir, la capital del sur y la mayor playa urbana de Marruecos: 10 km de arena dorada.",
            "Tarde para explorar la ciudad: paseo por la moderna Marina con sus yates y restaurantes, el paseo marítimo con palmeras y la colina de la Kasbah (Oufella), reconstruida tras el terremoto de 1960, que ofrece la mejor panorámica de la bahía al atardecer.",
            "Visita al Souk El Had, uno de los zocos más grandes de África, con más de 6.000 puestos de especias, artesanía, dátiles, aceite de argán y ropa. Noche en hotel frente a la playa de Agadir.",
          ],
          stay: "Hotel frente a la playa en Agadir", km: "25 km", drive: "30 min", meals: "Desayuno",
          activities: ["Surf o yoga en Taghazout", "Marina de Agadir", "Kasbah Oufella al atardecer", "Souk El Had (6.000 puestos)"],
        },
        {
          day: 6, title: "Agadir → Aeropuerto",
          description: [
            "Desayuno en el hotel con tranquilidad. Según el horario de tu vuelo, puedes aprovechar para un último paseo por la playa, una visita al museo amazigh (bereber) de Agadir o un hammam relajante antes del viaje.",
            "A la hora acordada, recogida privada y traslado al aeropuerto de Agadir-Al Massira (unos 25 minutos del centro). Tu conductor te ayudará con el equipaje y te dejará en la terminal correspondiente.",
            "Fin de nuestros servicios. ¡Bslama, hasta pronto! Si tu vuelo es tarde, podemos añadir una noche extra en Agadir o una excursión a Paradise Valley, un oasis de pozas turquesas entre montañas a solo una hora.",
          ],
          stay: "Fin del viaje", km: "25 km", drive: "Traslado", meals: "Desayuno",
          activities: ["Último paseo en Agadir", "Traslado privado al aeropuerto", "Opcional: Paradise Valley"],
        },
      ],
    },
  ],

  experiences: [
    { title: "Essaouira, la Medina UNESCO", tag: "Patrimonio Mundial", description: "Murallas portuguesas, puerto pesquero y ciudad del viento.", image: "/tours/8/q 1.webp" },
    { title: "Surf en Imsouane", tag: "Ola larga de África", description: "«The Cathedral» con derechas de hasta 800 metros.", image: "/tours/8/q 2.webp" },
    { title: "Marrakech imperial", tag: "Ciudad roja", description: "Plaza Jemaa el-Fna, Palacio Bahía y zocos tradicionales.", image: "/tours/8/q 3.webp" },
    { title: "Taghazout bohemio", tag: "Capital del surf", description: "Cafés frente al mar, Banana Beach y ambiente chill-out.", image: "/tours/8/q 4.webp" },
  ],

  gallery: [
    { src: "/tours/8/q 1.webp", alt: "Essaouira" },
    { src: "/tours/8/q 2.webp", alt: "Imsouane" },
    { src: "/tours/8/q 3.webp", alt: "Marrakech" },
    { src: "/tours/8/q 4.webp", alt: "Taghazout" },
    { src: "/tours/8/q 5.webp", alt: "Agadir" },
    { src: "/tours/8/q 6.webp", alt: "Costa atlántica" },
  ],

  included: [
    "Traslados aeropuerto (Marrakech llegada / Agadir salida)",
    "Vehículo privado 4x4 o minibús con A/C",
    "Conductor profesional durante todo el recorrido",
    "Guía local certificado en Marrakech",
    "5 noches de alojamiento en hoteles y riads seleccionados",
    "5 desayunos diarios",
    "Transporte completo del circuito",
    "Agua mineral a bordo cada día",
    "Asistencia 24/7 en español",
  ],
  notIncluded: [
    "Vuelos internacionales",
    "Almuerzos y cenas",
    "Bebidas durante las comidas",
    "Actividades opcionales (surf, kitesurf, hammam)",
    "Entradas a monumentos si aplican",
    "Seguro de viaje (recomendado)",
    "Propinas (opcionales) y gastos personales",
  ],

  seasons: [
    { name: "Primavera", months: "Mar – May", note: "Clima ideal, 22-28°C, playa perfecta", stars: 5 },
    { name: "Verano", months: "Jun – Ago", note: "Playa fresca (brisas), surf excelente", stars: 5 },
    { name: "Otoño", months: "Sep – Nov", note: "Mejor temporada de surf", stars: 5 },
    { name: "Invierno", months: "Dic – Feb", note: "Suave, 18-22°C, ideal para cultura", stars: 4 },
  ],

  packing: [
    "Ropa ligera de verano y bañador",
    "Chaqueta fina para las noches de Essaouira (viento)",
    "Calzado cómodo para medinas y playa",
    "Protector solar alto, gafas y sombrero",
    "Cámara y batería externa",
    "Si surfeas: licencia federativa recomendada",
  ],

  tips: [
    { title: "Moneda", text: "Dirham marroquí (MAD). Cambia en oficinas oficiales; tarjetas aceptadas en hoteles." },
    { title: "Viento en Essaouira", text: "Los alisios son constantes: lleva chaqueta fina incluso en verano." },
    { title: "Surf", text: "Alquiler de tablas y clases disponibles en Imsouane y Taghazout." },
    { title: "Electricidad", text: "Enchufes tipo C/E, 220 V · GMT+1." },
    { title: "Marisco", text: "Prueba las sardinas, el pulpo y la «pastilla» de marisco en Essaouira." },
  ],

  reviews: [
    { name: "María y Javier", country: "España", trip: "Pareja", date: "Mayo 2026", rating: 5, text: "Combinación perfecta: Marrakech nos enamoró y la costa atlántica nos relajó. Essaouira al atardecer, inolvidable." },
    { name: "Tom & Emma", country: "Reino Unido", trip: "Amigos", date: "Abril 2026", rating: 5, text: "Surfeamos en Imsouane y Taghazout. La ola de Cathedral es brutal. Hoteles frente al mar, perfectos." },
    { name: "Familia Dubois", country: "Francia", trip: "Familia", date: "Marzo 2026", rating: 5, text: "Viajamos con dos niños y fue ideal: playas, marisco fresco, sin prisas. El guía de Marrakech, excelente." },
    { name: "Lucía Fernández", country: "Argentina", trip: "Soltera", date: "Febrero 2026", rating: 5, text: "Essaouira y sus galerías de arte me enamoraron. Taghazout tiene el ambiente más bohemio del mundo." },
  ],

  faq: [
    { question: "¿Dónde finaliza el tour?", answer: "El tour finaliza en el aeropuerto de Agadir-Al Massira con traslado privado incluido. Si tu vuelo es al día siguiente, podemos añadir una noche extra." },
    { question: "¿Es un viaje con mucho desplazamiento?", answer: "No, es un recorrido equilibrado con distancias cortas (máximo 190 km) y muchas paradas para disfrutar del paisaje y las ciudades. Ideal para quienes quieren vivir cada destino sin prisas." },
    { question: "¿Se puede personalizar el itinerario?", answer: "Sí, el tour es totalmente personalizable: podemos añadir noches en Essaouira, incluir clases de surf, añadir una excursión a Paradise Valley o adaptar el ritmo a tus preferencias." },
    { question: "¿Es adecuado para familias?", answer: "Sí, es ideal para familias, parejas y grupos. Playas seguras, ciudades tranquilas, gastronomía variada y ritmo relajado. Los niños disfrutan especialmente del puerto de Essaouira y de las clases de surf." },
    { question: "¿Necesito saber surfear?", answer: "No, las olas de Imsouane («The Bay») y Taghazout son perfectas para principiantes. Hay alquiler de tablas y clases disponibles si quieres probar. Si no surfeas, disfrutas igual de las playas." },
    { question: "¿Cuál es la mejor época?", answer: "Todo el año es buena. Primavera y otoño son ideales por temperatura y surf; en verano la costa es fresca gracias a las brisas, mucho mejor que Marrakech (que puede superar los 40°C)." },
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

export default function GranRutaAtlanticaClient() {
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
              <Sparkles className="h-3.5 w-3.5" /> Tour privado · Ruta costera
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
                { icon: <Route className="h-4 w-4" />, label: "± 360 km" },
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
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-sky-100 text-sky-600">
                <Anchor className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-bold">Surf y playas</p>
                <p className="text-xs text-gray-500">Imsouane y Taghazout</p>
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
            { icon: <Hotel className="h-5 w-5" />, title: "Hoteles frente al mar", text: "Riads y hoteles seleccionados con encanto." },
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
              <Head num="01 · Resumen" title="6 días de cultura, océano y surf" />
              <div className="mt-6 space-y-4 text-base leading-relaxed text-gray-600">
                {tour.overview.split("\n\n").map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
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

            <section id="ruta" className="scroll-mt-32">
              <Head num="02 · Ruta" title="360 km de costa atlántica" sub="Mapa ilustrado con las 5 paradas en orden. Toca cualquier parada del panel para verla en Google Maps." />
              <div className="mt-8 flex flex-wrap items-center gap-x-2 gap-y-2 rounded-2xl border border-gray-200 bg-gray-50 p-4">
                {["Marrakech", "Essaouira", "Imsouane", "Taghazout", "Agadir"].map((stop, i, arr) => (
                  <Fragment key={stop}>
                    <span className="text-sm font-bold text-gray-800">{stop}</span>
                    {i < arr.length - 1 && <ArrowRight className="h-3.5 w-3.5 shrink-0 text-emerald-500" />}
                  </Fragment>
                ))}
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
                      <h3 className="font-bold">5 paradas</h3>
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
            La costa atlántica te espera.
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