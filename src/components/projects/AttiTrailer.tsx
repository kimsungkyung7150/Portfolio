import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { LightKnightsPreviewLoop } from "@/components/home/LightKnightsPreviewLoop"
import { Badge } from "@/components/ui/Badge"

const description = "아띠프렌즈 2026년 12월 28일 실제 플레이·별도 배틀 시연 소개 영상"
const video = "/projects/atti/atti-promo-20261228.mp4"
const poster = "/projects/atti/atti-promo-20261228.webp"

export function AttiTrailer({ full = false }: { full?: boolean }) {
  if (full) {
    return (
      <video controls playsInline muted preload="metadata" poster={poster} className="aspect-video w-full bg-[#080d14]" aria-label={description}>
        <source src={video} type="video/mp4" />
        <a href={video}>아띠프렌즈 소개 영상 보기</a>
      </video>
    )
  }
  return (
    <div role="img" aria-label={description}>
      <LightKnightsPreviewLoop
        src="/projects/atti/atti-promo-20261228-preview.mp4"
        poster={poster}
        alt={description}
        unoptimizedPoster
        className="relative aspect-video w-full overflow-hidden bg-[#080d14]"
      />
    </div>
  )
}

export function AttiPreview() {
  return (
    <article id="atti" className="relative grid min-w-0 scroll-mt-28 overflow-hidden rounded-xl border border-border bg-surface hover:border-primarySoft/50 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-primarySoft md:col-span-2 lg:grid-cols-[1.7fr_1fr] lg:items-center">
      <AttiTrailer />
      <div className="p-5 sm:p-7 lg:px-8">
        <div className="flex flex-wrap gap-2"><Badge variant="warning">개발 중</Badge><Badge>Unity 3D / C#</Badge></div>
        <h2 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">아띠 <span className="text-primarySoft">ATTI</span></h2>
        <p className="mt-3 max-w-[600px] text-sm leading-7 text-textSecondary">
          실제 지역을 탐험하며 지하철을 타고, 낚시·축구·아띠 배틀을 체험하는 교육용 3D 어드벤처입니다. 2026.12.28 실제 플레이 및 배틀 시연 영상(40초).
        </p>
        <Link href="/projects/atti" aria-label="아띠 상세 보기" className="mt-3 flex min-h-11 w-fit items-center gap-2 text-sm font-semibold text-primarySoft after:absolute after:inset-0 hover:underline">
          상세 보기 <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  )
}
