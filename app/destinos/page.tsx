
import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Camera,
  Check,
  Clock3,
  Compass,
  Heart,
  MapPin,
  Mountain,
  ShieldCheck,
  Sparkles,
  Sun,
  Utensils,
  Waves,
  Wind,
  Star,
  Route,
  Coffee,
  Backpack,
  CircleHelp,
  Car,
  Languages,
  MessageCircle,
  Landmark,
  Palmtree,
  TentTree,
} from "lucide-react"
import { tours } from "@/lib/tours-data"

export const metadata: Metadata = {
  title: "Destinos de Marruecos | Ruta Sin Filtros",
  description:
    "Descubre los mejores destinos de Marruecos: Marrakech, Fez, Merzouga, Chefchaouen, Essaouira, Ouarzazate, Rabat y las Gargantas del Dades. Explora el país con guías locales.",
  openGraph: {
    title: "Destinos de Marruecos | Ruta Sin Filtros",
    description:
      "Descubre ciudades imperiales, pueblos amazigh, montañas, costa atlántica y las dunas del Sahara.",
  },
}

const destinos = [
  {
    id: "marrakech",
    name: "Marrakech",
    subtitle: "La ciudad roja",
    category: "Ciudades imperiales",
    image: "/images/marrakech.webp",
    imageAlt: "Marrakech, arquitectura tradicional y ambiente de la ciudad roja",
    icon: Landmark,
    intro:
      "Una ciudad llena de contrastes donde los zocos tradicionales, los jardines, los palacios y la vida cotidiana se mezclan con una energía difícil de olvidar.",
    description:
      "Marrakech es una excelente puerta de entrada para descubrir Marruecos. Recorre la medina, observa el trabajo de los artesanos, descubre sus patios escondidos y disfruta de la gastronomía local. También es un punto de partida ideal para explorar el Alto Atlas y el desierto.",
    highlights: [
      "Plaza Jemaa el-Fna",
      "Medina y zocos tradicionales",
      "Palacio de la Bahía",
      "Jardín Majorelle",
      "Mezquita Koutoubia, desde el exterior",
      "Riads y patios tradicionales",
    ],
    experiences: [
      "Pasear por los zocos con un guía local",
      "Descubrir la arquitectura de la medina",
      "Probar la cocina marroquí",
      "Hacer una excursión al Alto Atlas",
      "Disfrutar de un hammam tradicional",
    ],
    food: ["Tajín", "Cuscús", "Tanjia marrakchí", "Té a la menta", "Pastela"],
    bestTime: "Marzo a mayo y septiembre a noviembre",
    duration: "2–3 días",
    tip: "Lleva calzado cómodo para caminar por la medina y acuerda el precio antes de contratar servicios no incluidos en una tarifa fija.",
    localTip:
      "Dedica tiempo a las calles menos concurridas de la medina. Los pequeños talleres artesanales permiten conocer una faceta más cotidiana de la ciudad.",
    gettingAround:
      "La medina se descubre mejor a pie. Para distancias largas puedes utilizar taxis oficiales o contratar un traslado previamente acordado.",
    nearby: ["Valle de Ourika", "Desierto de Agafay", "Alto Atlas", "Aït Ben Haddou"],
    idealFor: ["Cultura", "Gastronomía", "Compras", "Primera visita"],
    color: "from-orange-500/20 to-amber-300/5",
  },
  {
    id: "fez",
    name: "Fez",
    subtitle: "Historia viva",
    category: "Ciudades imperiales",
    image: "/images/fes.webp",
    imageAlt: "Fez, ciudad histórica de Marruecos",
    icon: Landmark,
    intro:
      "Una ciudad histórica donde los oficios tradicionales, la arquitectura y las callejuelas de la medina conservan una identidad única.",
    description:
      "Fez invita a viajar despacio. Su medina histórica está formada por calles estrechas, talleres, madrasas, fuentes y mercados tradicionales. Con un guía local podrás comprender mejor la historia, la artesanía y las costumbres que forman parte de la vida de la ciudad.",
    highlights: [
      "Medina de Fez el-Bali",
      "Madrasa Bou Inania",
      "Plaza y entorno de Nejjarine",
      "Barrios artesanales",
      "Puerta Bab Boujloud",
      "Arquitectura tradicional",
    ],
    experiences: [
      "Recorrer la medina con un guía",
      "Conocer los talleres artesanales",
      "Descubrir la cerámica y el cuero",
      "Degustar platos tradicionales",
      "Fotografiar puertas y patios históricos",
    ],
    food: ["Pastela", "Cuscús", "Harira", "Tajín", "Dulces tradicionales"],
    bestTime: "Marzo a mayo y septiembre a noviembre",
    duration: "1–2 días",
    tip: "Descarga un mapa antes de entrar en la medina y considera una visita guiada para comprender mejor sus barrios históricos.",
    localTip:
      "Pregunta por los oficios que se practican en cada barrio. La artesanía es una parte esencial de la identidad de Fez.",
    gettingAround:
      "El centro histórico se recorre principalmente a pie. Los vehículos no pueden acceder a muchas de sus callejuelas.",
    nearby: ["Meknes", "Volubilis", "Ifrane", "Bosque de cedros"],
    idealFor: ["Historia", "Artesanía", "Cultura", "Fotografía"],
    color: "from-amber-500/20 to-yellow-300/5",
  },
  {
    id: "merzouga",
    name: "Merzouga",
    subtitle: "El corazón del Sahara",
    category: "Desierto y aventura",
    image: "/images/merzouga.webp",
    imageAlt: "Dunas de arena del Sahara en Merzouga",
    icon: TentTree,
    intro:
      "Un paisaje de grandes dunas, horizontes abiertos y noches tranquilas bajo un cielo lleno de estrellas.",
    description:
      "Merzouga es uno de los destinos más conocidos para descubrir el Sahara marroquí. Las dunas de Erg Chebbi cambian de color según la luz del día. Puedes explorar los alrededores en 4x4, conocer comunidades locales y pasar la noche en un campamento del desierto.",
    highlights: [
      "Dunas de Erg Chebbi",
      "Amanecer y atardecer en el Sahara",
      "Noche en campamento del desierto",
      "Paisajes del lago estacional de Dayet Srij",
      "Pueblos y cultura amazigh",
      "Cielos estrellados",
    ],
    experiences: [
      "Excursión en 4x4 por las dunas y alrededores",
      "Paseo en dromedario opcional",
      "Noche en campamento",
      "Contemplar la salida del sol",
      "Conocer la música y cultura local",
    ],
    food: ["Tajín bereber", "Pan tradicional", "Cuscús", "Té a la menta", "Desayuno marroquí"],
    bestTime: "Octubre a abril, con temperaturas variables",
    duration: "2 días o más",
    tip: "Lleva protección solar, agua y ropa ligera para el día. En invierno, prepara una chaqueta para las noches, que pueden ser frías.",
    localTip:
      "Reserva tiempo para disfrutar del silencio y del paisaje sin llenar cada momento de actividades. El desierto también se descubre con calma.",
    gettingAround:
      "Las dunas y las pistas del entorno requieren vehículos y conductores adecuados. Organiza las excursiones con profesionales locales.",
    nearby: ["Rissani", "Valle del Ziz", "Erfoud", "Gargantas del Todra"],
    idealFor: ["Aventura", "Naturaleza", "Fotografía", "Viajes en pareja"],
    color: "from-amber-500/25 to-orange-400/5",
  },
  {
    id: "chefchaouen",
    name: "Chefchaouen",
    subtitle: "La perla azul",
    category: "Montaña y naturaleza",
    image: "/excursion/chefchaouen/chefchaouen99.webp",
    imageAlt: "Calles azules de Chefchaouen en el norte de Marruecos",
    icon: Mountain,
    intro:
      "Un pueblo de montaña conocido por sus callejuelas azules, sus rincones tranquilos y sus vistas del Rif.",
    description:
      "Chefchaouen es un destino para caminar sin prisas, descubrir pequeñas plazas, observar la arquitectura local y disfrutar del ambiente de montaña. Sus colores y su ubicación en el Rif lo convierten en una parada muy especial dentro de una ruta por el norte de Marruecos.",
    highlights: [
      "Medina azul",
      "Plaza Uta el-Hammam",
      "Kasbah histórica",
      "Miradores sobre la ciudad",
      "Artesanía local",
      "Paisajes de las montañas del Rif",
    ],
    experiences: [
      "Pasear por las calles de la medina",
      "Fotografiar puertas y escaleras azules",
      "Probar productos locales",
      "Visitar los miradores",
      "Explorar senderos cercanos con planificación adecuada",
    ],
    food: ["Tajín", "Queso de cabra", "Pan tradicional", "Aceitunas", "Té a la menta"],
    bestTime: "Abril a junio y septiembre a octubre",
    duration: "1–2 días",
    tip: "Usa calzado cómodo porque hay calles empinadas y escalones. Respeta la privacidad de los residentes al hacer fotografías.",
    localTip:
      "Las primeras horas de la mañana suelen ofrecer una experiencia más tranquila para recorrer la medina y tomar fotografías.",
    gettingAround:
      "El casco antiguo se visita a pie. Para llegar desde otras ciudades, planifica el traslado teniendo en cuenta las carreteras de montaña.",
    nearby: ["Tetuán", "Tánger", "Akchour", "Montañas del Rif"],
    idealFor: ["Fotografía", "Montaña", "Parejas", "Viajes tranquilos"],
    color: "from-sky-500/20 to-blue-300/5",
  },
  {
    id: "essaouira",
    name: "Essaouira",
    subtitle: "Brisa atlántica",
    category: "Costa y océano",
    image: "/excursion/essaouira/essaouira3.webp",
    imageAlt: "Essaouira, ciudad costera y murallas históricas",
    icon: Waves,
    intro:
      "Una ciudad atlántica con murallas históricas, un puerto animado y una medina llena de carácter.",
    description:
      "Essaouira combina el patrimonio histórico con la vida marinera. Puedes pasear por las murallas, descubrir galerías y talleres, probar pescado fresco y disfrutar de una atmósfera relajada junto al océano. El viento forma parte de su personalidad.",
    highlights: [
      "Medina histórica",
      "Murallas y Skala de la Kasbah",
      "Puerto pesquero",
      "Playa atlántica",
      "Galerías y talleres artesanales",
      "Calles comerciales tradicionales",
    ],
    experiences: [
      "Pasear por el puerto",
      "Degustar pescado y marisco",
      "Descubrir la artesanía en madera",
      "Caminar junto al océano",
      "Practicar deportes acuáticos con profesionales",
    ],
    food: ["Sardinas", "Pescado a la parrilla", "Marisco", "Tajín", "Té a la menta"],
    bestTime: "Abril a junio y septiembre a octubre",
    duration: "1–2 días",
    tip: "Incluso en días soleados puede hacer viento. Lleva una capa ligera y consulta las condiciones del mar antes de practicar actividades acuáticas.",
    localTip:
      "Pasea por la medina y el puerto a distintas horas: el ambiente cambia con la actividad de los pescadores y la luz del océano.",
    gettingAround:
      "El centro histórico se recorre cómodamente a pie. Puedes organizar un traslado privado desde Marrakech si deseas una excursión de día completo.",
    nearby: ["Sidi Kaouki", "Chichaoua", "Costa atlántica", "Marrakech"],
    idealFor: ["Mar", "Gastronomía", "Arte", "Escapadas relajadas"],
    color: "from-cyan-500/20 to-teal-300/5",
  },
  {
    id: "ouarzazate",
    name: "Ouarzazate",
    subtitle: "Puerta del desierto",
    category: "Desierto y aventura",
    image: "/excursion/Ouarzazate/ouarzazate6.webp",
    imageAlt: "Paisajes del sur de Marruecos en la región de Ouarzazate",
    icon: Camera,
    intro:
      "Una región de kasbahs, paisajes áridos y rutas históricas que conectan las montañas con el Sahara.",
    description:
      "Ouarzazate es una parada importante para conocer la arquitectura de adobe y los paisajes del sur. Desde aquí puedes descubrir Aït Ben Haddou, explorar escenarios cinematográficos y continuar hacia el valle del Dades o las dunas de Merzouga.",
    highlights: [
      "Kasbah de Taourirt",
      "Ksar de Aït Ben Haddou",
      "Estudios cinematográficos",
      "Valle del Draa",
      "Paisajes de montaña y desierto",
      "Arquitectura tradicional de adobe",
    ],
    experiences: [
      "Visitar Aït Ben Haddou",
      "Descubrir la historia del cine en la región",
      "Fotografiar kasbahs y valles",
      "Conocer la arquitectura tradicional",
      "Continuar hacia el Sahara por carretera",
    ],
    food: ["Tajín", "Cuscús", "Pan tradicional", "Sopas marroquíes", "Té a la menta"],
    bestTime: "Marzo a mayo y septiembre a noviembre",
    duration: "1–2 días",
    tip: "Las distancias entre puntos de interés pueden ser considerables. Organiza los horarios y comprueba los tiempos de conducción antes de salir.",
    localTip:
      "Reserva tiempo para conocer el contexto histórico de las kasbahs y sus materiales de construcción, adaptados al clima de la región.",
    gettingAround:
      "Para explorar los alrededores con flexibilidad, un vehículo privado o una excursión organizada facilita las conexiones entre pueblos y monumentos.",
    nearby: ["Aït Ben Haddou", "Valle del Dades", "Valle del Draa", "Skoura"],
    idealFor: ["Historia", "Cine", "Fotografía", "Rutas por carretera"],
    color: "from-red-500/20 to-orange-300/5",
  },
  {
    id: "rabat",
    name: "Rabat",
    subtitle: "Elegancia junto al Atlántico",
    category: "Ciudades imperiales",
    image: "/images/marrakech.webp",
    imageAlt: "Arquitectura marroquí representativa de las ciudades imperiales",
    icon: Landmark,
    intro:
      "La capital de Marruecos combina patrimonio histórico, espacios verdes y un ambiente urbano junto al Atlántico.",
    description:
      "Rabat ofrece una visita diferente a otras ciudades imperiales. Sus monumentos históricos, avenidas, jardines y barrios junto al océano permiten descubrir otra faceta del país. Es una parada interesante en una ruta entre Casablanca, el norte y las ciudades imperiales.",
    highlights: [
      "Kasbah de los Oudayas",
      "Torre Hassan",
      "Mausoleo de Mohammed V",
      "Medina de Rabat",
      "Orillas del río Bouregreg",
      "Murallas y jardines",
    ],
    experiences: [
      "Pasear por la Kasbah de los Oudayas",
      "Descubrir los monumentos históricos",
      "Caminar junto al río",
      "Visitar la medina",
      "Disfrutar de cafés y gastronomía local",
    ],
    food: ["Tajín", "Cuscús", "Pescado", "Pastela", "Té a la menta"],
    bestTime: "Marzo a junio y septiembre a noviembre",
    duration: "1–2 días",
    tip: "Combina las visitas monumentales con un paseo por los barrios históricos y deja margen para los desplazamientos urbanos.",
    localTip:
      "La zona de los Oudayas es ideal para combinar patrimonio, calles tranquilas y vistas del entorno atlántico.",
    gettingAround:
      "Puedes combinar caminatas con tranvía, taxis y traslados organizados según la distancia entre los lugares que quieras visitar.",
    nearby: ["Salé", "Casablanca", "Kenitra", "Costa atlántica"],
    idealFor: ["Patrimonio", "Arquitectura", "Cultura urbana", "Escapadas"],
    color: "from-emerald-500/20 to-teal-300/5",
  },
  {
    id: "dades",
    name: "Gargantas del Dades",
    subtitle: "Montañas y carreteras espectaculares",
    category: "Montaña y naturaleza",
    image: "/excursion/Ouarzazate/ouarzazate6.webp",
    imageAlt: "Paisajes de montaña y valles del sur de Marruecos",
    icon: Mountain,
    intro:
      "Un paisaje de gargantas rocosas, pueblos de adobe, oasis y carreteras panorámicas entre las montañas del Atlas.",
    description:
      "El valle del Dades es una parada memorable para quienes desean descubrir el sur de Marruecos más allá de las ciudades. Sus formaciones rocosas, pueblos tradicionales y paisajes cambiantes hacen que el recorrido por carretera sea parte esencial de la experiencia.",
    highlights: [
      "Gargantas del Dades",
      "Carreteras panorámicas",
      "Valle y pueblos tradicionales",
      "Formaciones rocosas",
      "Oasis y campos cultivados",
      "Paisajes del Atlas",
    ],
    experiences: [
      "Recorrer el valle en vehículo",
      "Realizar paseos cortos por zonas adecuadas",
      "Fotografiar las formaciones rocosas",
      "Conocer pueblos tradicionales",
      "Combinar la ruta con las gargantas del Todra",
    ],
    food: ["Tajín", "Cuscús", "Pan tradicional", "Aceite de oliva", "Té a la menta"],
    bestTime: "Marzo a mayo y septiembre a noviembre",
    duration: "1–2 días",
    tip: "Lleva agua, calzado adecuado y una capa extra. Consulta las condiciones de la carretera y evita caminar por zonas expuestas sin orientación local.",
    localTip:
      "No te centres únicamente en los miradores más conocidos: el paisaje del valle y la vida de sus pueblos también merecen tiempo.",
    gettingAround:
      "Un vehículo permite enlazar los miradores y pueblos. Para rutas a pie, consulta las condiciones del terreno con alguien que conozca la zona.",
    nearby: ["Valle de las Rosas", "Skoura", "Ouarzazate", "Gargantas del Todra"],
    idealFor: ["Naturaleza", "Carreteras panorámicas", "Fotografía", "Senderismo"],
    color: "from-stone-500/20 to-amber-300/5",
  },
]

