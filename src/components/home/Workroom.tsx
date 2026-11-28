"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useRef, useState, type CSSProperties } from "react"
import { WindowRain } from "./WindowRain"
import styles from "./workroom.module.css"

const doors = [
  { id: "work", href: "/experience", label: "경력·업무 프로젝트" },
  { id: "personal", href: "/projects", label: "개인 프로젝트" },
] as const

export function Workroom() {
  const router = useRouter()
  const [opening, setOpening] = useState<{ id: (typeof doors)[number]["id"]; geometry: CSSProperties }>()
  const [paused, setPaused] = useState(false)
  const stage = useRef<HTMLDivElement>(null)
  const screens = useRef<Partial<Record<(typeof doors)[number]["id"], HTMLSpanElement | null>>>({})
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const reset = useRef<ReturnType<typeof setTimeout> | null>(null)
  useEffect(() => {
    const restore = (event: PageTransitionEvent) => { if (event.persisted) setOpening(undefined) }
    window.addEventListener("pageshow", restore)
    return () => {
      window.removeEventListener("pageshow", restore)
      if (timer.current !== null) clearTimeout(timer.current)
      if (reset.current !== null) clearTimeout(reset.current)
    }
  }, [])

  function enter(door: (typeof doors)[number]) {
    if (timer.current !== null || reset.current !== null) return true
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return false
    const scene = stage.current?.getBoundingClientRect()
    const screen = screens.current[door.id]?.getBoundingClientRect()
    if (!scene || !screen || screen.width < 20) return false
    const width = window.innerWidth, height = window.innerHeight
    const cx = screen.left + screen.width / 2, cy = screen.top + screen.height / 2
    const zoom = Math.min(door.id === "personal" ? 4.2 : 3.0, Math.max(1.7, width / screen.width, height / screen.height))
    setOpening({ id: door.id, geometry: {
      "--origin-x": `${cx - scene.left}px`, "--origin-y": `${cy - scene.top}px`,
      "--pan-x": `${width / 2 - cx}px`, "--pan-y": `${height / 2 - cy}px`,
      "--zoom": zoom,
      "--screen-left": `${Math.max(0, screen.left)}px`, "--screen-top": `${Math.max(0, screen.top)}px`,
      "--screen-right": `${Math.max(0, width - screen.right)}px`, "--screen-bottom": `${Math.max(0, height - screen.bottom)}px`,
    } as CSSProperties })
    timer.current = setTimeout(() => {
      timer.current = null
      router.push(door.href)
    }, 550)
    reset.current = setTimeout(() => {
      reset.current = null
      setOpening(undefined)
    }, 2300)
    return true
  }

  return (
    <section className={styles.room} data-workroom data-opening={opening?.id} style={opening?.geometry} aria-labelledby="desk-title">
      <div className={styles.stage} ref={stage}>
        <picture className={styles.photo}>
          <source media="(max-width: 620px)" srcSet="/workroom/desk-clear-small.webp"/>
          {/* This fixed-aspect, pre-compressed poster is also the CSS registration plane for the rain and hit areas. */}
          <img src="/workroom/desk-clear.webp" alt="" width={1672} height={941} fetchPriority="high" />
        </picture>
        {/* The wet glass stays in the scene; the canvas controls moving rain only. */}
        <picture
          className={styles.photo}
          aria-hidden="true"
          data-wet-glass
          style={{
            opacity: .74,
            pointerEvents: "none",
            clipPath: "polygon(86.97% 0, 100% 0, 100% 73.26%, 87.89% 69.79%, 88.22% 53.12%, 88.02% 51.76%, 86.97% 51.15%)",
          }}
        >
          <source media="(max-width: 620px)" srcSet="/workroom/desk-small.webp" />
          <img src="/workroom/desk.webp" alt="" width={1672} height={941} decoding="async" />
        </picture>
        <WindowRain paused={paused} />
        <div className={styles.title}>
          <p className={styles.stack}>C# / ASP.NET / SQL Server</p>
          <h1 id="desk-title">개발자의<br/> 작업실</h1>
          <p className={styles.career}>업무 시스템을 개발해 온<br/> <strong>8년 6개월</strong></p>
        </div>
        <nav className={styles.doors} aria-label="포트폴리오 바로가기">
          {doors.map(door => (
            <Link key={door.id} className={styles[door.id]} href={door.href} onNavigate={event => {
              if (enter(door)) event.preventDefault()
            }}>
              <span ref={el => { screens.current[door.id] = el }} className={styles.screen} aria-hidden="true" />
              <span className={styles.hit} aria-hidden="true" />
              <span className={styles.label}>{door.label}</span>
            </Link>
          ))}
        </nav>
      </div>
      {opening && <div className={styles.portal} aria-hidden="true" />}
      <button className={styles.rainToggle} type="button" aria-pressed={paused} aria-label="비 애니메이션 끄기" onClick={() => setPaused(p => !p)}>
        {paused ? "비 효과 켜기" : "비 효과 끄기"}
      </button>
    </section>
  )
}
