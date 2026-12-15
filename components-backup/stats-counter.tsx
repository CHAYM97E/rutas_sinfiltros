"use client"

import { useEffect, useRef, useState } from "react"
import { Users, Clock, Star, MapPin } from "lucide-react"

const stats = [
  { icon: Users, value: 5000, suffix: "+", label: "Happy Travelers" },
  { icon: Clock, value: 12, suffix: "+", label: "Years Experience" },
  { icon: Star, value: 2000, suffix: "+", label: "5-Star Reviews" },
  { icon: MapPin, value: 50, suffix: "+", label: "Tour Itineraries" },
]

function useCountUp(target: number, duration = 2000, shouldStart: boolean) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!shouldStart) return
    let start = 0
    const increment = target / (duration / 16)
    const timer = setInterval(() => {
      start += increment
      if (start >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [target, duration, shouldStart])

  return count
}

function StatItem({
  icon: Icon,
  value,
  suffix,
  label,
  inView,
}: {
  icon: typeof Users
  value: number
  suffix: string
  label: string
  inView: boolean
}) {
  const count = useCountUp(value, 2000, inView)

  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <Icon className="h-8 w-8 text-gold" />
      <div className="text-3xl font-bold text-[#fff] lg:text-4xl">
        {count.toLocaleString()}
        {suffix}
      </div>
      <p className="text-sm text-[#fff]/70">{label}</p>
    </div>
  )
}

export function StatsCounter() {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <StatItem key={stat.label} {...stat} inView={inView} />
      ))}
    </div>
  )
}
