"use client"

import { useEffect, useState } from "react"

interface Balloon {
  id: number
  left: number
  delay: number
  duration: number
  color: string
}

const balloonColors = ["🎈", "🎈", "🎈", "🩷", "🩷"]

export function FloatingBalloons() {
  const [balloons, setBalloons] = useState<Balloon[]>([])

  useEffect(() => {
    const newBalloons: Balloon[] = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 8,
      duration: 8 + Math.random() * 6,
      color: balloonColors[Math.floor(Math.random() * balloonColors.length)],
    }))
    setBalloons(newBalloons)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-5">
      {balloons.map((balloon) => (
        <div
          key={balloon.id}
          className="absolute animate-balloon text-3xl"
          style={{
            left: `${balloon.left}%`,
            bottom: "-60px",
            animationDelay: `${balloon.delay}s`,
            animationDuration: `${balloon.duration}s`,
          }}
        >
          {balloon.color}
        </div>
      ))}
    </div>
  )
}
