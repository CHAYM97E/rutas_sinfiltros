
"use client"

import { useState } from "react"
import { Send } from "lucide-react"

export function BookingForm({ tourTitle }: { tourTitle: string }) {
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
    }

    try {
      const response = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(booking),
      })

      const result = await response.json()

      if (!response.ok || !result.success) {
        throw new Error(result.error || "No se pudo enviar la reserva.")
      }

      setSubmitted(true)
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Error al enviar la reserva. Inténtalo de nuevo."
      )
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <div className="rounded-lg bg-primary/10 p-4 text-center">
        <p className="text-sm font-semibold text-primary">¡Gracias!</p>
        <p className="mt-1 text-xs text-muted-foreground">
          Hemos recibido tu solicitud de reserva y te contactaremos pronto.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <input
        name="name"
        type="text"
        placeholder="Tu nombre"
        required
        className="rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
      />

      <input
        name="email"
        type="email"
        placeholder="Correo electrónico"
        required
        className="rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
      />

      <input
        name="phone"
        type="tel"
        placeholder="Teléfono (opcional)"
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
          Número de viajeros
        </option>
        <option value="1">1 persona</option>
        <option value="2">2 personas</option>
        <option value="3">3 personas</option>
        <option value="4">4 personas</option>
        <option value="5+">5+ personas</option>
      </select>

      <textarea
        name="specialRequests"
        placeholder="Solicitudes especiales o consultas..."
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
        {loading ? "Enviando..." : "Reserva este tour"}
      </button>
    </form>
  )
}
