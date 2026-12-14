import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { LightKnightsPreviewLoop } from "@/components/home/LightKnightsPreviewLoop"
import { Badge } from "@/components/ui/Badge"

const description = "아띠, 물결을 따라. 강에서 낚시하고 곤충을 잡고 사과를 따는 장면에 이어 극광충과 단홍령이 대결하는 무음 영상"

export function AttiTrailer() {
  return (
    <div role="img" aria-label={description}>
      <LightKnightsPreviewLoop
        src="/projects/atti/atti-river.mp4"
        poster="/projects/atti/atti-river.webp"
        alt={description}
        unoptimizedPoster
        className="relative aspect-video w-full overflow-hidden bg-[#080d14]"
      />
    </div>
  )
}

export function AttiMapCredit() {
  return (
    <a href="https://www.openstreetmap.org/copyright" className="relative inline-block py-1 text-xs text-textSecondary underline decoration-borderStrong underline-offset-4 hover:text-primarySoft">
      지도 데이터 © OpenStreetMap contributors
    </a>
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
          나비를 쫓아 강가에 도착하면 낚싯대를 펼쳐 보세요. 아띠와 함께 동네를 탐험하며 새로운 친구를 만나는 3D 어드벤처입니다.
        </p>
        <p className="mt-3 text-xs leading-5 text-textSecondary">물결을 따라 · 33초 · 무음</p>
        <p className="mt-1 text-xs leading-5 text-textSecondary">Unity 생활 플레이 · ShowRoom 전투 연출 테스트</p>
        <Link href="/projects/atti" aria-label="아띠 상세 보기" className="mt-3 flex min-h-11 w-fit items-center gap-2 text-sm font-semibold text-primarySoft after:absolute after:inset-0 hover:underline">
          상세 보기 <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
        <AttiMapCredit />
      </div>
    </article>
  )
}
