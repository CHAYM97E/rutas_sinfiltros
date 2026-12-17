"use client"

import { usePathname } from "next/navigation"
import { localizePath, rememberLocale, SUPPORTED_LOCALES, useLocale, type Locale } from "@/lib/i18n"
import { es as messagesEs } from "@/locales/es/components/language-switcher"
import { en as messagesEn } from "@/locales/en/components/language-switcher"

const MESSAGES = { es: messagesEs, en: messagesEn } satisfies Record<Locale, typeof messagesEs>

/** Banderas en SVG: se ven igual en todos los sistemas (Windows no dibuja emojis de banderas). */
function Flag({ locale }: { locale: Locale }) {
  if (locale === "es") {
    return (
      <svg viewBox="0 0 30 20" className="h-3 w-[18px] shrink-0 rounded-[2px] shadow-sm" aria-hidden="true">
        <rect width="30" height="20" fill="#AA151B" />
        <rect y="5" width="30" height="10" fill="#F1BF00" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 60 30" className="h-3 w-[18px] shrink-0 rounded-[2px] shadow-sm" aria-hidden="true">
      <clipPath id="rsf-flag-gb-clip">
        <path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" />
      </clipPath>
      <path d="M0,0 v30 h60 v-30 z" fill="#012169" />
      <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
      <path d="M0,0 L60,30 M60,0 L0,30" clipPath="url(#rsf-flag-gb-clip)" stroke="#C8102E" strokeWidth="4" />
      <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
      <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
    </svg>
  )
}

/**
 * Selector Español / English. Cada opción es un enlace a la misma página en
 * el otro idioma (los buscadores pueden seguirlo). La elección se guarda en el
 * navegador y tiene prioridad sobre su idioma en las próximas visitas.
 */
export function LanguageSwitcher({
  tone = "light",
  className = "",
}: {
  /** `light`: sobre la cabecera transparente (texto blanco); `dark`: sobre fondo blanco. */
  tone?: "light" | "dark"
  className?: string
}) {
  const locale = useLocale()
  const pathname = usePathname() || "/"
  const msg = MESSAGES[locale]

  return (
    <div
      role="group"
      aria-label={msg.groupLabel}
      className={`flex items-center gap-0.5 rounded-full border p-0.5 text-xs font-semibold ${
        tone === "light" ? "border-white/30 text-white" : "border-gray-200 text-gray-900"
      } ${className}`}
    >
      {SUPPORTED_LOCALES.map((option) => {
        const active = option === locale
        return (
          <a
            key={option}
            href={localizePath(pathname, option)}
            hrefLang={option}
            lang={option}
            onClick={(event) => {
              rememberLocale(option)
              if (active) event.preventDefault()
            }}
            aria-current={active ? "page" : undefined}
            title={MESSAGES[option][option]}
            className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 transition-colors ${
              active
                ? "bg-orange-500 text-white"
                : tone === "light"
                  ? "hover:text-orange-400"
                  : "hover:text-orange-500"
            }`}
          >
            <Flag locale={option} />
            <span>{option.toUpperCase()}</span>
            <span className="sr-only">{MESSAGES[option][option]}</span>
          </a>
        )
      })}
    </div>
  )
}
