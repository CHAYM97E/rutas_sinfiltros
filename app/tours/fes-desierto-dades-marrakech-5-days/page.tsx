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
  { num: 1, name: "Fez", x: 60, y: 28, side: "left" },
  { num: 2, name: "Ifrane", x: 62, y: 32, side: "right" },
  { num: 3, name: "Azrou", x: 60, y: 37, side: "left" },
  { num: 4, name: "Midelt", x: 64, y: 47, side: "right" },
  { num: 5, name: "Valle del Ziz", x: 68, y: 55, side: "right" },
  { num: 6, name: "Merzouga", x: 70, y: 70, side: "right" },
  { num: 7, name: "Rissani", x: 67, y: 72, side: "left" },
  { num: 8, name: "Todra Gorge", x: 55, y: 64, side: "left" },
  { num: 9, name: "Valle del Dades", x: 50, y: 67, side: "left" },
  { num: 10, name: "Ouarzazate", x: 41, y: 73, side: "left" },
  { num: 11, name: "Ait Ben Haddou", x: 36, y: 71, side: "left" },
  { num: 12, name: "Marrakech", x: 30, y: 62, side: "left" },
]

const ROUTE_ORDER = MAP_STOPS.map((s) => s.num)
const ALL_STOPS = MAP_STOPS.map((s) => s.name)

const mapFullUrl = `https://www.google.com/maps/dir/${[
  "Fez", "Ifrane", "Azrou", "Midelt", "Valle del Ziz",
  "Merzouga", "Rissani", "Todra Gorge", "Dades Valley",
  "Ouarzazate", "Ait Ben Haddou", "Marrakech",
].map((s) => encodeURIComponent(s)).join("/")}`

