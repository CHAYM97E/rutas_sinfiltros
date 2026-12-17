/**
 * Utilidades compartidas por las rutas de API que envían correo
 * (`app/api/booking` y `app/api/contact`). Solo para el servidor: nunca se
 * importa desde un componente de cliente, porque usa variables privadas.
 */

/** Destinatario usado hasta ahora; se puede cambiar sin tocar el código. */
const DEFAULT_RECIPIENT = "maroctraveltour@gmail.com"
/** Remitente de pruebas de Resend; en producción debe ser un dominio verificado. */
const DEFAULT_FROM = "Ruta Sin Filtros <onboarding@resend.dev>"

import { isLocale, PRERENDER_LOCALE, type Locale } from "@/lib/i18n/config"
import { es as apiEs } from "@/locales/es/server/api"
import { en as apiEn } from "@/locales/en/server/api"

export type ApiMessages = typeof apiEs
const API_MESSAGES: Record<Locale, ApiMessages> = { es: apiEs, en: apiEn }

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** Límites de longitud para evitar abusos (correos gigantes, payloads enormes). */
export const FIELD_LIMITS = {
  short: 200,
  email: 254,
  phone: 40,
  long: 5000,
} as const

export function escapeHtml(value: unknown): string {
  return String(value ?? "").replace(/[&<>"']/g, (char) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }
    return entities[char]
  })
}

export function isValidEmail(value: string): boolean {
  return value.length <= FIELD_LIMITS.email && EMAIL_REGEX.test(value)
}

/**
 * Devuelve el texto recortado si es una cadena dentro del límite, o `null`.
 * Un campo opcional vacío devuelve `""`.
 */
export function readText(value: unknown, maxLength: number, required: boolean): string | null {
  if (value === undefined || value === null) return required ? null : ""
  if (typeof value !== "string") return null
  const text = value.trim()
  if (required && !text) return null
  if (text.length > maxLength) return null
  return text
}

/** Quita saltos de línea de textos que van en cabeceras (asunto). */
export function singleLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ")
}

/** Configuración del envío, leída de variables de entorno del servidor. */
export function getMailConfig(recipientEnv: "BOOKING_RECIPIENT_EMAIL" | "CONTACT_RECIPIENT_EMAIL") {
  const apiKey = process.env.RESEND_API_KEY
  const recipient = process.env[recipientEnv]?.trim() || DEFAULT_RECIPIENT
  const from = process.env.MAIL_FROM?.trim() || DEFAULT_FROM
  return { apiKey, recipient, from }
}

/** Lee el cuerpo JSON sin lanzar si no es JSON válido o no es un objeto. */
export async function readJsonObject(req: Request): Promise<Record<string, unknown> | null> {
  try {
    const body: unknown = await req.json()
    return body && typeof body === "object" && !Array.isArray(body)
      ? (body as Record<string, unknown>)
      : null
  } catch {
    return null
  }
}

/** Idioma del visitante enviado por el formulario (por defecto, español). */
export function readLocale(value: unknown): Locale {
  return isLocale(value) ? value : PRERENDER_LOCALE
}

/** Textos de las respuestas de error, en el idioma del visitante. */
export function apiMessages(locale: Locale): ApiMessages {
  return API_MESSAGES[locale]
}

/**
 * Idioma de los correos internos que recibe la agencia. Por defecto, español;
 * se puede cambiar con la variable de entorno `MAIL_LOCALE` (`es` o `en`).
 */
export function mailMessages(): ApiMessages {
  const configured = process.env.MAIL_LOCALE?.trim().toLowerCase()
  return API_MESSAGES[isLocale(configured) ? configured : PRERENDER_LOCALE]
}
