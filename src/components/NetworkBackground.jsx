import { useEffect, useRef } from 'react'

const LINK_DISTANCE = 170 // dots closer than this (in pixels) are joined by a line
const SPEED = 14 // pixels per second

// The moving network of dots and lines behind the whole page.
export default function NetworkBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let width = 0
    let height = 0
    let dots = []
    let frame = 0
    let lastTime = 0

    function resize() {
      const oldWidth = width
      width = window.innerWidth
      height = window.innerHeight
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = width * ratio
      canvas.height = height * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)

      // Phones change height as their address bar hides, so only start again
      // with new dots when the width changes.
      if (width !== oldWidth) {
        const count = Math.min(90, Math.round((width * height) / 15000))
        dots = Array.from({ length: count }, () => {
          const angle = Math.random() * Math.PI * 2
          return {
            x: Math.random() * width,
            y: Math.random() * height,
            vx: Math.cos(angle) * SPEED,
            vy: Math.sin(angle) * SPEED,
          }
        })
      }
      draw()
    }

    function draw() {
      ctx.clearRect(0, 0, width, height)

      for (let i = 0; i < dots.length; i++) {
        for (let j = i + 1; j < dots.length; j++) {
          const a = dots[i]
          const b = dots[j]
          const distance = Math.hypot(a.x - b.x, a.y - b.y)
          if (distance > LINK_DISTANCE) continue

          // Nearer dots get a brighter line. The wide, faint line is the glow.
          const strength = 1 - distance / LINK_DISTANCE
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
          ctx.strokeStyle = `rgba(59, 130, 246, ${strength * 0.16})`
          ctx.lineWidth = 5
          ctx.stroke()
          ctx.strokeStyle = `rgba(59, 130, 246, ${strength * 0.75})`
          ctx.lineWidth = 1.2
          ctx.stroke()
        }
      }

      ctx.fillStyle = '#3b82f6'
      for (const dot of dots) {
        ctx.beginPath()
        ctx.arc(dot.x, dot.y, 2.4, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    function tick(time) {
      const seconds = Math.min((time - lastTime) / 1000, 0.05)
      lastTime = time
      for (const dot of dots) {
        dot.x += dot.vx * seconds
        dot.y += dot.vy * seconds
        // Bounce off the edges.
        if (dot.x < 0 || dot.x > width) dot.vx = dot.x < 0 ? Math.abs(dot.vx) : -Math.abs(dot.vx)
        if (dot.y < 0 || dot.y > height) dot.vy = dot.y < 0 ? Math.abs(dot.vy) : -Math.abs(dot.vy)
      }
      draw()
      frame = requestAnimationFrame(tick)
    }

    // Keep the picture still for people who prefer less motion.
    function start() {
      cancelAnimationFrame(frame)
      if (!reduceMotion.matches) frame = requestAnimationFrame(tick)
    }

    resize()
    start()
    window.addEventListener('resize', resize)
    reduceMotion.addEventListener('change', start)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      reduceMotion.removeEventListener('change', start)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 size-full opacity-70"
    />
  )
}
