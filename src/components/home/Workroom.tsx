"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react"
import { WindowRain } from "./WindowRain"
import { PublicHaru } from "./PublicHaru"
import styles from "./workroom.module.css"

const doors = [
  { id: "work", href: "/work-projects", label: "업무 프로젝트" },
  { id: "personal", href: "/projects", label: "개인 프로젝트" },
] as const

const soundPreferenceKey = "portfolio-workroom-ambience"

function rememberedSound() {
  try { return window.localStorage.getItem(soundPreferenceKey) !== "off" }
  catch { return true }
}

function soundPath(day: boolean) {
  return day ? "/workroom/ambience/morning-birdsong.mp3" : "/workroom/ambience/window-rain.mp3"
}

export function Workroom() {
  const router = useRouter()
  const [opening, setOpening] = useState<{ id: (typeof doors)[number]["id"]; geometry: CSSProperties }>()
  const [sunny, setSunny] = useState(false)
  const [soundOn, setSoundOn] = useState(true)
  const [needsGesture, setNeedsGesture] = useState(false)
  const gestureBlocked = useRef(false)
  const soundEnabled = useRef(true)
  const dayMode = useRef(false)
  const sound = useRef<HTMLAudioElement | null>(null)
  const stage = useRef<HTMLDivElement>(null)
  const screens = useRef<Partial<Record<(typeof doors)[number]["id"], HTMLSpanElement | null>>>({})
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const reset = useRef<ReturnType<typeof setTimeout> | null>(null)
  const markGestureBlocked = useCallback((blocked: boolean) => {
    gestureBlocked.current = blocked
    setNeedsGesture(blocked)
  }, [])

  const playSound = useCallback((player: HTMLAudioElement) => {
    void player.play().then(() => {
      if (sound.current === player && soundEnabled.current && !player.paused) {
        markGestureBlocked(false)
      }
    }).catch((error: unknown) => {
      if (sound.current === player && soundEnabled.current && player.paused &&
          error instanceof DOMException && error.name === "NotAllowedError") {
        markGestureBlocked(true)
      }
    })
  }, [markGestureBlocked])

  useEffect(() => {
    const preference = rememberedSound()
    soundEnabled.current = preference
    // Defer the UI update until after hydration.
    let active = true
    queueMicrotask(() => { if (active) setSoundOn(preference) })

    const player = new Audio(soundPath(dayMode.current))
    player.loop = true
    player.preload = "none"
    sound.current = player

    const resume = () => {
      if (soundEnabled.current && !document.hidden && player.paused) playSound(player)
    }
    const unlock = (event: MouseEvent) => {
      // The two controls already handle sound synchronously in their own click handlers.
      if (event.target instanceof Element && event.target.closest("[data-ambience-control]")) return
      resume()
    }
    const restore = (event: PageTransitionEvent) => {
      if (event.persisted) setOpening(undefined)
      resume()
    }
    const syncVisibility = () => {
      if (document.hidden) player.pause()
      else resume()
    }
    window.addEventListener("pageshow", restore)
    document.addEventListener("visibilitychange", syncVisibility)
    document.addEventListener("click", unlock, true)
    resume()
    return () => {
      active = false
      window.removeEventListener("pageshow", restore)
      document.removeEventListener("visibilitychange", syncVisibility)
      document.removeEventListener("click", unlock, true)
      player.pause()
      sound.current = null
      if (timer.current !== null) clearTimeout(timer.current)
      if (reset.current !== null) clearTimeout(reset.current)
    }
  }, [playSound])

  function toggleSound() {
    const player = sound.current
    if (gestureBlocked.current && soundEnabled.current && player) {
      if (!document.hidden) playSound(player)
      return
    }
    const enabled = !soundEnabled.current
    soundEnabled.current = enabled
    setSoundOn(enabled)
    try { window.localStorage.setItem(soundPreferenceKey, enabled ? "on" : "off") } catch { /* Storage is optional. */ }
    if (!player) return
    if (enabled && !document.hidden) playSound(player)
    else {
      markGestureBlocked(false)
      player.pause()
    }
  }

  function toggleTheme() {
    const next = !dayMode.current
    dayMode.current = next
    setSunny(next)
    const player = sound.current
    if (!player) return
    player.src = soundPath(next)
    if (soundEnabled.current && !document.hidden) playSound(player)
  }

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
          <p className={styles.stack}>Software Developer / AI Automation</p>
          <h1 id="desk-title">개발자의<br/> 작업실</h1>
          <p className={`${styles.career} ${styles.workTeaser}`}>채용관리 시스템을 만들고, 도매몰 재고 조회 속도를 개선했습니다.</p>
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
        <PublicHaru />
      </div>
      {opening && <div className={styles.portal} aria-hidden="true" />}
      <div className={styles.roomControls}>
        <button className={styles.themeToggle} type="button" data-ambience-control aria-label="낮 모드" aria-pressed={sunny} onClick={toggleTheme}>
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" aria-hidden="true">
            {sunny ? <><circle cx="10" cy="10" r="3.2" /><path d="M10 1.9v2m0 12.2v2m8.1-8.1h-2M3.9 10h-2m2.4-5.7 1.4 1.4m8.6 8.6 1.4 1.4m0-11.4-1.4 1.4m-8.6 8.6-1.4 1.4" /></>
              : <><path d="M5.5 12.1a3.1 3.1 0 1 1 .4-6.2 4.3 4.3 0 0 1 8 1.1 2.6 2.6 0 1 1 .5 5.1" /><path d="m7.3 14.4-.8 1.9m4.8-1.9-.8 1.9m4.7-1.9-.8 1.9" /></>}
          </svg>
          <span>{sunny ? "낮" : "밤"}</span>
        </button>
        <button className={`${styles.themeToggle} ${styles.soundToggle}`} type="button" data-ambience-control data-awaiting-gesture={needsGesture || undefined} aria-label={needsGesture ? "배경 소리 재생" : "작업실 배경 소리"} title={needsGesture ? "소리 재생" : soundOn ? "소리 끄기" : "소리 켜기"} aria-pressed={needsGesture ? undefined : soundOn} onClick={toggleSound}>
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 8h3l4-3.3v10.6L6 12H3z" />
            {soundOn ? <><path d="M12.7 7.3a4 4 0 0 1 0 5.4" /><path d="M15 5.4a6.7 6.7 0 0 1 0 9.2" /></> : <path d="m13 8 4 4m0-4-4 4" />}
          </svg>
          {needsGesture && <span>소리 재생</span>}
        </button>
      </div>
    </section>
  )
}
