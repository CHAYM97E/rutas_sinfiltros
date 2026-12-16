"use client"

import { useEffect, useRef, useState, type CSSProperties } from "react"
import L from "leaflet"
import "leaflet/dist/leaflet.css"
import "./tour-map.css"

import type { RouteStop } from "@/lib/geo/route"
import { labelDirections } from "./label-layout"
import { MAP_MAX_BOUNDS, MAP_TILE_CONFIG } from "./map-config"
import { TOUR_MAP_THEMES, type TourMapTheme } from "./map-themes"
import type { TourMapMessages } from "./messages"

export interface TourMapLeafletProps {
  stops: readonly RouteStop[]
  theme: TourMapTheme
  messages: TourMapMessages
  title: string
}

/** Por debajo de este ancho los nombres se muestran al tocar el marcador. */
const PERMANENT_LABEL_MIN_WIDTH = 520
/** Errores de teselas, sin ninguna carga correcta, antes de avisar. */
const TILE_ERRORS_BEFORE_NOTICE = 4

function markerHtml(num: number): HTMLElement {
  const pin = document.createElement("span")
  pin.className = "rsf-map-marker__pin"
  pin.textContent = String(num)
  return pin
}

function labelElement(name: string): HTMLElement {
  const label = document.createElement("span")
  label.textContent = name
  return label
}

/**
 * Implementación del mapa con Leaflet. Solo se ejecuta en el navegador (la
 * carga `TourMap` con `ssr: false`), porque Leaflet necesita `window`.
 */
export default function TourMapLeaflet({ stops, theme, messages, title }: TourMapLeafletProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [tilesUnavailable, setTilesUnavailable] = useState(false)
  const tokens = TOUR_MAP_THEMES[theme]

  useEffect(() => {
    const container = containerRef.current
    if (!container || stops.length === 0) return

    const map = L.map(container, {
      zoomControl: true,
      attributionControl: true,
      scrollWheelZoom: false,
      maxBounds: MAP_MAX_BOUNDS,
      maxBoundsViscosity: 0.8,
      minZoom: 4,
      maxZoom: MAP_TILE_CONFIG.maxZoom,
      zoomSnap: 0.25,
    })
    map.attributionControl.setPrefix(
      '<a href="https://leafletjs.com" target="_blank" rel="noopener noreferrer">Leaflet</a>',
    )

    // La rueda del ratón solo hace zoom después de hacer clic en el mapa,
    // para no secuestrar el desplazamiento de la página.
    const enableWheel = () => map.scrollWheelZoom.enable()
    const disableWheel = () => map.scrollWheelZoom.disable()
    map.on("click", enableWheel)
    map.on("mouseout", disableWheel)

    let tileErrors = 0
    let tileLoaded = false
    const tiles = L.tileLayer(MAP_TILE_CONFIG.url, {
      attribution: MAP_TILE_CONFIG.attribution,
      maxZoom: MAP_TILE_CONFIG.maxZoom,
      crossOrigin: true,
    })
    tiles.on("tileload", () => {
      tileLoaded = true
      setTilesUnavailable(false)
    })
    tiles.on("tileerror", () => {
      tileErrors += 1
      if (!tileLoaded && tileErrors >= TILE_ERRORS_BEFORE_NOTICE) setTilesUnavailable(true)
    })
    tiles.addTo(map)

    const latLngs = stops.map((stop) => L.latLng(stop.lat, stop.lng))

    if (latLngs.length > 1) {
      L.polyline(latLngs, {
        color: tokens.routeCasing,
        opacity: tokens.routeCasingOpacity,
        weight: tokens.routeWeight + 4,
        lineJoin: "round",
        lineCap: "round",
        interactive: false,
      }).addTo(map)
      L.polyline(latLngs, {
        color: tokens.routeColor,
        weight: tokens.routeWeight,
        dashArray: tokens.routeDash,
        lineJoin: "round",
        lineCap: "round",
        interactive: false,
      }).addTo(map)
    }

    const permanentLabels = container.clientWidth >= PERMANENT_LABEL_MIN_WIDTH
    const directions = labelDirections(stops)

    stops.forEach((stop, index) => {
      const marker = L.marker([stop.lat, stop.lng], {
        icon: L.divIcon({
          className: "rsf-map-marker",
          html: markerHtml(stop.num),
          iconSize: [28, 28],
          iconAnchor: [14, 14],
        }),
        title: `${stop.num}. ${stop.name}`,
        alt: `${stop.num}. ${stop.name}`,
        riseOnHover: true,
        keyboard: true,
      })
      const direction = directions[index]
      marker.bindTooltip(labelElement(stop.name), {
        permanent: permanentLabels,
        direction,
        offset: [direction === "left" ? -14 : 14, 0],
        className: "rsf-map-label",
        opacity: 1,
      })
      marker.addTo(map)
    })

    const fit = () => {
      if (latLngs.length === 1) {
        map.setView(latLngs[0], 9)
      } else {
        map.fitBounds(L.latLngBounds(latLngs), {
          padding: permanentLabels ? [56, 56] : [32, 32],
          maxZoom: 9,
        })
      }
    }
    fit()

    // Si el contenedor cambia de tamaño (rotación, columnas responsive…),
    // Leaflet necesita recalcular su tamaño.
    const resizeObserver = new ResizeObserver(() => map.invalidateSize())
    resizeObserver.observe(container)

    return () => {
      resizeObserver.disconnect()
      map.off()
      map.remove()
    }
  }, [stops, tokens])

  const style = {
    "--rsf-map-bg": tokens.background,
    "--rsf-tile-filter": tokens.tileFilter,
    "--rsf-marker-fill": tokens.markerFill,
    "--rsf-marker-border": tokens.markerBorder,
    "--rsf-marker-text": tokens.markerText,
    "--rsf-marker-active-fill": tokens.markerActiveFill,
    "--rsf-marker-active-text": tokens.markerActiveText,
    "--rsf-label-text": tokens.labelText,
    "--rsf-label-halo": tokens.labelHalo,
  } as CSSProperties

  return (
    <div className="relative h-full w-full" style={style}>
      <div
        ref={containerRef}
        className="rsf-tour-map h-full w-full"
        role="region"
        aria-label={messages.ariaLabel.replace("{title}", title)}
      />
      {tilesUnavailable && (
        <p
          role="status"
          className="pointer-events-none absolute inset-x-3 top-3 z-[1000] rounded-lg bg-white/90 px-3 py-2 text-center text-xs font-medium text-stone-700 shadow"
        >
          {messages.tilesUnavailable}
        </p>
      )}
    </div>
  )
}
