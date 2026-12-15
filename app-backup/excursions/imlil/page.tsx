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
  Castle: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="M2 20V8l2-2V4h2v2h4V4h2v2h4V4h2v2l2 2v12H2z" />
      <path d="M6 20v-4h4v4" />
      <path d="M14 20v-4h4v4" />
      <path d="M10 12h4" />
    </svg>
  ),
  Film: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18" />
      <line x1="7" y1="2" x2="7" y2="22" />
      <line x1="17" y1="2" x2="17" y2="22" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <line x1="2" y1="7" x2="7" y2="7" />
      <line x1="2" y1="17" x2="7" y2="17" />
      <line x1="17" y1="17" x2="22" y2="17" />
      <line x1="17" y1="7" x2="22" y2="7" />
    </svg>
  ),
  Camera: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
      <circle cx="12" cy="13" r="3" />
    </svg>
  ),
  Wind: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2" />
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
  ArrowRight: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="M5 12h14M13 5l7 7-7 7" />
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
  Sun: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  ),
  Eye: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
  Utensils: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
      <path d="M7 2v20" />
      <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
    </svg>
  ),
  Book: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
  ),
  Bus: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="M8 6v6" />
      <path d="M16 6v6" />
      <path d="M2 12h20" />
      <path d="M4 18V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12" />
      <path d="M2 12v4a2 2 0 0 0 2 2h2" />
      <path d="M20 12v4a2 2 0 0 1-2 2h-2" />
      <circle cx="7" cy="18" r="2" />
      <circle cx="17" cy="18" r="2" />
    </svg>
  ),
  Music: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="M9 18V5l12-2v13" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="18" cy="16" r="3" />
    </svg>
  ),
  Mountain: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="m3 17 5-5 5 5 5-5 5 5" />
      <path d="M19 17v-4a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v4" />
    </svg>
  ),
};

