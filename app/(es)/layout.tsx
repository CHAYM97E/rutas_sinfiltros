import type { Metadata } from "next"
import "../globals.css"
import { SiteShell } from "@/components/site-shell"
import { siteMetadata } from "@/lib/seo/metadata"

export const metadata: Metadata = siteMetadata("es")

/** Layout raíz de las páginas en español (direcciones sin `/en`). */
export default function SpanishRootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <SiteShell locale="es">{children}</SiteShell>
}
