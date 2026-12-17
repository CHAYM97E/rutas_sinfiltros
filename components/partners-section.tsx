"use client"

import { useState, useEffect } from "react"
import { localizePath, useLocale, type Locale } from "@/lib/i18n"
import { es as messagesEs } from "@/locales/es/components/partners-section"
import { en as messagesEn } from "@/locales/en/components/partners-section"

export default function PartnersSection() {
  const __locale = useLocale()
  const msg = MESSAGES[__locale]

  const [visibleLogos, setVisibleLogos] = useState<number[]>([])
  const [activeFilter, setActiveFilter] = useState<string>("all")

  const partners = [
    {
      name: "TripAdvisor",
      logo: "/logos/trip.webp",
      category: msg.category1,
      color: "from-green-400 to-emerald-500",
    },
    {
      name: "RutasSinFiltros",
      logo: "/logos/rutas.webp",
      category: msg.category2,
      color: "from-amber-400 to-orange-500",
    },
    {
      name: "Visa",
      logo: "/logos/vissa.webp",
      category: msg.category3,
      color: "from-blue-400 to-indigo-500",
    },
    {
      name: "Mastercard",
      logo: "/logos/Master.webp",
      category: msg.category3,
      color: "from-red-400 to-rose-500",
    },
    {
      name: "PayPal",
      logo: "/logos/pay.webp",
      category: msg.category3,
      color: "from-blue-500 to-cyan-500",
    },
    {
      name: "American Express",
      logo: "/logos/American Express.webp",
      category: msg.category3,
      color: "from-blue-600 to-blue-700",
    },
  ]

  const filters = ["all", msg.category1, msg.category3, msg.category2]

  const filteredPartners = activeFilter === "all" 
    ? partners 
    : partners.filter(p => p.category === activeFilter)

  // Scroll reveal animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute("data-index"))
            setTimeout(() => {
              setVisibleLogos((prev) => [...new Set([...prev, index])])
            }, index * 150)
          }
        })
      },
      { threshold: 0.1 }
    )

    document.querySelectorAll("[data-index]").forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [activeFilter])

  return (
    <section className="relative bg-background py-32 lg:py-40 overflow-hidden">
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Header with advanced animations */}
        <div className="mb-20 text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 backdrop-blur-sm animate-fade-in-down">
            <div className="relative">
              <div className="h-2 w-2 rounded-full bg-primary" />
              <div className="absolute inset-0 h-2 w-2 rounded-full bg-primary animate-ping" />
            </div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">
              {msg.p1}</p>
          </div>
          
          <h2 className="mb-6 text-4xl font-bold text-foreground lg:text-6xl tracking-tight animate-fade-in-up">
            {msg.h21}{" "}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-primary via-primary/80 to-primary bg-clip-text text-transparent">
                {msg.span1}</span>
              <span className="absolute -bottom-2 left-0 h-1 w-full bg-gradient-to-r from-primary to-transparent rounded-full" />
            </span>
            {" "}{msg.h22}<br />
            {msg.h23}{" "}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-primary via-primary/80 to-primary bg-clip-text text-transparent">
                {msg.span2}</span>
              <span className="absolute -bottom-2 left-0 h-1 w-full bg-gradient-to-r from-primary to-transparent rounded-full" />
            </span>
          </h2>
          
          <p className="mx-auto max-w-3xl text-lg text-muted-foreground leading-relaxed animate-fade-in-up-delay">
            {msg.p2}</p>
        </div>

        {/* Filter buttons */}
        <div className="mb-12 flex flex-wrap items-center justify-center gap-3 animate-fade-in-up-delay-2">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`relative px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeFilter === filter
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                  : "bg-card/50 text-foreground hover:bg-card border border-border/50"
              }`}
            >
              {activeFilter === filter && (
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary to-primary/80 animate-pulse-slow" />
              )}
              <span className="relative z-10 capitalize">{filter === "all" ? msg.text1 : filter}</span>
            </button>
          ))}
        </div>

        {/* Partners Grid - Premium Cards */}
        <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-6">
          {filteredPartners.map((partner, index) => (
            <div
              key={partner.name}
              data-index={index}
              className={`group relative transform transition-all duration-700 ${
                visibleLogos.includes(index)
                  ? "opacity-100 translate-y-0 scale-100"
                  : "opacity-0 translate-y-10 scale-95"
              }`}
            >
              {/* Card container */}
              <div className="relative h-48 rounded-3xl border border-border/50 bg-card/30 backdrop-blur-xl p-6 shadow-lg transition-all duration-500 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-4 hover:scale-105 hover:border-primary/40 overflow-hidden">
                {/* Animated gradient background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${partner.color} opacity-0 transition-opacity duration-500 group-hover:opacity-10`} />
                
                {/* Shimmer effect */}
                <div className="absolute inset-0 overflow-hidden rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer-fast" />
                </div>

                {/* Content */}
                <div className="relative z-10 flex h-full flex-col items-center justify-center gap-3">
                  {/* Logo container with glow */}
                  <div className="relative flex h-24 w-full items-center justify-center p-4">
                    <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${partner.color} opacity-0 blur-2xl transition-all duration-500 group-hover:opacity-30 group-hover:scale-125`} />
                    
                    <img
                      src={partner.logo}
                      alt={partner.name}
                      className="relative max-h-16 w-auto object-contain opacity-60 grayscale transition-all duration-500 group-hover:opacity-100 group-hover:grayscale-0 group-hover:scale-115"
                    />
                  </div>
                  
                  {/* Category badge */}
                  <span className={`rounded-full bg-gradient-to-r ${partner.color} px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:scale-110 shadow-lg`}>
                    {partner.category}
                  </span>
                </div>

                {/* Corner accents */}
                <div className="absolute right-4 top-4 h-2 w-2 rounded-full bg-primary/0 transition-all duration-500 group-hover:bg-primary group-hover:scale-200" />
                <div className="absolute left-4 bottom-4 h-2 w-2 rounded-full bg-primary/0 transition-all duration-500 group-hover:bg-primary group-hover:scale-200" />
              </div>
            </div>
          ))}
        </div>

        {/* Stats section */}
        <div className="mt-20 grid grid-cols-2 gap-6 md:grid-cols-4">
          {[
            { value: "50+", label: msg.label1, icon: "🤝" },
            { value: "100%", label: msg.label2, icon: "✓" },
            { value: "24/7", label: msg.label3, icon: "⚡" },
            { value: "5★", label: msg.label4, icon: "⭐" },
          ].map((stat, index) => (
            <div
              key={stat.label}
              className="group relative rounded-2xl border border-border/50 bg-card/30 backdrop-blur-sm p-6 text-center transition-all duration-300 hover:bg-card/50 hover:border-primary/30 hover:-translate-y-2"
            >
              <div className="mb-2 text-3xl">{stat.icon}</div>
              <p className="text-3xl font-bold text-foreground group-hover:text-primary transition-colors">
                {stat.value}
              </p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 text-center">
          <div className="relative inline-flex items-center gap-4 rounded-2xl border border-primary/20 bg-gradient-to-r from-primary/5 via-primary/10 to-primary/5 px-8 py-4 backdrop-blur-md shadow-2xl shadow-primary/10 overflow-hidden">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/20 via-transparent to-primary/20 animate-border-flow" />
            
            <p className="relative z-10 text-sm text-muted-foreground">
              {msg.p3}</p>
            <a 
              href={localizePath("/contacto", __locale)} 
              className="group relative z-10 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:shadow-lg hover:shadow-primary/25 hover:scale-105 overflow-hidden"
            >
              <span className="relative z-10">{msg.span3}</span>
              <svg 
                className="relative z-10 h-4 w-4 transition-transform group-hover:translate-x-1" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
              <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:translate-x-full transition-transform duration-700" />
            </a>
          </div>
        </div>

        {/* Trust indicators */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-8 text-xs text-muted-foreground/60">
          {[
            { icon: "✓", text: msg.label2 },
            { icon: "🔒", text: msg.text2 },
            { icon: "⭐", text: msg.text3 },
            { icon: "🌍", text: msg.text4 },
          ].map((item, index) => (
            <div key={index} className="flex items-center gap-2 group hover:text-primary transition-colors">
              <span className="text-lg group-hover:scale-125 transition-transform">{item.icon}</span>
              <span className="font-medium">{item.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Custom animations */}
      <style jsx global>{`
        @keyframes shimmer-fast {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-shimmer-fast {
          animation: shimmer-fast 1.5s infinite;
        }
        
        @keyframes fade-in-down {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-down {
          animation: fade-in-down 0.8s ease-out;
        }
        
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out 0.2s both;
        }
        
        .animate-fade-in-up-delay {
          animation: fade-in-up 0.8s ease-out 0.4s both;
        }
        
        .animate-fade-in-up-delay-2 {
          animation: fade-in-up 0.8s ease-out 0.6s both;
        }
        
        @keyframes pulse-slow {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        .animate-pulse-slow {
          animation: pulse-slow 2s ease-in-out infinite;
        }
        
        @keyframes border-flow {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-border-flow {
          animation: border-flow 3s linear infinite;
        }
      `}</style>
    </section>
  )
}

// ===== Textos por idioma (locales/*/components/partners-section.ts) =====
type Messages = typeof messagesEs
const MESSAGES: Record<Locale, Messages> = { es: messagesEs, en: messagesEn }
