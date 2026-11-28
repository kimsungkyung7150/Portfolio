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
  const [sunny, setSunny] = useState(false)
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
    <section className={styles.room} data-workroom data-theme={sunny ? "sun" : "rain"} data-opening={opening?.id} style={opening?.geometry} aria-labelledby="desk-title">
      <div className={styles.stage} ref={stage}>
        <picture className={styles.photo}>
          <source media="(max-width: 620px)" srcSet="/workroom/desk-clear-small.webp"/>
          {/* This fixed-aspect, pre-compressed poster is also the CSS registration plane for the rain and hit areas. */}
          <img src="/workroom/desk-clear.webp" alt="" width={1672} height={941} fetchPriority="high" />
        </picture>
        {/* Wet glass is a separate layer underneath the falling rain. */}
        <picture
          className={styles.photo}
          data-wet-glass
          style={{
            opacity: sunny ? 0 : .22,
            pointerEvents: "none",
            clipPath: "polygon(86.97% 0, 100% 0, 100% 73.26%, 87.89% 69.79%, 88.22% 53.12%, 88.02% 51.76%, 86.97% 51.15%)",
          }}
        >
          <source media="(max-width: 620px)" srcSet="/workroom/desk-small.webp" />
          <img src="/workroom/desk.webp" alt="" width={1672} height={941} decoding="async" />
        </picture>
        <picture className={`${styles.photo} ${styles.sunPhoto}`} data-sun-photo>
          <source media="(max-width: 620px)" srcSet="/workroom/desk-sun-small.webp" />
          <img src="/workroom/desk-sun.webp" alt="" width={1672} height={941} decoding="async" fetchPriority="low" />
        </picture>
        <WindowRain paused={sunny} />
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
      <button className={styles.themeToggle} type="button" aria-label="테마: 맑은 낮" aria-pressed={sunny} onClick={() => setSunny(s => !s)}>
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" aria-hidden="true">
          {sunny ? <><circle cx="10" cy="10" r="3.2" /><path d="M10 1.9v2m0 12.2v2m8.1-8.1h-2M3.9 10h-2m2.4-5.7 1.4 1.4m8.6 8.6 1.4 1.4m0-11.4-1.4 1.4m-8.6 8.6-1.4 1.4" /></>
            : <><path d="M5.5 12.1a3.1 3.1 0 1 1 .4-6.2 4.3 4.3 0 0 1 8 1.1 2.6 2.6 0 1 1 .5 5.1" /><path d="m7.3 14.4-.8 1.9m4.8-1.9-.8 1.9m4.7-1.9-.8 1.9" /></>}
        </svg>
        <span>테마</span>
        <span className={styles.themeState}>{sunny ? "맑은 낮" : "비 오는 밤"}</span>
      </button>
    </section>
  )
}
