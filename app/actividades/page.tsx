
"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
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

const ACTIVIDADES: Activity[] = [
  {
    id: "quad-marrakech",
    title: "Paseo en Quad",
    location: "Desierto de Marrakech",
    duration: "2 - 4 horas",
    rating: "4.9",
    reviews: 342,
    image: "/images/quad.webp",
    category: "aventura",
    difficulty: "Moderado",
    badge: "popular",
    icon: Bike,
    description:
      "Descubre los paisajes del desierto de Marrakech conduciendo un quad entre pistas, caminos y terrenos naturales.",
    longDescription:
      "Una aventura para conocer los alrededores de Marrakech desde otra perspectiva. Después de las indicaciones de seguridad, podrás recorrer pistas del desierto y disfrutar de paradas panorámicas. La ruta exacta depende del recorrido contratado y de las condiciones del terreno.",
    includes: [
      "Quad según la modalidad contratada",
      "Guía de la actividad",
      "Casco y equipamiento de seguridad",
      "Explicaciones antes de la salida",
      "Paradas durante el recorrido según la ruta",
      "Té marroquí si está incluido en la modalidad elegida",
    ],
    whatToBring: [
      "Ropa cómoda",
      "Gafas de sol",
      "Protector solar",
      "Calzado cerrado",
      "Pañuelo para el polvo",
    ],
    meetingPoint: "Hotel o punto de encuentro acordado en Marrakech.",
    cancellation:
      "Consulta las condiciones de cancelación antes de confirmar la reserva.",
    idealFor: "Amantes de la aventura y viajeros que quieren explorar fuera de la ciudad.",
    practicalInfo: [
      "La duración depende de la ruta seleccionada.",
      "Sigue las indicaciones del guía durante todo el recorrido.",
      "Confirma las edades mínimas y las condiciones de conducción antes de reservar.",
    ],
  },
  {
    id: "camello-marrakech",
    title: "Paseo en Camello",
    location: "Palmeral de Marrakech",
    duration: "1 - 2 horas",
    rating: "4.8",
    reviews: 521,
    image: "/images/cml.webp",
    category: "cultura",
    difficulty: "Facil",
    badge: "popular",
    icon: Compass,
    description:
      "Disfruta de un paseo tradicional en camello por el Palmeral y contempla los paisajes de las afueras de Marrakech.",
    longDescription:
      "Descubre una de las experiencias tradicionales de Marruecos con un paseo tranquilo por el Palmeral. Es una oportunidad para disfrutar del paisaje, conocer el entorno rural y hacer fotografías durante las paradas previstas.",
    includes: [
      "Paseo en camello según la duración contratada",
      "Acompañamiento durante la actividad",
      "Orientaciones antes de comenzar",
      "Paradas fotográficas según el recorrido",
      "Vestimenta tradicional si está incluida",
      "Té marroquí si forma parte de la modalidad elegida",
    ],
    whatToBring: [
      "Ropa cómoda",
      "Gafas de sol",
      "Protector solar",
      "Cámara o móvil",
    ],
    meetingPoint: "Entrada del Palmeral o punto acordado con el equipo.",
    cancellation:
      "Consulta las condiciones de cancelación antes de confirmar.",
    idealFor: "Parejas, familias y viajeros interesados en las tradiciones locales.",
    practicalInfo: [
      "El recorrido puede variar según la modalidad contratada.",
      "Informa al equipo si necesitas ayuda para subir o bajar del camello.",
      "Confirma previamente las condiciones para niños.",
    ],
  },
  {
    id: "globo-marrakech",
    title: "Globo Aerostático",
    location: "Alrededores de Marrakech",
    duration: "Aproximadamente 5 horas",
    rating: "5.0",
    reviews: 189,
    image: "/images/GLOBO.webp",
    category: "aventura",
    difficulty: "Facil",
    badge: "oferta",
    icon: Wind,
    description:
      "Contempla el amanecer sobre los paisajes de Marrakech desde un globo aerostático.",
    longDescription:
      "Una experiencia panorámica para observar el paisaje marroquí desde el aire. El programa puede incluir el traslado hasta la zona de despegue, preparación del globo y servicios adicionales según el operador y el paquete reservado.",
    includes: [
      "Vuelo en globo según el paquete contratado",
      "Equipo y piloto del operador",
      "Instrucciones de seguridad",
      "Transporte si está incluido en la reserva",
      "Desayuno si está incluido en la modalidad elegida",
      "Certificado u otros extras si están especificados",
    ],
    whatToBring: [
      "Ropa de abrigo para primera hora",
      "Calzado cómodo",
      "Cámara",
      "Agua",
    ],
    meetingPoint: "Punto de recogida confirmado antes de la actividad.",
    cancellation:
      "La salida depende de las condiciones meteorológicas. Consulta las condiciones del operador.",
    idealFor: "Parejas, fotógrafos y viajeros que buscan una experiencia panorámica.",
    practicalInfo: [
      "La actividad suele comenzar temprano.",
      "El vuelo puede modificarse o cancelarse por motivos de seguridad.",
      "Confirma la duración real del vuelo y los servicios incluidos.",
    ],
  },
  {
    id: "cocina-fez",
    title: "Clase de Cocina",
    location: "Fez",
    duration: "3 horas",
    rating: "4.9",
    reviews: 267,
    image: "/images/COSINA FES.webp",
    category: "cultura",
    difficulty: "Facil",
    icon: Utensils,
    description:
      "Aprende a preparar recetas marroquíes y descubre los sabores tradicionales de la gastronomía local.",
    longDescription:
      "Conoce la cocina de Marruecos desde dentro. Participa en la preparación de recetas tradicionales, descubre especias y técnicas locales y disfruta de una experiencia gastronómica vinculada a la cultura de Fez.",
    includes: [
      "Acompañamiento durante la clase",
      "Ingredientes según el menú",
      "Preparación guiada de recetas",
      "Degustación si está incluida",
      "Bebidas según el paquete contratado",
      "Recetario si está especificado en la reserva",
    ],
    whatToBring: [
      "Ropa cómoda",
      "Ganas de aprender",
      "Información sobre alergias alimentarias",
    ],
    meetingPoint: "Riad o cocina indicada en la confirmación de Fez.",
    cancellation:
      "Consulta la política del establecimiento antes de reservar.",
    idealFor: "Amantes de la gastronomía, parejas y viajeros culturales.",
    practicalInfo: [
      "Indica las alergias o restricciones alimentarias al reservar.",
      "El menú puede cambiar según los ingredientes disponibles.",
      "Confirma el idioma de la clase y los platos que se prepararán.",
    ],
  },
  {
    id: "surf-essaouira",
    title: "Surf en Essaouira",
    location: "Essaouira",
    duration: "2 horas",
    rating: "4.7",
    reviews: 198,
    image: "/images/ESA SURF.webp",
    category: "aventura",
    difficulty: "Moderado",
    badge: "nuevo",
    icon: Waves,
    description:
      "Descubre la costa atlántica y aprende a surfear con una sesión adaptada a tu experiencia.",
    longDescription:
      "Vive el ambiente deportivo de Essaouira y aprende los fundamentos del surf en la playa. La sesión y el material disponible dependen del nivel, del estado del mar y de la modalidad que elijas.",
    includes: [
      "Sesión de surf según la reserva",
      "Instrucción durante la actividad",
      "Tabla si está incluida en el paquete",
      "Traje de neopreno si está incluido",
      "Indicaciones de seguridad",
      "Material adicional según disponibilidad",
    ],
    whatToBring: [
      "Bañador",
      "Toalla",
      "Protector solar",
      "Agua",
      "Ropa seca para después",
    ],
    meetingPoint: "Playa principal o escuela de surf confirmada.",
    cancellation:
      "Las condiciones del mar pueden afectar a la actividad. Confirma la política de cancelación.",
    idealFor: "Viajeros activos y personas interesadas en los deportes acuáticos.",
    practicalInfo: [
      "Comunica tu nivel de experiencia al reservar.",
      "La sesión puede adaptarse a las condiciones del mar.",
      "Confirma la edad mínima y el material incluido.",
    ],
  },
  {
    id: "senderismo-atlas",
    title: "Senderismo en el Atlas",
    location: "Montañas del Atlas",
    duration: "Día completo",
    rating: "4.9",
    reviews: 412,
    image: "/images/ATLAS.webp",
    category: "naturaleza",
    difficulty: "Moderado",
    icon: Footprints,
    description:
      "Explora senderos de montaña, paisajes espectaculares y pueblos amazigh acompañado de un guía local.",
    longDescription:
      "Una jornada para descubrir el Alto Atlas a un ritmo adaptado al itinerario. El recorrido puede combinar senderos, miradores y encuentros con el entorno rural. La ruta final dependerá del punto de salida y de las condiciones de montaña.",
    includes: [
      "Guía local según la ruta contratada",
      "Itinerario de senderismo acordado",
      "Paradas panorámicas",
      "Transporte si está incluido",
      "Comida si figura en el paquete",
      "Orientaciones antes de la caminata",
    ],
    whatToBring: [
      "Calzado de senderismo",
      "Ropa por capas",
      "Protector solar",
      "Agua",
      "Mochila pequeña",
    ],
    meetingPoint: "Recogida en Marrakech o punto acordado.",
    cancellation:
      "Consulta las condiciones meteorológicas y la política de cancelación.",
    idealFor: "Amantes de la naturaleza, la montaña y la cultura amazigh.",
    practicalInfo: [
      "El nivel real depende del desnivel y de la ruta elegida.",
      "Lleva agua y calzado adecuado.",
      "Comunica al guía cualquier limitación para caminar.",
    ],
  },
  {
    id: "spa-marrakech",
    title: "Spa & Hammam",
    location: "Marrakech",
    duration: "2 horas",
    rating: "4.8",
    reviews: 634,
    image: "/images/SPA.webp",
    category: "relax",
    difficulty: "Facil",
    badge: "popular",
    icon: Heart,
    description:
      "Regálate una pausa de bienestar con los rituales tradicionales del hammam marroquí.",
    longDescription:
      "Descubre una experiencia de relajación inspirada en las tradiciones marroquíes. Los tratamientos, productos, duración del masaje y nivel de privacidad dependen del establecimiento y del paquete elegido.",
    includes: [
      "Acceso al hammam según la reserva",
      "Tratamiento seleccionado",
      "Masaje si está incluido",
      "Productos de cuidado según el paquete",
      "Toallas si están incluidas",
      "Té u otros extras según la modalidad",
    ],
    whatToBring: [
      "Ropa cómoda",
      "Chanclas si las necesitas",
      "Información sobre alergias a productos",
    ],
    meetingPoint: "Spa o hammam indicado en la confirmación.",
    cancellation:
      "Consulta las condiciones del establecimiento antes de confirmar.",
    idealFor: "Parejas y viajeros que buscan descansar después de las excursiones.",
    practicalInfo: [
      "Confirma si el tratamiento es privado o compartido.",
      "Indica posibles alergias o sensibilidades cutáneas.",
      "Pregunta por las opciones de masaje disponibles.",
    ],
  },
  {
    id: "buggy-agafay",
    title: "Buggy Adventure",
    location: "Desierto de Agafay",
    duration: "3 horas",
    rating: "5.0",
    reviews: 287,
    image: "/images/buggy.webp",
    category: "aventura",
    difficulty: "Avanzado",
    badge: "popular",
    icon: CarFront,
    description:
      "Recorre las pistas de Agafay en buggy y disfruta de un paisaje desértico con vistas al Atlas.",
    longDescription:
      "Explora los caminos del desierto de Agafay en una aventura todoterreno. Antes de salir, recibirás las indicaciones correspondientes. El vehículo, la duración de conducción y las paradas dependen del paquete contratado.",
    includes: [
      "Buggy según la modalidad elegida",
      "Guía de la ruta",
      "Equipamiento de seguridad indicado por el operador",
      "Instrucciones de conducción",
      "Paradas durante el recorrido según el itinerario",
      "Té si está incluido en la reserva",
    ],
    whatToBring: [
      "Ropa que pueda ensuciarse",
      "Gafas de sol",
      "Pañuelo",
      "Calzado cerrado",
      "Protector solar",
    ],
    meetingPoint: "Punto de salida en Marrakech o Agafay, según la reserva.",
    cancellation:
      "Confirma las condiciones de cancelación y los requisitos de conducción.",
    idealFor: "Viajeros que buscan una experiencia todoterreno.",
    practicalInfo: [
      "Pregunta si el precio corresponde a un buggy individual o compartido.",
      "Confirma las edades mínimas para conducir y acompañar.",
      "Sigue las instrucciones del guía durante toda la actividad.",
    ],
  },
  {
    id: "quad-merzouga",
    title: "Quad en Merzouga",
    location: "Sahara de Merzouga",
    duration: "2 - 4 horas",
    rating: "5.0",
    reviews: 156,
    image: "/images/merzouga-buggy.webp",
    category: "aventura",
    difficulty: "Moderado",
    icon: Bike,
    description:
      "Explora los paisajes de Erg Chebbi en una ruta en quad por el Sahara marroquí.",
    longDescription:
      "Descubre el entorno de Merzouga en una experiencia todoterreno por paisajes de arena y pistas del desierto. El recorrido se adapta a la modalidad reservada y a las indicaciones del guía. No todas las rutas permiten circular por las mismas zonas de dunas.",
    includes: [
      "Quad según la modalidad elegida",
      "Guía local del desierto",
      "Equipamiento de seguridad",
      "Instrucciones previas",
      "Paradas fotográficas según la ruta",
      "Té en el desierto si está incluido",
    ],
    whatToBring: [
      "Ropa cómoda",
      "Gafas de sol",
      "Pañuelo para la arena",
      "Calzado cerrado",
      "Protector solar",
    ],
    meetingPoint: "Hotel, campamento o punto acordado en Merzouga.",
    cancellation:
      "Consulta las condiciones de cancelación y las posibles modificaciones por el clima.",
    idealFor: "Amantes del desierto y viajeros que visitan las dunas de Erg Chebbi.",
    practicalInfo: [
      "Confirma la duración de conducción efectiva.",
      "Pregunta por las opciones individuales o compartidas.",
      "Sigue las instrucciones del guía y respeta el entorno.",
    ],
  },
  {
    id: "picnic-agafay",
    title: "Picnic en el Desierto",
    location: "Desierto de Agafay",
    duration: "3 - 5 horas",
    rating: "4.9",
    reviews: 203,
    image: "/images/alnif-picnic.webp",
    category: "relax",
    difficulty: "Facil",
    badge: "nuevo",
    icon: Coffee,
    description:
      "Disfruta de una pausa gastronómica entre paisajes desérticos y panorámicas del Atlas.",
    longDescription:
      "Una experiencia pensada para disfrutar del paisaje con calma. Según la modalidad reservada, puedes organizar una comida al aire libre, una parada para tomar el té o una experiencia privada al atardecer.",
    includes: [
      "Comida según el menú contratado",
      "Espacio para disfrutar del paisaje",
      "Bebidas según la modalidad",
      "Transporte si está incluido",
      "Música u otros extras si se confirman",
      "Organización de la experiencia acordada",
    ],
    whatToBring: [
      "Ropa cómoda",
      "Cámara",
      "Protector solar",
      "Una chaqueta para el atardecer",
    ],
    meetingPoint: "Salida de Marrakech o ubicación acordada en Agafay.",
    cancellation:
      "Consulta las condiciones de cancelación y las necesidades alimentarias antes de reservar.",
    idealFor: "Parejas, familias y viajeros que prefieren una experiencia tranquila.",
    practicalInfo: [
      "Confirma el menú y las bebidas incluidas.",
      "Indica alergias y preferencias alimentarias.",
      "Pregunta si el traslado desde tu alojamiento está incluido.",
    ],
  },
]

