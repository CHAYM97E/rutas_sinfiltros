"use client";

import Image from "next/image";
import Link from "next/link";

// ===== ICONOS SVG =====
const Icon = {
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
  Check: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  ),
  ArrowRight: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="M5 12h14M13 5l7 7-7 7" />
    </svg>
  ),
  Camera: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
      <circle cx="12" cy="13" r="3" />
    </svg>
  ),
  Shoe: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="M3 18h18v2H3z" />
      <path d="M3 18c0-3 2-5 5-5h2l4-6h4c2 0 3 2 3 4v7" />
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
  Droplet: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="M12 2.69 5.64 9.05a9 9 0 1 0 12.72 0z" />
    </svg>
  ),
  Sun: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  ),
  Alert: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
      <path d="M12 9v4" />
      <path d="M12 17h.01" />
    </svg>
  ),
  Dot: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={p.className}>
      <circle cx="12" cy="12" r="4" />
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
  Mountain: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="m8 3 4 8 5-5 5 15H2L8 3z" />
    </svg>
  ),
  Building: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
      <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
      <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
      <path d="M10 6h4" />
      <path d="M10 10h4" />
      <path d="M10 14h4" />
      <path d="M10 18h4" />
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
  Compass: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <circle cx="12" cy="12" r="10" />
      <path d="m16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12z" />
    </svg>
  ),
  Sparkles: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3z" />
    </svg>
  ),
  Eye: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
  User: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  ),
  Scroll: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="M8 21h12a2 2 0 0 0 2-2v-2H10v2a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v3h4" />
      <path d="M19 17V5a2 2 0 0 0-2-2H4" />
    </svg>
  ),
  Heart: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  ),
  Wind: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2" />
      <path d="M9.6 4.6A2 2 0 1 1 11 8H2" />
      <path d="M12.6 19.4A2 2 0 1 0 14 16H2" />
    </svg>
  ),
};

