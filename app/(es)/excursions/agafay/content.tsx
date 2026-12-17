"use client";

import Image from "next/image";
import Link from "@/components/localized-link";
import { useLocale, fmt, type Locale } from "@/lib/i18n"
import { es as messagesEs } from "@/locales/es/pages/excursions/agafay"
import { en as messagesEn } from "@/locales/en/pages/excursions/agafay"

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
  Moon: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  ),
  Flame: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
    </svg>
  ),
  Camel: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="M14 3c1 2 1 3 1 5s0 3 2 4 4 1 4 4v2h-2l-1 4h-2l-1-4h-2l-1 4H10l-1-4H7l-1 4H4l-1-4v-3c0-1 0-2 1-3s2-1 3-2 1-2 1-3c0 0 0-2 2-2 1 0 2 1 2 2" />
      <path d="M7 11h4" />
    </svg>
  ),
  Tent: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="M3.5 21 12 3l8.5 18" />
      <path d="M12 3v18" />
      <path d="M8 21v-4a4 4 0 0 1 8 0v4" />
    </svg>
  ),
};

export default function AgafayPage() {
  const __locale = useLocale()
  const msg = MESSAGES[__locale]

  return (
    <main className="bg-white text-gray-900 antialiased">

      {/* ================= HERO ================= */}
      <section className="relative h-screen overflow-hidden">
        <Image
          src="/excursion/agafay/agafay.webp"
          alt={msg.alt1}
          fill
          priority
          className="object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/20" />

        <div className="absolute inset-0 flex items-start">
          <div className="mx-auto w-full max-w-7xl px-6 pt-52">

            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-2 text-sm font-medium text-white">
              <Icon.Sun className="w-4 h-4 text-amber-400" />
              {msg.span1}</span>

            <h1 className="mt-6 text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.05]">
              {msg.h11}{" "}<span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">{msg.span2}</span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg md:text-xl text-gray-200 leading-relaxed">
              {msg.p1}</p>

            <div className="mt-10 flex gap-4 flex-wrap">
              <Link
                href="/contacto"
                className="group inline-flex items-center gap-2 rounded-full bg-amber-600 px-8 py-4 font-semibold text-white shadow-lg shadow-amber-600/30 hover:bg-amber-700 hover:shadow-amber-600/50 transition"
              >
                {msg.link1}<Icon.ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
              </Link>

              <Link
                href="/excursions"
                className="rounded-full border border-white/40 backdrop-blur-sm px-8 py-4 font-semibold text-white hover:bg-white hover:text-black transition"
              >
                {msg.link2}</Link>
            </div>

          </div>
        </div>
      </section>

      {/* ================= INFO CARDS ================= */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 grid grid-cols-2 md:grid-cols-4 gap-6">

          {[
            { t: msg.t1, s: msg.s1, icon: Icon.Clock },
            { t: "15:00", s: msg.s2, icon: Icon.Sun },
            { t: "40km", s: msg.s3, icon: Icon.MapPin },
            { t: "4.9", s: msg.s4, icon: Icon.Award },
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
            <span className="text-amber-600 font-semibold uppercase tracking-wider text-sm">{msg.span3}</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">
              {msg.h21}</h2>

            <p className="mt-6 text-lg text-gray-600 leading-8">
              {msg.p2}</p>

            <p className="mt-4 text-lg text-gray-600 leading-8">
              {msg.p3}</p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                msg.text1,
                msg.text2,
                msg.text3,
                msg.text4,
              ].map((t) => (
                <div key={t} className="flex items-center gap-3 bg-white p-3 rounded-xl border border-gray-100">
                  <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center flex-shrink-0">
                    <Icon.Check className="w-4 h-4 text-amber-600" />
                  </div>
                  <span className="text-gray-700 font-medium">{t}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl">
            <Image
              src="/excursion/agafay/agafay4.webp"
              alt={msg.alt2}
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
            <span className="text-amber-600 font-semibold uppercase tracking-wider text-sm">{msg.span4}</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">{msg.h22}</h2>
            <p className="mt-6 text-lg text-gray-600 leading-8">
              {msg.p4}</p>
          </div>

          <div className="mt-16 grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Icon.Tent,
                title: msg.title1,
                text: msg.text5,
              },
              {
                icon: Icon.Camel,
                title: msg.title2,
                text: msg.text6,
              },
              {
                icon: Icon.Flame,
                title: msg.title3,
                text: msg.text7,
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
              src="/excursion/agafay/agafay5.webp"
              alt={msg.alt3}
              fill
              className="object-cover"
            />
          </div>

          <div className="order-1 lg:order-2">
            <span className="text-amber-600 font-semibold uppercase tracking-wider text-sm">{msg.span5}</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">
              {msg.h23}</h2>

            <p className="mt-6 text-lg text-gray-600 leading-8">
              {msg.p5}</p>

            <p className="mt-4 text-lg text-gray-600 leading-8">
              {msg.p6}</p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                { v: msg.t1, l: msg.l1 },
                { v: "40km", l: msg.s3 },
                { v: msg.v1, l: msg.l2 },
                { v: msg.v2, l: msg.l3 },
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
              {msg.span6}</span>
            <h2 className="mt-6 text-4xl md:text-6xl font-bold tracking-tight bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-600 bg-clip-text text-transparent">
              {msg.h24}</h2>
            <p className="mt-5 text-lg text-neutral-500 max-w-2xl mx-auto leading-relaxed">
              {msg.p7}</p>
          </div>

          <div className="relative">
            <div className="absolute left-8 md:left-12 top-0 bottom-0 w-px bg-gradient-to-b from-amber-500 via-amber-200 to-transparent hidden md:block" />
            <div className="absolute left-8 md:left-12 top-0 w-px h-24 bg-amber-500 blur-[2px] hidden md:block" />

            <div className="space-y-10">
              {[
                {
                  hora: "15:00",
                  titulo: msg.titulo1,
                  desc: msg.desc1,
                  duration: msg.duration1,
                  icon: <Icon.Bus className="w-10 h-10" />
                },
                {
                  hora: "15:45",
                  titulo: msg.titulo2,
                  desc: msg.desc2,
                  duration: msg.duration2,
                  icon: <Icon.Tent className="w-10 h-10" />
                },
                {
                  hora: "16:30",
                  titulo: msg.titulo3,
                  desc: msg.desc3,
                  duration: msg.duration3,
                  icon: <Icon.Camel className="w-10 h-10" />
                },
                {
                  hora: "18:00",
                  titulo: msg.titulo4,
                  desc: msg.desc4,
                  duration: msg.duration4,
                  icon: <Icon.Sun className="w-10 h-10" />
                },
                {
                  hora: "19:00",
                  titulo: msg.text3,
                  desc: msg.desc5,
                  duration: msg.duration5,
                  icon: <Icon.Utensils className="w-10 h-10" />
                },
                {
                  hora: "20:30",
                  titulo: msg.titulo5,
                  desc: msg.desc6,
                  duration: msg.duration6,
                  icon: <Icon.Flame className="w-10 h-10" />
                },
                {
                  hora: "21:30",
                  titulo: msg.titulo6,
                  desc: msg.desc7,
                  duration: msg.duration7,
                  icon: <Icon.Moon className="w-10 h-10" />
                },
                {
                  hora: "22:30",
                  titulo: msg.titulo7,
                  desc: msg.desc8,
                  duration: msg.duration8,
                  icon: <Icon.Camera className="w-10 h-10" />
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
                          <span className="text-xs font-bold text-amber-600 tracking-widest uppercase">{item.hora}</span>
                          <h3 className="text-xl font-bold text-neutral-900 leading-tight">{item.titulo}</h3>
                        </div>
                      </div>

                      <div className="hidden md:flex items-start justify-between gap-4 mb-4">
                        <div>
                          <span className="text-xs font-bold text-amber-600 tracking-widest uppercase mb-1 block">
                            {msg.span7}{" "}{String(index + 1).padStart(2, '0')}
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

                      {index < 7 && (
                        <div className="mt-6 flex items-center gap-2 text-amber-600 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                          <div className="h-px w-8 bg-amber-300" />
                          <span className="text-xs font-bold uppercase tracking-wider">{msg.span8}</span>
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
            <span className="text-amber-600 font-semibold uppercase tracking-wider text-sm">{msg.span9}</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">{msg.h25}</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center">
                  <Icon.Check className="w-5 h-5 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold">{msg.h31}</h3>
              </div>
              <ul className="space-y-3">
                {[
                  msg.text8,
                  msg.text9,
                  msg.titulo3,
                  msg.text3,
                  msg.text10,
                  msg.text11,
                  msg.titulo6,
                  msg.text12,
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
                <h3 className="text-2xl font-bold">{msg.h32}</h3>
              </div>
              <ul className="space-y-3">
                {[
                  msg.text13,
                  msg.text14,
                  msg.text15,
                  msg.text16,
                  msg.text17,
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
              {msg.span10}</span>
            <h2 className="mt-5 text-4xl md:text-6xl font-bold tracking-tight bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-600 bg-clip-text text-transparent">
              {msg.h26}</h2>
            <p className="mt-4 text-neutral-500 max-w-xl mx-auto">
              {msg.p8}</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {[
              { icon: Icon.Shoe, item: msg.item1, desc: msg.desc9 },
              { icon: Icon.Sun, item: msg.item2, desc: msg.desc10 },
              { icon: Icon.Camera, item: msg.item3, desc: msg.desc11 },
              { icon: Icon.Wallet, item: msg.item4, desc: msg.desc12 },
              { icon: Icon.Droplet, item: msg.item5, desc: msg.desc13 },
              { icon: Icon.Jacket, item: msg.item6, desc: msg.desc14 },
              { icon: Icon.Sparkles, item: msg.item7, desc: msg.desc15 },
              { icon: Icon.Compass, item: msg.item8, desc: msg.desc16 },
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
                  <p className="text-sm text-neutral-500 leading-relaxed">
                    {item.desc}
                  </p>

                  <div className="mt-4 flex items-center gap-2 text-amber-600 opacity-0 group-hover:opacity-100 translate-x-[-8px] group-hover:translate-x-0 transition-all duration-500">
                    <span className="text-xs font-semibold uppercase tracking-wider">{msg.span11}</span>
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
            <span className="text-amber-600 font-semibold uppercase tracking-wider text-sm">{msg.span12}</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">{msg.h27}</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              "/excursion/agafay/agafay1.webp",
              "/excursion/agafay/agafay2.webp",
              "/excursion/agafay/agafay3.webp",
              "/excursion/agafay/agafay4.webp",
              "/excursion/agafay/agafay5.webp",
              "/excursion/agafay/agafay6.webp",
              "/excursion/agafay/agafay7.webp",
              "/excursion/agafay/agafay8.webp",
            ].map((src, index) => (
              <div key={index} className="group relative h-64 rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500">
                <Image
                  src={src}
                  alt={fmt(msg.alt4, index + 1)}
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
              <span className="text-amber-600 font-semibold uppercase tracking-wider text-xs">{msg.span13}</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-bold tracking-tight text-gray-900 mb-6">
              {msg.h28}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-orange-500 to-red-500">
                {msg.span14}</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              {msg.p9}</p>

            <div className="mt-10 flex justify-center gap-8 md:gap-16">
              <div className="text-center">
                <div className="text-4xl font-bold text-gray-900">3,200+</div>
                <div className="text-sm text-gray-500 mt-1">{msg.div1}</div>
              </div>
              <div className="w-px bg-gray-300"></div>
              <div className="text-center">
                <div className="text-4xl font-bold text-gray-900">4.9/5</div>
                <div className="text-sm text-gray-500 mt-1">{msg.div2}</div>
              </div>
              <div className="w-px bg-gray-300"></div>
              <div className="text-center">
                <div className="text-4xl font-bold text-gray-900">98%</div>
                <div className="text-sm text-gray-500 mt-1">{msg.div3}</div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
    {[
  { 
    nombre: msg.nombre1, 
    pais: msg.pais1, 
    avatar: "RD",
    texto: msg.texto1, 
    rating: 5,
    fecha: msg.fecha1,
    destacado: true
  },
  { 
    nombre: msg.nombre2, 
    pais: msg.pais1, 
    avatar: "NC",
    texto: msg.texto2, 
    rating: 5,
    fecha: msg.fecha2,
    destacado: false
  },
  { 
    nombre: msg.nombre3, 
    pais: msg.pais1, 
    avatar: "ON",
    texto: msg.texto3, 
    rating: 5,
    fecha: msg.fecha3,
    destacado: true
  },
  { 
    nombre: msg.nombre4, 
    pais: msg.pais1, 
    avatar: "SV",
    texto: msg.texto4, 
    rating: 5,
    fecha: msg.fecha4,
    destacado: false
  },
  { 
    nombre: msg.nombre5, 
    pais: msg.pais1, 
    avatar: "AC",
    texto: msg.texto5, 
    rating: 5,
    fecha: msg.fecha5,
    destacado: true
  },
  { 
    nombre: msg.nombre6, 
    pais: msg.pais1, 
    avatar: "PL",
    texto: msg.texto6, 
    rating: 5,
    fecha: msg.fecha6,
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
                      {msg.span15}</span>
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
            <p className="text-gray-600 mb-6">{msg.p10}</p>
            <Link href="/contacto" className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold rounded-full shadow-lg shadow-amber-500/30 hover:shadow-xl hover:shadow-amber-500/40 hover:-translate-y-1 transition-all duration-300">
              {msg.link3}<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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
            <span className="text-amber-600 font-semibold uppercase tracking-wider text-sm">{msg.span16}</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">{msg.h29}</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition">
              <h3 className="text-2xl font-bold mb-2">{msg.h33}</h3>
              <p className="text-gray-600 mb-6">{msg.p11}</p>
              <div className="flex items-baseline gap-1 mb-2">
                <p className="text-5xl font-bold text-gray-900">65</p>
                <p className="text-xl text-gray-500">€</p>
              </div>
              <p className="text-gray-500 mb-6">{msg.p12}</p>
              <ul className="space-y-2 text-gray-700 mb-8">
                {[msg.text18, msg.text19, msg.text2].map((l) => (
                  <li key={l} className="flex items-center gap-2">
                    <Icon.Check className="w-4 h-4 text-green-600" />
                    <span>{l}</span>
                  </li>
                ))}
              </ul>
              <Link href="/contacto" className="block text-center bg-gray-900 text-white py-3 rounded-full font-semibold hover:bg-black transition">
                {msg.link4}</Link>
            </div>

            <div className="relative bg-gradient-to-br from-amber-500 to-orange-500 p-8 rounded-3xl shadow-2xl shadow-amber-500/30 md:scale-105">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white text-amber-600 text-xs font-bold px-4 py-1.5 rounded-full shadow">
                {msg.div4}</div>
              <h3 className="text-2xl font-bold mb-2 text-white">{msg.h34}</h3>
              <p className="text-amber-100 mb-6">{msg.p13}</p>
              <div className="flex items-baseline gap-1 mb-2">
                <p className="text-5xl font-bold text-white">120</p>
                <p className="text-xl text-amber-100">€</p>
              </div>
              <p className="text-amber-100 mb-6">{msg.p14}</p>
              <ul className="space-y-2 text-white mb-8">
                {[msg.text20, msg.text21, msg.text22].map((l) => (
                  <li key={l} className="flex items-center gap-2">
                    <Icon.Check className="w-4 h-4 text-white" />
                    <span>{l}</span>
                  </li>
                ))}
              </ul>
              <Link href="/contacto" className="block text-center bg-white text-amber-600 py-3 rounded-full font-bold hover:bg-gray-100 transition">
                {msg.link4}</Link>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition">
              <h3 className="text-2xl font-bold mb-2">{msg.h35}</h3>
              <p className="text-gray-600 mb-6">{msg.p15}</p>
              <div className="flex items-baseline gap-1 mb-2">
                <p className="text-5xl font-bold text-gray-900">220</p>
                <p className="text-xl text-gray-500">€</p>
              </div>
              <p className="text-gray-500 mb-6">{msg.p16}</p>
              <ul className="space-y-2 text-gray-700 mb-8">
                {[msg.text23, msg.text24, msg.text25].map((l) => (
                  <li key={l} className="flex items-center gap-2">
                    <Icon.Check className="w-4 h-4 text-green-600" />
                    <span>{l}</span>
                  </li>
                ))}
              </ul>
              <Link href="/contacto" className="block text-center bg-gray-900 text-white py-3 rounded-full font-semibold hover:bg-black transition">
                {msg.link4}</Link>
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
              {msg.span17}</span>
            <h2 className="mt-6 text-4xl md:text-6xl font-bold tracking-tight bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-600 bg-clip-text text-transparent">
              {msg.h210}</h2>
            <p className="mt-5 text-lg text-neutral-500 max-w-2xl mx-auto leading-relaxed">
              {msg.p17}</p>
          </div>

          <div className="space-y-4">
            {[
              {
                q: msg.q1,
                a: msg.a1
              },
              {
                q: msg.q2,
                a: msg.a2
              },
              {
                q: msg.q3,
                a: msg.a3
              },
              {
                q: msg.q4,
                a: msg.a4
              },
              {
                q: msg.q5,
                a: msg.a5
              },
              {
                q: msg.q6,
                a: msg.a6
              },
              {
                q: msg.q7,
                a: msg.a7
              },
              {
                q: msg.q8,
                a: msg.a8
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
            <p className="text-neutral-500 mb-4">{msg.p18}</p>
            <Link 
              href="/contacto" 
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-neutral-900 text-white font-semibold hover:bg-amber-600 transition-colors duration-300"
            >
              {msg.link5}<svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ================= HIGHLIGHTS ================= */}
      <section className="py-24 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 text-center">

          <span className="text-amber-600 font-semibold uppercase tracking-wider text-sm">{msg.span18}</span>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">{msg.h211}</h2>

          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">

            {[
              { icon: Icon.Sun, title: msg.title4 },
              { icon: Icon.Camel, title: msg.text2 },
              { icon: Icon.Flame, title: msg.title5 },
              { icon: Icon.Moon, title: msg.title6 },
              { icon: Icon.Tent, title: msg.title7 },
              { icon: Icon.Utensils, title: msg.title8 },
              { icon: Icon.Sparkles, title: msg.title9 },
              { icon: Icon.MapPin, title: msg.title10 },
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
          src="/excursion/agafay/agafay7.webp"
          alt=""
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/60 to-black/80" />

        <div className="relative text-center text-white max-w-3xl mx-auto px-6">

          <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
            {msg.h212}{" "}<span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">{msg.span2}</span>
          </h2>

          <p className="mt-6 text-lg md:text-xl text-gray-200 leading-relaxed">
            {msg.p19}</p>

          <Link
            href="/contacto"
            className="mt-10 inline-flex items-center gap-2 bg-amber-600 px-10 py-5 rounded-full font-bold shadow-lg shadow-amber-600/40 hover:bg-amber-700 hover:shadow-amber-600/60 transition"
          >
            {msg.link6}<Icon.ArrowRight className="w-5 h-5" />
          </Link>

        </div>
      </section>

    </main>
  );
}

// ===== Textos por idioma (locales/*/pages/excursions/agafay.ts) =====
type Messages = typeof messagesEs
const MESSAGES: Record<Locale, Messages> = { es: messagesEs, en: messagesEn }
