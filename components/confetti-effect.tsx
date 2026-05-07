"use client"

import { useEffect, useCallback } from "react"
import confetti from "canvas-confetti"

export function ConfettiEffect() {
  const fireConfetti = useCallback(() => {
    // Confetes da esquerda
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { x: 0, y: 0.6 },
      colors: ["#ff69b4", "#ff1493", "#ffd700", "#ff6b6b", "#ee82ee"],
    })

    // Confetes da direita
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { x: 1, y: 0.6 },
      colors: ["#ff69b4", "#ff1493", "#ffd700", "#ff6b6b", "#ee82ee"],
    })
  }, [])

  const fireContinuousConfetti = useCallback(() => {
    const duration = 3000
    const end = Date.now() + duration

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.8 },
        colors: ["#ff69b4", "#ff1493", "#ffd700", "#ff6b6b", "#ee82ee"],
      })
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.8 },
        colors: ["#ff69b4", "#ff1493", "#ffd700", "#ff6b6b", "#ee82ee"],
      })

      if (Date.now() < end) {
        requestAnimationFrame(frame)
      }
    }

    frame()
  }, [])

  useEffect(() => {
    // Dispara confetes iniciais
    fireConfetti()
    
    // Dispara confetes contínuos
    const timeout = setTimeout(() => {
      fireContinuousConfetti()
    }, 500)

    // Dispara confetes a cada 5 segundos
    const interval = setInterval(() => {
      fireConfetti()
    }, 5000)

    return () => {
      clearTimeout(timeout)
      clearInterval(interval)
    }
  }, [fireConfetti, fireContinuousConfetti])

  return null
}
