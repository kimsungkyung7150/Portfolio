import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight, Check, ChevronRight } from "lucide-react"
import { notFound } from "next/navigation"

import { LightKnightsPreviewLoop } from "@/components/home/LightKnightsPreviewLoop"
import { Badge } from "@/components/ui/Badge"
import { HaruCaseStudy } from "@/components/haru/HaruCaseStudy"
import { ImageLightbox } from "@/components/projects/ImageLightbox"
import { ImpactSuiteExample } from "@/components/projects/ImpactSuiteExample"
import { RoutoonStatusLink } from "@/components/projects/RoutoonStatusLink"
import { getProjectDetail, projectDetails, type ProjectDetail } from "@/lib/projectDetails"

export function generateStaticParams() {
  return projectDetails.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const project = getProjectDetail(slug)

  if (!project) {
    return { title: "프로젝트" }
  }

  return {
    title: project.title,
    description: project.summary,
  }
}

function BrowserFrame({
  src,
  alt,
  label,
  contain = false,
}: {
  src: string
  alt: string
  label: string
  contain?: boolean
}) {
  return (
    <div className="overflow-hidden rounded-[14px] border border-borderStrong bg-surface shadow-card">
      <div className="flex h-9 items-center justify-between border-b border-border bg-surfaceElevated/90 px-3">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-[#ff6b6b]/80" />
          <span className="h-2 w-2 rounded-full bg-[#fbbf24]/80" />
          <span className="h-2 w-2 rounded-full bg-[#34d399]/80" />
        </div>
        <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-textMuted">{label}</span>
      </div>
      <div className="relative aspect-[16/9] bg-backgroundSoft">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 1024px) 100vw, 700px"
          className={contain ? "object-contain p-3" : "object-cover object-top"}
          priority
        />
      </div>
    </div>
  )
}

function IdleGameHero() {
  return (
    <div className="relative pb-0 sm:pb-10">
      <BrowserFrame
        src="/projects/idle-game/ui-concept.png"
        alt="Routoon 연동 웹 방치형 게임 상용 UI 방향 시안"
        label="TARGET UI CONCEPT"
        contain
      />

    </div>
  )
}

function ImpactSuiteHero({ project }: { project: ProjectDetail }) {
  return (
    <div className="rounded-[18px] border border-border bg-surface p-5 shadow-card sm:p-7">
      <div className="mb-5 flex items-center justify-between">
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-primarySoft">
          Evidence-driven analysis flow
        </p>
        <span className="rounded-md border border-border px-2 py-1 font-mono text-[9px] text-textMuted">
          ARCHITECTURE
        </span>
      </div>

      <div className="grid gap-2 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-center">
        <div className="rounded-xl border border-border bg-background px-4 py-5 text-center">
          <p className="text-[13px] font-semibold text-textPrimary sm:text-sm">Browser Trace</p>
          <p className="mt-1 text-[11px] text-textMuted">사용자 행동 수집</p>
        </div>
        <ChevronRight className="mx-auto hidden h-4 w-4 text-textMuted md:block" />
        <div className="rounded-xl border border-border bg-background px-4 py-5 text-center">
          <p className="text-[13px] font-semibold text-textPrimary sm:text-sm">API / SQL</p>
          <p className="mt-1 text-[11px] text-textMuted">실행 증거 연결</p>
        </div>
        <ChevronRight className="mx-auto hidden h-4 w-4 text-textMuted md:block" />
        <div className="rounded-xl border border-primary/30 bg-primary/10 px-4 py-5 text-center">
          <p className="text-sm font-semibold text-primarySoft">Neo4j · AI / MCP</p>
          <p className="mt-1 text-[11px] text-textMuted">영향 범위 탐색</p>
        </div>
      </div>

      <div className="mt-5 grid gap-2 sm:grid-cols-3">
        {project.highlights.slice(0, 3).map((item) => (
          <div key={item} className="rounded-lg border border-border bg-background/70 px-3 py-3 text-[11px] leading-5 text-textSecondary">
            {item}
          </div>
        ))}
      </div>
    </div>
  )
}

