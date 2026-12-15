import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { 
  ArrowRight, MapPin, Star, Compass, Sparkles,
  Clock, Users, Sun, Utensils,
  Lightbulb, CheckCircle2, HeartHandshake, ShieldCheck,
  Camera, Wine
} from "lucide-react"
import { tours } from "@/lib/tours-data"

export const metadata: Metadata = {
  title: "Destinos de Ensueño | RutaSin - Vive Marruecos",
  description: "Descubre los destinos más espectaculares de Marruecos. Desde el Sahara hasta el Atlántico, vive experiencias únicas.",
}

interface Destino {
  slug: string
  name: string
  category: "imperial" | "sahara" | "costa" | "montana"
  subtitle: string
  image: string
  description: string
  highlights: string[]
  experiences: string[]
  gastronomy: string[]
  travelTips: string
  bestTime: string
  duration: string
}

const destinosDetalles: Destino[] = [
  {
    slug: "marrakech",
    name: "Marrakech",
    category: "imperial",
    subtitle: "La Ciudad Roja Imperial",
    image: "/images/marrakech.webp",
    description: "Marrakech es una experiencia sensorial completa. Sus murallas color ocre, los zocos laberínticos llenos de especias aromáticas, las luces de Jemaa el-Fna y sus palacios majestuosos crean una atmósfera mágica e inolvidable.",
    highlights: [
      "Plaza Jemaa el-Fna: El corazón palpitante de la ciudad y Patrimonio Oral de la Humanidad",
      "Jardines Majorelle: Un oasis de tranquilidad rediseñado por Yves Saint Laurent",
      "Palacio de la Bahía: Obra maestra de la arquitectura e interiorismo marroquí",
      "Medina histórica: Zocos artesanales divididos por gremios y especias",
      "Mezquita Koutoubia: El icónico minarete del siglo XII que domina el paisaje"
    ],
    experiences: [
      "Visita privada guiada por la Medina medieval",
      "Cena tradicional en un Riad histórico",
      "Experiencia de bienestar en un Hammam tradicional",
      "Taller interactivo de cocina marroquí"
    ],
    gastronomy: ["Tangia Marrakchia", "Tajine de cordero con ciruelas", "Pastilla de pollo y almendras"],
    travelTips: "Contrata siempre guías oficiales para explorar la Medina y acuerda el precio de los taxis antes de iniciar el trayecto.",
    bestTime: "Marzo - Mayo & Septiembre - Noviembre",
    duration: "2 a 4 días"
  },
  {
    slug: "fez",
    name: "Fez",
    category: "imperial",
    subtitle: "La Capital Espiritual y Cultural",
    image: "/images/fes.jpeg",
    description: "Fez es la ciudad imperial más antigua de Marruecos y sede de la universidad en funcionamiento más antigua del mundo. Su medina medieval, Fes el-Bali, es un laberinto artesanal y peatonal protegido por la UNESCO.",
    highlights: [
      "Medina Fes el-Bali: Más de 9.000 callejones llenos de historia viva",
      "Curtidurías Chouara: Famosas tinas artesanales de tinte de cuero",
      "Madrasa Bou Inania: Ejemplar perfecto del arte meriní",
      "Universidad de Al Quaraouiyine: Fundada en el año 859 por Fatima al-Fihri",
      "Tumbas Merínidas: Punto panorámico ideal para contemplar el atardecer"
    ],
    experiences: [
      "Ruta técnica por las curtidurías tradicionales",
      "Taller interactivo de cerámica y mosaico Zellige",
      "Degustación de repostería en patios interiores"
    ],
    gastronomy: ["Pastilla tradicional de Fes", "Tajine de ternera con membrillo", "Sopa Harira ancestral"],
    travelTips: "Fes el-Bali es una zona totalmente peatonal. Utiliza calzado cómodo antideslizante para caminar sobre adoquines.",
    bestTime: "Primavera & Otoño",
    duration: "2 a 3 días"
  },
  {
    slug: "merzouga",
    name: "Merzouga",
    category: "sahara",
    subtitle: "Las Dunas Doradas del Sahara",
    image: "/images/merzouga.webp",
    description: "La puerta de entrada al desierto del Sahara y hogar de las impresionantes dunas de Erg Chebbi. Un entorno de paz absoluta donde los cielos nocturnos estrellados y la hospitalidad bereber crean recuerdos para toda la vida.",
    highlights: [
      "Dunas de Erg Chebbi: Formaciones de arena dorada que superan los 150m de altura",
      "Atardecer sobre las dunas: Travesía a lomo de camello o vehículo 4x4",
      "Campamentos de lujo: Alojamiento exclusivo con comodidades modernas bajo el cielo estrellado",
      "Música y folklore Gnawa: Presentaciones culturales en el pueblo de Khamlia",
      "Amanecer Saharaui: Espectáculo de luz sobre el mar de dunas"
    ],
    experiences: [
      "Pernoctación en campamento Berber de lujo",
      "Excursión en 4x4 por las rutas del antiguo Dakar",
      "Sandboarding en dunas de alta inclinación",
      "Observación astronómica guiada"
    ],
    gastronomy: ["Pizza Bereber (Rghaif relleno)", "Tajine cocinado a las brasas de leña", "Té de menta saharaui"],
    travelTips: "Las temperaturas bajan considerablemente durante la noche en el desierto; empaca ropa de abrigo incluso en meses cálidos.",
    bestTime: "Octubre - Abril",
    duration: "2 a 3 días"
  },
  {
    slug: "chefchaouen",
    name: "Chefchaouen",
    category: "montana",
    subtitle: "La Perla Azul del Rif",
    image: "/excursion/chefchaouen/chefchaouen99.webp",
    description: "Enclavada en la cordillera del Rif, Chefchaouen destaca por sus fachadas pintadas en vivos tonos de azul. Combina un ambiente sereno de montaña con artesanías exclusivas y paisajes naturales circundantes.",
    highlights: [
      "Medina Azul: Rincones fotogénicos y arquitectura hispano-morisca",
      "Plaza Uta el-Hammam: Centro neurálgico repleto de cafeterías y vida social",
      "Cascadas de Akchour: Senderismo entre pozas cristalinas y puentes naturales",
      "Kasbah e Histórico Museo: Fortaleza restaurada con jardines andaluces",
      "Ras el-Maa: Manantial natural donde convergen la tradición local y el agua fresca"
    ],
    experiences: [
      "Ruta fotográfica por los puntos más emblemáticos",
      "Senderismo guiado hacia el Puente de Dios en Akchour",
      "Compra directa de textiles de lana hechos a mano"
    ],
    gastronomy: ["Queso fresco de cabra del Rif", "Tajine de pescado del norte", "Aceite de oliva artesanal"],
    travelTips: "Las calles cuentan con múltiples cuestas y escalones de piedra; se recomienda equipaje ligero y calzado con buen agarre.",
    bestTime: "Marzo - Junio & Septiembre - Noviembre",
    duration: "1 a 2 días"
  },
  {
    slug: "essaouira",
    name: "Essaouira",
    category: "costa",
    subtitle: "La Novia del Atlántico",
    image: "/excursion/essaouira/essaouira3.webp",
    description: "Ciudad portuaria fortificada que combina raíces históricas, galerías de arte bohemias y una brisa marina constante. Un destino predilecto para amantes del mariscos frescos, el arte y los deportes acuáticos.",
    highlights: [
      "Medina de Essaouira: Trazado urbano del siglo XVIII protegido por la UNESCO",
      "Skala de la Kasbah: Imponentes murallas defensivas con cañones históricos",
      "Puerto Pesquero: Intensa actividad de barcos tradicionales de madera",
      "Playa Extensa: Escenario ideal para paseos, kitesurf y windsurf",
      "Artesanía en Madera de Thuya: Talleres locales con incrustaciones únicas"
    ],
    experiences: [
      "Sesiones de Kitesurf y Surf con instructores certificados",
      "Selección y degustación de marisco fresco directamente en el puerto",
      "Recorrido por galerías de arte contemporáneo"
    ],
    gastronomy: ["Pescado a la parrilla del día", "Tajine de mariscos", "Sardinas asadas al estilo costero"],
    travelTips: "El viento (los vientos Alisios) es frecuente durante todo el año; lleva siempre una chaqueta corta vientos ligera.",
    bestTime: "Todo el año",
    duration: "2 a 3 días"
  },
  {
    slug: "ouarzazate",
    name: "Ouarzazate",
    category: "sahara",
    subtitle: "La Puerta del Desierto y el Cine",
    image: "/excursion/Ouarzazate/ouarzazate6.png",
    description: "Conocida como el Hollywood de África, esta región conecta los valles fértiles con el desierto. Sus espectaculares Kasbahs de barro han servido como plató para grandes producciones cinematográficas internacionales.",
    highlights: [
      "Ksar de Ait Ben Haddou: Alcazaba fortificada de arcilla, Patrimonio de la Humanidad",
      "Estudios de Cine Atlas: Uno de los platós cinematográficos más grandes del mundo",
      "Kasbah Taourirt: Residencia histórica del antiguo pasha de Marrakech",
      "Oasis de Fint: Valle verde oculto entre formaciones rocosas de piedra volcánica",
      "Valle del Draa: Extenso palmeral salpicado de aldeas tradicionales"
    ],
    experiences: [
      "Visita guiada por los escenarios de rodaje de Gladiator y Game of Thrones",
      "Paseo por el oasis tradicional de Fint con té local",
      "Ruta fotográfica por las antiguas Kasbahs de barro"
    ],
    gastronomy: ["Cuscús de verduras del oasis", "Tajine de cordero con almendras", "Dátiles frescos del Draa"],
    travelTips: "Combina esta visita con el trayecto desde Marrakech hacia el desierto de Merzouga para optimizar los tiempos de ruta.",
    bestTime: "Octubre - Mayo",
    duration: "1 a 2 días"
  },
  {
    slug: "rabat",
    name: "Rabat",
    category: "imperial",
    subtitle: "La Capital Elegante y Costera",
    image: "/images/marrakech.webp",
    description: "Capital política de Marruecos que combina avenidas arboladas modernas con una rica herencia histórica a orillas del Atlántico y del río Bou Regreg.",
    highlights: [
      "Torre Hassan y Mausoleo de Mohamed V: Monumentos arquitectónicos emblemáticos",
      "Kasbah de los Udayas: Barrio fortificado con murallas medievales y casas blancas y azules",
      "Chellah: Necrópolis meriní y ruinas romanas rodeadas de jardines",
      "Museo Mohamed VI de Arte Moderno: Referente cultural contemporáneo en África"
    ],
    experiences: [
      "Paseo relajante por el Jardín Andaluz de los Udayas",
      "Recorrido por la Medina limpia y organizada",
      "Paseo en barco tradicional por el río Bou Regreg"
    ],
    gastronomy: ["Pescado a la sal", "Tajine de dulce y salado", "Te de menta con vista al mar"],
    travelTips: "Es una de las ciudades más tranquilas y ordenadas del país, ideal para recorrerla caminando a paso firme.",
    bestTime: "Todo el año",
    duration: "1 a 2 días"
  },
  {
    slug: "dades",
    name: "Gargantas del Dades",
    category: "montana",
    subtitle: "El Valle de los Mil Rincones",
    image: "/excursion/Ouarzazate/ouarzazate6.png",
    description: "Un impresionante cañón rocoso moldeado por el río Dades. Sus formaciones geológicas y las serpenteantes carreteras ofrecen vistas espectaculares del Atlas.",
    highlights: [
      "Carretera de curvas de Tissdrine: Una de las rutas más fotografiadas del mundo",
      "Formación rocosa 'Los Dedos de Mono': Paisaje geológico único",
      "Valle de las Rosas (Kelaat M'Gouna): Famoso por sus cultivos y destilerías de agua de rosa",
      "Kasbahs de tierra a lo largo del cauce del río"
    ],
    experiences: [
      "Trekking por el cañón y senderos rurales",
      "Visita a cooperativas locales de destilación de rosas",
      "Fotografía de paisajes al atardecer"
    ],
    gastronomy: ["Tajine de verduras de montaña", "Pan artesanal horneado en barro", "Miel de tomillo silvestre"],
    travelTips: "La carretera de montaña tiene curvas pronunciadas; se sugiere conducir con precaución o contratar transporte privado con chófer experto.",
    bestTime: "Primavera & Otoño",
    duration: "1 a 2 días"
  }
]

