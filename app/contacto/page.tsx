"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { Mail, MapPin, Send, MessageCircle, ArrowRight, Shield, CheckCircle2, Clock, Users, Map } from "lucide-react"
import PartnersSection from "@/components/partners-section"

const contactInfo = [
  {
    icon: Mail,
    title: "Correo Electrónico",
    description: "Respuesta garantizada en menos de 24h.",
    details: "rutasinfiltros@gmail.com",
    href: "mailto:rutasinfiltros@gmail.com",
    color: "from-blue-500 to-cyan-500",
    isExternal: true,
  },
  {
    icon: MessageCircle,
    title: "WhatsApp VIP",
    description: "Atención directa con nuestro equipo local.",
    details: "+212 682-986-510",
    href: "https://wa.me/212682986510?text=Hola%20Ruta%20sin%20filtros,%20me%20gustaría%20más%20información",
    color: "from-green-500 to-emerald-500",
    isExternal: true,
  },
  {
    icon: MapPin,
    title: "Base en el Desierto",
    description: "Visítanos en nuestro campamento base.",
    details: "Ksar Merzouga, Marruecos",
    href: "https://maps.google.com/?q=Ksar+Merzouga+Marruecos",
    color: "from-orange-500 to-amber-500",
    isExternal: true,
  },
]

const stats = [
  { icon: Users, value: "500+", label: "Viajeros felices" },
  { icon: Map, value: "50+", label: "Rutas únicas" },
  { icon: Clock, value: "24/7", label: "Soporte continuo" },
]

export default function ContactPage() {
  const [formProgress, setFormProgress] = useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [visibleCards, setVisibleCards] = useState<number[]>([])
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute("data-index"))
            setVisibleCards((prev) => [...new Set([...prev, index])])
          }
        })
      },
      { threshold: 0.2 }
    )

    document.querySelectorAll("[data-index]").forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const updateProgress = () => {
    if (!formRef.current) return
    const inputs = formRef.current.querySelectorAll("input[required], textarea[required]")
    let filled = 0
    inputs.forEach((input) => {
      if ((input as HTMLInputElement).value.trim() !== "") filled++
    })
    setFormProgress((filled / inputs.length) * 100)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)
    
    const formData = new FormData(e.currentTarget as HTMLFormElement)
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      subject: formData.get("subject"),
      message: formData.get("message"),
      securityCode: formData.get("securityCode"),
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })

      const contentType = response.headers.get("content-type") || ""

if (!contentType.includes("application/json")) {
  const responseText = await response.text()
  console.error("API response:", response.status, responseText.slice(0, 500))

  throw new Error(
    `Error del servidor (${response.status}). Revisa el terminal de VS Code.`
  )
}

const result = await response.json()

