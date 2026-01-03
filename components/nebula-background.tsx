"use client"

import { useEffect, useRef } from "react"

export default function NebulaBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animationFrameId: number
    let time = 0

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    const drawNebula = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Create gradient nebula clouds
      const gradient1 = ctx.createRadialGradient(
        canvas.width * 0.3 + Math.sin(time * 0.001) * 100,
        canvas.height * 0.4 + Math.cos(time * 0.0015) * 80,
        0,
        canvas.width * 0.3,
        canvas.height * 0.4,
        canvas.width * 0.5,
      )
      gradient1.addColorStop(0, "rgba(99, 102, 241, 0.15)")
      gradient1.addColorStop(0.5, "rgba(139, 92, 246, 0.08)")
      gradient1.addColorStop(1, "rgba(0, 0, 0, 0)")

      const gradient2 = ctx.createRadialGradient(
        canvas.width * 0.7 + Math.cos(time * 0.0012) * 120,
        canvas.height * 0.6 + Math.sin(time * 0.001) * 90,
        0,
        canvas.width * 0.7,
        canvas.height * 0.6,
        canvas.width * 0.6,
      )
      gradient2.addColorStop(0, "rgba(59, 130, 246, 0.12)")
      gradient2.addColorStop(0.5, "rgba(147, 51, 234, 0.06)")
      gradient2.addColorStop(1, "rgba(0, 0, 0, 0)")

      ctx.fillStyle = gradient1
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = gradient2
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      time++
      animationFrameId = requestAnimationFrame(drawNebula)
    }

    resizeCanvas()
    drawNebula()

    window.addEventListener("resize", resizeCanvas)

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener("resize", resizeCanvas)
    }
  }, [])

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0" />
}