export default function DestinosPage() {
  return (
    <div className="bg-stone-50 text-stone-900 antialiased selection:bg-stone-900 selection:text-white">
      
   {/* ============ HERO SECTION ============ */}
<section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-32 pb-20">
  <div className="absolute inset-0 z-0">
    <Image
      src="/images/yo.webp"
      alt="Marruecos Hero"
      fill
      className="object-cover animate-slow-zoom"
      priority
    />
    <div className="absolute inset-0 bg-gradient-to-b from-stone-900/70 via-stone-900/50 to-stone-900/90" />
  </div>

  {/* Animated background blurs */}
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl animate-pulse-soft" />
    <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-stone-500/10 rounded-full blur-3xl animate-pulse-soft" style={{ animationDelay: "2s" }} />
  </div>

  <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
    
    {/* Badge */}
    <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-xl border border-white/20 px-6 py-2.5 rounded-full mb-10 shadow-2xl animate-fade-in-down">
      <Sparkles className="text-amber-300" size={18} />
      <span className="text-white text-xs font-bold tracking-[0.25em] uppercase">
        Guía Completa de Destinos • Edición 2026
      </span>
    </div>

    {/* Title - "Destinos que" f l'fo9, "Inspiran Leyendas" f l'ta7t b italic */}
    <h1 className="max-w-5xl mx-auto mb-8 animate-fade-in-up">
      <div className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light text-white tracking-tight leading-[1.05]">
        Destinos que
      </div>
      <div className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light italic text-amber-100 tracking-tight leading-[1.05] mt-2 animate-gradient bg-gradient-to-r from-amber-100 via-amber-200 to-amber-100 bg-clip-text bg-[length:200%_auto]">
        Inspiran Leyendas
      </div>
    </h1>

    {/* Description */}
    <p className="max-w-3xl mx-auto text-base sm:text-lg md:text-xl text-white/80 font-light leading-relaxed mb-12 animate-fade-in-up-delay">
      Explora las ciudades imperiales, el silencio del desierto, los pueblos del Atlas y 
      la costa atlántica. Diseñamos itinerarios privados a medida adaptados a tu 
      ritmo y estilo de viaje.
    </p>

    {/* Buttons */}
    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto animate-fade-in-up-delay-2">
      <Link
        href="#explorar"
        className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-white text-stone-900 px-10 py-5 rounded-full font-semibold shadow-2xl hover:shadow-amber-500/30 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
      >
        Explorar Destinos
        <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
      </Link>
      
      <Link
        href="/tours"
        className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-md border border-white/30 text-white px-10 py-5 rounded-full font-semibold hover:bg-white/20 hover:border-white/50 transition-all duration-300"
      >
        Ver Tours Disponibles
      </Link>
    </div>

    {/* Metric Badges */}
    <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-4xl mx-auto animate-fade-in">
      {[
        { icon: MapPin, val: "12+", label: "Destinos Principales" },
        { icon: Compass, val: "50+", label: "Rutas Personalizadas" },
        { icon: Users, val: "10K+", label: "Viajeros Atendidos" },
        { icon: Star, val: "4.9/5", label: "Puntuación Promedio" },
      ].map((stat, i) => (
        <div 
          key={i} 
          className="flex items-center gap-4 bg-white/5 backdrop-blur-xl border border-white/10 p-4 rounded-2xl text-left hover:bg-white/10 hover:border-amber-500/30 transition-all duration-300 group"
          style={{ animation: `fadeInUp 0.6s ease-out ${0.6 + i * 0.1}s both` }}
        >
          <div className="p-3 bg-white/10 rounded-xl text-amber-300 group-hover:scale-110 group-hover:bg-amber-500/20 transition-all duration-300">
            <stat.icon size={20} />
          </div>
          <div>
            <div className="text-xl font-bold text-white">{stat.val}</div>
            <div className="text-xs text-white/60 font-medium">{stat.label}</div>
          </div>
        </div>
      ))}
    </div>
  </div>

  {/* Scroll Indicator */}
  <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50 animate-bounce">
    <span className="text-[10px] uppercase tracking-widest">Scroll</span>
    <div className="h-12 w-px bg-white/30" />
  </div>
</section>
      {/* ============ DETAILED DESTINATIONS SECTION ============ */}
      <section id="explorar" className="py-24 md:py-32 px-6 max-w-7xl mx-auto space-y-24">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 text-amber-600 text-xs font-bold tracking-wider uppercase mb-3 animate-fade-in-up">
            <Compass size={16} />
            Catálogo Detallado
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-stone-900 mb-4 animate-fade-in-up-delay">
            Ciudades & Entornos <span className="italic font-light">Exclusivos</span>
          </h2>
          <p className="text-stone-600 text-base font-light animate-fade-in-up-delay-2">
            Información práctica, experiencias recomendadas y gastronomía local para planificar tu viaje ideal por Marruecos.
          </p>
        </div>

        {destinosDetalles.map((destino, idx) => {
          const isEven = idx % 2 === 0;

          return (
            <div 
              key={destino.slug}
              className={`flex flex-col lg:flex-row gap-12 items-center bg-white border border-stone-200 rounded-3xl p-6 md:p-10 shadow-sm hover:shadow-xl transition-all duration-500 ${
                isEven ? "lg:flex-row" : "lg:flex-row-reverse"
              }`}
              style={{ animation: `fadeInUp 0.6s ease-out ${idx * 0.1}s both` }}
            >
              {/* Image Side */}
              <div className="w-full lg:w-1/2 relative h-[380px] sm:h-[480px] rounded-2xl overflow-hidden group">
                <Image
                  src={destino.image}
                  alt={destino.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                
                <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-md border border-white/10 text-white text-xs font-bold px-4 py-2 rounded-full uppercase tracking-wider">
                  {destino.category}
                </div>

                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <span className="text-amber-300 text-xs font-semibold uppercase tracking-widest block mb-1">
                    {destino.subtitle}
                  </span>
                  <h3 className="text-3xl sm:text-4xl font-bold tracking-tight">{destino.name}</h3>
                </div>
              </div>

              {/* Content Side */}
              <div className="w-full lg:w-1/2 space-y-6">
                <p className="text-stone-700 text-sm sm:text-base leading-relaxed font-light">
                  {destino.description}
                </p>

                {/* Practical Details Pills */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="flex items-center gap-2 bg-stone-50 p-3 rounded-xl text-xs font-medium border border-stone-200 hover:border-amber-600/40 transition-colors">
                    <Clock size={16} className="text-amber-600 shrink-0" />
                    <span><strong>Duración:</strong> {destino.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 bg-stone-50 p-3 rounded-xl text-xs font-medium border border-stone-200 hover:border-amber-600/40 transition-colors">
                    <Sun size={16} className="text-amber-600 shrink-0" />
                    <span><strong>Mejor Época:</strong> {destino.bestTime}</span>
                  </div>
                </div>

                {/* Highlights List */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-amber-600 mb-3 flex items-center gap-2">
                    <CheckCircle2 size={16} /> Lugares Imperdibles
                  </h4>
                  <ul className="space-y-2">
                    {destino.highlights.map((item, i) => (
                      <li key={i} className="text-xs sm:text-sm text-stone-600 flex items-start gap-2">
                        <span className="text-amber-500 font-bold">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Experiences */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-amber-600 mb-3 flex items-center gap-2">
                    <Camera size={16} /> Experiencias Recomendadas
                  </h4>
                  <ul className="space-y-2">
                    {destino.experiences.map((item, i) => (
                      <li key={i} className="text-xs sm:text-sm text-stone-600 flex items-start gap-2">
                        <span className="text-amber-500 font-bold">✦</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Gastronomy & Tips Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 hover:border-amber-600/40 transition-colors">
                    <h5 className="text-xs font-bold uppercase text-stone-900 mb-2 flex items-center gap-2">
                      <Wine size={14} className="text-amber-600" /> Gastronomía Típica
                    </h5>
                    <p className="text-xs text-stone-600">
                      {destino.gastronomy.join(", ")}
                    </p>
                  </div>

                  <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 hover:border-amber-600/40 transition-colors">
                    <h5 className="text-xs font-bold uppercase text-stone-900 mb-2 flex items-center gap-2">
                      <Lightbulb size={14} className="text-amber-600" /> Consejos Útiles
                    </h5>
                    <p className="text-xs text-stone-600 leading-relaxed">
                      {destino.travelTips}
                    </p>
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-between border-t border-stone-200">
                  <span className="text-xs text-stone-500 font-medium">
                    ¿Te gustaría incluir {destino.name} en tu ruta?
                  </span>
                  <Link
                    href="/contacto"
                    className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold px-5 py-3 rounded-xl transition-all hover:scale-105"
                  >
                    Personalizar Ruta
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          )
        })}
      </section>

      {/* ============ BEST TIME TO VISIT ============ */}
      <section className="py-24 bg-stone-100 border-y border-stone-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-amber-600 text-xs font-bold uppercase tracking-widest block mb-2">
              Planificación Inteligente
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold text-stone-900 tracking-tight">
              ¿Cuándo viajar a Marruecos?
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                season: "Primavera",
                months: "Marzo - Mayo",
                temp: "18°C - 25°C",
                status: "Temporada Alta",
                desc: "Clima perfecto en valles y ciudades imperiales. Es la mejor época para apreciar la naturaleza en floración.",
                color: "border-pink-500/20 bg-pink-500/5 text-pink-600"
              },
              {
                season: "Verano",
                months: "Junio - Agosto",
                temp: "25°C - 38°C",
                status: "Costa & Atlas",
                desc: "Ideal para recorrer ciudades costeras como Essaouira o realizar excursiones de alta montaña en el Atlas.",
                color: "border-amber-500/20 bg-amber-500/5 text-amber-600"
              },
              {
                season: "Otoño",
                months: "Septiembre - Noviembre",
                temp: "20°C - 28°C",
                status: "Recomendado",
                desc: "Temperaturas moderadas en todo el país. Época ideal para travesías por el desierto del Sahara.",
                color: "border-emerald-500/20 bg-emerald-500/5 text-emerald-600"
              },
              {
                season: "Invierno",
                months: "Diciembre - Febrero",
                temp: "10°C - 18°C",
                status: "Desierto Ideal",
                desc: "Días soleados en el desierto con noches frías. Excelente temporada para turismo cultural sin aglomeraciones.",
                color: "border-blue-500/20 bg-blue-500/5 text-blue-600"
              }
            ].map((s, idx) => (
              <div 
                key={idx}
                className="p-6 rounded-3xl bg-white border border-stone-200 flex flex-col justify-between hover:border-amber-600/40 hover:shadow-lg transition-all duration-300 group hover:-translate-y-1"
                style={{ animation: `fadeInUp 0.6s ease-out ${idx * 0.1}s both` }}
              >
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-lg font-bold text-stone-900">{s.season}</span>
                    <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${s.color}`}>
                      {s.status}
                    </span>
                  </div>
                  <div className="text-2xl font-bold text-amber-600 mb-1">{s.months}</div>
                  <div className="text-xs text-stone-500 font-medium mb-4">{s.temp}</div>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ WHY TRAVEL WITH US ============ */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-amber-600 text-xs font-bold uppercase tracking-widest block mb-2">
            Garantía RutaSin
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold text-stone-900 tracking-tight">
            ¿Por qué explorar con nosotros?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: ShieldCheck,
              title: "Vehículos Privados y Chóferes Locales",
              desc: "Transporte moderno con aire acondicionado y conductores locales experimentados hispanohablantes."
            },
            {
              icon: HeartHandshake,
              title: "Itinerarios 100% Personalizados",
              desc: "Adaptamos la ruta, la categoría de alojamiento y el ritmo de viaje a tus preferencias exactas."
            },
            {
              icon: Sparkles,
              title: "Experiencias Auténticas",
              desc: "Acceso a guías locales oficiales, cenas en riads tradicionales y campamentos exclusivos en el Sahara."
            }
          ].map((item, index) => (
            <div 
              key={index} 
              className="bg-white border border-stone-200 p-8 rounded-3xl flex flex-col items-center text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
              style={{ animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both` }}
            >
              <div className="p-4 bg-amber-50 text-amber-600 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                <item.icon size={28} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-stone-900">{item.title}</h3>
              <p className="text-sm text-stone-600 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ============ POPULAR TOURS ============ */}
      <section className="py-20 max-w-7xl mx-auto px-6 border-t border-stone-200">
        <div className="flex justify-between items-end mb-12">
          <div>
            <span className="text-xs font-bold text-amber-600 tracking-widest uppercase">
              Rutas Destacadas
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-stone-900 tracking-tight mt-2">
              Tours Disponibles
            </h2>
          </div>
          
          <Link 
            href="/tours" 
            className="hidden sm:inline-flex items-center gap-2 text-sm font-bold text-amber-600 hover:underline"
          >
            Ver todos ({tours.length})
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tours.slice(0, 3).map((tour, idx) => (
            <Link
              key={tour.slug}
              href={`/tours/${tour.slug}`}
              className="group rounded-3xl overflow-hidden border border-stone-200 bg-white flex flex-col hover:border-amber-600/40 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              style={{ animation: `fadeInUp 0.6s ease-out ${idx * 0.1}s both` }}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={tour.image}
                  alt={tour.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-stone-900">
                  {tour.type}
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-stone-500 mb-2">
                    <Clock size={14} className="text-amber-600" />
                    <span>{tour.duration}</span>
                    <span>•</span>
                    <MapPin size={14} className="text-amber-600" />
                    <span>{tour.departure}</span>
                  </div>
                  <h3 className="text-xl font-bold text-stone-900 group-hover:text-amber-600 transition-colors mb-2">
                    {tour.title}
                  </h3>
                  <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed">
                    {tour.shortDescription}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-stone-200 flex items-center justify-between">
                  <span className="text-xs font-bold text-stone-900">
                    Detalles del Tour
                  </span>
                  <div className="p-2 bg-stone-100 rounded-xl group-hover:bg-amber-600 group-hover:text-white transition-colors">
                    <ArrowRight size={16} />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ============ CTA SECTION ============ */}
      <section className="p-6 max-w-7xl mx-auto mb-20">
        <div className="relative rounded-[2.5rem] bg-stone-900 text-white overflow-hidden p-10 md:p-20 text-center flex flex-col items-center">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-600/30 via-transparent to-transparent opacity-50 pointer-events-none" />
          <div className="absolute top-0 left-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl animate-pulse-soft" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-stone-500/10 rounded-full blur-3xl animate-pulse-soft" style={{ animationDelay: "2s" }} />

          <span className="text-amber-300 text-xs font-bold tracking-widest uppercase mb-4">
            Atención Personalizada
          </span>

          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white max-w-3xl mb-6">
            ¿Quieres un itinerario a tu medida?
          </h2>

          <p className="text-white/70 text-base md:text-lg max-w-xl mb-10">
            Diseñamos experiencias únicas para parejas, familias y grupos. Cuéntanos tu idea y nos encargamos del resto.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Link
              href="/contacto"
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-amber-500 hover:bg-amber-600 text-white font-bold px-8 py-4 rounded-full transition-all hover:scale-105"
            >
              Contactar un Asesor
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  )
}