if (!response.ok || !result.success) {
  throw new Error(result.error || "No se pudo enviar el mensaje.")
}
      setIsSuccess(true)
      formRef.current?.reset()
      setFormProgress(0)
      
      setTimeout(() => {
        setIsSuccess(false)
      }, 5000)
    } catch (err: unknown) {
  setError(
    err instanceof Error
      ? err.message
      : "Une erreur est survenue. Veuillez réessayer."
  )
} finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-[3000ms] hover:scale-110"
          style={{ backgroundImage: "url(/images/sahara-sunset.webp)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/90" />
        
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute h-1 w-1 bg-white/20 rounded-full animate-float"
              style={{
             left: `${(i * 37) % 100}%`,
             top: `${(i * 61) % 100}%`,
             animationDelay: `${(i * 0.7) % 5}s`,
            animationDuration: `${5 + ((i * 1.3) % 10)}s`,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 flex h-full items-center justify-center px-6">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 backdrop-blur-md animate-fade-in">
              <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-400">
                Estamos para ayudarte
              </p>
            </div>
            
            <h1 className="mb-6 text-5xl font-bold text-white lg:text-7xl tracking-tight animate-slide-up">
              Contáctanos
            </h1>
            
            <p className="text-lg text-white/80 lg:text-xl max-w-2xl mx-auto leading-relaxed animate-slide-up-delay">
              ¿Listo para tu aventura? Escríbenos y diseñaremos el viaje perfecto para ti.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative -mt-20 z-20 mx-auto max-w-5xl px-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              data-index={index}
              className={`group rounded-2xl border border-border bg-card p-6 text-center backdrop-blur-md transition-all duration-500 hover:shadow-xl hover:-translate-y-2 ${
                visibleCards.includes(index) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform group-hover:scale-110">
                <stat.icon className="h-6 w-6" />
              </div>
              <p className="text-3xl font-bold text-foreground">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="bg-background py-24 lg:py-32 relative">
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="grid gap-16 lg:grid-cols-2 lg:gap-24 items-start">
            
            {/* Contact Info */}
            <div className="lg:sticky lg:top-24">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                Hablemos
              </p>
              <h2 className="mb-6 text-4xl font-bold text-foreground lg:text-5xl tracking-tight">
                PÓNGASE EN CONTACTO <br/>
                <span className="text-primary">CON NUESTRO EQUIPO</span>
              </h2>
              <p className="mb-10 text-lg leading-relaxed text-muted-foreground">
                Ya sea que tengas una idea clara de tu itinerario o necesites inspiración, nuestro equipo en Merzouga está listo para escuchar tus ideas.
              </p>

              <div className="grid gap-5">
                {contactInfo.map((item, index) => {
                  const CardContent = (
                    <>
                      <div className={`relative flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${item.color} text-white transition-all group-hover:scale-110`}>
                        <item.icon className="h-6 w-6" />
                      </div>
                      <div className="relative flex-1">
                        <h3 className="mb-1 text-lg font-semibold text-foreground">{item.title}</h3>
                        <p className="mb-2 text-sm text-muted-foreground">{item.description}</p>
                        <span className="text-sm font-medium text-primary">{item.details}</span>
                      </div>
                      <ArrowRight className="relative h-5 w-5 text-muted-foreground/50 transition-all group-hover:translate-x-2" />
                    </>
                  )

                  if (item.isExternal) {
                    return (
                      <a
                        key={item.title}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-index={index + 3}
                        className={`group relative flex items-start gap-5 rounded-2xl border border-border bg-card p-6 transition-all duration-500 hover:shadow-xl hover:-translate-y-1 overflow-hidden ${
                          visibleCards.includes(index + 3) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                        }`}
                      >
                        {CardContent}
                      </a>
                    )
                  }

                  return (
                    <Link
                      key={item.title}
                      href={item.href}
                      data-index={index + 3}
                      className={`group relative flex items-start gap-5 rounded-2xl border border-border bg-card p-6 transition-all duration-500 hover:shadow-xl hover:-translate-y-1 overflow-hidden ${
                        visibleCards.includes(index + 3) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                      }`}
                    >
                      {CardContent}
                    </Link>
                  )
                })}
              </div>
            </div>

            {/* Form */}
            <div className="relative rounded-3xl border border-border bg-card p-8 shadow-2xl lg:p-12">
              <div className="relative">
                <h3 className="text-3xl font-bold text-foreground tracking-tight mb-2">Envíanos un mensaje</h3>
                <p className="text-muted-foreground mb-8">Responderemos en menos de 24 horas.</p>
                
                <form ref={formRef} onSubmit={handleSubmit} className="grid gap-6" onChange={updateProgress}>
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div className="group relative">
                      <label htmlFor="name" className="text-sm font-medium text-foreground">
                        Nombre completo
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="Tu nombre"
                        className="mt-2 w-full rounded-xl border border-input bg-background/50 px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                        required
                      />
                    </div>
                    <div className="group relative">
                      <label htmlFor="email" className="text-sm font-medium text-foreground">
                        Correo electrónico
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="tu@email.com"
                        className="mt-2 w-full rounded-xl border border-input bg-background/50 px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                        required
                      />
                    </div>
                  </div>

                  <div className="group relative">
                    <label htmlFor="subject" className="text-sm font-medium text-foreground">
                      Asunto / Tipo de viaje
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      placeholder="Ej: Experiencia a medida..."
                      className="mt-2 w-full rounded-xl border border-input bg-background/50 px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                      required
                    />
                  </div>

                  <div className="group relative">
                    <label htmlFor="message" className="text-sm font-medium text-foreground">
                      Mensaje
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      placeholder="Cuéntanos sobre tu viaje..."
                      className="mt-2 w-full resize-none rounded-xl border border-input bg-background/50 px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                      required
                    />
                  </div>

                  <div className="rounded-2xl border border-border bg-muted/30 p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <Shield className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-foreground">Verificación de seguridad</p>
                      </div>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row items-center gap-4">
                      <div className="px-6 py-3 rounded-xl bg-background border border-border">
                        <span className="select-none text-2xl font-black tracking-[0.3em] text-primary/80 italic">
                          rutasin
                        </span>
                      </div>
                      <input
                        name="securityCode"
                        type="text"
                        placeholder="Introduce el código"
                        className="flex-1 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                        required
                      />
                    </div>
                  </div>

                  {error && (
                    <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm font-medium animate-shake">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting || isSuccess}
                    className="group relative inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-lg transition-all hover:scale-[1.02] disabled:opacity-50"
                  >
                    {isSuccess ? (
                      <>
                        <CheckCircle2 className="h-5 w-5" />
                        ¡Mensaje Enviado!
                      </>
                    ) : isSubmitting ? (
                      <>
                        <div className="h-5 w-5 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                        Enviando...
                      </>
                    ) : (
                      <>
                        Enviar Mensaje 
                        <Send className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <PartnersSection />

      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        .animate-float {
          animation: float linear infinite;
        }
        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-slide-up {
          animation: slide-up 1s ease-out;
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-up-delay {
          animation: slide-up 1s ease-out 0.2s both;
        }
      `}</style>
    </>
  )
}
