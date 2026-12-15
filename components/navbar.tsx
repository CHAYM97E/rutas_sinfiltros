"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X, Phone, ChevronDown, ChevronRight } from "lucide-react"

const tourOrigins = [
  { label: "Desde Marrakech", href: "/tours/marrakech-to-fes-via-merzouga-3-days/" },
  { label: "Desde Fez", href: "/tours/fes-to-marrakech-via-sahara-3-days/" },
  { label: "Desde Casablanca", href: "/tours/casablanca-a-desierto-4-dias/" },
  { label: "Desde Tánger", href: "/tours/tanger-a-marrakech-via-merzouga-5-dias/" },
  { label: "Desde Errachidia", href: "/tours/fes-desierto-dades-marrakech-5-days/" },
  { label: "Desde Ouarzazate", href: "/tours/ouarzazate-merzouga-fez-chefchaouen-rabat-casablanca//" },
    { label: "Desde zagora", href: "/tours/marrakech-zagora-merzouga-nomadic-5-days/" },

]

const excursionOrigins = {
  Marrakech: [
    { label: "Essaouira", href: "/excursions/essaouira" },
    {
      label: "Kasbah de Ait Ben Haddou & Ouarzazate",
      href: "/excursions/ait-ben-haddou/",
    },
    { label: "Valle de Ourika", href: "/excursions/ourika" },
    { label: "Cascadas de Ouzoud", href: "/excursions/ouzoud" },
    { label: "Desierto de Agafay", href: "/excursions/agafay" },
    { label: "Imlil & Montañas del Atlas", href: "/excursions/imlil" },
  ],
  Fez: [
    { label: "Chefchaouen", href: "/excursions/chefchaouen" },
    { label: "Meknes & Volubilis", href: "/excursions/meknes" },
    { label: "Azrou & Ifrane", href: "/excursions/azrou" },
  ],
}

const destinationOrigins = {
  Marrakech: [
    { label: "Desierto de Merzouga", href: "/excursions/merzouga/" },
    { label: "Ait Ben Haddou", href: "/excursions/ait-ben-haddou" },
    { label: "Ouarzazate", href: "/excursions/ouarzazate" },
  ],
  Fez: [
    { label: "Chefchaouen", href: "/excursions/chefchaouen" },
    { label: "Meknes", href: "/excursions/meknes" },
  ],
}

