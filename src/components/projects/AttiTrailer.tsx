import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { LightKnightsPreviewLoop } from "@/components/home/LightKnightsPreviewLoop"
import { Badge } from "@/components/ui/Badge"

const description = "아띠프렌즈 2026년 12월 29일 Unity 실제 플레이: 용암추와 월광비 소환·대련, 지하철 탑승"
const video = "/projects/atti/atti-dracor-aurora-20261229.mp4"
const filmPoster = "/projects/atti/atti-dracor-aurora-20261229.webp"
const poster = "/projects/atti/atti-battle-20261229.webp"

export function AttiTrailer({ full = false }: { full?: boolean }) {
  if (full) {
    return (
      <video
        controls
        playsInline
        preload="metadata"
        poster={filmPoster}
        className="aspect-video w-full scroll-mt-20 bg-[#080d14]"
        aria-label="아띠프렌즈 실제 플레이 영상. 드라코르와 극광충의 메달 소환과 대련, 삼동 강가의 산책과 낚시"
      >
        <source src={video} type="video/mp4" />
        <a href={video}>아띠프렌즈 소개 영상 보기</a>
      </video>
    )
  }
  return (
    <div role="img" aria-label={description}>
      <LightKnightsPreviewLoop
        src="/projects/atti/atti-battle-20261229-preview.mp4"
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
          실제 지역을 탐험하고 아띠와 성장하는 교육용 3D 어드벤처입니다. 상세 영상에서는 드라코르와 극광충의 대련부터 삼동 강가의 낚시까지 볼 수 있습니다.
        </p>
        <Link href="/projects/atti" aria-label="아띠 상세 보기" className="mt-3 flex min-h-11 w-fit items-center gap-2 text-sm font-semibold text-primarySoft after:absolute after:inset-0 hover:underline">
          상세 보기 <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  )
}
