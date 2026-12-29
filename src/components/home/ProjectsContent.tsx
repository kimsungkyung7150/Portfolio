import Link from "next/link"

import { LightKnightsPreviewLoop } from "@/components/home/LightKnightsPreviewLoop"
import { PersonalProjectArchive } from "@/components/home/PersonalProjectArchive"
import { AttiPreview } from "@/components/projects/AttiTrailer"
import { Badge } from "@/components/ui/Badge"
import { getProjectDetail } from "@/lib/projectDetails"
import { haruShowroomDemo } from "@/lib/haruShowroomDemo"
import { lightKnightsCombatPreview } from "@/lib/lightKnightsCombatPreview"
import { showroomComparison } from "@/lib/showroomComparison"

const previews = [
  {
    slug: "showroom",
    image: showroomComparison.poster,
    video: showroomComparison.src,
    alt: showroomComparison.alt,
  },
  {
    slug: "routoon",
    image: "/projects/routoon/routoon-clean.webp",
    alt: "라우툰 실제 독자 화면에서 추천 작품, 첫 화 읽기, 설정집을 보여주는 소개 영상",
    video: "/projects/routoon/routoon-clean.mp4",
  },
  {
    slug: "light-knights",
    image: lightKnightsCombatPreview.poster,
    alt: lightKnightsCombatPreview.alt,
    caption: "세로 전투 · 기사 삼연참, 마법사 메테오, 궁수 트리플샷, 오크 반격 · 1.5배속",
    video: lightKnightsCombatPreview.src,
  },
  {
    slug: "haru",
    image: haruShowroomDemo.poster,
    video: haruShowroomDemo.src,
    alt: haruShowroomDemo.alt,
  },
] as const

