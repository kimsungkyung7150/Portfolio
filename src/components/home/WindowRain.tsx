"use client"

import { useEffect, useRef } from "react"

type Drop = {
  x: number; y: number; radius: number; speed: number; release: number;
  impact: number; trail: number; angle: number; light: number; age: number; life: number
}

type OutsideRain = {x: number; y: number; length: number; speed: number; opacity: number; drift: number}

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
    const mobile = matchMedia("(max-width: 620px)").matches
    const limit = mobile ? 35 : 57
    const distant: OutsideRain[] = []
    const wind = (t: number) => .1 + .028 * Math.sin(t * .0017)
    function rainLine(first: boolean): OutsideRain {
      const speed = 270 + Math.random() * 360
      return {x: Math.random() * (w + 160) - 80,
        y: first ? Math.random() * h : -30 - Math.random() * 170,
        speed, drift: .055 + Math.random() * .08, length: 18 + Math.random() * 46,
        opacity: .10 + Math.random() * .24}
    }
    for (let i = 0; i < (mobile ? 23 : 37); i++) distant.push(rainLine(true))
    const clear = () => ctx.clearRect(0, 0, w, h)
    const stop = () => {
      cancelAnimationFrame(frame)
      frame = 0
      last = 0
    }
    function add(impact: boolean) {
      if (drops.length >= limit) return
      const heavy = Math.random() > .77
      const r = heavy ? 2.5 + Math.random() * 3 : .85 + Math.random() ** 1.7 * 2.65
      drops.push({
        x: 5 + Math.random() * (w - 10), y: 6 + Math.random() * (h - 16),
        radius: r, speed: 0, release: heavy ? .15 + Math.random() * .8 : 1.2 + Math.random() * 7.0,
        impact: impact ? (heavy ? .26 : .17) : 0, trail: 0, angle: Math.random() * Math.PI * 2,
        light: .64 + Math.random() * .36, age: 0, life: 7 + Math.random() * 10,
      })
    }
    function paint(dt: number, now: number) {
      clear()
      for (const d of distant) {
        const dx = d.length * (wind(now) + d.drift)
        const mist = ctx.createLinearGradient(d.x - dx, d.y - d.length, d.x, d.y)
        mist.addColorStop(0, "rgba(184,214,239,0)")
        mist.addColorStop(.68, "rgba(169,203,235,.48)")
        mist.addColorStop(1, "rgba(201,226,251,.02)")
        ctx.globalAlpha = d.opacity
        ctx.strokeStyle = mist
        ctx.lineWidth = d.speed > 500 ? 1.9 : 1.12
        ctx.beginPath()
        ctx.moveTo(d.x - dx, d.y - d.length)
        ctx.lineTo(d.x, d.y)
        ctx.stroke()
      }
      ctx.globalAlpha = 1
      for (const d of drops) {
        const r = d.radius
        const stretch = 1 + Math.min(d.speed / 115, .75)
        if (d.trail > 2) {
          const length = Math.min(d.trail, 38 + r * 22)
          const g = ctx.createLinearGradient(0, d.y - length, 0, d.y)
          g.addColorStop(0, "rgba(173,209,237,0)")
          g.addColorStop(.42, "rgba(34,67,101,.26)")
          g.addColorStop(.82, "rgba(147,192,228,.25)")
          g.addColorStop(1, "rgba(233,246,255,.64)")
          ctx.strokeStyle = g
          ctx.lineWidth = Math.max(.75, r * .62)
          ctx.beginPath()
          const sway = (y: number) => d.x + (Math.sin(d.angle + y * .053) - Math.sin(d.angle + d.y * .053)) * Math.min(3.2, r * .72)
          ctx.moveTo(sway(d.y - length), d.y - length)
          for (let k = 7; k >= 0; k--) {
            const y = d.y - length * k / 8
            ctx.lineTo(sway(y), y)
          }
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
        ctx.globalAlpha = d.light * Math.min(1, Math.max(0, (d.life - d.age) * 2.4))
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
          const u = 1 - d.impact / (r > 2.5 ? .26 : .17)
          const fade = (1 - u) ** 1.45
          ctx.strokeStyle = "rgba(211,234,255," + (.86 * fade) + ")"
          ctx.fillStyle = ctx.strokeStyle
          ctx.lineWidth = .74
          for (let k = 0; k < (r > 2.5 ? 6 : 3); k++) {
            const a = d.angle + k * 1.06
            const reach = r + (2.2 + r * 3.1) * u
            const x = d.x + Math.cos(a) * reach
            const y = d.y + Math.sin(a) * reach * .79 + u * u * 3
            ctx.beginPath()
            ctx.moveTo(x - Math.cos(a) * (1 + 2 * fade), y - Math.sin(a) * (1 + 2 * fade))
            ctx.lineTo(x, y)
            ctx.stroke()
            ctx.fillRect(x, y, r > 2.5 ? 1.35 : .8, r > 2.5 ? 1.1 : .8)
          }
          d.impact -= dt
        }
      }
    }

    function tick(now: number) {
      frame = 0
      const dt = last ? Math.min((now - last) / 1000, .035) : 0
      last = now
      const gust = .74 + .26 * Math.sin(now * .0013)
      for (let i = 0; i < distant.length; i++) {
        const d = distant[i]
        d.x += d.speed * (wind(now) + d.drift) * dt
        d.y += d.speed * dt
        if (d.y - d.length > h || d.x > w + 30) distant[i] = rainLine(false)
      }
      spawnIn -= dt
      if (spawnIn <= 0) {
        add(true)
        if (gust > .84 && Math.random() < .38) add(true)
        spawnIn = .095 + Math.random() * .25 + (1 - gust) * .23
      }
      for (let i = drops.length - 1; i >= 0; i--) {
        const d = drops[i]
        d.age += dt
        d.release -= dt
        if (d.release <= 0) {
          d.speed = Math.min(235, d.speed + dt * (20 + d.radius * 13))
          d.y += d.speed * dt
          d.x += Math.sin(d.angle + d.y * .064) * dt * (1 + d.speed / 18)
          d.trail += d.speed * dt
        }
        if (d.age > d.life || d.y > h + 22 || d.x < -5 || d.x > w + 5) drops.splice(i, 1)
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
          a.speed = Math.min(235, Math.max(a.speed, b.speed) + 9)
          a.life = Math.max(a.life, a.age + 3)
          a.release = 0
          a.trail = Math.max(a.trail, b.trail)
          drops.splice(j, 1)
        }
      }

      paint(dt, now)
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
