import type { Metadata } from 'next'
import { Poppins } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import "./globals.css"
import { DEFAULT_LOCALE, OPEN_GRAPH_LOCALE } from '@/lib/i18n/config'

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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang={DEFAULT_LOCALE} className={poppins.variable}>
      <body className="font-sans antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
        <Analytics />
      </body>
    </html>
  )
}
