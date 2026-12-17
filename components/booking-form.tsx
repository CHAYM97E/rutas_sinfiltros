
"use client"

import { useState } from "react"
import { Send } from "lucide-react"
import { useLocale, type Locale } from "@/lib/i18n"
import { es as messagesEs } from "@/locales/es/components/booking-form"
import { en as messagesEn } from "@/locales/en/components/booking-form"

export function BookingForm({ tourTitle }: { tourTitle: string }) {
  const __locale = useLocale()
  const msg = MESSAGES[__locale]

  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError("")

    const form = e.currentTarget
    const formData = new FormData(form)

    const booking = {
      tourTitle,
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      phone: String(formData.get("phone") || ""),
      travelDate: String(formData.get("travelDate") || ""),
      travelers: String(formData.get("travelers") || ""),
      specialRequests: String(formData.get("specialRequests") || ""),
      locale: __locale,
    }

    try {
      const response = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(booking),
      })

      const result = await response.json()

      if (!response.ok || !result.success) {
        throw new Error(result.error || msg.bookingNotSent)
      }

      setSubmitted(true)
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : msg.text1
      )
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <div className="rounded-lg bg-primary/10 p-4 text-center">
        <p className="text-sm font-semibold text-primary">{msg.p1}</p>
        <p className="mt-1 text-xs text-muted-foreground">
          {msg.p2}</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <input
        name="name"
        type="text"
        placeholder={msg.placeholder1}
        required
        className="rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
      />

      <input
        name="email"
        type="email"
        placeholder={msg.placeholder2}
        required
        className="rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
      />

      <input
        name="phone"
        type="tel"
        placeholder={msg.placeholder3}
        className="rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
      />

      <input
        name="travelDate"
        type="date"
        required
        min={new Date().toISOString().split("T")[0]}
        className="rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
      />

      <select
        name="travelers"
        required
        defaultValue=""
        className="rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
      >
        <option value="" disabled>
          {msg.option1}</option>
        <option value="1">{msg.option2}</option>
        <option value="2">{msg.option3}</option>
        <option value="3">{msg.option4}</option>
        <option value="4">{msg.option5}</option>
        <option value="5+">{msg.option6}</option>
      </select>

      <textarea
        name="specialRequests"
        placeholder={msg.placeholder4}
        rows={3}
        className="resize-none rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
      />

      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        <Send className="h-4 w-4" />
        {loading ? msg.text2 : msg.text3}
      </button>
    </form>
  )
}


// ===== Textos por idioma (locales/*/components/booking-form.ts) =====
type Messages = typeof messagesEs
const MESSAGES: Record<Locale, Messages> = { es: messagesEs, en: messagesEn }
