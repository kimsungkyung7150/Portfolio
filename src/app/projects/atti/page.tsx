import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import { AttiTrailer } from "@/components/projects/AttiTrailer"
import { Badge } from "@/components/ui/Badge"

export const metadata: Metadata = {
  title: "아띠 ATTI",
  description: "아띠와 동네를 탐험하는 Unity 3D 어드벤처입니다. 강가에서 즐기는 낚시와 극광충·단홍령의 전투 연출을 소개합니다.",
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
          연나비를 따라가다 잠자리채를 휘두르고, 사과나무를 흔들어 떨어진 열매를 줍습니다. 아이들이 아띠와 동네를 탐험하며 주변을 관찰하고 다음 행동을 스스로 정하는 게임을 만들고 있습니다.
        </p>
      </header>
      <figure>
        <div className="overflow-hidden rounded-xl border border-borderStrong shadow-card"><AttiTrailer /></div>
        <figcaption className="mt-1 text-right">
          <a href="https://www.openstreetmap.org/copyright" className="inline-block py-1 text-xs text-textSecondary underline decoration-borderStrong underline-offset-4 hover:text-primarySoft">
            © OpenStreetMap contributors
          </a>
        </figcaption>
      </figure>
      <section className="mt-10 grid gap-5 border-t border-border pt-8 md:grid-cols-2" aria-label="개발 과정">
        <div>
          <p className="text-xs font-medium text-primarySoft">낚시</p>
          <h2 className="mt-2 text-xl font-semibold">찌를 보고, 당길 때를 고르기</h2>
          <p className="mt-3 text-sm leading-7 text-textSecondary">
            처음에는 타이밍을 한 번만 맞춰도 물고기가 잡혀서 손맛이 부족했습니다. 이제는 찌가 움직인 뒤 원형 게이지에서 여러 번 타이밍을 맞춰야 합니다. 물고기가 버틸 때는 낚싯대가 휘고 수면에 파문이 번집니다.
          </p>
        </div>
        <div>
          <p className="text-xs font-medium text-primarySoft">극광충과 단홍령의 배틀</p>
          <h2 className="mt-2 text-xl font-semibold">빛이 모여 상대에게 닿기까지</h2>
          <p className="mt-3 text-sm leading-7 text-textSecondary">
            두 아띠가 가까우면 광선이 눈 깜짝할 새에 상대에게 닿습니다. 극광충의 뿔 사이에 빛이 모이고 광선이 전장을 가로지르는 모습이 잘 보이도록 거리와 구도를 조정하고 있습니다. 전투 장면은 ShowRoom에서 별도로 촬영했습니다.
          </p>
        </div>
      </section>
      <p className="mt-8 border-t border-border pt-6 text-sm leading-7 text-textSecondary">
        전투에서는 수학·영어·과학·코딩을 활용해 기술을 선택하고 조합하는 방식을 설계하고 있습니다.
      </p>
    </article>
  )
}
