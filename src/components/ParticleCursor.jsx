import { useEffect, useRef } from 'react'

const COLORS = ['#ff4fd8', '#d946ef', '#a855f7', '#f0abfc', '#ec4899']
const MAX_PARTICLES = 420
const TAU = Math.PI * 2

/** A lightweight, mouse-driven pair of glowing particle streams. */
export default function ParticleCursor() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return undefined

    let width = window.innerWidth
    let height = window.innerHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let particles = []
    let frame = 0
    let lastPoint = null
    let lastEmission = 0
    let running = false
    let previousFrame = 0

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const emit = (x, y, direction, now) => {
      const normal = direction + Math.PI / 2
      // Several staggered dots per side make two soft ribbons, not a single line.
      for (const side of [-1, 1]) {
        const count = 2 + (Math.random() < 0.55 ? 1 : 0)
        for (let i = 0; i < count; i += 1) {
          const spread = side * (5 + Math.random() * 12) + (Math.random() - 0.5) * 8
          const along = (Math.random() - 0.5) * 8
          const angle = normal + (Math.random() - 0.5) * 1.05
          const speed = 12 + Math.random() * 38
          const life = 520 + Math.random() * 620
          particles.push({
            x: x + Math.cos(normal) * spread + Math.cos(direction) * along,
            y: y + Math.sin(normal) * spread + Math.sin(direction) * along,
            vx: Math.cos(angle) * speed + Math.cos(direction) * (Math.random() - 0.5) * 16,
            vy: Math.sin(angle) * speed + Math.sin(direction) * (Math.random() - 0.5) * 16 - 5,
            radius: 1 + Math.random() * 2.1,
            color: COLORS[Math.floor(Math.random() * COLORS.length)],
            opacity: 0.5 + Math.random() * 0.5,
            age: 0,
            life,
            phase: Math.random() * TAU,
            wobble: 5 + Math.random() * 12,
            born: now,
          })
        }
      }
      if (particles.length > MAX_PARTICLES) particles.splice(0, particles.length - MAX_PARTICLES)
    }

    const animate = (now) => {
      const dt = Math.min((now - (previousFrame || now)) / 1000, 0.04)
      previousFrame = now
      context.clearRect(0, 0, width, height)

      particles = particles.filter((particle) => {
        particle.age += dt * 1000
        if (particle.age >= particle.life) return false
        const progress = particle.age / particle.life
        particle.x += particle.vx * dt
        particle.y += particle.vy * dt
        particle.vx *= 0.992
        particle.vy *= 0.992
        particle.x += Math.sin(now / 180 + particle.phase) * particle.wobble * dt
        particle.y += Math.cos(now / 220 + particle.phase) * particle.wobble * dt

        const fade = Math.min(1, progress * 5, (1 - progress) * 2.4)
        const twinkle = 0.72 + Math.sin(now / 90 + particle.phase) * 0.18
        const alpha = Math.max(0, particle.opacity * fade * twinkle)
        const radius = particle.radius * (0.78 + Math.sin(now / 130 + particle.phase) * 0.12)
        context.globalAlpha = alpha
        context.shadowColor = particle.color
        context.shadowBlur = radius * 6
        context.fillStyle = particle.color
        context.beginPath()
        context.arc(particle.x, particle.y, radius, 0, TAU)
        context.fill()
        context.shadowBlur = 0
        return true
      })
      context.globalAlpha = 1

      if (particles.length) {
        frame = window.requestAnimationFrame(animate)
      } else {
        running = false
        frame = 0
        previousFrame = 0
      }
    }

    const start = () => {
      if (!running) {
        running = true
        frame = window.requestAnimationFrame(animate)
      }
    }

    const onPointerMove = (event) => {
      // Touch input should not create a cursor trail.
      if (event.pointerType === 'touch') return
      const point = { x: event.clientX, y: event.clientY }
      const now = performance.now()
      if (!lastPoint) {
        lastPoint = point
        lastEmission = now
        return
      }

      const dx = point.x - lastPoint.x
      const dy = point.y - lastPoint.y
      const distance = Math.hypot(dx, dy)
      if (distance < 1.5) return
      const direction = Math.atan2(dy, dx)
      const steps = Math.max(1, Math.min(8, Math.ceil(distance / 14)))
      for (let step = 1; step <= steps; step += 1) {
        const amount = step / steps
        emit(lastPoint.x + dx * amount, lastPoint.y + dy * amount, direction, now)
      }
      lastPoint = point
      lastEmission = now
      start()
    }

    const onPointerLeave = () => { lastPoint = null }
    resize()
    window.addEventListener('resize', resize, { passive: true })
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('blur', onPointerLeave)
    document.addEventListener('mouseleave', onPointerLeave)

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('blur', onPointerLeave)
      document.removeEventListener('mouseleave', onPointerLeave)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return <canvas ref={canvasRef} className="particle-cursor" aria-hidden="true" />
}