const navLinks = [
  { href: "/", label: "Inicio" },
  { href: "/actividades", label: "Actividades" },
  { href: "/sobre", label: "Sobre" },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [toursOpen, setToursOpen] = useState(false)
  const [excursionsOpen, setExcursionsOpen] = useState(false)
  const [destinationsOpen, setDestinationsOpen] = useState(false)

  const [activeExcursionOrigin, setActiveExcursionOrigin] =
    useState<keyof typeof excursionOrigins>("Marrakech")

  const [activeDestinationOrigin, setActiveDestinationOrigin] =
    useState<keyof typeof destinationOrigins>("Marrakech")

  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)

    window.addEventListener("scroll", onScroll, { passive: true })

    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header className="fixed top-0 left-0 right-0 z-[9999]">
      {/* Background */}
      <div
        className={`absolute inset-0 transition-all duration-500 ${
          scrolled
            ? "bg-white/95 backdrop-blur-xl shadow-md"
            : "bg-transparent"
        }`}
      />

      {/* Border bottom */}
      <div
        className={`absolute bottom-0 left-0 right-0 h-px transition-opacity duration-500 ${
          scrolled ? "bg-gray-200 opacity-100" : "opacity-0"
        }`}
      />

      {/* Navbar */}
      <nav className="relative mx-auto flex h-16 max-w-7xl items-center justify-between px-6">

        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Image
            src="/images/logo.webp"
            alt="Ruta Sin Filtros"
            width={150}
            height={50}
            className="object-contain"
            priority
          />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-8">

          {/* Tours */}
          <div
            className="relative h-16 flex items-center"
            onMouseEnter={() => setToursOpen(true)}
            onMouseLeave={() => setToursOpen(false)}
          >
            <Link
              href="/tours"
              className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${
                scrolled ? "text-gray-900" : "text-white"
              } hover:text-orange-500`}
            >
              Tours

              <ChevronDown
                className={`h-4 w-4 transition-transform duration-300 ${
                  toursOpen ? "rotate-180" : ""
                }`}
              />
            </Link>

            {/* Tours Dropdown */}
            <div
              className={`absolute left-1/2 top-full w-[290px] -translate-x-1/2 pt-3 transition-all duration-300 ${
                toursOpen
                  ? "visible translate-y-0 opacity-100"
                  : "invisible -translate-y-2 opacity-0"
              }`}
            >
              <div className="overflow-hidden rounded-2xl border border-white/20 bg-white/95 shadow-2xl backdrop-blur-xl">

                <div className="border-b border-gray-100 px-6 py-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-500">
                    Nuestros Tours
                  </p>

                  <p className="mt-1 text-sm text-gray-500">
                    Descubre Marruecos a tu manera
                  </p>
                </div>

                <div className="p-2">
                  {tourOrigins.map((origin) => (
                    <Link
                      key={origin.href}
                      href={origin.href}
                      className="group flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-medium text-gray-800 transition-all duration-200 hover:bg-orange-50 hover:text-orange-600"
                    >
                      <span>{origin.label}</span>

                      <ChevronRight className="h-4 w-4 text-gray-300 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-orange-500" />
                    </Link>
                  ))}
                </div>

                <div className="border-t border-gray-100 p-3">
                  <Link
                    href="/tours"
                    className="flex items-center justify-center rounded-xl bg-orange-500 px-4 py-3 text-sm font-semibold text-white transition-all hover:bg-orange-600"
                  >
                    Ver todos los tours
                  </Link>
                </div>

              </div>
            </div>
          </div>

          {/* Normal Links */}
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors ${
                scrolled ? "text-gray-900" : "text-white"
              } hover:text-orange-500`}
            >
              {link.label}
            </Link>
          ))}

          {/* Destinos Mega Menu */}
          <div
            className="relative h-16 flex items-center"
            onMouseEnter={() => setDestinationsOpen(true)}
            onMouseLeave={() => setDestinationsOpen(false)}
          >
            <Link
              href="/destinos"
              className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${
                scrolled ? "text-gray-900" : "text-white"
              } hover:text-orange-500`}
            >
              Destinos

              <ChevronDown
                className={`h-4 w-4 transition-transform duration-300 ${
                  destinationsOpen ? "rotate-180" : ""
                }`}
              />
            </Link>

            {/* Destinos Mega Menu */}
            <div
              className={`absolute right-0 top-full pt-3 transition-all duration-300 ${
                destinationsOpen
                  ? "visible translate-y-0 opacity-100"
                  : "invisible -translate-y-2 opacity-0"
              }`}
            >
              <div className="flex w-[680px] overflow-hidden rounded-2xl border border-white/20 bg-white/95 shadow-2xl backdrop-blur-xl">

                {/* Left Column */}
                <div className="w-[240px] border-r border-gray-100 bg-gray-50/70 p-4">

                  <div className="mb-3 px-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-500">
                      Destinos
                    </p>
                  </div>

                  {(Object.keys(destinationOrigins) as Array<
                    keyof typeof destinationOrigins
                  >).map((origin) => (
                    <button
                      key={origin}
                      type="button"
                      onMouseEnter={() =>
                        setActiveDestinationOrigin(origin)
                      }
                      className={`group flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-left text-sm font-medium transition-all duration-200 ${
                        activeDestinationOrigin === origin
                          ? "bg-orange-500 text-white shadow-sm"
                          : "text-gray-800 hover:bg-orange-50 hover:text-orange-600"
                      }`}
                    >
                      <span>Desde {origin}</span>

                      <ChevronRight
                        className={`h-4 w-4 transition-transform duration-200 ${
                          activeDestinationOrigin === origin
                            ? "translate-x-1 text-white"
                            : "text-gray-300 group-hover:translate-x-1 group-hover:text-orange-500"
                        }`}
                      />
                    </button>
                  ))}
                </div>

                {/* Right Column */}
                <div className="flex-1 p-5">

                  <div className="mb-4 border-b border-gray-100 pb-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange-500">
                      Desde {activeDestinationOrigin}
                    </p>

                    <p className="mt-1 text-sm text-gray-500">
                      Descubre los destinos más increíbles de Marruecos
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-1">
                    {destinationOrigins[activeDestinationOrigin].map(
                      (destination) => (
                        <Link
                          key={destination.href}
                          href={destination.href}
                          className="group flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium text-gray-800 transition-all duration-200 hover:bg-orange-50 hover:text-orange-600"
                        >
                          <span>{destination.label}</span>

                          <ChevronRight className="h-4 w-4 text-gray-300 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-orange-500" />
                        </Link>
                      )
                    )}
                  </div>

                  <div className="mt-4 border-t border-gray-100 pt-4">
                    <Link
                      href="/destinos"
                      className="flex items-center justify-center rounded-xl bg-orange-500 px-4 py-3 text-sm font-semibold text-white transition-all hover:bg-orange-600"
                    >
                      Ver todos los destinos
                    </Link>
                  </div>

                </div>
              </div>
            </div>
          </div>

          {/* Excursiones Mega Menu */}
          <div
            className="relative h-16 flex items-center"
            onMouseEnter={() => setExcursionsOpen(true)}
            onMouseLeave={() => setExcursionsOpen(false)}
          >
            <Link
              href="/excursions"
              className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${
                scrolled ? "text-gray-900" : "text-white"
              } hover:text-orange-500`}
            >
              Excursiones

              <ChevronDown
                className={`h-4 w-4 transition-transform duration-300 ${
                  excursionsOpen ? "rotate-180" : ""
                }`}
              />
            </Link>

            {/* Mega Menu */}
            <div
              className={`absolute right-0 top-full pt-3 transition-all duration-300 ${
                excursionsOpen
                  ? "visible translate-y-0 opacity-100"
                  : "invisible -translate-y-2 opacity-0"
              }`}
            >
              <div className="flex w-[680px] overflow-hidden rounded-2xl border border-white/20 bg-white/95 shadow-2xl backdrop-blur-xl">

                {/* Left Column */}
                <div className="w-[240px] border-r border-gray-100 bg-gray-50/70 p-4">

                  <div className="mb-3 px-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-500">
                      Excursiones
                    </p>
                  </div>

                  {(Object.keys(excursionOrigins) as Array<
                    keyof typeof excursionOrigins
                  >).map((origin) => (
                    <button
                      key={origin}
                      type="button"
                      onMouseEnter={() =>
                        setActiveExcursionOrigin(origin)
                      }
                      className={`group flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-left text-sm font-medium transition-all duration-200 ${
                        activeExcursionOrigin === origin
                          ? "bg-orange-500 text-white shadow-sm"
                          : "text-gray-800 hover:bg-orange-50 hover:text-orange-600"
                      }`}
                    >
                      <span>Desde {origin}</span>

                      <ChevronRight
                        className={`h-4 w-4 transition-transform duration-200 ${
                          activeExcursionOrigin === origin
                            ? "translate-x-1 text-white"
                            : "text-gray-300 group-hover:translate-x-1 group-hover:text-orange-500"
                        }`}
                      />
                    </button>
                  ))}
                </div>

                {/* Right Column */}
                <div className="flex-1 p-5">

                  <div className="mb-4 border-b border-gray-100 pb-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange-500">
                      Desde {activeExcursionOrigin}
                    </p>

                    <p className="mt-1 text-sm text-gray-500">
                      Excursiones privadas y experiencias únicas
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-1">
                    {excursionOrigins[activeExcursionOrigin].map(
                      (excursion) => (
                        <Link
                          key={excursion.href}
                          href={excursion.href}
                          className="group flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium text-gray-800 transition-all duration-200 hover:bg-orange-50 hover:text-orange-600"
                        >
                          <span>{excursion.label}</span>

                          <ChevronRight className="h-4 w-4 text-gray-300 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-orange-500" />
                        </Link>
                      )
                    )}
                  </div>

                  <div className="mt-4 border-t border-gray-100 pt-4">
                    <Link
                      href="/excursions"
                      className="flex items-center justify-center rounded-xl bg-orange-500 px-4 py-3 text-sm font-semibold text-white transition-all hover:bg-orange-600"
                    >
                      Ver todas las excursiones
                    </Link>
                  </div>

                </div>
              </div>
            </div>
          </div>

          {/* CTA */}
          <Link
            href="/contacto"
            className="flex items-center gap-2 rounded-full bg-orange-500 px-5 py-2 text-sm font-semibold text-white shadow-md transition-all hover:bg-orange-600 hover:shadow-lg"
          >
            <Phone className="h-4 w-4" />
            Viaja Ya
          </Link>
        </div>

        {/* Mobile Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`lg:hidden ${
            scrolled ? "text-black" : "text-white"
          }`}
          aria-label="Menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="fixed top-16 left-0 right-0 z-[9999] max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-gray-200 bg-white shadow-2xl">
          <div className="flex flex-col p-6">

            {/* Inicio */}
            <Link
              href="/"
              onClick={() => setIsOpen(false)}
              className="border-b border-gray-100 py-4 text-lg font-semibold text-gray-900"
            >
              Inicio
            </Link>

            {/* Mobile Tours */}
            <button
              onClick={() => setToursOpen(!toursOpen)}
              className="flex w-full items-center justify-between border-b border-gray-100 py-4 text-left text-lg font-semibold text-gray-900"
            >
              Tours

              <ChevronDown
                className={`h-5 w-5 transition-transform ${
                  toursOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {toursOpen && (
              <div className="border-b border-gray-100 bg-gray-50 px-3 py-2">
                {tourOrigins.map((origin) => (
                  <Link
                    key={origin.href}
                    href={origin.href}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-between border-b border-gray-200 py-3.5 text-sm font-medium text-gray-700 last:border-0"
                  >
                    {origin.label}

                    <ChevronRight className="h-4 w-4 text-gray-400" />
                  </Link>
                ))}
              </div>
            )}

            {/* Actividades + Sobre */}
            {navLinks.slice(1).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="border-b border-gray-100 py-4 text-lg font-semibold text-gray-900"
              >
                {link.label}
              </Link>
            ))}

            {/* Mobile Destinos */}
            <button
              onClick={() =>
                setDestinationsOpen(!destinationsOpen)
              }
              className="flex w-full items-center justify-between border-b border-gray-100 py-4 text-left text-lg font-semibold text-gray-900"
            >
              Destinos

              <ChevronDown
                className={`h-5 w-5 transition-transform ${
                  destinationsOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {destinationsOpen && (
              <div className="border-b border-gray-100 bg-gray-50 px-3 py-2">

                {(
                  Object.keys(destinationOrigins) as Array<
                    keyof typeof destinationOrigins
                  >
                ).map((origin) => (
                  <div
                    key={origin}
                    className="border-b border-gray-200 last:border-0"
                  >
                    <div className="py-3 text-sm font-semibold text-orange-600">
                      Desde {origin}
                    </div>

                    {destinationOrigins[origin].map(
                      (destination) => (
                        <Link
                          key={destination.href}
                          href={destination.href}
                          onClick={() => setIsOpen(false)}
                          className="flex items-center justify-between py-3 pl-3 text-sm font-medium text-gray-700"
                        >
                          {destination.label}

                          <ChevronRight className="h-4 w-4 text-gray-400" />
                        </Link>
                      )
                    )}
                  </div>
                ))}

                <Link
                  href="/destinos"
                  onClick={() => setIsOpen(false)}
                  className="mt-3 flex items-center justify-center rounded-xl bg-orange-500 px-4 py-3 text-sm font-semibold text-white"
                >
                  Ver todos los destinos
                </Link>
              </div>
            )}

            {/* Mobile Excursiones */}
            <Link
              href="/excursions"
              onClick={() => setIsOpen(false)}
              className="border-b border-gray-100 py-4 text-lg font-semibold text-gray-900"
            >
              Excursiones
            </Link>

            {/* Mobile CTA */}
            <Link
              href="/contacto"
              onClick={() => setIsOpen(false)}
              className="mt-5 flex items-center justify-center gap-2 rounded-full bg-orange-500 py-4 font-semibold text-white"
            >
              <Phone className="h-4 w-4" />
              Reserva Tu Tour
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}