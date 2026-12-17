"use client"

import Link from "@/components/localized-link"
import { ToursGrid } from "@/components/tours-grid"
import { localizePath, useLocale, type Locale } from "@/lib/i18n"
import { es as messagesEs } from "@/locales/es/pages/tours"
import { en as messagesEn } from "@/locales/en/pages/tours"

// ===== ICONOS SVG =====
const Icon = {
  MapPin: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  ),
  Star: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={p.className}>
      <path d="M12 2 15.09 8.26 22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  ),
  Users: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  Shield: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  ),
  Heart: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  ),
  Compass: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <circle cx="12" cy="12" r="10" />
      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
    </svg>
  ),
  Award: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <circle cx="12" cy="8" r="6" />
      <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
    </svg>
  ),
  ArrowRight: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="M5 12h14M13 5l7 7-7 7" />
    </svg>
  ),
  Check: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  ),
  Sparkles: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3z" />
    </svg>
  ),
  Clock: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </svg>
  ),
  Camera: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
      <circle cx="12" cy="13" r="3" />
    </svg>
  ),
  Mountain: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="M3 21h18L12 3z" />
      <path d="M7 21l5-10 5 10" />
    </svg>
  ),
  Waves: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="M2 12c2-2 4-2 6 0s4 2 6 0 4-2 6 0" />
      <path d="M2 17c2-2 4-2 6 0s4 2 6 0 4-2 6 0" />
    </svg>
  ),
  Sun: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  ),
  Utensils: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
      <path d="M7 2v20" />
      <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
    </svg>
  ),
  Music: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="M9 18V5l12-2v13" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="18" cy="16" r="3" />
    </svg>
  ),
  Car: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
      <circle cx="7" cy="17" r="2" />
      <path d="M9 17h6" />
      <circle cx="17" cy="17" r="2" />
    </svg>
  ),
  Tent: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="M19 20H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2z" />
      <path d="M12 3v17" />
      <path d="M3 9l9-6 9 6" />
    </svg>
  ),
};

