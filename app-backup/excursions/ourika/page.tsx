"use client";

import Image from "next/image";
import Link from "next/link";

// ===== ICONOS SVG (reemplazan emojis) =====
const Icon = {
  Mountain: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="m8 3 4 8 5-5 5 15H2L8 3z" />
    </svg>
  ),
  Palette: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
      <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
      <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
      <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
      <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
    </svg>
  ),
  Utensils: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
      <path d="M7 2v20" />
      <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
    </svg>
  ),
  Check: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  ),
  Dot: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={p.className}>
      <circle cx="12" cy="12" r="4" />
    </svg>
  ),
  Alert: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
      <path d="M12 9v4" />
      <path d="M12 17h.01" />
    </svg>
  ),
  Star: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={p.className}>
      <path d="M12 2 15.09 8.26 22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  ),
  Chevron: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  ),
  Shoe: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="M3 18h18v2H3z" />
      <path d="M3 18c0-3 2-5 5-5h2l4-6h4c2 0 3 2 3 4v7" />
    </svg>
  ),
  Hat: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="M4 18h16" />
      <path d="M6 18c0-4 2-8 6-8s6 4 6 8" />
      <path d="M10 10V6a2 2 0 1 1 4 0v4" />
    </svg>
  ),
  Glasses: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <circle cx="7" cy="14" r="4" />
      <circle cx="17" cy="14" r="4" />
      <path d="M11 14h2" />
      <path d="M3 14h0" />
      <path d="M21 14h0" />
    </svg>
  ),
  Sun: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  ),
  Camera: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
      <circle cx="12" cy="13" r="3" />
    </svg>
  ),
  Droplet: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="M12 2.69 5.64 9.05a9 9 0 1 0 12.72 0z" />
    </svg>
  ),
  Jacket: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="M6 3h12l3 6-3 2v10H6V11L3 9z" />
      <path d="M12 3v18" />
    </svg>
  ),
  Wallet: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="M20 12V8H6a2 2 0 0 1-2-2c0-1.1.9-2 2-2h12v4" />
      <path d="M4 6v12a2 2 0 0 0 2 2h14v-4" />
      <path d="M18 12a2 2 0 0 0 0 4h4v-4z" />
    </svg>
  ),
  Clock: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </svg>
  ),
  MapPin: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  ),
  Award: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <circle cx="12" cy="8" r="6" />
      <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
    </svg>
  ),
};

