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
  Mountain: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="m8 3 4 8 5-5 5 15H2L8 3z" />
    </svg>
  ),
  Award: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <circle cx="12" cy="8" r="6" />
      <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
    </svg>
  ),
  MapPin: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  ),
  Check: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  ),
  Droplet: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="M12 2.69 5.64 9.05a9 9 0 1 0 12.72 0z" />
    </svg>
  ),
  Waves: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
      <path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
      <path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
    </svg>
  ),
  Ship: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
      <path d="M19.38 20A11.6 11.6 0 0 0 21 14l-9-4-9 4c0 2.9.94 5.34 2.81 7" />
      <path d="M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6" />
      <path d="M12 1v4" />
    </svg>
  ),
  Paw: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <circle cx="11" cy="4" r="2" />
      <circle cx="18" cy="8" r="2" />
      <circle cx="4" cy="8" r="2" />
      <circle cx="8" cy="12" r="2" />
      <circle cx="16" cy="12" r="2" />
      <path d="M7 17c0-2 2-3 5-3s5 1 5 3c0 2-2 3-5 3s-5-1-5-3z" />
    </svg>
  ),
  Tree: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="M12 22v-7" />
      <path d="M7 15h10l-3-5h4L12 3 6 10h4z" />
    </svg>
  ),
  Compass: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <circle cx="12" cy="12" r="10" />
      <path d="m16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12z" />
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
  Wallet: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="M20 12V8H6a2 2 0 0 1-2-2c0-1.1.9-2 2-2h12v4" />
      <path d="M4 6v12a2 2 0 0 0 2 2h14v-4" />
      <path d="M18 12a2 2 0 0 0 0 4h4v-4z" />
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
  Leaf: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19.2 2.5c1 5 .5 9-1 12.5s-4.5 5-7.2 5z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6" />
    </svg>
  ),
};

