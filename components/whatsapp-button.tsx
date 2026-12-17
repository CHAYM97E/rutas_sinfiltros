"use client"

import { MessageCircle } from "lucide-react"
import { useLocale, type Locale } from "@/lib/i18n"
import { es as messagesEs } from "@/locales/es/components/whatsapp-button"
import { en as messagesEn } from "@/locales/en/components/whatsapp-button"

export function WhatsAppButton() {
  const __locale = useLocale()
  const msg = MESSAGES[__locale]

  return (
    <a
      href={`https://wa.me/212682986510?text=${encodeURIComponent(msg.whatsappText)}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-110"
      aria-label={msg.ariaLabel1}
    >
      <MessageCircle className="h-7 w-7" />
    </a>
  )
}

// ===== Textos por idioma (locales/*/components/whatsapp-button.ts) =====
type Messages = typeof messagesEs
const MESSAGES: Record<Locale, Messages> = { es: messagesEs, en: messagesEn }
