"use client"

import { useLocale } from "@/lib/i18n"
import { getLocalizedContent } from "@/lib/tours-data"

/** Tours y destinos de `lib/tours-data.ts` en el idioma activo. */
export function useTourData() {
  return getLocalizedContent(useLocale())
}