export default function OurikaPage() {
  return (
    <main className="bg-white text-gray-900 antialiased">

      {/* ================= HERO ================= */}
      <section className="relative h-screen overflow-hidden">
        <Image
          src="/excursion/OURIKA/ourika8.webp"
          alt="Valle de Ourika"
          fill
          priority
          className="object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/20" />

        <div className="absolute inset-0 flex items-start">
          <div className="mx-auto w-full max-w-7xl px-6 pt-52">

            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-2 text-sm font-medium text-white">
              <Icon.MapPin className="w-4 h-4 text-orange-400" />
              Alto Atlas · Marrakech
            </span>

            <h1 className="mt-6 text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.05]">
              Valle de <span className="bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent">Ourika</span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg md:text-xl text-gray-200 leading-relaxed">
              Descubre el Valle de Ourika, uno de los lugares naturales más bonitos
              cerca de Marrakech, con cascadas, pueblos bereberes y montañas del Atlas.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/contacto"
                className="group inline-flex items-center gap-2 rounded-full bg-orange-500 px-8 py-4 font-semibold text-white shadow-lg shadow-orange-500/30 hover:bg-orange-600 hover:shadow-orange-500/50 transition"
              >
                Reservar Ahora
                <svg className="w-4 h-4 group-hover:translate-x-1 transition" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </Link>

              <Link
                href="/excursions"
                className="rounded-full border border-white/40 backdrop-blur-sm px-8 py-4 font-semibold text-white hover:bg-white hover:text-black transition"
              >
                Ver excursiones
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* ================= INFO CARDS ================= */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 grid grid-cols-2 md:grid-cols-4 gap-6">

          {[
            { t: "1 Día", s: "Duración", icon: Icon.Clock },
            { t: "8:30", s: "Salida", icon: Icon.Clock },
            { t: "Atlas", s: "Destino", icon: Icon.MapPin },
            { t: "4.9", s: "Valoración", icon: Icon.Award },
          ].map((i) => (
            <div key={i.t} className="group relative rounded-2xl bg-white border border-gray-100 p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-orange-50 flex items-center justify-center mb-4 group-hover:bg-orange-500 transition">
                <i.icon className="w-6 h-6 text-orange-500 group-hover:text-white transition" />
              </div>
              <p className="text-3xl font-bold text-gray-900">{i.t}</p>
              <p className="text-gray-500 mt-1 text-sm font-medium uppercase tracking-wide">{i.s}</p>
            </div>
          ))}

        </div>
      </section>

      {/* ================= ABOUT ================= */}
      <section className="py-24 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-14 items-center">

          <div>
            <span className="text-orange-500 font-semibold uppercase tracking-wider text-sm">Sobre el destino</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">
              Descubre el Valle de Ourika
            </h2>

            <p className="mt-6 text-lg text-gray-600 leading-8">
              El Valle de Ourika es uno de los destinos más visitados desde Marrakech.
              Es famoso por sus cascadas, naturaleza verde y pueblos bereberes auténticos.
            </p>

            <p className="mt-4 text-lg text-gray-600 leading-8">
              Una escapada perfecta para disfrutar de la naturaleza del Alto Atlas en un solo día.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                "Transporte ida y vuelta",
                "Guía local profesional",
                "Cascadas de Setti Fatma",
                "Visita pueblos bereberes",
              ].map((t) => (
                <div key={t} className="flex items-center gap-3 bg-white p-3 rounded-xl border border-gray-100">
                  <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center flex-shrink-0">
                    <Icon.Check className="w-4 h-4 text-green-600" />
                  </div>
                  <span className="text-gray-700 font-medium">{t}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl">
            <Image
              src="/excursion/OURIKA/ourika.webp"
              alt="Ourika valley"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </div>

        </div>
      </section>

      {/* ================= HISTORIA Y CULTURA ================= */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-orange-500 font-semibold uppercase tracking-wider text-sm">Patrimonio</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">Historia y Cultura Bereber</h2>
            <p className="mt-6 text-lg text-gray-600 leading-8">
              El Valle de Ourika ha sido hogar de comunidades bereberes durante siglos.
              Estas comunidades han preservado sus tradiciones, idioma y arquitectura única,
              ofreciendo a los visitantes una ventana auténtica a la cultura amazigh.
            </p>
          </div>

          <div className="mt-16 grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Icon.Mountain,
                title: "Arquitectura Tradicional",
                text: "Casas de adobe y piedra construidas con técnicas ancestrales que se han transmitido de generación en generación, perfectamente adaptadas al clima de montaña.",
              },
              {
                icon: Icon.Palette,
                title: "Artesanía Local",
                text: "Alfombras tejidas a mano, joyería de plata bereber y cerámica tradicional. Los artesanos locales mantienen vivas técnicas centenarias.",
              },
              {
                icon: Icon.Utensils,
                title: "Gastronomía Auténtica",
                text: "Tajines cocinados lentamente, cuscús tradicional y té de menta preparado con hierbas frescas de las montañas. Sabores únicos de la región.",
              },
            ].map((item) => (
              <div key={item.title} className="group relative bg-white border border-gray-100 p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center mb-6 group-hover:scale-110 transition">
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CASCADAS SETTI FATMA ================= */}
      <section className="py-24 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-14 items-center">

          <div className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl order-2 lg:order-1">
            <Image
              src="/images/cascadas.webp"
              alt="Cascadas de Setti Fatma"
              fill
              className="object-cover"
            />
          </div>

          <div className="order-1 lg:order-2">
            <span className="text-orange-500 font-semibold uppercase tracking-wider text-sm">Naturaleza</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">
              Cascadas de Setti Fatma
            </h2>

            <p className="mt-6 text-lg text-gray-600 leading-8">
              Las cascadas de Setti Fatma son el corazón del Valle de Ourika.
              Este sistema de 7 cascadas escalonadas se encuentra a 1,300 metros de altitud
              y ofrece un espectáculo natural impresionante.
            </p>

            <p className="mt-4 text-lg text-gray-600 leading-8">
              El sendero que lleva a las cascadas es una experiencia en sí misma,
              rodeado de vegetación exuberante, huertos de manzanos y vistas panorámicas
              del valle. La caminata dura aproximadamente 45 minutos hasta la primera cascada.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                { v: "7", l: "Cascadas" },
                { v: "1,300m", l: "Altitud" },
                { v: "45min", l: "Sendero" },
                { v: "Todo año", l: "Accesible" },
              ].map((s) => (
                <div key={s.l} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition">
                  <p className="text-2xl font-bold text-orange-500">{s.v}</p>
                  <p className="text-gray-600 text-sm mt-1">{s.l}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* ================= ITINERARIO DETALLADO (PRO VERSION) ================= */}
<section className="relative py-28 overflow-hidden bg-gradient-to-b from-white to-orange-50/30">
  {/* Fondos decorativos difuminados */}
  <div className="absolute inset-0 -z-10">
    <div className="absolute top-1/4 -left-20 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl" />
    <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl" />
  </div>

  <div className="mx-auto max-w-5xl px-6">
    {/* Header Premium */}
    <div className="text-center mb-24">
      <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-600 font-semibold uppercase tracking-wider text-xs backdrop-blur-sm">
        <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
        Paso a paso
      </span>
      <h2 className="mt-6 text-4xl md:text-6xl font-bold tracking-tight bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-600 bg-clip-text text-transparent">
        Itinerario Completo del Día
      </h2>
      <p className="mt-5 text-lg text-neutral-500 max-w-2xl mx-auto leading-relaxed">
        Un día lleno de experiencias auténticas en el corazón del Atlas
      </p>
    </div>

    {/* Timeline Container */}
    <div className="relative">
      {/* Línea conectora con efecto glow */}
      <div className="absolute left-8 md:left-12 top-0 bottom-0 w-px bg-gradient-to-b from-orange-500 via-orange-200 to-transparent hidden md:block" />
      <div className="absolute left-8 md:left-12 top-0 w-px h-24 bg-orange-500 blur-[2px] hidden md:block" />

      <div className="space-y-10">
        {[
          { 
            hora: "08:30", 
            titulo: "Recogida en Marrakech", 
            desc: "Te recogemos en tu hotel o riad en el centro de Marrakech en vehículo cómodo con aire acondicionado.",
            duration: "1h de trayecto",
            icon: (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
                <circle cx="7" cy="17" r="2" />
                <path d="M9 17h6" />
                <circle cx="17" cy="17" r="2" />
              </svg>
            )
          },
          { 
            hora: "09:30", 
            titulo: "Parada en Argán", 
            desc: "Paramos en una cooperativa local para ver cómo se produce el aceite de argán, producto emblemático de Marruecos.",
            duration: "1h de visita",
            icon: (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22v-7" />
                <path d="M7 15l5-12 5 12H7z" />
                <path d="M9 19l3-6 3 6H9z" />
                <circle cx="12" cy="12" r="2" />
              </svg>
            )
          },
          { 
            hora: "10:30", 
            titulo: "Vistas panorámicas del Atlas", 
            desc: "Paramos en un mirador natural para disfrutar de vistas espectaculares de las montañas del Alto Atlas y tomar fotos.",
            duration: "1h de mirador",
            icon: (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 21h18" />
                <path d="M5 21V7l7-4 7 4v14" />
                <path d="M9 21v-6a3 3 0 0 1 6 0v6" />
                <path d="M9 9h6" />
              </svg>
            )
          },
          { 
            hora: "11:30", 
            titulo: "Pueblo bereber tradicional", 
            desc: "Visitamos un pueblo auténtico donde conocerás la vida cotidiana de las familias bereberes, sus casas y costumbres.",
            duration: "1.5h de visita",
            icon: (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 21h18" />
                <path d="M5 21V7l7-4 7 4v14" />
                <path d="M9 21v-6a3 3 0 0 1 6 0v6" />
                <path d="M9 9h6" />
                <path d="M12 3v3" />
              </svg>
            )
          },
          { 
            hora: "13:00", 
            titulo: "Cascadas de Setti Fatma", 
            desc: "Caminata hasta las cascadas (opcional según nivel de dificultad). Tiempo libre para explorar y disfrutar del entorno natural.",
            duration: "2h de trekking",
            icon: (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2v4" />
                <path d="M12 18v4" />
                <path d="M4.93 4.93l2.83 2.83" />
                <path d="M16.24 16.24l2.83 2.83" />
                <path d="M2 12h4" />
                <path d="M18 12h4" />
                <path d="M4.93 19.07l2.83-2.83" />
                <path d="M16.24 7.76l2.83-2.83" />
                <circle cx="12" cy="12" r="4" />
              </svg>
            )
          },
          { 
            hora: "15:00", 
            titulo: "Almuerzo tradicional bereber", 
            desc: "Degustamos un auténtico tajine preparado por una familia local, con ingredientes frescos de la región.",
            duration: "1.5h de almuerzo",
            icon: (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
                <path d="M7 2v20" />
                <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
              </svg>
            )
          },
          { 
            hora: "16:30", 
            titulo: "Tiempo libre en el valle", 
            desc: "Oportunidad para comprar artesanía local, tomar té de menta o simplemente relajarse junto al río.",
            duration: "1h de relax",
            icon: (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
              </svg>
            )
          },
          { 
            hora: "17:30", 
            titulo: "Regreso a Marrakech", 
            desc: "Viaje de regreso con paradas adicionales para fotos si el tiempo lo permite. Llegada aproximada a las 19:00.",
            duration: "1.5h de regreso",
            icon: (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 10v2" />
                <path d="M12 16v2" />
                <path d="M16.24 7.76l-1.42 1.42" />
                <path d="M19 12h2" />
                <path d="M16.24 16.24l-1.42-1.42" />
                <path d="M12 2a7 7 0 1 0 7 7c0-2.38-1.19-4.47-3-5.74" />
              </svg>
            )
          },
        ].map((item, index) => (
          <div key={index} className="group relative">
            {/* Efecto de luz (Glow) al hacer hover */}
            <div className="absolute -inset-1 bg-gradient-to-r from-orange-500/0 via-orange-500/10 to-amber-500/0 rounded-[2rem] blur-xl opacity-0 group-hover:opacity-100 transition duration-700 ease-out" />

            <div className="relative flex flex-col md:flex-row gap-6 md:gap-10">
              
              {/* Columna Izquierda: Icono y Tiempo (Desktop) */}
              <div className="hidden md:flex flex-col items-center relative z-10">
                {/* Caja del Icono Premium */}
                <div className="w-24 h-24 rounded-3xl bg-white border border-neutral-200/80 shadow-xl shadow-orange-500/5 flex items-center justify-center group-hover:border-orange-300 group-hover:shadow-orange-500/20 group-hover:scale-105 transition-all duration-500">
                  <div className="w-10 h-10 text-orange-500 group-hover:text-orange-600 transition-colors">
                    {item.icon}
                  </div>
                </div>
                
                {/* Punto conector en la línea */}
                <div className="mt-4 w-3 h-3 rounded-full bg-white border-4 border-orange-500 shadow-md group-hover:scale-150 group-hover:bg-orange-500 transition-all duration-300" />
                
                {/* Hora */}
                <span className="mt-3 text-sm font-bold text-neutral-400 group-hover:text-orange-600 transition-colors tracking-widest">
                  {item.hora}
                </span>
              </div>

              {/* Columna Derecha: Contenido */}
              <div className="flex-1 bg-white/80 backdrop-blur-xl border border-neutral-200/60 rounded-3xl p-8 shadow-sm hover:shadow-2xl hover:shadow-orange-500/10 hover:border-orange-200 transition-all duration-500">
                
                {/* Header Mobile (Hora e Icono) */}
                <div className="md:hidden flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 text-white flex items-center justify-center shadow-lg shadow-orange-500/20">
                    <div className="w-6 h-6">{item.icon}</div>
                  </div>
                  <div>
                    <span className="text-xs font-bold text-orange-500 tracking-widest uppercase">{item.hora}</span>
                    <h3 className="text-xl font-bold text-neutral-900 leading-tight">{item.titulo}</h3>
                  </div>
                </div>

                {/* Header Desktop */}
                <div className="hidden md:flex items-start justify-between gap-4 mb-4">
                  <div>
                    <span className="text-xs font-bold text-orange-500 tracking-widest uppercase mb-1 block">
                      Paso {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="text-2xl font-bold text-neutral-900 leading-tight group-hover:text-neutral-800 transition-colors">
                      {item.titulo}
                    </h3>
                  </div>
                  {/* Badge de Duración */}
                  <div className="flex-shrink-0 px-4 py-1.5 rounded-full bg-orange-50 border border-orange-100 text-orange-600 text-xs font-bold tracking-wide">
                    {item.duration}
                  </div>
                </div>

                {/* Descripción */}
                <p className="text-neutral-600 leading-relaxed text-base">
                  {item.desc}
                </p>

                {/* Indicador de siguiente paso */}
                {index < 7 && (
                  <div className="mt-6 flex items-center gap-2 text-orange-500 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                    <div className="h-px w-8 bg-orange-300" />
                    <span className="text-xs font-bold uppercase tracking-wider">Continuar viaje</span>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
</section>
      {/* ================= QUÉ INCLUYE ================= */}
      <section className="py-24 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16">
            <span className="text-orange-500 font-semibold uppercase tracking-wider text-sm">Detalles</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">Qué Incluye la Excursión</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center">
                  <Icon.Check className="w-5 h-5 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold">Incluido</h3>
              </div>
              <ul className="space-y-3">
                {[
                  "Transporte ida y vuelta desde Marrakech",
                  "Guía local profesional en español",
                  "Almuerzo tradicional bereber",
                  "Visita a cooperativa de argán",
                  "Té de menta y dulces tradicionales",
                  "Seguro de viaje",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-green-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Icon.Check className="w-3.5 h-3.5 text-green-600" />
                    </div>
                    <span className="text-gray-700">{t}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center">
                  <Icon.Alert className="w-5 h-5 text-orange-600" />
                </div>
                <h3 className="text-2xl font-bold">No incluido</h3>
              </div>
              <ul className="space-y-3">
                {[
                  "Propinas (opcionales)",
                  "Compras personales y artesanía",
                  "Bebidas adicionales",
                  "Entrada a museos o sitios adicionales",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-orange-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Icon.Dot className="w-3 h-3 text-orange-500" />
                    </div>
                    <span className="text-gray-700">{t}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </section>

    {/* ================= QUÉ LLEVAR ================= */}
<section className="relative py-28 overflow-hidden bg-gradient-to-b from-white to-orange-50/30">
  {/* Fondos decorativos difuminados */}
  <div className="absolute inset-0 -z-10">
    <div className="absolute top-1/4 -left-20 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl" />
    <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />
  </div>

  <div className="mx-auto max-w-7xl px-6">
    {/* Encabezado Pro */}
    <div className="text-center mb-20">
      <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-500 font-semibold uppercase tracking-wider text-xs backdrop-blur-sm">
        <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
        Preparativos
      </span>
      <h2 className="mt-6 text-4xl md:text-6xl font-bold tracking-tight bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-600 bg-clip-text text-transparent">
        Qué Llevar
      </h2>
      <p className="mt-5 text-lg text-neutral-500 max-w-2xl mx-auto leading-relaxed">
        Todo lo esencial para que tu aventura en el desierto sea perfecta.
      </p>
    </div>

    {/* Grid de items */}
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {[
        { 
          title: "Calzado cómodo", 
          desc: "Para caminar sin parar",
          icon: <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" /></svg> // Zapato/Move
        },
        { 
          title: "Sombrero o gorra", 
          desc: "Protección solar esencial",
          icon: <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" /></svg> // Sol/Sombrero
        },
        { 
          title: "Gafas de sol", 
          desc: "Protege tu mirada",
          icon: <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg> // Gafas
        },
        { 
          title: "Protector solar", 
          desc: "Cuida tu piel todo el día",
          icon: <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" /></svg> // Sol
        },
        { 
          title: "Cámara fotográfica", 
          desc: "Captura momentos únicos",
          icon: <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" /><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z" /></svg> // Cámara
        },
        { 
          title: "Botella de agua", 
          desc: "Mantente hidratado",
          icon: <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" /></svg> // Agua
        },
        { 
          title: "Chaqueta ligera", 
          desc: "Para las noches frescas",
          icon: <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" /></svg> // Chaqueta
        },
        { 
          title: "Dinero en efectivo", 
          desc: "Para compras locales",
          icon: <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M21 12a2.25 2.25 0 00-2.25-2.25H15a3 3 0 11-6 0H5.25A2.25 2.25 0 003 12m18 0v6a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 18v-6m18 0V9M3 12V9m18 0a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 9m18 0V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v3" /></svg> // Wallet
        },
      ].map((item, index) => (
        <div
          key={index}
          className="group relative"
        >
          {/* Glow en hover */}
          <div className="absolute -inset-0.5 bg-gradient-to-r from-orange-500/0 to-amber-500/0 rounded-3xl blur opacity-0 group-hover:opacity-100 transition duration-500" />

          <div className="relative h-full bg-white/70 backdrop-blur-xl border border-neutral-200/60 rounded-3xl p-6 text-center hover:border-orange-500/30 hover:shadow-2xl hover:shadow-orange-500/10 hover:-translate-y-2 transition-all duration-500">
            
            {/* Icono */}
            <div className="relative w-16 h-16 mx-auto rounded-2xl bg-orange-50 flex items-center justify-center mb-5 text-orange-500 group-hover:bg-gradient-to-br group-hover:from-orange-500 group-hover:to-amber-500 group-hover:text-white group-hover:shadow-lg group-hover:shadow-orange-500/30 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
              {item.icon}
              <div className="absolute inset-0 rounded-2xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>

            {/* Textos */}
            <h3 className="text-base md:text-lg font-bold text-neutral-900 mb-2 group-hover:text-neutral-900 transition-colors">
              {item.title}
            </h3>
            <p className="text-xs md:text-sm text-neutral-500 leading-relaxed">
              {item.desc}
            </p>

            {/* Número de índice (Detalle Pro) */}
            <span className="absolute top-4 right-4 text-[10px] font-mono text-neutral-300 group-hover:text-orange-500/60 transition-colors">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>
      {/* ================= GALERÍA ================= */}
      <section className="py-24 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16">
            <span className="text-orange-500 font-semibold uppercase tracking-wider text-sm">Galería</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">Galería de Fotos</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              "/excursion/OURIKA/ourika1.webp",
              "/excursion/OURIKA/ourika2.webp",

              "/excursion/OURIKA/ourika7.webp",
              "/excursion/OURIKA/ourika8.webp",
            ].map((src, index) => (
              <div key={index} className="group relative h-64 rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500">
                <Image
                  src={src}
                  alt={`Ourika ${index + 1}`}
                  fill
                  className="object-cover group-hover:scale-110 transition duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition" />
              </div>
            ))}
          </div>
        </div>
      </section>

     {/* Grid de Testimonios - 6 reseñas Ourika */}
<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
  {[
    { 
       nombre: "María López", 
    pais: "España", 
    avatar: "ML",
    texto: "¡Las cascadas de Ourika son magníficas! La caminata por las montañas del Atlas fue espectacular. El almuerzo tradicional en casa de un habitante estaba delicioso y era auténtico.", 
    rating: 5,
    fecha: "Hace 2 semanas",
    destacado: true
  },
  { 
    nombre: "Javier Pérez", 
    pais: "España", 
    avatar: "JP",
    texto: "¡Increíble excursión de un día desde Marrakech! El valle de Ourika es impresionante, con paisajes verdes y cascadas. Nuestro guía estaba muy bien informado y la visita al pueblo bereber fue lo más destacado.", 
    rating: 5,
    fecha: "Hace 1 mes",
    destacado: false
  },
  { 
    nombre: "Ana García", 
    pais: "España", 
    avatar: "AG",
    texto: "Una excursión inolvidable. Las vistas de las montañas son impresionantes y el ambiente en el valle es muy tranquilo. Perfecto para escapar del bullicio de Marrakech. Muy recomendable.", 
    rating: 5,
    fecha: "Hace 3 semanas",
    destacado: true
  },
  { 
    nombre: "Lucía Fernández", 
    pais: "España", 
    avatar: "LF",
    texto: "¡Experiencia maravillosa! Las cascadas son preciosas y la ruta de senderismo es accesible para todos. El almuerzo con vistas a las montañas fue fantástico. ¡Sin duda volveré!", 
    rating: 5,
    fecha: "Hace 1 semana",
    destacado: false
  },
  { 
    nombre: "Pablo Sánchez", 
    pais: "España", 
    avatar: "PS",
    texto: "¡Un valle precioso! Las cascadas son impresionantes y la caminata por las montañas fue perfecta. La visita al pueblo bereber fue muy educativa. ¡Una excursión de un día perfecta!", 
    rating: 5,
    fecha: "Hace 2 meses",
    destacado: true
  },
  { 
    nombre: "Carmen Ruiz", 
    pais: "España", 
    avatar: "CR",
    texto: "¡El valle de Ourika es un lugar mágico! Las cascadas son preciosas y el ambiente es refrescante. Una excursión perfecta para familias. La organización fue excelente y el guía muy profesional. ¡Lo recomiendo encarecidamente!", 
    rating: 5,
    fecha: "Hace 3 días",
    destacado: false
  }
].map((t, index) => (
    <div 
      key={index} 
      className={`group relative bg-white rounded-3xl transition-all duration-500 hover:-translate-y-2 ${
        t.destacado 
          ? 'p-8 shadow-xl border-2 border-emerald-200 lg:col-span-1' 
          : 'p-8 shadow-sm border border-gray-100 hover:shadow-2xl hover:border-emerald-100'
      }`}
    >
      {/* Badge de destacado */}
      {t.destacado && (
        <div className="absolute -top-4 left-8">
          <span className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg flex items-center gap-1">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            Recomendado
          </span>
        </div>
      )}

      {/* Icono de comilla */}
      <div className="mb-6">
        <svg className="w-12 h-12 text-emerald-200 group-hover:text-emerald-300 transition-colors duration-300" viewBox="0 0 24 24" fill="currentColor">
          <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
        </svg>
      </div>

      {/* Estrellas */}
      <div className="flex gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <svg 
            key={i} 
            className={`w-5 h-5 ${i < t.rating ? 'text-amber-400' : 'text-gray-200'}`} 
            fill="currentColor" 
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>

      {/* Texto */}
      <p className="text-gray-700 leading-relaxed mb-6 text-base line-clamp-4">
        &quot;{t.texto}&quot;
      </p>

      {/* Fecha */}
      <div className="flex items-center gap-2 text-sm text-gray-400 mb-6">
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        {t.fecha}
      </div>

      {/* Autor */}
      <div className="border-t border-gray-100 pt-6 flex items-center gap-4">
        <div className="relative">
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-emerald-400 via-teal-500 to-cyan-500 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-emerald-500/30 ring-4 ring-white group-hover:scale-110 transition-transform duration-300">
            {t.avatar}
          </div>
          <div className="absolute -bottom-1 -right-1 bg-green-500 rounded-full p-1.5 ring-2 ring-white">
            <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>
        <div className="flex-1">
          <p className="font-bold text-gray-900 text-lg">{t.nombre}</p>
          <p className="text-sm text-gray-500 flex items-center gap-1.5">
            <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {t.pais}
          </p>
        </div>
      </div>
    </div>
  ))}
</div>

{/* CTA Final */}
<div className="mt-16 text-center">
  <p className="text-gray-600 mb-6">¿Listo para explorar el Valle de Ourika?</p>
  <button className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold rounded-full shadow-lg shadow-emerald-500/30 hover:shadow-xl hover:shadow-emerald-500/40 hover:-translate-y-1 transition-all duration-300">
    Reserva tu excursión
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
    </svg>
  </button>
</div>
      {/* ================= PRECIOS ================= */}
      <section className="py-24 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16">
            <span className="text-orange-500 font-semibold uppercase tracking-wider text-sm">Tarifas</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">Precios y Opciones</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition">
              <h3 className="text-2xl font-bold mb-2">Individual</h3>
              <p className="text-gray-600 mb-6">Para viajeros solos</p>
              <div className="flex items-baseline gap-1 mb-2">
                <p className="text-5xl font-bold text-gray-900">45</p>
                <p className="text-xl text-gray-500">€</p>
              </div>
              <p className="text-gray-500 mb-6">por persona</p>
              <ul className="space-y-2 text-gray-700 mb-8">
                {["Grupo compartido", "Guía en español", "Almuerzo incluido"].map((l) => (
                  <li key={l} className="flex items-center gap-2">
                    <Icon.Check className="w-4 h-4 text-green-600" />
                    <span>{l}</span>
                  </li>
                ))}
              </ul>
              <Link href="/contacto" className="block text-center bg-gray-900 text-white py-3 rounded-full font-semibold hover:bg-black transition">
                Reservar
              </Link>
            </div>

            <div className="relative bg-gradient-to-br from-orange-500 to-orange-600 p-8 rounded-3xl shadow-2xl shadow-orange-500/30 md:scale-105">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white text-orange-600 text-xs font-bold px-4 py-1.5 rounded-full shadow">
                MÁS POPULAR
              </div>
              <h3 className="text-2xl font-bold mb-2 text-white">Pareja</h3>
              <p className="text-orange-100 mb-6">Para 2 personas</p>
              <div className="flex items-baseline gap-1 mb-2">
                <p className="text-5xl font-bold text-white">80</p>
                <p className="text-xl text-orange-100">€</p>
              </div>
              <p className="text-orange-100 mb-6">por pareja</p>
              <ul className="space-y-2 text-white mb-8">
                {["Todo lo del individual", "Ahorra 10€", "Atención personalizada"].map((l) => (
                  <li key={l} className="flex items-center gap-2">
                    <Icon.Check className="w-4 h-4 text-white" />
                    <span>{l}</span>
                  </li>
                ))}
              </ul>
              <Link href="/contacto" className="block text-center bg-white text-orange-600 py-3 rounded-full font-bold hover:bg-gray-100 transition">
                Reservar
              </Link>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition">
              <h3 className="text-2xl font-bold mb-2">Privado</h3>
              <p className="text-gray-600 mb-6">Tour exclusivo</p>
              <div className="flex items-baseline gap-1 mb-2">
                <p className="text-5xl font-bold text-gray-900">150</p>
                <p className="text-xl text-gray-500">€</p>
              </div>
              <p className="text-gray-500 mb-6">hasta 6 personas</p>
              <ul className="space-y-2 text-gray-700 mb-8">
                {["Vehículo privado", "Horario flexible", "Itinerario personalizable"].map((l) => (
                  <li key={l} className="flex items-center gap-2">
                    <Icon.Check className="w-4 h-4 text-green-600" />
                    <span>{l}</span>
                  </li>
                ))}
              </ul>
              <Link href="/contacto" className="block text-center bg-gray-900 text-white py-3 rounded-full font-semibold hover:bg-black transition">
                Reservar
              </Link>
            </div>

          </div>
        </div>
      </section>

     {/* ================= FAQ ================= */}
<section className="relative py-28 overflow-hidden bg-gradient-to-b from-white to-orange-50/30">
  {/* Fondos decorativos difuminados */}
  <div className="absolute inset-0 -z-10">
    <div className="absolute top-1/4 -left-20 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl" />
    <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />
  </div>

  <div className="mx-auto max-w-4xl px-6">
    {/* Encabezado Pro */}
    <div className="text-center mb-20">
      <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-500 font-semibold uppercase tracking-wider text-xs backdrop-blur-sm">
        <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
        Dudas
      </span>
      <h2 className="mt-6 text-4xl md:text-6xl font-bold tracking-tight bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-600 bg-clip-text text-transparent">
        Preguntas Frecuentes
      </h2>
      <p className="mt-5 text-lg text-neutral-500 max-w-2xl mx-auto leading-relaxed">
        Resolvemos todas tus dudas para que disfrutes de las cascadas sin preocupaciones.
      </p>
    </div>

    {/* Lista de FAQs */}
    <div className="space-y-4">
      {[
        { q: "¿Es difícil la caminata a las cascadas?", a: "La caminata hasta la primera cascada es de dificultad moderada (45 minutos). Para las cascadas superiores se necesita mejor condición física. Hay opciones para todos los niveles." },
        { q: "¿Puedo ir con niños?", a: "Sí, la excursión es apta para niños. La caminata hasta la primera cascada es accesible para familias, aunque se recomienda calzado adecuado." },
        { q: "¿Qué pasa si llueve?", a: "La excursión se realiza incluso con lluvia ligera. En caso de condiciones meteorológicas adversas, te ofrecemos cambio de fecha o reembolso completo." },
        { q: "¿Hay vegetariano en el almuerzo?", a: "Sí, ofrecemos opciones vegetarianas y veganas. Por favor, indícanos tus preferencias alimentarias al reservar." },
        { q: "¿Puedo pagar con tarjeta?", a: "Aceptamos pagos con tarjeta online. Para compras en el valle, recomendamos llevar efectivo (dirhams marroquíes)." },
        { q: "¿Cuál es la política de cancelación?", a: "Cancelación gratuita hasta 24 horas antes. Cancelaciones posteriores tienen un cargo del 50%." },
      ].map((faq, index) => (
        <details
          key={index}
          className="group bg-white/70 backdrop-blur-xl border border-neutral-200/60 rounded-2xl hover:border-orange-500/30 hover:shadow-lg hover:shadow-orange-500/5 transition-all duration-300 overflow-hidden"
        >
          {/* Pregunta (Summary) */}
          <summary className="flex justify-between items-center p-6 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
            <div className="flex items-center gap-4">
              {/* Número de índice */}
              <span className="text-xs font-mono text-neutral-300 group-hover:text-orange-500/60 transition-colors">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="font-bold text-base md:text-lg text-neutral-900 pr-4">
                {faq.q}
              </span>
            </div>

            {/* Botón Chevron SVG */}
            <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center flex-shrink-0 group-open:bg-gradient-to-br group-open:from-orange-500 group-open:to-amber-500 group-open:shadow-lg group-open:shadow-orange-500/25 transition-all duration-300">
              <svg
                className="w-5 h-5 text-orange-500 group-open:text-white group-open:rotate-180 transition-transform duration-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </summary>

          {/* Respuesta con animación suave (CSS Grid Trick) */}
          <div className="grid grid-rows-[0fr] group-open:grid-rows-[1fr] transition-all duration-500 ease-in-out">
            <div className="overflow-hidden">
              <div className="px-6 pb-6 pt-0">
                <div className="pl-12 border-l-2 border-orange-100 group-open:border-orange-500/30 transition-colors duration-300">
                  <p className="text-neutral-600 leading-relaxed text-sm md:text-base">
                    {faq.a}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </details>
      ))}
    </div>
  </div>
</section>

      {/* ================= HIGHLIGHTS ================= */}
      <section className="py-24 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 text-center">

          <span className="text-orange-500 font-semibold uppercase tracking-wider text-sm">Esenciales</span>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">Lo más destacado</h2>

          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">

            {[
              "Cascadas naturales",
              "Pueblos bereberes",
              "Montañas del Atlas",
              "Naturaleza verde",
              "Río Ourika",
              "Senderismo",
              "Vistas increíbles",
              "Experiencia cultural",
            ].map((item) => (
              <div key={item} className="group p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg hover:border-orange-200 hover:-translate-y-1 transition-all duration-300">
                <div className="w-8 h-8 mx-auto rounded-lg bg-orange-50 flex items-center justify-center mb-3 group-hover:bg-orange-500 transition">
                  <Icon.MapPin className="w-4 h-4 text-orange-500 group-hover:text-white transition" />
                </div>
                <p className="font-semibold text-gray-800">{item}</p>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="relative py-28">
        <Image
          src="/excursion/OURIKA/ourika.webp"
          alt=""
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/60 to-black/80" />

        <div className="relative text-center text-white max-w-3xl mx-auto px-6">

          <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
            Reserva tu excursión a <span className="bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent">Ourika</span>
          </h2>

          <p className="mt-6 text-lg md:text-xl text-gray-200 leading-relaxed">
            Vive la naturaleza del Atlas en una experiencia inolvidable.
          </p>

          <Link
            href="/contacto"
            className="mt-10 inline-flex items-center gap-2 bg-orange-500 px-10 py-5 rounded-full font-bold shadow-lg shadow-orange-500/40 hover:bg-orange-600 hover:shadow-orange-500/60 transition"
          >
            Reservar ahora
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </Link>

        </div>
      </section>

    </main>
  );
}