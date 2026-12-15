
"use client"

import { ExternalLink, MapPin, Compass } from "lucide-react"

export interface MapStop {
  num: number
  name: string
  x: number
  y: number
  labelX?: number
  labelY?: number
  labelAnchor?: "start" | "end" | "middle"
}

interface RouteMapProps {
  stops: MapStop[]
  routeOrder: number[]
  title: string
  subtitle: string
  mapFullUrl: string
}

export function RouteMap({
  stops,
  routeOrder,
  title,
  subtitle,
  mapFullUrl,
}: RouteMapProps) {
  const points = routeOrder
    .map((num) => stops.find((stop) => stop.num === num))
    .filter((stop): stop is MapStop => Boolean(stop))

  const pathD = points
    .map(
      (point, index) =>
        `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`
    )
    .join(" ")

  return (
    <div className="relative mx-auto w-full max-w-3xl overflow-hidden rounded-3xl border border-[#eadfce] bg-[#fbf8f2] shadow-[0_15px_45px_rgba(55,40,20,0.10)]">
      {/* Header */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#eee4d6] bg-white px-5 py-5 sm:px-7">
        <div className="min-w-0">
          <div className="mb-2 flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-orange-100 text-[#e87519]">
              <Compass className="h-4 w-4" />
            </span>
            <span className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#d97724]">
              Ruta Sin Filtros
            </span>
          </div>

          <h3 className="text-lg font-extrabold leading-tight text-[#29251f] sm:text-xl">
            {title}
          </h3>

          <p className="mt-1 text-xs font-medium text-[#898071] sm:text-sm">
            {subtitle}
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-[#f0e4d5] bg-[#fbf5eb] px-3 py-2">
          <MapPin className="h-4 w-4 text-[#e87519]" />
          <div>
            <p className="text-sm font-extrabold text-[#29251f]">
              {points.length}
            </p>
            <p className="text-[9px] font-bold uppercase tracking-wider text-[#958a7b]">
              Paradas
            </p>
          </div>
        </div>
      </div>

      {/* Map */}
      <div className="relative overflow-hidden bg-[#e8f0ef]">
        <svg
          viewBox="0 0 100 100"
          className="block w-full"
          role="img"
          aria-label={`Mapa de la ruta: ${title}`}
        >
          <defs>
            <linearGradient id="routeMapSea" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#eaf3f1" />
              <stop offset="100%" stopColor="#d5e6e4" />
            </linearGradient>

            <linearGradient id="routeMapLand" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fffaf0" />
              <stop offset="55%" stopColor="#f3e5c9" />
              <stop offset="100%" stopColor="#e8d1a9" />
            </linearGradient>

            <linearGradient id="routeMapLine" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fb923c" />
              <stop offset="100%" stopColor="#ea580c" />
            </linearGradient>

            <pattern
              id="routeMapGrid"
              width="5"
              height="5"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 5 0 L 0 0 0 5"
                fill="none"
                stroke="#789b96"
                strokeWidth="0.08"
                opacity="0.25"
              />
            </pattern>

            <filter
              id="routeMapShadow"
              x="-100%"
              y="-100%"
              width="300%"
              height="300%"
            >
              <feDropShadow
                dx="0"
                dy="0.7"
                stdDeviation="0.7"
                floodColor="#57351b"
                floodOpacity="0.2"
              />
            </filter>
          </defs>

          <rect width="100" height="100" fill="url(#routeMapSea)" />
          <rect width="100" height="100" fill="url(#routeMapGrid)" />

          {/* Morocco illustration */}
          <path
            d="M43 5 L55 7 L62 13 L76 16 L88 25 L85 37 L94 49 L87 60 L77 65 L72 75 L58 81 L45 90 L29 96 L17 89 L20 76 L27 64 L28 51 L34 40 L37 26 Z"
            fill="url(#routeMapLand)"
            stroke="#d4bd96"
            strokeWidth="0.55"
            strokeLinejoin="round"
          />

          {/* Atlas mountains */}
          <path
            d="M33 48 Q43 43 49 48 T63 45 T76 49"
            fill="none"
            stroke="#b9c5a1"
            strokeWidth="2.5"
            strokeLinecap="round"
            opacity="0.8"
          />

          <path
            d="M37 53 Q45 49 51 54 T66 51"
            fill="none"
            stroke="#d0b78e"
            strokeWidth="1.1"
            strokeLinecap="round"
          />

          <path
            d="M43 69 Q49 63 55 68 T68 67"
            fill="none"
            stroke="#c3cda9"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* Geographic labels */}
          <text
            x="8"
            y="43"
            fill="#67918d"
            fontSize="2.5"
            fontStyle="italic"
            transform="rotate(-65 8 43)"
          >
            Océano Atlántico
          </text>

          <text x="82" y="39" fill="#9a8668" fontSize="2.5">
            Argelia
          </text>

          <text
            x="49"
            y="75"
            fill="#b29c78"
            fontSize="2"
            fontWeight="600"
            opacity="0.7"
          >
            MARRUECOS
          </text>

          {/* Route shadow */}
          <path
            d={pathD}
            fill="none"
            stroke="#ffffff"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.95"
          />

          {/* Main route */}
          <path
            d={pathD}
            fill="none"
            stroke="url(#routeMapLine)"
            strokeWidth="1.15"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Stops */}
          {points.map((stop, index) => {
            const lx = stop.labelX ?? stop.x
            const ly = stop.labelY ?? stop.y
            const anchor = stop.labelAnchor ?? "start"

            return (
              <g key={stop.num} filter="url(#routeMapShadow)">
                <title>{`${stop.num}. ${stop.name}`}</title>

                <circle
                  cx={stop.x}
                  cy={stop.y}
                  r="3.1"
                  fill="#ffffff"
                  stroke="#f97316"
                  strokeWidth="0.7"
                />

                <circle
                  cx={stop.x}
                  cy={stop.y}
                  r="2.35"
                  fill="#ea580c"
                />

                <text
                  x={stop.x}
                  y={stop.y + 0.1}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill="#ffffff"
                  fontSize="2.2"
                  fontWeight="800"
                >
                  {stop.num}
                </text>

                <text
                  x={lx}
                  y={ly}
                  textAnchor={anchor}
                  fill="#30291f"
                  fontSize="2.65"
                  fontWeight="800"
                  stroke="#fffaf0"
                  strokeWidth="0.8"
                  paintOrder="stroke"
                  strokeLinejoin="round"
                >
                  {stop.name}
                </text>
              </g>
            )
          })}

          {/* Compass */}
          <g transform="translate(91 12)">
            <circle
              cx="0"
              cy="0"
              r="4"
              fill="#ffffff"
              fillOpacity="0.75"
            />
            <path d="M0 -3 L1.5 2 L0 1 L-1.5 2 Z" fill="#e87519" />
            <text
              x="0"
              y="-5.3"
              textAnchor="middle"
              fill="#574b3d"
              fontSize="2.5"
              fontWeight="800"
            >
              N
            </text>
          </g>

          <text
            x="5"
            y="95"
            fill="#71847c"
            fontSize="2.3"
            fontWeight="700"
            letterSpacing="0.25"
          >
            RUTA SIN FILTROS · MARRUECOS
          </text>
        </svg>
      </div>

      {/* Footer */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#eee4d6] bg-white px-5 py-4 sm:px-7">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#f97316]" />
          <span className="text-xs font-semibold text-[#746b60]">
            {points.length} paradas · Ruta ilustrada
          </span>
        </div>

        <a
          href={mapFullUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[#e87519] px-5 py-2.5 text-xs font-extrabold text-white shadow-md shadow-orange-900/10 transition hover:bg-[#c95e0b] hover:shadow-lg"
        >
          Ver ruta en Google Maps
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  )
}
