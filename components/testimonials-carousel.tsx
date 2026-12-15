"use client"

import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation, Pagination, Autoplay } from "swiper/modules"
import Image from "next/image"

import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"
const testimonials = [
  {
    name: "Sergio",
    country: "Madrid, España",
    image: "/images/reviewssergio.webp",
    text: "Una experiencia inolvidable por el desierto de Merzouga. Todo estuvo perfectamente organizado y el paseo en camello al atardecer fue simplemente mágico.",
  },
  {
    name: "Álvaro",
    country: "Barcelona, España",
    image: "/images/reviewsalvaro.webp",
    text: "El mejor tour que hemos hecho en Marruecos. Los paisajes del Sahara y la noche en el campamento fueron increíbles.",
  },
  {
    name: "Lucía",
    country: "Sevilla, España",
    image: "/images/reviewslucia.webp",
    text: "Nos encantó cada momento del viaje. Los guías fueron muy atentos y el recorrido estuvo muy bien organizado.",
  },
  {
    name: "Alejandro",
    country: "Valencia, España",
    image: "/images/reviewsalejandro.avif",
    text: "Una experiencia auténtica y muy recomendable. El paseo en dromedario y la puesta de sol en Merzouga fueron impresionantes.",
  },
  {
    name: "Marta",
    country: "Málaga, España",
    image: "/images/reviewsmarta.webp",
    text: "Todo fue perfecto desde el inicio hasta el final. Hoteles cómodos, excelente atención y paisajes espectaculares.",
  },
  {
    name: "David",
    country: "Bilbao, España",
    image: "/images/reviewsdavid.webp",
    text: "Viaje increíble por Marruecos. Las Gargantas del Todra, el Valle del Dades y el desierto fueron lo mejor del recorrido.",
  },
]

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#fafafa] to-[#f5f5f5] py-28">
      <div className="mx-auto max-w-7xl px-6">

        {/* TRUST HEADER */}
<div className="mb-16 text-center">

  <span className="inline-flex rounded-full bg-primary/10 px-5 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
    Opiniones verificadas
  </span>

  <h2 className="mt-5 text-4xl font-bold text-gray-900 lg:text-5xl">
    Miles de viajeros confían en nosotros
  </h2>

  <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-600">
    Descubre por qué Ruta Sin Filtros es una de las agencias mejor valoradas
    para viajar por Marruecos.
  </p>

  <div className="mt-10 flex flex-wrap items-center justify-center gap-8">

    {/* Google */}
    <div className="flex items-center gap-3 rounded-2xl border bg-white px-6 py-4 shadow-sm">
      <img
        src="/images/google.svg"
        alt="Google"
        className="h-8 w-8 object-contain"
      />
      <div className="text-left">
        <p className="font-semibold">Google</p>
        <p className="text-sm text-gray-500">
          ⭐ 4.9/5 • +150 opiniones
        </p>
      </div>
    </div>

    {/* TripAdvisor */}
    <div className="flex items-center gap-3 rounded-2xl border bg-white px-6 py-4 shadow-sm">
      <img
        src="/images/tripadvisor.webp"
        alt="TripAdvisor"
        className="h-8 w-8 object-contain"
      />
      <div className="text-left">
        <p className="font-semibold">Tripadvisor</p>
        <p className="text-sm text-gray-500">
          Travelers&apos; Choice
        </p>
      </div>
    </div>

    {/* WhatsApp */}
    <div className="flex items-center gap-3 rounded-2xl border bg-white px-6 py-4 shadow-sm">
 <img
  src="/images/whatsapp.webp"
  alt="WhatsApp"
  className="h-8 w-8 object-contain animate-pulse"
/>
      <div className="text-left">
        <p className="font-semibold">Atención 24/7</p>
        <p className="text-sm text-gray-500">
          Respuesta rápida
        </p>
      </div>
    </div>

  </div>
        </div>

        {/* Swiper */}
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          slidesPerView={1}
          spaceBetween={30}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 4500, disableOnInteraction: false }}
          loop
          breakpoints={{
            768: { slidesPerView: 2 },
            1200: { slidesPerView: 3 },
          }}
          className="pb-16"
        >
          {testimonials.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="h-full rounded-[32px] border border-gray-200 bg-white p-8 shadow-[0_15px_50px_rgba(0,0,0,0.05)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_25px_80px_rgba(0,0,0,0.12)]">

                {/* User */}
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex items-center gap-4">

                    <div className="relative h-14 w-14 overflow-hidden rounded-full">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>

                    <div>
                      <h3 className="font-bold text-gray-900">
                        {item.name}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {item.country}
                      </p>
                    </div>

                  </div>

                  <span className="rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                    Verificado
                  </span>
                </div>

                {/* Stars */}
                <div className="mb-5 text-emerald-500">★★★★★</div>

                {/* Quote */}
                <div className="mb-3 text-5xl font-serif leading-none text-emerald-200">
                  “
                </div>

                {/* Text */}
                <p className="min-h-[140px] text-lg leading-relaxed text-gray-600">
                  {item.text}
                </p>

                {/* Footer */}
                <div className="mt-8 flex items-center justify-between border-t border-gray-100 pt-5">
                  <span className="text-sm text-gray-500">
                    Junio 2026
                  </span>

                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
                    <span className="text-sm font-medium text-emerald-700">
                      Opinión verificada
                    </span>
                  </div>
                </div>

              </div>
            </SwiperSlide>
          ))}
        </Swiper>

      </div>
    </section>
  )
}