export default function ChefchaouenPage() {
  return (
    <main className="bg-white text-gray-900 antialiased">

      {/* ================= HERO ================= */}
      <section className="relative h-screen overflow-hidden">
        <Image
          src="/excursion/chefchaouen/chefchaouen2.webp"
          alt="Chefchaouen ciudad azul"
          fill
          priority
          className="object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/20" />

        <div className="absolute inset-0 flex items-start">
          <div className="mx-auto w-full max-w-7xl px-6 pt-52">

            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-2 text-sm font-medium text-white">
              <Icon.Mountain className="w-4 h-4 text-sky-300" />
              Montañas del Rif · Marruecos
            </span>

            <h1 className="mt-6 text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.05]">
              Ciudad Azul de <span className="bg-gradient-to-r from-sky-300 to-cyan-200 bg-clip-text text-transparent">Chefchaouen</span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg md:text-xl text-gray-200 leading-relaxed">
              Descubre Chefchaouen, la famosa ciudad azul del Rif,
              con calles mágicas, montañas y una atmósfera única en Marruecos.
            </p>

            <div className="mt-10 flex gap-4 flex-wrap">
              <Link
                href="/contacto"
                className="group inline-flex items-center gap-2 rounded-full bg-sky-500 px-8 py-4 font-semibold text-white shadow-lg shadow-sky-500/30 hover:bg-sky-600 hover:shadow-sky-500/50 transition"
              >
                Reservar Ahora
                <Icon.ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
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
            { t: "8:00", s: "Salida", icon: Icon.Clock },
            { t: "Rif", s: "Montañas", icon: Icon.Mountain },
            { t: "5.0", s: "Valoración", icon: Icon.Award },
          ].map((i) => (
            <div key={i.t} className="group relative rounded-2xl bg-white border border-gray-100 p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-sky-50 flex items-center justify-center mb-4 group-hover:bg-sky-500 transition">
                <i.icon className="w-6 h-6 text-sky-500 group-hover:text-white transition" />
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
            <span className="text-sky-500 font-semibold uppercase tracking-wider text-sm">Sobre el destino</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">
              Descubre la Ciudad Azul de Chefchaouen
            </h2>

            <p className="mt-6 text-lg text-gray-600 leading-8">
              Chefchaouen es una de las ciudades más bonitas de Marruecos,
              famosa por sus calles pintadas de azul y su ambiente tranquilo.
            </p>

            <p className="mt-4 text-lg text-gray-600 leading-8">
              Situada en las montañas del Rif, es perfecta para fotografía,
              cultura y relax.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                "Transporte ida y vuelta",
                "Guía local",
                "Tiempo libre en la medina",
                "Miradores panorámicos",
              ].map((t) => (
                <div key={t} className="flex items-center gap-3 bg-white p-3 rounded-xl border border-gray-100">
                  <div className="w-8 h-8 rounded-lg bg-sky-50 flex items-center justify-center flex-shrink-0">
                    <Icon.Check className="w-4 h-4 text-sky-600" />
                  </div>
                  <span className="text-gray-700 font-medium">{t}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl">
            <Image
              src="/excursion/chefchaouen/chefchaouen99.webp"
              alt="Chefchaouen streets"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </div>

        </div>
      </section>

      {/* ================= HISTORIA Y EL AZUL ================= */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-sky-500 font-semibold uppercase tracking-wider text-sm">Orígenes mágicos</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">Historia y el Misterio del Azul</h2>
            <p className="mt-6 text-lg text-gray-600 leading-8">
              Fundada en 1471 como fortaleza para defenderse de las invasiones portuguesas, 
              Chefchaouen recibió a numerosos refugiados judíos y moriscos. El color azul, 
              pintado en sus paredes por la comunidad judía, simboliza el cielo y recuerda 
              la conexión con lo divino, creando una atmósfera única que perdura hasta hoy.
            </p>
          </div>

          <div className="mt-16 grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Icon.Palette,
                title: "El Color Azul",
                text: "La tradición de pintar las casas de azul fue introducida por la comunidad judía en los años 30. El azul simboliza el cielo, la espiritualidad y trae paz al alma. Hoy es el sello identificador de la ciudad.",
              },
              {
                icon: Icon.Scroll,
                title: "Fundación en 1471",
                text: "Chefchaouen fue fundada por Moulay Ali Ben Rashid como fortaleza militar. Su nombre significa 'los cuernos' en bereber, haciendo referencia a las dos cumbres del Rif que dominan la ciudad.",
              },
              {
                icon: Icon.Heart,
                title: "Legado Andalusí",
                text: "Tras la caída de Granada en 1492, la ciudad acogió a moriscos y judíos que aportaron la arquitectura andalusí, los oficios artesanales y una rica herencia cultural visible aún en sus calles.",
              },
            ].map((item) => (
              <div key={item.title} className="group relative bg-white border border-gray-100 p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-sky-400 to-sky-600 flex items-center justify-center mb-6 group-hover:scale-110 transition">
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= LUGARES IMPRESCINDIBLES ================= */}
      <section className="py-24 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-14 items-center">

          <div className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl order-2 lg:order-1">
            <Image
              src="/excursion/chefchaouen/chefchaouen.jpeg"
              alt="Lugares de Chefchaouen"
              fill
              className="object-cover"
            />
          </div>

          <div className="order-1 lg:order-2">
            <span className="text-sky-500 font-semibold uppercase tracking-wider text-sm">Imprescindibles</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">
              Rincones Mágicos
            </h2>

            <p className="mt-6 text-lg text-gray-600 leading-8">
              Chefchaouen esconde tesoros en cada esquina. Desde la famosa 
              Place Outa el-Hammam hasta las escaleras de la calle Rue Tisserand, 
              cada rincón es una postal perfecta para recordar.
            </p>

            <p className="mt-4 text-lg text-gray-600 leading-8">
              La Kasbah, el Ras el-Maa (cascada natural) y los miradores sobre 
              el valle ofrecen vistas espectaculares. Un paseo por sus zocos 
              te descubrirá artesanía local única: tejidos, cuero y productos 
              de la región del Rif.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                { v: "1471", l: "Año de fundación" },
                { v: "4.000", l: "Habitantes en la medina" },
                { v: "600m", l: "Altitud" },
                { v: "Todo año", l: "Disponible" },
              ].map((s) => (
                <div key={s.l} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition">
                  <p className="text-2xl font-bold text-sky-500">{s.v}</p>
                  <p className="text-gray-600 text-sm mt-1">{s.l}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

    {/* ================= ITINERARIO DETALLADO (PRO VERSION) ================= */}
<section className="relative py-28 overflow-hidden bg-gradient-to-b from-white to-sky-50/30">
  {/* Fondos decorativos difuminados */}
  <div className="absolute inset-0 -z-10">
    <div className="absolute top-1/4 -left-20 w-96 h-96 bg-sky-500/5 rounded-full blur-3xl" />
    <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
  </div>

  <div className="mx-auto max-w-5xl px-6">
    {/* Header Premium */}
    <div className="text-center mb-24">
      <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-600 font-semibold uppercase tracking-wider text-xs backdrop-blur-sm">
        <span className="w-1.5 h-1.5 rounded-full bg-sky-500 animate-pulse" />
        Paso a paso
      </span>
      <h2 className="mt-6 text-4xl md:text-6xl font-bold tracking-tight bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-600 bg-clip-text text-transparent">
        Itinerario Completo del Día
      </h2>
      <p className="mt-5 text-lg text-neutral-500 max-w-2xl mx-auto leading-relaxed">
        Un viaje mágico desde Marrakech hasta la ciudad azul del Rif
      </p>
    </div>

    {/* Timeline Container */}
    <div className="relative">
      {/* Línea conectora con efecto glow */}
      <div className="absolute left-8 md:left-12 top-0 bottom-0 w-px bg-gradient-to-b from-sky-500 via-sky-200 to-transparent hidden md:block" />
      <div className="absolute left-8 md:left-12 top-0 w-px h-24 bg-sky-500 blur-[2px] hidden md:block" />

      <div className="space-y-10">
        {[
          { 
            hora: "08:00", 
            titulo: "Recogida en Marrakech", 
            desc: "Salida desde tu hotel o riad en vehículo cómodo con aire acondicionado. Comenzamos el viaje hacia el norte atravesando paisajes espectaculares.",
            duration: "2.5h de trayecto",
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
            hora: "10:30", 
            titulo: "Parada en Fez", 
            desc: "Breve parada en la ciudad de Fez para descansar, tomar un café y disfrutar de un primer contacto con la cultura del norte de Marruecos.",
            duration: "1h de descanso",
            icon: (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
                <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
                <line x1="6" y1="1" x2="6" y2="4" />
                <line x1="10" y1="1" x2="10" y2="4" />
                <line x1="14" y1="1" x2="14" y2="4" />
              </svg>
            )
          },
          { 
            hora: "11:30", 
            titulo: "Travesía del Rif", 
            desc: "Entramos en las montañas del Rif, con sus paisajes verdes, pueblos colgados y vistas espectaculares. Paradas fotográficas en miradores naturales.",
            duration: "1.5h de paisaje",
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
            titulo: "Llegada a Chefchaouen", 
            desc: "Bienvenida a la ciudad azul. Primera impresión de sus calles pintadas de azul y la atmósfera mágica que envuelve todo el casco antiguo.",
            duration: "30 min de bienvenida",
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
            hora: "13:30", 
            titulo: "Visita guiada a la Medina", 
            desc: "Recorrido por las calles más fotogénicas: Rue Tisserand, Place Outa el-Hammam, la Kasbah y los rincones más emblemáticos con explicaciones del guía.",
            duration: "1h de recorrido",
            icon: (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 16v-4" />
                <path d="M12 8h.01" />
                <path d="M4.93 4.93l1.41 1.41" />
                <path d="M17.66 17.66l1.41 1.41" />
                <path d="M4.93 19.07l1.41-1.41" />
                <path d="M17.66 6.34l1.41-1.41" />
              </svg>
            )
          },
          { 
            hora: "14:30", 
            titulo: "Almuerzo tradicional riffeño", 
            desc: "Degustación de especialidades locales en un restaurante con vistas a la medina. Platos típicos de la región del Rif con ingredientes frescos.",
            duration: "1h de almuerzo",
            icon: (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
                <path d="M7 2v20" />
                <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
              </svg>
            )
          },
          { 
            hora: "15:30", 
            titulo: "Tiempo libre y compras", 
            desc: "Momento para explorar por tu cuenta, comprar artesanía local (tejidos, cuero, productos de argán) y disfrutar de un té de menta en alguna terraza.",
            duration: "1h de tiempo libre",
            icon: (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>
            )
          },
          { 
            hora: "16:30", 
            titulo: "Miradores y Ras el-Maa", 
            desc: "Visita a los miradores panorámicos y al Ras el-Maa, la cascada natural que abastece la ciudad. Fotos espectaculares garantizadas.",
            duration: "30 min de fotos",
            icon: (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                <circle cx="12" cy="13" r="4" />
              </svg>
            )
          },
          { 
            hora: "17:00", 
            titulo: "Regreso a Marrakech", 
            desc: "Viaje de vuelta con llegada aproximada a las 22:00. Regreso a tu hotel con recuerdos inolvidables de la ciudad azul.",
            duration: "5h de regreso",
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
            <div className="absolute -inset-1 bg-gradient-to-r from-sky-500/0 via-sky-500/10 to-blue-500/0 rounded-[2rem] blur-xl opacity-0 group-hover:opacity-100 transition duration-700 ease-out" />

            <div className="relative flex flex-col md:flex-row gap-6 md:gap-10">
              
              {/* Columna Izquierda: Icono y Tiempo (Desktop) */}
              <div className="hidden md:flex flex-col items-center relative z-10">
                {/* Caja del Icono Premium */}
                <div className="w-24 h-24 rounded-3xl bg-white border border-neutral-200/80 shadow-xl shadow-sky-500/5 flex items-center justify-center group-hover:border-sky-300 group-hover:shadow-sky-500/20 group-hover:scale-105 transition-all duration-500">
                  <div className="w-10 h-10 text-sky-500 group-hover:text-sky-600 transition-colors">
                    {item.icon}
                  </div>
                </div>
                
                {/* Punto conector en la línea */}
                <div className="mt-4 w-3 h-3 rounded-full bg-white border-4 border-sky-500 shadow-md group-hover:scale-150 group-hover:bg-sky-500 transition-all duration-300" />
                
                {/* Hora */}
                <span className="mt-3 text-sm font-bold text-neutral-400 group-hover:text-sky-600 transition-colors tracking-widest">
                  {item.hora}
                </span>
              </div>

              {/* Columna Derecha: Contenido */}
              <div className="flex-1 bg-white/80 backdrop-blur-xl border border-neutral-200/60 rounded-3xl p-8 shadow-sm hover:shadow-2xl hover:shadow-sky-500/10 hover:border-sky-200 transition-all duration-500">
                
                {/* Header Mobile (Hora e Icono) */}
                <div className="md:hidden flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-sky-400 to-sky-600 text-white flex items-center justify-center shadow-lg shadow-sky-500/20">
                    <div className="w-6 h-6">{item.icon}</div>
                  </div>
                  <div>
                    <span className="text-xs font-bold text-sky-500 tracking-widest uppercase">{item.hora}</span>
                    <h3 className="text-xl font-bold text-neutral-900 leading-tight">{item.titulo}</h3>
                  </div>
                </div>

                {/* Header Desktop */}
                <div className="hidden md:flex items-start justify-between gap-4 mb-4">
                  <div>
                    <span className="text-xs font-bold text-sky-500 tracking-widest uppercase mb-1 block">
                      Paso {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="text-2xl font-bold text-neutral-900 leading-tight group-hover:text-neutral-800 transition-colors">
                      {item.titulo}
                    </h3>
                  </div>
                  {/* Badge de Duración */}
                  <div className="flex-shrink-0 px-4 py-1.5 rounded-full bg-sky-50 border border-sky-100 text-sky-600 text-xs font-bold tracking-wide">
                    {item.duration}
                  </div>
                </div>

                {/* Descripción */}
                <p className="text-neutral-600 leading-relaxed text-base">
                  {item.desc}
                </p>

                {/* Indicador de siguiente paso */}
                {index < 8 && (
                  <div className="mt-6 flex items-center gap-2 text-sky-500 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                    <div className="h-px w-8 bg-sky-300" />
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
            <span className="text-sky-500 font-semibold uppercase tracking-wider text-sm">Detalles</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">Qué Incluye la Excursión</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-sky-50 flex items-center justify-center">
                  <Icon.Check className="w-5 h-5 text-sky-600" />
                </div>
                <h3 className="text-2xl font-bold">Incluido</h3>
              </div>
              <ul className="space-y-3">
                {[
                  "Transporte ida y vuelta desde Marrakech",
                  "Guía local profesional en español",
                  "Almuerzo tradicional riffeño",
                  "Visita guiada a la medina azul",
                  "Recorrido por los miradores",
                  "Parada en Fez",
                  "Seguro de viaje",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-sky-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Icon.Check className="w-3.5 h-3.5 text-sky-600" />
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
                  "Entrada a la Kasbah (opcional)",
                  "Actividades opcionales",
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
<section className="relative py-28 overflow-hidden">
  {/* Fondo decorativo */}
  <div className="absolute inset-0 -z-10">
    <div className="absolute top-1/4 -left-20 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl" />
    <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
  </div>

  <div className="mx-auto max-w-7xl px-6">
    {/* Encabezado */}
    <div className="text-center mb-20">
      <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-500 font-semibold uppercase tracking-wider text-xs">
        <span className="w-1.5 h-1.5 rounded-full bg-sky-500 animate-pulse" />
        Preparativos
      </span>
      <h2 className="mt-5 text-4xl md:text-6xl font-bold tracking-tight bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-600 bg-clip-text text-transparent">
        Qué Llevar
      </h2>
      <p className="mt-4 text-neutral-500 max-w-xl mx-auto">
        Todo lo que necesitas para disfrutar al máximo de la experiencia.
      </p>
    </div>

    {/* Grid de items */}
    <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
      {[
        { icon: Icon.Shoe, item: "Calzado cómodo", desc: "Para caminar sin parar" },
        { icon: Icon.Jacket, item: "Chaqueta ligera", desc: "Las noches refrescan" },
        { icon: Icon.Camera, item: "Cámara fotográfica", desc: "Captura cada momento" },
        { icon: Icon.Wallet, item: "Dinero en efectivo", desc: "Para imprevistos" },
        { icon: Icon.Sun, item: "Gafas de sol", desc: "Protege tu mirada" },
        { icon: Icon.Droplet, item: "Botella de agua", desc: "Mantente hidratado" },
        { icon: Icon.Compass, item: "Protector solar", desc: "Cuida tu piel" },
        { icon: Icon.Sparkles, item: "Ropa cómoda", desc: "Muévete con libertad" },
      ].map((item, index) => (
        <div
          key={index}
          className="group relative"
        >
          {/* Borde gradiente animado */}
          <div className="absolute -inset-0.5 bg-gradient-to-br from-sky-500/0 via-sky-500/0 to-blue-500/0 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500 group-hover:duration-300" />

          <div className="relative h-full p-6 rounded-2xl bg-white/70 backdrop-blur-xl border border-neutral-200/60 hover:border-sky-500/30 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-sky-500/10">
            {/* Número de índice */}
            <span className="absolute top-4 right-4 text-xs font-mono text-neutral-300 group-hover:text-sky-500/60 transition-colors">
              {String(index + 1).padStart(2, "0")}
            </span>

            {/* Icono */}
            <div className="relative w-14 h-14 rounded-xl bg-gradient-to-br from-sky-500 to-blue-500 flex items-center justify-center mb-5 shadow-lg shadow-sky-500/20 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">
              <item.icon className="w-7 h-7 text-white" />
              <div className="absolute inset-0 rounded-xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>

            {/* Texto */}
            <h3 className="text-base md:text-lg font-bold text-neutral-900 mb-1 group-hover:text-neutral-900 transition-colors">
              {item.item}
            </h3>
            <p className="text-sm text-neutral-500 leading-relaxed">
              {item.desc}
            </p>

            {/* Flecha decorativa */}
            <div className="mt-4 flex items-center gap-2 text-sky-500 opacity-0 group-hover:opacity-100 translate-x-[-8px] group-hover:translate-x-0 transition-all duration-500">
              <span className="text-xs font-semibold uppercase tracking-wider">Listo</span>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </div>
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
            <span className="text-sky-500 font-semibold uppercase tracking-wider text-sm">Galería</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">Galería de Fotos</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              "/excursion/chefchaouen/chefchaouen0.webp",
              "/excursion/chefchaouen/chefchaouen2.webp",
              "/excursion/chefchaouen/chefchaouen3.webp",
              "/excursion/chefchaouen/chefchaouen99.webp",
            ].map((src, index) => (
              <div key={index} className="group relative h-64 rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500">
                <Image
                  src={src}
                  alt={`Chefchaouen ${index + 1}`}
                  fill
                  className="object-cover group-hover:scale-110 transition duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition" />
              </div>
            ))}
          </div>
        </div>
      </section>

     {/* ================= TESTIMONIOS ================= */}
<section className="py-24">
  <div className="mx-auto max-w-7xl px-6">
    <div className="text-center mb-16">
      <span className="text-blue-500 font-semibold uppercase tracking-wider text-sm">Opiniones</span>
      <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">Lo que dicen nuestros viajeros</h2>
    </div>

    {/* Grid de Testimonios - 6 reseñas Chefchaouen */}
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {[
        { 
          nombre: "Elena Morales", 
          pais: "España", 
          avatar: "EM",
          texto: "¡Chefchaouen es un sueño azul! Las calles pintadas de azul son mágicas y las fotos son increíbles. El ambiente es tranquilo y los habitantes muy acogedores. ¡Un verdadero paraíso para los fotógrafos!", 
          rating: 5,
          fecha: "Hace 2 semanas",
          destacado: true
        },
        { 
          nombre: "David Torres", 
          pais: "España", 
          avatar: "DT",
          texto: "¡La Perla Azul de Marruecos! Cada rincón es perfecto para fotos con esas preciosas paredes azules. La medina es encantadora y las vistas de las montañas son espectaculares. ¡Destino imprescindible!", 
          rating: 5,
          fecha: "Hace 1 mes",
          destacado: false
        },
        { 
          nombre: "Ana Fernández", 
          pais: "España", 
          avatar: "AF",
          texto: "¡La ciudad azul es espectacular! Perderse por sus callejones es una experiencia única. Los colores, la tranquilidad y la gente hacen de Chefchaouen un lugar mágico. Totalmente recomendable.", 
          rating: 5,
          fecha: "Hace 3 semanas",
          destacado: true
        },
        { 
          nombre: "Roberto Gil", 
          pais: "España", 
          avatar: "RG",
          texto: "¡Chefchaouen es increíble! Las calles azules son como un cuadro viviente. El ambiente es relajante y la ciudad vieja es fascinante. ¡He hecho las fotos más bonitas de mi vida!", 
          rating: 5,
          fecha: "Hace 1 semana",
          destacado: false
        },
        { 
          nombre: "Laura Vega", 
          pais: "España", 
          avatar: "LV",
          texto: "¡Ciudad azul absolutamente mágica! Los edificios pintados de azul son aún más bonitos en persona. El entorno montañoso es impresionante y la artesanía local es maravillosa. Perfecto para una escapada tranquila.", 
          rating: 5,
          fecha: "Hace 2 meses",
          destacado: true
        },
        { 
          nombre: "Fernando Ramos", 
          pais: "España", 
          avatar: "FR",
          texto: "¡Chefchaouen es la joya azul de Marruecos! La ciudad es mágica con sus callejones coloreados de azul. La tranquilidad y la belleza natural cautivan el corazón. Una experiencia inolvidable en el corazón de las montañas del Rif. ¡La recomiendo encarecidamente!", 
          rating: 5,
          fecha: "Hace 3 días",
          destacado: false
        },
      ].map((t, index) => (
        <div 
          key={index} 
          className={`group relative bg-white rounded-3xl transition-all duration-500 hover:-translate-y-2 ${
            t.destacado 
              ? 'p-8 shadow-xl border-2 border-blue-200' 
              : 'p-8 shadow-sm border border-gray-100 hover:shadow-2xl hover:border-blue-100'
          }`}
        >
          {/* Badge de destacado */}
          {t.destacado && (
            <div className="absolute -top-4 left-8">
              <span className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg flex items-center gap-1">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                Recomendado
              </span>
            </div>
          )}

          {/* Icono de comilla */}
          <div className="mb-6">
            <svg className="w-12 h-12 text-blue-200 group-hover:text-blue-300 transition-colors duration-300" viewBox="0 0 24 24" fill="currentColor">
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
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-400 via-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-blue-500/30 ring-4 ring-white group-hover:scale-110 transition-transform duration-300">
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
      <p className="text-gray-600 mb-6">¿Listo para perderte en las callejuelas azules de Chefchaouen?</p>
      <Link href="/contacto" className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-full shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 hover:-translate-y-1 transition-all duration-300">
        Descubre la Perla Azul
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </Link>
    </div>
  </div>
</section>

      {/* ================= PRECIOS ================= */}
      <section className="py-24 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16">
            <span className="text-sky-500 font-semibold uppercase tracking-wider text-sm">Tarifas</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">Precios y Opciones</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition">
              <h3 className="text-2xl font-bold mb-2">Individual</h3>
              <p className="text-gray-600 mb-6">Para viajeros solos</p>
              <div className="flex items-baseline gap-1 mb-2">
                <p className="text-5xl font-bold text-gray-900">85</p>
                <p className="text-xl text-gray-500">€</p>
              </div>
              <p className="text-gray-500 mb-6">por persona</p>
              <ul className="space-y-2 text-gray-700 mb-8">
                {["Grupo compartido", "Guía en español", "Almuerzo incluido"].map((l) => (
                  <li key={l} className="flex items-center gap-2">
                    <Icon.Check className="w-4 h-4 text-sky-600" />
                    <span>{l}</span>
                  </li>
                ))}
              </ul>
              <Link href="/contacto" className="block text-center bg-gray-900 text-white py-3 rounded-full font-semibold hover:bg-black transition">
                Reservar
              </Link>
            </div>

            <div className="relative bg-gradient-to-br from-sky-400 to-sky-600 p-8 rounded-3xl shadow-2xl shadow-sky-500/30 md:scale-105">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white text-sky-600 text-xs font-bold px-4 py-1.5 rounded-full shadow">
                MÁS POPULAR
              </div>
              <h3 className="text-2xl font-bold mb-2 text-white">Pareja</h3>
              <p className="text-sky-100 mb-6">Para 2 personas</p>
              <div className="flex items-baseline gap-1 mb-2">
                <p className="text-5xl font-bold text-white">160</p>
                <p className="text-xl text-sky-100">€</p>
              </div>
              <p className="text-sky-100 mb-6">por pareja</p>
              <ul className="space-y-2 text-white mb-8">
                {["Todo lo del individual", "Ahorra 10€", "Atención personalizada"].map((l) => (
                  <li key={l} className="flex items-center gap-2">
                    <Icon.Check className="w-4 h-4 text-white" />
                    <span>{l}</span>
                  </li>
                ))}
              </ul>
              <Link href="/contacto" className="block text-center bg-white text-sky-600 py-3 rounded-full font-bold hover:bg-gray-100 transition">
                Reservar
              </Link>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition">
              <h3 className="text-2xl font-bold mb-2">Privado</h3>
              <p className="text-gray-600 mb-6">Tour exclusivo</p>
              <div className="flex items-baseline gap-1 mb-2">
                <p className="text-5xl font-bold text-gray-900">280</p>
                <p className="text-xl text-gray-500">€</p>
              </div>
              <p className="text-gray-500 mb-6">hasta 6 personas</p>
              <ul className="space-y-2 text-gray-700 mb-8">
                {["Vehículo privado", "Horario flexible", "Itinerario personalizable"].map((l) => (
                  <li key={l} className="flex items-center gap-2">
                    <Icon.Check className="w-4 h-4 text-sky-600" />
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
<section className="relative py-28 overflow-hidden bg-gradient-to-b from-white to-sky-50/30">
  {/* Fondos decorativos difuminados */}
  <div className="absolute inset-0 -z-10">
    <div className="absolute top-1/4 -left-20 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl" />
    <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
  </div>

  <div className="mx-auto max-w-4xl px-6">
    {/* Encabezado Pro */}
    <div className="text-center mb-20">
      <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-500 font-semibold uppercase tracking-wider text-xs backdrop-blur-sm">
        <span className="w-1.5 h-1.5 rounded-full bg-sky-500 animate-pulse" />
        Dudas
      </span>
      <h2 className="mt-6 text-4xl md:text-6xl font-bold tracking-tight bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-600 bg-clip-text text-transparent">
        Preguntas Frecuentes
      </h2>
      <p className="mt-5 text-lg text-neutral-500 max-w-2xl mx-auto leading-relaxed">
        Resolvemos todas tus dudas para que disfrutes de la experiencia sin preocupaciones.
      </p>
    </div>

    {/* Lista de FAQs */}
    <div className="space-y-4">
      {[
        { q: "¿Es muy largo el viaje desde Marrakech?", a: "El viaje dura aproximadamente 5-6 horas de ida. Es un día largo pero el trayecto es espectacular, atravesando paisajes increíbles. Ofrecemos paradas para descansar y tomar fotos." },
        { q: "¿Por qué Chefchaouen es azul?", a: "La tradición de pintar las casas de azul fue introducida por la comunidad judía en los años 30. El azul simboliza el cielo y la espiritualidad. Hoy es el sello identificador de la ciudad y atrae a visitantes de todo el mundo." },
        { q: "¿Es seguro caminar por la medina?", a: "Sí, Chefchaouen es una de las ciudades más seguras de Marruecos. Su ambiente es tranquilo y los habitantes son muy acogedores. Con el guía local, podrás explorar con total tranquilidad." },
        { q: "¿Puedo ir con niños?", a: "Sí, la excursión es apta para niños. Es una experiencia mágica para toda la familia. Las calles son peatonales y el ambiente es muy tranquilo." },
        { q: "¿Qué pasa si llueve?", a: "La excursión se realiza incluso con lluvia ligera. De hecho, Chefchaouen con lluvia tiene un encanto especial. En caso de condiciones extremas, ofrecemos cambio de fecha o reembolso." },
        { q: "¿Hay opciones vegetarianas en el almuerzo?", a: "Sí, ofrecemos opciones vegetarianas y veganas. Por favor, indícanos tus preferencias alimentarias al reservar." },
        { q: "¿Cuál es la política de cancelación?", a: "Cancelación gratuita hasta 24 horas antes. Cancelaciones posteriores tienen un cargo del 50%." },
        { q: "¿Merece la pena el viaje largo?", a: "Absolutamente. Chefchaouen es una de las ciudades más fotografiadas del mundo. La experiencia de caminar por sus calles azules es única e inolvidable. El viaje forma parte de la aventura." },
      ].map((faq, index) => (
        <details
          key={index}
          className="group bg-white/70 backdrop-blur-xl border border-neutral-200/60 rounded-2xl hover:border-sky-500/30 hover:shadow-lg hover:shadow-sky-500/5 transition-all duration-300 overflow-hidden"
        >
          {/* Pregunta (Summary) */}
          <summary className="flex justify-between items-center p-6 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
            <div className="flex items-center gap-4">
              {/* Número de índice */}
              <span className="text-xs font-mono text-neutral-300 group-hover:text-sky-500/60 transition-colors">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="font-bold text-base md:text-lg text-neutral-900 pr-4">
                {faq.q}
              </span>
            </div>

            {/* Botón Chevron SVG */}
            <div className="w-10 h-10 rounded-full bg-sky-50 flex items-center justify-center flex-shrink-0 group-open:bg-gradient-to-br group-open:from-sky-500 group-open:to-blue-500 group-open:shadow-lg group-open:shadow-sky-500/25 transition-all duration-300">
              <svg
                className="w-5 h-5 text-sky-500 group-open:text-white group-open:rotate-180 transition-transform duration-500"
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
                <div className="pl-12 border-l-2 border-sky-100 group-open:border-sky-500/30 transition-colors duration-300">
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

          <span className="text-sky-500 font-semibold uppercase tracking-wider text-sm">Esenciales</span>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">Lo más destacado</h2>

          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">

            {[
              { icon: Icon.Palette, title: "Ciudad azul" },
              { icon: Icon.Mountain, title: "Montañas del Rif" },
              { icon: Icon.Sparkles, title: "Calles mágicas" },
              { icon: Icon.Camera, title: "Fotografía" },
              { icon: Icon.User, title: "Cultura bereber" },
              { icon: Icon.Wind, title: "Ambiente tranquilo" },
              { icon: Icon.Eye, title: "Miradores" },
              { icon: Icon.Heart, title: "Experiencia única" },
            ].map((item) => (
              <div key={item.title} className="group p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg hover:border-sky-200 hover:-translate-y-1 transition-all duration-300">
                <div className="w-12 h-12 mx-auto rounded-xl bg-sky-50 flex items-center justify-center mb-3 group-hover:bg-sky-500 transition">
                  <item.icon className="w-6 h-6 text-sky-500 group-hover:text-white transition" />
                </div>
                <p className="font-semibold text-gray-800">{item.title}</p>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="relative py-28">
        <Image
          src="/excursion/chefchaouen/chefchaouen.jpeg"
          alt=""
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/60 to-black/80" />

        <div className="relative text-center text-white max-w-3xl mx-auto px-6">

          <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
            Reserva tu viaje a <span className="bg-gradient-to-r from-sky-300 to-cyan-200 bg-clip-text text-transparent">Chefchaouen</span>
          </h2>

          <p className="mt-6 text-lg md:text-xl text-gray-200 leading-relaxed">
            Vive la magia de la ciudad azul en Marruecos.
          </p>

          <Link
            href="/contacto"
            className="mt-10 inline-flex items-center gap-2 bg-sky-500 px-10 py-5 rounded-full font-bold shadow-lg shadow-sky-500/40 hover:bg-sky-600 hover:shadow-sky-500/60 transition"
          >
            Reservar ahora
            <Icon.ArrowRight className="w-5 h-5" />
          </Link>

        </div>
      </section>

    </main>
  );
}