export default function ToursPage() {
  const __locale = useLocale()
  const msg = MESSAGES[__locale]

  return (
    <main className="bg-white text-gray-900 antialiased selection:bg-orange-500 selection:text-white">

      {/* ================= HERO BANNER ================= */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gray-900">
        <div
          className="absolute inset-0 bg-cover bg-center scale-105"
          style={{ backgroundImage: "url(/images/tours-banner.webp)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40" />

        {/* Floating Orbs */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-orange-500/20 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative z-10 mx-auto max-w-5xl px-6 text-center py-32">
         

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tight leading-[0.95] text-balance">
            {msg.h11}<span className="block mt-3 bg-gradient-to-r from-orange-400 via-amber-300 to-orange-400 bg-clip-text text-transparent">
              {msg.span1}</span>
          </h1>

          <p className="mt-8 text-base md:text-xl text-gray-200 leading-relaxed max-w-3xl mx-auto font-light">
            {msg.p1}</p>

          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <a
              href="#tours"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-8 py-4 font-semibold text-white shadow-lg shadow-orange-500/30 hover:shadow-xl hover:shadow-orange-500/50 hover:-translate-y-1 transition-all duration-300"
            >
              {msg.a1}<Icon.ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href={localizePath("/destinos", __locale)}
              className="inline-flex items-center gap-2 rounded-full border border-white/30 backdrop-blur-sm px-8 py-4 font-semibold text-white hover:bg-white hover:text-black transition-all duration-300"
            >
              {msg.a2}</a>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto border-t border-white/10 pt-8">
            {[
              { value: "500+", label: msg.label1 },
              { value: "15+", label: msg.label2 },
              { value: "4.9", label: msg.label3 },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-3xl md:text-4xl font-bold text-white">{stat.value}</p>
                <p className="text-sm text-gray-300 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50">
          <span className="text-[10px] uppercase tracking-widest">{msg.span2}</span>
          <div className="w-5 h-8 rounded-full border border-white/30 flex justify-center pt-2">
            <div className="w-1 h-1.5 bg-white rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* ================= TOURS GRID (PRIMERO - LO MÁS IMPORTANTE) ================= */}
      <section id="tours" className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-600 font-semibold uppercase tracking-wider text-xs">
              <Icon.Sparkles className="w-3 h-3" />
             {msg.span3}</span>
            <h2 className="mt-6 text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-600 bg-clip-text text-transparent">
              {msg.h21}</h2>
            <p className="mt-5 text-lg text-neutral-500">
              {msg.p2}</p>
          </div>

          <ToursGrid />
        </div>
      </section>

      {/* ================= DESTINOS POPULARES ================= */}
      <section id="destinos" className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-600 font-semibold uppercase tracking-wider text-xs">
              <Icon.MapPin className="w-3 h-3" />
              {msg.span4}</span>
            <h2 className="mt-6 text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-600 bg-clip-text text-transparent">
              {msg.h22}</h2>
            <p className="mt-5 text-lg text-neutral-500">
              {msg.p3}</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                name: msg.title1,
                tag: msg.tag1,
                desc: msg.desc1,
                img: "/excursion/agafay/agafay3.webp",
                link: "/excursions/agafay",
                color: "from-orange-500 to-amber-500",
              },
              {
                name: msg.title2,
                tag: msg.tag2,
                desc: msg.desc2,
                img: "/excursion/ouzoud/ouzoud.webp",
                link: "/excursions/ouzoud",
                color: "from-cyan-500 to-blue-500",
              },
              {
                name: msg.title3,
                tag: msg.tag3,
                desc: msg.desc3,
                img: "/excursion/OURIKA/ourika.webp",
                link: "/excursions/ourika",
                color: "from-emerald-500 to-teal-500",
              },
              {
                name: "Chefchaouen",
                tag: msg.tag4,
                desc: msg.desc4,
                img: "/excursion/chefchaouen/chefchaouen0.webp",
                link: "/excursions/chefchaouen",
                color: "from-blue-500 to-indigo-600",
              },
              {
                name: "Meknes",
                tag: msg.tag5,
                desc: msg.desc5,
                img: "/excursion/meknes/meknes.webp",
                link: "/excursions/meknes",
                color: "from-purple-500 to-indigo-600",
              },
              {
                name: "Azrou",
                tag: msg.tag6,
                desc: msg.desc6,
                img: "/excursion/azrou/azrou.webp",
                link: "/excursions/azrou",
                color: "from-green-600 to-emerald-600",
              },
            ].map((dest, index) => (
              <Link
                key={index}
                href={dest.link}
                className="group relative h-80 rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-700"
                  style={{ backgroundImage: `url(${dest.img})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

                <div className="absolute top-6 left-6">
                  <span className={`px-3 py-1.5 rounded-full bg-gradient-to-r ${dest.color} text-white text-xs font-bold uppercase tracking-wider shadow-lg`}>
                    {dest.tag}
                  </span>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-orange-300 transition-colors">
                    {dest.name}
                  </h3>
                  <p className="text-gray-200 text-sm mb-4">{dest.desc}</p>
                  <div className="flex items-center gap-2 text-orange-400 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                    <span className="text-sm font-semibold">{msg.span5}</span>
                    <Icon.ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ================= EXCURSIONES DESTACADAS ================= */}
      <section id="excursiones" className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-600 font-semibold uppercase tracking-wider text-xs">
              <Icon.Compass className="w-3 h-3" />
              {msg.span6}</span>
            <h2 className="mt-6 text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-600 bg-clip-text text-transparent">
              {msg.h23}</h2>
            <p className="mt-5 text-lg text-neutral-500">
              {msg.p4}</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: msg.title1,
                duration: msg.duration1,
                rating: "4.9",
                reviews: "127",
                price: msg.price1,
                img: "/excursion/agafay/agafay3.webp",
                link: "/excursions/agafay",
                features: [msg.features1, msg.features2, msg.features3],
              },
              {
                title: msg.title2,
                duration: msg.duration2,
                rating: "4.8",
                reviews: "98",
                price: msg.price2,
                img: "/excursion/ouzoud/ouzoud4.webp",
                link: "/excursions/ouzoud",
                features: [msg.features4, msg.features5, msg.features6],
              },
              {
                title: msg.title3,
                duration: msg.duration1,
                rating: "4.7",
                reviews: "156",
                price: msg.price3,
                img: "/excursion/OURIKA/ourika.webp",
                link: "/excursions/ourika",
                features: [msg.features4, msg.features7, msg.features8],
              },
              {
                title: msg.title4,
                duration: msg.duration2,
                rating: "4.9",
                reviews: "84",
                price: msg.price4,
                img: "/excursion/chefchaouen/chefchaouen2.webp",
                link: "/excursions/chefchaouen",
                features: [msg.features9, msg.features10, msg.features11],
              },
              {
                title: msg.title5,
                duration: msg.duration2,
                rating: "4.8",
                reviews: "72",
                price: msg.price1,
                img: "/excursion/meknes/meknes.webp",
                link: "/excursions/meknes",
                features: [msg.features12, msg.features10, msg.features13],
              },
              {
                title: msg.title6,
                duration: msg.duration2,
                rating: "4.7",
                reviews: "91",
                price: msg.price2,
                img: "/excursion/azrou/azrou.webp",
                link: "/excursions/azrou",
                features: [msg.features14, msg.features15, msg.features16],
              },
            ].map((tour, index) => (
              <div
                key={index}
                className="group relative bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 border border-gray-100"
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-700"
                    style={{ backgroundImage: `url(${tour.img})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                  {/* Duration Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-sm text-gray-900 text-xs font-bold">
                      <Icon.Clock className="w-3 h-3" />
                      {tour.duration}
                    </span>
                  </div>

                  {/* Rating */}
                  <div className="absolute top-4 right-4">
                    <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-amber-400 text-white text-xs font-bold shadow-lg">
                      <Icon.Star className="w-3 h-3" />
                      {tour.rating} ({tour.reviews})
                    </span>
                  </div>

                  {/* Price */}
                 
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-orange-500 transition-colors">
                    {tour.title}
                  </h3>

                  <ul className="space-y-2 mb-6">
                    {tour.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                        <Icon.Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={tour.link}
                    className="group/btn inline-flex items-center justify-center w-full gap-2 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-orange-500/25 hover:shadow-xl hover:shadow-orange-500/40 hover:-translate-y-0.5 transition-all duration-300"
                  >
                    {msg.link1}<Icon.ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= ACTIVIDADES ================= */}
      <section id="actividades" className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-600 font-semibold uppercase tracking-wider text-xs">
              <Icon.Sparkles className="w-3 h-3" />
              {msg.span7}</span>
            <h2 className="mt-6 text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-600 bg-clip-text text-transparent">
              {msg.h24}</h2>
            <p className="mt-5 text-lg text-neutral-500">
              {msg.p5}</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Icon.Tent,
                title: msg.title7,
                desc: msg.desc7,
                color: "from-orange-500 to-amber-500",
              },
              {
                icon: Icon.Mountain,
                title: msg.title8,
                desc: msg.desc8,
                color: "from-emerald-500 to-teal-500",
              },
              {
                icon: Icon.Waves,
                title: msg.title9,
                desc: msg.desc9,
                color: "from-cyan-500 to-blue-500",
              },
              {
                icon: Icon.Sun,
                title: msg.title10,
                desc: msg.desc10,
                color: "from-amber-500 to-orange-500",
              },
              {
                icon: Icon.Utensils,
                title: msg.title11,
                desc: msg.desc11,
                color: "from-rose-500 to-pink-500",
              },
              {
                icon: Icon.Music,
                title: msg.title12,
                desc: msg.desc12,
                color: "from-purple-500 to-indigo-500",
              },
              {
                icon: Icon.Car,
                title: msg.title13,
                desc: msg.desc13,
                color: "from-red-500 to-orange-500",
              },
              {
                icon: Icon.Camera,
                title: msg.title14,
                desc: msg.desc14,
                color: "from-blue-500 to-indigo-600",
              },
            ].map((activity, index) => (
              <div
                key={index}
                className="group relative bg-white border border-gray-100 rounded-3xl p-6 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
              >
                {/* Icon */}
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${activity.color} flex items-center justify-center text-white shadow-lg mb-5 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500`}>
                  <activity.icon className="w-7 h-7" />
                </div>

                {/* Content */}
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-orange-500 transition-colors">
                  {activity.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {activity.desc}
                </p>

                {/* Arrow */}
                <div className="mt-4 flex items-center gap-2 text-orange-500 opacity-0 group-hover:opacity-100 translate-x-[-8px] group-hover:translate-x-0 transition-all duration-300">
                  <span className="text-xs font-bold uppercase tracking-wider">{msg.span8}</span>
                  <Icon.ArrowRight className="w-3 h-3" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= POR QUÃ‰ ELEGIRNOS ================= */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-600 font-semibold uppercase tracking-wider text-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
              {msg.span9}</span>
            <h2 className="mt-6 text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-600 bg-clip-text text-transparent">
              {msg.h25}</h2>
            <p className="mt-5 text-lg text-neutral-500">
              {msg.p6}</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Icon.Shield,
                title: msg.title15,
                desc: msg.desc15,
                color: "from-green-500 to-emerald-600",
              },
              {
                icon: Icon.Users,
                title: msg.title16,
                desc: msg.desc16,
                color: "from-blue-500 to-indigo-600",
              },
              {
                icon: Icon.Heart,
                title: msg.title17,
                desc: msg.desc17,
                color: "from-pink-500 to-rose-600",
              },
              {
                icon: Icon.Award,
                title: msg.title18,
                desc: msg.desc18,
                color: "from-orange-500 to-amber-600",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="group relative bg-white border border-neutral-200/60 rounded-3xl p-8 hover:shadow-2xl hover:shadow-orange-500/10 hover:-translate-y-2 transition-all duration-500"
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white shadow-lg mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500`}>
                  <item.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-neutral-900 mb-3">{item.title}</h3>
                <p className="text-neutral-500 leading-relaxed text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= TESTIMONIAL BANNER ================= */}
      <section className="py-24 bg-gradient-to-br from-orange-500 via-orange-600 to-amber-600 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-400/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
        </div>

        <div className="relative mx-auto max-w-5xl px-6 text-center">
          <div className="flex justify-center gap-1 mb-8">
            {[...Array(5)].map((_, i) => (
              <Icon.Star key={i} className="w-8 h-8 text-amber-300" />
            ))}
          </div>

          <blockquote className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
           {msg.blockquote1}<span className="text-amber-200"> {" "}{msg.span10}</span>&rdquo;
          </blockquote>

          <div className="flex items-center justify-center gap-4">
            <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white font-bold">
              {msg.div1}</div>
            <div className="text-left">
              <p className="text-white font-bold">{msg.p7}</p>
              <p className="text-amber-200 text-sm">{msg.p8}</p>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-8 text-white/80">
            {[
              { value: "4.9/5", label: msg.label4 },
              { value: "500+", label: msg.label5 },
              { value: "98%", label: msg.label6 },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl font-bold text-white">{stat.value}</p>
                <p className="text-sm text-amber-200">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA FINAL ================= */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-5xl px-6">
          <div className="relative rounded-[2.5rem] overflow-hidden bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 p-12 md:p-20 text-center">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-10 left-10 w-32 h-32 border border-orange-500 rounded-full" />
              <div className="absolute bottom-10 right-10 w-48 h-48 border border-amber-500 rounded-full" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border border-orange-400 rounded-full" />
            </div>

            <div className="relative z-10">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/20 border border-orange-500/30 text-orange-400 font-semibold uppercase tracking-wider text-xs mb-6">
                <Icon.Sparkles className="w-3 h-3" />
                {msg.span11}</span>

              <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight mb-6">
                {msg.h26}<br />
                <span className="bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">
                  {msg.span12}</span>
              </h2>

              <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed">
                {msg.p9}</p>

              <div className="flex flex-wrap justify-center gap-4">
                <Link
                  href="/contacto"
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-8 py-4 font-semibold text-white shadow-lg shadow-orange-500/30 hover:shadow-xl hover:shadow-orange-500/50 hover:-translate-y-1 transition-all duration-300"
                >
                  {msg.link2}<Icon.ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <a
                  href="https://wa.me/212600000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-8 py-4 font-semibold text-white hover:bg-white/10 transition-all duration-300"
                >
                  {msg.a3}</a>
              </div>

              <div className="mt-12 flex flex-wrap justify-center gap-6 text-sm text-gray-400">
                {[msg.text1, msg.text2, msg.text3].map((badge) => (
                  <div key={badge} className="flex items-center gap-2">
                    <Icon.Check className="w-4 h-4 text-orange-400" />
                    <span>{badge}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

    </main>
  )
}


// ===== Textos por idioma (locales/*/pages/tours.ts) =====
type Messages = typeof messagesEs
const MESSAGES: Record<Locale, Messages> = { es: messagesEs, en: messagesEn }
