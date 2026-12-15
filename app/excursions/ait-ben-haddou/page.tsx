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
  Mountain: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="m8 3 4 8 5-5 5 15H2L8 3z" />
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
};

export default function AitBenHaddouPage() {
  return (
    <main className="bg-white text-gray-900 antialiased">

      {/* ================= HERO ================= */}
      <section className="relative h-screen overflow-hidden">
        <Image
          src="/excursion/aitbenhadou/aitbenhaddou.webp"
          alt="Ait Ben Haddou"
          fill
          priority
          className="object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/20" />

        <div className="absolute inset-0 flex items-start">
          <div className="mx-auto w-full max-w-7xl px-6 pt-52">

            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-2 text-sm font-medium text-white">
              <Icon.Castle className="w-4 h-4 text-orange-400" />
              Patrimonio UNESCO · Ruta del Desierto
            </span>

            <h1 className="mt-6 text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.05]">
              Ait Ben <span className="bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent">Haddou</span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg md:text-xl text-gray-200 leading-relaxed">
              Explora el ksar fortificado más famoso de Marruecos, Patrimonio de la Humanidad por la UNESCO
              y escenario de películas como Gladiator, Game of Thrones y Lawrence de Arabia.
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
            { t: "08:00", s: "Salida", icon: Icon.Sun },
            { t: "200km", s: "Desde Marrakech", icon: Icon.MapPin },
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
              Descubre Ait Ben Haddou
            </h2>

            <p className="mt-6 text-lg text-gray-600 leading-8">
              Ait Ben Haddou es un ksar (pueblo fortificado) de arquitectura de tierra situado
              en la ruta ancestral entre Marrakech y el Sahara. Declarado Patrimonio de la Humanidad
              por la UNESCO en 1987, es uno de los ejemplos mejor conservados de la arquitectura
              de tierra del sur de Marruecos.
            </p>

            <p className="mt-4 text-lg text-gray-600 leading-8">
              Sus torres almenadas y muros de adobe se elevan majestuosamente sobre el río Ounila,
              creando un paisaje único que ha cautivado a cineastas de todo el mundo durante décadas.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                "Transporte ida y vuelta",
                "Guía experto en historia",
                "Almuerzo tradicional",
                "Entrada al ksar incluida",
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
              src="/excursion/aitbenhadou/aitbenhaddouw.webp"
              alt="Ait Ben Haddou panoramic view"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </div>

        </div>
      </section>

      {/* ================= HISTORIA Y CINE ================= */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-orange-500 font-semibold uppercase tracking-wider text-sm">Un lugar legendario</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">Historia, Arquitectura y Cine</h2>
            <p className="mt-6 text-lg text-gray-600 leading-8">
              Ait Ben Haddou es mucho más que un destino turístico. Es un testimonio vivo de la arquitectura
              bereber ancestral, un escenario de Hollywood y un símbolo de la identidad cultural del sur de Marruecos.
            </p>
          </div>

          <div className="mt-16 grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Icon.Castle,
                title: "Arquitectura de Tierra",
                text: "Construido con adobe, paja y madera, el ksar es un ejemplo excepcional de la arquitectura tradicional del sur marroquí. Sus técnicas constructivas se han transmitido de generación en generación durante siglos.",
              },
              {
                icon: Icon.Film,
                title: "Escenario de Hollywood",
                text: "Más de 20 películas y series han rodado aquí: Lawrence de Arabia (1962), Gladiator (2000), Game of Thrones, Kingdom of Heaven, La Momia y muchas más. Su silueta es inconfundible en la gran pantalla.",
              },
              {
                icon: Icon.Book,
                title: "Patrimonio UNESCO",
                text: "Desde 1987, Ait Ben Haddou está inscrito en la lista del Patrimonio Mundial de la UNESCO. Es el ksar mejor conservado de la ruta caravanera que unía el Sahara con Marrakech a través del paso de Tizi n'Tichka.",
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

      {/* ================= EXPERIENCIA DETALLADA ================= */}
      <section className="py-24 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-14 items-center">

          <div className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl order-2 lg:order-1">
            <Image
              src="/excursion/aitbenhadou/aitbenhaddouy.webp"
              alt="Experiencia en Ait Ben Haddou"
              fill
              className="object-cover"
            />
          </div>

          <div className="order-1 lg:order-2">
            <span className="text-orange-500 font-semibold uppercase tracking-wider text-sm">La Experiencia</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">
              Un Viaje en el Tiempo
            </h2>

            <p className="mt-6 text-lg text-gray-600 leading-8">
              Cruzar el puente sobre el río Ounila y adentrarse en Ait Ben Haddou es como
              retroceder siglos en el tiempo. Sus callejuelas estrechas, sus graneros colectivos
              (agadir) en la cima y sus casas decoradas con motivos geométricos te transportan
              a la época de las caravanas de sal y oro.
            </p>

            <p className="mt-4 text-lg text-gray-600 leading-8">
              Con nuestro guía experto descubrirás los secretos de la arquitectura de tierra,
              la vida cotidiana de sus antiguos habitantes y las historias de las películas
              que aquí se rodaron.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                { v: "6h", l: "Duración total" },
                { v: "200km", l: "Desde Marrakech" },
                { v: "UNESCO", l: "Patrimonio Mundial" },
                { v: "Todo año", l: "Disponible" },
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

      {/* ================= ITINERARIO DETALLADO ================= */}
      <section className="relative py-28 overflow-hidden bg-gradient-to-b from-white to-orange-50/30">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/4 -left-20 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl" />
        </div>

        <div className="mx-auto max-w-5xl px-6">
          <div className="text-center mb-24">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-600 font-semibold uppercase tracking-wider text-xs backdrop-blur-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
              Paso a paso
            </span>
            <h2 className="mt-6 text-4xl md:text-6xl font-bold tracking-tight bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-600 bg-clip-text text-transparent">
              Itinerario del Día
            </h2>
            <p className="mt-5 text-lg text-neutral-500 max-w-2xl mx-auto leading-relaxed">
              Una jornada completa desde Marrakech hasta el corazón del ksar milenario
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-8 md:left-12 top-0 bottom-0 w-px bg-gradient-to-b from-orange-500 via-orange-200 to-transparent hidden md:block" />
            <div className="absolute left-8 md:left-12 top-0 w-px h-24 bg-orange-500 blur-[2px] hidden md:block" />

            <div className="space-y-10">
              {[
                {
                  hora: "08:00",
                  titulo: "Recogida en Marrakech",
                  desc: "Te recogemos en tu hotel o riad. Comenzamos el viaje hacia el Alto Atlas cruzando el espectacular paso de Tizi n'Tichka (2.260m).",
                  duration: "Inicio del viaje",
                  icon: <Icon.Bus className="w-10 h-10" />
                },
                {
                  hora: "10:30",
                  titulo: "Parada en el paso de Tizi n'Tichka",
                  desc: "Paramos en el punto más alto de la carretera para disfrutar de vistas panorámicas del Alto Atlas, tomar fotos y comprar recuerdos en los puestos locales.",
                  duration: "30 min de parada",
                  icon: <Icon.Mountain className="w-10 h-10" />
                },
                {
                  hora: "11:30",
                  titulo: "Llegada a Ait Ben Haddou",
                  desc: "Llegamos al ksar. Desde el mirador panorámico en la otra orilla del río podrás apreciar la majestuosidad completa del conjunto fortificado.",
                  duration: "15 min de mirador",
                  icon: <Icon.Eye className="w-10 h-10" />
                },
                {
                  hora: "12:00",
                  titulo: "Visita guiada al ksar",
                  desc: "Cruzamos el puente y entramos en el ksar con nuestro guía experto. Recorreremos las callejuelas, las casas decoradas, los graneros colectivos y aprenderemos sobre su historia milenaria.",
                  duration: "2h de visita guiada",
                  icon: <Icon.Castle className="w-10 h-10" />
                },
                {
                  hora: "14:00",
                  titulo: "Almuerzo tradicional",
                  desc: "Disfruta de un auténtico tajine marroquí en un restaurante local con vistas al ksar. Saborea la gastronomía bereber tradicional mientras descansas.",
                  duration: "1h de almuerzo",
                  icon: <Icon.Utensils className="w-10 h-10" />
                },
                {
                  hora: "15:30",
                  titulo: "Tiempo libre y fotografías",
                  desc: "Explora por tu cuenta, compra artesanía local en los talleres del ksar o busca los rincones perfectos para fotografías. Los escenarios de Gladiator están a tu alcance.",
                  duration: "1h de tiempo libre",
                  icon: <Icon.Camera className="w-10 h-10" />
                },
                {
                  hora: "16:30",
                  titulo: "Regreso a Marrakech",
                  desc: "Iniciamos el viaje de regreso atravesando de nuevo el Alto Atlas. Llegada aproximada a tu hotel en Marrakech sobre las 19:30-20:00.",
                  duration: "3.5h de regreso",
                  icon: <Icon.Bus className="w-10 h-10" />
                },
              ].map((item, index) => (
                <div key={index} className="group relative">
                  <div className="absolute -inset-1 bg-gradient-to-r from-orange-500/0 via-orange-500/10 to-amber-500/0 rounded-[2rem] blur-xl opacity-0 group-hover:opacity-100 transition duration-700 ease-out" />

                  <div className="relative flex flex-col md:flex-row gap-6 md:gap-10">

                    <div className="hidden md:flex flex-col items-center relative z-10">
                      <div className="w-24 h-24 rounded-3xl bg-white border border-neutral-200/80 shadow-xl shadow-orange-500/5 flex items-center justify-center group-hover:border-orange-300 group-hover:shadow-orange-500/20 group-hover:scale-105 transition-all duration-500">
                        <div className="w-10 h-10 text-orange-500 group-hover:text-orange-600 transition-colors">
                          {item.icon}
                        </div>
                      </div>

                      <div className="mt-4 w-3 h-3 rounded-full bg-white border-4 border-orange-500 shadow-md group-hover:scale-150 group-hover:bg-orange-500 transition-all duration-300" />

                      <span className="mt-3 text-sm font-bold text-neutral-400 group-hover:text-orange-600 transition-colors tracking-widest">
                        {item.hora}
                      </span>
                    </div>

                    <div className="flex-1 bg-white/80 backdrop-blur-xl border border-neutral-200/60 rounded-3xl p-8 shadow-sm hover:shadow-2xl hover:shadow-orange-500/10 hover:border-orange-200 transition-all duration-500">

                      <div className="md:hidden flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 text-white flex items-center justify-center shadow-lg shadow-orange-500/20">
                          <div className="w-6 h-6">{item.icon}</div>
                        </div>
                        <div>
                          <span className="text-xs font-bold text-orange-500 tracking-widest uppercase">{item.hora}</span>
                          <h3 className="text-xl font-bold text-neutral-900 leading-tight">{item.titulo}</h3>
                        </div>
                      </div>

                      <div className="hidden md:flex items-start justify-between gap-4 mb-4">
                        <div>
                          <span className="text-xs font-bold text-orange-500 tracking-widest uppercase mb-1 block">
                            Paso {String(index + 1).padStart(2, '0')}
                          </span>
                          <h3 className="text-2xl font-bold text-neutral-900 leading-tight group-hover:text-neutral-800 transition-colors">
                            {item.titulo}
                          </h3>
                        </div>
                        <div className="flex-shrink-0 px-4 py-1.5 rounded-full bg-orange-50 border border-orange-100 text-orange-600 text-xs font-bold tracking-wide">
                          {item.duration}
                        </div>
                      </div>

                      <p className="text-neutral-600 leading-relaxed text-base">
                        {item.desc}
                      </p>

                      {index < 6 && (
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
                  "Vehículo con aire acondicionado",
                  "Guía experto en historia y cultura",
                  "Almuerzo tradicional (tajine)",
                  "Entrada al ksar de Ait Ben Haddou",
                  "Parada en el paso de Tizi n'Tichka",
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
                  "Bebidas alcohólicas",
                  "Compras personales y artesanía",
                  "Fotografías profesionales (opcional)",
                  "Actividades adicionales",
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
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/4 -left-20 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />
        </div>

        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-500 font-semibold uppercase tracking-wider text-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
              Preparativos
            </span>
            <h2 className="mt-5 text-4xl md:text-6xl font-bold tracking-tight bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-600 bg-clip-text text-transparent">
              Qué Llevar
            </h2>
            <p className="mt-4 text-neutral-500 max-w-xl mx-auto">
              Todo lo que necesitas para disfrutar al máximo de la visita.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {[
              { icon: Icon.Shoe, item: "Calzado cómodo" },
              { icon: Icon.Sun, item: "Gafas de sol" },
              { icon: Icon.Camera, item: "Cámara fotográfica" },
              { icon: Icon.Wallet, item: "Dinero en efectivo" },
              { icon: Icon.Droplet, item: "Botella de agua" },
              { icon: Icon.Compass, item: "Protector solar" },
              { icon: Icon.Jacket, item: "Sombrero o gorra" },
              { icon: Icon.Sparkles, item: "Ropa ligera" },
            ].map((item, index) => (
              <div key={index} className="group relative">
                <div className="absolute -inset-0.5 bg-gradient-to-br from-orange-500/0 via-orange-500/0 to-amber-500/0 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500 group-hover:duration-300" />

                <div className="relative h-full p-6 rounded-2xl bg-white/70 backdrop-blur-xl border border-neutral-200/60 hover:border-orange-500/30 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-orange-500/10">
                  <span className="absolute top-4 right-4 text-xs font-mono text-neutral-300 group-hover:text-orange-500/60 transition-colors">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="relative w-14 h-14 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center mb-5 shadow-lg shadow-orange-500/20 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">
                    <item.icon className="w-7 h-7 text-white" />
                    <div className="absolute inset-0 rounded-xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>

                  <h3 className="text-base md:text-lg font-bold text-neutral-900 mb-1 group-hover:text-neutral-900 transition-colors">
                    {item.item}
                  </h3>

                  <div className="mt-4 flex items-center gap-2 text-orange-500 opacity-0 group-hover:opacity-100 translate-x-[-8px] group-hover:translate-x-0 transition-all duration-500">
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
            <span className="text-orange-500 font-semibold uppercase tracking-wider text-sm">Galería</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">Galería de Fotos</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              "/excursion/aitbenhadou/aitbenhaddou1.webp",
              "/excursion/aitbenhadou/aitbenhaddou2.webp",
              "/excursion/aitbenhadou/aitbenhaddou3.webp",
              "/excursion/aitbenhadou/aitbenhaddou4.webp",
              "/excursion/aitbenhadou/aitbenhaddou5.webp",
              "/excursion/aitbenhadou/aitbenhaddou6.webp",
              "/excursion/aitbenhadou/aitbenhaddou7.webp",
              "/excursion/aitbenhadou/aitbenhaddou8.webp",
            ].map((src, index) => (
              <div key={index} className="group relative h-64 rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500">
                <Image
                  src={src}
                  alt={`Ait Ben Haddou ${index + 1}`}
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
      <section className="py-32 bg-gradient-to-b from-gray-50 via-white to-orange-50/50 relative overflow-hidden">
        <div className="absolute top-20 left-0 w-72 h-72 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute top-40 right-0 w-96 h-96 bg-amber-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse delay-1000"></div>
        <div className="absolute -bottom-8 left-1/2 w-96 h-96 bg-yellow-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse delay-2000"></div>

        <div className="mx-auto max-w-7xl px-6 relative z-10">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-md border border-orange-100 mb-6">
              <span className="flex h-2 w-2 rounded-full bg-orange-500 animate-pulse"></span>
              <span className="text-orange-600 font-semibold uppercase tracking-wider text-xs">Testimonios Verificados</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-bold tracking-tight text-gray-900 mb-6">
              Lo que dicen nuestros{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600">
                viajeros
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Experiencias reales de personas que han visitado Ait Ben Haddou con nosotros.
            </p>

            <div className="mt-10 flex justify-center gap-8 md:gap-16">
              <div className="text-center">
                <div className="text-4xl font-bold text-gray-900">2,500+</div>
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
    nombre: "Víctor Salas", 
    pais: "España", 
    avatar: "VS",
    texto: "El ksar de Ait Ben Haddou parece sacado de otra época. Subir hasta lo alto y contemplar todo el valle es impresionante. Se entiende perfectamente por qué es Patrimonio de la Humanidad.", 
    rating: 5,
    fecha: "Hace 2 semanas",
    destacado: true
  },
  { 
    nombre: "Irene Cabrera", 
    pais: "España", 
    avatar: "IC",
    texto: "Una excursión espectacular atravesando el Atlas. El pueblo fortificado es precioso y las vistas desde la colina son de película, literalmente. El guía nos contó un montón de curiosidades sobre los rodajes de cine.", 
    rating: 5,
    fecha: "Hace 1 mes",
    destacado: false
  },
  { 
    nombre: "Álvaro Prieto", 
    pais: "España", 
    avatar: "AP",
    texto: "Ait Ben Haddou es una maravilla. Las casas de adobe, las callejuelas y el ambiente tradicional te transportan a otro tiempo. El té en la terraza con vistas al ksar fue un momento inolvidable.", 
    rating: 5,
    fecha: "Hace 3 semanas",
    destacado: true
  },
  { 
    nombre: "Carla Soto", 
    pais: "España", 
    avatar: "CS",
    texto: "El paso de Tizi n'Tichka ya es una experiencia en sí mismo, y llegar a Ait Ben Haddou es lo mejor del día. Un lugar único, perfecto para la fotografía y para conocer la historia bereber.", 
    rating: 5,
    fecha: "Hace 1 semana",
    destacado: false
  },
  { 
    nombre: "Rubén Vargas", 
    pais: "España", 
    avatar: "RV",
    texto: "Visita imprescindible si estás en Marrakech. El ksar es impresionante y pasear por sus calles estrechas es como entrar en un decorado de cine. La organización del tour fue perfecta.", 
    rating: 5,
    fecha: "Hace 2 meses",
    destacado: true
  },
  { 
    nombre: "Paula Medina", 
    pais: "España", 
    avatar: "PM",
    texto: "Un día completo y muy bien aprovechado. Los paisajes del Atlas, la arquitectura de barro del ksar y la amabilidad de la gente local hicieron que la experiencia fuera redonda. ¡Volveremos!", 
    rating: 5,
    fecha: "Hace 3 días",
    destacado: false
  }
].map((t, index) => (
              <div
                key={index}
                className={`group relative bg-white rounded-3xl transition-all duration-500 hover:-translate-y-2 ${
                  t.destacado
                    ? 'p-8 shadow-xl border-2 border-orange-200 lg:col-span-1'
                    : 'p-8 shadow-sm border border-gray-100 hover:shadow-2xl hover:border-orange-100'
                }`}
              >
                {t.destacado && (
                  <div className="absolute -top-4 left-8">
                    <span className="bg-gradient-to-r from-orange-500 to-amber-500 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg flex items-center gap-1">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      Recomendado
                    </span>
                  </div>
                )}

                <div className="mb-6">
                  <svg className="w-12 h-12 text-orange-200 group-hover:text-orange-300 transition-colors duration-300" viewBox="0 0 24 24" fill="currentColor">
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
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-orange-400 via-orange-500 to-red-500 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-orange-500/30 ring-4 ring-white group-hover:scale-110 transition-transform duration-300">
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
            <p className="text-gray-600 mb-6">¿Listo para vivir tu propia aventura?</p>
            <button className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold rounded-full shadow-lg shadow-orange-500/30 hover:shadow-xl hover:shadow-orange-500/40 hover:-translate-y-1 transition-all duration-300">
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
                {["Grupo compartido", "Guía experto", "Almuerzo incluido"].map((l) => (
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
              <p className="text-gray-600 mb-6">Experiencia exclusiva</p>
              <div className="flex items-baseline gap-1 mb-2">
                <p className="text-5xl font-bold text-gray-900">180</p>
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
      <section className="relative py-28 overflow-hidden bg-gradient-to-b from-white to-orange-50/30">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-orange-500/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-3xl" />
        </div>

        <div className="mx-auto max-w-4xl px-6">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-500 font-semibold uppercase tracking-wider text-xs backdrop-blur-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
              Centro de Ayuda
            </span>
            <h2 className="mt-6 text-4xl md:text-6xl font-bold tracking-tight bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-600 bg-clip-text text-transparent">
              Preguntas Frecuentes
            </h2>
            <p className="mt-5 text-lg text-neutral-500 max-w-2xl mx-auto leading-relaxed">
              Resolvemos todas tus dudas para que solo te preocupes de disfrutar.
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "¿Cuánto tiempo se tarda en llegar desde Marrakech?",
                a: "El trayecto dura aproximadamente 3.5 horas atravesando el espectacular paso de montaña Tizi n'Tichka a 2.260 metros de altitud. El viaje en sí ya es una experiencia con vistas increíbles del Alto Atlas."
              },
              {
                q: "¿Se puede subir a la cima del ksar?",
                a: "Sí, se puede subir hasta los graneros colectivos (agadir) en la cima del ksar. Las vistas desde arriba son espectaculares. La subida es moderada y nuestro guía te acompañará."
              },
              {
                q: "¿Es seguro recorrer el ksar?",
                a: "Totalmente. Ait Ben Haddou es un sitio turístico muy seguro. Algunas zonas están en restauración pero las áreas principales están bien mantenidas. Nuestro guía conoce cada rincón."
              },
              {
                q: "¿Qué películas se rodaron aquí?",
                a: "Más de 20 producciones: Lawrence de Arabia (1962), Jesucristo Superstar (1973), La Joya del Nilo (1985), La Última Tentación de Cristo (1988), La Momia (1999), Gladiator (2000), Reino de los Cielos (2005), y series como Game of Thrones."
              },
              {
                q: "¿Hay opciones vegetarianas en el almuerzo?",
                a: "Sí, ofrecemos opciones vegetarianas y veganas. Por favor, indícanos tus preferencias alimentarias al reservar para preparar tu almuerzo."
              },
              {
                q: "¿Puedo ir con niños?",
                a: "Sí, la excursión es apta para niños. Es una experiencia educativa y cultural fantástica para toda la familia. Solo hay que tener en cuenta que el trayecto en coche es largo."
              },
              {
                q: "¿Cuál es la política de cancelación?",
                a: "Cancelación gratuita hasta 24 horas antes. Cancelaciones posteriores tienen un cargo del 50%."
              },
              {
                q: "¿Hay baños y servicios en Ait Ben Haddou?",
                a: "Sí, hay servicios básicos en la entrada del ksar y en los restaurantes cercanos. Dentro del ksar antiguo no hay servicios modernos."
              },
            ].map((faq, index) => (
              <details
                key={index}
                className="group bg-white/70 backdrop-blur-xl border border-neutral-200/60 rounded-3xl overflow-hidden hover:border-orange-500/30 hover:shadow-xl hover:shadow-orange-500/5 transition-all duration-500 open:shadow-lg open:shadow-orange-500/10 open:border-orange-500/30"
              >
                <summary className="cursor-pointer list-none p-6 md:p-7 flex items-center justify-between gap-4 select-none">
                  <span className="text-lg md:text-xl font-bold text-neutral-900 group-hover:text-neutral-900 transition-colors">
                    {faq.q}
                  </span>

                  <div className="relative flex-shrink-0 w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center group-hover:bg-gradient-to-br group-hover:from-orange-500 group-hover:to-amber-500 transition-all duration-500">
                    <svg
                      className="w-5 h-5 text-orange-500 group-hover:text-white transition-transform duration-500 group-open:rotate-180"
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
            <button className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-neutral-900 text-white font-semibold hover:bg-orange-500 transition-colors duration-300">
              Contáctanos
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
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
              { icon: Icon.Castle, title: "Ksar milenario" },
              { icon: Icon.Film, title: "Escenario de cine" },
              { icon: Icon.Mountain, title: "Paso del Atlas" },
              { icon: Icon.Award, title: "Patrimonio UNESCO" },
              { icon: Icon.Compass, title: "Ruta caravanera" },
              { icon: Icon.MapPin, title: "200km de Marrakech" },
              { icon: Icon.Sparkles, title: "Arquitectura única" },
              { icon: Icon.Camera, title: "Fotografías épicas" },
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
          src="/excursion/aitbenhadou/aitbenhaddou.webp"
          alt=""
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/60 to-black/80" />

        <div className="relative text-center text-white max-w-3xl mx-auto px-6">

          <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
            Reserva tu visita a <span className="bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent">Ait Ben Haddou</span>
          </h2>

          <p className="mt-6 text-lg md:text-xl text-gray-200 leading-relaxed">
            Viaja en el tiempo y descubre el ksar más famoso de Marruecos.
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