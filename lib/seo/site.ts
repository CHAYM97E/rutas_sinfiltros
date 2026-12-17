/**
 * Datos del sitio usados en el SEO (direcciones absolutas, Open Graph,
 * datos estructurados). Solo información que ya aparece en el sitio.
 */

/**
 * Dirección pública del sitio, sin `/` final. Se define con la variable de
 * entorno `NEXT_PUBLIC_SITE_URL` en el momento del build. Si no se define, se
 * usa el dominio del correo que aparece en el sitio (info@rutasinfiltros.com).
 * Hay que confirmarlo antes de publicar: canonical, hreflang y sitemap lo usan.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://rutasinfiltros.com").replace(/\/+$/, "")

export const SITE_NAME = "Ruta Sin Filtros"

/** Contacto tal como aparece en el pie de página y en la página de contacto. */
export const CONTACT = {
  email: "rutasinfiltros@gmail.com",
  telephone: "+212682986510",
  whatsappUrl: "https://wa.me/212682986510",
  addressLocality: "Merzouga",
  addressRegion: "Errachidia",
  addressCountry: "MA",
} as const

/** Perfiles enlazados desde el pie de página (los demás enlaces son genéricos). */
export const SAME_AS: readonly string[] = ["https://www.instagram.com/abraham_aou/"]

export const LOGO_PATH = "/images/logo.webp"

/** Imagen por defecto para compartir en redes. */
export const DEFAULT_OG_IMAGE = "/images/hero-desert.webp"

/** Código de verificación de Google Search Console (opcional). */
export const GOOGLE_SITE_VERIFICATION = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() || undefined

/** Código de verificación de Bing Webmaster Tools (opcional). */
export const BING_SITE_VERIFICATION = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION?.trim() || undefined

/** Dirección absoluta a partir de una ruta del sitio (codifica espacios, etc.). */
export function absoluteUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path
  const clean = path.startsWith("/") ? path : `/${path}`
  return SITE_URL + encodeURI(decodeURI(clean))
}
