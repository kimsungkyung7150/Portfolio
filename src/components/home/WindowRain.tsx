"use client"

import { useEffect, useRef } from "react"

type Drop = {
  x: number; y: number; radius: number; speed: number; release: number;
  impact: number; trail: number; angle: number; light: number
}

export function WindowRain({ paused }: { paused: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const context = canvas?.getContext("2d")
    if (!canvas || !context) return
    const ctx = context
    const motion = matchMedia("(prefers-reduced-motion: reduce)")
    const w = 220, h = 710
    let frame = 0, visible = true, last = 0, spawnIn = .08
    const drops: Drop[] = []
    const limit = matchMedia("(max-width: 620px)").matches ? 28 : 48
    const clear = () => ctx.clearRect(0, 0, w, h)
    const stop = () => {
      cancelAnimationFrame(frame)
      frame = 0
      last = 0
    }
    function add(impact: boolean) {
      if (drops.length >= limit) return
      const r = .65 + Math.random() ** 2 * 2.8
      drops.push({
        x: 5 + Math.random() * (w - 10), y: 6 + Math.random() * (h - 16),
        radius: r, speed: 0, release: .45 + Math.random() * 5.4,
        impact: impact ? .28 : 0, trail: 0, angle: Math.random() * Math.PI * 2,
        light: .55 + Math.random() * .45,
      })
    }
    function paint(dt: number) {
      clear()
      for (const d of drops) {
        const r = d.radius
        const stretch = 1 + Math.min(d.speed / 115, .75)
        if (d.trail > 2) {
          const length = Math.min(d.trail, 52)
          const g = ctx.createLinearGradient(0, d.y - length, 0, d.y)
          g.addColorStop(0, "rgba(173,209,237,0)")
          g.addColorStop(.8, "rgba(143,188,225,.14)")
          g.addColorStop(1, "rgba(205,230,255,.46)")
          ctx.strokeStyle = g
          ctx.lineWidth = Math.max(.55, r * .54)
          ctx.beginPath()
          ctx.moveTo(d.x + Math.sin(d.angle + (d.y - length) * .065) * .9, d.y - length)
          ctx.quadraticCurveTo(d.x - r * .22, d.y - length * .53, d.x, d.y)
          ctx.stroke()
        }
        ctx.save()
        ctx.translate(d.x, d.y)
        ctx.scale(1, stretch)
        const lens = ctx.createRadialGradient(-r * .29, -r * .30, .02, 0, 0, r * 1.05)
        lens.addColorStop(0, "rgba(213,235,255,.29)")
        lens.addColorStop(.37, "rgba(95,142,190,.14)")
        lens.addColorStop(.72, "rgba(9,24,42,.59)")
        lens.addColorStop(1, "rgba(155,197,233,.28)")
        ctx.globalAlpha = d.light
        ctx.fillStyle = lens
        ctx.beginPath()
        ctx.ellipse(0, 0, r, r * .9, 0, 0, Math.PI * 2)
        ctx.fill()
        ctx.strokeStyle = "rgba(224,242,255,.82)"
        ctx.lineWidth = Math.max(.5, r * .18)
        ctx.beginPath()
        ctx.arc(0, 0, r * .63, 3.55, 4.8)
        ctx.stroke()
        ctx.restore()
        if (d.impact > 0) {
          const u = 1 - d.impact / .28
          ctx.strokeStyle = `rgba(225,242,255,${.66 * (1 - u)})`
          ctx.lineWidth = .75
          ctx.beginPath()
          ctx.ellipse(d.x, d.y, r + 5 * u, (r + 4 * u) * .64, .28, 0, Math.PI * 2)
          ctx.stroke()
          ctx.fillStyle = `rgba(208,231,250,${.7 * (1 - u)})`
          for (let k = 0; k < 3; k++) {
            const a = d.angle + k * 2.09
            ctx.fillRect(d.x + Math.cos(a) * (r + 7 * u), d.y + Math.sin(a) * (r + 6 * u), .85, .85)
          }
          d.impact -= dt
        }
      }
    }

    function tick(now: number) {
      frame = 0
      const dt = last ? Math.min((now - last) / 1000, .035) : 0
      last = now
      spawnIn -= dt
      if (spawnIn <= 0) {
        add(true)
        spawnIn = .21 + Math.random() * .33
      }
      for (let i = drops.length - 1; i >= 0; i--) {
        const d = drops[i]
        d.release -= dt
        if (d.release <= 0) {
          d.speed = Math.min(105, d.speed + dt * (12 + d.radius * 8))
          d.y += d.speed * dt
          d.x += Math.sin(d.angle + d.y * .064) * dt * (1 + d.speed / 18)
          d.trail += d.speed * dt
        }
        if (d.y > h + 22 || d.x < -5 || d.x > w + 5) drops.splice(i, 1)
      }
      // Only moving beads sweep up water; either bead can be the moving one.
      for (let i = 0; i < drops.length; i++) {
        const a = drops[i]
        for (let j = drops.length - 1; j > i; j--) {
          const b = drops[j]
          if (Math.max(a.speed, b.speed) <= 2) continue
          const reach = (a.radius + b.radius) * .78
          const dx = a.x - b.x, dy = a.y - b.y
          if (dx * dx + dy * dy > reach * reach) continue
          if (b.speed > a.speed) { a.x = b.x; a.y = b.y; a.angle = b.angle }
          a.radius = Math.min(6.4, Math.hypot(a.radius, b.radius))
          a.speed = Math.min(105, Math.max(a.speed, b.speed) + 2.2)
          a.release = 0
          a.trail = Math.max(a.trail, b.trail)
          drops.splice(j, 1)
        }
      }

      paint(dt)
      frame = requestAnimationFrame(tick)
    }

    function sync() {
      if (paused || motion.matches) {
        stop()
        clear()
      } else if (document.hidden || !visible) {
        stop()
      } else if (!frame) {
        frame = requestAnimationFrame(tick)
      }
    }

    for (let i = 0; i < Math.floor(limit * .4); i++) add(false)
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    observer.observe(canvas)
    motion.addEventListener("change", sync)
    document.addEventListener("visibilitychange", sync)
    sync()
    return () => {
      stop()
      clear()
      observer.disconnect()
      motion.removeEventListener("change", sync)
      document.removeEventListener("visibilitychange", sync)
    }
  }, [paused])

  return <canvas ref={ref} width={220} height={710} className="desk-rain" aria-hidden="true" />
}
