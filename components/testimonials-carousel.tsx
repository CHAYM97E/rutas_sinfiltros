"use client"

import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation, Pagination, Autoplay } from "swiper/modules"
import Image from "next/image"

import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"
import { useLocale, type Locale } from "@/lib/i18n"
import { es as messagesEs } from "@/locales/es/components/testimonials-carousel"
import { en as messagesEn } from "@/locales/en/components/testimonials-carousel"

export default function Testimonials() {
  const __locale = useLocale()
  const msg = MESSAGES[__locale]
  const { testimonials } = CONTENT[__locale]

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#fafafa] to-[#f5f5f5] py-28">
      <div className="mx-auto max-w-7xl px-6">

        {/* TRUST HEADER */}
<div className="mb-16 text-center">

  <span className="inline-flex rounded-full bg-primary/10 px-5 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
    {msg.span1}</span>

  <h2 className="mt-5 text-4xl font-bold text-gray-900 lg:text-5xl">
    {msg.h21}</h2>

  <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-600">
    {msg.p1}</p>

  <div className="mt-10 flex flex-wrap items-center justify-center gap-8">

    {/* Google */}
    <div className="flex items-center gap-3 rounded-2xl border bg-white px-6 py-4 shadow-sm">
      <img
        src="/images/google.svg"
        alt={msg.alt1}
        className="h-8 w-8 object-contain"
      />
      <div className="text-left">
        <p className="font-semibold">{msg.alt1}</p>
        <p className="text-sm text-gray-500">
          {msg.p2}</p>
      </div>
    </div>

    {/* TripAdvisor */}
    <div className="flex items-center gap-3 rounded-2xl border bg-white px-6 py-4 shadow-sm">
      <img
        src="/images/tripadvisor.webp"
        alt={msg.alt2}
        className="h-8 w-8 object-contain"
      />
      <div className="text-left">
        <p className="font-semibold">{msg.p3}</p>
        <p className="text-sm text-gray-500">
          {msg.p4}</p>
      </div>
    </div>

    {/* WhatsApp */}
    <div className="flex items-center gap-3 rounded-2xl border bg-white px-6 py-4 shadow-sm">
 <img
  src="/images/whatsapp.webp"
  alt={msg.alt3}
  className="h-8 w-8 object-contain animate-pulse"
/>
      <div className="text-left">
        <p className="font-semibold">{msg.p5}</p>
        <p className="text-sm text-gray-500">
          {msg.p6}</p>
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
                    {msg.span2}</span>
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
                    {msg.span3}</span>

                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
                    <span className="text-sm font-medium text-emerald-700">
                      {msg.span4}</span>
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

// ===== Textos por idioma (locales/*/components/testimonials-carousel.ts) =====
type Messages = typeof messagesEs
const MESSAGES: Record<Locale, Messages> = { es: messagesEs, en: messagesEn }

function buildContent(msg: Messages) {
  const testimonials = [
    {
      name: "Sergio",
      country: msg.country1,
      image: "/images/reviewssergio.webp",
      text: msg.text1,
    },
    {
      name: "Álvaro",
      country: msg.country2,
      image: "/images/reviewsalvaro.webp",
      text: msg.text2,
    },
    {
      name: "Lucía",
      country: msg.country3,
      image: "/images/reviewslucia.webp",
      text: msg.text3,
    },
    {
      name: "Alejandro",
      country: msg.country4,
      image: "/images/reviewsalejandro.avif",
      text: msg.text4,
    },
    {
      name: "Marta",
      country: msg.country5,
      image: "/images/reviewsmarta.webp",
      text: msg.text5,
    },
    {
      name: "David",
      country: msg.country6,
      image: "/images/reviewsdavid.webp",
      text: msg.text6,
    },
  ]

  return { testimonials }
}
type Content = ReturnType<typeof buildContent>
const CONTENT: Record<Locale, Content> = { es: buildContent(MESSAGES.es), en: buildContent(MESSAGES.en) }
