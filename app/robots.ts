import type { MetadataRoute } from "next"
import { absoluteUrl } from "@/lib/seo/site"

export const dynamic = "force-static"

/**
 * Todo el sitio es público. Se nombran expresamente los buscadores con IA para
 * que quede claro que no se bloquean (búsqueda en ChatGPT, Perplexity, Claude,
 * Gemini, Copilot…). Solo se excluye la API interna.
 */
const AI_CRAWLERS = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  "PerplexityBot",
  "Perplexity-User",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "Google-Extended",
  "Applebot-Extended",
]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: "/api/" },
      { userAgent: AI_CRAWLERS, allow: "/", disallow: "/api/" },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
  }
}
