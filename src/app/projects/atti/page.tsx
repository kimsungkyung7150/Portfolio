import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import { AttiTrailer } from "@/components/projects/AttiTrailer"
import { Badge } from "@/components/ui/Badge"

export const metadata: Metadata = {
  title: "아띠 ATTI",
  description: "아띠와 동네를 탐험하는 교육용 Unity 3D 어드벤처입니다. 드라코르와 극광충의 메달 소환부터 4턴 대련, 삼동 강가에서 즐기는 낚시까지 실제 플레이로 담았습니다.",
}

export default function AttiPage() {
  return (
    <article className="mx-auto max-w-[1160px] px-5 pb-16 pt-5 sm:pt-8 lg:px-8">
      <Link href="/projects#atti" className="inline-flex min-h-11 items-center gap-2 text-sm text-textSecondary hover:text-primarySoft">
        <ArrowLeft className="size-4" aria-hidden="true" />전체 프로젝트
      </Link>
      <header className="my-5 sm:my-7">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">아띠 <span className="text-primarySoft">ATTI</span></h1>
          <div className="flex flex-wrap gap-2"><Badge variant="warning">개발 중</Badge><Badge>Unity 3D / C#</Badge></div>
        </div>
        <p className="mt-4 max-w-[800px] text-[15px] leading-7 text-textSecondary">
          실제 지역을 바탕으로 동네·교통·생활 활동을 탐험하고 아띠와 함께 성장하는 교육용 RPG를 만들고 있습니다. Unity/C#으로 게임 흐름을 설계하고 AI 코딩 에이전트와 함께 구현·테스트·수정을 반복합니다.
        </p>
      </header>
      <figure>
        <div className="mx-auto overflow-hidden rounded-xl border border-borderStrong shadow-card landscape:max-w-[calc((100svh_-_6rem)*16/9)]">
          <AttiTrailer full />
        </div>
        <figcaption className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-textSecondary">
          <span>2026.12.30 · 1분 12초 · Unity Windows 빌드 실제 플레이 · 1080p · 60fps · 1배속</span>
          <a href="https://www.openstreetmap.org/copyright" className="inline-block py-1 text-xs text-textSecondary underline decoration-borderStrong underline-offset-4 hover:text-primarySoft">
            © OpenStreetMap contributors
          </a>
        </figcaption>
      </figure>
      <section aria-label="영상 구성" className="mt-5 grid gap-3 sm:grid-cols-3">
        {[
          { time: "00:00", title: "두 개의 메달", text: "금빛과 은빛 메달에서 마법진이 펼쳐지고, 드라코르와 극광충이 서로 마주 보며 내려섭니다." },
          { time: "00:18", title: "극광 레이저와 해룡승천", text: "극광충이 뿔에 빛을 모아 레이저를 쏩니다. 00:33에 드라코르가 해룡승천으로 반격합니다." },
          { time: "00:44", title: "삼동 강가에서", text: "붉은 다리를 건너 낚시터로 갑니다. 00:56에 찌를 던지고, 물고기와 힘겨루기 끝에 낚싯대를 힘껏 당깁니다." },
        ].map(chapter => <div key={chapter.time} className="rounded-lg border border-border bg-surface p-4"><span className="font-mono text-xs text-primarySoft">{chapter.time}</span><h2 className="mt-2 text-base font-semibold">{chapter.title}</h2><p className="mt-2 text-xs leading-6 text-textSecondary">{chapter.text}</p></div>)}
      </section>
      <section className="mt-10 grid gap-5 border-t border-border pt-8 md:grid-cols-2" aria-label="개발 과정">
        <div>
          <p className="text-xs font-medium text-primarySoft">낚시</p>
          <h2 className="mt-2 text-xl font-semibold">찌를 보고, 당길 때를 고르기</h2>
          <p className="mt-3 text-sm leading-7 text-textSecondary">
            물고기가 버티면 낚싯대가 휘고 줄이 팽팽해집니다. 가까이 끌어온 뒤 초록 구간에 맞춰 한 번 더 당기면 낚싯대가 튕겨 오르며 물고기가 수면을 박차고 나옵니다. 타이밍을 놓치면 다시 줄을 감아야 합니다.
          </p>
        </div>
        <div>
          <p className="text-xs font-medium text-primarySoft">아띠 배틀 시연</p>
          <h2 className="mt-2 text-xl font-semibold">레이저에 밀려난 드라코르가 다시 서기까지</h2>
          <p className="mt-3 text-sm leading-7 text-textSecondary">
            레이저가 가슴에 닿는 순간에 맞춰 체력을 줄이고, 몸통과 날개가 뒤로 젖혀지도록 했습니다. 패배할 때는 마지막 자세의 3D 모델 표면에서 빛 조각이 흩어집니다. 두 아띠의 소환부터 승리까지 한 경기를 1배속으로 담았습니다.
          </p>
        </div>
      </section>
      <p className="mt-8 border-t border-border pt-6 text-sm leading-7 text-textSecondary">
        전투에서는 수학·영어·과학·코딩을 활용해 기술을 선택하고 조합하는 방식을 설계하고 있습니다. 공개 서비스가 아닌 개발 중인 개인 프로젝트이며, 실제 구현된 기능과 설계 단계 기능을 구분해 검수합니다.
      </p>
    </article>
  )
}