// =====================================================
// TOURS DE VARIOS DAAS
// =====================================================

const TOURS = [
  {
    title: "Marrakech a Merzouga",
    subtitle: "Montañas, kasbahs y dunas del Sahara",
    duration: "3 días",
    image: "/tourpic/merzouga.webp",
    icon: Tent,
    highlights: ["Alto Atlas", "Valle del Dades", "Dunas de Erg Chebbi"],
    description:
      "Una ruta desde Marrakech hacia el Sahara, con paisajes de montaña, valles y una experiencia en el desierto según el itinerario contratado.",
    href: "/tours/marrakech-to-fes-via-merzouga-3-days",
  },
  {
    title: "Marrakech a M'Hamid",
    subtitle: "Una aventura hacia el desierto",
    duration: "4 días",
    image: "/tourpic/mhamid.webp",
    icon: Mountain,
    highlights: ["Paisajes del sur", "Valle del Draa", "M'Hamid"],
    description:
      "Descubre el sur de Marruecos y sus paisajes cambiantes en una ruta que se dirige hacia las puertas del Sahara.",
    href: "/tours/marrakech-to-mhamid-el-ghizlane-4-days",
  },
  {
    title: "Gran Ruta Atlántica",
    subtitle: "Costa, pueblos y paisajes oceánicos",
    duration: "Ruta de varios días",
    image: "/tourpic/costaatlantica.webp",
    icon: Waves,
    highlights: ["Costa atlántica", "Pueblos costeros", "Cultura local"],
    description:
      "Una propuesta para descubrir la costa marroquí, con paradas y visitas que dependen del programa seleccionado.",
    href: "/tours/LA-GRAN-RUTA-ATLANTICA-DE-MARRUECOS",
  },
  {
    title: "Fez a Marrakech vía Sahara",
    subtitle: "Ciudades históricas y desierto",
    duration: "3 días",
    image: "/tourpic/fes.webp",
    icon: Route,
    highlights: ["Fez", "Merzouga", "Paisajes del Atlas"],
    description:
      "Conecta la riqueza cultural de Fez con los paisajes del Sahara y continúa hacia Marrakech siguiendo la ruta confirmada.",
    href: "/tours/fes-to-marrakech-via-sahara-3-days",
  },
  {
    title: "Casablanca al Desierto",
    subtitle: "De la ciudad al paisaje sahariano",
    duration: "4 días",
    image: "/tourpic/casablanca.webp",
    icon: Compass,
    highlights: ["Salida desde Casablanca", "Paisajes del interior", "Desierto"],
    description:
      "Una propuesta para quienes quieren combinar una salida desde Casablanca con una experiencia por el interior de Marruecos.",
    href: "/tours/casablanca-a-desierto-4-dias",
  },
  {
    title: "Tánger a Marrakech",
    subtitle: "Un viaje por la diversidad de Marruecos",
    duration: "5 días",
    image: "/tourpic/tangier.webp",
    icon: Globe,
    highlights: ["Norte de Marruecos", "Ciudades históricas", "Sahara"],
    description:
      "Una ruta entre el norte y el sur del país con diferentes paisajes y paradas según el programa acordado.",
    href: "/tours/tanger-a-marrakech-via-merzouga-5-dias",
  },
]

