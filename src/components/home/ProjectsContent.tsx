import Image from "next/image"
import Link from "next/link"

import { LightKnightsPreviewLoop } from "@/components/home/LightKnightsPreviewLoop"
import { PersonalProjectArchive } from "@/components/home/PersonalProjectArchive"
import { Badge } from "@/components/ui/Badge"
import { getProjectDetail } from "@/lib/projectDetails"

const previews = [
  {
    slug: "showroom",
    image: "/projects/showroom/pipeline-running.png",
    alt: "ShowRoom WPF에서 입력 원화를 확인하는 실제 화면",
    caption: "실제 WPF 화면 · 입력 원화 검수",
  },
  {
    slug: "routoon",
    image: "/projects/routoon/routoon-live-tour-poster.webp",
    alt: "라우툰 실제 독자 화면에서 추천 작품, 첫 화 읽기, 설정집을 보여주는 소개 영상",
    caption: "실제 독자 서비스 · 추천 작품, 회차 읽기, 설정집",
    video: "/projects/routoon/routoon-live-tour.mp4",
  },
  {
    slug: "light-knights",
    image: "/projects/light-knights/knight-wind-15x-poster.webp",
    alt: "빛의 기사단 세로 전투에서 삼연참 막타 뒤 흰 바람이 오크 발밑으로 퍼지는 장면",
    caption: "Unity 전투 테스트 · 삼연참 → 메테오 → 트리플샷 · 1.5배속",
    video: "/projects/light-knights/knight-wind-15x-loop.mp4",
  },
  {
    slug: "haru",
    image: "/projects/haru/haru-real-workflow-poster.webp",
    alt: "하루에서 업무 기록을 저장하고 변경 이유를 찾아 인수인계 문서를 확인하는 실제 화면",
    caption: "실제 사용 영상 · 업무 기록 저장, 이전 작업 찾기, 인수인계 열람",
    video: "/projects/haru/haru-real-workflow-loop.mp4",
  },
] as const

export function ProjectsContent() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-12 sm:py-16 lg:px-8">
      <header className="mb-7 max-w-2xl">
        <p className="font-mono text-xs font-semibold tracking-widest text-primarySoft">PERSONAL PROJECTS</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">개인 프로젝트 미리보기</h1>
        <p className="mt-3 text-sm leading-7 text-textSecondary">네 프로젝트의 실제 화면과 설계·구현 내용을 소개합니다.</p>
      </header>
      <div className="grid gap-5 md:grid-cols-2">
        {previews.map((preview) => {
          const project = getProjectDetail(preview.slug)
          if (!project) return null

          if (preview.slug === "light-knights") {
            return (
              <article key={preview.slug} id="light-knights" className="flex h-full min-w-0 scroll-mt-24 flex-col overflow-hidden rounded-xl border border-border bg-surface">
                <figure className="border-b border-border">
                  <LightKnightsPreviewLoop src={preview.video} poster={preview.image} alt={preview.alt} />
                  <figcaption className="border-t border-border px-4 py-2 text-xs text-textMuted">
                    {preview.caption} · 7초
                  </figcaption>
                </figure>
                <div className="flex flex-1 flex-col gap-3 p-5">
                  <div className="flex flex-wrap gap-2"><Badge variant="warning">개발 중</Badge><Badge variant="default">{project.type}</Badge></div>
                  <h2 className="text-xl font-semibold">{project.title}</h2>
                  <p className="text-sm leading-6 text-textSecondary">{project.summary}</p>
                  <Link href="/projects/light-knights" className="mt-auto self-start rounded-sm pt-1 text-sm font-semibold text-primarySoft hover:underline focus-visible:outline-2 focus-visible:outline-primarySoft">상세 보기</Link>
                </div>
              </article>
            )
          }

          return (
            <article key={preview.slug} id={preview.slug === "routoon" ? "routoon" : preview.slug === "haru" ? "haru-record" : undefined} className="min-w-0 scroll-mt-24">
              <Link
                href={`/projects/${preview.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface hover:border-primarySoft/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primarySoft"
              >
                <figure className="border-b border-border">
                  <div className="flex aspect-[1440/1112] flex-col bg-backgroundSoft">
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
                      {"video" in preview ? (
                        <LightKnightsPreviewLoop
                          src={preview.video}
                          poster={preview.image}
                          alt={preview.alt}
                          className="absolute inset-0 flex items-center justify-center bg-[#10151d]"
                        />
                      ) : (
                        <Image
                          src={preview.image}
                          alt={preview.alt}
                          fill
                          sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1279px) 50vw, 600px"
                          className="object-contain"
                        />
                      )}
                    </div>
                  </div>
                  <figcaption className="border-t border-border px-4 py-2 text-xs text-textMuted">{preview.caption}</figcaption>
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
