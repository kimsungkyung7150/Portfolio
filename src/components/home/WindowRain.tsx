"use client"

import { useEffect, useRef } from "react"

type Drop = {
  x: number; y: number; radius: number; speed: number; release: number;
  impact: number; trail: number; angle: number; light: number; age: number; life: number
  flatten: number; drag: number; beads: { x: number; y: number }[]
}

type OutsideRain = {x: number; y: number; length: number; speed: number; opacity: number; drift: number}

export function WindowRain({ paused }: { paused: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const context = canvas?.getContext("2d")
    if (!canvas || !context) return
    const ctx = context
    const backdrop = canvas.parentElement?.querySelector<HTMLImageElement>("picture img")
    // The crop shares the position and aspect of the CSS canvas over the full photograph.
    const cropX = .8684, cropW = .1316, cropH = .7545
    const motion = matchMedia("(prefers-reduced-motion: reduce)")
    const w = 220, h = 710
    let frame = 0, visible = true, last = 0, spawnIn = .08
    const drops: Drop[] = []
    const mobile = matchMedia("(max-width: 620px)").matches
    const limit = mobile ? 35 : 56
    const distant: OutsideRain[] = []
    // A slight lean reads as wind without fighting the vertical runoff on the glass.
    const wind = (t: number) => -.042 - .017 * Math.sin(t * .0017)
    function rainLine(first: boolean): OutsideRain {
      const speed = 270 + Math.random() * 360
      return {x: Math.random() * (w + 128) - 10,
        y: first ? Math.random() * h : -30 - Math.random() * 170,
        speed, drift: -.004 - Math.random() * .019, length: 18 + Math.random() * 46,
        opacity: .15 + Math.random() * .25}
    }
    for (let i = 0; i < (mobile ? 24 : 38); i++) distant.push(rainLine(true))
    const clear = () => ctx.clearRect(0, 0, w, h)
    const stop = () => {
      cancelAnimationFrame(frame)
      frame = 0
      last = 0
    }
    function add(impact: boolean, hit?: OutsideRain) {
      if (drops.length >= limit) return
      const heavy = Math.random() > .90
      const r = heavy ? 1.55 + Math.random() * .95 : .68 + Math.random() ** 1.7 * 1.15
      const runs = heavy || Math.random() < .42
      drops.push({
        x: hit?.x ?? 5 + Math.random() * (w - 10), y: hit?.y ?? 6 + Math.random() * (h - 16),
        radius: r, speed: 0, release: runs ? .18 + Math.random() * 1.7 : 1.9 + Math.random() * 7.6,
        impact: impact ? (heavy ? .13 : .075) : 0, trail: 0, angle: Math.random() * Math.PI * 2,
        light: .55 + Math.random() * .45, age: 0, life: 8 + Math.random() * 12,
        flatten: .68 + Math.random() * .42, drag: .64 + Math.random() * .63, beads: [],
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
        const presence = Math.min(1, Math.max(0, (d.life - d.age) * 1.7), d.age * 8 + .08)
        const wet = Math.min(1, d.speed / 100)
        const rx = r * (1 - wet * .22)
        const ry = r * (d.flatten + wet * .34 + d.impact * 1.35)
        const points = d.beads
        if (points.length > 1 && d.trail > 5) {
          const first = points[0]
          const g = ctx.createLinearGradient(first.x, first.y, d.x, d.y)
          g.addColorStop(0, "rgba(9,29,48,0)")
          g.addColorStop(.36, "rgba(11,30,57,.13)")
          g.addColorStop(.82, "rgba(137,173,199,.20)")
          g.addColorStop(1, "rgba(157,190,214,.15)")
          ctx.strokeStyle = g
          ctx.globalAlpha = presence * d.light
          ctx.lineCap = "round"
          ctx.lineWidth = Math.max(.58, r * .36)
          ctx.beginPath()
          ctx.moveTo(first.x, first.y)
          for (let k = 1; k < points.length; k++) {
            const p = points[k], prev = points[k - 1]
            ctx.quadraticCurveTo(prev.x, prev.y, (prev.x + p.x) / 2, (prev.y + p.y) / 2)
          }
          ctx.lineTo(d.x, d.y)
          ctx.stroke()
        }

        ctx.save()
        ctx.translate(d.x, d.y)
        ctx.rotate(Math.sin(d.angle + d.y * .014) * .20)
        ctx.beginPath()
        ctx.moveTo(rx * -.85, ry * -.35)
        ctx.bezierCurveTo(rx * -.48, -ry, rx * .48, -ry * 1.13, rx * .82, ry * -.42)
        ctx.bezierCurveTo(rx * 1.3, ry * .45, rx * .50, ry * 1.12, rx * -.11, ry)
        ctx.bezierCurveTo(rx * -.77, ry * 1.02, rx * -1.13, ry * .32, rx * -.85, ry * -.35)
        ctx.closePath()
        ctx.clip()
        if (backdrop?.complete && backdrop.naturalWidth > 0) {
          // Read an offset patch outside the bead, then compress and invert it as a tiny lens.
          const sampleW = Math.min(45, 11 + r * 5)
          const sampleH = Math.min(54, 15 + r * 6.2)
          const x = Math.max(0, Math.min(w - sampleW, d.x - sampleW / 2 + Math.cos(d.angle) * r * 2))
          const y = Math.max(0, Math.min(h - sampleH, d.y - sampleH * .56 - r * 2.3))
          const bw = backdrop.naturalWidth, bh = backdrop.naturalHeight
          ctx.globalAlpha = presence * (.43 + d.light * .33)
          ctx.save()
          ctx.scale(-1, -1)
          ctx.drawImage(backdrop, (cropX + x / w * cropW) * bw, y / h * cropH * bh,
            sampleW / w * cropW * bw, sampleH / h * cropH * bh, -rx * 1.25, -ry * 1.17, rx * 2.5, ry * 2.34)
          ctx.restore()
        }
        const shade = ctx.createLinearGradient(0, -ry, 0, ry)
        shade.addColorStop(0, "rgba(9,22,45,.57)")
        shade.addColorStop(.40, "rgba(9,30,52,.17)")
        shade.addColorStop(.72, "rgba(161,193,214,.02)")
        shade.addColorStop(1, "rgba(145,179,205,.24)")
        ctx.globalAlpha = presence * d.light
        ctx.fillStyle = shade
        ctx.fillRect(-rx * 1.3, -ry * 1.25, rx * 2.6, ry * 2.5)
        const bloom = ctx.createRadialGradient(rx * .25, ry * .53, 0, rx * .25, ry * .53, Math.max(.45, r * .65))
        bloom.addColorStop(0, "rgba(225,239,248,.33)")
        bloom.addColorStop(.50, "rgba(187,209,226,.09)")
        bloom.addColorStop(1, "rgba(163,193,218,0)")
        ctx.fillStyle = bloom
        ctx.fillRect(-rx * 1.3, -ry * 1.25, rx * 2.6, ry * 2.5)
        ctx.restore()

        // A brief asymmetric spread for the larger hits, not a white starburst.
        if (d.impact > 0) {
          const fade = Math.min(1, d.impact / .105)
          ctx.globalAlpha = fade * d.light * .26
          ctx.fillStyle = "rgb(184,212,231)"
          if (r > 2.3 && d.light > .67) {
            const sweep = (1 - fade) * r * 1.1
            ctx.beginPath()
            ctx.ellipse(d.x + Math.cos(d.angle) * sweep, d.y + Math.sin(d.angle) * sweep,
              r * (.64 + .55 * (1 - fade)), Math.max(.4, r * .26), d.angle, 0, Math.PI * 2)
            ctx.fill()
          }
          d.impact -= dt
        }
        ctx.globalAlpha = 1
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
        if (d.y - d.length > h || d.x < -35) distant[i] = rainLine(false)
      }
      spawnIn -= dt
      if (spawnIn <= 0) {
        const crossing = distant.filter(d => d.x > 7 && d.x < w - 7 && d.y > 12 && d.y < h - 50)
        const strike = crossing[Math.floor(Math.random() * crossing.length)]
        if (strike) {
          add(true, strike)
          distant[distant.indexOf(strike)] = rainLine(false)
        }
        spawnIn = .15 + Math.random() * .24 + (1 - gust) * .15
      }
      for (let i = drops.length - 1; i >= 0; i--) {
        const d = drops[i]
        d.age += dt
        d.release -= dt
        if (d.release <= 0) {
          const friction = .58 + .42 * Math.sin(d.angle + d.y * .065) ** 2
          d.speed += (Math.min(168, 20 + 29 * d.radius) * d.drag * friction - d.speed) * Math.min(1, dt * 2.25)
          d.y += d.speed * dt
          d.x += (Math.sin(d.angle + d.y * .055) * .10 + Math.cos(d.angle) * .017) * d.speed * dt
          d.trail += d.speed * dt
          const lastPoint = d.beads.at(-1)
          if (!lastPoint || d.y - lastPoint.y > 5.8) {
            d.beads.push({ x: d.x, y: d.y })
            const reach = Math.min(88, 17 + d.radius * 12)
            while (d.beads.length > 1 && d.y - d.beads[0].y > reach) d.beads.shift()
          }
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
          if (b.speed > a.speed) { a.x = b.x; a.y = b.y; a.angle = b.angle; a.beads = b.beads }
          a.radius = Math.min(2.85, Math.hypot(a.radius, b.radius))
          a.speed = Math.min(175, Math.max(a.speed, b.speed) + 9)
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

    for (let i = 0; i < Math.floor(limit * .57); i++) {
      add(false)
      drops[i].age = .2 + Math.random() * 2.2
    }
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

  return <canvas ref={ref} width={220} height={710} className="desk-rain" data-optics="fine-photo-refraction" data-rain-direction="near-vertical" data-runoff="frequent" aria-hidden="true" />
}
