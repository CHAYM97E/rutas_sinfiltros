"use client"

import Image from "next/image"
import Link from "@/components/localized-link"
import { 
  ArrowRight, MapPin, Clock, Star, Mountain, Waves, Compass, 
  Shield, Users, Award, Heart, CheckCircle, Phone, Mail, 
  Calendar, ChevronDown, Sparkles, Camera, Sun, Tent, Film,
  Zap, Globe, Clock3, TrendingUp
} from "lucide-react"
import { formatCurrency, useLocale, type Locale } from "@/lib/i18n"
import { es as messagesEs } from "@/locales/es/pages/excursions"
import { en as messagesEn } from "@/locales/en/pages/excursions"

export default function ExcursionsPage() {
  const __locale = useLocale()
  const msg = MESSAGES[__locale]

  return (
    <main className="bg-white overflow-x-hidden">

      {/* ================= HERO CINEMATIC ================= */}
      <section className="relative h-screen overflow-hidden">
        <Image
          src="/excursion/hero exu.webp"
          alt={msg.alt1}
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black/90" />
        
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-500/20 rounded-full blur-3xl animate-pulse delay-1000" />

        <div className="relative z-10 flex h-full items-center justify-center px-6">
          <div className="max-w-6xl text-center">
          
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-black text-white tracking-tighter leading-[0.9]">
              <span className="block">{msg.span1}</span>
              <span className="block bg-gradient-to-r from-orange-400 via-amber-400 to-orange-500 bg-clip-text text-transparent">
                {msg.span2}</span>
            </h1>

            <p className="mt-8 text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto leading-relaxed font-light">
              {msg.p1}<br />
              <span className="text-orange-400 font-semibold">{msg.span3}</span> {" "}{msg.p2}</p>

            <div className="mt-12 flex flex-col justify-center gap-5 sm:flex-row">
              <a
                href="#excursiones"
                className="group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 px-10 py-5 text-lg font-bold tracking-wide text-white shadow-2xl shadow-orange-500/50 transition-all duration-500 hover:shadow-orange-500/80 hover:-translate-y-2 hover:scale-105"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                <span className="relative z-10">{msg.span4}</span>
                <ArrowRight className="relative z-10 h-6 w-6 transition-transform duration-300 group-hover:translate-x-2" />
              </a>

              <Link
                href="/contacto"
                className="group flex items-center justify-center gap-3 rounded-full border-2 border-white/50 bg-white/10 backdrop-blur-xl px-10 py-5 text-lg font-bold text-white transition-all duration-500 hover:border-white hover:bg-white/20 hover:-translate-y-2"
              >
                {msg.link1}<ArrowRight className="h-6 w-6 transition-transform duration-300 group-hover:translate-x-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FLOATING STATS ================= */}
      <section className="relative z-2 -mt-2 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 rounded-3xl bg-white/90 backdrop-blur-xl p-10 shadow-2xl shadow-gray-900/20 border border-white/50">
            {[
              { value: "12+", label: msg.label1, icon: Compass, color: "from-orange-500 to-amber-500" },
              { value: "5000+", label: msg.label2, icon: Users, color: "from-blue-500 to-cyan-500" },
              { value: "4.9★", label: msg.label3, icon: Star, color: "from-amber-500 to-yellow-500" },
              { value: "24/7", label: msg.label4, icon: Phone, color: "from-green-500 to-emerald-500" },
            ].map((stat, i) => (
              <div key={i} className="text-center group cursor-pointer">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${stat.color} mb-4 shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                  <stat.icon className="h-8 w-8 text-white" />
                </div>
                <div className="text-4xl font-black text-gray-900 mb-1">{stat.value}</div>
                <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= INFO CARDS ================= */}
      <section className="py-20 bg-gradient-to-b from-blue-50 to-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { icon: Shield, title: msg.title1, desc: msg.desc1, color: "from-blue-500 to-cyan-500", bg: "bg-blue-50" },
              { icon: Zap, title: msg.title2, desc: msg.desc2, color: "from-green-500 to-emerald-500", bg: "bg-green-50" },
              { icon: Heart, title: msg.title3, desc: msg.desc3, color: "from-purple-500 to-pink-500", bg: "bg-purple-50" },
            ].map((item, i) => (
              <div key={i} className="group relative">
                <div className={`absolute inset-0 bg-gradient-to-br ${item.color} rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl`} />
                <div className={`relative ${item.bg} rounded-3xl p-8 border border-white/50 backdrop-blur-xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2`}>
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} shadow-lg mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                    <item.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= EXCURSIONES DE UN DÍA - MARRAKECH ================= */}
      <section id="excursiones" className="scroll-mt-24 py-32 bg-gradient-to-b from-white via-orange-50/20 to-white">
        <div className="mx-auto max-w-7xl px-6">
          
          <div className="mb-20 text-center">
            <span className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-3 text-sm font-bold uppercase tracking-wider text-white shadow-lg shadow-orange-500/30">
              <MapPin className="h-5 w-5" />
              {msg.span5}</span>
            <h2 className="mt-8 text-5xl md:text-7xl font-black text-gray-900 tracking-tighter">
              {msg.h21}{" "}<span className="bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">{msg.span6}</span>
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-xl text-gray-600 leading-relaxed">
              {msg.p3}</p>
          </div>

          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">

            {/* OURIKA */}
            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 to-amber-500 rounded-[2rem] opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />
              <div className="relative overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-gray-100 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src="/excursion/OURIKA/ourika.webp" alt={msg.alt2} fill className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute top-4 left-4 flex items-center gap-2 rounded-full bg-white/95 backdrop-blur-sm px-4 py-2 text-xs font-bold text-gray-900 shadow-lg">
                    <Waves className="h-4 w-4 text-orange-500" /> {" "}{msg.div1}</div>
                  <div className="absolute top-4 right-4 flex items-center gap-1 rounded-full bg-amber-400 px-4 py-2 text-xs font-bold text-white shadow-lg">
                    <Star className="h-4 w-4 fill-white" /> 4.9
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                    <span className="flex items-center gap-2 text-sm font-semibold"><Clock className="h-4 w-4" /> {" "}{msg.span7}</span>
                    <span className="flex items-center gap-2 text-sm font-semibold"><MapPin className="h-4 w-4" /> {" "}{msg.span8}</span>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-3xl font-black text-gray-900 group-hover:text-orange-600 transition-colors">{msg.alt2}</h3>
                  <p className="mt-4 text-gray-600 leading-relaxed">{msg.p4}</p>
                  <ul className="mt-6 space-y-3">
                    {[msg.text1, msg.text2, msg.text3].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-gray-700">
                        <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 pt-6 border-t-2 border-gray-100">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <span className="text-xs text-gray-500 uppercase tracking-wider">{msg.span9}</span>
                        <div className="text-3xl font-black text-orange-600">{formatCurrency(35, __locale)}</div>
                      </div>
                      <div className="text-right">
                        <span className="text-xs text-gray-500 uppercase tracking-wider">{msg.span10}</span>
                        <div className="text-lg font-bold text-gray-900">{msg.div2}</div>
                      </div>
                    </div>
                    <Link href="/excursions/ourika" className="w-full inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-8 py-4 text-base font-bold text-white shadow-lg shadow-orange-500/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                      {msg.link2}{" "}<ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-2" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* OUZOUD */}
            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 to-amber-500 rounded-[2rem] opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />
              <div className="relative overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-gray-100 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl">
                <div className="absolute top-0 left-0 right-0 z-20 bg-gradient-to-r from-orange-500 to-amber-500 py-3 text-center text-xs font-black uppercase tracking-wider text-white shadow-lg">
                   {msg.div3}</div>
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src="/excursion/ouzoud/ouzoud.webp" alt={msg.alt3} fill className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute top-4 left-4 flex items-center gap-2 rounded-full bg-white/95 backdrop-blur-sm px-4 py-2 text-xs font-bold text-gray-900 shadow-lg">
                    <Waves className="h-4 w-4 text-blue-500" /> {" "}{msg.div4}</div>
                  <div className="absolute top-4 right-4 flex items-center gap-1 rounded-full bg-amber-400 px-4 py-2 text-xs font-bold text-white shadow-lg">
                    <Star className="h-4 w-4 fill-white" /> 5.0
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                    <span className="flex items-center gap-2 text-sm font-semibold"><Clock className="h-4 w-4" /> {" "}{msg.span7}</span>
                    <span className="flex items-center gap-2 text-sm font-semibold"><MapPin className="h-4 w-4" /> {" "}{msg.span11}</span>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-3xl font-black text-gray-900 group-hover:text-orange-600 transition-colors">{msg.alt3}</h3>
                  <p className="mt-4 text-gray-600 leading-relaxed">{msg.p5}</p>
                  <ul className="mt-6 space-y-3">
                    {[msg.text4, msg.text5, msg.text6].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-gray-700">
                        <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 pt-6 border-t-2 border-gray-100">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <span className="text-xs text-gray-500 uppercase tracking-wider">{msg.span9}</span>
                        <div className="text-3xl font-black text-orange-600">{formatCurrency(40, __locale)}</div>
                      </div>
                      <div className="text-right">
                        <span className="text-xs text-gray-500 uppercase tracking-wider">{msg.span10}</span>
                        <div className="text-lg font-bold text-gray-900">{msg.div5}</div>
                      </div>
                    </div>
                    <Link href="/excursions/ouzoud" className="w-full inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-8 py-4 text-base font-bold text-white shadow-lg shadow-orange-500/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                      {msg.link2}{" "}<ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-2" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* AGAFAY */}
            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 to-amber-500 rounded-[2rem] opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />
              <div className="relative overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-gray-100 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src="/excursion/agafay/agafay.webp" alt={msg.alt4} fill className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute top-4 left-4 flex items-center gap-2 rounded-full bg-white/95 backdrop-blur-sm px-4 py-2 text-xs font-bold text-gray-900 shadow-lg">
                    <Tent className="h-4 w-4 text-amber-600" /> {" "}{msg.div6}</div>
                  <div className="absolute top-4 right-4 flex items-center gap-1 rounded-full bg-amber-400 px-4 py-2 text-xs font-bold text-white shadow-lg">
                    <Star className="h-4 w-4 fill-white" /> 4.9
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                    <span className="flex items-center gap-2 text-sm font-semibold"><Clock className="h-4 w-4" /> {" "}{msg.span12}</span>
                    <span className="flex items-center gap-2 text-sm font-semibold"><MapPin className="h-4 w-4" /> {" "}{msg.span13}</span>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-3xl font-black text-gray-900 group-hover:text-orange-600 transition-colors">{msg.alt4}</h3>
                  <p className="mt-4 text-gray-600 leading-relaxed">{msg.p6}</p>
                  <ul className="mt-6 space-y-3">
                    {[msg.text7, msg.text8, msg.text9].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-gray-700">
                        <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 pt-6 border-t-2 border-gray-100">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <span className="text-xs text-gray-500 uppercase tracking-wider">{msg.span9}</span>
                        <div className="text-3xl font-black text-orange-600">{formatCurrency(50, __locale)}</div>
                      </div>
                      <div className="text-right">
                        <span className="text-xs text-gray-500 uppercase tracking-wider">{msg.span10}</span>
                        <div className="text-lg font-bold text-gray-900">{msg.div7}</div>
                      </div>
                    </div>
                    <Link href="/excursions/agafay" className="w-full inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-8 py-4 text-base font-bold text-white shadow-lg shadow-orange-500/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                      {msg.link2}{" "}<ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-2" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* ESSAOUIRA */}
            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-[2rem] opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />
              <div className="relative overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-gray-100 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src="/excursion/essaouira/essaouira1.webp" alt={msg.alt5} fill className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute top-4 left-4 flex items-center gap-2 rounded-full bg-white/95 backdrop-blur-sm px-4 py-2 text-xs font-bold text-gray-900 shadow-lg">
                    <Waves className="h-4 w-4 text-blue-500" /> {" "}{msg.div8}</div>
                  <div className="absolute top-4 right-4 flex items-center gap-1 rounded-full bg-amber-400 px-4 py-2 text-xs font-bold text-white shadow-lg">
                    <Star className="h-4 w-4 fill-white" /> 4.8
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                    <span className="flex items-center gap-2 text-sm font-semibold"><Clock className="h-4 w-4" /> {" "}{msg.span7}</span>
                    <span className="flex items-center gap-2 text-sm font-semibold"><MapPin className="h-4 w-4" /> {" "}{msg.span14}</span>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-3xl font-black text-gray-900 group-hover:text-blue-600 transition-colors">{msg.alt5}</h3>
                  <p className="mt-4 text-gray-600 leading-relaxed">{msg.p7}</p>
                  <ul className="mt-6 space-y-3">
                    {[msg.text10, msg.text11, msg.text12].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-gray-700">
                        <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 pt-6 border-t-2 border-gray-100">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <span className="text-xs text-gray-500 uppercase tracking-wider">{msg.span9}</span>
                        <div className="text-3xl font-black text-blue-600">{formatCurrency(40, __locale)}</div>
                      </div>
                      <div className="text-right">
                        <span className="text-xs text-gray-500 uppercase tracking-wider">{msg.span10}</span>
                        <div className="text-lg font-bold text-gray-900">{msg.div5}</div>
                      </div>
                    </div>
                    <Link href="/excursions/essaouira" className="w-full inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 px-8 py-4 text-base font-bold text-white shadow-lg shadow-blue-500/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                      {msg.link2}{" "}<ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-2" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* AIT BEN HADDOU */}
            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-amber-600 to-orange-600 rounded-[2rem] opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />
              <div className="relative overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-gray-100 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl">
                <div className="absolute top-0 left-0 right-0 z-20 bg-gradient-to-r from-amber-600 to-orange-600 py-3 text-center text-xs font-black uppercase tracking-wider text-white shadow-lg">
                   {msg.div9}</div>
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src="/excursion/aitbenhadou/aitbenhaddou4.webp" alt={msg.alt6} fill className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute top-4 left-4 flex items-center gap-2 rounded-full bg-white/95 backdrop-blur-sm px-4 py-2 text-xs font-bold text-gray-900 shadow-lg">
                    <Film className="h-4 w-4 text-amber-600" /> {" "}{msg.div10}</div>
                  <div className="absolute top-4 right-4 flex items-center gap-1 rounded-full bg-amber-400 px-4 py-2 text-xs font-bold text-white shadow-lg">
                    <Star className="h-4 w-4 fill-white" /> 5.0
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                    <span className="flex items-center gap-2 text-sm font-semibold"><Clock className="h-4 w-4" /> {" "}{msg.span7}</span>
                    <span className="flex items-center gap-2 text-sm font-semibold"><MapPin className="h-4 w-4" /> {" "}{msg.span15}</span>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-3xl font-black text-gray-900 group-hover:text-amber-600 transition-colors">{msg.alt6}</h3>
                  <p className="mt-4 text-gray-600 leading-relaxed">{msg.p8}</p>
                  <ul className="mt-6 space-y-3">
                    {[msg.text13, msg.text14, msg.text15].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-gray-700">
                        <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 pt-6 border-t-2 border-gray-100">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <span className="text-xs text-gray-500 uppercase tracking-wider">{msg.span9}</span>
                        <div className="text-3xl font-black text-amber-600">{formatCurrency(45, __locale)}</div>
                      </div>
                      <div className="text-right">
                        <span className="text-xs text-gray-500 uppercase tracking-wider">{msg.span10}</span>
                        <div className="text-lg font-bold text-gray-900">{msg.div5}</div>
                      </div>
                    </div>
                    <Link href="/excursions/ait-ben-haddou" className="w-full inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-amber-600 to-orange-600 px-8 py-4 text-base font-bold text-white shadow-lg shadow-amber-600/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                      {msg.link2}{" "}<ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-2" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* IMLIL */}
            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-green-500 to-emerald-500 rounded-[2rem] opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />
              <div className="relative overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-gray-100 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src="/excursion/imlil/imlil.webp" alt={msg.alt7} fill className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute top-4 left-4 flex items-center gap-2 rounded-full bg-white/95 backdrop-blur-sm px-4 py-2 text-xs font-bold text-gray-900 shadow-lg">
                    <Mountain className="h-4 w-4 text-green-600" /> {" "}{msg.div11}</div>
                  <div className="absolute top-4 right-4 flex items-center gap-1 rounded-full bg-amber-400 px-4 py-2 text-xs font-bold text-white shadow-lg">
                    <Star className="h-4 w-4 fill-white" /> 4.9
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                    <span className="flex items-center gap-2 text-sm font-semibold"><Clock className="h-4 w-4" /> {" "}{msg.span7}</span>
                    <span className="flex items-center gap-2 text-sm font-semibold"><MapPin className="h-4 w-4" /> {" "}{msg.span16}</span>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-3xl font-black text-gray-900 group-hover:text-green-600 transition-colors">{msg.h31}</h3>
                  <p className="mt-4 text-gray-600 leading-relaxed">{msg.p9}</p>
                  <ul className="mt-6 space-y-3">
                    {[msg.text16, msg.text17, msg.text18].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-gray-700">
                        <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 pt-6 border-t-2 border-gray-100">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <span className="text-xs text-gray-500 uppercase tracking-wider">{msg.span9}</span>
                        <div className="text-3xl font-black text-green-600">{formatCurrency(50, __locale)}</div>
                      </div>
                      <div className="text-right">
                        <span className="text-xs text-gray-500 uppercase tracking-wider">{msg.span10}</span>
                        <div className="text-lg font-bold text-gray-900">{msg.div2}</div>
                      </div>
                    </div>
                    <Link href="/excursions/imlil" className="w-full inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 px-8 py-4 text-base font-bold text-white shadow-lg shadow-green-500/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                      {msg.link2}{" "}<ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-2" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= AVENTURAS DE VARIOS DÍAS ================= */}
      <section className="py-32 bg-gradient-to-b from-amber-50/30 via-white to-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-20 text-center">
            <span className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-6 py-3 text-sm font-bold uppercase tracking-wider text-white shadow-lg shadow-amber-500/30">
              <Tent className="h-5 w-5" />
              {msg.span17}</span>
            <h2 className="mt-8 text-5xl md:text-7xl font-black text-gray-900 tracking-tighter">
              {msg.h22}{" "}<span className="bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">{msg.span18}</span>
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-xl text-gray-600 leading-relaxed">
              {msg.p10}</p>
          </div>

          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">

            {/* MERZOUGA */}
            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-amber-500 to-orange-600 rounded-[2rem] opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />
              <div className="relative overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-gray-100 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl">
                <div className="absolute top-0 left-0 right-0 z-20 bg-gradient-to-r from-amber-500 to-orange-600 py-3 text-center text-xs font-black uppercase tracking-wider text-white shadow-lg">
                   {msg.div12}</div>
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src="/excursion/merzouga/merzouga.webp" alt={msg.alt8} fill className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute top-4 left-4 flex items-center gap-2 rounded-full bg-white/95 backdrop-blur-sm px-4 py-2 text-xs font-bold text-gray-900 shadow-lg">
                    <Tent className="h-4 w-4 text-orange-600" /> {" "}{msg.div13}</div>
                  <div className="absolute top-4 right-4 flex items-center gap-1 rounded-full bg-amber-400 px-4 py-2 text-xs font-bold text-white shadow-lg">
                    <Star className="h-4 w-4 fill-white" /> 5.0
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                    <span className="flex items-center gap-2 text-sm font-semibold"><Clock className="h-4 w-4" /> {" "}{msg.span19}</span>
                    <span className="flex items-center gap-2 text-sm font-semibold"><MapPin className="h-4 w-4" /> {" "}{msg.span20}</span>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-3xl font-black text-gray-900 group-hover:text-amber-600 transition-colors">{msg.h32}</h3>
                  <p className="mt-4 text-gray-600 leading-relaxed">{msg.p11}</p>
                  <ul className="mt-6 space-y-3">
                    {[msg.text19, msg.text20, msg.text7].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-gray-700">
                        <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 pt-6 border-t-2 border-gray-100">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <span className="text-xs text-gray-500 uppercase tracking-wider">{msg.span9}</span>
                        <div className="text-3xl font-black text-amber-600">{formatCurrency(150, __locale)}</div>
                      </div>
                      <div className="text-right">
                        <span className="text-xs text-gray-500 uppercase tracking-wider">{msg.span10}</span>
                        <div className="text-lg font-bold text-gray-900">{msg.div14}</div>
                      </div>
                    </div>
                    <Link href="/excursions/merzouga" className="w-full inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-8 py-4 text-base font-bold text-white shadow-lg shadow-amber-500/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                      {msg.link2}{" "}<ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-2" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* ZAGORA */}
            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-amber-500 to-orange-600 rounded-[2rem] opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />
              <div className="relative overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-gray-100 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src="/excursion/zagora/zagora.webp" alt={msg.alt9} fill className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute top-4 left-4 flex items-center gap-2 rounded-full bg-white/95 backdrop-blur-sm px-4 py-2 text-xs font-bold text-gray-900 shadow-lg">
                    <Sun className="h-4 w-4 text-amber-600" /> {" "}{msg.div6}</div>
                  <div className="absolute top-4 right-4 flex items-center gap-1 rounded-full bg-amber-400 px-4 py-2 text-xs font-bold text-white shadow-lg">
                    <Star className="h-4 w-4 fill-white" /> 4.8
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                    <span className="flex items-center gap-2 text-sm font-semibold"><Clock className="h-4 w-4" /> {" "}{msg.span21}</span>
                    <span className="flex items-center gap-2 text-sm font-semibold"><MapPin className="h-4 w-4" /> {" "}{msg.span22}</span>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-3xl font-black text-gray-900 group-hover:text-amber-600 transition-colors">{msg.h33}</h3>
                 <p className="mt-4 text-gray-600 leading-relaxed">{msg.p12}</p>
                  <ul className="mt-6 space-y-3">
                    {[msg.text21, msg.text22, msg.text23].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-gray-700">
                        <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 pt-6 border-t-2 border-gray-100">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <span className="text-xs text-gray-500 uppercase tracking-wider">{msg.span9}</span>
                        <div className="text-3xl font-black text-amber-600">{formatCurrency(120, __locale)}</div>
                      </div>
                      <div className="text-right">
                        <span className="text-xs text-gray-500 uppercase tracking-wider">{msg.span10}</span>
                        <div className="text-lg font-bold text-gray-900">{msg.div15}</div>
                      </div>
                    </div>
                    <Link href="/excursions/zagora" className="w-full inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-8 py-4 text-base font-bold text-white shadow-lg shadow-amber-500/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                      {msg.link2}{" "}<ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-2" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* OUARZAZATE */}
            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-red-500 to-orange-600 rounded-[2rem] opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />
              <div className="relative overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-gray-100 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src="/excursion/Ouarzazate/ouarzazate8.webp" alt={msg.alt10} fill className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute top-4 left-4 flex items-center gap-2 rounded-full bg-white/95 backdrop-blur-sm px-4 py-2 text-xs font-bold text-gray-900 shadow-lg">
                    <Film className="h-4 w-4 text-red-600" /> {" "}{msg.div10}</div>
                  <div className="absolute top-4 right-4 flex items-center gap-1 rounded-full bg-amber-400 px-4 py-2 text-xs font-bold text-white shadow-lg">
                    <Star className="h-4 w-4 fill-white" /> 4.9
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                    <span className="flex items-center gap-2 text-sm font-semibold"><Clock className="h-4 w-4" /> {" "}{msg.span23}</span>
                    <span className="flex items-center gap-2 text-sm font-semibold"><MapPin className="h-4 w-4" /> {" "}{msg.span15}</span>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-3xl font-black text-gray-900 group-hover:text-red-600 transition-colors">{msg.alt10}</h3>
                  <p className="mt-4 text-gray-600 leading-relaxed">{msg.p13}</p>
                  <ul className="mt-6 space-y-3">
                    {[msg.text24, msg.text25, msg.text26].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-gray-700">
                        <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 pt-6 border-t-2 border-gray-100">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <span className="text-xs text-gray-500 uppercase tracking-wider">{msg.span9}</span>
                        <div className="text-3xl font-black text-red-600">{formatCurrency(60, __locale)}</div>
                      </div>
                      <div className="text-right">
                        <span className="text-xs text-gray-500 uppercase tracking-wider">{msg.span10}</span>
                        <div className="text-lg font-bold text-gray-900">{msg.div16}</div>
                      </div>
                    </div>
                    <Link href="/excursions/ouarzazate" className="w-full inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-red-500 to-orange-600 px-8 py-4 text-base font-bold text-white shadow-lg shadow-red-500/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                      {msg.link2}{" "}<ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-2" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= EXCURSIONES DESDE FEZ ================= */}
      <section className="py-32 bg-gradient-to-b from-white to-orange-50/30">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-20 text-center">
            <span className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-3 text-sm font-bold uppercase tracking-wider text-white shadow-lg shadow-purple-500/30">
              <MapPin className="h-5 w-5" />
              {msg.span24}</span>
            <h2 className="mt-8 text-5xl md:text-7xl font-black text-gray-900 tracking-tighter">
              {msg.h21}{" "}<span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">{msg.span25}</span> {" "}{msg.h23}</h2>
            <p className="mx-auto mt-6 max-w-2xl text-xl text-gray-600 leading-relaxed">
              {msg.p14}</p>
          </div>

          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">

            {/* AZROU */}
            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-green-500 to-emerald-500 rounded-[2rem] opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />
              <div className="relative overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-gray-100 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src="/excursion/azrou/azrou.webp" alt={msg.alt11} fill className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute top-4 left-4 flex items-center gap-2 rounded-full bg-white/95 backdrop-blur-sm px-4 py-2 text-xs font-bold text-gray-900 shadow-lg">
                    <Mountain className="h-4 w-4 text-green-600" /> {" "}{msg.div17}</div>
                  <div className="absolute top-4 right-4 flex items-center gap-1 rounded-full bg-amber-400 px-4 py-2 text-xs font-bold text-white shadow-lg">
                    <Star className="h-4 w-4 fill-white" /> 4.8
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                    <span className="flex items-center gap-2 text-sm font-semibold"><Clock className="h-4 w-4" /> {" "}{msg.span7}</span>
                    <span className="flex items-center gap-2 text-sm font-semibold"><MapPin className="h-4 w-4" /> {" "}{msg.span26}</span>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-3xl font-black text-gray-900 group-hover:text-green-600 transition-colors">{msg.alt11}</h3>
                  <p className="mt-4 text-gray-600 leading-relaxed">{msg.p15}</p>
                  <ul className="mt-6 space-y-3">
                    {[msg.text27, msg.text28, msg.text29].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-gray-700">
                        <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 pt-6 border-t-2 border-gray-100">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <span className="text-xs text-gray-500 uppercase tracking-wider">{msg.span9}</span>
                        <div className="text-3xl font-black text-green-600">{formatCurrency(45, __locale)}</div>
                      </div>
                      <div className="text-right">
                        <span className="text-xs text-gray-500 uppercase tracking-wider">{msg.span10}</span>
                        <div className="text-lg font-bold text-gray-900">{msg.div2}</div>
                      </div>
                    </div>
                    <Link href="/excursions/azrou" className="w-full inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 px-8 py-4 text-base font-bold text-white shadow-lg shadow-green-500/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                      {msg.link2}{" "}<ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-2" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* MEKNES */}
            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-[2rem] opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />
              <div className="relative overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-gray-100 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src="/excursion/meknes/meknes.webp" alt={msg.alt12} fill className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute top-4 left-4 flex items-center gap-2 rounded-full bg-white/95 backdrop-blur-sm px-4 py-2 text-xs font-bold text-gray-900 shadow-lg">
                    <MapPin className="h-4 w-4 text-purple-600" /> {" "}{msg.div18}</div>
                  <div className="absolute top-4 right-4 flex items-center gap-1 rounded-full bg-amber-400 px-4 py-2 text-xs font-bold text-white shadow-lg">
                    <Star className="h-4 w-4 fill-white" /> 4.8
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                    <span className="flex items-center gap-2 text-sm font-semibold"><Clock className="h-4 w-4" /> {" "}{msg.span7}</span>
                    <span className="flex items-center gap-2 text-sm font-semibold"><MapPin className="h-4 w-4" /> {" "}{msg.span8}</span>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-3xl font-black text-gray-900 group-hover:text-purple-600 transition-colors">{msg.h34}</h3>
                  <p className="mt-4 text-gray-600 leading-relaxed">{msg.p16}</p>
                  <ul className="mt-6 space-y-3">
                    {[msg.text30, msg.text31, msg.text32].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-gray-700">
                        <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 pt-6 border-t-2 border-gray-100">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <span className="text-xs text-gray-500 uppercase tracking-wider">{msg.span9}</span>
                        <div className="text-3xl font-black text-purple-600">{formatCurrency(50, __locale)}</div>
                      </div>
                      <div className="text-right">
                        <span className="text-xs text-gray-500 uppercase tracking-wider">{msg.span10}</span>
                        <div className="text-lg font-bold text-gray-900">{msg.div19}</div>
                      </div>
                    </div>
                    <Link href="/excursions/meknes" className="w-full inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 px-8 py-4 text-base font-bold text-white shadow-lg shadow-purple-500/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                      {msg.link2}{" "}<ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-2" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* CHEFCHAOUEN */}
            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-[2rem] opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />
              <div className="relative overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-gray-100 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl">
                <div className="absolute top-0 left-0 right-0 z-20 bg-gradient-to-r from-blue-500 to-cyan-500 py-3 text-center text-xs font-black uppercase tracking-wider text-white shadow-lg">
                  {msg.div20}</div>
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src="/excursion/chefchaouen/chefchaouen0.webp" alt={msg.alt13} fill className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute top-4 left-4 flex items-center gap-2 rounded-full bg-white/95 backdrop-blur-sm px-4 py-2 text-xs font-bold text-gray-900 shadow-lg">
                    <MapPin className="h-4 w-4 text-blue-500" /> {" "}{msg.div21}</div>
                  <div className="absolute top-4 right-4 flex items-center gap-1 rounded-full bg-amber-400 px-4 py-2 text-xs font-bold text-white shadow-lg">
                    <Star className="h-4 w-4 fill-white" /> 5.0
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                    <span className="flex items-center gap-2 text-sm font-semibold"><Clock className="h-4 w-4" /> {" "}{msg.span7}</span>
                    <span className="flex items-center gap-2 text-sm font-semibold"><MapPin className="h-4 w-4" /> {" "}{msg.span15}</span>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-3xl font-black text-gray-900 group-hover:text-blue-600 transition-colors">{msg.alt13}</h3>
                  <p className="mt-4 text-gray-600 leading-relaxed">{msg.p17}</p>
                  <ul className="mt-6 space-y-3">
                    {[msg.text33, msg.text34, msg.text35].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-gray-700">
                        <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 pt-6 border-t-2 border-gray-100">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <span className="text-xs text-gray-500 uppercase tracking-wider">{msg.span9}</span>
                        <div className="text-3xl font-black text-blue-600">{formatCurrency(55, __locale)}</div>
                      </div>
                      <div className="text-right">
                        <span className="text-xs text-gray-500 uppercase tracking-wider">{msg.span10}</span>
                        <div className="text-lg font-bold text-gray-900">{msg.div5}</div>
                      </div>
                    </div>
                    <Link href="/excursions/chefchaouen" className="w-full inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 px-8 py-4 text-base font-bold text-white shadow-lg shadow-blue-500/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                      {msg.link2}{" "}<ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-2" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= CTA FINAL ================= */}
      <section className="relative py-32 overflow-hidden">
        <Image src="/excursion/agafay/agafay.webp" alt={msg.alt14} fill className="object-cover scale-110" />
        <div className="absolute inset-0 bg-gradient-to-r from-orange-600/95 via-orange-500/90 to-amber-600/95" />
        
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse delay-1000" />

        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter">{msg.h24}</h2>
          <p className="mt-8 text-2xl text-white/90 max-w-2xl mx-auto leading-relaxed">
            {msg.p18}</p>

          <div className="mt-12 flex flex-col justify-center gap-5 sm:flex-row">
            <Link href="/contacto" className="group inline-flex items-center justify-center gap-3 rounded-full bg-white px-12 py-6 text-xl font-black text-orange-600 shadow-2xl transition-all duration-500 hover:-translate-y-2 hover:shadow-white/50 hover:scale-105">
              <Calendar className="h-6 w-6" /> {" "}{msg.link3}{" "}<ArrowRight className="h-6 w-6 transition-transform duration-300 group-hover:translate-x-2" />
            </Link>
            <a href="tel:+212600000000" className="inline-flex items-center justify-center gap-3 rounded-full border-2 border-white bg-white/10 backdrop-blur-xl px-12 py-6 text-xl font-black text-white transition-all duration-500 hover:bg-white/20 hover:-translate-y-2">
              <Phone className="h-6 w-6" /> +212 682 986 510
            </a>
          </div>

          <div className="mt-16 flex flex-col sm:flex-row justify-center gap-8 text-white/90">
            <div className="flex items-center justify-center gap-3"><Mail className="h-6 w-6" /><span className="text-lg">{msg.span27}</span></div>
            <div className="flex items-center justify-center gap-3"><MapPin className="h-6 w-6" /><span className="text-lg">{msg.span28}</span></div>
          </div>
        </div>
      </section>

    </main>
  )
}

// ===== Textos por idioma (locales/*/pages/excursions.ts) =====
type Messages = typeof messagesEs
const MESSAGES: Record<Locale, Messages> = { es: messagesEs, en: messagesEn }
