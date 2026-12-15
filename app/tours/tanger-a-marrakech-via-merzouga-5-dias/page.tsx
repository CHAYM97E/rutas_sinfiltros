import Image from "next/image"
import type { Metadata } from "next"
import { Fragment, type ReactNode } from "react"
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

export const metadata: Metadata = {
  title: "Del Norte Azul a las Dunas del Sahara | 5 Días Tour Privado",
  description:
    "Un gran viaje de lujo de 5 días desde Tánger pasando por Chefchaouen, Fez, el desierto del Sahara y Ait Ben Haddou hasta llegar a la vibrante ciudad de Marrakech.",
}

/* ══ Mapa SVG propio — Ruta Tánger → Marrakech vía Merzouga ══ */
const MAP_STOPS = [
  { num: 1, name: "Tánger", x: 52, y: 4 },
  { num: 2, name: "Chefchaouen", x: 57, y: 12 },
  { num: 3, name: "Fez", x: 60, y: 28 },
  { num: 4, name: "Ifrane", x: 62, y: 32 },
  { num: 5, name: "Azrou", x: 60, y: 37 },
  { num: 6, name: "Midelt", x: 64, y: 47 },
  { num: 7, name: "Valle del Ziz", x: 68, y: 55 },
  { num: 8, name: "Merzouga", x: 70, y: 70 },
  { num: 9, name: "Todra Gorge", x: 55, y: 64 },
  { num: 10, name: "Valle del Dades", x: 50, y: 67 },
  { num: 11, name: "Ouarzazate", x: 41, y: 73 },
  { num: 12, name: "Ait Ben Haddou", x: 36, y: 71 },
  { num: 13, name: "Tizi n'Tichka", x: 38, y: 65 },
  { num: 14, name: "Marrakech", x: 30, y: 62 },
]
const ROUTE_ORDER = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]
const ALL_STOPS = MAP_STOPS.map((s) => s.name)
const mapFullUrl = `https://www.google.com/maps/dir/${[
  "Tanger", "Chefchaouen", "Fez", "Midelt", "Merzouga",
  "Todra Gorge", "Dades Valley", "Ouarzazate", "Ait Ben Haddou", "Marrakech",
].map((s) => encodeURIComponent(s)).join("/")}`