const CATEGORIES: {
  id: "all" | Category
  label: string
  icon: LucideIcon
}[] = [
  { id: "all", label: "Todas", icon: Sparkles },
  { id: "aventura", label: "Aventura", icon: Bike },
  { id: "cultura", label: "Cultura", icon: Globe },
  { id: "relax", label: "Relax", icon: Heart },
  { id: "naturaleza", label: "Naturaleza", icon: Trees },
]

const FAQS = [
  {
    q: "¿Cómo puedo reservar una actividad?",
    a: "Selecciona la actividad, pulsa el botón de WhatsApp y envíanos el mensaje preparado. Nuestro equipo podrá ayudarte a confirmar la fecha, el número de participantes, el precio final y los servicios incluidos.",
  },
  {
    q: "¿Los precios son por persona?",
    a: "El precio mostrado es orientativo y la modalidad puede variar según la actividad. Confirma si el importe corresponde a una persona, un vehículo, una sesión privada o un grupo antes de pagar.",
  },
  {
    q: "¿El transporte está incluido?",
    a: "Depende de la actividad y del paquete seleccionado. Indica dónde te alojas y te confirmaremos si podemos organizar la recogida y el traslado.",
  },
  {
    q: "¿Puedo personalizar una ruta por Marruecos?",
    a: "Sí, puedes contactar con nuestro equipo para estudiar una ruta privada, las ciudades que quieres visitar, las fechas, el alojamiento y el tipo de experiencia que buscas.",
  },
  {
    q: "¿Qué ocurre si cambia el tiempo?",
    a: "Las actividades al aire libre dependen de las condiciones locales. Consulta las condiciones del operador para conocer las posibles modificaciones, cambios de horario o cancelaciones.",
  },
  {
    q: "¿Puedo viajar con niños?",
    a: "Depende de la actividad y de las normas del proveedor. Indica las edades de los participantes al solicitar información para que podamos orientarte.",
  },
]