function RouteMap() {
  const points = ROUTE_ORDER.map((n) => MAP_STOPS.find((s) => s.num === n)!)
  const pathD = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ")

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-emerald-900/10 bg-[#10251f] shadow-xl">
      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-6">
        <div>
          <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-emerald-400">
            Morocco · Private Journey
          </p>
          <h3 className="mt-1 text-sm font-bold text-white sm:text-base">
            Fez to Marrakech
          </h3>
        </div>
        <span className="shrink-0 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-[10px] font-semibold text-emerald-300">
          12 Stops
        </span>
      </div>

      <div className="w-full px-2 py-3 sm:px-5 sm:py-5">
        <svg
          viewBox="0 0 100 100"
          className="mx-auto block h-auto w-full max-w-[680px]"
          role="img"
          aria-label="Mapa de la ruta desde Fez hasta Marrakech"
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
  title: "Ruta del Sahara",
  subtitle: "De Fez a Marrakech por las dunas de Merzouga",
  departure: "Fez",
  arrival: "Marrakech",
  duration: "5 Días",
  type: "Privado",
  heroImage: "/tourpic/fesdesertdadesmarrakech.webp",
  shortDescription:
    "De la medina imperial de Fez a las dunas doradas de Erg Chebbi y la ciudad roja de Marrakech. Un circuito completo por el corazón auténtico de Marruecos.",
  overview:
    "Este circuito de 5 días ofrece una experiencia auténtica por el sur de Marruecos. Desde las montañas del Medio Atlas hasta las dunas doradas de Merzouga, disfrutarás de noches inolvidables en el desierto, paisajes espectaculares y pueblos bereberes tradicionales antes de cruzar el Alto Atlas y llegar a la mágica Marrakech. El ritmo está pensado para vivir el Sahara con calma: dos noches en la zona de Merzouga, una en hotel y otra en campamento bereber bajo las estrellas.",

  stats: [
    { value: "1.100 km", label: "De ruta" },
    { value: "12", label: "Destinos únicos" },
    { value: "4", label: "Noches selectas" },
    { value: "4.9★", label: "Valoración media" },
  ],

  facts: [
    { icon: <CalendarDays className="h-4 w-4" />, label: "Disponibilidad", value: "Todo el año" },
    { icon: <Users className="h-4 w-4" />, label: "Grupo", value: "1 – 16 personas" },
    { icon: <Languages className="h-4 w-4" />, label: "Idiomas", value: "ES · EN · FR" },
    { icon: <Car className="h-4 w-4" />, label: "Vehículo", value: "4x4 o minibús con A/C" },
    { icon: <BedDouble className="h-4 w-4" />, label: "Alojamiento", value: "Hoteles y campamento" },
    { icon: <Utensils className="h-4 w-4" />, label: "Comidas", value: "Desayunos y cenas" },
    { icon: <Route className="h-4 w-4" />, label: "Distancia", value: "± 1.100 km" },
    { icon: <Compass className="h-4 w-4" />, label: "Ritmo", value: "Tranquilo en el desierto" },
  ],

  regions: [
    {
      icon: <Mountain className="h-4 w-4" />, title: "Medio Atlas y Ruta al Desierto", days: "Días 1 – 2",
      content: [
        {
          day: 1, title: "Fez → Ifrane → Azrou → Ziz → Merzouga",
          description: [
            "Salida temprana desde Fez rumbo al Medio Atlas. La carretera asciende entre encinas y almendros hasta Ifrane, la «Suiza marroquí», con sus tejados alpinos y su famoso león de piedra esculpido en 1930. Parada breve para fotos y un café en esta ciudad universitaria.",
            "Continuamos hasta el bosque de cedros de Azrou, uno de los más grandes del norte de África. Aquí es muy fácil ver monos de Berbería en libertad: se acercan confiados a los viajeros y aceptan frutos secos de la mano. Una experiencia inolvidable, sobre todo para los niños.",
            "Cruzamos Midelt, la «ciudad de las manzanas», y seguimos el valle del Ziz: un río de palmerales que serpentea entre gargantas, con paradas en el mirador de los Legionarios y las esclusas de Hassan Addakhil. Al atardecer, llegada a Merzouga. Cena y noche en hotel con vistas a las dunas de Erg Chebbi.",
          ],
          stay: "Hotel en Merzouga", km: "470 km", drive: "8 h", meals: "Desayuno + cena",
          activities: ["Ifrane, la Suiza marroquí", "Monos de Berbería en Azrou", "Valle del Ziz y miradores"],
        },
        {
          day: 2, title: "Exploración de Merzouga",
          description: [
            "Día completo para descubrir la región de Merzouga sin prisas. Por la mañana visitamos una familia nómada para conocer su forma de vida en el desierto: tiendas de pelo de camello, pan sobre la arena y el té con los niños que aprenden a leer bajo una haima.",
            "Continuamos con Khamlia, un pueblo habitado por familias de origen subsahariano traídas hace siglos por las caravanas. Sus músicos gnawa, declarados Patrimonio Inmaterial de la Humanidad por la UNESCO, te hipnotizarán con sus tambores y cánticos trance.",
            "Por la tarde, opcionalmente puedes hacer quad, buggy o una excursión en 4x4 por los alrededores para buscar fósiles de 360 millones de años. Si prefieres calma, tiempo libre en la piscina del hotel o lectura frente a las dunas. Segunda noche en Merzouga.",
          ],
          stay: "Hotel en Merzouga", meals: "Desayuno + cena",
          activities: ["Familia nómada", "Música gnawa de Khamlia", "Opcional: quad o 4x4"],
        },
      ],
    },
    {
      icon: <Tent className="h-4 w-4" />, title: "Desierto del Sahara y Gargantas", days: "Días 3 – 4",
      content: [
        {
          day: 3, title: "Merzouga → Desierto de Erg Chebbi",
          description: [
            "Mañana libre para disfrutar del hotel o dar un paseo matinal por las primeras dunas. Almuerzo tranquilo y, al caer la tarde, empieza la experiencia estrella del viaje.",
            "Sobre las 17:00, te esperan los dromedarios en la orilla del mar de arena: una hora y media de cabalgada entre las dunas de Erg Chebbi, algunas de hasta 150 m de altura. El silencio es absoluto, solo el rumor de la arena bajo las patas y el sol tiñendo el desierto de naranja.",
            "Llegada al campamento bereber de lujo: tiendas con cama real, baño privado y electricidad. Cena tradicional con tajín, cuscús y sopa harira, seguida de tambores alrededor del fuego. Cuando apagan las luces, el cielo es un espectáculo de estrellas y la Vía Láctea que no olvidarás.",
          ],
          stay: "Campamento de lujo en Erg Chebbi", km: "15 km", drive: "Camello + 4x4", meals: "Desayuno + cena",
          activities: ["Cabalgada al atardecer", "Dunas de Erg Chebbi (150 m)", "Noche bereber bajo las estrellas"],
        },
        {
          day: 4, title: "Desierto → Rissani → Todra → Valle del Dades",
          description: [
            "Hoy el despertador es el amanecer: sube a la duna más alta y contempla cómo el sol tiñe de oro las crestas de Erg Chebbi. Desayuno tranquilo en el campamento y regreso en 4x4 a Merzouga para ducha y check-out.",
            "Rumbo a Rissani, primera capital de la dinastía alauí en el siglo XVII. Su souk auténtico es uno de los más fascinantes del país, con el famoso «aparcamiento de burros» y el plato estrella: la medfouna, la «pizza bereber» rellena de carne, huevos y especias.",
            "Continuamos hacia las Gargantas del Todra: paredes de granito de 300 m de altura que se estrechan hasta apenas 10 m. Caminamos entre los palmerales y el río. Por la tarde, llegada al Valle del Dades: las famosas «curvas de la serpiente» y formaciones rocosas de los «dedos de mono». Cena y noche en hotel del valle.",
          ],
          stay: "Hotel en Valle del Dades", km: "280 km", drive: "4 h 30", meals: "Desayuno + cena",
          activities: ["Amanecer en las dunas", "Souk de Rissani y medfouna", "Gargantas del Todra (300 m)"],
        },
      ],
    },
    {
      icon: <Building2 className="h-4 w-4" />, title: "Ruta de las Mil Kasbahs y Alto Atlas", days: "Día 5",
      content: [
        {
          day: 5, title: "Dades → Ouarzazate → Ait Ben Haddou → Marrakech",
          description: [
            "Salida por la «Ruta de las Mil Kasbahs», atravesando el palmeral de Skoura con sus más de 700.000 palmeras y kasbahs centenarias asomando entre los huertos. Llegada a Ouarzazate, la «Hollywood de África», donde se han rodado películas desde Lawrence de Arabia hasta Gladiator.",
            "Visita a la joya del día: la Kasbah de Ait Ben Haddou, Patrimonio de la UNESCO desde 1987 y escenario de Juego de Tronos, La Momia y El Reino de los Cielos. Cruzamos el puente del río Ounila y subimos al granero para la panorámica más famosa de Marruecos.",
            "Cruzamos el Alto Atlas por el puerto de Tizi n'Tichka, a 2.260 m de altitud: una de las carreteras más espectaculares del país, con curvas vertiginosas, aldeas bereberes colgadas y vistas al Atlas nevado. Descenso hasta Marrakech y traslado a tu hotel o riad. ¡Bslama, hasta pronto!",
          ],
          stay: "Fin del viaje (Marrakech)", km: "350 km", drive: "6 h", meals: "Desayuno",
          activities: ["Palmeral de Skoura", "Ait Ben Haddou (UNESCO)", "Tizi n'Tichka (2.260 m)"],
        },
      ],
    },
  ],

  experiences: [
    { title: "Noche en el Sahara", tag: "Experiencia estrella", description: "Campamento de lujo, tambores bereberes y Vía Láctea.", image: "/tours/7/f 1.webp" },
    { title: "Ait Ben Haddou", tag: "Patrimonio UNESCO", description: "Kasbah de adobe, escenario de Juego de Tronos y Gladiator.", image: "/tours/7/f 2.webp" },
    { title: "Gargantas del Todra", tag: "Naturaleza", description: "Paredes de 300 m y palmerales en el cañón más famoso del Atlas.", image: "/tours/7/f 3.webp" },
    { title: "Monos de Azrou", tag: "Vida salvaje", description: "Cedros centenarios y macacos de Berbería en libertad.", image: "/tours/7/f 4.webp" },
  ],

  gallery: [
    { src: "/tours/7/f 1.webp", alt: "Dunas de Erg Chebbi" },
    { src: "/tours/7/f 2.webp", alt: "Ait Ben Haddou" },
    { src: "/tours/7/f 3.webp", alt: "Gargantas del Todra" },
    { src: "/tours/7/f 4.webp", alt: "Bosque de cedros de Azrou" },
    { src: "/tours/7/f 5.webp", alt: "Valle del Dades" },
    { src: "/tours/7/f 6.webp", alt: "Marrakech" },
  ],

  included: [
    "Vehículo privado 4x4 o minibús con A/C",
    "Recogida en Fez y traslado en Marrakech",
    "Conductor-guía de habla inglesa/española",
    "4 noches de alojamiento en hoteles seleccionados",
    "1 noche en campamento bereber de lujo en el desierto",
    "Paseo en camello por las dunas de Erg Chebbi",
    "Desayunos y cenas incluidos",
    "Agua mineral a bordo cada día",
    "Asistencia 24/7 en español",
  ],
  notIncluded: [
    "Vuelos internacionales",
    "Almuerzos y bebidas",
    "Entradas a monumentos no especificados",
    "Actividades opcionales (quad, buggy)",
    "Propinas (opcionales)",
    "Seguro de viaje (recomendado)",
    "Gastos personales",
  ],

  seasons: [
    { name: "Primavera", months: "Mar – May", note: "Clima ideal, valles verdes", stars: 5 },
    { name: "Verano", months: "Jun – Ago", note: "Calor intenso en el desierto (45°C)", stars: 3 },
    { name: "Otoño", months: "Sep – Nov", note: "Perfecto para desierto y montañas", stars: 5 },
    { name: "Invierno", months: "Dic – Feb", note: "Días soleados, noches frías en dunas", stars: 4 },
  ],

  packing: [
    "Ropa ligera y transpirable",
    "Chaqueta ligera para las noches del desierto",
    "Calzado cómodo para caminar en medinas y gargantas",
    "Protector solar, gafas y sombrero",
    "Cámara y batería externa",
    "Efectivo en dirhams para compras pequeñas",
  ],

  tips: [
    { title: "Moneda", text: "Dirham marroquí (MAD). Cambia en oficinas oficiales; tarjetas aceptadas en hoteles." },
    { title: "Vestimenta", text: "Ligera pero respetuosa en medinas y zonas rurales." },
    { title: "Regateo", text: "Parte de la cultura en los zocos: con sonrisa y paciencia." },
    { title: "Electricidad", text: "Enchufes tipo C/E, 220 V · GMT+1." },
    { title: "Monos de Azrou", text: "No lleves comida en la mano ni objetos brillantes." },
  ],

  reviews: [
    { name: "Ana y Carlos", country: "España", trip: "Pareja", date: "Abril 2026", rating: 5, text: "El día en el desierto fue el mejor de nuestra vida. El campamento precioso, los músicos gnawa increíbles y el amanecer en las dunas, inolvidable." },
    { name: "Tom & Emma", country: "Reino Unido", trip: "Amigos", date: "Marzo 2026", rating: 5, text: "Itinerario muy bien pensado: dos noches en Merzouga te dan tiempo real para vivir el Sahara. El conductor fue excelente." },
    { name: "Familia Dubois", country: "Francia", trip: "Familia", date: "Febrero 2026", rating: 5, text: "Nuestros hijos no paran de hablar de los monos de Azrou y del paseo en camello. Todo perfecto, hoteles muy cuidados." },
    { name: "Lucía Fernández", country: "Argentina", trip: "Soltera", date: "Enero 2026", rating: 5, text: "Ait Ben Haddou y Todra superaron mis expectativas. El guía conocía cada rincón y la historia de cada kasbah." },
  ],

  faq: [
    { question: "¿Cuántas noches se pasan en Merzouga?", answer: "El circuito incluye dos noches en la zona de Merzouga: una en hotel con vistas a las dunas y otra en campamento bereber de lujo en pleno desierto de Erg Chebbi." },
    { question: "¿Está incluido el paseo en camello?", answer: "Sí, el paseo en camello (dromedario) por las dunas de Erg Chebbi al atardecer está incluido, con noche en campamento bereber. Si prefieres, puedes subir en 4x4." },
    { question: "¿Qué ropa se recomienda llevar?", answer: "Ropa cómoda y transpirable para el día, gafas de sol, protector solar y una chaqueta ligera o forro polar para las noches en el desierto, donde las temperaturas bajan." },
    { question: "¿Es seguro viajar al desierto?", answer: "Totalmente. Marruecos es uno de los países más seguros del norte de África y nuestro conductor te acompaña 24/7 en cada etapa." },
    { question: "¿Se puede alargar el tour?", answer: "Sí, podemos añadir noches en Fez antes del tour, pasar una noche en Marrakech al final, o incluir días extra en Chefchaouen o Essaouira." },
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

export default function FesDesiertoDadesMarrakechClient() {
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
              <Sparkles className="h-3.5 w-3.5" /> Tour privado · 5 días · 2 noches en el Sahara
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
                { icon: <Route className="h-4 w-4" />, label: "± 1.100 km" },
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
                {["A", "T", "D", "L"].map((c, i) => (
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
                <p className="text-sm font-bold">2 noches en el Sahara</p>
                <p className="text-xs text-gray-500">1 hotel + 1 campamento</p>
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
            { icon: <Hotel className="h-5 w-5" />, title: "Alojamientos selectos", text: "Hoteles probados por nuestro equipo." },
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
              <Head num="01 · Resumen" title="Un viaje auténtico al corazón de Marruecos" sub={tour.overview} />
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
              <Head num="02 · Ruta" title="1.100 km trazados" sub="Mapa ilustrado con las 12 paradas en orden. Toca cualquier parada del panel para verla en Google Maps." />
              <div className="mt-8 flex flex-wrap items-center gap-x-2 gap-y-2 rounded-2xl border border-gray-200 bg-gray-50 p-4">
                {["Fez", "Ifrane", "Merzouga", "Todra Gorge", "Dades", "Ait Ben Haddou", "Marrakech"].map((stop, i, arr) => (
                  <Fragment key={stop}>
                    <span className="text-sm font-bold text-gray-800">{stop}</span>
                    {i < arr.length - 1 && <ArrowRight className="h-3.5 w-3.5 shrink-0 text-emerald-500" />}
                  </Fragment>
                ))}
                <span className="ml-auto rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-bold text-emerald-700">
                  +5 paradas intermedias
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
                      <h3 className="font-bold">12 paradas</h3>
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