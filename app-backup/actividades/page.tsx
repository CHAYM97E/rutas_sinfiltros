"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import {
  MapPin,
  Clock3,
  Star,
  CheckCircle,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  Search,
  Users,
  Shield,
  Zap,
  Heart,
  Sparkles,
  Award,
  Globe,
  Flame,
  Mountain,
  Info,
  AlertCircle,
  Quote,
} from "lucide-react"

// ============ DATA ============
type Difficulty = "Fácil" | "Moderado" | "Avanzado" | "Extremo"
type Badge = "popular" | "nuevo" | "oferta"

type Activity = {
  title: string
  location: string
  duration: string
  rating: string
  reviews: number
  price: string
  priceNum: number
  oldPrice?: number
  image: string
  category: "aventura" | "cultura" | "relax" | "naturaleza"
  difficulty: Difficulty
  badge?: Badge
  description: string
  longDescription: string
  includes: string[]
  whatToBring: string[]
  meetingPoint: string
  cancellation: string
}

const ACTIVIDADES: Activity[] = [
  {
    title: "Paseo en Quad",
    location: "Desierto de Marrakech",
    duration: "2 - 4 Horas",
    rating: "4.9",
    reviews: 342,
    price: "Desde €45",
    priceNum: 45,
    oldPrice: 60,
    image: "/images/quad.webp",
    category: "aventura",
    difficulty: "Moderado",
    badge: "popular",
    description: "Explora el desierto de Marrakech en una aventura extrema llena de adrenalina atravesando dunas doradas y paisajes espectaculares.",
    longDescription: "Vive una experiencia única conduciendo quads automáticos por las dunas doradas del desierto de Marrakech. Recorrerás paisajes increíbles, pueblos bereberes y disfrutarás de vistas panorámicas del Atlas.",
    includes: ["Quad automático 350cc", "Guía profesional bilingüe", "Casco y equipamiento completo", "Té marroquí tradicional", "Fotos profesionales incluidas", "Seguro de actividad"],
    whatToBring: ["Ropa cómoda", "Gafas de sol", "Protector solar", "Cámara"],
    meetingPoint: "Hotel o punto céntrico de Marrakech",
    cancellation: "Cancelación gratuita hasta 24h antes",
  },
  {
    title: "Paseo en Camello",
    location: "Palmeral de Marrakech",
    duration: "1 - 2 Horas",
    rating: "4.8",
    reviews: 521,
    price: "Desde €25",
    priceNum: 25,
    image: "/images/cml.webp",
    category: "cultura",
    difficulty: "Fácil",
    badge: "popular",
    description: "Disfruta de un paseo tradicional en camello entre palmeras y descubre el ambiente auténtico del desierto marroquí.",
    longDescription: "Sumérgete en la tradición beduina con un paseo en camello al atardecer por el Palmeral de Marrakech. Una experiencia mágica acompañada de té bereber bajo las palmeras.",
    includes: ["Vestimenta tradicional bereber", "Guía local experto", "Paseo al atardecer", "Té marroquí y dátiles", "Fotos profesionales"],
    whatToBring: ["Ropa cómoda", "Cámara", "Gafas de sol"],
    meetingPoint: "Entrada del Palmeral",
    cancellation: "Cancelación gratuita hasta 24h antes",
  },
  {
    title: "Globo Aerostático",
    location: "Marrakech",
    duration: "5 Horas",
    rating: "5.0",
    reviews: 189,
    price: "Desde €180",
    priceNum: 180,
    oldPrice: 220,
    image: "/images/GLOBO.webp",
    category: "aventura",
    difficulty: "Fácil",
    badge: "oferta",
    description: "Vive una experiencia mágica volando sobre Marrakech al amanecer con vistas panorámicas espectaculares.",
    longDescription: "Elevarte sobre Marrakech en globo aerostático al amanecer es una de las experiencias más mágicas que puedes vivir. Verás el Atlas nevado, las kasbahs y el desierto desde las alturas.",
    includes: ["Vuelo panorámico 1h", "Desayuno tradicional bereber", "Piloto certificado", "Certificado de vuelo personalizado", "Transporte ida y vuelta", "Seguro completo"],
    whatToBring: ["Ropa abrigada", "Zapatos cómodos", "Cámara"],
    meetingPoint: "Recogida en hotel 1h antes del amanecer",
    cancellation: "Cancelación gratuita hasta 48h antes",
  },
  {
    title: "Clase de Cocina",
    location: "Fez",
    duration: "3 Horas",
    rating: "4.9",
    reviews: 267,
    price: "Desde €40",
    priceNum: 40,
    image: "/images/COSINA FES.webp",
    category: "cultura",
    difficulty: "Fácil",
    description: "Aprende a preparar platos tradicionales marroquíes con chefs locales y descubre los secretos de la gastronomía marroquí.",
    longDescription: "Descubre los sabores auténticos de Marruecos aprendiendo a preparar tajín, cuscús y pastela con chefs locales en una riad tradicional de Fez.",
    includes: ["Chef profesional", "Todos los ingredientes frescos", "Preparación de tajín y cuscús", "Degustación completa", "Té marroquí y dulces", "Recetario digital"],
    whatToBring: ["Delantal (se proporciona)", "Ganas de aprender"],
    meetingPoint: "Riad tradicional en la Medina de Fez",
    cancellation: "Cancelación gratuita hasta 24h antes",
  },
  {
    title: "Surf en Essaouira",
    location: "Essaouira",
    duration: "2 Horas",
    rating: "4.7",
    reviews: 198,
    price: "Desde €35",
    priceNum: 35,
    image: "/images/ESA SURF.webp",
    category: "aventura",
    difficulty: "Moderado",
    badge: "nuevo",
    description: "Disfruta de las mejores olas del Atlántico en Essaouira con instructores profesionales y equipamiento completo.",
    longDescription: "Essaouira es uno de los mejores spots de surf de África. Aprende con instructores certificados en playas de arena dorada con olas perfectas para todos los niveles.",
    includes: ["Tabla de surf profesional", "Traje de neopreno", "Instructor certificado ISA", "Clase teórica y práctica", "Fotos y vídeos", "Seguro de actividad"],
    whatToBring: ["Bañador", "Toalla", "Protector solar", "Agua"],
    meetingPoint: "Playa principal de Essaouira",
    cancellation: "Cancelación gratuita hasta 24h antes",
  },
  {
    title: "Senderismo Atlas",
    location: "Montañas del Atlas",
    duration: "Día Completo",
    rating: "4.9",
    reviews: 412,
    price: "Desde €60",
    priceNum: 60,
    image: "/images/ATLAS.webp",
    category: "naturaleza",
    difficulty: "Moderado",
    description: "Explora las impresionantes montañas del Atlas y descubre pueblos bereberes rodeados de naturaleza.",
    longDescription: "Adéntrate en el corazón del Alto Atlas, descubre pueblos bereberes milenarios, cascadas escondidas y paisajes que te dejarán sin aliento.",
    includes: ["Guía bereber certificado", "Rutas panorámicas exclusivas", "Almuerzo tradicional bereber", "Transporte 4x4 ida y vuelta", "Visita a pueblos bereberes", "Agua y snacks"],
    whatToBring: ["Botas de senderismo", "Ropa abrigada", "Mochila pequeña", "Protector solar"],
    meetingPoint: "Recogida en hotel de Marrakech",
    cancellation: "Cancelación gratuita hasta 48h antes",
  },
  {
    title: "Spa & Hammam",
    location: "Marrakech",
    duration: "2 Horas",
    rating: "4.8",
    reviews: 634,
    price: "Desde €50",
    priceNum: 50,
    oldPrice: 70,
    image: "/images/SPA.webp",
    category: "relax",
    difficulty: "Fácil",
    badge: "popular",
    description: "Relájate en un auténtico hammam marroquí con tratamientos tradicionales y masajes relajantes.",
    longDescription: "Revitaliza cuerpo y mente en un hammam tradicional del siglo XVI. Exfoliación con jabón negro, masaje con aceite de argán y relajación total.",
    includes: ["Hammam tradicional 1h", "Masaje relajante 45min", "Aceites naturales de argán", "Ambiente premium privado", "Té y dulces marroquíes", "Albornoz y toallas"],
    whatToBring: ["Bañador", "Chanclas"],
    meetingPoint: "Riad en la Medina de Marrakech",
    cancellation: "Cancelación gratuita hasta 24h antes",
  },
  {
    title: "Buggy Adventure",
    location: "Desierto de Agafay",
    duration: "3 Horas",
    rating: "5.0",
    reviews: 287,
    price: "Desde €90",
    priceNum: 90,
    image: "/images/buggy.webp",
    category: "aventura",
    difficulty: "Avanzado",
    badge: "popular",
    description: "Conduce un buggy por las pistas del desierto de Agafay y vive una experiencia extrema llena de emoción.",
    longDescription: "El desierto de Agafay es un paisaje lunar único a 40min de Marrakech. Conduce buggys potentes por pistas espectaculares con vistas al Atlas nevado.",
    includes: ["Buggy automático 1000cc", "Guía experto todo terreno", "Equipamiento de seguridad completo", "Paisajes desérticos exclusivos", "Fotos y vídeos profesionales", "Té bereber en jaima"],
    whatToBring: ["Ropa que se pueda manchar", "Gafas de sol", "Pañuelo", "Cámara"],
    meetingPoint: "Salida de Marrakech dirección Agafay",
    cancellation: "Cancelación gratuita hasta 24h antes",
  },
  {
    title: "Quad en Merzouga",
    location: "Sahara de Merzouga",
    duration: "2 - 4 Horas",
    rating: "5.0",
    reviews: 156,
    price: "Desde €60",
    priceNum: 60,
    image: "/images/merzouga-buggy.webp",
    category: "aventura",
    difficulty: "Moderado",
    description: "Descubre las impresionantes dunas de Merzouga en quad atravesando el corazón del Sahara marroquí.",
    longDescription: "Las dunas de Erg Chebbi en Merzouga son las más impresionantes del Sahara. Recórrelas en quad al atardecer y vive una experiencia única.",
    includes: ["Ruta por las dunas de Erg Chebbi", "Guía del desierto bereber", "Té bereber en jaima", "Fotos al atardecer", "Experiencia privada", "Equipo de seguridad"],
    whatToBring: ["Ropa cómoda", "Gafas de sol", "Pañuelo para la arena", "Cámara"],
    meetingPoint: "Hotel en Merzouga",
    cancellation: "Cancelación gratuita hasta 48h antes",
  },
  {
    title: "Picnic en el Desierto",
    location: "Desierto de Agafay",
    duration: "3 - 5 Horas",
    rating: "4.9",
    reviews: 203,
    price: "Desde €35",
    priceNum: 35,
    image: "/images/alnif-picnic.webp",
    category: "relax",
    difficulty: "Fácil",
    badge: "nuevo",
    description: "Relájate en un picnic auténtico rodeado de montañas, naturaleza y vistas panorámicas increíbles.",
    longDescription: "Disfruta de un picnic de lujo en medio del desierto de Agafay con comida tradicional marroquí preparada al momento, música en vivo y vistas al atardecer.",
    includes: ["Picnic tradicional completo", "Comida marroquí preparada al momento", "Música bereber en vivo", "Guía local", "Vistas panorámicas exclusivas", "Experiencia privada"],
    whatToBring: ["Ropa cómoda", "Cámara", "Ganas de disfrutar"],
    meetingPoint: "Salida de Marrakech",
    cancellation: "Cancelación gratuita hasta 24h antes",
  },
]

