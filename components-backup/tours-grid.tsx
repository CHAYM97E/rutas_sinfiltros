"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { tours } from "@/lib/tours-data"
import { MapPin, Clock, Tag } from "lucide-react"

const departures = [
  "All",
  "Marrakech",
  "Fez",
  "Tanger",
  "Casablanca",
  "Agadir",
]

const durations = [
  "All",
  "3 Días",
  "4 Días",
  "5 dias",
  "5 Días",
  "15 Días",
  "6 Días / 5 Noches",
]

const types = ["All", "Privado"]

export function ToursGrid() {
  const [departure, setDeparture] = useState("All")
  const [duration, setDuration] = useState("All")
  const [type, setType] = useState("All")

  const filtered = tours.filter((tour) => {
    // إذا اختار Privado رجع جميع التورز
    if (type === "Privado") {
      return true
    }

    if (
      departure !== "All" &&
      tour.departure.toLowerCase().trim() !==
        departure.toLowerCase().trim()
    ) {
      return false
    }

    if (
      duration !== "All" &&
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
          label="Departure"
          options={departures}
          value={departure}
          onChange={setDeparture}
        />

        <FilterGroup
          icon={<Clock className="h-4 w-4 text-primary" />}
          label="Duration"
          options={durations}
          value={duration}
          onChange={setDuration}
        />

        <FilterGroup
          icon={<Tag className="h-4 w-4 text-primary" />}
          label="Type"
          options={types}
          value={type}
          onChange={setType}
        />
      </div>

      {filtered.length === 0 ? (
        <div className="py-16 text-center">
          <p className="text-lg text-muted-foreground">
            No tours match your filters.
          </p>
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
                  Desde {tour.departure}
                </div>

                <h3 className="mb-2 text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                  {tour.title}
                </h3>

                <p className="mb-4 text-sm leading-relaxed text-muted-foreground line-clamp-2">
                  {tour.shortDescription}
                </p>

                <div className="flex items-center justify-between border-t border-border pt-4">
                 
                  <span className="text-sm font-medium text-primary">
                    Ver detalles
                  </span>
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