import type { Metadata } from "next"
import Link from "next/link"
import "./globals.css"
import { poppins } from "@/components/fonts"
import { SITE_NAME } from "@/lib/seo/site"

/*
 * Página 404 única para los dos idiomas (el sitio tiene dos layouts raíz, así
 * que Next.js necesita esta página global). Bilingüe y sin indexar. No incluye
 * el script de idioma: redirigir una dirección inexistente no tendría sentido.
 */
export const metadata: Metadata = {
  title: `Página no encontrada · Page not found | ${SITE_NAME}`,
  description: "La página que buscas no existe. The page you are looking for does not exist.",
  robots: { index: false, follow: true },
}

export default function GlobalNotFound() {
  return (
    <html lang="es" className={poppins.variable}>
      <body className="font-sans antialiased">
        <main className="flex min-h-screen items-center justify-center bg-white px-6 py-24">
          <div className="max-w-xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-emerald-600">404</p>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Página no encontrada
            </h1>
            <p className="mt-4 text-base leading-relaxed text-gray-500">
              La página que buscas no existe o ha cambiado de dirección.
            </p>
            <p lang="en" className="mt-8 text-2xl font-semibold tracking-tight text-gray-900">
              Page not found
            </p>
            <p lang="en" className="mt-2 text-base leading-relaxed text-gray-500">
              The page you are looking for does not exist or has moved.
            </p>
            <nav className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/"
                hrefLang="es"
                className="rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
              >
                Ir al inicio
              </Link>
              <Link
                href="/en/"
                hrefLang="en"
                lang="en"
                className="rounded-full border border-gray-200 px-6 py-3 text-sm font-semibold text-gray-800 transition-colors hover:border-emerald-600 hover:text-emerald-700"
              >
                Go to the home page
              </Link>
              <Link href="/tours/" hrefLang="es" className="px-4 py-3 text-sm font-semibold text-emerald-700 hover:underline">
                Ver tours
              </Link>
            </nav>
          </div>
        </main>
      </body>
    </html>
  )
}