const CATEGORIES = [
  { id: "all", label: "Todas", icon: Sparkles },
  { id: "aventura", label: "Aventura", icon: Zap },
  { id: "cultura", label: "Cultura", icon: Globe },
  { id: "relax", label: "Relax", icon: Heart },
  { id: "naturaleza", label: "Naturaleza", icon: Mountain },
]

const TESTIMONIOS = [
  {
    name: "María González",
    country: "España",
    avatar: "https://i.pravatar.cc/150?img=1",
    rating: 5,
    text: "Increíble experiencia en quad por el desierto. Ibra fue un guía fantástico, muy amable y profesional. Las vistas fueron espectaculares y todo estuvo perfectamente organizado. ¡Volveré seguro!",
    activity: "Paseo en Quad",
  },
  {
    name: "Jean Pierre",
    country: "España",
    avatar: "https://i.pravatar.cc/150?img=3",
    rating: 5,
    text: "El vuelo en globo fue mágico. Ver el amanecer sobre Marrakech desde el cielo es algo que nunca olvidaré. Ruta Sin Filtros organizó todo perfectamente y el equipo fue muy profesional, atento y amable durante toda la experiencia. ¡Una experiencia totalmente recomendable!.",
    activity: "Globo Aerostático",
  },
  {
    name: "Sarah Johnson",
    country: "España",
    avatar: "https://i.pravatar.cc/150?img=5",
    rating: 5,
    text: "La clase de cocina en Fez fue auténtica y deliciosa. Aprendí a preparar tajín y cuscús tradicional paso a paso, con ingredientes locales y mucho sabor. El ambiente fue increíble y la experiencia muy especial. Una actividad cultural que recomiendo totalmente a quienes visitan Fez.",
    activity: "Clase de Cocina",
  },
]

