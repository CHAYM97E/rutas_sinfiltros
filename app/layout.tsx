import type { Metadata } from 'next'
import { Poppins } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import "./globals.css"
import { DEFAULT_LOCALE, LOCALE_STORAGE_KEY, OPEN_GRAPH_LOCALE } from '@/lib/i18n/config'
import { LocaleProvider } from '@/lib/i18n/provider'
import { DocumentMetadataSync } from '@/lib/i18n/document-metadata'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins',
})

export const metadata: Metadata = {
  title: {
    default: 'Ruta sin filtros | viajes de Lujo y Experiencias en el Desierto',
    template: '%s | Ruta sin filtros',
  },
  description:
    'Explora Marruecos con Ruta sin filtros. Recorridos privados por el desierto del Sahara, ciudades imperiales y vivencias genuinas. Disfruta la magia de Marruecos y haz hoy la reserva de tu viaje soñado.',
  keywords: [
    'viajes Marruecos',
    'tour Sahara',
    'tours privados Marruecos',
    'Marrakech',
    'Fez',
    'Merzouga',
    'Ouarzazate',
    'experiencias en Marruecos',
  ],
  openGraph: {
    title: 'Ruta sin filtros | Tours de Lujo en Marruecos y Experiencias en el Desierto',
    description:
      'Tours privados por el desierto, ciudades imperiales y experiencias auténticas en Marruecos.',
    type: 'website',
    locale: OPEN_GRAPH_LOCALE[DEFAULT_LOCALE],
    siteName: 'Ruta sin filtros',
  },
}

/**
 * Se ejecuta antes de pintar: si el visitante verá el sitio en inglés (por su
 * elección guardada o por el idioma del navegador), oculta la página hasta que
 * React aplique el idioma, para que no aparezca un instante en español.
 * Si algo falla, la página se muestra igualmente a los 2,5 s.
 */
const LOCALE_BOOT_SCRIPT = `(function(){try{var d=document.documentElement,s=null;try{s=localStorage.getItem(${JSON.stringify(LOCALE_STORAGE_KEY)})}catch(e){}var p=((navigator.languages&&navigator.languages[0])||navigator.language||"").toLowerCase().split(/[-_]/)[0];var l=(s==="es"||s==="en")?s:(p==="es"?"es":"en");if(l!==${JSON.stringify(DEFAULT_LOCALE)}){d.lang=l;d.classList.add("rsf-locale-pending");setTimeout(function(){d.classList.remove("rsf-locale-pending")},2500)}}catch(e){}})()`

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang={DEFAULT_LOCALE} className={poppins.variable} suppressHydrationWarning>
      <head>
        <style>{`html.rsf-locale-pending body{visibility:hidden}`}</style>
        <script dangerouslySetInnerHTML={{ __html: LOCALE_BOOT_SCRIPT }} />
      </head>
      <body className="font-sans antialiased">
        <LocaleProvider>
          <DocumentMetadataSync />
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
