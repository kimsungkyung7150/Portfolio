import { ExperienceSummary } from "@/components/home/ExperienceSummary"

const otherExperience = [
  { domain: "HR Systems", title: "인사 시스템 운영·고도화", description: "운영 중인 인사 시스템의 기능을 개선하고, Slack과 Google Calendar 연동을 개발했습니다. 운영 장애 대응도 맡았습니다.", stack: "ASP.NET · MS SQL Server · REST API" },
  { domain: "Accounting", title: "회계 프로그램", description: "백엔드·프로시저·화면 개발을 맡아 매출 시점 관리와 환율 계산 등 회계 업무 자동화를 구현했습니다.", stack: "ASP.NET MVC · JavaScript · jQuery · MS SQL Server" },
  { domain: "B2B / Logistics", title: "B2B 쇼핑몰 · WMS 연동", description: "화장품 B2B 쇼핑몰의 백엔드·저장 프로시저·화면을 개발했습니다. 주문 시스템과 WMS를 연동해 주문 처리를 자동화했습니다.", stack: "ASP.NET MVC · JavaScript · jQuery" },
  { domain: "Approval", title: "전자결재 · 연차 관리", description: "화면과 기능 개발을 맡아 자동 결재선·대체 결재·전자서명 기능을 구현했습니다.", stack: "ASP.NET MVC · MS SQL Server · JavaScript · jQuery" },
  { domain: "Web / CMS", title: "홈페이지 제작 · 제작 엔진", description: "여러 스택의 홈페이지 제작·유지보수·기능 개선과 프리미엄 홈페이지 제작 엔진의 기능 확장·안정화 개발에 참여했습니다.", stack: "ASP.NET MVC · PHP · Classic ASP · MySQL · JavaScript · jQuery" },
  { domain: "Church Administration", title: "웹 교적 · 재정 관리", description: "유지보수와 테스트를 맡아 기능 개선과 장애 대응을 수행했습니다.", stack: "ASP.NET Web Forms · MS SQL Server" },
  { domain: "Operations", title: "운영 자동화 도구", description: "마이그레이션과 서버 환경 설정을 자동화하는 도구를 설계·개발했습니다.", stack: "C# WinForms · MS SQL Server" },
]

const webRecords = [
  {
    title: "StyleKorean 화장품 B2B 쇼핑몰",
    href: "https://stylekoreankbeautywholesale.com/",
    domain: "stylekoreankbeautywholesale.com",
    description: "화장품 도매 사이트 개발에 참여했습니다.",
  },
  {
    title: "이천은광교회 홈페이지",
    href: "https://www.ieunkwang.or.kr/",
    domain: "www.ieunkwang.or.kr",
    description: "ASP.NET MVC 기반 홈페이지 개발에 참여했습니다.",
  },
  {
    title: "경동교회 홈페이지",
    href: "https://www.kdchurch.or.kr/",
    domain: "www.kdchurch.or.kr",
    description: "ASP.NET MVC 기반 홈페이지 개발에 참여했습니다.",
  },
]

export function WorkProjectsContent({ embedded = false }: { embedded?: boolean }) { const Title = embedded ? "h2" : "h1"; return <>
<header className="mx-auto max-w-7xl px-5 py-12 lg:px-8"><p className="text-sm text-primarySoft">Professional Projects</p><Title className="mt-3 text-4xl font-semibold">업무 프로젝트</Title><p className="mt-5 max-w-3xl text-base leading-8 text-textSecondary">업무 시스템을 구축하고 운영 환경에서 개선한 사례를 소개합니다.</p></header>
<ExperienceSummary />

<div className="mx-auto max-w-7xl px-5 lg:px-8">
      <section className="border-t border-border py-14">
        <div className="grid gap-10 lg:grid-cols-[0.65fr_1.35fr]">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-primarySoft">Areas of Work</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-[-0.035em] text-textPrimary">그 밖에 담당한 업무</h2>
            <p className="mt-4 max-w-[28rem] text-sm leading-7 text-textSecondary">
              인사·회계·전자결재 시스템 개발과 운영 자동화 경험입니다.
            </p>
          </div>

          <div className="divide-y divide-border border-y border-border">
            {otherExperience.map((item) => (
              <article key={item.title} className="grid gap-3 py-5 sm:grid-cols-[140px_1fr]">
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-textMuted">{item.domain}</span>
                <div>
                  <h3 className="font-semibold text-textPrimary">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-textSecondary">{item.description}</p>
                  <p className="mt-2 font-mono text-[11px] text-textMuted">{item.stack}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section id="web" aria-labelledby="web-records-title" className="scroll-mt-24 border-t border-border pb-14 pt-12">
        <h2 id="web-records-title" className="text-2xl font-semibold">웹 개발 참여 기록</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-textSecondary">현재 사이트 화면은 개발에 참여했을 당시와 다를 수 있습니다.</p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {webRecords.map((item) => (
            <article key={item.href} className="min-w-0 rounded-xl border border-border bg-surface p-5">
              <h3 className="text-base font-semibold text-textPrimary">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-textSecondary">{item.description}</p>
              <a href={item.href} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-11 items-center break-all font-mono text-xs text-primarySoft underline-offset-4 hover:underline">
                {item.domain}
              </a>
            </article>
          ))}
        </div>
      </section>
</div></> }