const FAQS = [
  { q: "¿Es segura la reserva?", a: "Absolutamente. Todas nuestras actividades cuentan con seguros completos, guías certificados y equipamiento homologado." },
  { q: "¿Puedo cancelar mi reserva?", a: "Sí, ofrecemos cancelación gratuita hasta 24-48h antes de la actividad según el tipo de experiencia." },
  { q: "¿Incluyen transporte desde el hotel?", a: "La mayoría de nuestras actividades incluyen recogida y traslado desde tu hotel en Marrakech." },
  { q: "¿Qué métodos de pago aceptan?", a: "Aceptamos tarjetas (Visa, Mastercard), PayPal, transferencia bancaria y efectivo." },
  { q: "¿Las actividades son aptas para niños?", a: "Cada actividad tiene una edad mínima específica. Muchas son familiares como el paseo en camello o el picnic." },
]

// ============ COMPONENTES ============

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-32">
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero.webp"
          alt="Marruecos"
          className="w-full h-full object-cover scale-105 animate-slow-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-stone-900/70 via-stone-900/50 to-stone-900/90" />
      </div>

      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-stone-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2.5 bg-white/10 backdrop-blur-xl border border-white/20 px-5 py-2 rounded-full mb-8 animate-fade-in-down">
          <Sparkles className="text-amber-300 animate-pulse" size={18} />
          <span className="text-white text-sm font-semibold tracking-widest uppercase">
            Experiencias Premium en Marruecos
          </span>
        </div>

        <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl font-normal text-white leading-none animate-fade-in-up">
          EXPLORA
          <br />
          <span className="italic font-light text-amber-100 animate-gradient">
            MARRUECOS
          </span>
        </h1>

        <p className="max-w-2xl mx-auto text-white/80 text-lg md:text-xl leading-relaxed mt-8 animate-fade-in-up-delay">
          Vive aventuras inolvidables con experiencias únicas, excursiones en quad, buggy, surf, campamentos de lujo y cultura auténtica.
        </p>

        <div className="flex flex-wrap justify-center gap-5 mt-12 animate-fade-in-up-delay-2">
          <button
            onClick={() => document.getElementById("actividades")?.scrollIntoView({ behavior: "smooth" })}
            className="group bg-white hover:shadow-2xl hover:shadow-amber-500/30 text-stone-900 px-8 py-4 rounded-full font-bold transition-all flex items-center gap-3 hover:scale-105"
          >
            Ver Actividades
            <ArrowRight size={20} className="group-hover:translate-x-1 transition" />
          </button>
          <button className="group border-2 border-white/30 backdrop-blur-md text-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-stone-900 transition-all flex items-center gap-3">
            <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-stone-900/20">
              <div className="w-0 h-0 border-l-[6px] border-l-white border-y-[4px] border-y-transparent ml-0.5" />
            </div>
            Ver Video
          </button>
        </div>

        {/* Metric Badges */}
        <div className="flex flex-wrap justify-center gap-8 mt-16 text-white animate-fade-in">
          {[
            { n: "10K+", l: "Clientes Felices" },
            { n: "50+", l: "Experiencias" },
            { n: "4.9★", l: "Valoración Media" },
            { n: "24/7", l: "Soporte" },
          ].map((s) => (
            <div key={s.l} className="text-center">
              <div className="text-3xl md:text-4xl font-black text-amber-400">{s.n}</div>
              <div className="text-sm text-white/70 mt-1">{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="text-white/60" size={32} />
      </div>
    </section>
  )
}

function StatsSection() {
  const stats = [
    { icon: Users, n: "10,000+", l: "Viajeros Felices", color: "from-amber-500 to-stone-600" },
    { icon: Award, n: "50+", l: "Experiencias Únicas", color: "from-stone-500 to-stone-600" },
    { icon: Star, n: "4.9/5", l: "Valoración Media", color: "from-amber-400 to-amber-600" },
    { icon: Shield, n: "100%", l: "Reservas Seguras", color: "from-stone-500 to-stone-600" },
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-stone-900 via-stone-800 to-stone-950 relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-stone-500 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div
              key={stat.l}
              className="text-center group cursor-pointer"
              style={{ animation: `fadeInUp 0.6s ease-out ${i * 0.1}s both` }}
            >
              <div
                className={`w-16 h-16 mx-auto bg-gradient-to-br ${stat.color} rounded-2xl flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}
              >
                <stat.icon className="text-white" size={28} />
              </div>
              <div className="text-4xl md:text-5xl font-black text-white group-hover:text-amber-400 transition">
                {stat.n}
              </div>
              <div className="text-stone-400 mt-2 font-medium">{stat.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

type ActivityCardProps = {
  activity: Activity
  index: number
  isOpen: boolean
  onToggle: () => void
}


function ActivityCard({ activity, index, isOpen, onToggle }: ActivityCardProps) {
  const [liked, setLiked] = useState(false)

  const difficultyColor: Record<Difficulty, string> = {
   "Fácil": "bg-green-100 text-green-700 border-green-200",
    Moderado: "bg-amber-100 text-amber-700 border-amber-200",
    Avanzado: "bg-orange-100 text-orange-700 border-orange-200",
    Extremo: "bg-red-100 text-red-700 border-red-200",
  }


  const badgeConfig: Record<Badge, { label: string; color: string }> = {
    popular: { label: "🔥 Popular", color: "bg-gradient-to-r from-amber-500 to-stone-600" },
    nuevo: { label: "✨ Nuevo", color: "bg-gradient-to-r from-stone-500 to-stone-600" },
    oferta: { label: "💥 Oferta", color: "bg-gradient-to-r from-stone-600 to-stone-700" },
  }

  return (
    <div
      className="bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 border border-stone-200 group hover:-translate-y-2"
      style={{ animation: `fadeInUp 0.6s ease-out ${index * 0.05}s both` }}
    >
      <div className="relative h-72 overflow-hidden">
        <img
          src={activity.image}
          alt={activity.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-stone-900/30 to-transparent" />

        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {activity.badge && (
            <span
              className={`${badgeConfig[activity.badge].color} text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg backdrop-blur-md`}
            >
              {badgeConfig[activity.badge].label}
            </span>
          )}
          <span
            className={`${difficultyColor[activity.difficulty]} border px-3 py-1 rounded-full text-xs font-bold backdrop-blur-md`}
          >
            {activity.difficulty}
          </span>
        </div>

        <div className="absolute top-4 right-4 flex flex-col gap-2">
          <button
            onClick={() => setLiked(!liked)}
            className="w-10 h-10 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center hover:scale-110 transition shadow-lg"
          >
            <Heart
              size={18}
              className={liked ? "fill-red-500 text-red-500" : "text-stone-700"}
            />
          </button>
        </div>

        <div className="absolute bottom-4 left-4 right-4">
          <div className="flex items-center gap-2 text-white/90 text-sm mb-2">
            <MapPin size={14} />
            {activity.location}
          </div>
          <h3 className="font-serif text-3xl font-normal text-white drop-shadow-lg">
            {activity.title}
          </h3>
        </div>
      </div>

      <div className="p-6">
        <div className="flex flex-wrap items-center gap-4 text-sm text-stone-600 mb-4">
          <div className="flex items-center gap-1.5 bg-stone-50 px-3 py-1 rounded-full">
            <Clock3 size={14} className="text-amber-600" />
            <span className="font-medium">{activity.duration}</span>
          </div>
          <div className="flex items-center gap-1.5 bg-stone-50 px-3 py-1 rounded-full">
            <Star size={14} className="fill-amber-400 text-amber-400" />
            <span className="font-bold text-stone-900">{activity.rating}</span>
            <span className="text-stone-500">({activity.reviews})</span>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-green-50 border border-green-200 rounded-xl px-3 py-2 mb-4">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <span className="text-green-700 text-sm font-semibold">
            Disponible hoy
          </span>
        </div>

        <p className="text-stone-600 leading-relaxed text-sm">
          {activity.description}
        </p>

        <button
          onClick={onToggle}
          className="mt-6 w-full bg-gradient-to-r from-amber-500 to-stone-600 hover:shadow-xl hover:shadow-amber-500/30 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all hover:scale-[1.02]"
        >
          {isOpen ? (
            <>
              Ocultar Detalles
              <ChevronUp size={20} />
            </>
          ) : (
            <>
              Ver Todos los Detalles
              <ChevronDown size={20} />
            </>
          )}
        </button>

        <div
          className={`transition-all duration-500 overflow-hidden ${
            isOpen ? "max-h-[2000px] opacity-100 mt-6" : "max-h-0 opacity-0"
          }`}
        >
          <div className="space-y-6 pt-6 border-t border-stone-100">
            <div className="bg-gradient-to-br from-amber-50 to-stone-50 rounded-2xl p-5 border border-amber-100">
              <div className="flex items-center gap-2 mb-3">
                <Info className="text-amber-600" size={18} />
                <h4 className="font-bold text-stone-900">Sobre esta experiencia</h4>
              </div>
              <p className="text-stone-700 text-sm leading-relaxed">
                {activity.longDescription}
              </p>
            </div>

            <div>
              <h4 className="font-bold text-stone-900 mb-3 flex items-center gap-2">
                <CheckCircle className="text-amber-600" size={18} />
                Qué Incluye
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {activity.includes.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 bg-green-50 border border-green-100 rounded-xl px-3 py-2"
                  >
                    <CheckCircle size={14} className="text-green-600 flex-shrink-0" />
                    <span className="text-stone-700 text-xs font-medium">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-bold text-stone-900 mb-3 flex items-center gap-2">
                <AlertCircle className="text-amber-600" size={18} />
                Qué Traer
              </h4>
              <div className="flex flex-wrap gap-2">
                {activity.whatToBring.map((item, i) => (
                  <span
                    key={i}
                    className="bg-stone-100 border border-stone-200 text-stone-700 px-3 py-1.5 rounded-full text-xs font-medium"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-3 bg-stone-50 rounded-xl p-3">
                <MapPin className="text-amber-600 flex-shrink-0 mt-0.5" size={18} />
                <div>
                  <div className="text-xs text-stone-500">Punto de encuentro</div>
                  <div className="text-sm font-semibold text-stone-900">
                    {activity.meetingPoint}
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3 bg-stone-50 rounded-xl p-3">
                <Shield className="text-green-600 flex-shrink-0 mt-0.5" size={18} />
                <div>
                  <div className="text-xs text-stone-500">Política de cancelación</div>
                  <div className="text-sm font-semibold text-stone-900">
                    {activity.cancellation}
                  </div>
                </div>
              </div>
            </div>

            <Link
              href="/contacto"
              className="block w-full text-center bg-gradient-to-r from-stone-900 to-stone-800 hover:from-amber-600 hover:to-stone-700 text-white py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-2 hover:scale-[1.02]"
            >
              Reservar Ahora 
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

function ActivitiesSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const [category, setCategory] = useState("all")
  const [search, setSearch] = useState("")

  const filtered = ACTIVIDADES.filter((a) => {
    const matchCat = category === "all" || a.category === category
    const matchSearch =
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.location.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  return (
    <section id="actividades" className="py-24 bg-gradient-to-b from-stone-50 via-white to-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-700 px-5 py-2 rounded-full text-sm font-bold mb-6">
            <Sparkles size={16} />
            ACTIVIDADES PREMIUM
          </div>
          <h2 className="font-serif text-5xl md:text-7xl font-normal text-stone-900 leading-tight">
            Experiencias
            <br />
            <span className="italic text-amber-600">
              Inolvidables
            </span>
          </h2>
          <p className="text-stone-600 text-lg mt-6 max-w-2xl mx-auto">
            Descubre las mejores actividades y aventuras en Marruecos
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl border border-stone-200 p-4 md:p-6 mb-10 sticky top-20 z-30 backdrop-blur-xl bg-white/90">
          <div className="relative mb-4">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={20} />
            <input
              type="text"
              placeholder="Buscar actividad o destino..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-stone-50 border border-stone-200 rounded-2xl focus:outline-none focus:border-amber-600 transition"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon
              return (
                <button
                  key={cat.id}
                  onClick={() => setCategory(cat.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full font-semibold text-sm transition ${
                    category === cat.id
                      ? "bg-gradient-to-r from-amber-500 to-stone-600 text-white shadow-lg"
                      : "bg-stone-100 text-stone-700 hover:bg-stone-200"
                  }`}
                >
                  <Icon size={16} />
                  {cat.label}
                </button>
              )
            })}
          </div>
        </div>

        <div className="mb-6 text-stone-600 font-medium">
          {filtered.length} {filtered.length === 1 ? "experiencia" : "experiencias"} encontradas
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filtered.map((activity, index) => (
            <ActivityCard
              key={index}
              activity={activity}
              index={index}
              isOpen={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-stone-900">
              No encontramos actividades
            </h3>
            <p className="text-stone-600 mt-2">
              Prueba con otros filtros o términos de búsqueda
            </p>
          </div>
        )}
      </div>
    </section>
  )
}