const categorias = [
  {
    title: "Ciudades imperiales",
    description: "Historia, medinas y arquitectura.",
    icon: Landmark,
    href: "#marrakech",
  },
  {
    title: "Desierto y aventura",
    description: "Dunas, kasbahs y horizontes abiertos.",
    icon: TentTree,
    href: "#merzouga",
  },
  {
    title: "Montaña y naturaleza",
    description: "Valles, pueblos y paisajes del Atlas.",
    icon: Mountain,
    href: "#chefchaouen",
  },
  {
    title: "Costa y océano",
    description: "Brisa atlántica y pueblos marineros.",
    icon: Waves,
    href: "#essaouira",
  },
]

const temporadas = [
  {
    name: "Primavera",
    months: "Marzo – mayo",
    description:
      "Una época interesante para recorrer ciudades, valles y montañas, con temperaturas que pueden variar según la región.",
    icon: Sun,
  },
  {
    name: "Verano",
    months: "Junio – agosto",
    description:
      "Ideal para la costa y algunas zonas de montaña. En el interior y el Sahara, el calor puede ser intenso.",
    icon: Palmtree,
  },
  {
    name: "Otoño",
    months: "Septiembre – noviembre",
    description:
      "Una buena temporada para combinar ciudades, rutas por carretera y paisajes del sur.",
    icon: Wind,
  },
  {
    name: "Invierno",
    months: "Diciembre – febrero",
    description:
      "Las ciudades pueden ser agradables durante el día, pero las montañas y las noches del desierto pueden ser frías.",
    icon: Mountain,
  },
]

