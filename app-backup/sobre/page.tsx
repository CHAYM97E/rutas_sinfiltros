"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight, ShieldCheck, Globe2, Sparkles, Mountain, CheckCircle2,
  Phone, Star, Quote, Users, Heart, ChevronDown, Award, MapPin,
  Compass, ArrowUpRight
} from "lucide-react"

// --- DATA ---
const values = [
  { icon: ShieldCheck, title: "Seguridad y Discreción", text: "Atención impecable y viajes seguros desde el primer contacto, con asistencia privada 24/7." },
  { icon: Globe2, title: "Marruecos Auténtico", text: "Acceso a la cultura marroquí genuina, lejos de las rutas turísticas convencionales." },
  { icon: Sparkles, title: "Experiencias Curadas", text: "Campamentos de lujo, riads históricos y gastronomía seleccionada personalmente." },
  { icon: Mountain, title: "Herencia Amazigh", text: "Guías nativos apasionados que comparten la historia y los secretos del Sahara." },
]

const services = [
  { title: "Expediciones al Sahara", desc: "Travesías privadas en 4x4 o camello hacia las dunas de Merzouga.", icon: Mountain },
  { title: "Riads & Kasbahs", desc: "Alojamiento en palacios históricos y casas de huéspedes exclusivas.", icon: Sparkles },
  { title: "Ciudades Imperiales", desc: "Fes, Marrakech, Meknes y Rabat desveladas por expertos locales.", icon: Globe2 },
  { title: "Gastronomía Sensorial", desc: "Cenas privadas, clases de cocina y rutas de especias.", icon: Users },
  { title: "Trekking en el Atlas", desc: "Rutas a medida por el Alto Atlas y pueblos bereberes.", icon: MapPin },
  { title: "Traslados VIP", desc: "Flota moderna, confort absoluto y conductores de máxima confianza.", icon: ShieldCheck },
]

const timeline = [
  { year: "2014", title: "Raíces en Merzouga", desc: "Crecimos entre las dunas doradas, absorbiendo la cultura y hospitalidad amazigh.", icon: Mountain },
  { year: "2018", title: "Primeros Viajeros", desc: "Comenzamos a compartir nuestra tierra con exploradores, creando vínculos reales.", icon: Users },
  { year: "2020", title: "Ruta Sin Filtros", desc: "Fundamos la empresa con la visión de mostrar el Marruecos auténtico, sin artificios.", icon: Globe2 },
  { year: "2024", title: "Comunidad Global", desc: "Más de 500 viajeros felices han confiado en nosotros para crear sus recuerdos.", icon: Heart },
]

const testimonials = [
  { name: "Sophie & Marc", country: "Francia", text: "Una experiencia absolutamente mágica. Ibrahim nos llevó a lugares que nunca hubiéramos descubierto por nuestra cuenta. El campamento superó cualquier expectativa.", rating: 5, avatar: "SM", tour: "Gran Tour 7 días" },
  { name: "John & Sarah", country: "Estados Unidos", text: "El mejor viaje de nuestras vidas. La atención al detalle fue impecable y nuestros guías unos verdaderos profesionales.", rating: 5, avatar: "JS", tour: "Ciudades Imperiales" },
  { name: "Emma & David", country: "Reino Unido", text: "Increíble experiencia en el desierto. La organización fue perfecta, nos sentimos cuidados en todo momento.", rating: 5, avatar: "ED", tour: "Escapada Romántica" },
]

const faqs = [
  { q: "¿Cuánto tiempo dura un tour típico?", a: "Ofrecemos experiencias desde 1 día hasta 15 días. El más popular es el de 7-8 días, que permite visitar Marrakech, el desierto y las ciudades imperiales con un ritmo cómodo." },
  { q: "¿Los tours son privados o en grupo?", a: "100% privados. Diseñamos cada viaje exclusivamente para ti, sin compartir vehículo ni guía con otros viajeros." },
  { q: "¿Qué incluyen los tours?", a: "Transporte privado con A/C, guía local experto, alojamiento seleccionado, desayunos y comidas según el itinerario. Todo personalizado." },
  { q: "¿Es seguro viajar por Marruecos?", a: "Marruecos es uno de los países más seguros de África. Nuestro equipo local conoce cada ruta y garantiza tu tranquilidad absoluta." },
  { q: "¿Cuál es la mejor época para visitar?", a: "Se puede visitar todo el año. Primavera (marzo-mayo) y otoño (septiembre-noviembre) son ideales por sus temperaturas agradables." },
]

