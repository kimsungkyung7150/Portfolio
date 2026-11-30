import { ArrowUpRight, BookOpen } from "lucide-react"
import { HaruWorkflowVideo } from "./HaruWorkflowVideo"

export function HaruDemo() {
  return (
    <section id="demo" className="scroll-mt-36 border-b border-border bg-backgroundSoft py-14 sm:py-20">
      <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
        <div className="mb-8 grid gap-5 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="flex items-center gap-2 text-xs font-semibold text-primarySoft"><BookOpen className="size-4" aria-hidden="true" />하루의 업무 기록 조회 사례</p>
            <h2 className="mt-3 text-[clamp(1.9rem,3.3vw,2.65rem)] font-semibold leading-tight tracking-tight">업무 기록을 찾고,<br />답변의 출처를 확인합니다.</h2>
          </div>
          <div>
            <p className="max-w-[550px] text-sm leading-7 text-textSecondary">인수인계 문서에 무엇이 담겼는지 묻고, 답변이 가리킨 원문에서 개편 이유를 확인한 뒤, 실제 인수인계 결과물을 보여줍니다.</p>
            {/* Standalone public HTML uses a document navigation. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/projects/haru/report/portfolio-handoff.html" className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primarySoft underline decoration-primarySoft/30 underline-offset-4 hover:text-textPrimary">인수인계 보고서 읽기<ArrowUpRight className="size-4" aria-hidden="true" /></a>
          </div>
        </div>
        <HaruWorkflowVideo />
        <p className="mx-auto max-w-[960px] text-xs leading-6 text-textMuted">실제 하루의 응답과 인용한 원문을 사용해 질문부터 결과물 확인까지의 흐름을 공개용으로 재구성했습니다.</p>
      </div>
    </section>
  )
}
