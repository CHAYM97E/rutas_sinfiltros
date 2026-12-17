"use client"

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react"
import { LOCALE_STORAGE_KEY, PRERENDER_LOCALE, type Locale } from "./config"
import { resolveLocale } from "./detect"

type LocaleContextValue = {
  locale: Locale
  /** Cambia el idioma y guarda la elección para próximas visitas. */
  setLocale: (locale: Locale) => void
}

const LocaleContext = createContext<LocaleContextValue>({
  locale: PRERENDER_LOCALE,
  setLocale: () => {},
})

function readStoredLocale(): string | null {
  try {
    return window.localStorage.getItem(LOCALE_STORAGE_KEY)
  } catch {
    return null
  }
}

function browserLanguages(): string[] {
  const nav = window.navigator
  return nav.languages && nav.languages.length > 0 ? [...nav.languages] : [nav.language]
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  // El HTML estático está en español; el idioma real se aplica al montar.
  const [locale, setLocaleState] = useState<Locale>(PRERENDER_LOCALE)

  useEffect(() => {
    // Sincroniza con el navegador (localStorage y navigator) tras la hidratación.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLocaleState(resolveLocale(readStoredLocale(), browserLanguages()))
  }, [])

  useEffect(() => {
    document.documentElement.lang = locale
    document.documentElement.classList.remove("rsf-locale-pending")
  }, [locale])

  const setLocale = useCallback((next: Locale) => {
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, next)
    } catch {
      // Sin almacenamiento (modo privado estricto): el cambio vale para esta visita.
    }
    setLocaleState(next)
  }, [])

  const value = useMemo(() => ({ locale, setLocale }), [locale, setLocale])
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}

export function useLocale(): Locale {
  return useContext(LocaleContext).locale
}

export function useSetLocale(): (locale: Locale) => void {
  return useContext(LocaleContext).setLocale
}