export default function OuzoudPage() {
  return (
    <main className="bg-white text-gray-900 antialiased">

      {/* ================= HERO ================= */}
      <section className="relative h-screen overflow-hidden">
        <Image
          src="/excursion/ouzoud/ouzoud1.webp"
          alt="Cascadas de Ouzoud"
          fill
          priority
          className="object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/20" />

        <div className="absolute inset-0 flex items-start">
          <div className="mx-auto w-full max-w-7xl px-6 pt-52">

            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-2 text-sm font-medium text-white">
              <Icon.Droplet className="w-4 h-4 text-orange-400" />
              Atlas Medio · Marruecos
            </span>

            <h1 className="mt-6 text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.05]">
              Cascadas de <span className="bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent">Ouzoud</span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg md:text-xl text-gray-200 leading-relaxed">
              Una de las cascadas más espectaculares de Marruecos, rodeadas de naturaleza,
              monos salvajes y vistas increíbles del Atlas Medio.
            </p>

            <div className="mt-10 flex gap-4 flex-wrap">
              <Link
                href="/contacto"
                className="group inline-flex items-center gap-2 rounded-full bg-orange-500 px-8 py-4 font-semibold text-white shadow-lg shadow-orange-500/30 hover:bg-orange-600 hover:shadow-orange-500/50 transition"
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
            { t: "7:00", s: "Salida", icon: Icon.Clock },
            { t: "110m", s: "Altura cascada", icon: Icon.Droplet },
            { t: "4.8", s: "Valoración", icon: Icon.Award },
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
              Descubre las Cascadas de Ouzoud
            </h2>

            <p className="mt-6 text-lg text-gray-600 leading-8">
              Las Cascadas de Ouzoud son las más altas del norte de África,
              con más de 100 metros de altura. Es uno de los destinos naturales
              más visitados de Marruecos.
            </p>

            <p className="mt-4 text-lg text-gray-600 leading-8">
              Podrás caminar entre senderos, ver monos en libertad y disfrutar de
              un paseo en barco opcional cerca de las cascadas.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                "Transporte ida y vuelta",
                "Guía local profesional",
                "Tiempo libre en las cascadas",
                "Paseo en barco opcional",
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
              src="/excursion/ouzoud/ouzoud7.webp"
              alt="Ouzoud view"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </div>

        </div>
      </section>

      {/* ================= NATURALEZA Y FAUNA ================= */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-orange-500 font-semibold uppercase tracking-wider text-sm">Ecosistema único</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">Naturaleza y Vida Salvaje</h2>
            <p className="mt-6 text-lg text-gray-600 leading-8">
              Las Cascadas de Ouzoud albergan un ecosistema rico y diverso. 
              Los famosos monos magots viven en libertad entre los olivos y los acantilados, 
              creando un espectáculo único para los visitantes.
            </p>
          </div>

          <div className="mt-16 grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Icon.Paw,
                title: "Monos Magots",
                text: "Los macacos de berbería, únicos en el norte de África, viven en libertad en la zona. Es posible observarlos de cerca mientras se alimentan y juegan entre las rocas.",
              },
              {
                icon: Icon.Tree,
                title: "Vegetación Exuberante",
                text: "Olivos milenarios, higueras y vegetación mediterránea rodean las cascadas, creando un paisaje verde y fresco que contrasta con el paisaje árido circundante.",
              },
              {
                icon: Icon.Leaf,
                title: "Flora y Fauna",
                text: "Además de los monos, la zona alberga numerosas especies de aves, reptiles y plantas autóctonas que hacen de este lugar un paraíso natural.",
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

      {/* ================= CASCADAS DETALLE ================= */}
      <section className="py-24 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-14 items-center">

          <div className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl order-2 lg:order-1">
            <Image
              src="/excursion/ouzoud/ouzoud3.webp"
              alt="Cascadas de Ouzoud"
              fill
              className="object-cover"
            />
          </div>

          <div className="order-1 lg:order-2">
            <span className="text-orange-500 font-semibold uppercase tracking-wider text-sm">Espectáculo natural</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">
              Las Cascadas
            </h2>

           <p className="mt-6 text-lg text-gray-600 leading-8">
            Las Cascadas de Ouzoud son un conjunto de tres saltos de agua principales
            que caen desde 110 metros de altura. El nombre &quot;Ouzoud&quot; significa &quot;molienda&quot;
            en bereber, haciendo referencia a los antiguos molinos que aprovechaban la fuerza del agua.
           </p>
            <p className="mt-4 text-lg text-gray-600 leading-8">
              El descenso hasta la base de las cascadas toma aproximadamente 30 minutos 
              por un sendero bien marcado. Una vez abajo, puedes sentir la fuerza del agua 
              y disfrutar de un paseo en barco opcional que te acerca aún más a las cascadas.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                { v: "110m", l: "Altura total" },
                { v: "3", l: "Saltos principales" },
                { v: "30min", l: "Descenso" },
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
        Un día completo desde Marrakech hasta las cascadas más impresionantes del Atlas Medio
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
            hora: "07:00", 
            titulo: "Recogida en Marrakech", 
            desc: "Salida temprana desde tu hotel o riad en vehículo cómodo con aire acondicionado. Comenzamos el viaje hacia el Atlas Medio.",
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
            hora: "09:30", 
            titulo: "Parada panorámica en Atlas Medio", 
            desc: "Paramos en un mirador natural para disfrutar de vistas espectaculares de las montañas del Atlas Medio y tomar fotografías.",
            duration: "1.5h de mirador",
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
            hora: "11:00", 
            titulo: "Llegada a Cascadas de Ouzoud", 
            desc: "Descenso hacia el valle y primera aproximación a las cascadas. Tiempo para admirar el espectáculo natural desde los miradores superiores.",
            duration: "1.5h de vistas",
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
            hora: "12:30", 
            titulo: "Descenso y exploración", 
            desc: "Caminata por el sendero hasta la base de las cascadas (30 minutos). Avistamiento de monos magots en libertad y tiempo para disfrutar del entorno.",
            duration: "1h de trekking",
            icon: (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22v-7" />
                <path d="M7 15l5-12 5 12H7z" />
                <path d="M9 19l3-6 3 6H9z" />
              </svg>
            )
          },
          { 
            hora: "13:30", 
            titulo: "Paseo en barco opcional", 
            desc: "Opcionalmente, puedes realizar un corto paseo en barco que te acerca aún más a las cascadas. Experiencia única para sentir la fuerza del agua.",
            duration: "30 min opcional",
            icon: (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 17h20" />
                <path d="M4 17v-4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4" />
                <path d="M12 11V7" />
                <path d="M9 9l3-4 3 4" />
                <path d="M6 17v2" />
                <path d="M18 17v2" />
              </svg>
            )
          },
          { 
            hora: "14:00", 
            titulo: "Almuerzo tradicional", 
            desc: "Degustación de un auténtico tajine marroquí en un restaurante con vistas panorámicas a las cascadas. Ingredientes frescos de la región.",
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
            hora: "15:30", 
            titulo: "Tiempo libre y compras", 
            desc: "Oportunidad para comprar artesanía local, tomar té de menta o simplemente relajarse disfrutando del sonido del agua.",
            duration: "1h de relax",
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
            titulo: "Regreso a Marrakech", 
            desc: "Viaje de vuelta con paradas adicionales para fotos si el tiempo lo permite. Llegada aproximada a las 19:30.",
            duration: "3h de regreso",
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
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-500 to-orange-600 text-white flex items-center justify-center shadow-lg shadow-orange-500/20">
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
                  "Almuerzo tradicional marroquí",
                  "Tiempo libre en las cascadas",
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
                  "Paseo en barco (opcional, 20 MAD)",
                  "Propinas (opcionales)",
                  "Compras personales y artesanía",
                  "Bebidas adicionales",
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
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16">
            <span className="text-orange-500 font-semibold uppercase tracking-wider text-sm">Preparativos</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">Qué Llevar</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {[
              { icon: Icon.Shoe, item: "Calzado cómodo para caminar" },
              { icon: Icon.Hat, item: "Sombrero o gorra" },
              { icon: Icon.Glasses, item: "Gafas de sol" },
              { icon: Icon.Sun, item: "Protector solar" },
              { icon: Icon.Camera, item: "Cámara fotográfica" },
              { icon: Icon.Wallet, item: "Dinero en efectivo" },
              { icon: Icon.Droplet, item: "Botella de agua" },
              { icon: Icon.Leaf, item: "Ropa cómoda" },
            ].map((item, index) => (
              <div key={index} className="group bg-white border border-gray-100 p-6 rounded-2xl text-center hover:shadow-xl hover:-translate-y-1 hover:border-orange-200 transition-all duration-300">
                <div className="w-14 h-14 mx-auto rounded-2xl bg-orange-50 flex items-center justify-center mb-4 group-hover:bg-orange-500 transition">
                  <item.icon className="w-7 h-7 text-orange-500 group-hover:text-white transition" />
                </div>
                <p className="font-semibold text-gray-800 text-sm">{item.item}</p>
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
              "/excursion/ouzoud/ouzoud1.webp",
              "/excursion/ouzoud/ouzoud2.webp",
              "/excursion/ouzoud/ouzoud3.webp",
              "/excursion/ouzoud/ouzoud6.webp",
            ].map((src, index) => (
              <div key={index} className="group relative h-64 rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500">
                <Image
                  src={src}
                  alt={`Ouzoud ${index + 1}`}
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
      <span className="text-orange-500 font-semibold uppercase tracking-wider text-sm">Opiniones</span>
      <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">Lo que dicen nuestros viajeros</h2>
    </div>

    {/* Grid de Testimonios - 6 reseñas Ouzoud */}
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {[
  { 
    nombre: "Marta Jiménez", 
    pais: "España", 
    avatar: "MJ",
    texto: "¡Las cascadas de Ouzoud son espectaculares! La caminata hasta el pie de las cascadas es preciosa y el paseo en barca es inolvidable. Los monos son muy divertidos. ¡Imprescindible!", 
    rating: 5,
    fecha: "Hace 2 semanas",
    destacado: true
  },
  { 
    nombre: "Antonio Moreno", 
    pais: "España", 
    avatar: "AM",
    texto: "¡Cascadas absolutamente impresionantes! La bajada entre olivares es preciosa y el paseo en barca al pie de las cascadas es refrescante. Las pozas naturales son cristalinas. ¡Una visita obligada en Marruecos!", 
    rating: 5,
    fecha: "Hace 1 mes",
    destacado: false
  },
  { 
    nombre: "Carmen Ruiz", 
    pais: "España", 
    avatar: "CR",
    texto: "¡Las cascadas más impresionantes que he visto! El entorno natural es precioso, los monos muy divertidos y el paseo en barca genial. Las vistas desde arriba son espectaculares. Totalmente recomendable.", 
    rating: 5,
    fecha: "Hace 3 semanas",
    destacado: true
  },
  { 
    nombre: "Diego Romero", 
    pais: "España", 
    avatar: "DR",
    texto: "¡Cascadas de ensueño! El senderismo entre olivares es fantástico y la barca al pie de las cascadas es emocionante. Los macacos son simpáticos. Una experiencia natural increíble. ¡Sin duda volveré!", 
    rating: 5,
    fecha: "Hace 1 semana",
    destacado: false
  },
  { 
    nombre: "Isabel Molina", 
    pais: "España", 
    avatar: "IM",
    texto: "¡Cascadas preciosas! La caminata se hace muy bien y el paseo en barca abajo es refrescante. Los monos son muy entretenidos y la naturaleza es impresionante. ¡Sin duda, lo mejor del viaje!", 
    rating: 5,
    fecha: "Hace 2 meses",
    destacado: true
  },
  { 
    nombre: "Sergio Ortega", 
    pais: "España", 
    avatar: "SO",
    texto: "¡Las cascadas de Ouzoud son uno de los lugares más maravillosos de Marruecos! Los paisajes son impresionantes y el paseo en barca es muy agradable. Los monos añaden un toque precioso. Una experiencia fantástica para familias y amantes de la naturaleza. ¡Recomiendo visitarlas!", 
    rating: 5,
    fecha: "Hace 3 días",
    destacado: false
  }
].map((t, index) => (
        <div 
          key={index} 
          className={`group relative bg-white rounded-3xl transition-all duration-500 hover:-translate-y-2 ${
            t.destacado 
              ? 'p-8 shadow-xl border-2 border-cyan-200' 
              : 'p-8 shadow-sm border border-gray-100 hover:shadow-2xl hover:border-cyan-100'
          }`}
        >
          {/* Badge de destacado */}
          {t.destacado && (
            <div className="absolute -top-4 left-8">
              <span className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg flex items-center gap-1">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                Recomendado
              </span>
            </div>
          )}

          {/* Icono de comilla */}
          <div className="mb-6">
            <svg className="w-12 h-12 text-cyan-200 group-hover:text-cyan-300 transition-colors duration-300" viewBox="0 0 24 24" fill="currentColor">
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
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-blue-500/30 ring-4 ring-white group-hover:scale-110 transition-transform duration-300">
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
      <p className="text-gray-600 mb-6">¿Listo para descubrir las majestuosas Cascadas de Ouzoud?</p>
      <button className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-full shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 hover:-translate-y-1 transition-all duration-300">
        Reserva tu aventura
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
            <span className="text-orange-500 font-semibold uppercase tracking-wider text-sm">Tarifas</span>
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
                <p className="text-5xl font-bold text-white">100</p>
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
                <p className="text-5xl font-bold text-gray-900">180</p>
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
        { q: "¿Es difícil el descenso a las cascadas?", a: "El descenso toma unos 30 minutos por un sendero bien marcado. Es de dificultad moderada. El regreso es más exigente (subida), pero hay opción de tomar un burro por un pequeño costo si lo prefieres." },
        { q: "¿Los monos son peligrosos?", a: "Los monos magots son salvajes pero están acostumbrados a los turistas. No son agresivos, pero se recomienda no acercarse demasiado, no tocarlos y no mostrar comida. Disfruta observándolos desde una distancia respetuosa." },
        { q: "¿Puedo mojarme en las cascadas?", a: "Sí, hay zonas donde puedes bañarte en piscinas naturales al pie de las cascadas. El agua es fría pero refrescante. Se recomienda llevar traje de baño y toalla." },
        { q: "¿Qué pasa si llueve?", a: "La excursión se realiza incluso con lluvia ligera. De hecho, las cascadas son más espectaculares después de lluvias. En caso de condiciones extremas, ofrecemos cambio de fecha o reembolso." },
        { q: "¿Hay vegetariano en el almuerzo?", a: "Sí, ofrecemos opciones vegetarianas y veganas. Por favor, indícanos tus preferencias alimentarias al reservar." },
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
              { icon: Icon.Droplet, title: "Cascada gigante" },
              { icon: Icon.Paw, title: "Monos salvajes" },
              { icon: Icon.Tree, title: "Naturaleza pura" },
              { icon: Icon.Compass, title: "Senderismo" },
              { icon: Icon.Ship, title: "Río y barcos" },
              { icon: Icon.Eye, title: "Vistas increíbles" },
              { icon: Icon.User, title: "Guía local" },
              { icon: Icon.Sparkles, title: "Experiencia única" },
            ].map((item) => (
              <div key={item.title} className="group p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg hover:border-orange-200 hover:-translate-y-1 transition-all duration-300">
                <div className="w-12 h-12 mx-auto rounded-xl bg-orange-50 flex items-center justify-center mb-3 group-hover:bg-orange-500 transition">
                  <item.icon className="w-6 h-6 text-orange-500 group-hover:text-white transition" />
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
          src="/excursion/ouzoud/ouzoud1.webp"
          alt=""
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/60 to-black/80" />

        <div className="relative text-center text-white max-w-3xl mx-auto px-6">

          <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
            Reserva tu aventura en <span className="bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent">Ouzoud</span>
          </h2>

          <p className="mt-6 text-lg md:text-xl text-gray-200 leading-relaxed">
            Vive una experiencia inolvidable entre cascadas, naturaleza y cultura marroquí.
          </p>

          <Link
            href="/contacto"
            className="mt-10 inline-flex items-center gap-2 bg-orange-500 px-10 py-5 rounded-full font-bold shadow-lg shadow-orange-500/40 hover:bg-orange-600 hover:shadow-orange-500/60 transition"
          >
            Reservar ahora
            <Icon.ArrowRight className="w-5 h-5" />
          </Link>

        </div>
      </section>

    </main>
  );
}