const gallery = [
  { src: "/excursion/agafay/agafay3.webp", alt: "Desierto de Agafay", span: "md:col-span-2 md:row-span-2" },
  { src: "/excursion/ouzoud/ouzoud5.webp", alt: "Cascadas de Ouzoud", span: "" },
  { src: "/excursion/chefchaouen/chefchaouen3.webp", alt: "Chefchaouen", span: "" },
  { src: "/excursion/merzouga/merzouga3.webp", alt: "Dunas de Merzouga", span: "md:col-span-2" },
  { src: "/excursion/meknes/meknes2.webp", alt: "Meknes Imperial", span: "" },
  { src: "/excursion/azrou/azrou1.webp", alt: "Bosque de Azrou", span: "" },
]

const team = [
  { name: "Ibrahim", role: "Fundador & Guía Principal", bio: "Nacido en Merzouga, apasionado por compartir la herencia y hospitalidad amazigh.", avatar: "IB" },
  { name: "Youssef", role: "Guía del Sahara", bio: "Experto en el desierto, conoce cada duna, estrella y ruta secreta.", avatar: "YO" },
  { name: "Mohamed", role: "Coordinador de Viajes", bio: "El arquitecto detrás de cada itinerario, diseñando experiencias fluidas.", avatar: "MO" },
]

// --- COMPONENTES ---
function AccordionItem({ question, answer, isOpen, onClick, index }: { question: string, answer: string, isOpen: boolean, onClick: () => void, index: number }) {
  return (
    <div className="group border-b border-stone-200 py-6 transition-colors duration-500 hover:border-stone-400">
      <button
        onClick={onClick}
        className="w-full flex justify-between items-center text-left focus:outline-none"
        aria-expanded={isOpen}
      >
        <span className="font-serif text-xl md:text-2xl text-stone-900 group-hover:text-stone-600 transition-colors duration-500">
          {question}
        </span>
        <ChevronDown 
          className={`h-5 w-5 text-stone-400 flex-shrink-0 transition-transform duration-700 ease-out ${isOpen ? 'rotate-180' : ''}`} 
        />
      </button>
      <div 
        className={`overflow-hidden transition-all duration-700 ease-out ${isOpen ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0'}`}
      >
        <p className="text-stone-600 leading-relaxed text-lg font-light max-w-4xl">
          {answer}
        </p>
      </div>
    </div>
  )
}

function FadeIn({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string }) {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay)
          observer.disconnect()
        }
      },
      { threshold: 0.1, rootMargin: "-50px" }
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [delay])

  return (
    <div 
      ref={ref}
      className={`transition-all duration-[1200ms] ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} ${className}`}
    >
      {children}
    </div>
  )
}

