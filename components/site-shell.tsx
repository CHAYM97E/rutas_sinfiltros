import type { ReactNode } from "react"
import { Analytics } from "@vercel/analytics/next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { JsonLd } from "@/components/json-ld"
import { poppins } from "@/components/fonts"
import type { Locale } from "@/lib/i18n/config"
import { localeBootScript } from "@/lib/i18n/boot-script"
import { LocaleProvider } from "@/lib/i18n/provider"
import { siteJsonLd } from "@/lib/seo/schema"


/**
 * Documento HTML común a los dos idiomas. Cada idioma tiene su propio layout
 * raíz (`app/(es)/layout.tsx` y `app/(en)/layout.tsx`) para que el atributo
 * `lang` y los textos salgan correctos en el HTML generado.
 */
export function SiteShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html lang={locale} className={poppins.variable} suppressHydrationWarning>
      {/* eslint-disable-next-line @next/next/no-head-element -- layout raíz del App Router (la regla solo reconoce app/) */}
      <head>
        <style>{`html.rsf-locale-pending body{visibility:hidden}`}</style>
        <script dangerouslySetInnerHTML={{ __html: localeBootScript(locale) }} />
        <JsonLd data={siteJsonLd(locale)} />
      </head>
      <body className="font-sans antialiased">
        <LocaleProvider locale={locale}>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <WhatsAppButton />
        </LocaleProvider>
        <Analytics />
      </body>
    </html>
  )
}
