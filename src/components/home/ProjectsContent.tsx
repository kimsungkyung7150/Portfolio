import Image from "next/image"
import Link from "next/link"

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
    image: "/projects/routoon/home.png",
    alt: "Routoon 독자 서비스의 메인 배너와 인기 작품 목록이 함께 보이는 전체 화면",
    caption: "실제 독자 서비스 · 메인 화면",
  },
  {
    slug: "light-knights",
    image: "/projects/light-knights/portrait-meteor-combat-hud.webp",
    alt: "빛의 기사단 세로 전투에서 메테오가 낙하하는 동안 마법사 발밑에 마법진이 펼쳐진 장면",
    caption: "Unity 세로 전투 · 메테오 시전부터 착탄까지",
    video: "/projects/light-knights/meteor-portrait-gameplay.mp4",
  },
  {
    slug: "haru",
    image: "/projects/haru/demo-v2/handoff-generated.webp",
    alt: "하루가 실제 시연에서 생성한 인수인계 문서의 작업 변경 사항 표",
    caption: "하루 실제 시연 · 인수인계 문서 생성",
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
                  <div className="flex aspect-[1440/1112] items-center justify-center bg-gradient-to-b from-[#1b2d40] via-[#172332] to-backgroundSoft">
                    <video
                      controls
                      playsInline
                      preload="none"
                      poster={preview.image}
                      aria-label="빛의 기사단 실제 전투 영상: 메테오 시전과 착탄"
                      className="h-full w-full object-contain focus-visible:outline-2 focus-visible:outline-primarySoft"
                    >
                      <source src={preview.video} type="video/mp4" />
                      <a href={preview.video}>전투 영상 파일 열기</a>
                    </video>
                  </div>
                  <figcaption className="border-t border-border px-4 py-2 text-xs text-textMuted">
                    {preview.caption} · 3초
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
            <article key={preview.slug} id={preview.slug === "haru" ? "haru-record" : undefined} className="min-w-0 scroll-mt-24">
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
                      <Image
                        src={preview.image}
                        alt={preview.alt}
                        fill
                        sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1279px) 50vw, 600px"
                        className="object-contain"
                      />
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
