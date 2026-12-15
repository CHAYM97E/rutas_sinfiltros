"use client"

import { MessageCircle } from "lucide-react"

export function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/212682986510?text=Hola%2C%20estoy%20interesado%20en%20reservar%20un%20tour%20con%20Mama%20Travel%20Tours"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-110"
      aria-label="Chatea con nosotros por WhatsApp"
    >
      <MessageCircle className="h-7 w-7" />
    </a>
  )
}