"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { WindowRain } from "./WindowRain"
import styles from "./workroom.module.css"

const doors = [
  { id: "work", href: "/experience", label: "경력·업무 프로젝트" },
  { id: "personal", href: "/projects", label: "개인 프로젝트" },
] as const

export function Workroom() {
  const router = useRouter()
  const [opening, setOpening] = useState<(typeof doors)[number]["id"]>()
  const [paused, setPaused] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  useEffect(() => () => {
    if (timer.current !== null) clearTimeout(timer.current)
  }, [])
  return (
    <section className={styles.room} data-workroom data-opening={opening} aria-labelledby="desk-title">
      <div className={styles.stage}>
        <picture className={styles.photo}>
          <source media="(max-width: 620px)" srcSet="/workroom/desk-small.webp"/>
          {/* This fixed-aspect, pre-compressed poster is also the CSS registration plane for the rain and hit areas. */}
          <img src="/workroom/desk.webp" alt="" width={1672} height={941} fetchPriority="high" />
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
              if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
              event.preventDefault()
              if (timer.current !== null) return
              setOpening(door.id)
              timer.current = setTimeout(() => {
                timer.current = null
                setOpening(undefined)
                router.push(door.href)
              }, 255)
            }}>
              <span className={styles.hit} aria-hidden="true" />
              <span className={styles.label}>{door.label}<span aria-hidden="true">↗</span></span>
            </Link>
          ))}
        </nav>
      </div>
      <button className={styles.rainToggle} type="button" aria-pressed={paused} aria-label="빗방울 효과 중지" onClick={() => setPaused(p => !p)}>
        {paused ? "비 효과 켜기" : "비 효과 끄기"}
      </button>
    </section>
  )
}
