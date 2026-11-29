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

function showPosterOnServer() {
  return false
}

export function LightKnightsPreviewLoop({ src, poster, alt, className, unoptimizedPoster = false }: { src: string; poster: string; alt: string; className?: string; unoptimizedPoster?: boolean }) {
  const animate = useSyncExternalStore(subscribe, canAnimate, showPosterOnServer)

  return (
    <div className={className ?? "relative flex aspect-[1440/1112] items-center justify-center bg-gradient-to-b from-[#1b2d40] via-[#172332] to-backgroundSoft"}>
      {animate ? (
        <video
          aria-hidden="true"
          autoPlay
          loop
          muted
          playsInline
          disablePictureInPicture
          disableRemotePlayback
          tabIndex={-1}
          preload="metadata"
          poster={poster}
          className="pointer-events-none h-full w-full object-contain"
        >
          <source src={src} type="video/mp4" />
        </video>
      ) : (
        <Image src={poster} alt={alt} fill unoptimized={unoptimizedPoster} sizes={className ? "(max-width: 767px) calc(100vw - 40px), 600px" : "(max-width: 767px) 56vw, 330px"} className="pointer-events-none object-contain" />
      )}
    </div>
  )
}
