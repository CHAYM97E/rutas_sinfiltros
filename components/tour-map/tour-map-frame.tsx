import type { ReactNode } from "react"

import type { RouteStop } from "@/lib/geo/route"
import { TourMap } from "./tour-map"

/**
 * Tarjeta oscura que envolvía la ilustración SVG en las páginas de tours
 * "Private Journey" (variante `forest`) y "Grand Route" (variante `amber`).
 * Las clases son las mismas que tenía cada página; solo cambia el cuerpo,
 * que ahora es el mapa real.
 */
const FRAME_STYLES = {
  forest: {
    root: "w-full overflow-hidden rounded-2xl border border-emerald-900/10 bg-[#10251f] shadow-xl",
    header: "flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-6",
    eyebrow: "text-[9px] font-bold uppercase tracking-[0.25em] text-emerald-400",
    title: "mt-1 text-sm font-bold text-white sm:text-base",
    badge:
      "shrink-0 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-[10px] font-semibold text-emerald-300",
    body: "w-full px-2 py-3 sm:px-5 sm:py-5",
    map: "mx-auto aspect-square max-w-[680px] rounded-xl",
    footer:
      "flex flex-col gap-3 border-t border-white/10 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6",
    legend: "flex flex-wrap items-center gap-3 text-[10px] text-emerald-100/75",
    legendItem: "flex items-center gap-1.5",
    legendDot: "h-2 w-2 rounded-full bg-emerald-400",
    legendLine: "h-0.5 w-5 bg-amber-400",
    link: "inline-flex items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2.5 text-xs font-semibold text-emerald-200 transition hover:bg-emerald-400/20",
  },
  amber: {
    root: "w-full overflow-hidden rounded-2xl border border-amber-900/20 bg-[#101b1b] shadow-2xl",
    header:
      "flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-4 sm:px-6",
    eyebrow: "text-[10px] font-bold uppercase tracking-[0.25em] text-amber-400",
    title: "mt-1 text-lg font-bold text-white sm:text-xl",
    badge:
      "rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-300",
    body: "relative w-full",
    map: "aspect-[900/650]",
    footer:
      "flex flex-col gap-3 border-t border-white/10 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6",
    legend: "flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-stone-300",
    legendItem: "flex items-center gap-2",
    legendDot: "h-2.5 w-2.5 rounded-full bg-amber-400",
    legendLine: "h-0.5 w-5 bg-orange-400",
    link: "inline-flex items-center justify-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/10 px-4 py-2.5 text-xs font-bold text-amber-300 transition hover:bg-amber-400/20",
  },
} as const

export interface TourMapFrameProps {
  variant: keyof typeof FRAME_STYLES
  stops: readonly RouteStop[]
  eyebrow: ReactNode
  title: string
  badge: ReactNode
  legendStops: ReactNode
  legendRoute: ReactNode
  mapFullUrl: string
  linkLabel: ReactNode
}

export function TourMapFrame({
  variant,
  stops,
  eyebrow,
  title,
  badge,
  legendStops,
  legendRoute,
  mapFullUrl,
  linkLabel,
}: TourMapFrameProps) {
  const styles = FRAME_STYLES[variant]
  return (
    <div className={styles.root}>
      <div className={styles.header}>
        <div>
          <p className={styles.eyebrow}>{eyebrow}</p>
          <h3 className={styles.title}>{title}</h3>
        </div>
        <span className={styles.badge}>{badge}</span>
      </div>

      <div className={styles.body}>
        <TourMap stops={stops} theme={variant} title={title} className={styles.map} />
      </div>

      <div className={styles.footer}>
        <div className={styles.legend}>
          <span className={styles.legendItem}>
            <span className={styles.legendDot} />
            {legendStops}
          </span>
          <span className={styles.legendItem}>
            <span className={styles.legendLine} />
            {legendRoute}
          </span>
        </div>
        <a href={mapFullUrl} target="_blank" rel="noopener noreferrer" className={styles.link}>
          {linkLabel}
        </a>
      </div>
    </div>
  )
}
