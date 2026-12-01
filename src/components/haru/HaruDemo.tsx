import { ArrowUpRight, BookOpen, Check, ClipboardList } from "lucide-react"

import { LightKnightsPreviewLoop } from "@/components/home/LightKnightsPreviewLoop"
import { haruShowroomDemo } from "@/lib/haruShowroomDemo"

export function HaruDemo() {
  return (
    <section id="demo" className="scroll-mt-36 border-b border-border bg-backgroundSoft py-14 sm:py-20">
      <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
        <p className="flex items-center gap-2 text-xs font-semibold text-primarySoft"><BookOpen className="size-4" aria-hidden="true" />하루 활용 사례 · 쇼룸</p>
        <h2 className="mt-3 text-[clamp(1.9rem,3.3vw,2.65rem)] font-semibold leading-tight tracking-tight">쇼룸에서 궁수 걷기, 어디까지 했지?</h2>
        <p className="mt-4 max-w-[640px] text-sm leading-7 text-textSecondary">이전 작업을 이어갈 때, 재생까지 확인한 것과 아직 유니티에서 확인할 일을 나눠 볼 수 있습니다.</p>
        <figure className="mt-7 max-w-[900px] overflow-hidden rounded-xl border border-border bg-surface">
          <LightKnightsPreviewLoop
            src={haruShowroomDemo.src}
            poster={haruShowroomDemo.poster}
            alt={haruShowroomDemo.alt}
            mobileSrc={haruShowroomDemo.mobileSrc}
            mobilePoster={haruShowroomDemo.mobilePoster}
            className="relative flex aspect-[4/5] sm:aspect-video items-center justify-center bg-[#f8f8f8]"
          />
          <figcaption className="border-t border-border px-4 py-3 text-xs leading-5 text-textMuted">실제 ChatGPT 화면에서 하루에 저장된 답변을 다시 조회한 장면입니다.</figcaption>
        </figure>
        <div className="mt-7 grid gap-4 sm:grid-cols-2">
          <article className="rounded-xl border border-border bg-surface p-5 sm:p-6">
            <h3 className="flex items-center gap-2 font-semibold"><Check className="size-4 text-success" aria-hidden="true" />확인한 것</h3>
            <p className="mt-3 text-sm leading-7 text-textSecondary">궁수 걷기 후보 36컷에서 12컷을 골라 쇼룸에서 정상 속도와 절반 속도로 재생했습니다.</p>
          </article>
          <article className="rounded-xl border border-border bg-surface p-5 sm:p-6">
            <h3 className="flex items-center gap-2 font-semibold"><ClipboardList className="size-4 text-primarySoft" aria-hidden="true" />다음 할 일</h3>
            <p className="mt-3 text-sm leading-7 text-textSecondary">발이 바닥에서 미끄러지지 않는지 확인한 뒤, 선별본을 유니티 테스트 프로젝트에서 재생해 비교합니다.</p>
          </article>
        </div>
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a href="/projects/haru/report/portfolio-handoff.html" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primarySoft underline decoration-primarySoft/30 underline-offset-4 hover:text-textPrimary">쇼룸 인수인계 사례 읽기<ArrowUpRight className="size-4" aria-hidden="true" /></a>
        <p className="text-xs leading-6 text-textMuted">2026년 11월 26일 작업 기록을 바탕으로 만든 공개용 요약입니다.</p>
      </div>
    </section>
  )
}
