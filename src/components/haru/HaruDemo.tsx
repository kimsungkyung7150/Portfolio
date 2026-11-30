import { ArrowUpRight, BookOpen } from "lucide-react"
import { HaruWorkflowVideo } from "./HaruWorkflowVideo"

export function HaruDemo() {
  return (
    <section id="demo" className="scroll-mt-36 border-b border-border bg-backgroundSoft py-14 sm:py-20">
      <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
        <div className="mb-8 grid gap-5 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="flex items-center gap-2 text-xs font-semibold text-primarySoft"><BookOpen className="size-4" aria-hidden="true" />하루 실제 작동 영상</p>
            <h2 className="mt-3 text-[clamp(1.9rem,3.3vw,2.65rem)] font-semibold leading-tight tracking-tight">업무 기록을 찾고,<br />답변의 출처를 확인합니다.</h2>
          </div>
          <div>
            <p className="max-w-[550px] text-sm leading-7 text-textSecondary">공개용 인수인계 문서에 무엇이 담겼는지 하루에 물었습니다. 저장된 작업 기록을 근거로 답한 뒤, 인용한 원문을 열어 확인합니다.</p>
            {/* Standalone public HTML uses a document navigation. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/projects/haru/report/portfolio-handoff.html" className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primarySoft underline decoration-primarySoft/30 underline-offset-4 hover:text-textPrimary">인수인계 보고서 읽기<ArrowUpRight className="size-4" aria-hidden="true" /></a>
          </div>
        </div>
        <HaruWorkflowVideo />
        <p className="mx-auto max-w-[960px] text-xs leading-6 text-textMuted">하루에 실제로 질문을 보내고 응답과 원문을 확인한 녹화입니다. 공개 시연 화면에서 답변을 발췌했고 대기 구간을 줄였습니다.</p>
      </div>
    </section>
  )
}