function Testimonials() {
  return (
    <section className="py-24 bg-gradient-to-br from-stone-900 to-stone-950 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 text-amber-400 px-5 py-2 rounded-full text-sm font-bold mb-6">
            <Star size={16} className="fill-amber-400" />
            TESTIMONIOS REALES
          </div>
          <h2 className="font-serif text-5xl md:text-6xl font-normal text-white">
            Lo Que Dicen
            <br />
            <span className="italic text-amber-400">
              Nuestros Viajeros
            </span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIOS.map((t, i) => (
            <div
              key={i}
              className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 hover:border-amber-500/50 transition-all hover:-translate-y-2 duration-300"
              style={{ animation: `fadeInUp 0.6s ease-out ${i * 0.1}s both` }}
            >
              <Quote className="text-amber-500 mb-4" size={32} />
              <p className="text-white/90 leading-relaxed mb-6">{t.text}</p>
              <div className="flex items-center gap-1 mb-4">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-amber-400 text-amber-400" />
                ))}
              </div>
              <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <div className="text-white font-bold">{t.name}</div>
                  <div className="text-white/60 text-sm">
                    {t.country} • {t.activity}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function FAQ() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-700 px-5 py-2 rounded-full text-sm font-bold mb-6">
            <Info size={16} />
            PREGUNTAS FRECUENTES
          </div>
          <h2 className="font-serif text-5xl md:text-6xl font-normal text-stone-900">
            ¿Tienes Dudas?
          </h2>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, i) => (
            <div
              key={i}
              className="bg-stone-50 hover:bg-white border border-stone-200 rounded-2xl overflow-hidden transition"
              style={{ animation: `fadeInUp 0.6s ease-out ${i * 0.05}s both` }}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span className="font-bold text-stone-900 text-lg pr-4">
                  {faq.q}
                </span>
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${
                    open === i
                      ? "bg-amber-600 text-white rotate-180"
                      : "bg-white text-stone-700"
                  }`}
                >
                  <ChevronDown size={20} />
                </div>
              </button>
              <div
                className={`transition-all duration-500 overflow-hidden ${
                  open === i ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <div className="px-6 pb-6 text-stone-600 leading-relaxed">
                  {faq.a}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function CTA() {
  return (
    <section className="py-24 bg-gradient-to-br from-amber-500 via-stone-600 to-amber-600 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-stone-900/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="max-w-5xl mx-auto px-6 text-center relative">
        <Flame className="mx-auto text-white mb-6 animate-pulse" size={48} />
        <h2 className="font-serif text-5xl md:text-7xl font-normal text-white leading-tight">
          ¿Listo Para Tu
          <br />
          <span className="italic">Aventura?</span>
        </h2>
        <p className="text-white/90 text-lg md:text-xl mt-6 max-w-2xl mx-auto">
          Reserva ahora y vive experiencias únicas en Marruecos. Atención personalizada 24/7.
        </p>
        <div className="flex flex-wrap justify-center gap-4 mt-10">
          <Link
            href="/contacto"
            className="bg-white text-stone-900 hover:bg-stone-900 hover:text-white px-10 py-5 rounded-full font-bold text-lg transition-all flex items-center gap-3 hover:scale-105"
          >
            Reservar Ahora
            <ArrowRight size={20} />
          </Link>
          <a
            href="https://wa.me/212600000000"
            className="bg-green-500 hover:bg-green-600 text-white px-10 py-5 rounded-full font-bold text-lg transition-all flex items-center gap-3 hover:scale-105"
          >
            WhatsApp
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
          </a>
        </div>
      </div>
    </section>
  )
}

// ============ PÁGINA PRINCIPAL ============
export default function ActivitiesPage() {
  return (
    <main className="bg-white overflow-hidden">
      <Hero />
      <StatsSection />
      <ActivitiesSection />
      <Testimonials />
      <FAQ />
      <CTA />
    </main>
  )
}