function makeWhatsAppUrl(activity: Activity) {
  const message = [
    `Hola Ruta Sin Filtros, quiero información y reservar esta actividad:`,
    ``,
    `Actividad: ${activity.title}`,
    `Ubicación: ${activity.location}`,
    `Duración: ${activity.duration}`,
    `Solicito información sobre el precio final.`, 
    ``,
    `Fecha deseada:`,
    `Número de participantes:`,
    `Alojamiento o punto de recogida:`,
    ``,
    `¿Podéis confirmarme disponibilidad, precio final y qué incluye la experiencia?`,
  ].join("\n")

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

function makeTourWhatsAppUrl(title: string) {
  const message = [
    "Hola Ruta Sin Filtros, quiero información sobre este tour:",
    "",
    `Tour: ${title}`,
    "Fecha de salida:",
    "Número de viajeros:",
    "Tipo de alojamiento:",
    "",
    "¿Podéis enviarme el itinerario, el precio final y los servicios incluidos?",
  ].join("\n")

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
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
// HERO
// =====================================================

function Hero() {
  return (
    <section className="relative isolate flex min-h-[680px] items-center overflow-hidden bg-[#211a14] pt-28 sm:min-h-[760px]">
      <img
        src="/images/hero.webp"
        alt="Paisajes de Marruecos"
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-[#19130f]/95 via-[#21180f]/70 to-[#21180f]/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#19130f] via-transparent to-black/20" />

      <div className="relative mx-auto w-full max-w-7xl px-5 pb-24 pt-14 sm:px-8 lg:px-12">
        <div className="max-w-4xl">
          <SectionLabel dark>Actividades y experiencias en Marruecos</SectionLabel>

          <h1 className="mt-8 font-serif text-5xl font-normal leading-[1.08] tracking-tight text-white sm:text-7xl lg:text-[92px]">
            Vive Marruecos
            <br />
            <span className="italic text-[#e8bd7a]">a tu manera.</span>
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-white/75 sm:text-lg">
            Aventuras en el desierto, cultura local, rutas por las montañas y
            momentos de tranquilidad. Descubre experiencias que puedes adaptar
            a tu viaje con nuestro equipo local.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#actividades"
              className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#d7a45e] px-7 py-4 text-sm font-bold text-[#21180f] transition hover:bg-[#edc68f]"
            >
              Explorar actividades
              <ArrowRight size={18} />
            </a>

            <a
              href="#tours"
              className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full border border-white/30 bg-white/[0.06] px-7 py-4 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/15"
            >
              Descubrir nuestros tours
              <Compass size={18} />
            </a>
          </div>

          <div className="mt-12 grid max-w-2xl grid-cols-2 gap-x-6 gap-y-5 border-t border-white/20 pt-7 sm:grid-cols-4">
            {[
              { icon: Mountain, label: "Naturaleza", sub: "Atlas y desierto" },
              { icon: Bike, label: "Aventura", sub: "Quad y buggy" },
              { icon: Coffee, label: "Cultura", sub: "Sabores y tradición" },
              { icon: Route, label: "Circuitos", sub: "Rutas por Marruecos" },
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
      title: "Experiencias variadas",
      description: "Aventura, cultura y naturaleza.",
    },
    {
      icon: MessageCircle,
      title: "Contacto directo",
      description: "Consulta tu reserva por WhatsApp.",
    },
    {
      icon: Route,
      title: "Rutas personalizables",
      description: "Cuéntanos qué quieres descubrir.",
    },
    {
      icon: ShieldCheck,
      title: "Información clara",
      description: "Confirma cada servicio antes de reservar.",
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
    popular: "Popular",
    nuevo: "Novedad",
    oferta: "Oferta anunciada",
  }

  return (
    <article
      className="group flex min-w-0 flex-col overflow-hidden rounded-[26px] border border-stone-200/80 bg-white shadow-[0_10px_35px_-25px_rgba(45,31,19,0.28)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_25px_60px_-30px_rgba(45,31,19,0.35)]"
      style={{ animation: `fadeInUp 0.45s ease-out ${Math.min(index, 8) * 0.04}s both` }}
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
            {activity.difficulty}
          </span>
        </div>

        <button
          type="button"
          aria-label={liked ? "Quitar de favoritos" : "Añadir a favoritos"}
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
              ? "Aventura"
              : activity.category === "cultura"
                ? "Cultura"
                : activity.category === "relax"
                  ? "Relax"
                  : "Naturaleza"}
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
              Destino
            </p>
            <p className="mt-1 text-xs font-semibold leading-5 text-stone-800">
              {activity.location}
            </p>
          </div>

          <div className="rounded-2xl border border-stone-100 bg-[#faf8f4] p-3">
            <CalendarDays size={17} className="mb-2 text-amber-800" />
            <p className="text-[10px] uppercase tracking-wider text-stone-500">
              Organización
            </p>
            <p className="mt-1 text-xs font-semibold leading-5 text-stone-800">
              Según fecha y modalidad
            </p>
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
            {isOpen ? "Ocultar detalles" : "Ver todos los detalles"}
            {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>

          {isOpen && (
            <div className="mt-5 space-y-6 border-t border-stone-200 pt-5">
              <div>
                <h4 className="mb-2 flex items-center gap-2 text-sm font-bold text-stone-900">
                  <Info size={17} className="text-amber-800" />
                  Sobre la experiencia
                </h4>
                <p className="text-sm leading-7 text-stone-600">
                  {activity.longDescription}
                </p>
              </div>

              <div>
                <h4 className="mb-3 flex items-center gap-2 text-sm font-bold text-stone-900">
                  <CheckCircle2 size={17} className="text-emerald-700" />
                  Qué puede incluir
                </h4>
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
                  La lista es orientativa: los servicios definitivos dependen
                  del paquete confirmado.
                </p>
              </div>

              <div>
                <h4 className="mb-3 flex items-center gap-2 text-sm font-bold text-stone-900">
                  <Camera size={17} className="text-amber-800" />
                  Qué llevar
                </h4>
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
                  ¿Para quién es?
                </h4>
                <p className="text-sm leading-6 text-stone-600">
                  {activity.idealFor}
                </p>

                <h4 className="mb-2 mt-4 text-sm font-bold text-stone-900">
                  Información práctica
                </h4>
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
                    Punto de encuentro
                  </p>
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
                    Cancelación y condiciones
                  </p>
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
                Consultar y reservar por WhatsApp
                <ArrowUpRight size={16} />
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
              Consultar disponibilidad
              <ArrowUpRight size={15} />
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
        activity.difficulty,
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
          <SectionLabel>Encuentra tu experiencia</SectionLabel>
          <h2 className="mt-6 font-serif text-4xl leading-tight text-stone-900 sm:text-6xl">
            Pequeños momentos,
            <br />
            <span className="italic text-[#ae7b3e]">
              grandes recuerdos.
            </span>
          </h2>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-stone-600 sm:text-base sm:leading-8">
            Desde una aventura en quad hasta una experiencia cultural o una
            pausa de bienestar. Explora las opciones, revisa la información y
            consulta los detalles de tu actividad antes de reservar.
          </p>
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
                placeholder="Buscar actividad, destino o experiencia..."
                aria-label="Buscar actividades"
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
              Limpiar filtros
            </button>
          )}
        </div>

        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-stone-600">
            <strong className="text-stone-900">{filtered.length}</strong>{" "}
            {filtered.length === 1 ? "actividad encontrada" : "actividades encontradas"}
          </p>
          <p className="inline-flex items-center gap-2 text-xs text-stone-500">
            <ShieldCheck size={15} />
            Confirma los detalles antes de reservar
          </p>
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
              No encontramos actividades
            </h3>
            <p className="mt-3 text-sm leading-6 text-stone-500">
              Prueba con otro destino o selecciona una categoría diferente.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 rounded-full bg-[#302319] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#59412c]"
            >
              Ver todas las actividades
            </button>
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
            <SectionLabel dark>Viajes de varios días</SectionLabel>
            <h2 className="mt-6 font-serif text-4xl leading-tight sm:text-6xl">
              Más allá de una actividad,
              <br />
              <span className="italic text-[#e8bd7a]">
                descubre todo Marruecos.
              </span>
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-white/65 sm:text-base sm:leading-8">
              Explora circuitos que conectan ciudades históricas, montañas,
              valles y el Sahara. Consulta cada itinerario para conocer las
              etapas, las noches, los alojamientos y los servicios disponibles.
            </p>
          </div>

          <Link
            href="/tours"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 self-start rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10 lg:self-auto"
          >
            Ver todos los tours
            <ArrowRight size={17} />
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
                  aria-label={`Ver detalles del tour ${tour.title}`}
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
                    Ruta por Marruecos
                  </div>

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
                      Ver itinerario
                      <ArrowRight size={17} />
                    </Link>

                    <a
                      href={makeTourWhatsAppUrl(tour.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/20 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                    >
                      <MessageCircle size={17} />
                      Consultar por WhatsApp
                    </a>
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
      title: "Naturaleza y paisajes",
      text: "Explora el Atlas, los valles, las pistas del desierto y la costa atlántica.",
    },
    {
      icon: Coffee,
      title: "Cultura y gastronomía",
      text: "Descubre sabores, tradiciones y formas de vida de diferentes regiones.",
    },
    {
      icon: Moon,
      title: "El encanto del Sahara",
      text: "Organiza una escapada al desierto y consulta las opciones de campamento.",
    },
  ]

  return (
    <section className="bg-[#f3ede2] py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-12">
        <div className="relative min-w-0">
          <div className="absolute -left-3 -top-3 h-28 w-28 rounded-tl-[40px] border-l border-t border-amber-800/40 sm:-left-5 sm:-top-5" />
          <img
            src="/tourpic/ibra.webp"
            alt="Paisaje del desierto de Merzouga"
            loading="lazy"
            className="relative h-[340px] w-full rounded-[26px] object-cover sm:h-[470px]"
          />
          <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-white/20 bg-[#211a14]/80 p-4 backdrop-blur-md sm:bottom-6 sm:left-6 sm:right-6 sm:p-5">
            <p className="text-xs uppercase tracking-[0.2em] text-[#e8bd7a]">
              Ruta Sin Filtros
            </p>
            <p className="mt-2 font-serif text-2xl text-white sm:text-3xl">
              Marruecos, a tu ritmo.
            </p>
          </div>
        </div>

        <div>
          <SectionLabel>Una forma diferente de viajar</SectionLabel>

          <h2 className="mt-6 font-serif text-4xl leading-tight text-stone-900 sm:text-5xl">
            Descubre los detalles
            <br />
            <span className="italic text-[#ae7b3e]">
              que hacen especial cada ruta.
            </span>
          </h2>

          <p className="mt-5 text-sm leading-8 text-stone-600 sm:text-base">
            Cada región de Marruecos tiene su propio carácter. Puedes combinar
            aventuras al aire libre, visitas culturales y momentos de descanso
            para crear un viaje que encaje con tus intereses y tu tiempo.
          </p>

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
            Diseñar mi viaje
            <ArrowRight size={18} />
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
          <SectionLabel>Información útil</SectionLabel>
          <h2 className="mt-6 font-serif text-4xl leading-tight text-stone-900 sm:text-5xl">
            Antes de
            <br />
            <span className="italic text-[#ae7b3e]">tu aventura.</span>
          </h2>
          <p className="mt-5 text-sm leading-7 text-stone-600">
            Encuentra respuestas a las preguntas más habituales sobre
            actividades, reservas, transporte y circuitos por Marruecos.
          </p>

          <div className="mt-7 rounded-2xl border border-stone-200 bg-[#faf8f4] p-5">
            <div className="flex items-center gap-3">
              <CircleHelp size={22} className="text-amber-800" />
              <h3 className="font-bold text-stone-900">
                ¿Necesitas más información?
              </h3>
            </div>
            <p className="mt-3 text-sm leading-7 text-stone-600">
              Cuéntanos tus fechas, el número de viajeros y la experiencia que
              buscas. Te ayudaremos a revisar las opciones disponibles.
            </p>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hola Ruta Sin Filtros, necesito información sobre vuestras actividades y tours por Marruecos.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-amber-900 hover:underline"
            >
              Preguntar por WhatsApp
              <ArrowRight size={16} />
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
    "Hola Ruta Sin Filtros, quiero organizar una experiencia personalizada por Marruecos. ¿Podéis ayudarme?"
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
        <SectionLabel dark>Tu próxima aventura comienza aquí</SectionLabel>

        <h2 className="mt-7 font-serif text-4xl leading-tight text-white sm:text-6xl">
          Marruecos tiene mucho
          <br />
          <span className="italic text-[#e8bd7a]">por descubrir.</span>
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-white/70 sm:text-base">
          Cuéntanos qué te gustaría vivir. Podemos ayudarte a explorar las
          actividades, comparar opciones y estudiar una ruta adaptada a tus
          fechas y preferencias.
        </p>

        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#e8bd7a] px-8 py-4 text-sm font-bold text-[#211a14] transition hover:bg-[#f1d3a5]"
          >
            <MessageCircle size={19} />
            Hablar por WhatsApp
            <ArrowUpRight size={17} />
          </a>

          <Link
            href="/contacto"
            className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full border border-white/25 px-8 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Contactar con el equipo
            <ArrowRight size={18} />
          </Link>
        </div>

        <p className="mt-7 text-xs text-white/45">
          Ruta Sin Filtros · Descubre Marruecos a tu manera
        </p>
      </div>
    </section>
  )
}

// =====================================================
// PAGINA PRINCIPAL
// =====================================================

export default function ActividadesPage() {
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

