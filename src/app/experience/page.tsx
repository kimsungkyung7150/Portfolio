import Link from "next/link"
import { ExperienceContent } from "@/components/home/ExperienceContent"
import { ExperienceSummary } from "@/components/home/ExperienceSummary"

export default function ExperiencePage() {
  return (
    <>
      <ExperienceContent />
      <ExperienceSummary />
      <div className="mx-auto flex max-w-7xl px-5 py-10 lg:px-8">
        <Link href="/work-projects" className="inline-flex min-h-12 items-center rounded-lg border border-borderStrong px-4 text-sm font-semibold text-primarySoft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primarySoft">전체 업무 프로젝트 보기 <span aria-hidden="true" className="ml-2">→</span></Link>
      </div>
    </>
  )
}