const consejos = [
  {
    icon: Backpack,
    title: "Prepara tu equipaje",
    description:
      "Lleva calzado cómodo, protección solar, una botella reutilizable y ropa adaptada a la estación y la región.",
  },
  {
    icon: Car,
    title: "Planifica los trayectos",
    description:
      "Las distancias por carretera pueden ser largas. Calcula tiempo para las paradas, las comidas y los cambios de paisaje.",
  },
  {
    icon: Languages,
    title: "Conoce las costumbres",
    description:
      "El árabe y el amazigh son lenguas importantes en Marruecos; el francés y el español se hablan en distintas zonas.",
  },
  {
    icon: ShieldCheck,
    title: "Viaja con tranquilidad",
    description:
      "Acuerda precios y servicios con claridad, cuida tus pertenencias y consulta las recomendaciones locales para cada actividad.",
  },
]

const preguntas = [
  {
    question: "¿Cuántos días necesito para visitar Marruecos?",
    answer:
      "Depende de la ruta. Para conocer una ciudad puedes dedicar entre uno y tres días. Si quieres combinar Marrakech, valles y Sahara, es recomendable reservar varios días para no convertir el viaje en una sucesión de largos desplazamientos.",
  },
  {
    question: "¿Cuál es el mejor destino para una primera visita?",
    answer:
      "Marrakech es un buen punto de partida por su medina, gastronomía y conexiones con otras regiones. Si buscas una experiencia de desierto, puedes combinarla con una ruta hacia Merzouga.",
  },
  {
    question: "¿Es posible combinar ciudades y desierto?",
    answer:
      "Sí. Existen rutas que conectan Marrakech o Fez con el Sahara, pasando por valles, pueblos y kasbahs. Es importante elegir una duración adecuada para disfrutar de las paradas.",
  },
  {
    question: "¿Qué ropa debo llevar?",
    answer:
      "Elige ropa cómoda y respetuosa con las costumbres locales. Añade protección solar y una chaqueta para las noches frescas, especialmente si viajas al desierto o a zonas de montaña.",
  },
  {
    question: "¿Puedo organizar un viaje privado?",
    answer:
      "Sí. Puedes consultar las rutas disponibles y contactar con Ruta Sin Filtros para estudiar un itinerario adaptado a tus fechas, intereses y ritmo de viaje.",
  },
]