function ProjectHeroVisual({ project }: { project: ProjectDetail }) {
  if (project.slug === "random-defense") {
    return <div className="rounded-2xl border border-border bg-backgroundSoft p-8"><p className="text-sm text-primarySoft">{project.status}</p><p className="mt-4 leading-8 text-textSecondary">{project.summary}</p></div>
  }

  if (project.slug === "light-knights") {
    return (
      <LightKnightsPreviewLoop
        src="/projects/light-knights/knight-wind-15x-loop.mp4"
        poster="/projects/light-knights/knight-wind-15x-poster.webp"
        alt="빛의 기사단 세로 인게임 전투"
        className="relative mx-auto aspect-[9/16] w-full max-w-[340px] overflow-hidden rounded-[18px] border border-borderStrong bg-background shadow-card"
      />
    )
  }

  if (project.slug === "idle-game") {
    return <IdleGameHero />
  }

  if (project.slug === "impactsuite") {
    return <ImpactSuiteHero project={project} />
  }

  if (project.slug === "showroom") {
    return (
      <div className="grid min-h-[360px] grid-cols-[0.36fr_0.64fr] gap-3 rounded-[18px] border border-border bg-[#101620] p-3 shadow-card sm:min-h-[430px]">
        <div className="relative overflow-hidden rounded-xl border border-border bg-[#e8ebef]">
          <Image
            src="/projects/showroom/fullbody-reference.png"
            alt="ShowRoom 기준 원화 전신"
            fill
            sizes="(max-width: 768px) 36vw, 240px"
            className="object-contain p-3"
            priority
          />
          <span className="absolute left-2 top-2 rounded bg-background/85 px-2 py-1 font-mono text-[9px] text-white/70">
            ORIGINAL ART
          </span>
          <ImageLightbox src="/projects/showroom/fullbody-reference.png" alt="ShowRoom 기준 원화 전신" caption="ShowRoom 기준 원화" className="absolute inset-x-0 bottom-0 flex min-h-11 cursor-zoom-in items-center justify-center bg-background/90 text-xs text-primarySoft">원화 확대</ImageLightbox>
        </div>

        <div className="grid gap-3">
          <div className="relative overflow-hidden rounded-xl border border-border bg-[#111722]">
            <Image
              src="/projects/showroom/directional-row.png"
              alt="ShowRoom 방향별 전체 결과"
              fill
              sizes="(max-width: 768px) 64vw, 420px"
              className="object-contain p-3"
              priority
            />
            <span className="absolute left-2 top-2 rounded bg-background/85 px-2 py-1 font-mono text-[9px] text-white/70">
              DIRECTIONAL RESULT
            </span>
            <ImageLightbox src="/projects/showroom/directional-row.png" alt="ShowRoom 방향별 전체 결과" caption="ShowRoom 8방향 결과" className="absolute inset-x-0 bottom-0 flex min-h-11 cursor-zoom-in items-center justify-center bg-background/90 text-xs text-primarySoft">8방향 확대</ImageLightbox>
          </div>


        </div>
      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-[14px] border border-borderStrong bg-surface shadow-card">
      <div className="relative flex h-8 items-center justify-center border-b border-border bg-surfaceElevated px-3" aria-hidden="true">
        <div className="absolute left-3 flex gap-1.5">
          <span className="size-2 rounded-full bg-[#ff6b6b]/80" />
          <span className="size-2 rounded-full bg-[#fbbf24]/80" />
          <span className="size-2 rounded-full bg-[#34d399]/80" />
        </div>
        <span className="font-mono text-[10px] text-textMuted">reader.routoon.com</span>
      </div>
      <LightKnightsPreviewLoop
        src="/projects/routoon/routoon-clean.mp4"
        poster="/projects/routoon/routoon-clean.webp"
        alt="라우툰 실제 독자 서비스의 추천 작품, 회차 읽기와 설정집"
        className="relative aspect-video bg-backgroundSoft"
      />
    </div>
  )
}

function EvidenceFigure({ src, alt, caption, wide = false, crop = false, portrait = false }: {
  src: string; alt: string; caption: string; wide?: boolean; crop?: boolean; portrait?: boolean
}) {
  return (
    <figure className={`self-start overflow-hidden rounded-xl border border-border bg-surface ${wide ? "lg:col-span-2" : ""}`}>
      <ImageLightbox src={src} alt={alt} caption={caption} triggerLabel={`${alt} 원본 확대`} className="block cursor-zoom-in focus-visible:outline-2 focus-visible:outline-primarySoft">
        <div className={`relative overflow-hidden bg-backgroundSoft ${crop ? "aspect-[430/264]" : portrait ? "mx-auto aspect-[9/16] w-full max-w-[340px]" : "aspect-[16/10]"}`}>
          {crop ? <Image src={src} alt={alt} width={430} height={844} sizes="(max-width: 1024px) 100vw, 580px" className="absolute w-full max-w-none" style={{ height: "auto", top: "-106.44%" }} /> :
            <Image src={src} alt={alt} fill sizes={wide ? "(max-width: 1024px) 100vw, 1180px" : "(max-width: 1024px) 100vw, 580px"} className="object-contain" />}
        </div>
        <span className="flex min-h-11 items-center border-t border-border px-4 text-sm font-semibold text-primarySoft">원본 확대</span>
      </ImageLightbox>
      <figcaption className="px-4 pb-4 text-sm leading-6 text-textSecondary">{caption}{crop && " · 외부 흰 여백만 화면에서 가렸으며 원본은 그대로 보존했습니다."}</figcaption>
    </figure>
  )
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: string
  description?: string
}) {
  return (
    <div className="mb-5 grid gap-3 sm:mb-7 lg:grid-cols-[0.7fr_1.3fr] lg:items-end">
      <div>
        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-primarySoft">
          {eyebrow}
        </p>
        <h2 className="mt-1.5 text-[clamp(1.85rem,3vw,2.45rem)] font-[740] tracking-[-0.04em] text-textPrimary">
          {title}
        </h2>
      </div>
      {description && (
        <p className="max-w-[600px] text-sm leading-6 text-textSecondary lg:justify-self-end">
          {description}
        </p>
      )}
    </div>
  )
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = getProjectDetail(slug)

  if (!project) {
    notFound()
  }

  if (project.slug === "haru") {
    return <HaruCaseStudy />
  }

  const isLightKnights = project.slug === "light-knights"
  const isImpactSuite = project.slug === "impactsuite"
  const evidenceShots = project.screenshots

  return (
    <div>
      <section className="border-b border-white/[0.06] bg-background">
        <div className="mx-auto max-w-[1240px] px-5 py-8 sm:py-10 lg:px-8 lg:py-14">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm text-textMuted transition-colors hover:text-textPrimary"
          >
            <ArrowLeft className="h-4 w-4" />
            전체 프로젝트
          </Link>

          <div className="mt-6 grid gap-7 sm:mt-8 sm:gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-center lg:gap-14">
            <div>
              <div className="flex flex-wrap gap-2">
                <Badge variant={project.statusVariant}>{project.type}</Badge>
                <Badge variant={project.statusVariant}>{project.status}</Badge>
              </div>

              <h1 className="mt-5 text-[clamp(2.55rem,5vw,4.6rem)] font-[780] leading-[1.02] tracking-[-0.055em] text-textPrimary">
                {project.title}
              </h1>
              <p className="mt-3 max-w-[540px] text-[15px] font-medium leading-6 text-textSecondary">
                {project.subtitle}
              </p>
              <p className="mt-6 max-w-[560px] text-sm leading-7 text-textSecondary">
                {project.summary}
              </p>

              {project.slug === "routoon" && <RoutoonStatusLink />}

              <div className="mt-7 grid gap-3 border-y border-border py-4 sm:grid-cols-2">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.13em] text-textMuted">Role</p>
                  <p className="mt-1.5 text-sm font-medium leading-6 text-textPrimary">{project.role}</p>
                </div>
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.13em] text-textMuted">Status</p>
                  <p className="mt-1.5 text-sm font-medium text-textPrimary">{project.status}</p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.tags.slice(0, 7).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-[10px] text-textMuted"
                  >
                    {tag}
                  </span>
                ))}
              </div>

            </div>

            <ProjectHeroVisual project={project} />
          </div>
        </div>
      </section>

      <section className="bg-backgroundSoft py-10 sm:py-12 lg:py-16">
        <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
          <SectionHeading
            eyebrow="Context"
            title="왜 이 구조가 필요했는가"
            description="기능 목록보다 먼저, 프로젝트가 풀려고 한 문제와 실제 제약을 정리합니다."
          />

          <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
            <article className="rounded-xl border border-border bg-surface p-6 lg:p-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-primarySoft">Problem</p>
              <p className="mt-4 text-[15px] leading-7 text-textSecondary">{project.problem}</p>
            </article>

            <article className="rounded-xl border border-border bg-surface p-6 lg:p-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-primarySoft">Constraints</p>
              <ul className="mt-4 space-y-3">
                {project.constraints.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-6 text-textSecondary">
                    <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-primarySoft" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="border-y border-white/[0.06] bg-background py-10 sm:py-12 lg:py-16">
        <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
          <SectionHeading
            eyebrow="Architecture"
            title="요청에서 결과까지"
            description="실제 구현의 계층과 책임을 흐름 순서대로 요약했습니다."
          />

          <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-3">
            {project.architecture.map((step, index) => (
              <article key={step.title} className="relative rounded-xl border border-border bg-surface p-4 sm:p-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] text-primarySoft">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {index < project.architecture.length - 1 && (
                    <ChevronRight className="hidden h-4 w-4 text-textMuted lg:block" />
                  )}
                </div>
                <h3 className="mt-3 text-[13px] font-semibold leading-5 text-textPrimary sm:mt-4 sm:text-[15px]">{step.title}</h3>
                <p className="mt-2 text-[11px] leading-[1.4] text-textSecondary sm:text-[12px] sm:leading-5">{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-backgroundSoft py-10 sm:py-12 lg:py-16">
        <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
          <SectionHeading
            eyebrow="Key Decisions"
            title="핵심 기술적 의사결정"
            description="무엇을 썼는지가 아니라, 왜 그 구조를 선택했는지 설명합니다."
          />

          <div className="grid gap-4 lg:grid-cols-3">
            {project.decisions.map((decision, index) => (
              <article key={decision.title} className="rounded-xl border border-border bg-surface p-6">
                <span className="font-mono text-[10px] text-textMuted">0{index + 1}</span>
                <h3 className="mt-4 text-lg font-semibold leading-6 text-textPrimary">{decision.title}</h3>
                <p className="mt-3 text-sm leading-6 text-textSecondary">{decision.reason}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-white/[0.06] bg-background py-10 sm:py-12 lg:py-16">
        <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
          <SectionHeading
            eyebrow="Technology"
            title="역할별 기술 스택"
            description="프로젝트 안에서 실제로 맡은 역할 기준으로 기술을 묶었습니다."
          />

          <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
            {project.techGroups.map((group) => (
              <article key={group.name} className="rounded-xl border border-border bg-surface p-4 sm:p-5">
                <h3 className="text-[13px] font-semibold text-textPrimary sm:text-sm">{group.name}</h3>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-border bg-background px-2 py-1 font-mono text-[9px] text-textMuted"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-backgroundSoft py-10 sm:py-12 lg:py-16">
        <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
          <div className="grid gap-4 lg:grid-cols-2">
            <article className="rounded-xl border border-border bg-surface p-6 lg:p-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-primarySoft">Design Principles</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-[-0.035em] text-textPrimary">설계 원칙</h2>
              <ul className="mt-5 space-y-3">
                {project.architectureNotes.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-6 text-textSecondary">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-primarySoft" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-xl border border-border bg-surface p-6 lg:p-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-primarySoft">Current Scope</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-[-0.035em] text-textPrimary">현재 구현 범위</h2>
              <ul className="mt-5 space-y-3">
                {project.currentScope.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-6 text-textSecondary">
                    <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-primarySoft" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-background py-10 sm:py-12 lg:py-16">
        <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
          <SectionHeading
            eyebrow={isLightKnights ? "Design" : "Evidence"}
            title={isLightKnights ? "세로 인게임 전투" : isImpactSuite ? "SQL 분석 결과" : "화면 및 검증 자료"}
            description={isImpactSuite ? "보관된 ImpactSuite SQL 파서에 합성 재고 조회 쿼리를 입력해 테이블, 조회 열, 조인과 필터를 추출했습니다." : project.screenshotNote}
          />

          {project.slug === "routoon" && <p className="mb-5 text-sm leading-7 text-textSecondary">메인·읽기는 다크 테마, 목록·상세는 라이트 테마로 캡처한 기록입니다. 현재 서비스의 모든 화면이 동일한 테마라는 의미는 아닙니다.</p>}
          {project.slug === "showroom" ? (
            <div className="space-y-6">
              <section className="overflow-hidden rounded-xl border border-border bg-surface" id="iaido-comparison">
                <header className="border-b border-border px-4 py-3">
                  <h3 className="text-sm font-semibold">ShowRoom WPF · 기사 발도술 보정 전후</h3>
                  <p className="mt-1 text-sm leading-6 text-textSecondary">같은 32프레임의 동작을 나란히 재생합니다. 동작은 유지하고 머리 비율, 옷 끝단, 검집을 맞췄습니다.</p>
                </header>
                <div aria-hidden="true" className="grid grid-cols-2 divide-x divide-border border-b border-border text-center text-xs font-semibold">
                  <span className="px-2 py-2 text-textSecondary">보정 전</span>
                  <span className="px-2 py-2 text-primarySoft">보정 후</span>
                </div>
                <LightKnightsPreviewLoop
                  src="/projects/showroom/showroom-iaido-before-after.mp4"
                  poster="/projects/showroom/showroom-iaido-before-after.webp"
                  alt="ShowRoom WPF의 기사 발도술 32프레임 비교. 왼쪽은 보정 전, 오른쪽은 머리 비율, 옷 끝단, 검집을 보정한 결과"
                  className="relative mx-auto aspect-[1280/620] w-full bg-[#161e2d]"
                />
              </section>
              <div className="rounded-xl border border-border p-5 text-sm leading-7 text-textSecondary">
                <p>페이지 상단의 원화와 8방향 이미지는 별도의 여성 기사 사례입니다. 원화와 결과의 세부 차이는 아래 원본으로 확인하세요.</p>
                <div className="mt-3 flex flex-wrap gap-3">
                  <ImageLightbox src="/projects/showroom/fullbody-reference.png" alt="ShowRoom 기준 원화 전신" caption="ShowRoom 기준 원화" className="inline-flex min-h-11 cursor-zoom-in items-center text-primarySoft underline">기준 원화 확대</ImageLightbox>
                  <ImageLightbox src="/projects/showroom/directional-row.png" alt="ShowRoom 방향별 전체 결과" caption="ShowRoom 8방향 결과" className="inline-flex min-h-11 cursor-zoom-in items-center text-primarySoft underline">8방향 결과 확대</ImageLightbox>
                </div>
              </div>
              <EvidenceFigure src="/projects/showroom/motion-lab.png" alt="별도 불늑대 캐릭터의 WPF Motion Lab" caption="별도 예시 · 불늑대 모션 프레임 검토 화면. 상단 여성 기사의 모션 결과가 아닙니다." />
            </div>
          ) : evidenceShots.length > 0 ? (
            <div className="grid gap-5 lg:grid-cols-2">
              {evidenceShots.map((shot, index) => (
                <EvidenceFigure key={shot.src} src={shot.src} alt={shot.alt} caption={shot.caption}
                  wide={!isLightKnights && (index === 0 || shot.src.includes("reader.png"))}
                  crop={shot.src.endsWith("gold-active.png")}
                  portrait={isLightKnights || shot.src.endsWith("boss-fight.png")} />
              ))}
            </div>
           ) : isImpactSuite ? <ImpactSuiteExample /> : null}

        </div>
      </section>

      <section className="border-t border-white/[0.06] bg-backgroundSoft py-8 sm:py-10">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-4 px-5 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-textMuted">Next Project</p>
            <p className="mt-1 text-lg font-semibold text-textPrimary">다른 프로젝트도 같은 깊이로 확인해보세요.</p>
          </div>
          <Link
            href="/projects"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-borderStrong px-4 text-sm font-semibold text-textPrimary transition hover:border-primarySoft/50 hover:bg-surface"
          >
            전체 프로젝트
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
