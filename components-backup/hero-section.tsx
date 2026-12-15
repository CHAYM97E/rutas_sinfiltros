"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ChevronDown, Phone, Star } from "lucide-react"

export function HeroSection() {
  return (
    <section 
      className="relative min-h-screen overflow-hidden"
      aria-label="Hero section - Discover Morocco"
    >
      {/* Background Image with Blur Placeholder */}
      <Image
        src="/images/hero-desert.webp"
        alt="Discover Morocco - Desert landscape"
        fill
        priority
        placeholder="blur"
        blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWEREiIT/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAhEQACAQIHAAAAAAAAAAAAAAAAAQIRAxJRkaGx0f/aAAwDAQACEQMRAD8AKoDnXa1m8LqK9zLJGySxvG+DkEYI/WvQK8R03+86f+1R/8AaK9uoFFFBQooooP/Z"
        className="object-cover transition-transform duration-[3000ms] ease-out"
        sizes="100vw"
      />

      {/* Dark overlay with gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80" />

      {/* Animated gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30 animate-pulse" style={{ animationDuration: '8s' }} />

      {/* Content Container */}
      <div className="relative z-10 flex min-h-screen items-center justify-center px-6 pt-24 pb-20">
        <div className="mx-auto max-w-4xl text-center text-white transition-all duration-1000 ease-out opacity-100 translate-y-0">
          
          {/* Badge with glow effect */}
          <div 
            className="group mb-8 inline-flex items-center rounded-full border border-white/20 bg-white/10 px-6 py-2.5 text-[10px] font-semibold uppercase tracking-[0.35em] text-white/90 backdrop-blur-md transition-all duration-300 hover:border-[#FF7A00]/50 hover:bg-white/15 hover:shadow-[0_0_20px_rgba(255,122,0,0.3)]"
            role="banner"
          >
            <span className="text-white">RUTA</span>
            <span className="mx-3 text-[#FF7A00]">|</span>
            <span className="text-white">SIN FILTROS</span>
          </div>

          {/* Main Title with stagger animation */}
          <h1 className="mb-2 text-6xl font-extrabold leading-[0.95] tracking-tight sm:text-7xl md:text-8xl lg:text-9xl">
            <span className="block text-white drop-shadow-[0_4px_20px_rgba(255,255,255,0.3)] transition-all duration-1000 opacity-100 translate-y-0">
              Marruecos
            </span>

            <span className="block text-[#FF7A00] drop-shadow-[0_4px_20px_rgba(255,122,0,0.4)] transition-all duration-1000 opacity-100 translate-y-0">
              Te Espera
            </span>
          </h1>

          {/* Categories with icons */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-[9px] font-semibold uppercase tracking-[0.25em] text-white/80 sm:text-[10px] transition-all duration-1000 opacity-100 translate-y-0">
            <span className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-[#FF7A00]" />
              TOURS PRIVADOS
            </span>
            <span className="text-[#FF7A00]">•</span>
            <span className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-[#FF7A00]" />
              CIUDADES IMPERIALES
            </span>
            <span className="text-[#FF7A00]">•</span>
            <span className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-[#FF7A00]" />
              EXPERIENCIAS ÚNICAS
            </span>
          </div>

          {/* Description */}
          <p className="mx-auto mt-8 max-w-2xl text-sm leading-7 text-white/85 sm:text-base sm:leading-8 transition-all duration-1000 opacity-100 translate-y-0">
            Descubre Marruecos auténtico con los mejores guías locales.
            Desde el Sahara hasta Marrakech y Fez, vive aventuras, cultura
            y confort en experiencias únicas.
          </p>

          {/* Buttons with advanced hover effects */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row transition-all duration-1000 opacity-100 translate-y-0">
            <Link
              href="/tours"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[#FF7A00] px-8 py-4 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(255,122,0,0.4)] transition-all duration-300 hover:scale-105 hover:shadow-[0_15px_40px_rgba(255,122,0,0.6)] focus:outline-none focus:ring-2 focus:ring-[#FF7A00] focus:ring-offset-2 focus:ring-offset-black"
              aria-label="View all available tours"
            >
              <span className="relative z-10">Ver Tours</span>
              <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#FF7A00] to-[#FF8C1A] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </Link>

            <Link
              href="/contacto"
              className="group inline-flex items-center gap-2 rounded-full border-2 border-white/30 bg-white/10 px-8 py-4 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:border-white/60 hover:bg-white hover:text-black hover:shadow-[0_10px_30px_rgba(255,255,255,0.2)] focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black"
              aria-label="Start planning your trip"
            >
              <span>Prepara Tu Viaje</span>
              <Phone className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12" />
            </Link>
          </div>

          {/* Trust indicators */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-[10px] uppercase tracking-wider text-white/60 transition-all duration-1000 opacity-100 translate-y-0">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-0.5 text-[#FFD700]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-3 w-3 fill-current" />
                ))}
              </div>
              <span className="font-semibold text-white/80">4.9/5</span>
              <span>• 500+ Reviews</span>
            </div>
            <span className="hidden sm:block">|</span>
            <span>15+ Destinos</span>
            <span className="hidden sm:block">|</span>
            <span>10+ Años de Experiencia</span>
          </div>
        </div>
      </div>

      {/* Bottom left rating card */}
      <div className="absolute bottom-12 left-6 z-10 hidden rounded-2xl border border-white/10 bg-black/40 px-6 py-4 backdrop-blur-lg transition-all duration-1000 sm:block lg:left-10 opacity-100 translate-x-0">
        <div className="flex items-center gap-1 text-[#FFD700]">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="h-3 w-3 fill-current" />
          ))}
        </div>
        <p className="mt-2 text-[10px] font-semibold uppercase tracking-wider text-white/80">
          Excelente
        </p>
        <p className="text-[9px] text-white/60">
          4.9/5 • 500+ Reviews
        </p>
      </div>

      {/* Bottom right destinations card */}
      <div className="absolute bottom-12 right-6 z-10 hidden rounded-2xl border border-white/10 bg-black/40 px-6 py-4 backdrop-blur-lg transition-all duration-1000 sm:block lg:right-10 opacity-100 translate-x-0">
        <p className="text-[10px] uppercase tracking-wider text-white/60">
          Destinos
        </p>
        <p className="mt-1 text-lg font-bold text-white">
          15+ <span className="text-sm font-normal text-white/70">Ciudades</span>
        </p>
      </div>

      {/* Scroll indicator with animation */}
      <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center transition-all duration-1000 opacity-100">
        <span className="mb-3 text-[9px] uppercase tracking-[0.3em] text-white/60">
          Explora
        </span>
        <div className="relative">
          <div className="h-8 w-[1px] bg-gradient-to-b from-white/60 to-transparent animate-pulse" />
          <ChevronDown className="absolute -bottom-2 left-1/2 h-4 w-4 -translate-x-1/2 animate-bounce text-white/70" />
        </div>
      </div>

      {/* Decorative elements */}
      <div className="pointer-events-none absolute left-10 top-1/4 h-32 w-32 rounded-full bg-[#FF7A00]/10 blur-3xl" />
      <div className="pointer-events-none absolute right-10 top-1/3 h-40 w-40 rounded-full bg-[#FF7A00]/5 blur-3xl" />
    </section>
  )
}