export default function DestinosPage() {
  const toursDestacados = tours.slice(0, 3)

  return (
    <main className="min-h-screen overflow-hidden bg-[#faf8f4] text-[#24211d]">
      {/* HERO */}
      <section className="relative flex min-h-[620px] items-center overflow-hidden bg-[#171512] md:min-h-[760px]">
        <Image
          src="/images/marrakech.webp"
          alt="Descubre los paisajes y destinos de Marruecos"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-20 pt-32 sm:px-8 md:pb-28 lg:px-12">
          <div className="max-w-3xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-white backdrop-blur-md sm:text-sm">
              <Compass className="h-4 w-4 text-orange-400" />
              Tu próxima aventura comienza aquí
            </div>

            <h1 className="text-5xl font-semibold leading-[1.04] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl">
              Descubre
              <br />
              <span className="font-light italic text-orange-300">
                Marruecos
              </span>
              <br />
              sin filtros
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-white/80 sm:text-lg md:text-xl">
              Desde las medinas históricas hasta las dunas del Sahara, descubre
              lugares auténticos, sabores locales y paisajes que merecen
              disfrutarse sin prisas.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="#todos-los-destinos"
                className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#ff7a00] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#e66d00]"
              >
                Explorar destinos
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="#rutas"
                className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full border border-white/40 bg-white/10 px-7 py-4 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/20"
              >
                Descubrir nuestras rutas
                <ArrowDown className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap gap-x-7 gap-y-4 text-sm text-white/80">
              <span className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-orange-300" />
                Destinos auténticos
              </span>
              <span className="flex items-center gap-2">
                <Heart className="h-4 w-4 text-orange-300" />
                Experiencias locales
              </span>
              <span className="flex items-center gap-2">
                <Route className="h-4 w-4 text-orange-300" />
                Rutas a tu ritmo
              </span>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 right-0 hidden h-40 w-40 rounded-tl-full border-l border-t border-white/15 bg-white/5 backdrop-blur-sm lg:block" />
      </section>

      {/* INTRO */}
      <section className="px-5 py-20 sm:px-8 md:py-28 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <p className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.2em] text-[#d86b12]">
              <span className="h-px w-8 bg-[#d86b12]" />
              Más allá de lo conocido
            </p>
            <h2 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              Un país.
              <br />
              <span className="font-light italic text-[#c97a2b]">
                Mil maneras
              </span>
              <br />
              de descubrirlo.
            </h2>
          </div>

          <div>
            <p className="text-lg leading-8 text-stone-600">
              Marruecos cambia con cada región. En una misma aventura puedes
              encontrar mercados llenos de vida, pueblos de montaña, oasis,
              playas atlánticas y noches bajo las estrellas. Cada destino tiene
              sus propias costumbres, sabores y paisajes.
            </p>
            <p className="mt-5 leading-7 text-stone-500">
              En Ruta Sin Filtros apostamos por conocer el territorio con
              respeto, descubrir la cultura local y organizar recorridos que
              permitan disfrutar tanto de los lugares emblemáticos como de los
              pequeños detalles del camino.
            </p>
          </div>
        </div>
      </section>

      {/* CATEGORÍAS */}
      <section className="border-y border-stone-200 bg-white px-5 py-14 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-9 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#d86b12]">
                Encuentra tu experiencia
              </p>
              <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
                ¿Qué Marruecos quieres vivir?
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-6 text-stone-500">
              Elige el tipo de paisaje que más te atrae y empieza a explorar
              destinos que encajan con tu forma de viajar.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categorias.map((categoria) => {
              const Icon = categoria.icon

              return (
                <Link
                  key={categoria.title}
                  href={categoria.href}
                  className="group rounded-2xl border border-stone-200 bg-[#faf8f4] p-6 transition duration-300 hover:-translate-y-1 hover:border-orange-300 hover:bg-white hover:shadow-xl hover:shadow-stone-900/5"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-[#d86b12] transition group-hover:bg-[#ff7a00] group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold">
                    {categoria.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-stone-500">
                    {categoria.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#c96b19]">
                    Explorar
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* DESTINOS */}
      <section
        id="todos-los-destinos"
        className="scroll-mt-24 px-5 py-20 sm:px-8 md:py-28 lg:px-12"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#d86b12]">
              Lugares que dejan huella
            </p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
              Explora nuestros destinos
            </h2>
            <p className="mt-5 text-base leading-8 text-stone-500 sm:text-lg">
              Inspírate con esta selección de ciudades, costas, montañas y
              paisajes del sur. Encuentra información práctica para preparar
              cada parada de tu viaje.
            </p>
          </div>

          <div className="space-y-12">
            {destinos.map((destino, index) => {
              const Icon = destino.icon
              const reversed = index % 2 !== 0

              return (
                <article
                  id={destino.id}
                  key={destino.id}
                  className="scroll-mt-28 overflow-hidden rounded-[28px] border border-stone-200 bg-white shadow-sm transition hover:shadow-xl hover:shadow-stone-900/5"
                >
                  <div
                    className={`grid lg:grid-cols-2 ${
                      reversed ? "lg:[&>*:first-child]:order-2" : ""
                    }`}
                  >
                    <div className="relative min-h-[320px] overflow-hidden sm:min-h-[420px] lg:min-h-[560px]">
                      <Image
                        src={destino.image}
                        alt={destino.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover transition duration-700 hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/15" />

                      <div className="absolute left-5 top-5 flex flex-wrap gap-2 sm:left-7 sm:top-7">
                        <span className="rounded-full border border-white/30 bg-black/25 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md">
                          {destino.category}
                        </span>
                      </div>

                      <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8 sm:right-8">
                        <div className="mb-3 flex items-center gap-2 text-sm font-medium text-orange-200">
                          <MapPin className="h-4 w-4" />
                          {destino.subtitle}
                        </div>
                        <h3 className="text-4xl font-semibold text-white sm:text-5xl">
                          {destino.name}
                        </h3>
                        <p className="mt-3 max-w-lg text-sm leading-6 text-white/85 sm:text-base">
                          {destino.intro}
                        </p>
                      </div>
                    </div>

                    <div className="p-6 sm:p-9 lg:p-10">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-[#c96b19]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#c96b19]">
                            Guía del destino
                          </p>
                          <p className="mt-1 text-sm text-stone-500">
                            Todo lo esencial para tu visita
                          </p>
                        </div>
                      </div>

                      <p className="mt-6 text-sm leading-7 text-stone-600 sm:text-base">
                        {destino.description}
                      </p>

                      <div className="mt-7 grid grid-cols-2 gap-3">
                        <div className="rounded-xl bg-[#faf8f4] p-4">
                          <CalendarDays className="h-5 w-5 text-[#c96b19]" />
                          <p className="mt-3 text-xs text-stone-500">
                            Mejor época
                          </p>
                          <p className="mt-1 text-sm font-semibold leading-5">
                            {destino.bestTime}
                          </p>
                        </div>
                        <div className="rounded-xl bg-[#faf8f4] p-4">
                          <Clock3 className="h-5 w-5 text-[#c96b19]" />
                          <p className="mt-3 text-xs text-stone-500">
                            Tiempo recomendado
                          </p>
                          <p className="mt-1 text-sm font-semibold">
                            {destino.duration}
                          </p>
                        </div>
                      </div>

                      <div className="mt-7">
                        <h4 className="flex items-center gap-2 text-base font-bold">
                          <Sparkles className="h-4 w-4 text-[#d86b12]" />
                          Lugares imprescindibles
                        </h4>
                        <div className="mt-4 grid gap-3 sm:grid-cols-2">
                          {destino.highlights.map((highlight) => (
                            <div
                              key={highlight}
                              className="flex items-start gap-2.5 text-sm leading-5 text-stone-600"
                            >
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#d86b12]" />
                              {highlight}
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-7 border-t border-stone-100 pt-6">
                        <h4 className="flex items-center gap-2 text-base font-bold">
                          <Compass className="h-4 w-4 text-[#d86b12]" />
                          Experiencias recomendadas
                        </h4>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {destino.experiences.map((experience) => (
                            <span
                              key={experience}
                              className="rounded-full border border-stone-200 px-3 py-2 text-xs leading-4 text-stone-600"
                            >
                              {experience}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-7 rounded-2xl border border-orange-100 bg-orange-50/70 p-5">
                        <div className="flex items-start gap-3">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#c96b19]">
                            <Coffee className="h-4 w-4" />
                          </div>
                          <div>
                            <h4 className="font-bold">Sabores locales</h4>
                            <p className="mt-2 text-sm leading-6 text-stone-600">
                              {destino.food.join(" · ")}
                            </p>
                          </div>
                        </div>
                      </div>

                      <details className="group mt-5 rounded-2xl border border-stone-200">
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-4 text-sm font-bold">
                          Consejos locales y lugares cercanos
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-stone-100 transition group-open:rotate-45">
                            <ArrowRight className="h-4 w-4" />
                          </span>
                        </summary>

                        <div className="space-y-5 px-4 pb-5">
                          <div>
                            <p className="text-xs font-bold uppercase tracking-wider text-[#c96b19]">
                              Consejo para tu viaje
                            </p>
                            <p className="mt-2 text-sm leading-6 text-stone-600">
                              {destino.tip}
                            </p>
                          </div>

                          <div>
                            <p className="text-xs font-bold uppercase tracking-wider text-[#c96b19]">
                              Una recomendación local
                            </p>
                            <p className="mt-2 text-sm leading-6 text-stone-600">
                              {destino.localTip}
                            </p>
                          </div>

                          <div>
                            <p className="text-xs font-bold uppercase tracking-wider text-[#c96b19]">
                              Cómo desplazarte
                            </p>
                            <p className="mt-2 text-sm leading-6 text-stone-600">
                              {destino.gettingAround}
                            </p>
                          </div>

                          <div>
                            <p className="text-xs font-bold uppercase tracking-wider text-[#c96b19]">
                              Puedes combinarlo con
                            </p>
                            <div className="mt-3 flex flex-wrap gap-2">
                              {destino.nearby.map((place) => (
                                <span
                                  key={place}
                                  className="rounded-full bg-stone-100 px-3 py-2 text-xs text-stone-600"
                                >
                                  {place}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div>
                            <p className="text-xs font-bold uppercase tracking-wider text-[#c96b19]">
                              Ideal para
                            </p>
                            <div className="mt-3 flex flex-wrap gap-2">
                              {destino.idealFor.map((interest) => (
                                <span
                                  key={interest}
                                  className="rounded-full border border-orange-200 px-3 py-2 text-xs text-stone-600"
                                >
                                  {interest}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </details>

                      <Link
                        href="/contacto"
                        className="group mt-7 inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#25221e] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#ff7a00]"
                      >
                        Organizar una visita
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* GASTRONOMÍA */}
      <section className="bg-[#201d19] px-5 py-20 text-white sm:px-8 md:py-24 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.2em] text-orange-300">
              <Utensils className="h-4 w-4" />
              Una cultura que se saborea
            </p>
            <h2 className="mt-5 text-4xl font-semibold leading-tight sm:text-5xl">
              El viaje también
              <br />
              <span className="font-light italic text-orange-300">
                pasa por la mesa.
              </span>
            </h2>
            <p className="mt-6 leading-8 text-white/65">
              La gastronomía marroquí cambia según la región, las estaciones y
              las tradiciones familiares. Compartir una comida es una forma de
              conocer la hospitalidad y la vida cotidiana del país.
            </p>
            <Link
              href="/actividades"
              className="mt-8 inline-flex items-center gap-3 rounded-full border border-white/20 px-6 py-3.5 text-sm font-semibold transition hover:border-orange-300 hover:bg-white/5"
            >
              Explorar actividades
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                title: "Tajín",
                description:
                  "Guiso cocinado lentamente con verduras, especias y diferentes ingredientes según la región.",
                icon: Utensils,
              },
              {
                title: "Cuscús",
                description:
                  "Un plato tradicional que suele compartirse en reuniones familiares, especialmente los viernes.",
                icon: Coffee,
              },
              {
                title: "Té a la menta",
                description:
                  "Una bebida emblemática asociada a la hospitalidad y a los momentos compartidos.",
                icon: Sparkles,
              },
              {
                title: "Pan tradicional",
                description:
                  "Presente en muchas mesas y preparado de distintas maneras según la zona.",
                icon: Heart,
              },
            ].map((item) => {
              const Icon = item.icon

              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition hover:border-orange-300/40 hover:bg-white/[0.07]"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-400/15 text-orange-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-white/60">
                    {item.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* TEMPORADAS */}
      <section className="px-5 py-20 sm:px-8 md:py-24 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#d86b12]">
              Planifica con calma
            </p>
            <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">
              ¿Cuándo viajar a Marruecos?
            </h2>
            <p className="mt-5 leading-7 text-stone-500">
              El clima depende mucho de la región: la costa, las montañas, las
              ciudades del interior y el Sahara pueden tener condiciones muy
              diferentes durante las mismas fechas.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {temporadas.map((temporada) => {
              const Icon = temporada.icon

              return (
                <article
                  key={temporada.name}
                  className="rounded-2xl border border-stone-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-[#c96b19]">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="text-xs font-semibold text-stone-400">
                      {temporada.months}
                    </span>
                  </div>
                  <h3 className="mt-6 text-xl font-bold">{temporada.name}</h3>
                  <p className="mt-3 text-sm leading-7 text-stone-500">
                    {temporada.description}
                  </p>
                </article>
              )
            })}
          </div>

          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-orange-200 bg-orange-50 p-5">
            <CircleHelp className="mt-0.5 h-5 w-5 shrink-0 text-[#c96b19]" />
            <p className="text-sm leading-6 text-stone-600">
              Antes de viajar, consulta la previsión meteorológica de cada zona
              y confirma las condiciones de las carreteras y actividades,
              especialmente en montaña y desierto.
            </p>
          </div>
        </div>
      </section>

      {/* CONSEJOS */}
      <section className="border-y border-stone-200 bg-white px-5 py-20 sm:px-8 md:py-24 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#d86b12]">
              Antes de salir
            </p>
            <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">
              Tu guía práctica de viaje
            </h2>
            <p className="mx-auto mt-5 max-w-2xl leading-7 text-stone-500">
              Unos pequeños preparativos te ayudarán a disfrutar más de cada
              destino y a adaptarte a las condiciones de cada región.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {consejos.map((consejo) => {
              const Icon = consejo.icon

              return (
                <article
                  key={consejo.title}
                  className="rounded-2xl border border-stone-200 p-6 transition hover:border-orange-200 hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#25221e] text-orange-300">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold">{consejo.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-stone-500">
                    {consejo.description}
                  </p>
                </article>
              )
            })}
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="flex items-start gap-4 rounded-2xl bg-[#faf8f4] p-5">
              <Sun className="h-5 w-5 shrink-0 text-[#c96b19]" />
              <div>
                <h3 className="font-bold">Protección solar</h3>
                <p className="mt-1 text-sm leading-6 text-stone-500">
                  Gafas, crema solar y sombrero son útiles en zonas abiertas.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4 rounded-2xl bg-[#faf8f4] p-5">
              <Wind className="h-5 w-5 shrink-0 text-[#c96b19]" />
              <div>
                <h3 className="font-bold">Ropa por capas</h3>
                <p className="mt-1 text-sm leading-6 text-stone-500">
                  Las temperaturas pueden cambiar entre el día y la noche.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4 rounded-2xl bg-[#faf8f4] p-5">
              <MapPin className="h-5 w-5 shrink-0 text-[#c96b19]" />
              <div>
                <h3 className="font-bold">Respeto local</h3>
                <p className="mt-1 text-sm leading-6 text-stone-500">
                  Pide permiso antes de fotografiar a personas y espacios privados.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RUTAS */}
      <section
        id="rutas"
        className="scroll-mt-24 px-5 py-20 sm:px-8 md:py-28 lg:px-12"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#d86b12]">
                Continúa la aventura
              </p>
              <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">
                Rutas para descubrir Marruecos
              </h2>
              <p className="mt-5 max-w-2xl leading-7 text-stone-500">
                Descubre nuestras rutas disponibles y encuentra un recorrido
                que encaje con los lugares que deseas visitar.
              </p>
            </div>
            <Link
              href="/tours"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-[#c96b19] transition hover:text-[#a84d0b]"
            >
              Ver todos los tours
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {toursDestacados.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {toursDestacados.map((tour) => (
                <article
                  key={tour.slug}
                  className="group overflow-hidden rounded-2xl border border-stone-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-stone-900/5"
                >
                  <Link
                    href={`/tours/${tour.slug}`}
                    className="block"
                    aria-label={`Descubrir el tour ${tour.title}`}
                  >
                    <div className="relative h-64 overflow-hidden bg-stone-200">
                      <Image
                        src={tour.image}
                        alt={tour.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                      <span className="absolute bottom-5 left-5 rounded-full border border-white/30 bg-black/25 px-3 py-2 text-xs font-semibold text-white backdrop-blur-md">
                        {tour.duration}
                      </span>
                      <div className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white text-stone-900 transition group-hover:bg-[#ff7a00] group-hover:text-white">
                        <ArrowUpRight className="h-5 w-5" />
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#c96b19]">
                        <Route className="h-4 w-4" />
                        Ruta organizada
                      </div>
                      <h3 className="mt-3 text-xl font-bold leading-snug">
                        {tour.title}
                      </h3>
                      <p className="mt-3 line-clamp-3 text-sm leading-6 text-stone-500">
                        {tour.shortDescription}
                      </p>
                      <div className="mt-6 flex items-center justify-between border-t border-stone-100 pt-5">
                        <span className="text-sm font-semibold text-stone-700">
                          Ver itinerario
                        </span>
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-50 text-[#c96b19] transition group-hover:bg-[#ff7a00] group-hover:text-white">
                          <ArrowRight className="h-4 w-4" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-stone-200 bg-white p-8 text-center">
              <Route className="mx-auto h-8 w-8 text-[#c96b19]" />
              <p className="mt-4 font-semibold">
                Estamos preparando nuevas rutas.
              </p>
              <Link
                href="/contacto"
                className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#c96b19]"
              >
                Consultar un viaje privado
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white px-5 py-20 sm:px-8 md:py-24 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.2em] text-[#d86b12]">
              <CircleHelp className="h-4 w-4" />
              Resolvemos tus dudas
            </p>
            <h2 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
              Preguntas frecuentes
            </h2>
            <p className="mt-5 leading-7 text-stone-500">
              ¿Estás preparando tu primera visita o quieres combinar varios
              destinos? Aquí encontrarás respuestas para organizar mejor tu
              viaje.
            </p>

            <div className="mt-8 rounded-2xl bg-[#faf8f4] p-6">
              <MessageCircle className="h-6 w-6 text-[#c96b19]" />
              <h3 className="mt-4 font-bold">¿Tienes otra pregunta?</h3>
              <p className="mt-2 text-sm leading-6 text-stone-500">
                Cuéntanos qué lugares te interesan y te ayudaremos a valorar
                las opciones de ruta.
              </p>
              <Link
                href="/contacto"
                className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#c96b19]"
              >
                Contactar
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="space-y-3">
            {preguntas.map((item) => (
              <details
                key={item.question}
                className="group rounded-2xl border border-stone-200 bg-[#faf8f4] transition open:bg-white"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-semibold sm:p-6">
                  <span className="text-sm leading-6 sm:text-base">
                    {item.question}
                  </span>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-stone-200 transition group-open:rotate-45 group-open:border-orange-200 group-open:bg-orange-50">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </summary>
                <div className="px-5 pb-6 sm:px-6">
                  <p className="text-sm leading-7 text-stone-500">
                    {item.answer}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="px-5 py-16 sm:px-8 md:py-24 lg:px-12">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[30px] bg-[#25211d] px-6 py-14 text-center sm:px-12 sm:py-20">
          <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full border border-white/10" />
          <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full border border-white/10" />
          <div className="absolute right-12 top-12 h-28 w-28 rounded-full bg-orange-500/10 blur-3xl" />

          <div className="relative z-10 mx-auto max-w-3xl">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-400/15 text-orange-300">
              <Compass className="h-7 w-7" />
            </div>
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.22em] text-orange-300 sm:text-sm">
              Tu viaje, tu historia
            </p>
            <h2 className="mt-4 text-4xl font-semibold leading-tight text-white sm:text-5xl md:text-6xl">
              Marruecos te espera.
              <br />
              <span className="font-light italic text-orange-300">
                Vamos a descubrirlo.
              </span>
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/65 sm:text-lg">
              Cuéntanos qué lugares sueñas conocer y estudiaremos una ruta
              adaptada a tus intereses, tus fechas y tu manera de viajar.
            </p>

            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/contacto"
                className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#ff7a00] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#e66d00]"
              >
                Diseñar mi viaje
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/tours"
                className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full border border-white/25 px-8 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Ver todos los tours
                <Route className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs text-white/55 sm:text-sm">
              <span className="flex items-center gap-2">
                <Check className="h-4 w-4 text-orange-300" />
                Rutas personalizadas
              </span>
              <span className="flex items-center gap-2">
                <Check className="h-4 w-4 text-orange-300" />
                Conocimiento local
              </span>
              <span className="flex items-center gap-2">
                <Check className="h-4 w-4 text-orange-300" />
                Atención personal
              </span>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