export function ProjectsContent() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-12 sm:py-16 lg:px-8">
      <header className="mb-7 max-w-2xl">
        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">개인 프로젝트 미리보기</h1>
        <p className="mt-3 text-sm leading-7 text-textSecondary">응용·웹 개발 경력을 바탕으로 AI 코딩 에이전트와 함께 소프트웨어를 설계하고, 실제 실행 결과를 검증하며 개선한 개인 프로젝트입니다.</p>
      </header>
      <section aria-labelledby="ai-workflow-title" className="mb-8 rounded-xl border border-border bg-surface p-5 sm:p-7">
        <p className="font-mono text-xs font-semibold tracking-widest text-primarySoft">AI-ASSISTED ENGINEERING</p>
        <h2 id="ai-workflow-title" className="mt-2 text-xl font-semibold">AI를 활용한 설계·개발·검증</h2>
        <p className="mt-2 max-w-3xl text-sm leading-7 text-textSecondary">AI가 생성한 코드를 그대로 반영하는 대신, 문제를 나누고 구현 범위를 정한 뒤 실행 결과와 오류를 확인합니다. 작업 기록과 검증 근거를 다음 개발에 연결하는 방식입니다.</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {[
            { href: "/projects/haru", title: "하루 · Memory OS", detail: "MCP 보고서 제출, 데이터 저장, 근거 검색·인수인계" },
            { href: "/projects/showroom", title: "ShowRoom", detail: "AI 콘텐츠 제작, 3D·애니메이션 및 시각 검수" },
            { href: "/projects/atti", title: "아띠프렌즈", detail: "Unity 제작, 플레이 검증, 기능 반복 개선" },
          ].map(item => <Link key={item.href} href={item.href} className="rounded-lg border border-border bg-backgroundSoft p-4 hover:border-primarySoft/60 focus-visible:outline-2 focus-visible:outline-primarySoft"><h3 className="font-semibold text-textPrimary">{item.title}</h3><p className="mt-2 text-xs leading-6 text-textSecondary">{item.detail}</p><span className="mt-2 block text-xs font-semibold text-primarySoft">사례 보기 →</span></Link>)}
        </div>
      </section>
      <div className="grid gap-5 md:grid-cols-2">
        <AttiPreview />
        {previews.map((preview) => {
          const project = getProjectDetail(preview.slug)
          if (!project) return null

          if (preview.slug === "light-knights") {
            return (
              <article key={preview.slug} id="light-knights" className="flex h-full min-w-0 scroll-mt-24 flex-col overflow-hidden rounded-xl border border-border bg-surface">
                <figure className="border-b border-border">
                  <LightKnightsPreviewLoop src={preview.video} poster={preview.image} alt={preview.alt} />
                </figure>
                <div className="flex flex-1 flex-col gap-3 p-5">
                  <div className="flex flex-wrap gap-2"><Badge variant="warning">개발 중</Badge><Badge variant="default">{project.type}</Badge></div>
                  <h2 className="text-xl font-semibold">{project.title}</h2>
                  <p className="text-sm leading-6 text-textSecondary">{project.summary}</p>
                  <p className="text-xs leading-5 text-textMuted">{preview.caption}</p>
                  <Link href="/projects/light-knights" className="mt-auto self-start rounded-sm pt-1 text-sm font-semibold text-primarySoft hover:underline focus-visible:outline-2 focus-visible:outline-primarySoft">상세 보기</Link>
                </div>
              </article>
            )
          }

          return (
            <article key={preview.slug} id={preview.slug === "haru" ? "haru-record" : preview.slug} className="min-w-0 scroll-mt-24">
              <Link
                href={`/projects/${preview.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface hover:border-primarySoft/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primarySoft"
              >
                <figure className="border-b border-border">
                  <div className={`flex flex-col bg-backgroundSoft ${preview.slug === "haru" ? "aspect-[4/5] sm:aspect-[1440/1112]" : "aspect-[1440/1112]"}`}>
                    {preview.slug === "routoon" && (
                      <div className="relative flex h-8 shrink-0 items-center justify-center border-b border-white/10 bg-gradient-to-b from-[#303238] to-[#22242a] px-2" aria-hidden="true" data-mac-browser>
                        <span className="absolute left-3 flex items-center gap-[5px]">
                          <span className="size-[7px] rounded-full bg-[#ff5f57]" />
                          <span className="size-[7px] rounded-full bg-[#febc2e]" />
                          <span className="size-[7px] rounded-full bg-[#28c840]" />
                        </span>
                        <span className="max-w-[56%] truncate rounded-[6px] border border-white/10 bg-black/20 px-4 py-0.5 text-center text-[10px] tracking-wide text-[#d3d6dc]">
                          reader.routoon.com
                        </span>
                      </div>
                    )}
                    <div className="relative min-h-0 flex-1">
                      <LightKnightsPreviewLoop
                        src={preview.video}
                        poster={preview.image}
                        alt={preview.alt}
                        mobileSrc={preview.slug === "haru" ? haruShowroomDemo.mobileSrc : undefined}
                        mobilePoster={preview.slug === "haru" ? haruShowroomDemo.mobilePoster : undefined}
                        className="absolute inset-0 flex items-center justify-center bg-[#10151d]"
                      />
                    </div>
                  </div>
                </figure>
                <div className="flex flex-1 flex-col gap-3 p-5">
                  <div className="flex flex-wrap gap-2">
                    <Badge variant={preview.slug === "haru" ? project.statusVariant : "warning"}>
                      {preview.slug === "haru" ? project.status : "개발 중"}
                    </Badge>
                    <Badge variant="default">{project.type}</Badge>
                  </div>
                  <h2 className="text-xl font-semibold">{project.title}</h2>
                  <p className="text-sm leading-6 text-textSecondary">{project.summary}</p>
                  <span className="mt-auto pt-1 text-sm font-semibold text-primarySoft">상세 보기</span>
                </div>
              </Link>
            </article>
          )
        })}
      </div>
      <PersonalProjectArchive />
    </div>
  )
}
