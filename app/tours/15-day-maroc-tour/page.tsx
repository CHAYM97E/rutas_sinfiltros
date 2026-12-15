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

const MAP_STOPS = [
  { num: 1, name: "Agadir", x: 245, y: 520, side: "left" as const },
  { num: 2, name: "Taroudant", x: 320, y: 445, side: "right" as const },
  { num: 3, name: "Taliouine", x: 390, y: 375, side: "right" as const },
  { num: 4, name: "Ouarzazate", x: 485, y: 315, side: "right" as const },
  { num: 5, name: "Boumalne Dades", x: 565, y: 265, side: "right" as const },
  { num: 6, name: "Tinghir", x: 620, y: 300, side: "right" as const },
  { num: 7, name: "Merzouga", x: 735, y: 350, side: "right" as const },
  { num: 8, name: "Rissani", x: 690, y: 390, side: "left" as const },
  { num: 9, name: "Zagora", x: 565, y: 430, side: "left" as const },
  { num: 10, name: "M'Hamid", x: 510, y: 485, side: "left" as const },
  { num: 11, name: "Foum Zguid", x: 420, y: 510, side: "left" as const },
  { num: 12, name: "Tata", x: 345, y: 485, side: "left" as const },
  { num: 13, name: "Essaouira", x: 155, y: 350, side: "left" as const },
  { num: 14, name: "Marrakech", x: 350, y: 290, side: "left" as const },
]

const ROUTE_ORDER = MAP_STOPS.map((stop) => stop.num)
const ALL_STOPS = MAP_STOPS.map((stop) => stop.name)

const mapFullUrl = `https://www.google.com/maps/dir/${ALL_STOPS.map((stop) => encodeURIComponent(stop)).join("/")}`

