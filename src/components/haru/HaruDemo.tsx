import { ArrowUpRight, BookOpen } from "lucide-react"
import { HaruWorkflowVideo } from "./HaruWorkflowVideo"

export function HaruDemo() {
  return (
    <section id="demo" className="scroll-mt-36 border-b border-border bg-backgroundSoft py-14 sm:py-20">
      <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
        <div className="mb-8 grid gap-5 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="flex items-center gap-2 text-xs font-semibold text-primarySoft"><BookOpen className="size-4" aria-hidden="true" />업무 기록 활용 사례</p>
            <h2 className="mt-3 text-[clamp(1.9rem,3.3vw,2.65rem)] font-semibold leading-tight tracking-tight">왜 바꿨는지 찾고,<br />다음 사람에게 넘깁니다.</h2>
          </div>
          <div>
            <p className="max-w-[550px] text-sm leading-7 text-textSecondary">“지난번 보고서를 왜 영상 대신 문서로 바꿨지?” 남겨 둔 업무 기록에서 이유를 찾고, 확인한 결과와 다음에 볼 항목을 인수인계로 남긴 사례입니다.</p>
            {/* Standalone public HTML uses a document navigation. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/projects/haru/report/portfolio-handoff.html" className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primarySoft underline decoration-primarySoft/30 underline-offset-4 hover:text-textPrimary">인수인계 보고서 읽기<ArrowUpRight className="size-4" aria-hidden="true" /></a>
          </div>
        </div>
        <HaruWorkflowVideo />
        <p className="mx-auto max-w-[960px] text-xs leading-6 text-textMuted">영상은 실제 업무 기록과 저장된 인수인계를 바탕으로 공개용으로 편집했습니다. 실시간 실행 화면이 아닙니다.</p>
      </div>
    </section>
  )
}
