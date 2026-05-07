"use client"

import { useEffect, useState } from "react"

interface Star {
  id: number
  left: number
  top: number
  delay: number
  size: number
}

export function SparkleStars() {
  const [stars, setStars] = useState<Star[]>([])

  useEffect(() => {
    const newStars: Star[] = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      delay: Math.random() * 3,
      size: 8 + Math.random() * 16,
    }))
    setStars(newStars)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-5">
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute animate-sparkle text-accent"
          style={{
            left: `${star.left}%`,
            top: `${star.top}%`,
            fontSize: `${star.size}px`,
            animationDelay: `${star.delay}s`,
          }}
        >
          ✨
        </div>
      ))}
    </div>
  )
}
