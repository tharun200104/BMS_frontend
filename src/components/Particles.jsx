import { useEffect, useRef } from "react"

/**
 * Executive Fintech Network Background
 * - Minimal motion (2–3%)
 * - Subtle financial network lines
 * - Premium & calm for banking login
 */
export default function Particles({ density = 0.0012, linkDist = 110 }) {
  const ref = useRef(null)
  const frame = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext("2d")
    let w, h, dpr, points, running = true

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      spawnPoints()
    }

    const spawnPoints = () => {
      const count = Math.floor(w * h * density)
      points = new Array(count).fill(0).map(() => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.15, // slower for serious feel
        vy: (Math.random() - 0.5) * 0.15,
      }))
    }

    const animate = () => {
      if (!running) return
      ctx.clearRect(0, 0, w, h)

      for (let i = 0; i < points.length; i++) {
        const p = points[i]
        p.x += p.vx
        p.y += p.vy

        if (p.x < 0 || p.x > w) p.vx *= -1
        if (p.y < 0 || p.y > h) p.vy *= -1
      }

      // Draw nodes & links
      for (let i = 0; i < points.length; i++) {
        const p = points[i]

        // node dot
        ctx.beginPath()
        ctx.arc(p.x, p.y, 1.2, 0, Math.PI * 2)
        ctx.fillStyle = "rgba(110,160,200,0.55)" // softer executive
        ctx.fill()

        // links
        for (let j = i + 1; j < points.length; j++) {
          const q = points[j]
          const dx = p.x - q.x
          const dy = p.y - q.y
          const dist = dx * dx + dy * dy
          if (dist < linkDist * linkDist) {
            const alpha = 1 - dist / (linkDist * linkDist)
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(q.x, q.y)
            ctx.strokeStyle = `rgba(110,160,200,${0.12 * alpha})`
            ctx.lineWidth = 1
            ctx.stroke()
          }
        }
      }

      frame.current = requestAnimationFrame(animate)
    }

    resize()
    window.addEventListener("resize", resize)
    frame.current = requestAnimationFrame(animate)

    return () => {
      running = false
      cancelAnimationFrame(frame.current)
      window.removeEventListener("resize", resize)
    }
  }, [density, linkDist])

  return (
    <canvas
      ref={ref}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        zIndex: 1,
      }}
    />
  )
}
