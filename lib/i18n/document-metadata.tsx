"use client"

import { useEffect } from "react"
import { useLocale } from "./provider"
import type { Locale } from "./config"
import * as metaEn from "@/locales/en/metadata"
import * as metaEs from "@/locales/es/metadata"

const META: Record<Locale, { TITLE_SEGMENTS: Readonly<Record<string, string>>; DESCRIPTIONS: Readonly<Record<string, string>> }> = {
  es: metaEs,
  en: metaEn,
}

const ORIGINAL = "data-rsf-original"

function translateTitle(original: string, locale: Locale): string {
  const segments = META[locale].TITLE_SEGMENTS
  return original
    .split(" | ")
    .map((part) => segments[part] ?? part)
    .join(" | ")
}

/**
 * Traduce en el navegador el `<title>` y la meta descripción que genera la
 * `metadata` de Next.js (el HTML estático queda en su idioma original).
 */
export function DocumentMetadataSync() {
  const locale = useLocale()

  useEffect(() => {
    const apply = () => {
      const titleEl = document.querySelector("title")
      if (titleEl) {
        const current = titleEl.textContent ?? ""
        const stored = titleEl.getAttribute(ORIGINAL)
        // Si Next.js cambió el título (navegación), se toma el nuevo como original.
        const original = stored !== null && current === titleEl.getAttribute("data-rsf-applied") ? stored : current
        const next = translateTitle(original, locale)
        titleEl.setAttribute(ORIGINAL, original)
        titleEl.setAttribute("data-rsf-applied", next)
        if (current !== next) titleEl.textContent = next
      }
      const desc = document.querySelector('meta[name="description"]')
      if (desc) {
        const current = desc.getAttribute("content") ?? ""
        const stored = desc.getAttribute(ORIGINAL)
        const original = stored !== null && current === desc.getAttribute("data-rsf-applied") ? stored : current
        const next = META[locale].DESCRIPTIONS[original] ?? original
        desc.setAttribute(ORIGINAL, original)
        desc.setAttribute("data-rsf-applied", next)
        if (current !== next) desc.setAttribute("content", next)
      }
    }
    apply()
    const observer = new MutationObserver(apply)
    observer.observe(document.head, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ["content"] })
    return () => observer.disconnect()
  }, [locale])

  return null
}
