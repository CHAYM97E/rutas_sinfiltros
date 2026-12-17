/**
 * Tests del soporte multilingüe (español / inglés).
 * Se ejecutan con el test runner nativo de Node: `npm test`.
 */
import { test } from "node:test"
import assert from "node:assert/strict"
import { readdirSync, statSync } from "node:fs"
import { join, relative } from "node:path"

import { detectBrowserLocale, resolveLocale } from "../lib/i18n/detect.ts"
import { fmt, formatCurrency, formatNumber } from "../lib/i18n/format.ts"

test("detección: un navegador en español muestra español", () => {
  for (const lang of ["es", "es-ES", "es-MX", "ES-ar", "es_419"]) {
    assert.equal(detectBrowserLocale([lang]), "es", lang)
  }
})

test("detección: cualquier otro idioma muestra inglés", () => {
  for (const lang of ["en", "en-US", "en-GB", "fr", "fr-FR", "ar", "ar-MA", "de", "pt-BR", "eus"]) {
    assert.equal(detectBrowserLocale([lang]), "en", lang)
  }
  assert.equal(detectBrowserLocale([]), "en")
  assert.equal(detectBrowserLocale([undefined, ""]), "en")
})

test("detección: manda el idioma preferido (el primero de la lista)", () => {
  assert.equal(detectBrowserLocale(["fr-FR", "es-ES"]), "en")
  assert.equal(detectBrowserLocale(["es-ES", "en-US"]), "es")
})

test("la elección manual guardada tiene prioridad sobre el navegador", () => {
  assert.equal(resolveLocale("en", ["es-ES"]), "en")
  assert.equal(resolveLocale("es", ["fr-FR"]), "es")
  assert.equal(resolveLocale(null, ["es-ES"]), "es")
  assert.equal(resolveLocale(null, ["ar"]), "en")
  // Un valor guardado inválido se ignora y se vuelve a detectar.
  assert.equal(resolveLocale("fr", ["es-ES"]), "es")
  assert.equal(resolveLocale("", ["en-US"]), "en")
})

test("formato de números y precios según el idioma", () => {
  assert.equal(fmt("{0} de {1}", 2, 5), "2 de 5")
  assert.equal(formatNumber(2260, "en"), "2,260")
  assert.equal(formatNumber(2260, "es"), "2260")
  assert.equal(formatNumber(12500, "es"), "12.500")
  assert.equal(formatCurrency(45, "en"), "€45")
  assert.match(formatCurrency(45, "es"), /^45\s€$/)
})

// ── Archivos de idioma: mismas claves y ningún texto vacío ──

function listLocaleFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    return statSync(path).isDirectory() ? listLocaleFiles(path) : path.endsWith(".ts") ? [path] : []
  })
}

const ROOT = new URL("..", import.meta.url).pathname
const ES_DIR = join(ROOT, "locales/es")

type Tree = Record<string, unknown>

function leafKeys(value: unknown, prefix = ""): string[] {
  if (typeof value === "string") return [prefix]
  if (Array.isArray(value)) return value.flatMap((v, i) => leafKeys(v, `${prefix}[${i}]`))
  if (value && typeof value === "object") {
    return Object.entries(value as Tree).flatMap(([k, v]) => leafKeys(v, prefix ? `${prefix}.${k}` : k))
  }
  return []
}

function leafValues(value: unknown): string[] {
  if (typeof value === "string") return [value]
  if (Array.isArray(value)) return value.flatMap(leafValues)
  if (value && typeof value === "object") return Object.values(value as Tree).flatMap(leafValues)
  return []
}

const placeholders = (s: string) => (s.match(/\{\d+\}/g) ?? []).sort().join(",")

test("cada archivo en español tiene su versión en inglés con las mismas claves", async () => {
  const files = listLocaleFiles(ES_DIR)
  assert.ok(files.length > 40, "se esperan los archivos de idioma de todas las páginas")
  for (const esPath of files) {
    const rel = relative(ES_DIR, esPath)
    const esMod = await import(esPath)
    const enMod = await import(join(ROOT, "locales/en", rel))
    if (!("es" in esMod)) continue
    const es = esMod.es as Tree
    const en = enMod.en as Tree
    assert.ok(en, `falta locales/en/${rel}`)
    assert.deepEqual(leafKeys(en).sort(), leafKeys(es).sort(), `claves distintas en ${rel}`)
    const esValues = new Map(leafKeys(es).map((k, i) => [k, leafValues(es)[i]]))
    for (const [i, key] of leafKeys(en).entries()) {
      const enValue = leafValues(en)[i]
      const esValue = esValues.get(key) ?? ""
      if (esValue.trim() !== "") assert.notEqual(enValue.trim(), "", `${rel}: «${key}» sin traducir`)
      assert.equal(placeholders(enValue), placeholders(esValue), `${rel}: «${key}» cambia los {n}`)
    }
  }
})