function RouteMap() {
  const points = ROUTE_ORDER.map((n) => MAP_STOPS.find((s) => s.num === n)!)
  const pathD = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ")
  return (
    <svg viewBox="0 0 100 100" className="mx-auto w-full max-w-[540px]" role="img" aria-label="Mapa ilustrado de la ruta">
      <text x="8" y="42" fontSize="3" fontStyle="italic" fill="#CBD5E1" transform="rotate(-64 8 42)">Océano Atlántico</text>
      <text x="60" y="3.5" fontSize="2.6" fontStyle="italic" fill="#CBD5E1">Mar Mediterráneo</text>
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

const tour = {
  title: "Del Norte Azul a las Dunas del Sahara",
  subtitle: "5 días entre Chefchaouen, Fez, desierto y Marrakech",
  departure: "Tánger",
  arrival: "Marrakech",
  duration: "5 Días",
  type: "Privado",
  heroImage: "/tourpic/tangier.webp",
  shortDescription:
    "Un gran viaje de lujo de norte a sur: la perla azul de Chefchaouen, la medina imperial de Fez, las dunas doradas de Merzouga, las kasbahs milenarias y la ciudad roja de Marrakech.",
  overview:
    "Este completo tour de lujo de 5 días te lleva a descubrir lo mejor de Marruecos de norte a sur. Comienza en Tánger, la ciudad del Estrecho, visita la famosa ciudad azul de Chefchaouen en las montañas del Rif, explora la histórica Fez con su medina medieval, cruza el Medio Atlas y llega al corazón del desierto del Sahara en Erg Chebbi.\n\nDisfruta de una noche mágica en un campamento de lujo bajo las estrellas del Sahara, recorre las impresionantes gargantas del Todra y del Dades, visita la kasbah Patrimonio de la UNESCO de Ait Ben Haddou y finaliza en la vibrante ciudad roja de Marrakech.\n\nAlojamientos premium (riads 4-5★, hoteles kasbah y campamento de lujo), conductor experimentado y guía local certificado en Fez para vivir cada destino con profundidad y sin prisas.",

  stats: [
    { value: "1.350 km", label: "De ruta" },
    { value: "14", label: "Destinos únicos" },
    { value: "4", label: "Noches premium" },
    { value: "4.9★", label: "Valoración media" },
  ],

  facts: [
    { icon: <CalendarDays className="h-4 w-4" />, label: "Disponibilidad", value: "Todo el año" },
    { icon: <Users className="h-4 w-4" />, label: "Grupo", value: "1 – 16 personas" },
    { icon: <Languages className="h-4 w-4" />, label: "Idiomas", value: "ES · EN · FR" },
    { icon: <Car className="h-4 w-4" />, label: "Vehículo", value: "4x4 o minibús de lujo con A/C" },
    { icon: <BedDouble className="h-4 w-4" />, label: "Alojamiento", value: "Riads 4-5★, kasbah y campamento" },
    { icon: <Utensils className="h-4 w-4" />, label: "Comidas", value: "4 desayunos + 2 cenas" },
    { icon: <Route className="h-4 w-4" />, label: "Distancia", value: "± 1.350 km" },
    { icon: <Compass className="h-4 w-4" />, label: "Ritmo", value: "Completo pero equilibrado" },
  ],

  regions: [
    {
      icon: <Anchor className="h-4 w-4" />, title: "Norte Azul y Ciudad Imperial", days: "Días 1 – 2",
      content: [
        {
          day: 1, title: "Tánger → Chefchaouen",
          description: [
            "Encuentro con tu conductor en Tánger (puerto, aeropuerto o hotel) y salida hacia las montañas del Rif por la carretera panorámica N2. El paisaje cambia rápidamente del mar a las colinas verdes salpicadas de aldeas bereberes, con paradas fotográficas en los miradores más espectaculares.",
            "Llegada al mediodía a Chefchaouen, la perla azul del Rif. Fundada en 1471 por exiliados andalusíes, sus callejuelas pintadas en infinitos tonos de azul, sus macetas de geranios y su luz suave la han convertido en una de las ciudades más fotografiadas del planeta.",
            "Check-in en tu riad de lujo dentro de la medina y tarde libre para explorar: la plaza Uta el-Hammam con su kasbah del siglo XV, los lavaderos públicos de Ras el-Maa, los zocos de artesanía local. Al atardecer, subida opcional a la mezquita española: la vista de la ciudad azul sobre el valle es el broche perfecto. Cena libre y noche en riad.",
          ],
          stay: "Riad de lujo en Chefchaouen", km: "115 km", drive: "2 h 30", meals: "Desayuno al día siguiente",
          activities: ["Encuentro en Tánger", "Carretera panorámica del Rif", "Medina azul de Chefchaouen", "Atardecer en la mezquita española"],
        },
        {
          day: 2, title: "Chefchaouen → Fez",
          description: [
            "Mañana libre para seguir descubriendo Chefchaouen con calma: la luz de primera hora es la mejor para fotografiar sus rincones sin multitudes. Pasea por el barrio de los tejedores, visita la kasbah, o desayuna en un café con terraza sobre la plaza. A media mañana, salida hacia Fez.",
            "Travesía de las colinas del Rif entre olivares y alcornoques, con parada breve en Ouezzane para un café en la ciudad santa. Llegada a Fez al mediodía, check-in en tu riad histórico dentro de la medina y almuerzo libre para tomar el pulso a la ciudad.",
            "Por la tarde, visita guiada a pie con guía local certificado por la medina de Fez el-Bali, considerada la zona urbana sin coches más grande del mundo (9.000 callejuelas, declarada Patrimonio de la UNESCO en 1981). Visitamos la puerta azul de Bab Boujloud, las madrasas de Bou Inania y Attarine, la universidad de Al-Qarawiyyin (fundada en 859, la más antigua del mundo) y los famosos curtidorios Chouara. Noche en riad de lujo.",
          ],
          stay: "Riad histórico de lujo en Fez", km: "200 km", drive: "3 h 30", meals: "Desayuno",
          activities: ["Mañana libre en Chefchaouen", "Ouezzane, ciudad santa", "Visita guiada en Fez", "Curtidores Chouara"],
        },
      ],
    },
    {
      icon: <Tent className="h-4 w-4" />, title: "Medio Atlas y Desierto del Sahara", days: "Días 3 – 4",
      content: [
        {
          day: 3, title: "Fez → Merzouga",
          description: [
            "Salida temprana hacia el sur atravesando el Medio Atlas. Primera parada en Ifrane, la «Suiza marroquí», con sus tejados alpinos y jardines impecables, para fotografiar el famoso león de piedra esculpido en 1930. Continuamos hasta el bosque de cedros de Azrou, donde es muy fácil ver monos de Berbería en libertad.",
            "Cruzamos Midelt, la «ciudad de las manzanas» a los pies del Jbel Ayachi (3.757 m), y descendemos por el espectacular Valle del Ziz: un río de palmerales que serpentea entre gargantas, con paradas en el mirador de los Legionarios y el embalse de Hassan Addakhil, uno de los más grandes de Marruecos.",
            "Al atardecer, llegada a Merzouga, a los pies de las dunas de Erg Chebbi. Te esperan los dromedarios: cabalgada de 1,5 horas entre las dunas hasta tu campamento de lujo. Cena bereber con tajín y cuscús, tambores gnawa alrededor del fuego y un cielo estrellado con la Vía Láctea que no olvidarás.",
          ],
          stay: "Campamento de lujo en Erg Chebbi", km: "470 km", drive: "7 h 30", meals: "Desayuno + cena",
          activities: ["Ifrane, la Suiza marroquí", "Monos de Berbería en Azrou", "Valle del Ziz y miradores", "Dromedario al atardecer"],
        },
        {
          day: 4, title: "Merzouga → Valle del Dades",
          description: [
            "Hoy el despertador es el amanecer: sube a la duna más alta y contempla cómo el sol tiñe de oro las crestas de Erg Chebbi, con dunas de hasta 150 m de altura. Desayuno tranquilo en el campamento y regreso en 4x4 a Merzouga para ducha y check-out.",
            "Rumbo a Rissani, primera capital de la dinastía alauí en el siglo XVII. Su souk auténtico es uno de los más fascinantes del país, con el famoso «aparcamiento de burros» y el plato estrella: la medfouna, la «pizza bereber» rellena de carne, huevos y especias. Continuamos hacia las Gargantas del Todra: paredes de granito de 300 m de altura que se estrechan hasta apenas 10 m.",
            "Caminamos entre los palmerales y el río, un oasis de frescor en medio del desierto. Por la tarde, llegada al Valle del Dades, conocido como el «Valle de las Mil Kasbahs»: las famosas «curvas de la serpiente» y formaciones rocosas de los «dedos de mono». Cena y noche en hotel kasbah premium con vistas a las montañas.",
          ],
          stay: "Hotel kasbah premium en Valle del Dades", km: "280 km", drive: "4 h 30", meals: "Desayuno + cena",
          activities: ["Amanecer en Erg Chebbi", "Souk de Rissani y medfouna", "Gargantas del Todra (300 m)", "Valle del Dades al atardecer"],
        },
      ],
    },
    {
      icon: <Building2 className="h-4 w-4" />, title: "Ruta de las Mil Kasbahs y Ciudad Roja", days: "Día 5",
      content: [
        {
          day: 5, title: "Valle del Dades → Marrakech",
          description: [
            "Salida por la «Ruta de las Mil Kasbahs», atravesando el Valle de las Rosas (famoso por su agua de rosas destilada cada mayo) y el palmeral de Skoura con sus más de 700.000 palmeras y kasbahs centenarias asomando entre los huertos. Llegada a Ouarzazate, la «Hollywood de África», donde se han rodado películas desde Lawrence de Arabia hasta Gladiator.",
            "Visita a la joya del día: la Kasbah de Ait Ben Haddou, Patrimonio de la UNESCO desde 1987 y escenario de Juego de Tronos, La Momia, El Reino de los Cielos y Gladiator. Cruzamos el puente del río Ounila y subimos al granero para la panorámica más famosa de Marruecos.",
            "Cruzamos el Alto Atlas por el puerto de Tizi n'Tichka, a 2.260 m de altitud: una de las carreteras más espectaculares del país, con curvas vertiginosas, aldeas bereberes colgadas y vistas al Atlas nevado. Descenso hasta Marrakech y llegada por la tarde. Opcionalmente, visita guiada por la medina y la plaza Jemaa el-Fna, declarada Patrimonio Inmaterial de la Humanidad. Traslado a tu riad o aeropuerto. ¡Bslama, hasta pronto!",
          ],
          stay: "Fin del viaje (Marrakech)", km: "330 km", drive: "6 h", meals: "Desayuno",
          activities: ["Valle de las Rosas", "Ait Ben Haddou (UNESCO)", "Tizi n'Tichka (2.260 m)", "Llegada a Marrakech"],
        },
      ],
    },
  ],

  experiences: [
    { title: "Chefchaouen azul", tag: "La perla del Rif", description: "Callejuelas azules y atardecer desde la mezquita española.", image: "/tours/4/c 1.webp" },
    { title: "Noche en el Sahara", tag: "Experiencia estrella", description: "Campamento de lujo, música gnawa y Vía Láctea en Erg Chebbi.", image: "/tours/4/c 2.webp" },
    { title: "Ait Ben Haddou", tag: "Patrimonio UNESCO", description: "Kasbah de adobe, escenario de Juego de Tronos y Gladiator.", image: "/tours/4/c 3.webp" },
    { title: "Medina de Fez", tag: "Ciudad imperial", description: "9.000 callejuelas, curtidorios Chouara y Al-Qarawiyyin (859).", image: "/tours/4/c 4.webp" },
  ],

  gallery: [
    { src: "/tours/4/c 1.webp", alt: "Chefchaouen" },
    { src: "/tours/4/c 4.webp", alt: "Medina de Fez" },
    { src: "/tours/4/c 2.webp", alt: "Dunas de Erg Chebbi" },
    { src: "/tours/4/c 3.webp", alt: "Ait Ben Haddou" },
    { src: "/tours/4/c 5.webp", alt: "Gargantas del Todra" },
    { src: "/tours/4/c 6.webp", alt: "Marrakech" },
  ],

  included: [
    "Vehículo privado de lujo 4x4 o minibús con A/C",
    "Conductor experimentado durante todo el recorrido",
    "4 noches en alojamientos premium (riads 4-5★, hotel kasbah, campamento de lujo)",
    "4 desayunos diarios + 2 cenas (en Fez y en el desierto)",
    "Guía profesional certificado de habla española en Fez",
    "Paseo en dromedario al atardecer en Erg Chebbi",
    "Todos los traslados y transporte del circuito",
    "Agua mineral a bordo cada día",
    "Asistencia 24/7 en español",
  ],
  notIncluded: [
    "Vuelos internacionales",
    "Almuerzos y cenas no mencionadas",
    "Bebidas durante las comidas",
    "Entradas a monumentos no especificadas",
    "Propinas y gratificaciones (opcionales)",
    "Seguro de viaje (recomendado)",
    "Gastos personales de compras",
  ],

  seasons: [
    { name: "Primavera", months: "Mar – May", note: "Clima ideal, valles verdes y rosas en flor", stars: 5 },
    { name: "Verano", months: "Jun – Ago", note: "Calor intenso en el desierto (45°C), fresco en Chefchaouen", stars: 3 },
    { name: "Otoño", months: "Sep – Nov", note: "Perfecto para desierto y ciudades", stars: 5 },
    { name: "Invierno", months: "Dic – Feb", note: "Días soleados, noches frías en dunas, nieve en Atlas", stars: 4 },
  ],

  packing: [
    "Ropa ligera y transpirable",
    "Chaqueta o forro polar (noches de desierto y Medio Atlas)",
    "Calzado cómodo para medinas, gargantas y dunas",
    "Protector solar alto, gafas y sombrero",
    "Chaqueta fina para Chefchaouen y Tánger (viento)",
    "Cámara y batería externa",
  ],

  tips: [
    { title: "Moneda", text: "Dirham marroquí (MAD). Cambia en oficinas oficiales; tarjetas aceptadas en hoteles." },
    { title: "Vestimenta", text: "Ligera pero respetuosa en medinas, mezquitas y zonas rurales." },
    { title: "Regateo", text: "Parte de la cultura en los zocos: con sonrisa y paciencia." },
    { title: "Electricidad", text: "Enchufes tipo C/E, 220 V · GMT+1." },
    { title: "Fotografía en Fez", text: "Pide permiso antes de fotografiar a los artesanos de los curtidorios." },
  ],

  reviews: [
    { name: "María y Javier", country: "España", trip: "Luna de miel", date: "Mayo 2026", rating: 5, text: "De Tánger a Marrakech en 5 días, todo perfecto. Chefchaouen nos enamoró, el desierto fue mágico y los riads, de auténtico lujo." },
    { name: "Tom & Emma", country: "Reino Unido", trip: "Pareja", date: "Abril 2026", rating: 5, text: "El guía de Fez fue excepcional, conocía cada rincón de la medina. El campamento en Erg Chebbi superó todas las expectativas." },
    { name: "Familia Dubois", country: "Francia", trip: "Familia", date: "Marzo 2026", rating: 5, text: "Con dos niños fue ideal: los monos de Azrou, el dromedario y Ait Ben Haddou fueron lo más. Hoteles premium pero con alma." },
    { name: "Lucía Fernández", country: "Argentina", trip: "Amigas", date: "Febrero 2026", rating: 5, text: "Un viaje espectacular. Chefchaouen y Fez son imprescindibles. La noche en el desierto, la mejor de mi vida." },
  ],

  faq: [
    { question: "¿Se puede hacer este tour en sentido inverso?", answer: "Sí, podemos organizar el mismo itinerario comenzando desde Marrakech y terminando en Tánger, ideal si tu vuelo de salida es desde el norte." },
    { question: "¿Cómo es el alojamiento?", answer: "Utilizamos riads cuidadosamente seleccionados de 4-5 estrellas en Chefchaouen y Fez, un hotel kasbah premium en el Valle del Dades y un campamento de lujo en Erg Chebbi con cama real, baño privado y electricidad." },
    { question: "¿Qué tipo de vehículo se utiliza?", answer: "Vehículos 4x4 Toyota Land Cruiser o minibuses Mercedes de lujo con aire acondicionado, adaptados al tamaño del grupo, con conductor experimentado durante todo el recorrido." },
    { question: "¿Qué tan exigente es el paseo en dromedario?", answer: "Dura aproximadamente 1,5 horas al atardecer y es apto para todos los niveles. Los dromedarios son dóciles y seguros. Hay opción de subir en 4x4 si lo prefieres." },
    { question: "¿El tour incluye guía en todas las ciudades?", answer: "Incluimos guía local certificado en Fez, donde la medina es un laberinto. En Chefchaouen, Marrakech y Ait Ben Haddou el conductor hace de anfitrión y podemos añadir guía local si lo deseas." },
    { question: "¿Qué pasa si tengo restricciones alimentarias?", answer: "Avísanos al reservar: vegetariano, vegano, sin gluten, halal... La cocina marroquí es muy flexible y se adapta fácilmente a todas las necesidades." },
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

export default function TangerToMarrakechViaMerzougaPage() {
  return (
    <div className="bg-white text-gray-900 antialiased">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

     {/* ✅ chips فقط — بلا header */}
<div className="sticky top-[72px] z-40 border-b border-gray-100 bg-white/95 backdrop-blur-lg md:top-20">
  <nav className="mx-auto flex max-w-7xl gap-1.5 overflow-x-auto px-4 py-2.5 [scrollbar-width:none] sm:px-6 [&::-webkit-scrollbar]:hidden">
    {navLinks.map((l) => (
      <a
        key={l.href}
        href={l.href}
        className="shrink-0 rounded-full border border-gray-200 bg-gray-50 px-4 py-1.5 text-xs font-bold text-gray-600 transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700"
      >
        {l.label}
      </a>
    ))}
  </nav>
</div>

      {/* ═════════ HERO ═════════ */}
      <section className="mx-auto max-w-7xl px-6 pb-20 pt-14 lg:pt-20">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-4 py-1.5 text-xs font-bold text-emerald-700">
              <Sparkles className="h-3.5 w-3.5" /> Tour privado de lujo · Norte a Sur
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
                { icon: <Route className="h-4 w-4" />, label: "± 1.350 km" },
              ].map((c) => (
                <span key={c.label} className="flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-sm font-semibold text-gray-700">
                  <span className="text-emerald-600">{c.icon}</span> {c.label}
                </span>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap gap-4">
              <a href="#reservar" className="group inline-flex items-center gap-2 rounded-full bg-emerald-600 px-8 py-4 text-sm font-bold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700">
                Solicitar presupuesto
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </a>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-8 py-4 text-sm font-bold text-gray-800 transition hover:border-emerald-300 hover:text-emerald-700">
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
                <p className="text-sm font-bold">Chefchaouen azul</p>
                <p className="text-xs text-gray-500">La perla del Rif</p>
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
            { icon: <Award className="h-5 w-5" />, title: "Expertos locales", text: "Más de 10 años diseñando viajes de lujo por Marruecos." },
            { icon: <Hotel className="h-5 w-5" />, title: "Alojamientos premium", text: "Riads 4-5★, kasbahs y campamento de lujo." },
            { icon: <ShieldCheck className="h-5 w-5" />, title: "Viaja tranquilo", text: "Asistencia 24/7 en español y cancelación flexible." },
            { icon: <Heart className="h-5 w-5" />, title: "Turismo responsable", text: "Apoyamos cooperativas y familias locales." },
          ].map((w) => (
            <div key={w.title} className="flex gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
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
            {/* 01 RESUMEN */}
            <section id="resumen" className="scroll-mt-24">
              <Head num="01 · Resumen" title="Un gran viaje de lujo de norte a sur" />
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

            {/* 02 RUTA */}
            <section id="ruta" className="scroll-mt-24">
              <Head num="02 · Ruta" title="1.350 km de norte a sur" sub="Mapa ilustrado con las 14 paradas en orden. Toca cualquier parada del panel para verla en Google Maps." />

              <div className="mt-8 flex flex-wrap items-center gap-x-2 gap-y-2 rounded-2xl border border-gray-200 bg-gray-50 p-4">
                {["Tánger", "Chefchaouen", "Fez", "Merzouga", "Dades", "Ait Ben Haddou", "Marrakech"].map((stop, i, arr) => (
                  <Fragment key={stop}>
                    <span className="text-sm font-bold text-gray-800">{stop}</span>
                    {i < arr.length - 1 && <ArrowRight className="h-3.5 w-3.5 shrink-0 text-emerald-500" />}
                  </Fragment>
                ))}
                <span className="ml-auto rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-bold text-emerald-700">
                  +7 paradas intermedias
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
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-xs font-bold text-emerald-700">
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

            {/* 03 ITINERARIO */}
            <section id="itinerario" className="scroll-mt-24">
              <Head num="03 · Itinerario" title="La crónica completa del viaje" sub="Cada jornada contada al detalle: qué verás, qué harás, dónde comerás y dónde dormirás." />
              <div className="mt-10 space-y-12">
                {tour.regions.map((region) => (
                  <div key={region.title}>
                    <div className="flex items-center gap-4 rounded-2xl bg-emerald-600 px-6 py-4 text-white shadow-sm">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15">
                        {region.icon}
                      </span>
                      <h3 className="flex-1 text-lg font-bold">{region.title}</h3>
                      <span className="rounded-full bg-white/15 px-4 py-1.5 text-xs font-bold">{region.days}</span>
                    </div>

                    <div className="mt-4 space-y-4">
                      {region.content.map((day) => (
                        <div key={day.day} className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:border-emerald-200 hover:shadow-md">
                          <div className="flex gap-5 p-6 pb-5">
                            <div className="flex flex-col items-center gap-1">
                              <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Día</span>
                              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-600 text-base font-extrabold text-white">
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

            {/* 04 EXPERIENCIAS */}
            <section id="experiencias" className="scroll-mt-24">
              <Head num="04 · Experiencias" title="Momentos que no olvidarás" />
              <div className="mt-10 grid gap-6 sm:grid-cols-2">
                {tour.experiences.map((e) => (
                  <article key={e.title} className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:shadow-lg">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image src={e.image} alt={e.title} fill sizes="(max-width:640px) 100vw, 50vw" className="object-cover transition duration-700 group-hover:scale-105" />
                      <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-700 shadow-sm">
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

            {/* 05 GALERÍA */}
            <section id="galeria" className="scroll-mt-24">
              <Head num="05 · Galería" title="Un adelanto de tu viaje" />
              <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3">
                {tour.gallery.map((g) => (
                  <div key={g.src} className="group relative aspect-[4/3] overflow-hidden rounded-2xl">
                    <Image src={g.src} alt={g.alt} fill sizes="33vw" className="object-cover transition duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 transition group-hover:opacity-100" />
                    <p className="absolute inset-x-0 bottom-0 p-3 text-sm font-bold text-white opacity-0 transition group-hover:opacity-100">{g.alt}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 06 INCLUIDO */}
            <section id="incluido" className="scroll-mt-24">
              <Head num="06 · Incluido" title="Qué incluye tu viaje de lujo" />
              <div className="mt-10 grid gap-6 md:grid-cols-5">
                <div className="rounded-2xl border border-emerald-100 bg-emerald-50/50 p-8 md:col-span-3">
                  <h3 className="flex items-center gap-2 text-lg font-bold">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-600 text-white">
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

            {/* 07 INFO PRÁCTICA */}
            <section id="info" className="scroll-mt-24">
              <Head num="07 · Info práctica" title="Todo lo que necesitas saber" />
              <div className="mt-10 grid gap-6 lg:grid-cols-3">
                <div className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm">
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
                <div className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm">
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
                <div className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm">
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

            {/* 08 OPINIONES */}
            <section id="opiniones" className="scroll-mt-24">
              <Head num="08 · Opiniones" title="Historias de nuestros viajeros" />
              <div className="mt-10 grid gap-6 md:grid-cols-2">
                {tour.reviews.map((r) => (
                  <figure key={r.name} className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm transition hover:shadow-md">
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
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-600 font-bold text-white">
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

            {/* 09 FAQ */}
            <section id="faq" className="scroll-mt-24">
              <Head num="09 · FAQ" title="Preguntas frecuentes" />
              <div className="mt-10">
                <TourFaq faq={tour.faq} />
              </div>
            </section>
          </div>

          {/* ═════════ SIDEBAR ═════════ */}
          <aside className="lg:col-span-1">
            <div id="reservar" className="sticky top-24 scroll-mt-24 overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-xl">
              <div className="bg-gradient-to-br from-emerald-600 to-teal-600 px-7 py-6 text-center text-white">
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/80">Reserva tu viaje de lujo</p>
                <p className="mt-1.5 text-2xl font-extrabold">Presupuesto a medida</p>
                <p className="mt-1 text-xs text-white/80">Respuesta en &lt; 24 h · Sin compromiso</p>
              </div>
              <div className="space-y-5 p-7">
                <div className="space-y-3 rounded-2xl bg-gray-50 p-4">
                  {[
                    { icon: <Clock className="h-4 w-4" />, label: "Duración", value: tour.duration },
                    { icon: <MapPin className="h-4 w-4" />, label: "Ruta", value: `${tour.departure} → ${tour.arrival}` },
                    { icon: <Users className="h-4 w-4" />, label: "Modalidad", value: "Privado · 1-16" },
                    { icon: <Sparkles className="h-4 w-4" />, label: "Estilo", value: "Lujo a medida" },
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

                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-emerald-700">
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
          <p className="text-xs font-bold uppercase tracking-[0.4em] text-white/70">✦ Tu aventura de lujo empieza aquí ✦</p>
          <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            De Tánger a Marrakech te espera.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-white/80">
            Cuéntanos cómo sueñas tu viaje y recibe una propuesta personalizada en menos de 24 horas.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a href="#reservar" className="group inline-flex items-center gap-2 rounded-full bg-white px-9 py-4 text-sm font-bold text-emerald-700 shadow-xl transition hover:bg-emerald-50">
              Diseñar mi viaje de lujo
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </a>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/40 px-9 py-4 text-sm font-bold text-white transition hover:bg-white/10">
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