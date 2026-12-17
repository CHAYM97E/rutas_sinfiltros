"use client"

import { useState } from "react"
import Link from "@/components/localized-link"
import Image from "next/image"
import { useTourData } from "@/lib/use-tour-data"
import { MapPin, Clock, Tag } from "lucide-react"
import { useLocale, type Locale } from "@/lib/i18n"
import { es as messagesEs } from "@/locales/es/components/tours-grid"
import { en as messagesEn } from "@/locales/en/components/tours-grid"

export function ToursGrid() {
  const __locale = useLocale()
  const msg = MESSAGES[__locale]
  const { departures, durations, types } = CONTENT[__locale]
  const { tours } = useTourData()

  // Los filtros guardan la posición de la opción (0 = todas), así siguen
  // funcionando al cambiar de idioma.
  const [departureIndex, setDepartureIndex] = useState(0)
  const [durationIndex, setDurationIndex] = useState(0)
  const [typeIndex, setTypeIndex] = useState(0)
  const departure = departures[departureIndex]
  const duration = durations[durationIndex]
  const type = types[typeIndex]

  const filtered = tours.filter((tour) => {
    // Con "Privado" se muestran todos los tours.
    if (typeIndex === 1) {
      return true
    }

    if (
      departureIndex !== 0 &&
      tour.departure.toLowerCase().trim() !==
        departure.toLowerCase().trim()
    ) {
      return false
    }

    if (
      durationIndex !== 0 &&
      tour.duration.toLowerCase().trim() !==
        duration.toLowerCase().trim()
    ) {
      return false
    }

    return true
  })

  return (
    <div>
      <div className="mb-10 flex flex-col gap-6 rounded-xl border border-border bg-card p-6 lg:flex-row lg:items-center lg:gap-8">
        <FilterGroup
          icon={<MapPin className="h-4 w-4 text-primary" />}
          label={msg.label1}
          options={departures}
          value={departure}
          onChange={(value) => setDepartureIndex(Math.max(0, departures.indexOf(value)))}
        />

        <FilterGroup
          icon={<Clock className="h-4 w-4 text-primary" />}
          label={msg.label2}
          options={durations}
          value={duration}
          onChange={(value) => setDurationIndex(Math.max(0, durations.indexOf(value)))}
        />

        <FilterGroup
          icon={<Tag className="h-4 w-4 text-primary" />}
          label={msg.label3}
          options={types}
          value={type}
          onChange={(value) => setTypeIndex(Math.max(0, types.indexOf(value)))}
        />
      </div>

      {filtered.length === 0 ? (
        <div className="py-16 text-center">
          <p className="text-lg text-muted-foreground">
            {msg.p1}</p>
        </div>
      ) : (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((tour) => (
            <Link
              key={tour.slug}
              href={`/tours/${tour.slug}`}
              className="group overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-shadow hover:shadow-lg"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={tour.image}
                  alt={tour.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <div className="absolute top-3 left-3 flex gap-2">
                  <span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                    {tour.duration}
                  </span>

                  <span className="rounded-full bg-black/70 px-3 py-1 text-xs font-semibold text-white">
                    {tour.type}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <div className="mb-2 flex items-center gap-2 text-xs text-muted-foreground">
                  <MapPin className="h-3 w-3" />
                  {msg.div1}{" "}{tour.departure}
                </div>

                <h3 className="mb-2 text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                  {tour.title}
                </h3>

                <p className="mb-4 text-sm leading-relaxed text-muted-foreground line-clamp-2">
                  {tour.shortDescription}
                </p>

                <div className="flex items-center justify-between border-t border-border pt-4">
                 
                  <span className="text-sm font-medium text-primary">
                    {msg.span1}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

function FilterGroup({
  icon,
  label,
  options,
  value,
  onChange,
}: {
  icon: React.ReactNode
  label: string
  options: string[]
  value: string
  onChange: (v: string) => void
}) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-2">
        {icon}
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {label}
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {options.map((opt) => (
          <button
            key={opt}
            onClick={() => onChange(opt)}
            className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
              value === opt
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  )
}

// ===== Textos por idioma (locales/*/components/tours-grid.ts) =====
type Messages = typeof messagesEs
const MESSAGES: Record<Locale, Messages> = { es: messagesEs, en: messagesEn }

function buildContent(msg: Messages) {
  
  const departures = [
    msg.departures1,
    msg.departures2,
    msg.departures3,
    msg.departures4,
    msg.departures5,
    msg.departures6,
  ]
  
  
  const durations = [
    msg.departures1,
    msg.durations1,
    msg.durations2,
    msg.durations3,
    msg.durations4,
    msg.durations5,
    msg.durations6,
  ]
  
  
  const types = [msg.departures1, msg.types1]

  return { departures, durations, types }
}
type Content = ReturnType<typeof buildContent>
const CONTENT: Record<Locale, Content> = { es: buildContent(MESSAGES.es), en: buildContent(MESSAGES.en) }
