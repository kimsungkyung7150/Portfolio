"use client"

import Image from "next/image"
import { useSyncExternalStore } from "react"

const noReducedMotion = "(prefers-reduced-motion: no-preference)"

function subscribe(listener: () => void) {
  const preference = window.matchMedia(noReducedMotion)
  preference.addEventListener("change", listener)
  return () => preference.removeEventListener("change", listener)
}

function canAnimate() {
  return window.matchMedia(noReducedMotion).matches
}

const mobileViewport = "(max-width: 639px)"

function subscribeMobile(listener: () => void) {
  const viewport = window.matchMedia(mobileViewport)
  viewport.addEventListener("change", listener)
  return () => viewport.removeEventListener("change", listener)
}

function isMobile() {
  return window.matchMedia(mobileViewport).matches
}

function showPosterOnServer() {
  return false
}

export function LightKnightsPreviewLoop({ src, poster, alt, className, unoptimizedPoster = false, mobileSrc, mobilePoster }: { src: string; poster: string; alt: string; className?: string; unoptimizedPoster?: boolean; mobileSrc?: string; mobilePoster?: string }) {
  const animate = useSyncExternalStore(subscribe, canAnimate, showPosterOnServer)
  const mobile = useSyncExternalStore(subscribeMobile, isMobile, showPosterOnServer)
  const activeSrc = mobile && mobileSrc ? mobileSrc : src
  const activePoster = mobile && mobilePoster ? mobilePoster : poster

  return (
    <div className={className ?? "relative flex aspect-[1440/1112] items-center justify-center bg-gradient-to-b from-[#1b2d40] via-[#172332] to-backgroundSoft"}>
      {animate ? (
        <video
          key={activeSrc}
          aria-hidden="true"
          autoPlay
          loop
          muted
          playsInline
          disablePictureInPicture
          disableRemotePlayback
          tabIndex={-1}
          preload="metadata"
          poster={activePoster}
          className="pointer-events-none h-full w-full object-contain"
        >
          <source src={activeSrc} type="video/mp4" />
        </video>
      ) : (
        <Image src={activePoster} alt={alt} fill unoptimized={unoptimizedPoster} sizes={className ? "(max-width: 767px) calc(100vw - 40px), 600px" : "(max-width: 767px) 56vw, 330px"} className="pointer-events-none object-contain" />
      )}
    </div>
  )
}