export default function ImlilPage() {
  return (
    <main className="bg-white text-gray-900 antialiased">

      {/* ================= HERO ================= */}
      <section className="relative h-screen overflow-hidden">
        <Image
          src="/excursion/imlil/imlila.webp"
          alt="Imlil Atlas Mountains"
          fill
          priority
          className="object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/20" />

        <div className="absolute inset-0 flex items-start">
          <div className="mx-auto w-full max-w-7xl px-6 pt-52">

            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-2 text-sm font-medium text-white">
              <Icon.Mountain className="w-4 h-4 text-teal-400" />
              Puerta de los Atlas · Ruta de Toubkal
            </span>

            <h1 className="mt-6 text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.05]">
              Imlil<span className="bg-gradient-to-r from-teal-400 to-cyan-300 bg-clip-text text-transparent"> </span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg md:text-xl text-gray-200 leading-relaxed">
              Descubre el encanto de la montaña marroquí. Explora el pueblo bereber de Imlil, 
              camina entre valles verdes, contempla las cascadas y disfruta de vistas panorámicas 
              de las montañas del Atlas desde este refugio natural.
            </p>

            <div className="mt-10 flex gap-4 flex-wrap">
              <Link
                href="/contacto"
                className="group inline-flex items-center gap-2 rounded-full bg-teal-600 px-8 py-4 font-semibold text-white shadow-lg shadow-teal-600/30 hover:bg-teal-700 hover:shadow-teal-600/50 transition"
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
            { t: "08:00", s: "Salida", icon: Icon.Sun },
            { t: "35km", s: "Desde Marrakech", icon: Icon.MapPin },
            { t: "4.8", s: "Valoración", icon: Icon.Award },
          ].map((i) => (
            <div key={i.t} className="group relative rounded-2xl bg-white border border-gray-100 p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-teal-50 flex items-center justify-center mb-4 group-hover:bg-teal-600 transition">
                <i.icon className="w-6 h-6 text-teal-600 group-hover:text-white transition" />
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
            <span className="text-teal-600 font-semibold uppercase tracking-wider text-sm">Sobre el destino</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">
              Descubre Imlil
            </h2>

            <p className="mt-6 text-lg text-gray-600 leading-8">
              Imlil, situado a 1,800 metros de altitud en el corazón del Parque Nacional Toubkal, 
              es un auténtico refugio de montaña. Este pequeño pueblo bereber, rodeado de valles verdes 
              y cascadas, ofrece una experiencia de inmersión en la naturaleza lejos del bullicio de las ciudades.
            </p>

            <p className="mt-4 text-lg text-gray-600 leading-8">
              Durante tu visita, caminarás por senderos tradicionales, descubrirás la cultura bereber, 
              disfrutarás de vistas panorámicas de las montañas del Atlas y podrás visitar las impresionantes 
              cascadas de Imlil. Es un destino ideal para amantes de la naturaleza y los senderismo.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                "Transporte ida y vuelta",
                "Guía local bereber",
                "Caminata por valles verdes",
                "Visita a cascadas",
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
              src="/excursion/imlil/imlil4.webp"
              alt="Imlil panoramic view"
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
            <span className="text-teal-600 font-semibold uppercase tracking-wider text-sm">Un refugio en las montañas</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">Naturaleza, Cultura y Aventura</h2>
            <p className="mt-6 text-lg text-gray-600 leading-8">
              Imlil es el punto de partida ideal para explorar las montañas del Atlas. 
              Un lugar donde la naturaleza y la cultura bereber se funden en armonía.
            </p>
          </div>

          <div className="mt-16 grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Icon.Mountain,
                title: "Valle del Imlil",
                text: "Un valle exuberante rodeado de montañas, con ríos cristalinos y campos de cultivo que te harán sentir en contacto con la naturaleza. Senderos tradicionales te guiarán a través de este paisaje idílico.",
              },
              {
                icon: Icon.Compass,
                title: "Cascadas de Imlil",
                text: "Las cascadas son el corazón del valle. La caminata hasta ellas es una experiencia inolvidable, con oportunidades para refrescarse en las aguas frías y disfrutar de vistas panorámicas de las montañas.",
              },
              {
                icon: Icon.Eye,
                title: "Cultura Bereber",
                text: "Imlil es un pueblo bereber auténtico. Conocerás a la comunidad local, aprenderás sobre sus tradiciones y podrás probar la auténtica cocina bereber en un entorno natural y acogedor.",
              },
            ].map((item) => (
              <div key={item.title} className="group relative bg-white border border-gray-100 p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center mb-6 group-hover:scale-110 transition">
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= EXPERIENCIA DETALLADA ================= */}
      <section className="py-24 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-14 items-center">

          <div className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl order-2 lg:order-1">
            <Image
              src="/excursion/imlil/imlily.webp"
              alt="Experiencia en Imlil"
              fill
              className="object-cover"
            />
          </div>

          <div className="order-1 lg:order-2">
            <span className="text-teal-600 font-semibold uppercase tracking-wider text-sm">La Experiencia</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">
              Senderismo y Naturaleza
            </h2>

            <p className="mt-6 text-lg text-gray-600 leading-8">
              El viaje comienza con una conducción de 1.5 horas desde Marrakech hacia el norte, 
              cruzando los valles verdes del Atlas. Al llegar a Imlil, te sumergirás en la naturaleza 
              con una caminata guiada a través de senderos tradicionales.
            </p>

            <p className="mt-4 text-lg text-gray-600 leading-8">
              Recorrerás el valle, visitarás las cascadas, disfrutarás de vistas panorámicas de las montañas 
              y aprenderás sobre la cultura bereber con tu guía local. La caminata es accesible para 
              la mayoría de los niveles de forma física y se adapta a tu ritmo.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                { v: "1 Día", l: "Duración total" },
                { v: "35km", l: "Desde Marrakech" },
                { v: "1.800m", l: "Altitud" },
                { v: "Todo año", l: "Disponible" },
              ].map((s) => (
                <div key={s.l} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition">
                  <p className="text-2xl font-bold text-teal-600">{s.v}</p>
                  <p className="text-gray-600 text-sm mt-1">{s.l}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* ================= ITINERARIO DETALLADO ================= */}
      <section className="relative py-28 overflow-hidden bg-gradient-to-b from-white to-teal-50/30">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/4 -left-20 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
        </div>

        <div className="mx-auto max-w-5xl px-6">
          <div className="text-center mb-24">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-600 font-semibold uppercase tracking-wider text-xs backdrop-blur-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-pulse" />
              Paso a paso
            </span>
            <h2 className="mt-6 text-4xl md:text-6xl font-bold tracking-tight bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-600 bg-clip-text text-transparent">
              Itinerario del Día
            </h2>
            <p className="mt-5 text-lg text-neutral-500 max-w-2xl mx-auto leading-relaxed">
              Un día completo explorando las montañas del Atlas y el pueblo bereber de Imlil.
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-8 md:left-12 top-0 bottom-0 w-px bg-gradient-to-b from-teal-500 via-teal-200 to-transparent hidden md:block" />
            <div className="absolute left-8 md:left-12 top-0 w-px h-24 bg-teal-500 blur-[2px] hidden md:block" />

            <div className="space-y-10">
              {[
                {
                  hora: "08:00",
                  titulo: "Salida desde Marrakech",
                  desc: "Te recogemos en tu hotel o riad. Comenzamos el viaje hacia el norte cruzando los valles verdes del Atlas, con paradas para disfrutar de las vistas panorámicas.",
                  duration: "Inicio del viaje",
                  icon: <Icon.Bus className="w-10 h-10" />
                },
                {
                  hora: "09:30",
                  titulo: "Llegada a Imlil",
                  desc: "Llegamos al pueblo bereber de Imlil, a 1.800 metros de altitud. Te presentamos a tu guía local bereber que te acompañará durante toda la caminata.",
                  duration: "Bienvenida",
                  icon: <Icon.Eye className="w-10 h-10" />
                },
                {
                  hora: "10:00",
                  titulo: "Caminata por el valle",
                  desc: "Comenzamos nuestra caminata por los senderos tradicionales, rodeados de campos de cultivo, ríos cristalinos y montañas del Atlas. Aprenderás sobre la flora y fauna local.",
                  duration: "1.5h de senderismo",
                  icon: <Icon.Mountain className="w-10 h-10" />
                },
                {
                  hora: "11:30",
                  titulo: "Visita a las cascadas",
                  desc: "Llegamos a las impresionantes cascadas de Imlil. Disfrutamos del paisaje, nos refrescamos en las aguas frías y tomamos fotos en este entorno mágico.",
                  duration: "45 min de visita",
                  icon: <Icon.Droplet className="w-10 h-10" />
                },
                {
                  hora: "12:15",
                  titulo: "Almuerzo bereber",
                  desc: "Disfrutamos de un almuerzo tradicional bereber en un refugio local, preparado con productos frescos de la región. Aprenderás sobre las tradiciones culinarias bereberes.",
                  duration: "1h de almuerzo",
                  icon: <Icon.Utensils className="w-10 h-10" />
                },
                {
                  hora: "13:15",
                  titulo: "Exploración del pueblo",
                  desc: "Recorremos el pueblo bereber de Imlil, visitamos casas tradicionales, aprendemos sobre la cultura local y conocemos a los habitantes del lugar.",
                  duration: "1h de exploración",
                  icon: <Icon.Compass className="w-10 h-10" />
                },
                {
                  hora: "14:15",
                  titulo: "Tiempo libre y regreso",
                  desc: "Tiempo libre para caminar por el pueblo, comprar recuerdos artesanales o descansar antes de emprender el viaje de regreso a Marrakech.",
                  duration: "Regreso aprox. 17:00",
                  icon: <Icon.Camera className="w-10 h-10" />
                },
              ].map((item, index) => (
                <div key={index} className="group relative">
                  <div className="absolute -inset-1 bg-gradient-to-r from-teal-500/0 via-teal-500/10 to-cyan-500/0 rounded-[2rem] blur-xl opacity-0 group-hover:opacity-100 transition duration-700 ease-out" />

                  <div className="relative flex flex-col md:flex-row gap-6 md:gap-10">

                    <div className="hidden md:flex flex-col items-center relative z-10">
                      <div className="w-24 h-24 rounded-3xl bg-white border border-neutral-200/80 shadow-xl shadow-teal-500/5 flex items-center justify-center group-hover:border-teal-300 group-hover:shadow-teal-500/20 group-hover:scale-105 transition-all duration-500">
                        <div className="w-10 h-10 text-teal-600 group-hover:text-teal-700 transition-colors">
                          {item.icon}
                        </div>
                      </div>

                      <div className="mt-4 w-3 h-3 rounded-full bg-white border-4 border-teal-600 shadow-md group-hover:scale-150 group-hover:bg-teal-600 transition-all duration-300" />

                      <span className="mt-3 text-sm font-bold text-neutral-400 group-hover:text-teal-600 transition-colors tracking-widest">
                        {item.hora}
                      </span>
                    </div>

                    <div className="flex-1 bg-white/80 backdrop-blur-xl border border-neutral-200/60 rounded-3xl p-8 shadow-sm hover:shadow-2xl hover:shadow-teal-500/10 hover:border-teal-200 transition-all duration-500">

                      <div className="md:hidden flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-500 text-white flex items-center justify-center shadow-lg shadow-teal-500/20">
                          <div className="w-6 h-6">{item.icon}</div>
                        </div>
                        <div>
                          <span className="text-xs font-bold text-teal-600 tracking-widest uppercase">{item.hora}</span>
                          <h3 className="text-xl font-bold text-neutral-900 leading-tight">{item.titulo}</h3>
                        </div>
                      </div>

                      <div className="hidden md:flex items-start justify-between gap-4 mb-4">
                        <div>
                          <span className="text-xs font-bold text-teal-600 tracking-widest uppercase mb-1 block">
                            Paso {String(index + 1).padStart(2, '0')}
                          </span>
                          <h3 className="text-2xl font-bold text-neutral-900 leading-tight group-hover:text-neutral-800 transition-colors">
                            {item.titulo}
                          </h3>
                        </div>
                        <div className="flex-shrink-0 px-4 py-1.5 rounded-full bg-teal-50 border border-teal-100 text-teal-600 text-xs font-bold tracking-wide">
                          {item.duration}
                        </div>
                      </div>

                      <p className="text-neutral-600 leading-relaxed text-base">
                        {item.desc}
                      </p>

                      {index < 6 && (
                        <div className="mt-6 flex items-center gap-2 text-teal-600 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                          <div className="h-px w-8 bg-teal-300" />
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
            <span className="text-teal-600 font-semibold uppercase tracking-wider text-sm">Detalles</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">Qué Incluye la Experiencia</h2>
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
                  "Vehículo privado con aire acondicionado",
                  "Guía local bereber de habla hispana",
                  "Caminata guiada por valles verdes",
                  "Visita a las cascadas",
                  "Almuerzo tradicional bereber",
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
                <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center">
                  <Icon.Alert className="w-5 h-5 text-teal-600" />
                </div>
                <h3 className="text-2xl font-bold">No incluido</h3>
              </div>
              <ul className="space-y-3">
                {[
                  "Bebidas durante la caminata",
                  "Propinas (opcionales)",
                  "Bebidas y extras no mencionados",
                  "Compras personales y recuerdos",
                  "Actividades adicionales (si se desea)",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-teal-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Icon.Dot className="w-3 h-3 text-teal-500" />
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
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/4 -left-20 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
        </div>

        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-600 font-semibold uppercase tracking-wider text-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-pulse" />
              Preparativos
            </span>
            <h2 className="mt-5 text-4xl md:text-6xl font-bold tracking-tight bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-600 bg-clip-text text-transparent">
              Qué Llevar
            </h2>
            <p className="mt-4 text-neutral-500 max-w-xl mx-auto">
              Todo lo que necesitas para disfrutar al máximo de tu experiencia en las montañas.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {[
              { icon: Icon.Shoe, item: "Zapatos de senderismo" },
              { icon: Icon.Sun, item: "Gafas de sol" },
              { icon: Icon.Camera, item: "Cámara fotográfica" },
              { icon: Icon.Wallet, item: "Dinero en efectivo" },
              { icon: Icon.Droplet, item: "Botella de agua" },
              { icon: Icon.Jacket, item: "Chaqueta impermeable" },
              { icon: Icon.Sparkles, item: "Gorra o sombrero" },
              { icon: Icon.Compass, item: "Mochila pequeña" },
            ].map((item, index) => (
              <div key={index} className="group relative">
                <div className="absolute -inset-0.5 bg-gradient-to-br from-teal-500/0 via-teal-500/0 to-cyan-500/0 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500 group-hover:duration-300" />

                <div className="relative h-full p-6 rounded-2xl bg-white/70 backdrop-blur-xl border border-neutral-200/60 hover:border-teal-500/30 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-teal-500/10">
                  <span className="absolute top-4 right-4 text-xs font-mono text-neutral-300 group-hover:text-teal-500/60 transition-colors">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="relative w-14 h-14 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center mb-5 shadow-lg shadow-teal-500/20 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">
                    <item.icon className="w-7 h-7 text-white" />
                    <div className="absolute inset-0 rounded-xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>

                  <h3 className="text-base md:text-lg font-bold text-neutral-900 mb-1 group-hover:text-neutral-900 transition-colors">
                    {item.item}
                  </h3>

                  <div className="mt-4 flex items-center gap-2 text-teal-600 opacity-0 group-hover:opacity-100 translate-x-[-8px] group-hover:translate-x-0 transition-all duration-500">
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
            <span className="text-teal-600 font-semibold uppercase tracking-wider text-sm">Galería</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">Galería de Fotos</h2>
          </div>

<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              "/excursion/imlil/imlil1.webp",
              "/excursion/imlil/imlil2.webp",
              "/excursion/imlil/imlil3.webp",
              "/excursion/imlil/imlil4.webp",
              "/excursion/imlil/imlil5.webp",
              "/excursion/imlil/imlil6.webp",
              "/excursion/imlil/imlil7.webp",
              "/excursion/imlil/imlil8.webp",
            ].map((src, index) => (
              <div key={index} className="group relative h-64 rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500">
                <Image
                  src={src}
                  alt={`Imlil ${index + 1}`}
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
      <section className="py-32 bg-gradient-to-b from-gray-50 via-white to-teal-50/50 relative overflow-hidden">
        <div className="absolute top-20 left-0 w-72 h-72 bg-teal-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute top-40 right-0 w-96 h-96 bg-cyan-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse delay-1000"></div>
        <div className="absolute -bottom-8 left-1/2 w-96 h-96 bg-emerald-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse delay-2000"></div>

        <div className="mx-auto max-w-7xl px-6 relative z-10">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-md border border-teal-100 mb-6">
              <span className="flex h-2 w-2 rounded-full bg-teal-500 animate-pulse"></span>
              <span className="text-teal-600 font-semibold uppercase tracking-wider text-xs">Testimonios Verificados</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-bold tracking-tight text-gray-900 mb-6">
              Lo que dicen nuestros{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-500 via-cyan-500 to-emerald-500">
                viajeros
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Experiencias reales de personas que han disfrutado de las montañas del Atlas con nosotros.
            </p>

            <div className="mt-10 flex justify-center gap-8 md:gap-16">
              <div className="text-center">
                <div className="text-4xl font-bold text-gray-900">2,400+</div>
                <div className="text-sm text-gray-500 mt-1">Viajeros felices</div>
              </div>
              <div className="w-px bg-gray-300"></div>
              <div className="text-center">
                <div className="text-4xl font-bold text-gray-900">4.8/5</div>
                <div className="text-sm text-gray-500 mt-1">Valoración media</div>
              </div>
              <div className="w-px bg-gray-300"></div>
              <div className="text-center">
                <div className="text-4xl font-bold text-gray-900">97%</div>
                <div className="text-sm text-gray-500 mt-1">Recomendaciones</div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
    {[
  { 
    nombre: "Lorena Hidalgo", 
    pais: "España", 
    avatar: "LH",
    texto: "Imlil es un oasis de tranquilidad en el Alto Atlas. La caminata entre nogales hasta la cascada es preciosa y las vistas del valle, impresionantes. El té bereber con vistas a las montañas, inolvidable.", 
    rating: 5,
    fecha: "Hace 2 semanas",
    destacado: true
  },
  { 
    nombre: "Pedro Zamora", 
    pais: "España", 
    avatar: "PZ",
    texto: "Perfecta para escapar del calor de Marrakech. El pueblo es auténtico, la gente amable y el paseo hasta Sidi Chamharouch, espectacular. Una experiencia de montaña de verdad.", 
    rating: 5,
    fecha: "Hace 1 mes",
    destacado: false
  },
  { 
    nombre: "Cristina Ferrer", 
    pais: "España", 
    avatar: "CF",
    texto: "Hicimos la ruta con guía local y fue acertadísimo: nos enseñó las aldeas bereberes, los cultivos en terrazas y la vida del Atlas. El almuerzo casero en una casa tradicional, delicioso.", 
    rating: 5,
    fecha: "Hace 3 semanas",
    destacado: true
  },
  { 
    nombre: "Samuel Tapia", 
    pais: "España", 
    avatar: "ST",
    texto: "Un paisaje de postal con el Toubkal de fondo. El aire fresco, el sonido del río y la hospitalidad bereber hacen de Imlil una excursión redonda. Muy recomendable para amantes del senderismo.", 
    rating: 5,
    fecha: "Hace 1 semana",
    destacado: false
  },
  { 
    nombre: "Ángela Valverde", 
    pais: "España", 
    avatar: "AV",
    texto: "Imlil me enamoró. Las calles empinadas del pueblo, los huertos de nogales y las vistas desde la terraza del café son una pasada. Se nota que el turismo aquí es respetuoso y auténtico.", 
    rating: 5,
    fecha: "Hace 2 meses",
    destacado: true
  },
  { 
    nombre: "Joaquín Navas", 
    pais: "España", 
    avatar: "JN",
    texto: "Fuimos con niños y disfrutaron muchísimo del paseo en mula y de la cascada. Es una excursión sencilla, bonita y muy bien organizada. Ideal para conocer el Atlas en un día.", 
    rating: 5,
    fecha: "Hace 3 días",
    destacado: false
  }
].map((t, index) => (
              <div
                key={index}
                className={`group relative bg-white rounded-3xl transition-all duration-500 hover:-translate-y-2 ${
                  t.destacado
                    ? 'p-8 shadow-xl border-2 border-teal-200 lg:col-span-1'
                    : 'p-8 shadow-sm border border-gray-100 hover:shadow-2xl hover:border-teal-100'
                }`}
              >
                {t.destacado && (
                  <div className="absolute -top-4 left-8">
                    <span className="bg-gradient-to-r from-teal-500 to-cyan-500 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg flex items-center gap-1">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      Recomendado
                    </span>
                  </div>
                )}

                <div className="mb-6">
                  <svg className="w-12 h-12 text-teal-200 group-hover:text-teal-300 transition-colors duration-300" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                </div>

                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className={`w-5 h-5 ${i < t.rating ? 'text-teal-400' : 'text-gray-200'}`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                <p className="text-gray-700 leading-relaxed mb-6 text-base line-clamp-4">
                  &quot;{t.texto}&quot;
                </p>

                <div className="flex items-center gap-2 text-sm text-gray-400 mb-6">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  {t.fecha}
                </div>

                <div className="border-t border-gray-100 pt-6 flex items-center gap-4">
                  <div className="relative">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-teal-400 via-teal-500 to-cyan-500 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-teal-500/30 ring-4 ring-white group-hover:scale-110 transition-transform duration-300">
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

          <div className="mt-16 text-center">
            <p className="text-gray-600 mb-6">¿Listo para vivir tu propia aventura en las montañas?</p>
            <button className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-semibold rounded-full shadow-lg shadow-teal-500/30 hover:shadow-xl hover:shadow-teal-500/40 hover:-translate-y-1 transition-all duration-300">
              Reserva tu experiencia
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* ================= PRECIOS ================= */}
      <section className="py-24 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16">
            <span className="text-teal-600 font-semibold uppercase tracking-wider text-sm">Tarifas</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">Precios y Opciones</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition">
              <h3 className="text-2xl font-bold mb-2">Individual</h3>
              <p className="text-gray-600 mb-6">Para viajeros solos</p>
              <div className="flex items-baseline gap-1 mb-2">
                <p className="text-5xl font-bold text-gray-900">55</p>
                <p className="text-xl text-gray-500">€</p>
              </div>
              <p className="text-gray-500 mb-6">por persona</p>
              <ul className="space-y-2 text-gray-700 mb-8">
                {["Grupo compartido", "Guía local bereber", "Almuerzo incluido"].map((l) => (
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

            <div className="relative bg-gradient-to-br from-teal-500 to-cyan-500 p-8 rounded-3xl shadow-2xl shadow-teal-500/30 md:scale-105">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white text-teal-600 text-xs font-bold px-4 py-1.5 rounded-full shadow">
                MÁS POPULAR
              </div>
              <h3 className="text-2xl font-bold mb-2 text-white">Pareja</h3>
              <p className="text-teal-100 mb-6">Para 2 personas</p>
              <div className="flex items-baseline gap-1 mb-2">
                <p className="text-5xl font-bold text-white">95</p>
                <p className="text-xl text-teal-100">€</p>
              </div>
              <p className="text-teal-100 mb-6">por pareja</p>
              <ul className="space-y-2 text-white mb-8">
                {["Todo lo del individual", "Ahorra 15€", "Atención personalizada"].map((l) => (
                  <li key={l} className="flex items-center gap-2">
                    <Icon.Check className="w-4 h-4 text-white" />
                    <span>{l}</span>
                  </li>
                ))}
              </ul>
              <Link href="/contacto" className="block text-center bg-white text-teal-600 py-3 rounded-full font-bold hover:bg-gray-100 transition">
                Reservar
              </Link>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition">
              <h3 className="text-2xl font-bold mb-2">Privado</h3>
              <p className="text-gray-600 mb-6">Experiencia exclusiva</p>
              <div className="flex items-baseline gap-1 mb-2">
                <p className="text-5xl font-bold text-gray-900">160</p>
                <p className="text-xl text-gray-500">€</p>
              </div>
              <p className="text-gray-500 mb-6">hasta 6 personas</p>
              <ul className="space-y-2 text-gray-700 mb-8">
                {["Vehículo privado", "Horario flexible", "Guía privado"].map((l) => (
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
      <section className="relative py-28 overflow-hidden bg-gradient-to-b from-white to-teal-50/30">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-teal-500/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-3xl" />
        </div>

        <div className="mx-auto max-w-4xl px-6">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-600 font-semibold uppercase tracking-wider text-xs backdrop-blur-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-pulse" />
              Centro de Ayuda
            </span>
            <h2 className="mt-6 text-4xl md:text-6xl font-bold tracking-tight bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-600 bg-clip-text text-transparent">
              Preguntas Frecuentes
            </h2>
            <p className="mt-5 text-lg text-neutral-500 max-w-2xl mx-auto leading-relaxed">
              Resolvemos todas tus dudas para que solo te preocupes de disfrutar de las montañas.
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "¿Es necesario tener experiencia de senderismo?",
                a: "No, la caminata es accesible para la mayoría de los niveles de forma física. Es una ruta suave y bien marcada, con paradas regulares. Nuestro guía te acompañará en todo momento y adaptará el ritmo a tu comodidad."
              },
              {
                q: "¿Qué ropa debo llevar?",
                a: "Recomendamos ropa cómoda y transpirable, calzado de senderismo, chaqueta impermeable (especialmente en invierno), gorra o sombrero y gafas de sol. En verano, las temperaturas son agradables, pero en invierno pueden bajar por debajo de 0°C en las montañas."
              },
              {
                q: "¿Hay duchas o baños en Imlil?",
                a: "No hay instalaciones de ducha en el pueblo, pero el viaje es de un día. En el recorrido, te ofreceremos agua para refrescarte. Si deseas una experiencia de más días, hay opciones de alojamiento con duchas en el pueblo."
              },
              {
                q: "¿Es seguro caminar en las montañas?",
                a: "Sí, es totalmente seguro. Nuestro guía local bereber conoce perfectamente los senderos y te acompañará en todo momento. Además, el recorrido es de ida y vuelta por el mismo sendero, sin desvíos peligrosos."
              },
              {
                q: "¿Puedo ir con niños?",
                a: "Sí, es una excursión apta para familias. Los niños suelen disfrutar mucho de la caminata y las cascadas. Solo ten en cuenta que el trayecto en coche dura 1.5 horas y la caminata es de aproximadamente 3 horas."
              },
              {
                q: "¿Cuál es la mejor época para visitar Imlil?",
                a: "La mejor época es de marzo a octubre, cuando las montañas están libres de nieve y las temperaturas son agradables. En invierno, es posible visitar pero hay que tener en cuenta que puede haber nieve y las temperaturas pueden ser bajas."
              },
              {
                q: "¿Cuál es la política de cancelación?",
                a: "Cancelación gratuita hasta 24 horas antes. Cancelaciones posteriores tienen un cargo del 50%."
              },
            ].map((faq, index) => (
              <details
                key={index}
                className="group bg-white/70 backdrop-blur-xl border border-neutral-200/60 rounded-3xl overflow-hidden hover:border-teal-500/30 hover:shadow-xl hover:shadow-teal-500/5 transition-all duration-500 open:shadow-lg open:shadow-teal-500/10 open:border-teal-500/30"
              >
                <summary className="cursor-pointer list-none p-6 md:p-7 flex items-center justify-between gap-4 select-none">
                  <span className="text-lg md:text-xl font-bold text-neutral-900 group-hover:text-neutral-900 transition-colors">
                    {faq.q}
                  </span>

                  <div className="relative flex-shrink-0 w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center group-hover:bg-gradient-to-br group-hover:from-teal-500 group-hover:to-cyan-500 transition-all duration-500">
                    <svg
                      className="w-5 h-5 text-teal-500 group-hover:text-white transition-transform duration-500 group-open:rotate-180"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </summary>

                <div className="px-6 md:px-7 pb-6 md:pb-7">
                  <p className="text-neutral-600 leading-relaxed text-base border-t border-neutral-100 pt-4">
                    {faq.a}
                  </p>
                </div>
              </details>
            ))}
          </div>

          <div className="mt-16 text-center">
            <p className="text-neutral-500 mb-4">¿Tienes más dudas?</p>
            <Link 
              href="/contacto" 
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-neutral-900 text-white font-semibold hover:bg-teal-600 transition-colors duration-300"
            >
              Contáctanos
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ================= HIGHLIGHTS ================= */}
      <section className="py-24 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 text-center">

          <span className="text-teal-600 font-semibold uppercase tracking-wider text-sm">Esenciales</span>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">Lo más destacado</h2>

          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">

            {[
              { icon: Icon.Mountain, title: "Valle del Imlil" },
              { icon: Icon.Droplet, title: "Cascadas" },
              { icon: Icon.Compass, title: "Cultura bereber" },
              { icon: Icon.Book, title: "Ruta de Toubkal" },
              { icon: Icon.Camera, title: "Fotografías únicas" },
              { icon: Icon.MapPin, title: "35km de Marrakech" },
              { icon: Icon.Sparkles, title: "Vistas panorámicas" },
              { icon: Icon.Wind, title: "Aire fresco" },
            ].map((item) => (
              <div key={item.title} className="group p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg hover:border-teal-200 hover:-translate-y-1 transition-all duration-300">
                <div className="w-12 h-12 mx-auto rounded-xl bg-teal-50 flex items-center justify-center mb-3 group-hover:bg-teal-600 transition">
                  <item.icon className="w-6 h-6 text-teal-600 group-hover:text-white transition" />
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
          src="/excursion/imlil/imlil7.webp"
          alt=""
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/60 to-black/80" />

        <div className="relative text-center text-white max-w-3xl mx-auto px-6">

          <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
            Reserva tu visita a <span className="bg-gradient-to-r from-teal-400 to-cyan-300 bg-clip-text text-transparent">Imlil</span>
          </h2>

          <p className="mt-6 text-lg md:text-xl text-gray-200 leading-relaxed">
            Descubre las montañas del Atlas y vive una experiencia de senderismo inolvidable.
          </p>

          <Link
            href="/contacto"
            className="mt-10 inline-flex items-center gap-2 bg-teal-600 px-10 py-5 rounded-full font-bold shadow-lg shadow-teal-600/40 hover:bg-teal-700 hover:shadow-teal-600/60 transition"
          >
            Reservar ahora
            <Icon.ArrowRight className="w-5 h-5" />
          </Link>

        </div>
      </section>

    </main>
  );
}