/**
 * Tests del script que lleva a cada visitante a su idioma antes de pintar.
 * Se ejecuta en un contexto aislado con un `navigator`, `localStorage` y
 * `location` simulados.
 */
import { test } from "node:test"
import assert from "node:assert/strict"
import { runInNewContext } from "node:vm"

import { localeBootScript } from "../lib/i18n/boot-script.ts"
import type { Locale } from "../lib/i18n/config.ts"

type Visit = { page: Locale; path: string; languages: string[]; stored?: string; userAgent?: string }

/** Devuelve la dirección a la que se redirige, o `null` si se queda. */
function visit({ page, path, languages, stored, userAgent = "Mozilla/5.0 (Windows NT 10.0) Chrome/130" }: Visit): string | null {
  let target: string | null = null
  const context = {
    navigator: { userAgent, languages, language: languages[0] ?? "" },
    localStorage: { getItem: (key: string) => (key === "rsf-locale" && stored ? stored : null) },
    document: { documentElement: { classList: { add() {} } } },
    location: {
      pathname: path,
      search: "",
      hash: "",
      replace(url: string) {
        target = url
      },
    },
  }
  runInNewContext(localeBootScript(page), context)
  return target
}

test("navegador en español: se queda en la página en español", () => {
  assert.equal(visit({ page: "es", path: "/tours/casablanca-a-desierto-4-dias/", languages: ["es-ES"] }), null)
})

test("navegador en inglés, francés o árabe: va a la versión en inglés", () => {
  for (const lang of ["en-US", "fr-FR", "ar-MA", "de"]) {
    assert.equal(visit({ page: "es", path: "/destinos/", languages: [lang] }), "/en/destinations/", lang)
  }
  assert.equal(visit({ page: "es", path: "/", languages: ["fr"] }), "/en/")
  assert.equal(visit({ page: "es", path: "/tours/marrakech", languages: ["en"] }), "/en/tours/marrakech/")
})

test("navegador en español en una página inglesa: va a la versión en español", () => {
  assert.equal(visit({ page: "en", path: "/en/about/", languages: ["es-MX"] }), "/sobre/")
  assert.equal(visit({ page: "en", path: "/en/", languages: ["es"] }), "/")
})

test("la elección manual manda sobre el idioma del navegador", () => {
  assert.equal(visit({ page: "es", path: "/contacto/", languages: ["es-ES"], stored: "en" }), "/en/contact/")
  assert.equal(visit({ page: "en", path: "/en/tours/x/", languages: ["fr-FR"], stored: "es" }), "/tours/x/")
  assert.equal(visit({ page: "en", path: "/en/contact/", languages: ["es-ES"], stored: "en" }), null)
  // Un valor guardado inválido se ignora.
  assert.equal(visit({ page: "es", path: "/sobre/", languages: ["es-ES"], stored: "fr" }), null)
})

test("los robots de buscadores e IA nunca se redirigen", () => {
  for (const userAgent of [
    "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
    "Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)",
    "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; OAI-SearchBot/1.0; +https://openai.com/searchbot",
    "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; GPTBot/1.1; +https://openai.com/gptbot)",
    "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; PerplexityBot/1.0)",
    "Mozilla/5.0 (compatible; ClaudeBot/1.0; +claudebot@anthropic.com)",
    "Mozilla/5.0 (Linux; Android 11; moto g power (2022)) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Mobile Safari/537.36 Chrome-Lighthouse",
  ]) {
    assert.equal(visit({ page: "es", path: "/", languages: ["en-US"], userAgent }), null, userAgent)
  }
})
