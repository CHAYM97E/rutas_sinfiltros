"use client"

import { createContext, useCallback, useContext, useMemo, type ReactNode } from "react"
import { LOCALE_STORAGE_KEY, PRERENDER_LOCALE, type Locale } from "./config"
import { localizePath } from "./routes"

type LocaleContextValue = {
  locale: Locale
  /** Guarda la elección y abre la misma página en el otro idioma. */
  setLocale: (locale: Locale) => void
}

const LocaleContext = createContext<LocaleContextValue>({
  locale: PRERENDER_LOCALE,
  setLocale: () => {},
})

/** Guarda la elección manual del visitante (manda en las próximas visitas). */
export function rememberLocale(locale: Locale): void {
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale)
  } catch {
    // Sin almacenamiento (modo privado estricto): el cambio vale para esta visita.
  }
}

/**
 * Idioma de la página. Lo fija la dirección: las páginas bajo `/en/` están en
 * inglés y las demás en español, así que el HTML generado ya sale en el idioma
 * correcto (cada versión se puede indexar por separado).
 */
export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  const setLocale = useCallback(
    (next: Locale) => {
      rememberLocale(next)
      if (next === locale) return
      const { pathname, search, hash } = window.location
      window.location.assign(localizePath(pathname, next) + search + hash)
    },
    [locale],
  )
  const value = useMemo(() => ({ locale, setLocale }), [locale, setLocale])
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}

export function useLocale(): Locale {
  return useContext(LocaleContext).locale
}

export function useSetLocale(): (locale: Locale) => void {
  return useContext(LocaleContext).setLocale
}