function RouteMap() {
  const [activeStop, setActiveStop] = useState<number | null>(null)

  const routePoints = ROUTE_ORDER
    .map((num) => MAP_STOPS.find((stop) => stop.num === num))
    .filter(Boolean) as typeof MAP_STOPS

  const routePath = routePoints
    .map((stop, index) => `${index === 0 ? "M" : "L"} ${stop.x} ${stop.y}`)
    .join(" ")

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-amber-900/20 bg-[#101b1b] shadow-2xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-4 sm:px-6">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-amber-400">
            Morocco · Grand Route
          </p>
          <h3 className="mt-1 text-lg font-bold text-white sm:text-xl">
            The Ultimate Moroccan Journey
          </h3>
        </div>
        <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-300">
          {MAP_STOPS.length} Destinations
        </span>
      </div>

      <div className="relative w-full">
        <svg
          viewBox="0 0 900 650"
          className="block h-auto w-full"
          role="img"
          aria-label="Map of the Grand Tour of Morocco with fourteen destinations"
        >
          <defs>
            <linearGradient id="mapLand" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#263b32" />
              <stop offset="100%" stopColor="#172923" />
            </linearGradient>
            <linearGradient id="mapSea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#132c36" />
              <stop offset="100%" stopColor="#0c202b" />
            </linearGradient>
            <linearGradient id="routeGradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fbbf24" />
              <stop offset="100%" stopColor="#f97316" />
            </linearGradient>
            <filter id="mapGlow">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <pattern id="mapTexture" width="38" height="38" patternUnits="userSpaceOnUse">
              <path d="M0 38L38 0M-10 10L10 -10M28 48L48 28" stroke="#ffffff" strokeOpacity=".025" strokeWidth="1" />
            </pattern>
          </defs>

          <rect width="900" height="650" fill="url(#mapSea)" />

          {Array.from({ length: 12 }).map((_, i) => (
            <path
              key={i}
              d={`M ${i * 90 - 30} ${70 + i * 35} Q ${i * 90 + 30} ${90 + i * 35} ${i * 90 + 70} ${70 + i * 35}`}
              fill="none"
              stroke="#6ba3a8"
              strokeOpacity=".08"
              strokeWidth="1.5"
            />
          ))}

          <path
            d="M125 0 L900 0 L900 650 L0 650 L0 520 L65 470 L95 390 L115 310 L105 230 L130 160 Z"
            fill="url(#mapLand)"
            stroke="#8eaa83"
            strokeOpacity=".35"
            strokeWidth="2"
          />
          <path
            d="M125 0 L900 0 L900 650 L0 650 L0 520 L65 470 L95 390 L115 310 L105 230 L130 160 Z"
            fill="url(#mapTexture)"
          />

          <path
            d="M250 160 Q370 90 500 155 T760 170 M180 250 Q320 190 450 235 T760 250 M220 370 Q350 300 510 350 T780 370 M170 480 Q350 410 530 460 T790 480"
            fill="none"
            stroke="#d6c59b"
            strokeOpacity=".12"
            strokeWidth="2"
          />

          <path
            d="M330 180 Q390 145 450 190 L510 220 L480 270 L420 260 L370 230 Z"
            fill="#b8a77b"
            fillOpacity=".12"
          />
          <path
            d="M500 380 Q610 330 760 390 L800 520 L650 580 L500 530 L430 450 Z"
            fill="#d1a35b"
            fillOpacity=".12"
          />

          <text x="35" y="315" fill="#8fb4bb" fontSize="17" letterSpacing="5" transform="rotate(-90 35 315)" opacity=".65">
            ATLANTIC OCEAN
          </text>
          <text x="615" y="545" fill="#d8b879" fontSize="22" fontWeight="700" letterSpacing="8" opacity=".25">
            SAHARA
          </text>
          <text x="420" y="205" fill="#d8c9a2" fontSize="14" letterSpacing="5" opacity=".3">
            HIGH ATLAS
          </text>

          <path
            d={routePath}
            fill="none"
            stroke="#f59e0b"
            strokeOpacity=".13"
            strokeWidth="13"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#mapGlow)"
          />
          <path
            d={routePath}
            fill="none"
            stroke="url(#routeGradient)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="9 7"
          />

          {MAP_STOPS.map((stop) => {
            const isActive = activeStop === stop.num
            const labelX = stop.x + (stop.side === "right" ? 19 : -19)
            const anchor = stop.side === "right" ? "start" : "end"

            return (
              <g
                key={stop.num}
                onMouseEnter={() => setActiveStop(stop.num)}
                onMouseLeave={() => setActiveStop(null)}
                onClick={() => setActiveStop(isActive ? null : stop.num)}
                className="cursor-pointer"
              >
                <circle cx={stop.x} cy={stop.y} r={isActive ? 22 : 17} fill="#f59e0b" opacity=".13" />
                <circle
                  cx={stop.x}
                  cy={stop.y}
                  r={isActive ? 13 : 11}
                  fill={isActive ? "#fbbf24" : "#172923"}
                  stroke="#fbbf24"
                  strokeWidth="2.5"
                />
                <text
                  x={stop.x}
                  y={stop.y + 4}
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="800"
                  fill={isActive ? "#172923" : "#fbbf24"}
                >
                  {stop.num}
                </text>
                <path
                  d={`M ${stop.x + (stop.side === "right" ? 12 : -12)} ${stop.y} L ${labelX + (stop.side === "right" ? -5 : 5)} ${stop.y}`}
                  stroke="#fbbf24"
                  strokeOpacity=".65"
                  strokeWidth="1"
                />
                <text
                  x={labelX}
                  y={stop.y + 4}
                  textAnchor={anchor}
                  fontSize="13"
                  fontWeight={isActive ? "800" : "600"}
                  fill={isActive ? "#fbbf24" : "#f3ead7"}
                  paintOrder="stroke"
                  stroke="#172923"
                  strokeWidth="4"
                  strokeLinejoin="round"
                >
                  {stop.name}
                </text>
              </g>
            )
          })}

          <g transform="translate(835 55)">
            <circle r="25" fill="#ffffff" fillOpacity=".05" stroke="#ffffff" strokeOpacity=".2" />
            <path d="M0 -16 L6 5 L0 1 L-6 5 Z" fill="#fbbf24" />
            <text x="0" y="-31" textAnchor="middle" fontSize="10" fill="#d6d3c8" fontWeight="700">N</text>
          </g>

          <text x="28" y="615" fontSize="11" fill="#a8b6a7" letterSpacing="2">
            RUTA SIN FILTROS
          </text>
          <text x="870" y="615" textAnchor="end" fontSize="10" fill="#a8b6a7" letterSpacing="1">
            MOROCCO · 2026
          </text>
        </svg>
      </div>

      <div className="flex flex-col gap-3 border-t border-white/10 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-stone-300">
          <span className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            Route stops
          </span>
          <span className="flex items-center gap-2">
            <span className="h-0.5 w-5 bg-orange-400" />
            Journey route
          </span>
        </div>
        <a
          href={mapFullUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/10 px-4 py-2.5 text-xs font-bold text-amber-300 transition hover:bg-amber-400/20"
        >
          Open route in Google Maps
          <ArrowUpRight className="h-4 w-4" />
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
  title: "Gran Tour de Marruecos",
  subtitle: "15 días entre dunas, medinas y montañas",
  departure: "Agadir",
  arrival: "Marrakech",
  duration: "15 Días",
  type: "Privado",
  heroImage: "/tourpic/morocco15days.webp",
  shortDescription:
    "Un viaje íntimo por el corazón de Marruecos: dunas doradas, medinas milenarias y montañas del Atlas, en un itinerario privado diseñado a tu ritmo.",
  overview:
    "Diseñado para viajeros que buscan autenticidad sin renunciar al confort, este tour privado recorre Marruecos de sur a norte. Desde las playas atlánticas de Agadir hasta las montañas del Rif, pasando por el desierto de Merzouga, las ciudades imperiales y la mágica Chefchaouen. Cada noche duermes en alojamientos cuidadosamente seleccionados: riads boutique, hoteles con encanto y un campamento de lujo bajo las estrellas del Sáhara.",

  stats: [
    { value: "2.400 km", label: "De ruta por Marruecos" },
    { value: "13", label: "Destinos únicos" },
    { value: "15", label: "Noches seleccionadas" },
    { value: "4.9★", label: "Valoración media" },
  ],

  facts: [
    { icon: <CalendarDays className="h-4 w-4" />, label: "Disponibilidad", value: "Todo el año" },
    { icon: <Users className="h-4 w-4" />, label: "Grupo", value: "1 – 16 personas" },
    { icon: <Languages className="h-4 w-4" />, label: "Idiomas", value: "ES · EN · FR" },
    { icon: <Car className="h-4 w-4" />, label: "Vehículo", value: "4x4 o minibús con A/C" },
    { icon: <BedDouble className="h-4 w-4" />, label: "Alojamiento", value: "Hoteles 4★, riads y campamento" },
    { icon: <Utensils className="h-4 w-4" />, label: "Comidas", value: "15 desayunos + cena en el desierto" },
    { icon: <Route className="h-4 w-4" />, label: "Distancia", value: "± 2.400 km" },
    { icon: <Compass className="h-4 w-4" />, label: "Ritmo", value: "Tranquilo y flexible" },
  ],

  regions: [
    {
      icon: <Waves className="h-4 w-4" />, title: "Costa Atlántica y Sur", days: "Días 1 – 3",
      content: [
        {
          day: 1, title: "Llegada a Agadir",
          description: [
            "Tu viaje comienza en el aeropuerto de Agadir–Al Massira, donde tu conductor te recibirá con un cartel con tu nombre y te ayudará con el equipaje. Traslado privado de unos 25 minutos hasta tu hotel frente al mar, con tiempo para hacer el check-in con tranquilidad.",
            "La tarde es libre para tomar contacto con la ciudad: Agadir presume de 10 km de playa de arena dorada, una animada marina y la Kasbah reconstruida en la colina, desde donde la puesta de sol regala una de las mejores panorámicas de la costa atlántica.",
            "Al atardecer, tu guía te acompañará con un té de menta de bienvenida para repasar juntos los detalles del tour, resolver dudas y ajustar cualquier experiencia a tu medida.",
          ],
          stay: "Hotel 4★ Agadir", km: "25 min", drive: "Traslado", meals: "—",
          activities: ["Recogida privada en el aeropuerto", "Playa o kasbah al atardecer", "Briefing con té de menta"],
        },
        {
          day: 2, title: "Agadir: día libre",
          description: [
            "Día completo a tu ritmo en la capital del sur. Puedes empezar con un paseo por el paseo marítimo y la plaza de la Reconstrucción, o relajarte en la playa con vistas al Atlántico.",
            "Si te apetece descubrir la ciudad, acércate al Souk El Had: uno de los zocos más grandes de África, con más de 6.000 puestos de especias, artesanía, dátiles y aceite de argán. El puerto pesquero, con sus parrillas de pescado fresco, es otra visita imprescindible.",
            "Como opción, te proponemos una excursión a los platanerales de Massa o a Paradise Valley, un oasis de pozas turquesas entre montañas a solo una hora de la ciudad.",
          ],
          stay: "Hotel 4★ Agadir", meals: "Desayuno",
          activities: ["Souk El Had (6.000 puestos)", "Puerto pesquero y parrillas", "Opcional: Paradise Valley"],
        },
        {
          day: 3, title: "Agadir → Ouarzazate",
          description: [
            "Salida tempranera para cruzar el Alto Atlas por el puerto de Tizi n'Test (2.092 m), una de las carreteras más espectaculares de Marruecos, colgada sobre valles de aldeas bereberes escalonadas en terrazas.",
            "En el camino haremos una parada en Taroudant, la «pequeña Marrakech», rodeada por 6 km de murallas de adobe que aún conservan sus puertas monumentales y su ambiente de ciudad caravana.",
            "Antes de llegar, visita a la joya del día: la Kasbah de Ait Ben Haddou, Patrimonio de la UNESCO y escenario de Gladiator, Juego de Tronos y Lawrence de Arabia. Al atardecer, sus torres de adobe se encienden en tonos dorados. Noche en un riad con encanto en Ouarzazate, la «puerta del desierto».",
          ],
          stay: "Riad Ouarzazate", km: "470 km", drive: "6 h 30", meals: "Desayuno",
          activities: ["Puerto de Tizi n'Test (2.092 m)", "Murallas de Taroudant", "Ait Ben Haddou (UNESCO)"],
        },
      ],
    },
    {
      icon: <Tent className="h-4 w-4" />, title: "El Desierto del Sáhara", days: "Días 4 – 7",
      content: [
        {
          day: 4, title: "Ouarzazate → Dades → Merzouga",
          description: [
            "Tras el desayuno, seguimos la «Ruta de las Mil Kasbahs» atravesando el palmeral de Skoura, con más de 700.000 palmeras y kasbahs centenarias asomando entre los huertos.",
            "Subimos por el valle del Dades hasta sus gargantas: los curiosos «dedos de mono» de roca erosionada y las vertiginosas curvas de la carretera panorámica. Almuerzo en Boumalne Dades y, por la tarde, las imponentes Gargantas del Todra, con paredes de granito de 300 m que estrechan el cañón hasta apenas unos metros.",
            "Continuamos por Erfoud y sus palmerales hasta Merzouga. Al llegar, te esperan los dromedarios: cabalgada al atardecer por las dunas de Erg Chebbi hasta tu campamento de lujo. Cena bereber, tambores alrededor del fuego y un cielo repleto de estrellas que no olvidarás.",
          ],
          stay: "Campamento de lujo", km: "410 km", drive: "6 h", meals: "Desayuno + cena",
          activities: ["Palmeral de Skoura", "Gargantas del Dades y Todra", "Dromedario al atardecer", "Cena bereber bajo las estrellas"],
        },
        {
          day: 5, title: "Dunas de Erg Chebbi",
          description: [
            "Hoy el despertador es el amanecer: sube a la duna más alta y contempla cómo el sol tiñe de naranja el mar de arena de Erg Chebbi, con dunas de hasta 150 m de altura. Desayuno tranquilo en el campamento.",
            "Por la mañana visitamos una familia nómada para conocer su forma de vida en el desierto, y el pueblo de Khamlia, donde sus habitantes de origen subsahariano te hipnotizarán con música gnawa, declarada Patrimonio Inmaterial de la Humanidad.",
            "La tarde es tuya: sandboard en las dunas, excursión opcional en quad o 4x4, o simplemente silencio y lectura frente al horizonte. Segunda noche en el campamento con música y estrellas.",
          ],
          stay: "Campamento de lujo", meals: "Desayuno + cena",
          activities: ["Amanecer en Erg Chebbi", "Familia nómada y música gnawa", "Sandboard o quad (opcional)"],
        },
        {
          day: 6, title: "Rissani y Erfoud",
          description: [
            "Hoy exploramos los alrededores del desierto. En Rissani, primera capital de la dinastía alauí, descubrirás un souk auténtico donde aún se celebra el famoso «aparcamiento de burros» y se come el mejor medfouna (la «pizza bereber»).",
            "Continuamos hacia Erfoud, conocida como la capital mundial de los fósiles: sus talleres tallan mármol con orthoceras de 360 millones de años, y puedes llevarte una pieza única a casa.",
            "Regreso al campamento con la tarde libre para subir a lo alto de las dunas grandes y despedir el sol desde la mejor butaca del Sáhara.",
          ],
          stay: "Campamento de lujo", km: "90 km", drive: "1 h 30", meals: "Desayuno + cena",
          activities: ["Souk de Rissani y medfouna", "Talleres de fósiles de Erfoud", "Atardecer desde la gran duna"],
        },
        {
          day: 7, title: "Merzouga → Midelt",
          description: [
            "Dejamos atrás las dunas y seguimos el valle del Ziz: un río de palmerales que serpentea entre gargantas, con paradas en el mirador de los Legionarios y el manantial azul de Ain Khadra.",
            "Cruzamos Errachidia y vemos cómo el paisaje cambia del desierto a las mesetas del Medio Atlas, entre bosques de cedros y aldeas bereberes de adobe rojo.",
            "Llegada a Midelt, la «ciudad de las manzanas», a los pies del Jbel Ayachi (3.757 m). Visita a sus talleres de minerales y noche tranquila en un hotel de montaña con chimenea.",
          ],
          stay: "Hotel de montaña", km: "320 km", drive: "4 h 30", meals: "Desayuno",
          activities: ["Valle del Ziz y miradores", "Bosques de cedros del Atlas", "Talleres de minerales de Midelt"],
        },
      ],
    },
    {
      icon: <Building2 className="h-4 w-4" />, title: "Ciudades Imperiales", days: "Días 8 – 9",
      content: [
        {
          day: 8, title: "Midelt → Fes",
          description: [
            "Rumbo a la capital espiritual de Marruecos atravesando el Medio Atlas. Parada en Azrou, rodeada de bosques de cedros donde es fácil ver monos de Berbería en libertad; un té en el bosque es casi obligatorio.",
            "Continuamos por Ifrane, la «Suiza marroquí», con sus tejados alpinos y jardines impecables, antes de descender hacia los olivares que anuncian Fes.",
            "Llegada y tarde libre: te recomendamos subir al mirador de las Tumbas Meriníes para ver la medina encenderse al atardecer, un espectáculo de antenas, minaretes y murallas doradas.",
          ],
          stay: "Riad histórico Fes", km: "200 km", drive: "3 h", meals: "Desayuno",
          activities: ["Cedros y monos de Azrou", "Ifrane, la Suiza marroquí", "Atardecer desde las Tumbas Meriníes"],
        },
        {
          day: 9, title: "Fes: ciudad imperial",
          description: [
            "Día completo con guía local en la medina viva más grande del mundo (9.000 callejuelas). Empezamos por la puerta azul de Bab Boujloud y las madrasas de Bou Inania y Attarine, joyas del arte meriní con sus mosaicos y yeserías.",
            "Visitamos la universidad de Al-Qarawiyyin, fundada en el año 859 por Fatima al-Fihri y considerada la más antigua del mundo, y los famosos curtidores Chouara, donde las pieles se tiñen a mano como hace siglos.",
            "Tarde libre para perderte entre zocos de artesanos: cerámica azul, latón, cuero. Te sugerimos cenar en un restaurante-palacio con vistas a la medina iluminada.",
          ],
          stay: "Riad histórico Fes", meals: "Desayuno",
          activities: ["Madrasas y Bab Boujloud", "Al-Qarawiyyin (año 859)", "Curtidores Chouara", "Zocos de artesanos"],
        },
      ],
    },
    {
      icon: <Mountain className="h-4 w-4" />, title: "El Norte Mágico", days: "Días 10 – 12",
      content: [
        {
          day: 10, title: "Fes → Chefchaouen",
          description: [
            "Dejamos Fes rumbo al Rif. El paisaje se vuelve de olivares, alcornoques y montañas verdes, con paradas fotográficas en pueblos de montaña.",
            "Llegada a Chefchaouen, la perla azul de Marruecos. Sus callejuelas pintadas de azul y blanco, sus macetas de geranios y su luz suave la convierten en uno de los lugares más fotografiados del país.",
            "Tarde libre para la plaza Uta el-Hammam, la kasbah y sus cafés. Al atardecer, sube a la mezquita española: la vista de la ciudad azul sobre el valle del Rif es el broche perfecto del día.",
          ],
          stay: "Hotel boutique", km: "250 km", drive: "4 h", meals: "Desayuno",
          activities: ["Callejuelas azules", "Plaza Uta el-Hammam", "Atardecer en la mezquita española"],
        },
        {
          day: 11, title: "Excursión a Akchour",
          description: [
            "Tras el desayuno, una hora de pista entre montañas te lleva al Parque Nacional de Talassemtane, donde el río talla piscinas naturales de color esmeralda.",
            "Elige tu aventura: la caminata suave hasta el «Puente de Dios», un arco natural de roca sobre el desfiladero, o la ruta más larga hasta las cascadas de Akchour, de más de 100 m de caída. En verano, baño en las pozas.",
            "Almuerzo en restaurantes a orillas del río y regreso a Chefchaouen con la tarde libre para las últimas fotos y compras de jabón de ajo y queso de cabra de la región.",
          ],
          stay: "Hotel boutique", km: "60 km", drive: "1 h", meals: "Desayuno",
          activities: ["Puente de Dios", "Cascadas de Akchour", "Baño en pozas (verano)"],
        },
        {
          day: 12, title: "Chefchaouen → Tánger",
          description: [
            "Mañana libre para despedirte de la ciudad azul con calma: la luz de primera hora es la mejor para fotografiar sus rincones sin multitudes.",
            "Salida hacia Tánger, la ciudad del Estrecho, encrucijada de África y Europa. Visita a la kasbah, la medina y el mítico Café Hafa, con más de 100 años y vistas directas a España.",
            "Si el tiempo lo permite, cabo Espartel, donde el Atlántico y el Mediterráneo se encuentran, y las cuevas de Hércules, con su ventana al mar en forma de África.",
          ],
          stay: "Hotel Tánger", km: "110 km", drive: "2 h", meals: "Desayuno",
          activities: ["Kasbah y Café Hafa", "Cabo Espartel", "Cuevas de Hércules (opcional)"],
        },
      ],
    },
    {
      icon: <Globe2 className="h-4 w-4" />, title: "Costa y Ciudades Reales", days: "Días 13 – 15",
      content: [
        {
          day: 13, title: "Tánger → Rabat → Casablanca",
          description: [
            "Bajamos por la costa atlántica hasta Rabat, la elegante capital administrativa. Paseamos por la Kasbah de los Udayas, con sus callejones blancos y azules, la Torre Hassan y el Mausoleo de Mohamed V, obra maestra del arte alauí.",
            "Almuerzo en la marina con vistas al Bouregreg y continuación hacia Casablanca, la metrópoli económica del reino.",
            "Visita a la Mezquita Hassan II, una de las pocas abiertas a no musulmanes: su minarete de 210 m es el más alto del mundo y su sala se abre sobre el océano. Noche en Casablanca.",
          ],
          stay: "Hotel Casablanca", km: "340 km", drive: "4 h", meals: "Desayuno",
          activities: ["Kasbah de los Udayas", "Torre Hassan y Mausoleo", "Mezquita Hassan II"],
        },
        {
          day: 14, title: "Casablanca → Marrakech",
          description: [
            "Mañana para descubrir la Casablanca auténtica: el barrio Habous con sus libreros y pastelerías, la plaza de las Naciones Unidas y la Corniche frente al Atlántico.",
            "Autopista hacia Marrakech (2 h 30). Al acercarte, el Atlas nevado al fondo y los primeros palmerales anuncian la ciudad roja.",
            "Tarde y noche libres para el gran espectáculo: la plaza Jemaa el-Fna, declarada Patrimonio Inmaterial de la Humanidad, se llena de cuentacuentos, músicos gnaoua, encantadores de serpientes y puestos de comida. Te reservamos una terraza con vistas para cenar sobre el escenario.",
          ],
          stay: "Riad de lujo", km: "240 km", drive: "2 h 30", meals: "Desayuno",
          activities: ["Barrio Habous", "Jemaa el-Fna al atardecer", "Cena en terraza con vistas"],
        },
        {
          day: 15, title: "Marrakech: día completo",
          description: [
            "Último día, y lo aprovechamos: con guía local visitamos el Jardín Majorelle y su azul intenso (el refugio de Yves Saint Laurent), el palacio Bahía con sus patios de cedro y mosaicos, y las Tumbas Saadíes redescubiertas en 1917.",
            "Tarde para los souks de la medina: el zoco de los tintoreros, los latoneros, las montañas de especias. Un té en una terraza con vistas a la Koutoubia es la despedida perfecta.",
            "Según tu horario de vuelo, traslado privado al aeropuerto o a tu hotel, con el corazón lleno de Marruecos. Fin de nuestros servicios. ¡Hasta pronto, o como se dice aquí: bslama!",
          ],
          stay: "Fin del viaje", meals: "Desayuno",
          activities: ["Jardín Majorelle y palacio Bahía", "Souks y Koutoubia", "Traslado privado final"],
        },
      ],
    },
  ],

  experiences: [
    { title: "Noche en el Sáhara", tag: "Experiencia estrella", description: "Campamento de lujo, música gnawa y cielo estrellado en Erg Chebbi.", image: "/tours/6/b 1.webp" },
    { title: "Kasbah Ait Ben Haddou", tag: "Patrimonio UNESCO", description: "Adobe centenario, escenario de Gladiator y Juego de Tronos.", image: "/tours/6/b 2.webp" },
    { title: "Chefchaouen azul", tag: "La perla del Rif", description: "Callejuelas azules y atardeceres desde la mezquita española.", image: "/tours/6/b 3.webp" },
    { title: "Medina de Fes", tag: "Ciudad imperial", description: "9.000 callejuelas y el alma viva de Marruecos.", image: "/tours/6/b 4.webp" },
  ],

  gallery: [
    { src: "/tours/6/b 1.webp", alt: "Dunas de Erg Chebbi" },
    { src: "/tours/6/b 5.webp", alt: "Gargantas del Todra" },
    { src: "/tours/6/b 3.webp", alt: "Chefchaouen" },
    { src: "/tours/6/b 2.webp", alt: "Ait Ben Haddou" },
    { src: "/tours/6/b 6.webp", alt: "Marrakech" },
    { src: "/tours/6/b 4.webp", alt: "Medina de Fes" },
  ],

  included: [
    "Traslados privados aeropuerto / hotel",
    "Vehículo 4x4 o minibús de lujo con A/C",
    "Conductor-guía profesional multilingüe",
    "15 noches: hoteles 4★, riads y campamento de lujo",
    "15 desayunos + cena especial en el desierto",
    "Paseo en dromedario al atardecer",
    "Guía local certificado en Fes y Marrakech",
    "Entradas a monumentos indicados",
    "Agua mineral a bordo cada día",
    "Asistencia 24/7 en español",
  ],
  notIncluded: [
    "Vuelos internacionales",
    "Almuerzos y cenas (salvo la del desierto)",
    "Bebidas durante las comidas",
    "Entradas no especificadas",
    "Propinas (opcional)",
    "Seguro de viaje (recomendado)",
    "Gastos personales",
  ],

  seasons: [
    { name: "Primavera", months: "Mar – May", note: "Clima ideal, valles verdes", stars: 5 },
    { name: "Verano", months: "Jun – Ago", note: "Calor en el desierto, costa fresca", stars: 3 },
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
    { name: "Laura y Carlos", country: "España", trip: "Luna de miel", date: "Marzo 2026", rating: 5, text: "El viaje de nuestra vida. El conductor-guía fue encantador, los riads preciosos y la noche en el desierto, inolvidable." },
    { name: "Emma & Tom", country: "Reino Unido", trip: "Pareja", date: "Febrero 2026", rating: 5, text: "Itinerario completísimo y con buen ritmo. Chefchaouen y Fes nos enamoraron. Respuesta rapidísima por WhatsApp." },
    { name: "Familia Schneider", country: "Alemania", trip: "Familia", date: "Noviembre 2025", rating: 5, text: "Con dos niños, todo fácil y seguro. Vehículo cómodo, hoteles excelentes y el dromedario fue su momento favorito." },
    { name: "Sofía Martín", country: "Argentina", trip: "Amigas", date: "Enero 2026", rating: 5, text: "Marruecos superó mis expectativas. El guía conocía historia, gastronomía y rincones que no salen en las guías." },
  ],

  faq: [
    { question: "¿Puedo ajustar el tour según mis intereses?", answer: "Sí, es 100% personalizable: más noches en el desierto, menos ciudades, experiencias gastronómicas o un ritmo más relajado." },
    { question: "¿Qué tipo de vehículo se utiliza?", answer: "4x4 Toyota Land Cruiser o minibuses Mercedes con aire acondicionado, adaptados al tamaño del grupo, con conductor profesional." },
    { question: "¿Qué tan exigente es el paseo en dromedario?", answer: "Dura 1,5 h al atardecer y es apto para todos. Los dromedarios son dóciles y hay opción de subir en 4x4 si lo prefieres." },
    { question: "¿Cómo son los alojamientos?", answer: "Hoteles 4★, riads boutique con historia y campamento de lujo con cama real, baño privado y electricidad." },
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

export default function Maroc15DayTourClient() {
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

      <div className="fixed left-0 top-0 z-50 h-1 w-full bg-gray-100">
        <div
          className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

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

      <section className="mx-auto max-w-7xl px-6 pb-20 pt-14 lg:pt-20">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-4 py-1.5 text-xs font-bold text-emerald-700">
              <Sparkles className="h-3.5 w-3.5" /> Tour privado · 100% personalizable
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
                { icon: <Route className="h-4 w-4" />, label: "± 2.400 km" },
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
                {["L", "E", "S", "M"].map((c, i) => (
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
              <p className="mt-1.5 text-xl font-extrabold">5.0</p>
              <p className="text-xs text-gray-500">47 reseñas verificadas</p>
            </div>
            <div className="absolute -bottom-8 right-6 flex items-center gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-xl">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-amber-100 text-amber-600">
                <Tent className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-bold">Noche en el Sáhara</p>
                <p className="text-xs text-gray-500">Campamento de lujo incluido</p>
              </div>
            </div>
          </div>
        </div>
      </section>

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

      <section className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: <Award className="h-5 w-5" />, title: "Expertos locales", text: "Más de 10 años diseñando viajes por Marruecos." },
            { icon: <Hotel className="h-5 w-5" />, title: "Alojamientos selectos", text: "Riads con historia, probados por nuestro equipo." },
            { icon: <ShieldCheck className="h-5 w-5" />, title: "Viaja tranquilo", text: "Asistencia 24/7 en español y cancelación flexible." },
            { icon: <Heart className="h-5 w-5" />, title: "Turismo Responsable", text: "Apoyamos cooperativas y familias locales." },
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

      <div className="mx-auto max-w-7xl px-6 pb-24">
        <div className="grid gap-16 lg:grid-cols-3">
          <div className="space-y-24 lg:col-span-2">
            <section id="resumen" className="scroll-mt-32">
              <Head num="01 · Resumen" title="Un viaje a tu medida" sub={tour.overview} />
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
              <Head num="02 · Ruta" title="2.400 km trazados" sub="Mapa ilustrado premium con las 14 paradas en orden. Pasa el cursor sobre los números para interactuar." />
              <div className="mt-8 flex flex-wrap items-center gap-x-2 gap-y-2 rounded-2xl border border-gray-200 bg-gray-50 p-4">
                {["Agadir", "Ouarzazate", "Merzouga", "Midelt", "Fes", "Chefchaouen", "Tánger", "Casablanca", "Marrakech"].map((stop, i, arr) => (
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
                    <span className="text-xs text-gray-400">Interactivo</span>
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
                      <h3 className="font-bold">14 paradas</h3>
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