// --- PÁGINA PRINCIPAL ---
export default function AboutPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400&family=Inter:wght@300;400;500;600&display=swap');
        
        .font-serif { font-family: 'Playfair Display', serif; }
        .font-sans { font-family: 'Inter', sans-serif; }
        
        .text-balance { text-wrap: balance; }
        
        /* Scrollbar elegante */
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-track { background: #fafaf9; }
        ::-webkit-scrollbar-thumb { background: #d6d3d1; border-radius: 4px; }
        ::-webkit-scrollbar-thumb:hover { background: #a8a29e; }
      `}</style>

      <main className="bg-stone-50 text-stone-900 antialiased font-sans selection:bg-stone-900 selection:text-white">
        
        {/* HERO SECTION - Estilo Cinematográfico */}
        <section className="relative h-screen overflow-hidden bg-stone-900 flex items-center justify-center">
          <div 
            className="absolute inset-0 transition-transform duration-[2000ms] ease-out"
            style={{ transform: `translateY(${scrollY * 0.3}px) scale(1.15)` }}
          >
            <Image
              src="/images/atlas-mountains.webp"
              alt="Montañas del Atlas, Marruecos"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
              quality={100}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-stone-900/40 via-stone-900/20 to-stone-900/80" />
          </div>
          
          <div className="relative z-10 mx-auto max-w-6xl px-6 text-center">
            <FadeIn delay={200}>
              <p className="text-xs md:text-sm font-medium uppercase tracking-[0.4em] text-white/70 mb-8">
                Sobre Nosotros
              </p>
            </FadeIn>

            <FadeIn delay={400}>
              <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-normal leading-[1.1] text-white mb-8 text-balance">
                Marruecos <br />
                <span className="italic font-light text-stone-200">Sin Filtros</span>
              </h1>
            </FadeIn>

            <FadeIn delay={600}>
              <p className="mt-8 max-w-2xl mx-auto text-lg md:text-xl leading-relaxed text-stone-300 font-light">
                Somos un equipo local amazigh nacido en Merzouga. Creamos experiencias auténticas, privadas y memorables para viajeros que buscan la esencia real de Marruecos.
              </p>
            </FadeIn>

            <FadeIn delay={800}>
              <div className="mt-12 flex flex-col gap-4 sm:flex-row justify-center">
                <Link
                  href="/contacto"
                  className="group inline-flex items-center justify-center gap-3 bg-white text-stone-900 px-10 py-4 text-sm font-medium tracking-wide transition-all duration-500 hover:bg-stone-200"
                >
                  Planifica tu viaje
                  <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
                </Link>
                <a
                  href="https://wa.me/212682986510"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-3 border border-white/30 bg-white/5 backdrop-blur-sm text-white px-10 py-4 text-sm font-medium tracking-wide transition-all duration-500 hover:bg-white/10"
                >
                  <Phone className="h-4 w-4" />
                  WhatsApp
                </a>
              </div>
            </FadeIn>
          </div>

          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50">
            <span className="text-[10px] uppercase tracking-widest">Scroll</span>
            <div className="h-12 w-px bg-white/30" />
          </div>
        </section>

        {/* INTRO / STORY - Estilo Editorial */}
        <section className="py-32 md:py-48 bg-stone-50">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid lg:grid-cols-12 gap-16 items-center">
              <FadeIn className="lg:col-span-5 relative">
                <div className="relative aspect-[3/4] overflow-hidden bg-stone-200">
                  <Image
                    src="/images/ibra.webp"
                    alt="Ibrahim, fundador"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                    priority
                    quality={100}
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 bg-stone-900 text-white p-8 max-w-[250px]">
                <p className="font-serif text-2xl italic mb-2">&quot;No vendemos viajes, tejemos recuerdos.&quot;</p>                  <p className="text-xs uppercase tracking-widest text-stone-400">— Ibrahim, Fundador</p>
                </div>
              </FadeIn>

              <FadeIn delay={200} className="lg:col-span-7 lg:pl-12">
                <p className="text-xs font-medium uppercase tracking-[0.3em] text-stone-500 mb-8">
                  Nuestra Historia
                </p>
                <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-normal leading-tight text-stone-900 mb-10 text-balance">
                  Nacidos en el corazón del <span className="italic">Sahara</span>
                </h2>
                <div className="space-y-8 text-lg leading-relaxed text-stone-600 font-light">
                  <p>
                    Ruta Sin Filtros nació entre las dunas doradas de Merzouga, donde crecimos viviendo la auténtica cultura amazigh, lejos de las rutas turísticas convencionales.
                  </p>
                  <p>
                    Nuestro objetivo es mostrar Marruecos desde una perspectiva local, auténtica y completamente diferente. Creemos en el viaje lento, en las conexiones humanas y en los detalles que transforman un simple recorrido en una experiencia inolvidable.
                  </p>
                </div>

                <div className="mt-16 grid grid-cols-2 gap-8 border-t border-stone-200 pt-12">
                  {[
                    { title: "Atención personalizada", desc: "Viajes únicos adaptados a tu ritmo.", icon: Heart },
                    { title: "Experiencias reales", desc: "Conexión genuina con las comunidades.", icon: Users }
                  ].map((item, i) => (
                    <div key={i}>
                      <item.icon className="mb-4 h-8 w-8 text-stone-400" />
                      <h3 className="mb-2 font-serif text-xl text-stone-900">{item.title}</h3>
                      <p className="text-sm text-stone-500 font-light">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* TIMELINE - Minimalista */}
        <section className="py-32 md:py-48 bg-white">
          <div className="mx-auto max-w-5xl px-6">
            <FadeIn className="text-center mb-24">
              <p className="text-xs font-medium uppercase tracking-[0.3em] text-stone-500 mb-6">
                Nuestro Viaje
              </p>
              <h2 className="font-serif text-4xl md:text-5xl font-normal text-stone-900">
                Una historia de <span className="italic">pasión</span>
              </h2>
            </FadeIn>

            <div className="relative">
              <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-stone-200 md:-translate-x-1/2" />

              <div className="space-y-20">
                {timeline.map((item, index) => (
                  <FadeIn key={item.year} delay={index * 100}>
                    <div className={`relative flex items-center ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                      <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${index % 2 === 0 ? "md:pr-20 md:text-right" : "md:pl-20 md:text-left"}`}>
                        <span className="font-serif text-5xl text-stone-200 block mb-2">{item.year}</span>
                        <h3 className="font-serif text-2xl text-stone-900 mb-3">{item.title}</h3>
                        <p className="text-stone-600 font-light leading-relaxed">{item.desc}</p>
                      </div>

                      <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-stone-900 -translate-x-1/2 border-4 border-white shadow-sm" />
                      
                      <div className="hidden md:block w-1/2" />
                    </div>
                  </FadeIn>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* VALUES - Grid Elegante */}
        <section className="py-32 md:py-48 bg-stone-900 text-white">
          <div className="mx-auto max-w-7xl px-6">
            <FadeIn className="mb-20 text-center">
              <p className="text-xs font-medium uppercase tracking-[0.3em] text-stone-400 mb-6">Nuestros Valores</p>
              <h2 className="font-serif text-4xl md:text-5xl font-normal max-w-3xl mx-auto text-balance">
                La diferencia está en los <span className="italic">detalles</span>
              </h2>
            </FadeIn>

            <div className="grid gap-px bg-stone-700 md:grid-cols-2 lg:grid-cols-4 border border-stone-700">
              {values.map((item, i) => (
                <FadeIn key={item.title} delay={i * 100}>
                  <div className="bg-stone-900 p-10 md:p-12 h-full group hover:bg-stone-800 transition-colors duration-700">
                    <item.icon className="mb-8 h-8 w-8 text-stone-400 group-hover:text-white transition-colors duration-500" />
                    <h3 className="font-serif text-2xl mb-4">{item.title}</h3>
                    <p className="text-sm leading-relaxed text-stone-400 font-light group-hover:text-stone-300 transition-colors duration-500">
                      {item.text}
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* SERVICES - Estilo Revista */}
        <section className="py-32 md:py-48 bg-stone-50">
          <div className="mx-auto max-w-7xl px-6">
            <FadeIn className="mb-20 text-center">
              <p className="text-xs font-medium uppercase tracking-[0.3em] text-stone-500 mb-6">Experiencias</p>
              <h2 className="font-serif text-4xl md:text-5xl font-normal text-stone-900">
                Qué <span className="italic">ofrecemos</span>
              </h2>
            </FadeIn>

            <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service, i) => (
                <FadeIn key={service.title} delay={i * 50}>
                  <div className="group cursor-pointer">
                    <div className="flex items-start gap-6 mb-6">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-stone-200 text-stone-400 group-hover:border-stone-900 group-hover:text-stone-900 transition-all duration-500">
                        <service.icon className="h-5 w-5" />
                      </div>
                      <ArrowUpRight className="h-5 w-5 text-stone-300 group-hover:text-stone-900 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-500 mt-3" />
                    </div>
                    <h3 className="font-serif text-2xl text-stone-900 mb-3 group-hover:text-stone-600 transition-colors duration-500">
                      {service.title}
                    </h3>
                    <p className="text-stone-600 font-light leading-relaxed">
                      {service.desc}
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* GALLERY - Masonry Limpio */}
        <section className="py-32 md:py-48 bg-white">
          <div className="mx-auto max-w-7xl px-6">
            <FadeIn className="mb-20 text-center">
              <p className="text-xs font-medium uppercase tracking-[0.3em] text-stone-500 mb-6">Galería</p>
              <h2 className="font-serif text-4xl md:text-5xl font-normal text-stone-900">
                Momentos <span className="italic">inolvidables</span>
              </h2>
            </FadeIn>

            <div className="grid grid-cols-2 gap-4 md:gap-6 auto-rows-[200px] md:auto-rows-[300px]">
              {gallery.map((item, i) => (
                <FadeIn key={item.src} delay={i * 100} className={item.span}>
                  <div className="group relative h-full w-full overflow-hidden bg-stone-100 cursor-pointer">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-cover transition-transform duration-[1500ms] ease-out group-hover:scale-105"
                      priority={i < 3}
                      quality={90}
                    />
                    <div className="absolute inset-0 bg-stone-900/0 group-hover:bg-stone-900/20 transition-colors duration-700" />
                    <div className="absolute bottom-0 left-0 p-6 md:p-8 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-700">
                      <p className="font-serif text-xl md:text-2xl text-white">
                        {item.alt}
                      </p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="py-32 md:py-48 bg-stone-100">
          <div className="mx-auto max-w-7xl px-6">
            <FadeIn className="text-center mb-24">
              <p className="text-xs font-medium uppercase tracking-[0.3em] text-stone-500 mb-6">Testimonios</p>
              <h2 className="font-serif text-4xl md:text-5xl font-normal text-stone-900">
                Lo que dicen nuestros <span className="italic">viajeros</span>
              </h2>
            </FadeIn>

            <div className="grid gap-12 md:grid-cols-3">
              {testimonials.map((item, i) => (
                <FadeIn key={i} delay={i * 150}>
                  <article className="h-full flex flex-col">
                    <Quote className="h-10 w-10 text-stone-300 mb-8" />
                    <p className="font-serif text-xl md:text-2xl text-stone-800 leading-relaxed mb-8 flex-grow italic">
                      &quot;{item.text}&quot;
                    </p>
                    <div className="flex items-center gap-4 pt-8 border-t border-stone-200">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-stone-900 text-white font-medium text-sm">
                        {item.avatar}
                      </div>
                      <div>
                        <p className="font-medium text-stone-900">{item.name}</p>
                        <p className="text-sm text-stone-500 font-light">
                          {item.country} · {item.tour}
                        </p>
                      </div>
                    </div>
                  </article>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* TEAM */}
        <section className="py-32 md:py-48 bg-white">
          <div className="mx-auto max-w-7xl px-6">
            <FadeIn className="text-center mb-24">
              <p className="text-xs font-medium uppercase tracking-[0.3em] text-stone-500 mb-6">Nuestro Equipo</p>
              <h2 className="font-serif text-4xl md:text-5xl font-normal text-stone-900">
                Conoce a los <span className="italic">expertos</span>
              </h2>
            </FadeIn>

            <div className="grid gap-16 md:grid-cols-3">
              {team.map((member, i) => (
                <FadeIn key={i} delay={i * 150} className="text-center">
                  <div className="relative w-40 h-40 mx-auto mb-8">
                    <div className="w-full h-full rounded-full bg-stone-200 flex items-center justify-center text-stone-500 font-serif text-4xl">
                      {member.avatar}
                    </div>
                  </div>
                  <h3 className="font-serif text-2xl text-stone-900 mb-2">{member.name}</h3>
                  <p className="text-xs uppercase tracking-widest text-stone-500 mb-6">{member.role}</p>
                  <p className="text-stone-600 font-light leading-relaxed max-w-sm mx-auto">{member.bio}</p>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-32 md:py-48 bg-stone-50">
          <div className="mx-auto max-w-4xl px-6">
            <FadeIn className="text-center mb-20">
              <p className="text-xs font-medium uppercase tracking-[0.3em] text-stone-500 mb-6">Preguntas Frecuentes</p>
              <h2 className="font-serif text-4xl md:text-5xl font-normal text-stone-900">
                ¿Tienes <span className="italic">dudas?</span>
              </h2>
            </FadeIn>

            <div className="border-t border-stone-200">
              {faqs.map((faq, i) => (
                <AccordionItem
                  key={i}
                  index={i}
                  question={faq.q}
                  answer={faq.a}
                  isOpen={openFaq === i}
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* CTA - Oscuro y Elegante */}
        <section className="relative overflow-hidden bg-stone-900 py-32 md:py-48 text-white">
          <div className="absolute inset-0 opacity-20">
            <Image
              src="/images/hero-desert.webp"
              alt=""
              fill
              sizes="100vw"
              className="object-cover"
              quality={90}
              priority
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-stone-900/80 to-stone-900/60" />

          <div className="relative mx-auto max-w-4xl px-6 text-center">
            <FadeIn>
              <p className="text-xs font-medium uppercase tracking-[0.4em] text-stone-400 mb-8">
                Tu aventura empieza aquí
              </p>
              <h2 className="font-serif text-5xl md:text-7xl font-normal leading-tight mb-10 text-balance">
                Descubre Marruecos <br />
                <span className="italic text-stone-300">Sin Filtros</span>
              </h2>
              <p className="mx-auto mb-12 max-w-2xl text-lg text-stone-300 font-light leading-relaxed">
                Viaja con expertos locales y vive experiencias auténticas, privadas y completamente inolvidables.
              </p>

              <div className="flex flex-col items-center justify-center gap-5 sm:flex-row">
                <Link
                  href="/contacto"
                  className="group inline-flex items-center gap-3 bg-white text-stone-900 px-12 py-5 text-sm font-medium tracking-wide transition-all duration-500 hover:bg-stone-200"
                >
                  Planifica tu viaje
                  <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
                </Link>
                <a
                  href="https://wa.me/212682986510"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 border border-white/30 bg-white/5 backdrop-blur-sm text-white px-12 py-5 text-sm font-medium tracking-wide transition-all duration-500 hover:bg-white/10"
                >
                  <Phone className="h-4 w-4" />
                  Hablar por WhatsApp
                </a>
              </div>
            </FadeIn>
          </div>
        </section>

      </main>
    </>
  )
}