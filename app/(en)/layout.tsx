import type { Metadata } from "next"
import "../globals.css"
import { SiteShell } from "@/components/site-shell"
import { siteMetadata } from "@/lib/seo/metadata"

export const metadata: Metadata = siteMetadata("en")

/** Layout raíz de las páginas en inglés (direcciones `/en/...`). */
export default function EnglishRootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <SiteShell locale="en">{children}</SiteShell>
}
