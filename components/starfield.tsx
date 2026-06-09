"use client"

import { useEffect, useState } from "react"

type Star = {
  left: string
  top: string
  size: number
  delay: string
  duration: string
  gold: boolean
}

export function Starfield() {
  // Generate stars only on the client after mount to avoid hydration mismatch
  const [stars, setStars] = useState<Star[]>([])

  useEffect(() => {
    const arr: Star[] = []
    for (let i = 0; i < 120; i++) {
      arr.push({
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        size: Math.random() * 2 + 1,
        delay: `${Math.random() * 6}s`,
        duration: `${Math.random() * 4 + 3}s`,
        gold: Math.random() > 0.65,
      })
    }
    setStars(arr)
  }, [])

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background">
      {/* deep crimson vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,oklch(0.28_0.12_25/0.45),transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,oklch(0.2_0.08_30/0.4),transparent_60%)]" />
      {stars.map((s, i) => (
        <span
          key={i}
          className="absolute rounded-full animate-pulse"
          style={{
            left: s.left,
            top: s.top,
            width: s.size,
            height: s.size,
            backgroundColor: s.gold ? "oklch(0.78 0.13 75)" : "oklch(0.9 0.02 60)",
            boxShadow: s.gold
              ? "0 0 6px oklch(0.78 0.13 75 / 0.8)"
              : "0 0 4px oklch(0.9 0.02 60 / 0.6)",
            animationDelay: s.delay,
            animationDuration: s.duration,
          }}
        />
      ))}
    </div>
  )
}
