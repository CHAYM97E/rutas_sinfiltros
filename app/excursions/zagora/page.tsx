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
  Moon: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
  ),
};

export default function ZagoraPage() {
  return (
    <main className="bg-white text-gray-900 antialiased">

      {/* ================= HERO ================= */}
      <section className="relative h-screen overflow-hidden">
        <Image
          src="/excursion/zagora/zagora.webp"
          alt="Zagora Desierto"
          fill
          priority
          className="object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/20" />

        <div className="absolute inset-0 flex items-start">
          <div className="mx-auto w-full max-w-7xl px-6 pt-52">

            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-2 text-sm font-medium text-white">
              <Icon.Compass className="w-4 h-4 text-amber-400" />
              Puerta del Desierto · Valle del Draa
            </span>

            <h1 className="mt-6 text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.05]">
              Zago<span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">ra</span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg md:text-xl text-gray-200 leading-relaxed">
              Adéntrate en el mágico Valle del Draa, cruza el Alto Atlas y vive una experiencia 
              inolvidable durmiendo bajo las estrellas en un campamento beduino tradicional.
            </p>

            <div className="mt-10 flex gap-4 flex-wrap">
              <Link
                href="/contacto"
                className="group inline-flex items-center gap-2 rounded-full bg-amber-600 px-8 py-4 font-semibold text-white shadow-lg shadow-amber-600/30 hover:bg-amber-700 hover:shadow-amber-600/50 transition"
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
            { t: "2 Días / 1 Noche", s: "Duración", icon: Icon.Clock },
            { t: "08:00", s: "Salida", icon: Icon.Sun },
            { t: "350km", s: "Desde Marrakech", icon: Icon.MapPin },
            { t: "4.9", s: "Valoración", icon: Icon.Award },
          ].map((i) => (
            <div key={i.t} className="group relative rounded-2xl bg-white border border-gray-100 p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center mb-4 group-hover:bg-amber-600 transition">
                <i.icon className="w-6 h-6 text-amber-600 group-hover:text-white transition" />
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
            <span className="text-amber-600 font-semibold uppercase tracking-wider text-sm">Sobre el destino</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">
              Descubre Zagora
            </h2>

            <p className="mt-6 text-lg text-gray-600 leading-8">
              Zagora, famosa por su icónico letrero que indica &quot;Tombuctú a 52 días de camello&quot;,              es la puerta de entrada a las dunas del sur de Marruecos. Rodeada por el espectacular 
              Valle del Draa, con sus miles de palmerales y antiguas kasbahs de adobe, ofrece un 
              contraste fascinante con el bullicio de las ciudades imperiales.
            </p>

            <p className="mt-4 text-lg text-gray-600 leading-8">
              Esta excursión te permite desconectar por completo: recorrer el paso de montaña del 
              Alto Atlas, disfrutar de un paseo en camello al atardecer y dormir en un campamento 
              tradicional bajo un manto de estrellas, acompañado de música bereber alrededor de la fogata.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                "Transporte ida y vuelta",
                "Paseo en camello al atardecer",
                "Noche en campamento beduino",
                "Cena y desayuno incluidos",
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
              src="/excursion/zagora/zagoraq.webp"
              alt="Zagora panoramic view"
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
            <span className="text-amber-600 font-semibold uppercase tracking-wider text-sm">Un viaje en el tiempo</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">Historia, Dunas y Estrellas</h2>
            <p className="mt-6 text-lg text-gray-600 leading-8">
              Zagora es un cruce de caminos histórico de caravanas transaharianas. Un destino donde el tiempo se detiene 
              y la hospitalidad bereber te hace sentir como en casa.
            </p>
          </div>

          <div className="mt-16 grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Icon.Castle,
                title: "Kasbahs del Draa",
                text: "A lo largo del valle del río Draa, descubrirás antiguas fortalezas de adobe (kasbahs y ksour) que datan de siglos atrás, testigos mudos de la historia de las caravanas de sal y oro.",
              },
              {
                icon: Icon.Music,
                title: "Música Bereber",
                text: "Por la noche, el campamento cobra vida con tambores y cantos tradicionales bereberes alrededor de la fogata. Una experiencia cultural auténtica y conmovedora bajo el cielo estrellado.",
              },
              {
                icon: Icon.Compass,
                title: "Ruta de las Caravanas",
                text: "Zagora fue un punto de parada crucial en la ruta comercial hacia Tombuctú. Hoy, ese mismo espíritu de aventura se revive con los paseos en camello por las dunas doradas.",
              },
            ].map((item) => (
              <div key={item.title} className="group relative bg-white border border-gray-100 p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center mb-6 group-hover:scale-110 transition">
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
              src="/excursion/zagora/zagoray.webp"
              alt="Experiencia en Zagora"
              fill
              className="object-cover"
            />
          </div>

          <div className="order-1 lg:order-2">
            <span className="text-amber-600 font-semibold uppercase tracking-wider text-sm">La Experiencia</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">
              Dunas Doradas y Valles de Palmeras
            </h2>

            <p className="mt-6 text-lg text-gray-600 leading-8">
              El viaje comienza cruzando el imponente paso de montaña Tizi n&apos;Tichka (2260m), con vistas panorámicas del Alto Atlas.
              A medida que descendemos, el paisaje árido da paso al verde intenso del Valle del Draa, bordeado por miles de palmeras datileras.
           </p>

            <p className="mt-4 text-lg text-gray-600 leading-8">
              Al llegar a Zagora, cambiaremos el vehículo por el &quot;barco del desierto&quot;: los camellos.
              Un paseo tranquilo al atardecer nos llevará a las dunas, donde el silencio y la inmensidad del paisaje te dejarán sin aliento.
           </p>         
            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                { v: "2D/1N", l: "Duración total" },
                { v: "350km", l: "Desde Marrakech" },
                { v: "Campamento", l: "Noche en el desierto" },
                { v: "Todo año", l: "Disponible" },
              ].map((s) => (
                <div key={s.l} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition">
                  <p className="text-2xl font-bold text-amber-600">{s.v}</p>
                  <p className="text-gray-600 text-sm mt-1">{s.l}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* ================= ITINERARIO DETALLADO ================= */}
      <section className="relative py-28 overflow-hidden bg-gradient-to-b from-white to-amber-50/30">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/4 -left-20 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl" />
        </div>

        <div className="mx-auto max-w-5xl px-6">
          <div className="text-center mb-24">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-600 font-semibold uppercase tracking-wider text-xs backdrop-blur-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
              Paso a paso
            </span>
            <h2 className="mt-6 text-4xl md:text-6xl font-bold tracking-tight bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-600 bg-clip-text text-transparent">
              Itinerario del Viaje
            </h2>
            <p className="mt-5 text-lg text-neutral-500 max-w-2xl mx-auto leading-relaxed">
              Dos días de aventura desde las montañas del Atlas hasta el corazón del desierto.
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-8 md:left-12 top-0 bottom-0 w-px bg-gradient-to-b from-amber-500 via-amber-200 to-transparent hidden md:block" />
            <div className="absolute left-8 md:left-12 top-0 w-px h-24 bg-amber-500 blur-[2px] hidden md:block" />

            <div className="space-y-10">
              {[
                {
                  dia: "Día 1",
                  hora: "08:00",
                  titulo: "Salida desde Marrakech",
                  desc: "Te recogemos en tu hotel o riad. Comenzamos el viaje hacia el sur, cruzando el espectacular paso de montaña Tizi n'Tichka (2260m) en el Alto Atlas.",
                  duration: "Inicio del viaje",
                  icon: <Icon.Bus className="w-10 h-10" />
                },
                {
                  dia: "Día 1",
                  hora: "11:00",
                  titulo: "Ait Ben Haddou y Ouarzazate",
                  desc: "Paramos en la famosa Ksar de Ait Ben Haddou, Patrimonio de la Humanidad por la UNESCO y escenario de películas como Gladiator y Game of Thrones. Continuamos hacia Ouarzazate, la 'Puerta del Desierto'.",
                  duration: "1.5h de visita",
                  icon: <Icon.Castle className="w-10 h-10" />
                },
                {
                  dia: "Día 1",
                  hora: "13:30",
                  titulo: "Almuerzo en el Valle del Draa",
                  desc: "Descendemos hacia Agdz o Zagora para disfrutar de un almuerzo tradicional marroquí en un restaurante local, rodeados de palmerales y kasbahs de adobe.",
                  duration: "1h de almuerzo",
                  icon: <Icon.Utensils className="w-10 h-10" />
                },
                {
                  dia: "Día 1",
                  hora: "16:00",
                  titulo: "Paseo en camello al atardecer",
                  desc: "Dejamos los vehículos y montamos en camellos. Un tranquilo paseo de 1 hora nos lleva a través de las dunas para disfrutar de una puesta de sol inolvidable.",
                  duration: "1h de paseo",
                  icon: <Icon.Compass className="w-10 h-10" />
                },
                {
                  dia: "Día 1",
                  hora: "18:00",
                  titulo: "Llegada al campamento",
                  desc: "Llegamos al campamento beduino. Te instalamos en tu tienda (con cama y baño privado). Disfruta de un té de bienvenida mientras cae la noche.",
                  duration: "Tiempo libre",
                  icon: <Icon.Moon className="w-10 h-10" />
                },
                {
                  dia: "Día 1",
                  hora: "20:30",
                  titulo: "Cena y música bereber",
                  desc: "Cenamos bajo las estrellas con platos tradicionales (tajine o cuscús). Después, la tripulación local toca tambores y canta alrededor de la fogata.",
                  duration: "Noche mágica",
                  icon: <Icon.Music className="w-10 h-10" />
                },
                {
                  dia: "Día 2",
                  hora: "07:30",
                  titulo: "Amanecer y desayuno",
                  desc: "Despierta temprano para ver el amanecer sobre las dunas. Desayunamos en el campamento antes de emprender el viaje de regreso a Marrakech.",
                  duration: "Regreso aprox. 19:00",
                  icon: <Icon.Sun className="w-10 h-10" />
                },
              ].map((item, index) => (
                <div key={index} className="group relative">
                  <div className="absolute -inset-1 bg-gradient-to-r from-amber-500/0 via-amber-500/10 to-orange-500/0 rounded-[2rem] blur-xl opacity-0 group-hover:opacity-100 transition duration-700 ease-out" />

                  <div className="relative flex flex-col md:flex-row gap-6 md:gap-10">

                    <div className="hidden md:flex flex-col items-center relative z-10">
                      <div className="w-24 h-24 rounded-3xl bg-white border border-neutral-200/80 shadow-xl shadow-amber-500/5 flex items-center justify-center group-hover:border-amber-300 group-hover:shadow-amber-500/20 group-hover:scale-105 transition-all duration-500">
                        <div className="w-10 h-10 text-amber-600 group-hover:text-amber-700 transition-colors">
                          {item.icon}
                        </div>
                      </div>

                      <div className="mt-4 w-3 h-3 rounded-full bg-white border-4 border-amber-600 shadow-md group-hover:scale-150 group-hover:bg-amber-600 transition-all duration-300" />

                      <span className="mt-3 text-sm font-bold text-neutral-400 group-hover:text-amber-600 transition-colors tracking-widest">
                        {item.hora}
                      </span>
                    </div>

                    <div className="flex-1 bg-white/80 backdrop-blur-xl border border-neutral-200/60 rounded-3xl p-8 shadow-sm hover:shadow-2xl hover:shadow-amber-500/10 hover:border-amber-200 transition-all duration-500">

                      <div className="md:hidden flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 text-white flex items-center justify-center shadow-lg shadow-amber-500/20">
                          <div className="w-6 h-6">{item.icon}</div>
                        </div>
                        <div>
                          <span className="text-xs font-bold text-amber-600 tracking-widest uppercase">{item.dia} · {item.hora}</span>
                          <h3 className="text-xl font-bold text-neutral-900 leading-tight">{item.titulo}</h3>
                        </div>
                      </div>

                      <div className="hidden md:flex items-start justify-between gap-4 mb-4">
                        <div>
                          <span className="text-xs font-bold text-amber-600 tracking-widest uppercase mb-1 block">
                            {item.dia} · Paso {String(index + 1).padStart(2, '0')}
                          </span>
                          <h3 className="text-2xl font-bold text-neutral-900 leading-tight group-hover:text-neutral-800 transition-colors">
                            {item.titulo}
                          </h3>
                        </div>
                        <div className="flex-shrink-0 px-4 py-1.5 rounded-full bg-amber-50 border border-amber-100 text-amber-600 text-xs font-bold tracking-wide">
                          {item.duration}
                        </div>
                      </div>

                      <p className="text-neutral-600 leading-relaxed text-base">
                        {item.desc}
                      </p>

                      {index < 6 && (
                        <div className="mt-6 flex items-center gap-2 text-amber-600 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                          <div className="h-px w-8 bg-amber-300" />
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
            <span className="text-amber-600 font-semibold uppercase tracking-wider text-sm">Detalles</span>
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
                  "Conductor profesional de habla hispana",
                  "1 noche en campamento con baño privado",
                  "Paseo en camello al atardecer",
                  "Cena y desayuno tradicional",
                  "Música bereber alrededor de la fogata",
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
                <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center">
                  <Icon.Alert className="w-5 h-5 text-amber-600" />
                </div>
                <h3 className="text-2xl font-bold">No incluido</h3>
              </div>
              <ul className="space-y-3">
                {[
                  "Almuerzo del primer día (aprox. 12-15€)",
                  "Propinas (opcionales)",
                  "Bebidas y extras no mencionados",
                  "Compras personales y recuerdos",
                  "Actividades opcionales (cuadriciclos, etc.)",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-amber-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Icon.Dot className="w-3 h-3 text-amber-500" />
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
          <div className="absolute top-1/4 -left-20 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl" />
        </div>

        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-600 font-semibold uppercase tracking-wider text-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
              Preparativos
            </span>
            <h2 className="mt-5 text-4xl md:text-6xl font-bold tracking-tight bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-600 bg-clip-text text-transparent">
              Qué Llevar
            </h2>
            <p className="mt-4 text-neutral-500 max-w-xl mx-auto">
              Todo lo que necesitas para disfrutar al máximo del desierto con comodidad.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {[
              { icon: Icon.Shoe, item: "Calzado cómodo" },
              { icon: Icon.Sun, item: "Gafas de sol" },
              { icon: Icon.Camera, item: "Cámara fotográfica" },
              { icon: Icon.Wallet, item: "Efectivo (dirhams)" },
              { icon: Icon.Droplet, item: "Protector solar" },
              { icon: Icon.Jacket, item: "Ropa de abrigo ligera" },
              { icon: Icon.Sparkles, item: "Gorra o sombrero" },
              { icon: Icon.Compass, item: "Mochila pequeña" },
            ].map((item, index) => (
              <div key={index} className="group relative">
                <div className="absolute -inset-0.5 bg-gradient-to-br from-amber-500/0 via-amber-500/0 to-orange-500/0 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500 group-hover:duration-300" />

                <div className="relative h-full p-6 rounded-2xl bg-white/70 backdrop-blur-xl border border-neutral-200/60 hover:border-amber-500/30 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-amber-500/10">
                  <span className="absolute top-4 right-4 text-xs font-mono text-neutral-300 group-hover:text-amber-500/60 transition-colors">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="relative w-14 h-14 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center mb-5 shadow-lg shadow-amber-500/20 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">
                    <item.icon className="w-7 h-7 text-white" />
                    <div className="absolute inset-0 rounded-xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>

                  <h3 className="text-base md:text-lg font-bold text-neutral-900 mb-1 group-hover:text-neutral-900 transition-colors">
                    {item.item}
                  </h3>

                  <div className="mt-4 flex items-center gap-2 text-amber-600 opacity-0 group-hover:opacity-100 translate-x-[-8px] group-hover:translate-x-0 transition-all duration-500">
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
            <span className="text-amber-600 font-semibold uppercase tracking-wider text-sm">Galería</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">Galería de Fotos</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              "/excursion/zagora/zagora1.webp",
              "/excursion/zagora/zagora2.webp",
              "/excursion/zagora/zagora3.webp",
              "/excursion/zagora/zagora4.webp",
              "/excursion/zagora/zagora5.webp",
              "/excursion/zagora/zagora6.webp",
              "/excursion/zagora/zagora7.webp",
              "/excursion/zagora/zagora8.webp",
            ].map((src, index) => (
              <div key={index} className="group relative h-64 rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500">
                <Image
                  src={src}
                  alt={`Zagora ${index + 1}`}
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
      <section className="py-32 bg-gradient-to-b from-gray-50 via-white to-amber-50/50 relative overflow-hidden">
        <div className="absolute top-20 left-0 w-72 h-72 bg-amber-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute top-40 right-0 w-96 h-96 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse delay-1000"></div>
        <div className="absolute -bottom-8 left-1/2 w-96 h-96 bg-yellow-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse delay-2000"></div>

        <div className="mx-auto max-w-7xl px-6 relative z-10">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-md border border-amber-100 mb-6">
              <span className="flex h-2 w-2 rounded-full bg-amber-500 animate-pulse"></span>
              <span className="text-amber-600 font-semibold uppercase tracking-wider text-xs">Testimonios Verificados</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-bold tracking-tight text-gray-900 mb-6">
              Lo que dicen nuestros{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-500">
                viajeros
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Experiencias reales de personas que han vivido la magia del desierto con nosotros.
            </p>

            <div className="mt-10 flex justify-center gap-8 md:gap-16">
              <div className="text-center">
                <div className="text-4xl font-bold text-gray-900">3,200+</div>
                <div className="text-sm text-gray-500 mt-1">Viajeros felices</div>
              </div>
              <div className="w-px bg-gray-300"></div>
              <div className="text-center">
                <div className="text-4xl font-bold text-gray-900">4.9/5</div>
                <div className="text-sm text-gray-500 mt-1">Valoración media</div>
              </div>
              <div className="w-px bg-gray-300"></div>
              <div className="text-center">
                <div className="text-4xl font-bold text-gray-900">98%</div>
                <div className="text-sm text-gray-500 mt-1">Recomendaciones</div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
           {[
  { 
    nombre: "Adriana Rey", 
    pais: "España", 
    avatar: "AR",
    texto: "Zagora es la auténtica puerta del Sahara. El paseo por el palmeral del valle del Draa y las kasbahs de adobe son una delicia, y ver el atardecer entre dunas fue mágico.", 
    rating: 5,
    fecha: "Hace 2 semanas",
    destacado: true
  },
  { 
    nombre: "Vicente Osuna", 
    pais: "España", 
    avatar: "VO",
    texto: "Me encantó el ambiente tranquilo de Zagora. La ruta en camello por las dunas de Tinfou y la noche en el campamento bereber superaron lo que esperaba. El cartel de Tombuctú, foto obligada.", 
    rating: 5,
    fecha: "Hace 1 mes",
    destacado: false
  },
  { 
    nombre: "Helena Jurado", 
    pais: "España", 
    avatar: "HJ",
    texto: "Una excursión muy completa por el valle del Draa. Palmerales infinitos, pueblos con encanto y una cena bajo las estrellas que no olvidaremos. El guía, un encanto y muy atento.", 
    rating: 5,
    fecha: "Hace 3 semanas",
    destacado: true
  },
  { 
    nombre: "Rodrigo Naranjo", 
    pais: "España", 
    avatar: "RN",
    texto: "Zagora tiene esa magia del final del mundo. Cruzar el Alto Atlas y luego el Anti-Atlas es un viaje en sí mismo. Las dunas, el silencio y el té bereber, inolvidables.", 
    rating: 5,
    fecha: "Hace 1 semana",
    destacado: false
  },
  { 
    nombre: "Olga Quiroga", 
    pais: "España", 
    avatar: "OQ",
    texto: "Perfecta para quien quiere probar el desierto sin ir hasta Merzouga. Las dunas de Tinfou son ideales para ver el atardecer y los niños disfrutaron muchísimo con los camellos.", 
    rating: 5,
    fecha: "Hace 2 meses",
    destacado: true
  },
  { 
    nombre: "Gabriel Solano", 
    pais: "España", 
    avatar: "GS",
    texto: "Experiencia redonda: kasbahs, artesanía, palmeras y desierto. La organización fue impecable y el campamento muy cómodo. Zagora es una parada que recomiendo a cualquier viajero.", 
    rating: 5,
    fecha: "Hace 3 días",
    destacado: false
  }
].map((t, index) => (
              <div
                key={index}
                className={`group relative bg-white rounded-3xl transition-all duration-500 hover:-translate-y-2 ${
                  t.destacado
                    ? 'p-8 shadow-xl border-2 border-amber-200 lg:col-span-1'
                    : 'p-8 shadow-sm border border-gray-100 hover:shadow-2xl hover:border-amber-100'
                }`}
              >
                {t.destacado && (
                  <div className="absolute -top-4 left-8">
                    <span className="bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg flex items-center gap-1">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      Recomendado
                    </span>
                  </div>
                )}

                <div className="mb-6">
                  <svg className="w-12 h-12 text-amber-200 group-hover:text-amber-300 transition-colors duration-300" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                </div>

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
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-amber-400 via-amber-500 to-orange-500 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-amber-500/30 ring-4 ring-white group-hover:scale-110 transition-transform duration-300">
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
            <p className="text-gray-600 mb-6">¿Listo para vivir tu propia aventura en el desierto?</p>
            <button className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold rounded-full shadow-lg shadow-amber-500/30 hover:shadow-xl hover:shadow-amber-500/40 hover:-translate-y-1 transition-all duration-300">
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
            <span className="text-amber-600 font-semibold uppercase tracking-wider text-sm">Tarifas</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">Precios y Opciones</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition">
              <h3 className="text-2xl font-bold mb-2">Individual</h3>
              <p className="text-gray-600 mb-6">Para viajeros solos</p>
              <div className="flex items-baseline gap-1 mb-2">
                <p className="text-5xl font-bold text-gray-900">75</p>
                <p className="text-xl text-gray-500">€</p>
              </div>
              <p className="text-gray-500 mb-6">por persona</p>
              <ul className="space-y-2 text-gray-700 mb-8">
                {["Grupo compartido", "Noche en campamento", "Paseo en camello"].map((l) => (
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

            <div className="relative bg-gradient-to-br from-amber-500 to-orange-500 p-8 rounded-3xl shadow-2xl shadow-amber-500/30 md:scale-105">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white text-amber-600 text-xs font-bold px-4 py-1.5 rounded-full shadow">
                MÁS POPULAR
              </div>
              <h3 className="text-2xl font-bold mb-2 text-white">Pareja</h3>
              <p className="text-amber-100 mb-6">Para 2 personas</p>
              <div className="flex items-baseline gap-1 mb-2">
                <p className="text-5xl font-bold text-white">140</p>
                <p className="text-xl text-amber-100">€</p>
              </div>
              <p className="text-amber-100 mb-6">por pareja</p>
              <ul className="space-y-2 text-white mb-8">
                {["Todo lo del individual", "Ahorra 10€", "Atención personalizada"].map((l) => (
                  <li key={l} className="flex items-center gap-2">
                    <Icon.Check className="w-4 h-4 text-white" />
                    <span>{l}</span>
                  </li>
                ))}
              </ul>
              <Link href="/contacto" className="block text-center bg-white text-amber-600 py-3 rounded-full font-bold hover:bg-gray-100 transition">
                Reservar
              </Link>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition">
              <h3 className="text-2xl font-bold mb-2">Privado</h3>
              <p className="text-gray-600 mb-6">Experiencia exclusiva</p>
              <div className="flex items-baseline gap-1 mb-2">
                <p className="text-5xl font-bold text-gray-900">250</p>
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
      <section className="relative py-28 overflow-hidden bg-gradient-to-b from-white to-amber-50/30">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-orange-500/5 rounded-full blur-3xl" />
        </div>

        <div className="mx-auto max-w-4xl px-6">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-600 font-semibold uppercase tracking-wider text-xs backdrop-blur-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
              Centro de Ayuda
            </span>
            <h2 className="mt-6 text-4xl md:text-6xl font-bold tracking-tight bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-600 bg-clip-text text-transparent">
              Preguntas Frecuentes
            </h2>
            <p className="mt-5 text-lg text-neutral-500 max-w-2xl mx-auto leading-relaxed">
              Resolvemos todas tus dudas para que solo te preocupes de disfrutar del desierto.
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "¿Hace mucho frío en el desierto por la noche?",
                a: "Las temperaturas en el desierto pueden bajar considerablemente por la noche, incluso en verano. Recomendamos llevar una chaqueta de abrigo ligera, pantalones largos y calcetines. El campamento proporciona mantas adicionales."
              },
              {
                q: "¿Es seguro montar en camello?",
                a: "Sí, totalmente seguro. Los camellos están acostumbrados a los turistas y son guiados por expertos locales. El paseo es tranquilo y a baja velocidad, apto para casi todas las edades y niveles de forma física."
              },
              {
                q: "¿Hay duchas y baños en el campamento?",
                a: "Sí, los campamentos que utilizamos cuentan con tiendas de baño privadas con ducha de agua caliente y WC. Aunque el agua caliente puede ser limitada, es suficiente para una ducha cómoda."
              },
              {
                q: "¿Se puede cargar el teléfono en el campamento?",
                a: "La mayoría de los campamentos tienen paneles solares que permiten cargar teléfonos móviles en la zona común o en las tiendas. Sin embargo, la señal de red puede ser intermitente o inexistente, lo cual es parte de la experiencia de desconexión."
              },
              {
                q: "¿El viaje en coche es muy largo?",
                a: "El trayecto desde Marrakech hasta Zagora dura aproximadamente 6-7 horas con paradas incluidas. Cruzamos el espectacular paso de Tizi n'Tichka, por lo que el paisaje hace que el tiempo pase volando."
              },
              {
                q: "¿Puedo ir con niños pequeños?",
                a: "Sí, la excursión es apta para familias. Los niños suelen disfrutar mucho del paseo en camello y de dormir en el campamento. Solo ten en cuenta la duración del trayecto en coche."
              },
              {
                q: "¿Cuál es la política de cancelación?",
                a: "Cancelación gratuita hasta 48 horas antes. Cancelaciones posteriores tienen un cargo del 50% debido a la logística del campamento."
              },
            ].map((faq, index) => (
              <details
                key={index}
                className="group bg-white/70 backdrop-blur-xl border border-neutral-200/60 rounded-3xl overflow-hidden hover:border-amber-500/30 hover:shadow-xl hover:shadow-amber-500/5 transition-all duration-500 open:shadow-lg open:shadow-amber-500/10 open:border-amber-500/30"
              >
                <summary className="cursor-pointer list-none p-6 md:p-7 flex items-center justify-between gap-4 select-none">
                  <span className="text-lg md:text-xl font-bold text-neutral-900 group-hover:text-neutral-900 transition-colors">
                    {faq.q}
                  </span>

                  <div className="relative flex-shrink-0 w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center group-hover:bg-gradient-to-br group-hover:from-amber-500 group-hover:to-orange-500 transition-all duration-500">
                    <svg
                      className="w-5 h-5 text-amber-500 group-hover:text-white transition-transform duration-500 group-open:rotate-180"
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
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-neutral-900 text-white font-semibold hover:bg-amber-600 transition-colors duration-300"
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

          <span className="text-amber-600 font-semibold uppercase tracking-wider text-sm">Esenciales</span>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">Lo más destacado</h2>

          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">

            {[
              { icon: Icon.Compass, title: "Paseo en camello" },
              { icon: Icon.Castle, title: "Kasbahs del Draa" },
              { icon: Icon.Moon, title: "Noche en campamento" },
              { icon: Icon.Book, title: "Ruta de Tombuctú" },
              { icon: Icon.Music, title: "Música bereber" },
              { icon: Icon.MapPin, title: "350km de Marrakech" },
              { icon: Icon.Sparkles, title: "Dunas de arena" },
              { icon: Icon.Sun, title: "Amanecer en el desierto" },
            ].map((item) => (
              <div key={item.title} className="group p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg hover:border-amber-200 hover:-translate-y-1 transition-all duration-300">
                <div className="w-12 h-12 mx-auto rounded-xl bg-amber-50 flex items-center justify-center mb-3 group-hover:bg-amber-600 transition">
                  <item.icon className="w-6 h-6 text-amber-600 group-hover:text-white transition" />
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
          src="/excursion/zagora/zagora7.webp"
          alt=""
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/60 to-black/80" />

        <div className="relative text-center text-white max-w-3xl mx-auto px-6">

          <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
            Reserva tu visita a <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">Zagora</span>
          </h2>

          <p className="mt-6 text-lg md:text-xl text-gray-200 leading-relaxed">
            Descubre la magia del desierto y vive una experiencia que recordarás para siempre.
          </p>

          <Link
            href="/contacto"
            className="mt-10 inline-flex items-center gap-2 bg-amber-600 px-10 py-5 rounded-full font-bold shadow-lg shadow-amber-600/40 hover:bg-amber-700 hover:shadow-amber-600/60 transition"
          >
            Reservar ahora
            <Icon.ArrowRight className="w-5 h-5" />
          </Link>

        </div>
      </section>

    </main>
  );
}