"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

export function TourFaq({
  faq,
}: {
  faq: { question: string; answer: string }[]
}) {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <div className="space-y-3">
      {faq.map((item, i) => (
        <div
          key={i}
          className="rounded-xl border border-border bg-card"
        >
          <button
            type="button"
            onClick={() => setOpen(open === i ? null : i)}
            className="flex w-full items-center justify-between px-6 py-4 text-left"
          >
            <span className="font-medium">{item.question}</span>

            <ChevronDown
              className={`h-5 w-5 shrink-0 text-muted-foreground transition-transform ${
                open === i ? "rotate-180" : ""
              }`}
            />
          </button>

          {open === i && (
            <div className="px-6 pb-4 text-muted-foreground">
              {item.answer}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}